// Pain meter and the final mouthwash rinse.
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
 let q=await C(240,150);await p.mouse.click(q.x,q.y);await p.waitForTimeout(200);
 // pain meter follows hidden problems
 await p.evaluate(()=>{__g.newPatient();const T=__g.T;T.forEach(t=>{t.cav=[];t.abs=null;});const A=T.find(t=>t.present&&t.kind==='natural');A.abs={found:false,k:'root'};__g.wishes.length=0;__g.wishes.push({id:'ache',done:false});__g.evaluate();window.__A=A;});
 await p.waitForTimeout(900);await p.screenshot({path:OUT+'/m_pain.png'});
 ok('pain shows while a hidden problem remains',await p.evaluate(()=>__g.stats.pain>0.5&&__g.painVis>0.3));
 await p.evaluate(()=>{__g.extractTooth(__A);__g.evaluate();});await p.waitForTimeout(1500);
 ok('pain drops once treated',await p.evaluate(()=>__g.stats.pain===0&&__g.painVis<0.1));
 // mouthwash: pour into the mouth until it swishes
 await p.evaluate(()=>{__g.drawers.R.target=0;__g.drawers.R.open=0;__g.mouthDone=false;__g.setHeld('mouthwash');});
 ok('mouthwash tool exists',await p.evaluate(()=>__g.TOOLS.some(t=>t.id==='mouthwash')));
 await move(240,150);await p.mouse.down();await p.waitForTimeout(1200);await p.screenshot({path:OUT+'/m_pour.png'});
 ok('level rises while pouring',await p.evaluate(()=>__g.mw.lvl>0.3));
 await p.waitForTimeout(1600);await p.screenshot({path:OUT+'/m_swish.png'});
 await p.waitForTimeout(1800);await p.mouse.up();
 ok('rinse completes',await p.evaluate(()=>__g.mouthDone===true));
 await p.waitForTimeout(1500);
 ok('liquid drains afterwards',await p.evaluate(()=>__g.mw.lvl<0.05));
 // pouring outside the mouth does nothing
 await p.evaluate(()=>{__g.mouthDone=false;__g.mw.lvl=0;});
 await move(40,240);await p.mouse.down();await p.waitForTimeout(500);await p.mouse.up();
 ok('pouring outside the mouth does nothing',await p.evaluate(()=>__g.mw.lvl===0));
 // doing anything else afterwards un-does it
 await p.evaluate(()=>{__g.mouthDone=true;const t=__g.T.find(t=>t.present&&t.kind==='natural');__g.extractTooth(t);});
 ok('treating a tooth after the rinse resets it',await p.evaluate(()=>__g.mouthDone===false));
 // result bonus
 const sc=await p.evaluate(()=>{const f=(m)=>{__g.newPatient();__g.mouthDone=m;__g.finish();return __g.result.score;};return [f(false),f(true)];});
 ok('mouthwash adds a few points',sc[1]>=sc[0]);
 ok('errors none',errs.length===0);if(errs.length)console.log(errs);
 console.log(fails?'FAILED '+fails:'ALL PASS');await b.close();process.exit(fails?1:0);
})();
