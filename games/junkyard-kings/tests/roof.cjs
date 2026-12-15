const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:1.5,hasTouch:true});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(1500);
const click=(lx,ly)=>p.evaluate(async([lx,ly])=>{const cv=document.querySelector('canvas'),r=cv.getBoundingClientRect(),P=(x,y)=>({clientX:r.left+x/360*r.width,clientY:r.top+y/640*r.height,pointerId:7,bubbles:true,isPrimary:true});cv.dispatchEvent(new PointerEvent('pointerdown',P(lx,ly)));cv.dispatchEvent(new PointerEvent('pointerup',P(lx,ly)));await new Promise(q=>setTimeout(q,150));},[lx,ly]);
const open=(mi,col,roof,tab,page)=>p.evaluate(([mi,col,roof,tab,page])=>{const g=__g;g.SV().garage.length=0;const c=g.makeCar(mi,'junk');c.dirt=0;c.shine=1;c.col=col;if(roof)c.roof=roof;g.SV().garage.push(c);g.SV().cash=900;g.openShop(c);g.SH.tab=tab;g.SH.page=page||0;},[mi,col,roof,tab,page]);
let n=0;
for(const [mi,col,roof] of [[1,'#c8423a',''],[1,'#e8e8ec',''],[1,'#2f6fd0','#f4f4f6'],[0,'#2f6fd0','#23262e'],[11,'#f2c230','']]){
  await open(mi,col,roof,0);await p.waitForTimeout(700);
  const row=[];
  for(let v=0;v<4;v++){await click(14+83*v+10,162);await p.waitForTimeout(450);await p.screenshot({path:OUT+`/rf_${n}_${v}.png`,clip:{x:0,y:200,width:402,height:290}});}
  n++;
}
await open(1,'#c8423a','',3,1);await p.waitForTimeout(600);await p.screenshot({path:OUT+'/rf_shiny.png'});
await open(1,'#c8423a','',3,2);await p.waitForTimeout(600);await p.screenshot({path:OUT+'/rf_roofpage.png'});
await b.close();console.log(errs);})();
