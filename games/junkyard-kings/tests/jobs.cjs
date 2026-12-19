const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:1,hasTouch:true});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(2500);
const click=(lx,ly)=>p.evaluate(async([lx,ly])=>{const cv=document.querySelector('canvas'),r=cv.getBoundingClientRect(),P=(x,y)=>({clientX:r.left+x/360*r.width,clientY:r.top+y/640*r.height,pointerId:7,bubbles:true,isPrimary:true});cv.dispatchEvent(new PointerEvent('pointerdown',P(lx,ly)));cv.dispatchEvent(new PointerEvent('pointerup',P(lx,ly)));await new Promise(q=>setTimeout(q,200));},[lx,ly]);
await p.evaluate(()=>{__g.SV().rep=200;__g.SV().jobs=[];__g.scr='hub'});await p.waitForTimeout(500);await p.screenshot({path:OUT+'/j_hub.png'});
await click(180,100);await p.waitForTimeout(500);console.log('scr',await p.evaluate(()=>__g.scr));await p.screenshot({path:OUT+'/j_board.png'});
await click(180,120);await p.waitForTimeout(400);await p.screenshot({path:OUT+'/j_accept.png'});
// accept button approx: use modal fn
await p.evaluate(()=>{const m=__g.modal;m.bt[0].f();});await p.waitForTimeout(600);console.log('after accept',await p.evaluate(()=>[__g.scr,__g.SV().garage.length,!!__g.SV().garage.slice(-1)[0].job]));
await p.evaluate(()=>{__g.modal=null;});
await p.screenshot({path:OUT+'/j_shop.png'});
await p.evaluate(()=>{const c=__g.SV().garage.slice(-1)[0];console.log;window.__c=c;});
// complete everything
const info=await p.evaluate(()=>{const S=__g.SV(),c=S.garage[S.garage.length-1];c.dirt=0;c.shine=3;c.kerb=false;c.t=c.t.map(v=>v||1);c.scr={left:[],front:[],right:[],back:[]};c.dent=[];c.cost=120;const c0=S.cash;__g.deliverJob(c);return [c0,S.cash,S.rep,S.jobsDone,S.garage.length,c.job.fee,c.job.bonus];});
console.log('deliver',JSON.stringify(info));await p.waitForTimeout(500);await p.screenshot({path:OUT+'/j_done.png'});
await b.close();console.log(errs);})();
