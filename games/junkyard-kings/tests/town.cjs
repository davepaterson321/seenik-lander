const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758}});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(2500);
await p.evaluate(()=>{const g=__g,c=g.SV().garage[0];c.dead=null;c.fuel=1;g.SV().own=c.id;g.townCar();});await p.waitForTimeout(800);await p.screenshot({path:OUT+'/t_0.png'});
// drive: hold GO and turn
await p.keyboard.down('ArrowUp');await p.waitForTimeout(1200);await p.screenshot({path:OUT+'/t_1.png'});
await p.keyboard.down('ArrowRight');await p.waitForTimeout(700);await p.screenshot({path:OUT+'/t_2.png'});
await p.waitForTimeout(500);await p.screenshot({path:OUT+'/t_3.png'});
await p.keyboard.up('ArrowRight');await p.keyboard.down('ArrowLeft');await p.waitForTimeout(900);await p.screenshot({path:OUT+'/t_4.png'});
await p.keyboard.up('ArrowLeft');await p.keyboard.up('ArrowUp');
console.log(await p.evaluate(()=>{const t=__g.TS;return [Math.round(t.x),Math.round(t.y),t.a.toFixed(2),t.hits,t.ai.length,Math.round(t.dist)];}));
// errand
await p.evaluate(()=>{__g.exitTown();__g.townCar({k:'store',txt:'x'});});await p.waitForTimeout(600);
await p.evaluate(()=>{const t=__g.TS,po=t.er&&{x:1350,y:300};t.x=1350;t.y=300;t.v=0;});await p.waitForTimeout(600);
console.log('after errand',await p.evaluate(()=>[__g.scr,__g.TS]));
await b.close();console.log('errors',errs);})();
