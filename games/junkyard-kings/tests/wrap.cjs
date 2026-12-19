const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:1});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(2500);
await p.evaluate(()=>{const g=__g;g.SV().rep=0;g.scr='hub';});await p.waitForTimeout(300);
const R=await p.evaluate(()=>{const r=document.querySelector('canvas').getBoundingClientRect();return{l:r.left,t:r.top,w:r.width,h:r.height}});
await p.mouse.click(R.l+290/360*R.w,R.t+59/640*R.h);await p.waitForTimeout(500);console.log('modal',await p.evaluate(()=>__g.modal&&__g.modal.title));await p.screenshot({path:OUT+'/w_modal.png'});
await b.close();console.log(errs);})();
