const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:1,hasTouch:true});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(2500);
await p.evaluate(()=>{const g=__g;g.SV().garage.length=0;const c=g.makeCar(2,'junk');c.dirt=0;g.SV().garage.push(c);g.SV().cash=900;g.startDrive(c);g.D.sp=70;g.D.pos=60;});
// keep speed up by holding gas
await p.evaluate(()=>{window.__hold=setInterval(()=>{const D=__g.D;if(D.sp<68)D.sp=68;},50);});
for(let i=0;i<8;i++){await p.waitForTimeout(1500);await p.screenshot({path:OUT+`/mw${i}.png`,clip:{x:0,y:90,width:402,height:420}});console.log(i,await p.evaluate(()=>[Math.round(__g.D.pos),__g.D.traffic.map(t=>[Math.round(t.z-__g.D.pos),+t.lane.toFixed(2),t.ind||0,t.mg?'mg':t.exs?'ex':t.ch?'ch':'']).slice(0,7).join(' | ')]));}
// jump to exit signs
await p.evaluate(()=>{__g.D.pos=1700;});await p.waitForTimeout(1200);await p.screenshot({path:OUT+'/sign.png',clip:{x:0,y:90,width:402,height:420}});
await p.evaluate(()=>{__g.D.pos=2250;});await p.waitForTimeout(1500);await p.screenshot({path:OUT+'/sign2.png',clip:{x:0,y:90,width:402,height:420}});
await p.evaluate(()=>{__g.D.pos=2900;__g.D.px=-1.2;__g.D.traffic=[];});await p.waitForTimeout(600);await p.screenshot({path:OUT+'/exit.png',clip:{x:0,y:90,width:402,height:420}});
console.log('exit state',await p.evaluate(()=>[!!__g.D.exit,__g.D.px]));
await p.waitForTimeout(3500);console.log('scr',await p.evaluate(()=>[__g.scr,__g.SV().cash]));
await b.close();console.log(errs);})();
