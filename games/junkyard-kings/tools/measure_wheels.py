# usage: measure_wheels.py sheet.png name1 name2 name3 name4   (2x2 grid; wheels found from the grey rims near rough y)
# prints cell-relative (rear x, front x, y, tyre radius) lines to paste into SHEETS 'wheels'
import sys
from PIL import Image
src=Image.open(sys.argv[1]).convert('RGB');W,H=src.size;px=src.load();names=sys.argv[2:]
def isbg(r,g,b):return r>150 and b>150 and g<130
for i,n in enumerate(names):
  ox,oy=(i%2)*W//2,(i//2)*H//2;out=[]
  # rough: scan lower part of the cell for rim-grey clusters
  pts=[(x,y) for y in range(oy+int(H*.12),oy+H//2-30) for x in range(ox,ox+W//2) if (lambda r,g,b:max(r,g,b)-min(r,g,b)<26 and 105<max(r,g,b)<215)(*px[x,y])]
  low=[p for p in pts if p[1]>oy+H//2*.58]
  xs=sorted(set(p[0] for p in low));grp=[[xs[0]]]
  for x in xs[1:]:
    if x-grp[-1][-1]>40:grp.append([x])
    else:grp[-1].append(x)
  grp=sorted(grp,key=len,reverse=True)[:2];grp.sort(key=lambda g:g[0])
  res=[]
  for g in grp:
    cx0=(g[0]+g[-1])/2;cy0=sum(p[1] for p in low if g[0]<=p[0]<=g[-1])/max(1,len([p for p in low if g[0]<=p[0]<=g[-1]]))
    q=[p for p in pts if (p[0]-cx0)**2+(p[1]-cy0)**2<60**2]
    mx=sum(p[0] for p in q)/len(q);my=sum(p[1] for p in q)/len(q);q=[p for p in q if (p[0]-mx)**2+(p[1]-my)**2<48**2]
    mx=sum(p[0] for p in q)/len(q);my=sum(p[1] for p in q)/len(q)
    bot=max(y for y in range(int(my),int(my)+90) if any(not isbg(*px[x,y]) for x in range(int(mx)-6,int(mx)+7)))
    res.append((round(mx-ox),round(my-oy),bot-round(my)+1))
  print(f"'{n}':({res[0][0]},{res[1][0]},{round((res[0][1]+res[1][1])/2)},{round((res[0][2]+res[1][2])/2)}),")
