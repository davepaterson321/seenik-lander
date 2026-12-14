# Cuts street-scene sheets (2x2, magenta sky, cyan windows) into 384x256 backdrops; finds the kerb row; rewrites const SCENES in index.html
import base64,io,json,re,os
from PIL import Image
import hires as HR
SHEETS=['assets/scenes1_src.png','assets/scenes2_src.png']
def isbg(r,g,b):return r>150 and b>150 and g<130
uri=lambda im:HR.uri(im,'PNG')
out=[]
for path in SHEETS:
  if not os.path.exists(path):continue
  src=Image.open(path).convert('RGBA');W,H=src.size;cw,ch=W//2,H//2
  for i in range(4):
    cell=HR.key(src.crop(((i%2)*cw,(i//2)*ch,(i%2)*cw+cw,(i//2)*ch+ch)),erode=False)
    im=HR.smooth(cell,(768,round(ch*768/cw)),cut=100);p=im.load();w,h=im.size
    for y in range(h-8,h):
      for x in range(w):p[x,y]=p[x,h-9]
    # kerb row: top of the uniform grey road band at the bottom
    k=h-9
    for y in range(h-9,h//2,-1):
      row=[p[x,y] for x in range(w)];road=sum(1 for R,G,B,A in row if A and abs(R-G)<14 and abs(G-B)<16 and 55<R<125)
      if road<w*.8:break
      k=y
    im.save(f'assets/scene_{len(out)}.png');out.append({'img':uri(im),'kerb':k/2});print(len(out)-1,im.size,'kerb',k)
js='const SCENES=['+','.join("{img:'%s',kerb:%s}"%(o['img'],o['kerb']) for o in out)+'];'
s=open('index.html').read()
if 'const SCENES=' in s:s=re.sub(r"const SCENES=\[.*?\];",lambda m:js,s,count=1,flags=re.S)
else:s=s.replace("<script>const WHEELS=[","<script>"+js+"</script>\n<script>const WHEELS=[",1)
open('index.html','w').write(s)
