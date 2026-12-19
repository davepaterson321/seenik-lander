const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758}});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(2500);
await p.evaluate(()=>{__g.scr='hub';});await p.waitForTimeout(500);await p.screenshot({path:OUT+'/k_home.png'});
await p.evaluate(()=>{__g.HM.sheet=__g.SV().garage[0];});await p.waitForTimeout(400);await p.screenshot({path:OUT+'/k_sheet.png'});
for(const cat of ['detail','body','repair','service']){await p.evaluate(c=>{__g.HM.sheet=null;__g.openShop(__g.SV().garage[0],'restore',c);},cat);await p.waitForTimeout(500);console.log(cat,await p.evaluate(()=>[__g.scr,__g.SH.steps&&__g.SH.steps.map(s=>s.k).join()]));}
await p.evaluate(()=>{__g.openJobs();});await p.waitForTimeout(500);await p.screenshot({path:OUT+'/k_jobs.png'});
await b.close();console.log('errors',errs);})();
