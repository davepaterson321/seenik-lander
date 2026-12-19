const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:1});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(2500);
const R=await p.evaluate(()=>{const r=document.querySelector('canvas').getBoundingClientRect();return{l:r.left,t:r.top,w:r.width,h:r.height}});
const M=(lx,ly)=>[R.l+lx/360*R.w,R.t+ly/640*R.h];
const sweep=async(r0=150,r1=400,st=16)=>{for(let y=r0;y<=r1;y+=st){await p.mouse.move(...M(48,y));await p.mouse.down();for(let xx=48;xx<=318;xx+=9)await p.mouse.move(...M(xx,y));await p.mouse.up();}await p.waitForTimeout(500);};
await p.evaluate(()=>{const g=__g,c=g.SV().garage[0];c.dirt=0;c.shine=0;c.wxd=0;c.odo=150000;g.sup().kits=[{t:2,left:4}];g.openShop(c);g.goStep(g.SH.steps.findIndex(s=>s.k==='polish'),1);});await p.waitForTimeout(1200);
console.log('stage',await p.evaluate(()=>[__g.SH.ws,__g.SH.wt]));await p.screenshot({path:OUT+'/p_0.png'});
await sweep();console.log('applied',await p.evaluate(()=>[__g.DIRTC.pa,__g.DIRTC.hzv,JSON.stringify(__g.DIRTC.pt),__g.SH.wt]));await p.screenshot({path:OUT+'/p_1.png'});
await sweep();console.log('cloth buff',await p.evaluate(()=>[__g.DIRTC.shined,__g.DIRTC.hzv,JSON.stringify(__g.DIRTC.pt&&__g.DIRTC.pt.map(q=>q.hp))]));await p.screenshot({path:OUT+'/p_2.png'});
await p.evaluate(()=>{__g.SH.wt=3;});await sweep();await sweep();console.log('pad buff',await p.evaluate(()=>[__g.DIRTC.shined,__g.DIRTC.hzv,JSON.stringify(__g.DIRTC.pt)]));await p.screenshot({path:OUT+'/p_3.png'});
// finish remaining views artificially then wax
await p.evaluate(()=>{const D=__g.DIRTC;D.views.forEach(v=>{v.shined=true;});__g.SV().garage[0].shine=2;__g.SH.ws=2;__g.SH.wt=5;});await p.waitForTimeout(300);
await sweep();console.log('wax on',await p.evaluate(()=>[__g.DIRTC.wa,__g.DIRTC.hzv,__g.SH.wt]));await p.screenshot({path:OUT+'/p_4.png'});
await sweep();console.log('wax buffed',await p.evaluate(()=>[__g.DIRTC.waxed,__g.DIRTC.hzv]));await p.screenshot({path:OUT+'/p_5.png'});
await b.close();console.log(errs);})();
