// Stuck sweets between teeth: floss + tweezers, deep gunk is floss-only.
const { chromium } = require('playwright');
const OUT=process.argv[2]||'/tmp/claude-0/s/264835120023/scratchpad';
(async()=>{
 const b=await chromium.launch();const c=await b.newContext({viewport:{width:960,height:540}});const p=await c.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(String(e)));
 await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(300);
 let fails=0;const ok=(n,v)=>{console.log((v?'PASS ':'FAIL ')+n);if(!v)fails++;};
 await p.mouse.click(480,270);await p.waitForTimeout(300);
 const C=(x,y)=>p.evaluate(([x,y])=>__g.client(x,y),[x,y]);
 const move=async(x,y)=>{const q=await C(x,y);await p.mouse.move(q.x,q.y)};
 const click=async(x,y)=>{const q=await C(x,y);await p.mouse.click(q.x,q.y);await p.waitForTimeout(100)};
 await click(240,150);await p.waitForTimeout(200);
 ok('every new patient has something stuck',await p.evaluate(()=>{let n=0;for(let i=0;i<30;i++){__g.newPatient();if(__g.jams.length>0)n++;}return n===30;}));
 // controlled setup: two pairs, one gummy one deep
 await p.evaluate(()=>{__g.newPatient();const T=__g.T;T.forEach(t=>{t.cav=[];t.abs=null;});__g.wishes.length=0;
  const up=T.filter(t=>t.present&&t.upper).sort((a,b)=>a.x-b.x),lo=T.filter(t=>t.present&&!t.upper).sort((a,b)=>a.x-b.x);
  __g.jams.length=0;__g.jams.push(__g.mkJam(up[1],up[2],'gummy'));__g.jams.push(__g.mkJam(lo[1],lo[2],'deep'));__g.evaluate();window.__gm=__g.jams[0];window.__dp=__g.jams[1];});
 ok('stuck items counted',await p.evaluate(()=>__g.stats.jam===2));
 ok('diagnosed as stuck',await p.evaluate(()=>__g.diagnose(__gm.A).includes('stuck')));
 await p.evaluate(()=>{__g.drawers.R.target=0;__g.drawers.R.open=0;__g.setHeld('floss');});
 const gp=await p.evaluate(()=>__g.jamPos(__gm));
 await move(gp.x,gp.y+10);await p.waitForTimeout(100);await p.screenshot({path:OUT+'/f_jam.png'});
 await p.mouse.down();
 for(let k=0;k<30;k++){await move(gp.x+(k%2?1:-1),gp.y+(k%2?-8:8));await p.waitForTimeout(25);}
 await p.screenshot({path:OUT+'/f_floss.png'});
 await p.mouse.up();
 ok('flossing frees the gummy',await p.evaluate(()=>!__g.jams.includes(__gm)&&__g.jamsFixed===1));
 // tweezers: deep gunk refuses, gummy comes out in one tap
 await p.evaluate(()=>{__g.setHeld('tweez');});
 const dp=await p.evaluate(()=>__g.jamPos(__dp));
 await move(dp.x,dp.y);await p.mouse.down();await p.waitForTimeout(100);await p.mouse.up();
 ok('tweezers cannot reach deep gunk',await p.evaluate(()=>__g.jams.includes(__dp)));
 await p.evaluate(()=>{const T=__g.T,up=T.filter(t=>t.present&&t.upper).sort((a,b)=>a.x-b.x);__g.jams.push(__g.mkJam(up[4],up[5],'gummy'));window.__g2=__g.jams[__g.jams.length-1];});
 const g2=await p.evaluate(()=>__g.jamPos(__g2));
 await move(g2.x,g2.y);await p.mouse.down();await p.waitForTimeout(100);await p.mouse.up();
 ok('tweezers pull a sweet out',await p.evaluate(()=>!__g.jams.includes(__g2)));
 // floss deep gunk
 await p.evaluate(()=>{__g.setHeld('floss');});
 await move(dp.x,dp.y);await p.mouse.down();
 for(let k=0;k<60;k++){await move(dp.x+(k%2?1:-1),dp.y+(k%2?-8:8));await p.waitForTimeout(20);}
 await p.mouse.up();
 ok('floss clears deep gunk',await p.evaluate(()=>!__g.jams.includes(__dp)));
 // leftover penalises + hint; pulling the neighbour drops it
 await p.evaluate(()=>{const T=__g.T,lo=T.filter(t=>t.present&&!t.upper).sort((a,b)=>a.x-b.x);__g.jams.push(__g.mkJam(lo[3],lo[4],'gummy'));__g.evaluate();window.__lo=lo[3];});
 ok('remaining sweet counted',await p.evaluate(()=>__g.stats.jam===1));
 await p.evaluate(()=>{__g.extractTooth(__lo);__g.evaluate();});
 ok('pulling a neighbour drops it',await p.evaluate(()=>__g.stats.jam===0));
 ok('Key lists STUCK',await p.evaluate(()=>!!__g.PROBS.stuck));
 ok('errors none',errs.length===0);if(errs.length)console.log(errs);
 console.log(fails?'FAILED '+fails:'ALL PASS');await b.close();process.exit(fails?1:0);
})();
