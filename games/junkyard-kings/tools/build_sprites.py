# Cuts generated sheets (2x2 grids, magenta bg, lime-green body paint) into per-car side/rear sprites,
# detects wheel positions, and rewrites the SPRITES block in index.html.
# usage: python3 tools/build_sprites.py   (edit SHEETS to add more)
import base64,io,json,re
from PIL import Image
# sw/rw = native pixel width of side/rear sprites; relative car size is encoded here (Civic rear 104 = reference)
SHEETS=[{'dir':'assets/city','names':['fiat500c','mini','up','aygo'],'side':'side_sheet_src.png','rear':'rear_sheet_src.png','front':'front_sheet_src.png','sw':128,'rw':94,'fw':94,'r34':'rear34eye_sheet_src.png','f34':'front34eye_sheet_src.png'},
        {'dir':'assets','names':['civic'],'side':'civic_side_new_src.png','rear':'civic_rear_new_src.png','front':'civic_front_new_src.png','fw':104,'single':True,'sw':142,'rw':104,'wheels':{'civic':(288,980,756,101)},'r34':'civic_rear34eye_src.png','f34':'civic_front34eye_src.png'},
        {'dir':'assets/sports','names':['abarth','gtr','gr86','p911'],'side':'side_sheet_src.png','rear':'rear_sheet_src.png','front':'front_sheet_src.png','fw':102,'r34':'rear34eye_sheet_src.png','f34':'front34eye_sheet_src.png','sw':140,'rw':102,
         # manual wheels in sheet px (cell-relative): (rear x, front x, y, tyre radius); stretch = (x_from, x_to, factor) between the wheels
         'wheels':{'abarth':(189,585,356,64),'gtr':(167,578,358,62),'gr86':(177,593,334,62),'p911':(202,579,338,59)},'stretch':{'gtr':(1.14)}},
        {'dir':'assets/estate','names':['bmw','audi','volvo','tesla'],'side':'side_sheet_src.png','rear':'rear_sheet_src.png','front':'front_sheet_src.png','fw':106,'r34':'rear34eye_sheet_src.png','f34':'front34eye_sheet_src.png','sw':150,'rw':106,
         'wheels':{'bmw':(182,613,361,59),'audi':(175,602,359,60),'volvo':(180,610,338,59),'tesla':(167,605,340,58)}},
        {'dir':'assets/hothatch','names':['golf','focus','clio','p208'],'side':'side_sheet_src.png','rear':'rear_sheet_src.png','front':'front_sheet_src.png','fw':104,'r34':'rear34eye_sheet_src.png','f34':'front34eye_sheet_src.png','sw':142,'rw':104,
         'wheels':{'golf':(155,597,365,64),'focus':(150,592,365,64),'clio':(155,587,336,62),'p208':(162,588,336,62)}},
        {'dir':'assets/trucks','names':['hilux','ranger','transit','transporter'],'side':'side_sheet_src.png','rear':'rear_sheet_src.png','front':'front_sheet_src.png','fw':112,'r34':'rear34eye_sheet_src.png','f34':'front34eye_sheet_src.png','sw':150,'rw':112,
         'wheels':{'hilux':(197,617,368,62),'ranger':(182,610,370,62),'transit':(167,620,371,53),'transporter':(167,608,366,56)}},
        {'dir':'assets/crossover','names':['juke','puma','evoque','sportage'],'side':'side_sheet_src.png','rear':'rear_sheet_src.png','front':'front_sheet_src.png','fw':110,'r34':'rear34eye_sheet_src.png','f34':'front34eye_sheet_src.png','sw':150,'rw':110}]
