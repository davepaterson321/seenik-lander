const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758}});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(2500);
await p.evaluate(()=>{const g=__g,c=g.SV().garage[0];c.m=2;c.col='#6fdc2a';c.dead=null;c.fuel=1;g.SV().own=c.id;g.tnCar('store');});
await p.waitForFunction(()=>__g.TNS&&__g.TNS.ready,null,{timeout:60000});
await p.keyboard.down('ArrowUp');await p.waitForTimeout(1500);await p.keyboard.down('ArrowLeft');await p.waitForTimeout(550);await p.screenshot({path:OUT+'/cd_turn.png'});await p.keyboard.up('ArrowLeft');await p.waitForTimeout(600);await p.screenshot({path:OUT+'/cd_drive.png'});
const ms=await p.evaluate(()=>new Promise(r=>{let n=0,t0=performance.now();const f=()=>{if(++n>=90)r((performance.now()-t0)/90);else requestAnimationFrame(f);};requestAnimationFrame(f);}));console.log('ms/frame',ms.toFixed(1));
await b.close();console.log('errors',errs);})();
