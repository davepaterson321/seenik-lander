const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:1});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(2500);
await p.evaluate(()=>{const g=__g;g.SV().tod=0;g.scr='hub';});await p.waitForTimeout(400);await p.screenshot({path:OUT+'/t_hub.png'});
// find a car/slot/tier out of stock
const r=await p.evaluate(()=>{const g=__g,c=g.makeCar(3,'clean');c.dead=null;g.SV().garage.push(c);g.openShop(c);for(let t=3;t>=1;t--)for(let i=0;i<5;i++)if(g.partStock(c,t,i)==='out')return [c.id,i,t];return null;});console.log('out',r);
await p.evaluate(([id,i,t])=>{const g=__g,c=g.SV().garage.find(q=>q.id===id);g.partOut(c,t,i);},r);await p.waitForTimeout(400);await p.screenshot({path:OUT+'/t_out.png'});
await p.evaluate(([id,i,t])=>{const g=__g;g.modal.bt[0].f();g.SV().cash=5000;g.modal.bt[0].f&&0;},r);
const before=await p.evaluate(()=>__g.SV().garage[1].orders);console.log('orders',JSON.stringify(before));
await p.evaluate(()=>__g.advTime(8));console.log('stock',await p.evaluate(()=>JSON.stringify(__g.SV().garage[1].stock)));
// errand
await p.evaluate(([id,i,t])=>{const g=__g;g.closeModal();const c=g.SV().garage.find(q=>q.id===id);c.stock=[];g.startErrand({k:'part',car:c,s:i,t,txt:'Parts shop'});g.TS.x=750;g.TS.y=900;g.TS.v=0;},r);
await p.waitForTimeout(500);await p.screenshot({path:OUT+'/t_err.png',clip:{x:0,y:0,width:402,height:300}});
await p.waitForTimeout(700);console.log('dbg',await p.evaluate(()=>{const t=__g.TS;return t&&[t.x,t.y,t.v,!!__g.modal,__g.modal&&__g.modal.title,t.er&&t.er.k];}));
console.log('stock after errand',await p.evaluate(()=>JSON.stringify(__g.SV().garage[1].stock)),await p.evaluate(()=>__g.scr));
// night auction
await p.evaluate(()=>{const g=__g;g.SV().tod=3;g.SV().cash=2000;g.startAuction('buy');});await p.waitForTimeout(500);console.log('ses',await p.evaluate(()=>__g.A.ses));await p.screenshot({path:OUT+'/t_night.png'});
await b.close();console.log(errs);})();
