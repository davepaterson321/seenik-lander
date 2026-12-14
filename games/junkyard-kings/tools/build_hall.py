# Downscales assets/hall_src.png to 720px wide and rewrites const HALLIMG in index.html (auction warehouse backdrop)
import base64,io,re
from PIL import Image
im=Image.open('assets/hall_src.png').convert('RGB');im=im.resize((720,round(im.height*720/im.width)),Image.BOX).quantize(colors=160,method=Image.MEDIANCUT,dither=Image.NONE).convert('RGB')
im.save('assets/hall.png',optimize=True);b=io.BytesIO();im.save(b,'PNG',optimize=True)
js="const HALLIMG='data:image/png;base64,"+base64.b64encode(b.getvalue()).decode()+"';"
s=open('index.html').read()
if 'const HALLIMG=' in s:s=re.sub(r"const HALLIMG='.*?';",lambda m:js,s,count=1,flags=re.S)
else:s=s.replace("<script>const WHEELS=[","<script>"+js+"</script>\n<script>const WHEELS=[",1)
open('index.html','w').write(s);print('ok',len(js),im.size)
