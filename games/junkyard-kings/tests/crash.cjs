const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:1.5,hasTouch:true});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(1500);
const click=(lx,ly)=>p.evaluate(async([lx,ly])=>{const cv=document.querySelector('canvas'),r=cv.getBoundingClientRect(),P=(x,y)=>({clientX:r.left+x/360*r.width,clientY:r.top+y/640*r.height,pointerId:7,bubbles:true,isPrimary:true});cv.dispatchEvent(new PointerEvent('pointerdown',P(lx,ly)));cv.dispatchEvent(new PointerEvent('pointerup',P(lx,ly)));await new Promise(q=>setTimeout(q,150));},[lx,ly]);
await p.evaluate(()=>{const g=__g;g.SV().garage.length=0;const c=g.makeCar(2,0);c.scr={left:[],front:[],right:[],back:[]};c.dent=[];g.SV().garage.push(c);g.openShop(c);g.startDrive(c);g.D.nHit=2;g.D.scrT=3;g.D.scrS=1;});
await p.waitForTimeout(800);await click(312,443);await p.waitForTimeout(900);
console.log(await p.evaluate(()=>JSON.stringify({scr:__g.SH.car.scr,dent:__g.SH.car.dent.length,n:Object.values(__g.SH.car.scr).map(a=>a.length)})).then?'':await p.evaluate(()=>JSON.stringify({n:Object.values(__g.SH.car.scr).map(a=>a.length),dent:__g.SH.car.dent.length,val:__g.value(__g.SH.car)})));
await p.screenshot({path:OUT+'/dm_4.png'});
await b.close();console.log(errs);})();