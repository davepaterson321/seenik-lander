const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true});const p=await x.newPage();const errs=[];p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(800);
await p.evaluate(()=>{const S=__g.SV();S.garage.length=0;[0,17,26].forEach(m=>{const k=__g.makeCar(m,true);k.kerb=true;S.garage.push(k)});__g.scr='hub'});await p.waitForTimeout(500);await p.screenshot({path:OUT+'/k1_hub.png'});
await p.evaluate(()=>{__g.openShop(__g.SV().garage[1]);__g.SH.tab=2});await p.waitForTimeout(500);await p.screenshot({path:OUT+'/k2_shop.png'});
await p.evaluate(()=>{__g.startAuction('buy');__g.A.car.kerb=true});await p.waitForTimeout(600);await p.screenshot({path:OUT+'/k3_auc.png'});
console.log('errors',errs);await b.close()})();
