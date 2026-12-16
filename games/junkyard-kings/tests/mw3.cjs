const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:1.5,hasTouch:true});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(2500);
await p.evaluate(()=>{const g=__g;g.SV().garage.length=0;const c=g.makeCar(2,'junk');c.dirt=0;g.SV().garage.push(c);g.SV().cash=900;g.startDrive(c);window.__h=setInterval(()=>{if(__g.D.sp<60&&!__g.D.start)__g.D.sp=60;},50);});
const clip={x:0,y:90,width:402,height:430};
for(let i=0;i<5;i++){await p.waitForTimeout(1300);await p.screenshot({path:OUT+`/st${i}.png`,clip});console.log('start',i,await p.evaluate(()=>[Math.round(__g.D.pos),+__g.D.px.toFixed(2),Math.round(__g.D.sp),!!__g.D.start]));}
const shot=async(pos,px,n)=>{await p.evaluate(([pos,px])=>{const D=__g.D;D.start=0;D.pos=pos;D.px=px;D.sp=60;D.exit=null;},[pos,px]);await p.waitForTimeout(800);await p.screenshot({path:OUT+'/'+n+'.png',clip});};
await shot(900,-.3,'q_sign');await shot(1380,0,'q_pre');await shot(1620,-.6,'q_exit');await shot(2000,-1.0,'q_after');await shot(150,0,'q_on');
// exit trigger
await p.evaluate(()=>{const D=__g.D;D.start=0;D.pos=1560;D.px=-1.1;D.sp=60;D.exit=null;D.traffic=[];});await p.waitForTimeout(700);console.log('exit',await p.evaluate(()=>!!__g.D.exit));await p.waitForTimeout(3800);console.log('scr',await p.evaluate(()=>[__g.scr,Math.round(__g.SV().cash)]));
await b.close();console.log(errs);})();
