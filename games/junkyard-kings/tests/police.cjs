const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:1.5,hasTouch:true});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(2500);
await p.evaluate(()=>{const g=__g;g.SV().garage.length=0;const c=g.makeCar(2,'junk');c.dirt=0;g.SV().garage.push(c);g.SV().cash=900;g.startDrive(c);const D=g.D;D.start=0;D.pos=600;D.px=0;D.sp=100;D.traffic=[];D.polT=999;window.__h=setInterval(()=>{if(!__g.D.pol&&__g.D.sp<100)__g.D.sp=100;},50);});
const clip={x:0,y:0,width:402,height:560};
const spawn=()=>p.evaluate(()=>{const D=__g.D;D.polCd=0;D.pol=null;D.traffic=[{z:D.pos+50,lane:.667,sp:52,kind:'car',col:'#f3f5fa',body:'hatch',wrap:'',seed:1,hit:0,pass:false,pol:1,spr:'volvo',chT:99}];});
await p.screenshot({path:OUT+'/pl0.png',clip});
await p.evaluate(()=>{__g.D.px=-.1;});await spawn();await p.waitForTimeout(700);await p.screenshot({path:OUT+'/pl1.png',clip});
// move lane away so no collision: put player in different lane
await p.evaluate(()=>{__g.D.px=.667;});
await p.waitForTimeout(2500);console.log('chase',await p.evaluate(()=>__g.D.pol&&[Math.round(__g.D.pol.gap),Math.round(__g.D.sp)]));await p.screenshot({path:OUT+'/pl2.png',clip});
// slow down -> caught
await p.evaluate(()=>{clearInterval(window.__h);__g.D.sp=15;});await p.waitForTimeout(2500);console.log('caught',await p.evaluate(()=>[!!__g.modal,__g.D.pol]));await p.screenshot({path:OUT+'/pl3.png',clip});
await p.evaluate(()=>{/*click OK*/const m=__g.modal;if(m)m.bt[0].f();});
// escape
await p.evaluate(()=>{__g.D.px=-.1;});await spawn();await p.evaluate(()=>{__g.D.sp=100;window.__h2=setInterval(()=>{__g.D.sp=160;},50);});await p.waitForTimeout(3500);console.log('esc1',await p.evaluate(()=>__g.D.pol&&[Math.round(__g.D.pol.gap)]));await p.waitForTimeout(14000);console.log('escaped',await p.evaluate(()=>[__g.D.pol,Math.round(__g.SV().cash)]));
await b.close();console.log(errs);})();
