const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:1});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(2500);
await p.evaluate(()=>{const g=__g;const c=g.SV().garage[0];c.kerb=true;g.addDent&&0;g.openShop(c);});await p.waitForTimeout(700);
console.log(await p.evaluate(()=>[__g.SH.mode,__g.SH.si,JSON.stringify(__g.SH.steps.map(s=>s.k))]));
await p.screenshot({path:OUT+'/r_wash.png'});
// finish the wash cheaply
await p.evaluate(()=>{const D=__g.DIRTC;D.views.forEach(v=>{v.soap=true;v.clean=true;});});await p.waitForTimeout(300);await p.screenshot({path:OUT+'/r_washed.png'});
await p.evaluate(()=>__g.nextStep());await p.waitForTimeout(500);console.log(await p.evaluate(()=>[__g.SH.si,__g.scr]));await p.screenshot({path:OUT+'/r_step2.png'});
await p.evaluate(()=>__g.nextStep());await p.waitForTimeout(500);console.log(await p.evaluate(()=>[__g.SH.si,__g.scr]));await p.screenshot({path:OUT+'/r_step3.png'});
await b.close();console.log('errors',errs);})();
