# Cuts assets/wheels_sheet_src.png (4x3 grid, magenta bg) into 12 wheel sprites (128px) and rewrites const WHEELS in index.html
import base64,io,re
from PIL import Image
src=Image.open('assets/wheels_sheet_src.png').convert('RGBA');W,H=src.size;cw,ch=W//4,H//3;px=src.load()
def isbg(r,g,b):return r>150 and b>150 and g<130
out=[]
for i in range(12):
  ox,oy=(i%4)*cw,(i//4)*ch;cell=src.crop((ox,oy,ox+cw,oy+ch));q=cell.load()
  xs=[];ys=[]
  for y in range(ch):
    for x in range(cw):
      r,g,b,a=q[x,y]
      if isbg(r,g,b):q[x,y]=(0,0,0,0)
      else:xs.append(x);ys.append(y)
  x0,x1,y0,y1=min(xs),max(xs)+1,min(ys),max(ys)+1;cx,cy=(x0+x1)/2,(y0+y1)/2;r=max(x1-x0,y1-y0)/2
  sq=cell.crop((round(cx-r),round(cy-r),round(cx+r),round(cy+r))).resize((128,128),Image.BOX)
  p=sq.load()
  for y in range(128):
    for x in range(128):
      R,G,B,A=p[x,y]
      if A<140 or (R>120 and B>120 and G<R*.7 and B>R*.55):p[x,y]=(0,0,0,0)
      else:p[x,y]=(R,G,B,255)
  sq.save(f'assets/wheel_{i+1}.png');b=io.BytesIO();sq.save(b,'PNG',optimize=True);out.append('data:image/png;base64,'+base64.b64encode(b.getvalue()).decode())
js='const WHEELS=['+','.join("'%s'"%u for u in out)+'];'
s=open('index.html').read();s=re.sub(r"const WHEELS=\[.*?\];",lambda m:js,s,count=1,flags=re.S);open('index.html','w').write(s)
print('ok',len(js))
