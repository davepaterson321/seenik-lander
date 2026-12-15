const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:2,hasTouch:true});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(1500);
const pt=(lx,ly)=>p.evaluate(([lx,ly])=>{const r=document.querySelector('canvas').getBoundingClientRect();return[r.left+lx/360*r.width,r.top+ly/640*r.height]},[lx,ly]);
await p.evaluate(()=>{const g=__g;const c=g.makeCar(1,'junk');c.col='#d94a3a';c.dirt=.8;g.SV().garage.push(c);g.openShop(c);});await p.waitForTimeout(700);
for(const t of[0,1,2]){await p.evaluate(t=>{__g.SH.wt=t;if(t===2)__g.SH.car.dirt=0},t);const [a,c]=await pt(200,330);await p.mouse.move(a,c);await p.mouse.down();await p.mouse.move(a+20,c+6,4);await p.waitForTimeout(150);await p.screenshot({path:OUT+'/t_'+t+'.png'});await p.mouse.up();}
console.log(errs);await b.close();})();
