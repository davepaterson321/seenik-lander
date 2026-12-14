const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true});const p=await x.newPage();const errs=[];p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(800);
await p.evaluate(()=>{const S=__g.SV();S.garage.length=0;[[0,'#d63a3a'],[1,'#2f6fd0'],[10,'#f2c230'],[11,'#43a24a']].forEach(([m,c],i)=>{const k=__g.makeCar(m,true);k.col=c;k.dirt=i%2?0:.8;if(i==3)k.wrap='flames';if(i==2)k.rim=4;S.garage.push(k)});__g.scr='hub'});await p.waitForTimeout(600);await p.screenshot({path:OUT+'/d1_hub.png'});
await p.evaluate(()=>{__g.openShop(__g.SV().garage[3]);__g.SH.tab=2});await p.waitForTimeout(500);await p.screenshot({path:OUT+'/d2_shop.png'});
await p.evaluate(()=>{__g.startDrive(__g.SV().garage[2])});const bb=await p.evaluate(()=>{const r=document.getElementById('c').getBoundingClientRect();return[r.left,r.top,r.width,r.height]});
await p.mouse.move(bb[0]+290/360*bb[2],bb[1]+550/640*bb[3]);await p.mouse.down();await p.waitForTimeout(7000);await p.screenshot({path:OUT+'/d3_drive.png'});
console.log('errors',errs);await b.close()})();
