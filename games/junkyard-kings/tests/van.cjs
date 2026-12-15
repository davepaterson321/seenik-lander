const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:1.5,hasTouch:true});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(1500);
const click=(lx,ly)=>p.evaluate(async([lx,ly])=>{const cv=document.querySelector('canvas'),r=cv.getBoundingClientRect(),P=(x,y)=>({clientX:r.left+x/360*r.width,clientY:r.top+y/640*r.height,pointerId:7,bubbles:true,isPrimary:true});cv.dispatchEvent(new PointerEvent('pointerdown',P(lx,ly)));cv.dispatchEvent(new PointerEvent('pointerup',P(lx,ly)));await new Promise(q=>setTimeout(q,160));},[lx,ly]);
let n=0;
for(const [col,a,bb] of [['#e8e8ec','#2f6fd0','#e23b4a'],['#2f6fd0','#f4f4f8',null],['#c8423a','#14161c','#f2c230']]){
 await p.evaluate(([col,a,bb])=>{const g=__g;g.SV().garage.length=0;const c=g.makeCar(28,'junk');c.dirt=0;c.shine=1;c.col=col;c.stripe={a,b:bb};g.SV().garage.push(c);g.openShop(c);g.SH.tab=0;},[col,a,bb]);await p.waitForTimeout(600);
 await click(14+83+10,162);await p.waitForTimeout(450);await p.screenshot({path:OUT+`/van_${n}_f.png`,clip:{x:0,y:200,width:402,height:290}});
 await click(14+83*3+10,162);await p.waitForTimeout(450);await p.screenshot({path:OUT+`/van_${n}_b.png`,clip:{x:0,y:200,width:402,height:290}});n++;}
await b.close();console.log(errs);})();
