const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758}});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(2500);
const T0=Date.now();
await p.evaluate(()=>{const g=__g,c=g.SV().garage[0];c.dead=null;c.fuel=1;g.SV().own=c.id;g.tnCar('store');});
await p.waitForFunction(()=>__g.TNS&&__g.TNS.ready,null,{timeout:60000});console.log('warm ms',Date.now()-T0);
await p.waitForTimeout(300);await p.screenshot({path:OUT+'/t_0.png'});
await p.keyboard.down('ArrowUp');await p.waitForTimeout(1800);await p.screenshot({path:OUT+'/t_1.png'});
const st=()=>p.evaluate(()=>{const t=__g.TNS;return[+t.x.toFixed(1),+t.y.toFixed(1),+(t.h*57.3).toFixed(0),+t.v.toFixed(1),t.hits,t.ai.length];});
console.log('driving',await st());
// hold left until we have turned ~90 degrees
await p.keyboard.down('ArrowLeft');await p.waitForTimeout(500);await p.screenshot({path:OUT+'/t_2.png'});
await p.waitForTimeout(700);await p.screenshot({path:OUT+'/t_3.png'});await p.waitForTimeout(600);
await p.keyboard.up('ArrowLeft');console.log('after left',await st());await p.screenshot({path:OUT+'/t_4.png'});
await p.keyboard.down('ArrowRight');await p.waitForTimeout(900);await p.screenshot({path:OUT+'/t_5.png'});await p.keyboard.up('ArrowRight');
// frame time
const ms=await p.evaluate(()=>new Promise(r=>{let n=0,t0=performance.now();const f=()=>{if(++n>=60)r((performance.now()-t0)/60);else requestAnimationFrame(f);};requestAnimationFrame(f);}));console.log('ms/frame',ms.toFixed(1));
await p.waitForTimeout(3000);console.log('later',await st());await p.screenshot({path:OUT+'/t_6.png'});
// arrival
await p.keyboard.up('ArrowUp');await p.keyboard.down('ArrowDown');await p.waitForTimeout(1500);await p.keyboard.up('ArrowDown');
await p.evaluate(()=>{const t=__g.TNS;t.x=t.bay.x;t.y=t.bay.y;t.v=0;t.h=0;t.ai=[];});await p.waitForTimeout(1600);
console.log('end',await p.evaluate(()=>[__g.scr,!!__g.TNS]));await p.screenshot({path:OUT+'/t_7.png'});
await b.close();console.log('errors',errs);})();