REF=150
def isbg(r,g,b):return r>150 and b>150 and g<130
def cutout(im,nw,stretch=None,info=None,smooth=False):
  if smooth:return cutout_smooth(im,nw,stretch,info)
  im=im.convert('RGBA');px=im.load();w,h=im.size;xs=[];ys=[]
  for y in range(h):
    for x in range(w):
      r,g,b,a=px[x,y]
      if isbg(r,g,b):px[x,y]=(0,0,0,0)
      else:xs.append(x);ys.append(y)
  sc=nw/(max(xs)+1-min(xs))   # scale fixed from the UNSTRETCHED car so a longer car stays proportionally longer
  if stretch:
    a,b,f=stretch;mid=im.crop((a,0,b,h)).resize((round((b-a)*f),h),Image.NEAREST);ni=Image.new('RGBA',(w+mid.width-(b-a),h),(0,0,0,0))
    ni.paste(im.crop((0,0,a,h)),(0,0));ni.paste(mid,(a,0));ni.paste(im.crop((b,0,w,h)),(a+mid.width,0));im=ni;px=im.load();w,h=im.size
    xs=[];ys=[]
    for y in range(h):
      for x in range(w):
        if px[x,y][3]:xs.append(x);ys.append(y)
  box=(min(xs),min(ys),max(xs)+1,max(ys)+1);im=im.crop(box);nw2=round(im.width*sc);nh=round(im.height*sc)
  if info is not None:info.update(box=box,sc=sc)
  sm=im.resize((nw2,nh),Image.NEAREST);q=sm.load()
  for y in range(nh):
    for x in range(nw2):
      r,g,b,a=q[x,y]
      if a<128 or isbg(r,g,b) or (r>100 and b>100 and g<r*.6 and b>r*.6 and g<120):q[x,y]=(0,0,0,0)
      else:q[x,y]=(r,g,b,255)
  return sm

import numpy as np
from PIL import ImageFilter
F=4   # hi-res factor: sprites are stored at F x the reference width (JS const SPF must match)
def cutout_smooth(im,nw,stretch,info):
  a=np.array(im.convert('RGBA')).astype(int);r,g,b=a[...,0],a[...,1],a[...,2]
  bg=((r>150)&(b>150)&(g<130))|((r>100)&(b>100)&(g<r*.6)&(b>r*.6)&(g<120))
  a[...,3]=np.where(bg,0,255);im=Image.fromarray(a.astype('uint8'),'RGBA')
  al=im.getchannel('A').filter(ImageFilter.MinFilter(3));im.putalpha(al)
  px=im.load();w,h=im.size;ys,xs=np.nonzero(np.array(al))
  sc=nw/(xs.max()+1-xs.min())
  if stretch:
    a0,b0,f=stretch;mid=im.crop((a0,0,b0,h)).resize((round((b0-a0)*f),h),Image.NEAREST);ni=Image.new('RGBA',(w+mid.width-(b0-a0),h),(0,0,0,0))
    ni.paste(im.crop((0,0,a0,h)),(0,0));ni.paste(mid,(a0,0));ni.paste(im.crop((b0,0,w,h)),(a0+mid.width,0));im=ni;ys,xs=np.nonzero(np.array(im.getchannel('A')))
  box=(int(xs.min()),int(ys.min()),int(xs.max())+1,int(ys.max())+1);im=im.crop(box)
  if info is not None:info.update(box=box,sc=sc)
  sm=im.resize((round(im.width*sc),round(im.height*sc)),Image.LANCZOS)
  A=np.array(sm);A[...,3]=np.where(A[...,3]<24,0,A[...,3]);return Image.fromarray(A,'RGBA')
def wheels(sm):
  q=sm.load();w,h=sm.size;bot=max(y for y in range(h) for x in range(w) if q[x,y][3])
  cols=[x for x in range(w) if any(q[x,y][3] and max(q[x,y][:3])<90 for y in range(bot-6,bot+1))]
  groups=[];cur=[cols[0]]
  for x in cols[1:]:
    if x-cur[-1]>6:groups.append(cur);cur=[x]
    else:cur.append(x)
  groups.append(cur);groups=sorted(groups,key=len,reverse=True)[:2];groups.sort(key=lambda g:g[0])
  xs=[(g[0]+g[-1])/2 for g in groups];r=max(len(g) for g in groups)/2
  return xs,round(bot-r+0.5,1),round(r,1)
def uri(im):
  b=io.BytesIO();im.save(b,'WEBP',quality=90,method=6,exact=True);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
