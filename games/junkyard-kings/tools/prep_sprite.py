# usage: prep_sprite.py src.png out.png native_width  -> cuts out magenta, crops, nearest-downsamples to native pixel art
import sys,json
from PIL import Image
src,out,nw=sys.argv[1],sys.argv[2],int(sys.argv[3])
im=Image.open(src).convert('RGBA');px=im.load();w,h=im.size
xs=[];ys=[]
for y in range(h):
  for x in range(w):
    r,g,b,a=px[x,y]
    if r>150 and b>150 and g<130:px[x,y]=(0,0,0,0)
    else:xs.append(x);ys.append(y)
box=(min(xs),min(ys),max(xs)+1,max(ys)+1);im=im.crop(box)
sc=nw/im.width;nh=round(im.height*sc)
sm=im.resize((nw,nh),Image.NEAREST);q=sm.load()
for y in range(nh):
  for x in range(nw):
    r,g,b,a=q[x,y]
    if a<128 or (r>100 and b>100 and g<r*.6 and b>r*.6 and g<120):q[x,y]=(0,0,0,0)
    else:q[x,y]=(r,g,b,255)
sm.save(out);print(out,sm.size,'scale',sc,'crop',box)
