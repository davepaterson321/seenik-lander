# Cuts engine-part sheets (5 cols x 2 rows: worn row, stock row; magenta bg) into small sprites and rewrites const PARTS in index.html
import base64,io,json,re
from PIL import Image
SHEETS={'petrol':'assets/parts_petrol_src.png','diesel':'assets/parts_diesel_src.png','electric':'assets/parts_electric_src.png'}   # add 'electric' when that sheet exists
def isbg(r,g,b):return r>150 and b>150 and g<130
def uri(im):
  b=io.BytesIO();im.save(b,'PNG',optimize=True);return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
out={}
for fuel,path in SHEETS.items():
  try:src=Image.open(path).convert('RGBA')
  except FileNotFoundError:continue
  W,H=src.size;cw,ch=W//5,H//2;lst=[]
  for col in range(5):
    d={}
    for row,key in enumerate(('w','s')):
      cell=src.crop((col*cw,row*ch,col*cw+cw,row*ch+ch));q=cell.load();xs=[];ys=[]
      for y in range(ch):
        for x in range(cw):
          r,g,b,a=q[x,y]
          if isbg(r,g,b):q[x,y]=(0,0,0,0)
          else:xs.append(x);ys.append(y)
      im=cell.crop((min(xs),min(ys),max(xs)+1,max(ys)+1));k=96/max(im.size);im=im.resize((max(1,round(im.width*k)),max(1,round(im.height*k))),Image.BOX);p=im.load()
      for y in range(im.height):
        for x in range(im.width):
          R,G,B,A=p[x,y]
          if A<140 or (R>120 and B>120 and G<R*.7 and B>R*.55):p[x,y]=(0,0,0,0)
          else:p[x,y]=(R,G,B,255)
      im.save(f'assets/part_{fuel}_{col}_{key}.png');d[key]=uri(im)
    lst.append(d)
  out[fuel]=lst
js='const PARTS={'+','.join("%s:[%s]"%(f,','.join("{w:'%s',s:'%s'}"%(d['w'],d['s']) for d in l)) for f,l in out.items())+'};'
s=open('index.html').read()
if 'const PARTS=' in s:s=re.sub(r"const PARTS=\{.*?\};",lambda m:js,s,count=1,flags=re.S)
else:s=s.replace("<script>const WHEELS=[","<script>"+js+"</script>\n<script>const WHEELS=[",1)
open('index.html','w').write(s);print('ok',len(js))
