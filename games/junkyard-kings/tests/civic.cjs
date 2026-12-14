const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true});const p=await x.newPage();const errs=[];p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(800);
await p.evaluate(()=>{const c=__g.makeCar(2,true);c.col='#d63a3a';c.dirt=.0;c.wrap='stripes';c.rim=3;__g.SV().garage.push(c);__g.SV().garage.push(Object.assign(__g.makeCar(2,true),{col:'#2f6fd0',dirt:.9}));__g.scr='hub'});await p.waitForTimeout(500);await p.screenshot({path:OUT+'/c1_hub.png'});
await p.evaluate(()=>{__g.openShop(__g.SV().garage[1]);__g.SH.tab=2});await p.waitForTimeout(500);await p.screenshot({path:OUT+'/c2_shop.png'});
await p.evaluate(()=>{__g.startDrive(__g.SV().garage[1])});const bb=await p.evaluate(()=>{const r=document.getElementById('c').getBoundingClientRect();return[r.left,r.top,r.width,r.height]});
await p.mouse.move(bb[0]+290/360*bb[2],bb[1]+550/640*bb[3]);await p.mouse.down();await p.waitForTimeout(6000);await p.screenshot({path:OUT+'/c3_drive.png'});
console.log('errors',errs);await b.close()})();
