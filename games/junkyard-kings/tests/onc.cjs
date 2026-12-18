const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:1});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(2500);
await p.evaluate(()=>{const g=__g,c=g.SV().garage[0];g.startDrive(c);const D=g.D;D.start=0;D.pos=900;D.px=0;D.sp=80;D.traffic=[];D.polT=999;D.warnAt=1e9;window.__h=setInterval(()=>{__g.D.sp=Math.max(__g.D.sp,80);__g.D.c.fuel=1;},60);});
await p.waitForTimeout(3500);await p.screenshot({path:OUT+'/r_1.png'});console.log('onc',await p.evaluate(()=>__g.D.onc.length));
await p.evaluate(()=>{__g.D.pos=1100;});await p.waitForTimeout(800);await p.screenshot({path:OUT+'/r_2.png'});
await p.evaluate(()=>{__g.D.pos=3700;});await p.waitForTimeout(800);await p.screenshot({path:OUT+'/r_3.png'});
await b.close();console.log(errs);})();
