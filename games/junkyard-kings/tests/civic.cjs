const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:2,hasTouch:true});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(1500);
const click=(lx,ly)=>p.evaluate(async([lx,ly])=>{const cv=document.querySelector('canvas'),r=cv.getBoundingClientRect(),P=(x,y)=>({clientX:r.left+x/360*r.width,clientY:r.top+y/640*r.height,pointerId:7,bubbles:true,isPrimary:true});cv.dispatchEvent(new PointerEvent('pointerdown',P(lx,ly)));cv.dispatchEvent(new PointerEvent('pointerup',P(lx,ly)));await new Promise(q=>setTimeout(q,120));},[lx,ly]);
for(const [n,rim] of [['dirty',0],['rim',4]]){
await p.evaluate(rim=>{const g=__g;const c=g.makeCar(2,'junk');c.dirt=rim?0:.7;c.rim=rim;g.SV().garage.push(c);g.SV().cash=500;g.openShop(c);if(rim)g.SH.tab=2;},rim);await p.waitForTimeout(800);
await p.screenshot({path:OUT+'/civ_'+n+'_side.png'});
if(!rim){for(const [k,i] of [['front',1],['right',2],['back',3]]){await click(14+Math.floor(332/4)*i+10,162);await p.waitForTimeout(500);await p.screenshot({path:OUT+'/civ_'+n+'_'+k+'.png'});}}
}
await b.close();console.log(errs);})();
