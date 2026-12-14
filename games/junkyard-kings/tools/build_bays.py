# Cuts assets/bays_sheet_src.png (2x2 empty engine bays, magenta bg) into 4 bay images (340px wide) + plate centres; rewrites const BAYS in index.html
import base64,io,json,re
from PIL import Image,ImageDraw
src=Image.open('assets/bays_sheet_src.png').convert('RGBA');W,H=src.size;cw,ch=W//2,H//2
# plate centres, cell-relative sheet px: top-left, top-centre, top-right, lower-left, lower-right
PL=[[(258,230),(364,215),(469,228),(284,328),(440,328)],[(244,232),(354,217),(468,230),(269,337),(431,337)],[(258,232),(364,215),(469,232),(284,330),(440,330)],[(248,227),(358,213),(468,227),(270,335),(442,335)]]
def isbg(r,g,b):return r>150 and b>150 and g<130
out=[];dbg=Image.new('RGBA',(340*4,260),(40,40,60,255))
for i in range(4):
  ox,oy=(i%2)*cw,(i//2)*ch;cell=src.crop((ox,oy,ox+cw,oy+ch));q=cell.load();xs=[];ys=[]
  for y in range(ch):
    for x in range(cw):
      r,g,b,a=q[x,y]
      if isbg(r,g,b):q[x,y]=(0,0,0,0)
      else:xs.append(x);ys.append(y)
  x0,x1,y0,y1=min(xs),max(xs)+1,min(ys),max(ys)+1;sc=340/(x1-x0)
  im=cell.crop((x0,y0,x1,y1)).resize((340,round((y1-y0)*sc)),Image.BOX);p=im.load()
  for y in range(im.height):
    for x in range(im.width):
      R,G,B,A=p[x,y]
      if A<140 or (R>120 and B>120 and G<R*.7 and B>R*.55):p[x,y]=(0,0,0,0)
      else:p[x,y]=(R,G,B,255)
  pts=[[round((px-x0)*sc,1),round((py-y0)*sc,1)] for px,py in PL[i]]
  im.save(f'assets/bay_{i}.png');b=io.BytesIO();im.save(b,'PNG',optimize=True)
  out.append({'img':'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode(),'pl':pts,'ps':round(66*sc,1)})
  d=im.copy();dr=ImageDraw.Draw(d)
  for px,py in pts:dr.rectangle((px-18,py-14,px+18,py+14),outline=(255,255,0))
  dbg.alpha_composite(d.crop((0,0,340,260)),(i*340,0))
dbg.save('/tmp/claude-0/s/357509212616/scratchpad/bays_dbg.png')
js='const BAYS=['+','.join("{img:'%s',pl:%s,ps:%s}"%(o['img'],json.dumps(o['pl']),o['ps']) for o in out)+'];'
s=open('index.html').read()
if 'const BAYS=' in s:s=re.sub(r"const BAYS=\[.*?\];",lambda m:js,s,count=1,flags=re.S)
else:s=s.replace("<script>const WHEELS=[","<script>"+js+"</script>\n<script>const WHEELS=[",1)
open('index.html','w').write(s);print('ok',[o['pl'][0] for o in out],[round(len(o['img'])/1000) for o in out])
