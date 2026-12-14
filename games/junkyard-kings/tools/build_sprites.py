# Cuts generated sheets (2x2 grids, magenta bg, lime-green body paint) into per-car side/rear sprites,
# detects wheel positions, and rewrites the SPRITES block in index.html.
# usage: python3 tools/build_sprites.py   (edit SHEETS to add more)
import base64,io,json,re
from PIL import Image
# sw/rw = native pixel width of side/rear sprites; relative car size is encoded here (Civic rear 104 = reference)
SHEETS=[{'dir':'assets/city','names':['fiat500c','mini','up','aygo'],'side':'side_sheet_src.png','rear':'rear_sheet_src.png','sw':128,'rw':94},
        {'dir':'assets','names':['civic'],'side':'civic_side_src.png','rear':'civic_rear_src.png','single':True,'sw':142,'rw':104},
        {'dir':'assets/crossover','names':['juke','puma','evoque','sportage'],'side':'side_sheet_src.png','rear':'rear_sheet_src.png','sw':150,'rw':110}]
REF=150
def isbg(r,g,b):return r>150 and b>150 and g<130
def cutout(im,nw):
  im=im.convert('RGBA');px=im.load();w,h=im.size;xs=[];ys=[]
  for y in range(h):
    for x in range(w):
      r,g,b,a=px[x,y]
      if isbg(r,g,b):px[x,y]=(0,0,0,0)
      else:xs.append(x);ys.append(y)
  im=im.crop((min(xs),min(ys),max(xs)+1,max(ys)+1));nh=round(im.height*nw/im.width)
  sm=im.resize((nw,nh),Image.NEAREST);q=sm.load()
  for y in range(nh):
    for x in range(nw):
      r,g,b,a=q[x,y]
      if a<128 or isbg(r,g,b) or (r>100 and b>100 and g<r*.6 and b>r*.6 and g<120):q[x,y]=(0,0,0,0)
      else:q[x,y]=(r,g,b,255)
  return sm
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
  b=io.BytesIO();im.save(b,'PNG',optimize=True);return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
out={}
for sh in SHEETS:
  for kind in('side','rear'):
    if not __import__('os').path.exists(f"{sh['dir']}/{sh[kind]}"):continue
    src=Image.open(f"{sh['dir']}/{sh[kind]}");w,h=src.size
    for i,n in enumerate(sh['names']):
      cell=src if sh.get('single') else src.crop(((i%2)*w//2,(i//2)*h//2,(i%2)*w//2+w//2,(i//2)*h//2+h//2))
      sm=cutout(cell,sh['sw'] if kind=='side' else sh['rw']);sm.save(f"{sh['dir']}/{n}_{kind}.png")
      d=out.setdefault(n,{});d[kind]=uri(sm)
      if kind=='side':
        xs,y,r=wheels(cutout(cell,REF));f=sh['sw']/REF;d['sw']=[round(v*f,1) for v in xs];d['sy']=round(y*f,1);d['sr']=round(r*f,1)  # detect at REF width, then scale
js='const SPRITES={'+','.join("%s:{side:'%s',rear:'%s',sw:%s,sy:%s,sr:%s}"%(n,d['side'],d['rear'],json.dumps(d['sw']),d['sy'],d['sr']) for n,d in out.items() if 'rear' in d)+'};'
s=open('index.html').read()
s=re.sub(r"const SPRITES=\{.*?\};\n</script>",lambda m:js+"\n</script>",s,count=1,flags=re.S)
open('index.html','w').write(s)
print({n:(d['sw'],d['sy'],d['sr']) for n,d in out.items()})
