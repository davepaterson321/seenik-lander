const {chromium}=require('playwright');const FI=(process.argv[3]||"0,1,10,11").split(",").map(Number);const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:2,hasTouch:true});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(1500);
const click=(lx,ly)=>p.evaluate(async([lx,ly])=>{const cv=document.querySelector('canvas'),r=cv.getBoundingClientRect(),P=(x,y)=>({clientX:r.left+x/360*r.width,clientY:r.top+y/640*r.height,pointerId:7,bubbles:true,isPrimary:true});cv.dispatchEvent(new PointerEvent('pointerdown',P(lx,ly)));cv.dispatchEvent(new PointerEvent('pointerup',P(lx,ly)));await new Promise(q=>setTimeout(q,120));},[lx,ly]);
for(const i of FI){
await p.evaluate(i=>{const g=__g;const c=g.makeCar(i,'junk');c.dirt=.85;g.SV().garage.push(c);g.SV().cash=500;g.openShop(c);},i);await p.waitForTimeout(700);
console.log(i,await p.evaluate(()=>JSON.stringify(Object.keys(__g.SH.car||{}).slice(0,6))));
await p.screenshot({path:OUT+'/f'+i+'_a.png'});
await click(14+Math.floor(332/4)*1+10,162);await p.waitForTimeout(500);await p.screenshot({path:OUT+'/f'+i+'_b.png'});
}
await b.close();console.log(errs);})();
