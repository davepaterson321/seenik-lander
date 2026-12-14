# Cuts assets/wheels_sheet_src.png (4x3 grid, magenta bg) into 12 wheel sprites (128px) and rewrites const WHEELS in index.html
import base64,io,re
from PIL import Image
import hires as HR
src=Image.open('assets/wheels_sheet_src.png').convert('RGBA');W,H=src.size;cw,ch=W//4,H//3;px=src.load()
def isbg(r,g,b):return r>150 and b>150 and g<130
out=[]
for i in range(12):
  ox,oy=(i%4)*cw,(i//4)*ch;cell=src.crop((ox,oy,ox+cw,oy+ch));q=cell.load()
  cell=HR.key(cell);x0,y0,x1,y1=HR.bbox(cell);cx,cy=(x0+x1)/2,(y0+y1)/2;r=max(x1-x0,y1-y0)/2
  sq=HR.smooth(cell.crop((round(cx-r),round(cy-r),round(cx+r),round(cy+r))),(256,256))
  sq.save(f'assets/wheel_{i+1}.png');out.append(HR.uri(sq))
js='const WHEELS=['+','.join("'%s'"%u for u in out)+'];'
s=open('index.html').read();s=re.sub(r"const WHEELS=\[.*?\];",lambda m:js,s,count=1,flags=re.S);open('index.html','w').write(s)
print('ok',len(js))
