const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:1,hasTouch:true});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(2500);
// shop with a dead part
await p.evaluate(()=>{const g=__g;g.SV().garage.length=0;const c=g.makeCar(2,'junk');c.dead=[];c.dead[1]=true;c.t[1]=0;c.paid=300;c.cost=420;g.SV().garage.push(c);g.openShop(c);});
await p.waitForTimeout(600);await p.screenshot({path:OUT+'/d_shop.png'});
await p.evaluate(()=>{const c=__g.SV().garage[0];console.log;__g.showModal;});
console.log('startDrive blocked',await p.evaluate(()=>{const c=__g.SV().garage[0];__g.startDrive(c);return __g.scr;}));
// car sheet via modal
await p.evaluate(()=>{const c=__g.SV().garage[0];__g.scr='shop';});
const sheet=await p.evaluate(()=>{window.__sheet&&0;return typeof showCarSheet});
// engine warning in drive
await p.evaluate(()=>{const g=__g;const c=g.makeCar(2,'clean');c.dead=null;g.SV().garage.length=0;g.SV().garage.push(c);g.startDrive(c);const D=g.D;D.start=0;D.pos=600;D.px=0;D.sp=80;D.traffic=[];D.polT=999;D.warnAt=0;window.__h=setInterval(()=>{if(__g.D.sp<80)__g.D.sp=80;},50);});
await p.waitForTimeout(1500);console.log('warn',await p.evaluate(()=>__g.D.warn&&__g.D.warn.part));await p.screenshot({path:OUT+'/d_warn.png',clip:{x:0,y:0,width:402,height:560}});
await p.evaluate(()=>{__g.D.warn.t=__g.D.warn.limit+1;});await p.waitForTimeout(500);
console.log('modal',await p.evaluate(()=>__g.modal&&__g.modal.title),await p.evaluate(()=>__g.SV().garage[0].dead));await p.screenshot({path:OUT+'/d_broke.png'});
await b.close();console.log(errs);})();
