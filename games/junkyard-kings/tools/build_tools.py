# cut sponge / hose / gun / cloth out of tools/src/tools_sheet.png and embed as data URIs in index.html
import hires as HR,re,json
from PIL import Image
im=Image.open('src/tools_sheet.png').convert('RGB');W,H=im.size
import numpy as np
from PIL import ImageFilter
def key2(im):
  a=np.array(im.convert('RGBA')).astype(int);d=np.sqrt((a[...,0]-255)**2+a[...,1]**2+(a[...,2]-255)**2)
  a[...,3]=np.where(d<95,0,255);o=Image.fromarray(a.astype('uint8'),'RGBA');o.putalpha(o.getchannel('A').filter(ImageFilter.MinFilter(3)));return o
k=key2(im)
def part(x0,x1,y0=0,y1=None,w=300):
  c=k.crop((x0,y0,x1,y1 or H));b=HR.bbox(c);c=c.crop(b);h=round(c.height*w/c.width);return HR.smooth(c,(w,h))
out={'sponge':part(0,int(W*.34)),'hose':part(int(W*.34),int(W*.65)),'cloth':part(int(W*.66),W)}
g=k.crop((int(W*.43),0,int(W*.66),int(H*.50)));ga=np.array(g);gr=(ga[...,1].astype(int)>ga[...,0].astype(int)+25)&(ga[...,1]>ga[...,2])&(ga[...,0]<150);ga[...,3]=np.where(gr,0,ga[...,3])
def keep_big(a):
  m=a[...,3]>0;lab=np.zeros(m.shape,int);n=0;sizes=[0]
  for y,x in zip(*np.nonzero(m)):
    if lab[y,x]:continue
    n+=1;st=[(y,x)];lab[y,x]=n;c=0
    while st:
      yy,xx=st.pop();c+=1
      for dy in(-1,0,1):
        for dx in(-1,0,1):
          y2,x2=yy+dy,xx+dx
          if 0<=y2<m.shape[0] and 0<=x2<m.shape[1] and m[y2,x2] and not lab[y2,x2]:lab[y2,x2]=n;st.append((y2,x2))
    sizes.append(c)
  a[...,3]=np.where(lab==int(np.argmax(sizes)),a[...,3],0);return a
ga=keep_big(ga);g=Image.fromarray(ga,'RGBA');b=HR.bbox(g);out['gun']=HR.smooth(g.crop(b),(260,round((b[3]-b[1])*260/(b[2]-b[0]))))
js='const TOOLSRC='+json.dumps({n:HR.uri(i,'PNG') for n,i in out.items()})+';const TOOLIMG={};for(const n in TOOLSRC){const im=new Image();im.onload=()=>{TOOLIMG[n]=im;};im.src=TOOLSRC[n];}\n'
for n,i in out.items():print(n,i.size)
p='../index.html';s=open(p).read()
s=re.sub(r"const TOOLSRC=.*?\n","",s,flags=re.S) if 'const TOOLSRC=' in s else s
s=s.replace("function inkS(",js+"function inkS(",1)
open(p,'w').write(s)
