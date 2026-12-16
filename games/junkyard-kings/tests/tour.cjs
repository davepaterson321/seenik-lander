const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:1,hasTouch:true});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(2500);
await p.screenshot({path:OUT+'/t_title.png'});
await p.evaluate(()=>{__g.scr='hub'});await p.waitForTimeout(600);await p.screenshot({path:OUT+'/t_hub.png'});
await p.evaluate(()=>{__g.startAuction('buy')});await p.waitForTimeout(2500);await p.evaluate(()=>{__g.aBid(__g.A.inc)});await p.waitForTimeout(400);await p.screenshot({path:OUT+'/t_auction.png'});
await p.evaluate(()=>{__g.openMarket&&__g.openMarket()});await p.waitForTimeout(600);await p.screenshot({path:OUT+'/t_market.png'});
console.log(Object.keys(__g=await p.evaluate(()=>Object.keys(__g))).length?'':'' );
await b.close();console.log(errs);})();
