const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true});const p=await x.newPage();const errs=[];p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(1200);
const d=await p.evaluate(()=>{const m=document.createElement('canvas');m.width=384*4;m.height=316*4;const g=m.getContext('2d');for(let i=0;i<4;i++)for(let t=0;t<4;t++){const s=__g.sceneCanvas(i,t);if(s)g.drawImage(s.cv,t*384,i*316)}return m.toDataURL()});
require('fs').writeFileSync(OUT+'/sc_all.png',Buffer.from(d.split(',')[1],'base64'));
await p.evaluate(()=>{__g.openMarket()});await p.waitForTimeout(700);await p.screenshot({path:OUT+'/sc_market.png'});
await p.mouse.click(195,250);await p.waitForTimeout(600);await p.screenshot({path:OUT+'/sc_listing.png'});
console.log('errors',errs);await b.close()})();
