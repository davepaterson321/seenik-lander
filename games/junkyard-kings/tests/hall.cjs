const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true});const p=await x.newPage();const errs=[];p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(1200);
await p.evaluate(()=>{__g.startAuction('buy')});await p.waitForTimeout(2500);await p.screenshot({path:OUT+'/h_auction.png'});
console.log('errors',errs);await b.close()})();
