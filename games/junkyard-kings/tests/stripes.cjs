const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:2,hasTouch:true});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(1500);
const click=(lx,ly)=>p.evaluate(async([lx,ly])=>{const cv=document.querySelector('canvas'),r=cv.getBoundingClientRect(),P=(x,y)=>({clientX:r.left+x/360*r.width,clientY:r.top+y/640*r.height,pointerId:7,bubbles:true,isPrimary:true});cv.dispatchEvent(new PointerEvent('pointerdown',P(lx,ly)));cv.dispatchEvent(new PointerEvent('pointerup',P(lx,ly)));await new Promise(q=>setTimeout(q,150));},[lx,ly]);
const list=(process.argv[3]||'1:#2f6fd0,1:#e8e8ec').split(',');let n=0;
for(const it of list){const [mi,col]=it.split(':');
  await p.evaluate(([mi,col])=>{const g=__g;g.SV().garage.length=0;const c=g.makeCar(+mi,'junk');c.dirt=0;c.shine=1;c.col=col;c.wrap='stripes';g.SV().garage.push(c);g.openShop(c);g.SH.tab=0;},[mi,col]);await p.waitForTimeout(700);
  for(let v=0;v<4;v++){await click(14+83*v+10,162);await p.waitForTimeout(450);await p.screenshot({path:OUT+`/st_${n}_${v}.png`,clip:{x:0,y:230,width:402,height:240}});}
  n++;}
await b.close();console.log(errs);})();
