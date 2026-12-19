const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758}});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(2500);
await p.evaluate(()=>{const g=__g,c=g.SV().garage[0];c.dead=null;c.dirt=.1;c.t=[2,2,2,2,2,2];g.SV().own=c.id;g.scr='hub';g.HM.drv=true;});await p.waitForTimeout(500);await p.screenshot({path:OUT+'/c_sheet.png'});
await p.evaluate(()=>{__g.HM.drv=false;__g.finishErrand({k:'collect',txt:'x'});});await p.waitForTimeout(500);
console.log(await p.evaluate(()=>[__g.scr,__g.SV().garage.length,__g.SV().garage.slice(-1)[0].job.fee,__g.SH.mode]));
await b.close();console.log('errors',errs);})();
