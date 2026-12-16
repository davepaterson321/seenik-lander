const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:1.5,hasTouch:true});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(2500);
await p.evaluate(()=>{const g=__g;g.SV().garage.length=0;const c=g.makeCar(2,'junk');c.dirt=0;g.SV().garage.push(c);g.startDrive(c);g.D.sp=70;g.D.traffic=[];window.__h=setInterval(()=>{if(__g.D.sp<68)__g.D.sp=68;},50);});
const shot=async(pos,px,n)=>{await p.evaluate(([pos,px])=>{__g.D.pos=pos;__g.D.px=px;__g.D.onDone={};},[pos,px]);await p.waitForTimeout(700);await p.screenshot({path:OUT+'/'+n+'.png',clip:{x:0,y:180,width:402,height:400}});};
await shot(2200,0,'a_sign');await shot(2430,-.3,'a_sign2');await shot(2840,-.7,'a_exit1');await shot(2900,-1.1,'a_exit2');await shot(60,-.3,'a_on1');await shot(300,0,'a_on2');
await b.close();console.log(errs);})();
