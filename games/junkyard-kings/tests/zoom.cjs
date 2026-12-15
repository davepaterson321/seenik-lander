const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:1.5,hasTouch:true});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(1500);
const click=(lx,ly)=>p.evaluate(async([lx,ly])=>{const cv=document.querySelector('canvas'),r=cv.getBoundingClientRect(),P=(x,y)=>({clientX:r.left+x/360*r.width,clientY:r.top+y/640*r.height,pointerId:7,bubbles:true,isPrimary:true});cv.dispatchEvent(new PointerEvent('pointerdown',P(lx,ly)));cv.dispatchEvent(new PointerEvent('pointerup',P(lx,ly)));await new Promise(q=>setTimeout(q,150));},[lx,ly]);
await p.evaluate(()=>{const g=__g;g.SV().garage.length=0;const c=g.makeCar(2,'junk');c.dirt=.9;g.SV().garage.push(c);g.SV().cash=900;g.openShop(c);g.SH.tab=0;});
await p.waitForTimeout(500);await p.screenshot({path:OUT+'/zm_1.png'});
await p.evaluate(async()=>{const cv=document.querySelector('canvas'),r=cv.getBoundingClientRect(),P=(x,y,id)=>({clientX:r.left+x/360*r.width,clientY:r.top+y/640*r.height,pointerId:id,bubbles:true,isPrimary:id===1,pointerType:'touch'});
 cv.dispatchEvent(new PointerEvent('pointerdown',P(200,300,1)));cv.dispatchEvent(new PointerEvent('pointerdown',P(250,300,2)));
 for(let k=0;k<20;k++){cv.dispatchEvent(new PointerEvent('pointermove',P(200-k*5,300,1)));cv.dispatchEvent(new PointerEvent('pointermove',P(250-k*5,300,2)));await new Promise(r=>setTimeout(r,16));}
 cv.dispatchEvent(new PointerEvent('pointerup',P(100,300,1)));cv.dispatchEvent(new PointerEvent('pointerup',P(150,300,2)));});
await p.waitForTimeout(300);console.log('zoom',await p.evaluate(()=>JSON.stringify(__g.SH.zm)),'idx',await p.evaluate(()=>__g.DIRTC&&__g.DIRTC.idx));await p.screenshot({path:OUT+'/zm_2.png'});
await p.evaluate(async()=>{const cv=document.querySelector('canvas'),r=cv.getBoundingClientRect(),P=(x,y)=>({clientX:r.left+x/360*r.width,clientY:r.top+y/640*r.height,pointerId:3,bubbles:true,isPrimary:true,pointerType:'touch'});
 cv.dispatchEvent(new PointerEvent('pointerdown',P(100,250)));for(let k=0;k<40;k++){cv.dispatchEvent(new PointerEvent('pointermove',P(100+k*4,250+(k%2)*8)));await new Promise(r=>setTimeout(r,16));}cv.dispatchEvent(new PointerEvent('pointerup',P(260,250)));});
await p.waitForTimeout(400);await p.screenshot({path:OUT+'/zm_3.png'});
await b.close();console.log(errs);})();