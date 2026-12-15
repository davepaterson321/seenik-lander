const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:1.5,hasTouch:true});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(1500);
const click=(lx,ly)=>p.evaluate(async([lx,ly])=>{const cv=document.querySelector('canvas'),r=cv.getBoundingClientRect(),P=(x,y)=>({clientX:r.left+x/360*r.width,clientY:r.top+y/640*r.height,pointerId:7,bubbles:true,isPrimary:true});cv.dispatchEvent(new PointerEvent('pointerdown',P(lx,ly)));cv.dispatchEvent(new PointerEvent('pointerup',P(lx,ly)));await new Promise(q=>setTimeout(q,120));},[lx,ly]);
const scrub=(y0,y1,x0,x1,step=8)=>p.evaluate(async([y0,y1,x0,x1,step])=>{const cv=document.querySelector('canvas'),r=cv.getBoundingClientRect(),P=(lx,ly)=>({clientX:r.left+lx/360*r.width,clientY:r.top+ly/640*r.height,pointerId:5,bubbles:true,isPrimary:true});const sl=ms=>new Promise(q=>setTimeout(q,ms));
 for(let y=y0;y<=y1;y+=step){cv.dispatchEvent(new PointerEvent('pointerdown',P(x0,y)));for(let k=0;k<=12;k++){cv.dispatchEvent(new PointerEvent('pointermove',P(x0+k*(x1-x0)/12,y+(k%2?4:0))));}cv.dispatchEvent(new PointerEvent('pointerup',P(x1,y)));await sl(30);}},[y0,y1,x0,x1,step]);
const which=process.argv[3]||'size';
if(which==='size'){
 for(const [n,i] of [['up',0],['civic',2],['hilux',25],['transit',27]]){
  await p.evaluate(i=>{const g=__g;g.SV().garage.length=0;const c=g.makeCar(i,'junk');c.dirt=.8;g.SV().garage.push(c);g.openShop(c);},i);await p.waitForTimeout(700);
  await p.screenshot({path:OUT+'/sz_'+n+'_side.png'});
  await click(14+Math.floor(332/4)*1+10,162);await p.waitForTimeout(500);await p.screenshot({path:OUT+'/sz_'+n+'_front.png'});
 }
}else{
 await p.evaluate(()=>{const g=__g;g.SV().garage.length=0;const c=g.makeCar(0,'junk');c.dirt=.8;g.SV().garage.push(c);g.openShop(c);});await p.waitForTimeout(700);
 await click(68,488);
 await scrub(300,330,150,200,6);await p.waitForTimeout(600);await p.screenshot({path:OUT+'/cv_1small.png'});
 await scrub(250,400,20,340,8);await p.waitForTimeout(800);await p.screenshot({path:OUT+'/cv_2full.png'});
}
await b.close();console.log(errs);})();
