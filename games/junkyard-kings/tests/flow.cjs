const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:1,hasTouch:true});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(1500);
const click=(lx,ly)=>p.evaluate(async([lx,ly])=>{const cv=document.querySelector('canvas'),r=cv.getBoundingClientRect(),P=(x,y)=>({clientX:r.left+x/360*r.width,clientY:r.top+y/640*r.height,pointerId:7,bubbles:true,isPrimary:true});cv.dispatchEvent(new PointerEvent('pointerdown',P(lx,ly)));cv.dispatchEvent(new PointerEvent('pointerup',P(lx,ly)));await new Promise(q=>setTimeout(q,120));},[lx,ly]);
const scrub=(y0,y1,x0,x1,step)=>p.evaluate(async([y0,y1,x0,x1,step])=>{const cv=document.querySelector('canvas'),r=cv.getBoundingClientRect(),P=(lx,ly)=>({clientX:r.left+lx/360*r.width,clientY:r.top+ly/640*r.height,pointerId:5,bubbles:true,isPrimary:true});const sl=ms=>new Promise(q=>setTimeout(q,ms));
 for(let y=y0;y<=y1;y+=step){cv.dispatchEvent(new PointerEvent('pointerdown',P(x0,y)));for(let k=0;k<=12;k++){cv.dispatchEvent(new PointerEvent('pointermove',P(x0+k*(x1-x0)/12,y+(k%2?4:0))));}cv.dispatchEvent(new PointerEvent('pointerup',P(x1,y)));await sl(25);}},[y0,y1,x0,x1,step]);
const mi=+(process.argv[3]||2);
await p.evaluate(mi=>{const g=__g;g.SV().garage.length=0;const c=g.makeCar(mi,'junk');c.dirt=.8;g.SV().garage.push(c);g.SV().pol={t:2,left:4};g.openShop(c);},mi);await p.waitForTimeout(700);
const nv=await p.evaluate(()=>0);
for(const [tool,tx] of [['soap',68],['rinse',180],['rinse2',180],['polish',292]]){
  await click(tx,488);
  for(let i=0;i<4;i++){await click(14+83*i+10,162);await scrub(240,405,10,350,7);await p.waitForTimeout(450);}
  await p.waitForTimeout(500);await p.screenshot({path:OUT+'/fl_'+tool+'.png'});
  console.log(tool,await p.evaluate(()=>JSON.stringify({shine:__g.SH.car.shine,dirt:+__g.SH.car.dirt.toFixed(2),pol:__g.SV().pol,wt:__g.SH.wt})));
}
await b.close();console.log(errs);})();
