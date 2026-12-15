const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:1.5,hasTouch:true});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(1500);
const click=(lx,ly)=>p.evaluate(async([lx,ly])=>{const cv=document.querySelector('canvas'),r=cv.getBoundingClientRect(),P=(x,y)=>({clientX:r.left+x/360*r.width,clientY:r.top+y/640*r.height,pointerId:7,bubbles:true,isPrimary:true});cv.dispatchEvent(new PointerEvent('pointerdown',P(lx,ly)));cv.dispatchEvent(new PointerEvent('pointerup',P(lx,ly)));await new Promise(q=>setTimeout(q,150));},[lx,ly]);
await p.evaluate(()=>{const g=__g;g.SV().garage.length=0;const c=g.makeCar(2,'junk');c.dirt=0;g.SV().garage.push(c);g.openShop(c);g.startDrive(c);});
await p.waitForTimeout(1500);await p.screenshot({path:OUT+'/ex_1.png'});
await click(312,443);await p.waitForTimeout(500);console.log('scr',await p.evaluate(()=>String(__g.scr)));
await b.close();console.log(errs);})();