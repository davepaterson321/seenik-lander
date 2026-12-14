# shared: key magenta out at source res, erode fringe, smooth-resize with soft alpha (webp/png data-uri helpers)
import numpy as np,io,base64
from PIL import Image,ImageFilter
def key(im,erode=True):
  a=np.array(im.convert('RGBA')).astype(int);r,g,b=a[...,0],a[...,1],a[...,2]
  bg=((r>150)&(b>150)&(g<130))|((r>100)&(b>100)&(g<r*.6)&(b>r*.6)&(g<120))
  a[...,3]=np.where(bg,0,255);im=Image.fromarray(a.astype('uint8'),'RGBA')
  if erode:im.putalpha(im.getchannel('A').filter(ImageFilter.MinFilter(3)))
  return im
def bbox(im):
  ys,xs=np.nonzero(np.array(im.getchannel('A')));return int(xs.min()),int(ys.min()),int(xs.max())+1,int(ys.max())+1
def smooth(im,size,cut=24):
  sm=im.resize(size,Image.LANCZOS);A=np.array(sm);A[...,3]=np.where(A[...,3]<cut,0,A[...,3]);return Image.fromarray(A,'RGBA').copy()
def uri(im,fmt='WEBP',q=90):
  b=io.BytesIO()
  if fmt=='WEBP':im.save(b,'WEBP',quality=q,method=6,exact=True);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
  im.save(b,'PNG',optimize=True);return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
