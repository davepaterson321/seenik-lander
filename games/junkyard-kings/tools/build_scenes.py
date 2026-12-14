# Cuts street-scene sheets (2x2, magenta sky, cyan windows) into 384x256 backdrops; finds the kerb row; rewrites const SCENES in index.html
import base64,io,json,re,os
from PIL import Image
SHEETS=['assets/scenes1_src.png','assets/scenes2_src.png']
def isbg(r,g,b):return r>150 and b>150 and g<130
def uri(im):
  b=io.BytesIO();im.save(b,'PNG',optimize=True);return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
out=[]
for path in SHEETS:
  if not os.path.exists(path):continue
  src=Image.open(path).convert('RGBA');W,H=src.size;cw,ch=W//2,H//2
  for i in range(4):
    cell=src.crop(((i%2)*cw,(i//2)*ch,(i%2)*cw+cw,(i//2)*ch+ch));q=cell.load()
    for y in range(ch):
      for x in range(cw):
        r,g,b,a=q[x,y]
        if isbg(r,g,b):q[x,y]=(0,0,0,0)
    im=cell.resize((384,round(ch*384/cw)),Image.BOX);p=im.load();w,h=im.size
    for y in range(h):
      for x in range(w):
        R,G,B,A=p[x,y]
        if A<150 or (R>110 and B>110 and G<R*.72 and B>R*.5):p[x,y]=(0,0,0,0)
        else:p[x,y]=(R,G,B,255)
    for y in range(h-3,h):
      for x in range(w):p[x,y]=p[x,h-4]
    # kerb row: top of the uniform grey road band at the bottom
    k=h-4
    for y in range(h-4,h//2,-1):
      row=[p[x,y] for x in range(w)];road=sum(1 for R,G,B,A in row if A and abs(R-G)<14 and abs(G-B)<16 and 55<R<125)
      if road<w*.8:break
      k=y
    im.save(f'assets/scene_{len(out)}.png');out.append({'img':uri(im),'kerb':k});print(len(out)-1,im.size,'kerb',k)
js='const SCENES=['+','.join("{img:'%s',kerb:%d}"%(o['img'],o['kerb']) for o in out)+'];'
s=open('index.html').read()
if 'const SCENES=' in s:s=re.sub(r"const SCENES=\[.*?\];",lambda m:js,s,count=1,flags=re.S)
else:s=s.replace("<script>const WHEELS=[","<script>"+js+"</script>\n<script>const WHEELS=[",1)
open('index.html','w').write(s)
