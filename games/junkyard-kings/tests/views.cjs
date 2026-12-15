const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:2,hasTouch:true});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(1500);
const click=(lx,ly)=>p.evaluate(async([lx,ly])=>{const cv=document.querySelector('canvas'),r=cv.getBoundingClientRect(),P=(x,y)=>({clientX:r.left+x/360*r.width,clientY:r.top+y/640*r.height,pointerId:7,bubbles:true,isPrimary:true});cv.dispatchEvent(new PointerEvent('pointerdown',P(lx,ly)));cv.dispatchEvent(new PointerEvent('pointerup',P(lx,ly)));await new Promise(q=>setTimeout(q,120));},[lx,ly]);
const scrub=(y0,y1,x0,x1)=>p.evaluate(async([y0,y1,x0,x1])=>{const cv=document.querySelector('canvas'),r=cv.getBoundingClientRect(),P=(lx,ly)=>({clientX:r.left+lx/360*r.width,clientY:r.top+ly/640*r.height,pointerId:5,bubbles:true,isPrimary:true});const sl=ms=>new Promise(q=>setTimeout(q,ms));
 for(let y=y0;y<=y1;y+=8){cv.dispatchEvent(new PointerEvent('pointerdown',P(x0,y)));for(let k=0;k<=12;k++){cv.dispatchEvent(new PointerEvent('pointermove',P(x0+k*(x1-x0)/12,y+(k%2?4:0))));}cv.dispatchEvent(new PointerEvent('pointerup',P(x1,y)));await sl(30);}},[y0,y1,x0,x1]);
const snap=async n=>{await p.waitForTimeout(300);await p.screenshot({path:OUT+'/v_'+n+'.png'});};
const st=()=>p.evaluate(()=>__g.SH.car&&JSON.stringify([...Array(1)].map(()=>0))&&0);
await p.evaluate(()=>{const g=__g;const c=g.makeCar(1,'junk');c.col='#d94a3a';c.dirt=.85;g.SV().garage.push(c);g.SV().cash=500;g.openShop(c);});await p.waitForTimeout(700);
await snap('0start');
// try hose (locked)
await click(180,488);await scrub(290,330,40,300);await snap('1locked');
// sponge left
await click(68,488);await scrub(270,400,20,340);await p.waitForTimeout(500);
await click(134,162);await snap('2flip_right');
await scrub(270,400,20,340);await p.waitForTimeout(500);
await click(244,162);await scrub(230,400,30,330);await p.waitForTimeout(600);await snap('3soaped');
// hose
await p.waitForTimeout(800);await click(180,488);console.log('wt',await p.evaluate(()=>__g.SH.wt));
for(const vx of[0,1,2]){await click(14+Math.floor(332/3)*vx+10,162);await p.waitForTimeout(200);await scrub(230,400,20,340);await p.waitForTimeout(500);}
await snap('4rinsed');console.log(await p.evaluate(()=>JSON.stringify([__g.SH.wt,__g.SH.car.dirt])));
await click(14+10,162);await snap('5left');
await b.close();console.log(errs);})();