out={}
for sh in SHEETS:
  for kind in('side','rear','front'):
    if kind not in sh or not __import__('os').path.exists(f"{sh['dir']}/{sh[kind]}"):continue
    src=Image.open(f"{sh['dir']}/{sh[kind]}");w,h=src.size
    for i,n in enumerate(sh['names']):
      cell=src if sh.get('single') else src.crop(((i%2)*w//2,(i//2)*h//2,(i%2)*w//2+w//2,(i//2)*h//2+h//2))
      stc=None;info={}
      if kind=='side' and sh.get('wheels') and n in sh['wheels']:
        xr,xf,wy,wr=sh['wheels'][n];f=sh.get('stretch',{}).get(n)
        if f:stc=(xr+wr,xf-wr,f)
      sm=cutout(cell,(sh['sw'] if kind=='side' else sh.get('fw',sh['rw']) if kind=='front' else sh['rw'])*F,stc,info,True);sm.save(f"{sh['dir']}/{n}_{kind}.png")
      if kind=='front':   # drop stray ground-shadow lines: keep only the heaviest vertical run of rows (gaps < 24px bridge)
        A=np.array(sm)[...,3]>0;rows=A.sum(1);runs=[];st=None;gap=0
        for y,v in enumerate(rows):
          if v>0:
            if st is None:st=y
            last=y;gap=0
          elif st is not None:
            gap+=1
            if gap>=24:runs.append((st,last));st=None
        if st is not None:runs.append((st,last))
        a0,b0=max(runs,key=lambda r:rows[r[0]:r[1]+1].sum());sm=sm.crop((0,a0,sm.width,b0+1))
      if kind=='front':sm=sm.transpose(Image.FLIP_LEFT_RIGHT)   # UK: driver on the car's right = viewer's left
      d=out.setdefault(n,{});d[kind]=uri(sm)
      if kind=='side':
        d['sh']=sm.height
        if sh.get('wheels') and n in sh['wheels']:
          xr,xf,wy,wr=sh['wheels'][n];f=sh.get('stretch',{}).get(n)
          if f:xf=xf+(f-1)*((xf-wr)-(xr+wr))
          bx,by=info['box'][0],info['box'][1];k=info['sc']
          d['sw']=[round((xr-bx)*k,1),round((xf-bx)*k,1)];d['sy']=round((wy-by)*k,1);d['sr']=round(wr*k,1)
        else:
          xs,y,r=wheels(cutout(cell,REF));f2=sh['sw']*F/REF;d['sw']=[round(v*f2,1) for v in xs];d['sy']=round(y*f2,1);d['sr']=round(r*f2,1)

import numpy as np
def bbsize(cell):
  a=np.array(cell.convert('RGB')).astype(int);r,g,b=a[...,0],a[...,1],a[...,2]
  bg=((r>150)&(b>150)&(g<130))|((r>100)&(b>100)&(g<r*.6)&(b>r*.6)&(g<120));ys,xs=np.nonzero(~bg);return xs.max()+1-xs.min(),ys.max()+1-ys.min()
for sh in SHEETS:
  for kind in('r34','f34'):
    f=sh.get(kind)
    if not f or not __import__('os').path.exists(f"{sh['dir']}/{f}"):continue
    src=Image.open(f"{sh['dir']}/{f}");w,h=src.size
    for i,n in enumerate(sh['names']):
      cell=src if sh.get('single') else src.crop(((i%2)*w//2,(i//2)*h//2,(i%2)*w//2+w//2,(i//2)*h//2+h//2))
      bw,bh=bbsize(cell);nw=round(out[n]['sh']*bw/bh)
      sm=cutout(cell,nw,None,{},True);sm.save(f"{sh['dir']}/{n}_{kind}.png");out[n][kind]=uri(sm)
js='const SPRITES={'+','.join("%s:{side:'%s',rear:'%s',%s%ssw:%s,sy:%s,sr:%s}"%(n,d['side'],d['rear'],("front:'%s',"%d['front']) if 'front' in d else '',("r34:'%s',f34:'%s',"%(d['r34'],d['f34'])) if 'r34' in d and 'f34' in d else '',json.dumps(d['sw']),d['sy'],d['sr']) for n,d in out.items() if 'rear' in d)+'};'
s=open('index.html').read()
s=re.sub(r"const SPRITES=\{.*?\};\n</script>",lambda m:js+"\n</script>",s,count=1,flags=re.S)
open('index.html','w').write(s)
print({n:(d['sw'],d['sy'],d['sr']) for n,d in out.items()})
