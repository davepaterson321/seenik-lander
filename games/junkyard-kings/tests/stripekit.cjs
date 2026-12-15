const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:1.5,hasTouch:true});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(1500);
const click=(lx,ly)=>p.evaluate(async([lx,ly])=>{const cv=document.querySelector('canvas'),r=cv.getBoundingClientRect(),P=(x,y)=>({clientX:r.left+x/360*r.width,clientY:r.top+y/640*r.height,pointerId:7,bubbles:true,isPrimary:true});cv.dispatchEvent(new PointerEvent('pointerdown',P(lx,ly)));cv.dispatchEvent(new PointerEvent('pointerup',P(lx,ly)));await new Promise(q=>setTimeout(q,160));},[lx,ly]);
let n=0;
for(const [mi,col] of [[1,'#2f6fd0'],[2,'#d03a30'],[11,'#e8e8ec'],[25,'#43a24a']]){
 await p.evaluate(([mi,col])=>{const g=__g;g.SV().garage.length=0;const c=g.makeCar(mi,'junk');c.dirt=0;c.shine=1;c.col=col;g.SV().garage.push(c);g.SV().cash=900;g.openShop(c);g.SH.tab=3;g.SH.page=3;},[mi,col]);await p.waitForTimeout(600);
 await p.screenshot({path:OUT+`/sk_${n}_a.png`});
 await click(14+3*37+16,496);   // main colour: yellow
 await click(14+6*33+15,552);   // second colour: blue
 await p.waitForTimeout(500);await p.screenshot({path:OUT+`/sk_${n}_b.png`});
 if(n===0){await click(296,146);await p.waitForTimeout(400);console.log(await p.evaluate(()=>JSON.stringify(__g.SH.car.stripe)));}
 n++;}
await p.evaluate(()=>{const g=__g;const c=g.makeCar(1,'junk');c.dirt=0;c.shine=1;c.col='#d03a30';c.stripe={a:'#f4f4f8',b:'#14161c'};g.SV().garage.length=0;g.SV().garage.push(c);g.openShop(c);g.SH.tab=0;});await p.waitForTimeout(600);
await click(14+83+10,162);await p.waitForTimeout(500);await p.screenshot({path:OUT+'/sk_wash_front.png',clip:{x:0,y:200,width:402,height:290}});
await b.close();console.log(errs);})();
