const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:1,hasTouch:true});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(2500);
await p.evaluate(()=>{const g=__g;g.SV().garage.length=0;const c=g.makeCar(2,'junk');c.paid=300;c.cost=420;g.SV().garage.push(c);g.openShop(c);g.showCarSheet(c);});
await p.waitForTimeout(500);await p.screenshot({path:OUT+'/s_sheet.png'});
// police mirror
await p.evaluate(()=>{__g.modal=null;});
await p.evaluate(()=>{const g=__g;const c=g.makeCar(2,'clean');c.dead=null;g.SV().garage.length=0;g.SV().garage.push(c);g.startDrive(c);const D=g.D;D.start=0;D.pos=600;D.px=0;D.sp=100;D.traffic=[];D.polT=999;D.pol={gap:60,sp:70,t:0,sirT:0,fl:0};window.__h=setInterval(()=>{__g.D.sp=100;__g.D.pol&&(__g.D.pol.gap=60);},50);});
await p.waitForTimeout(900);await p.screenshot({path:OUT+'/s_mirror.png',clip:{x:100,y:0,width:200,height:100}});
await b.close();console.log(errs);})();
