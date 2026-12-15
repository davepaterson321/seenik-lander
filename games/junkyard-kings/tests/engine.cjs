const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:1.5,hasTouch:true});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(1500);
const click=(lx,ly)=>p.evaluate(async([lx,ly])=>{const cv=document.querySelector('canvas'),r=cv.getBoundingClientRect(),P=(x,y)=>({clientX:r.left+x/360*r.width,clientY:r.top+y/640*r.height,pointerId:7,bubbles:true,isPrimary:true});cv.dispatchEvent(new PointerEvent('pointerdown',P(lx,ly)));cv.dispatchEvent(new PointerEvent('pointerup',P(lx,ly)));await new Promise(q=>setTimeout(q,150));},[lx,ly]);
const drag=(pts)=>p.evaluate(async(pts)=>{const cv=document.querySelector('canvas'),r=cv.getBoundingClientRect(),P=(x,y)=>({clientX:r.left+x/360*r.width,clientY:r.top+y/640*r.height,pointerId:5,bubbles:true,isPrimary:true,pointerType:'touch'});
 cv.dispatchEvent(new PointerEvent('pointerdown',P(pts[0][0],pts[0][1])));for(const q of pts.slice(1)){cv.dispatchEvent(new PointerEvent('pointermove',P(q[0],q[1])));await new Promise(r=>setTimeout(r,16));}cv.dispatchEvent(new PointerEvent('pointerup',P(pts[pts.length-1][0],pts[pts.length-1][1])));},pts);
await p.evaluate(()=>{const g=__g;g.SV().garage.length=0;const c=g.makeCar(2,'junk');c.t=[0,1,0,1,1,1];g.SV().garage.push(c);g.SV().cash=900;g.openShop(c);g.SH.tab=1;});
await p.waitForTimeout(500);await p.screenshot({path:OUT+'/en_1list.png'});
await click(100,470);await p.waitForTimeout(400);console.log('slot',await p.evaluate(()=>__g.SH.slot));await p.screenshot({path:OUT+'/en_2sel.png'});
await click(180,498);await p.waitForTimeout(400);console.log('fix',await p.evaluate(()=>JSON.stringify(__g.SH.fix&&{j:__g.SH.fix.j,k:__g.SH.fix.jobs})));await p.screenshot({path:OUT+'/en_3fix.png'});
for(let n=0;n<8;n++){const st=await p.evaluate(()=>{const F=__g.SH.fix;return F&&{k:F.jobs[F.j],tx:F.tx,ty:F.ty,sx:F.sx,sy:F.sy}});if(!st)break;
 if(st.k==='scrub'){const pts=[];for(let q=0;q<30;q++)pts.push([100+(q%2)*160,230+q*3]);await drag(pts);}
 else if(st.k==='shake'){const pts=[];for(let q=0;q<30;q++)pts.push([150+(q%2)*60,270]);await drag(pts);}
 else if(st.k==='tap'){for(let q=0;q<3;q++){const t=await p.evaluate(()=>({x:__g.SH.fix.tx,y:__g.SH.fix.ty}));await click(t.x,t.y);await p.waitForTimeout(150);}}
 else if(st.k==='twist'){const pts=[];for(let q=0;q<60;q++){const a=q/60*Math.PI*2*1.6;pts.push([180+Math.cos(a)*70,270+Math.sin(a)*70]);}await drag(pts);}
 else if(st.k==='drag'){await drag([[56,350],[100,320],[st.sx,st.sy]]);}
 else if(st.k==='hold'){await p.evaluate(async()=>{const cv=document.querySelector('canvas'),r=cv.getBoundingClientRect(),P=(x,y)=>({clientX:r.left+x/360*r.width,clientY:r.top+y/640*r.height,pointerId:5,bubbles:true,isPrimary:true,pointerType:'touch'});cv.dispatchEvent(new PointerEvent('pointerdown',P(180,350)));await new Promise(r=>setTimeout(r,2000));cv.dispatchEvent(new PointerEvent('pointerup',P(180,350)));});}
 await p.waitForTimeout(300);if(n===0)await p.screenshot({path:OUT+'/en_4job.png'});}
console.log('after',await p.evaluate(()=>JSON.stringify({fix:!!__g.SH.fix,t:__g.SH.car.t,cash:__g.SV().cash})));
await p.screenshot({path:OUT+'/en_5done.png'});
await click(300,451);await p.waitForTimeout(300);await click(100,512);await p.waitForTimeout(300);await click(52,560);await p.waitForTimeout(300);await p.screenshot({path:OUT+'/en_6buy.png'});
console.log('buy',await p.evaluate(()=>JSON.stringify({t:__g.SH.car.t,cash:__g.SV().cash,slot:__g.SH.slot})));
await b.close();console.log(errs);})();