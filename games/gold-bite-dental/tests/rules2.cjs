// New mechanics: patience hearts, pulled-good-tooth penalty, personality traits, final rinse, nurse, menu/music.
const { chromium } = require('playwright');
const OUT=process.argv[2]||'/tmp/claude-0/s/264835120023/scratchpad';
(async()=>{
 const b=await chromium.launch();const c=await b.newContext({viewport:{width:960,height:540}});const p=await c.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(String(e)));
 await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(300);
 let fails=0;const ok=(n,v)=>{console.log((v?'PASS ':'FAIL ')+n);if(!v)fails++;};
 const C=(x,y)=>p.evaluate(([x,y])=>__g.client(x,y),[x,y]);
 const click=async(x,y)=>{const q=await C(x,y);await p.mouse.click(q.x,q.y);await p.waitForTimeout(100)};
 const move=async(x,y)=>{const q=await C(x,y);await p.mouse.move(q.x,q.y)};
 await p.mouse.click(480,270);await p.waitForTimeout(300);await click(240,150);await p.waitForTimeout(200);
 // 10 original tracks
 ok('12 tracks',await p.evaluate(()=>__g.TRACKS.length===12&&new Set(__g.TRACKS.map(t=>t.name)).size===12));
 // pulling a savable tooth costs a heart and counts as pulled-good
 await p.evaluate(()=>{__g.newPatient();__g.wishes.length=0;const t=__g.T.find(t=>t.present&&t.kind==='natural'&&!t.rot&&!t.chip);t.cav=[];window.__t=__g.T.indexOf(t);__g.extractTooth(t);});
 const r1=await p.evaluate(()=>({pat:__g.patience,pb:__g.pulledBad}));
 ok('pulling healthy tooth loses a heart',r1.pat===3&&r1.pb===1);
 // wished-for fancy tooth with no free gap: pulling a good tooth is free
 ok('pulling for a wooden-tooth wish is not penalised',await p.evaluate(()=>{__g.newPatient();const T=__g.T;T.forEach(t=>{t.present=true;t.kind='natural';t.rot=false;t.chip=null;t.crown=null;t.cav=[];t.abs=null;});__g.wishes.length=0;__g.wishes.push({id:'wood',done:false});__g.extractTooth(T[3]);return __g.pulledBad===0;}));
 // pulling a rotten tooth is fine
 await p.evaluate(()=>{__g.newPatient();const t=__g.T.find(t=>t.present);t.rot=true;__g.extractTooth(t);});
 ok('pulling rotten tooth is free',await p.evaluate(()=>__g.patience===4&&__g.pulledBad===0));
 // picky customer: unrequested fancy tooth makes them worry, two make them angry and cost a heart
 await p.evaluate(()=>{__g.newPatient();__g.persona=__g.PERSONAS.find(q=>q.trait==='picky');__g.wishes.length=0;
   const gap=__g.T.filter(t=>!t.present);const ts=__g.T.filter(t=>t.present&&t.kind==='natural');
   __g.placeTooth(ts[0],'ruby');__g.placeTooth(ts[1],'cheese');__g.evaluate();});
 const r2=await p.evaluate(()=>({pat:__g.patience,ex:__g.extras}));
 ok('picky: 2 extras = 1 heart lost',r2.ex>=2&&r2.pat<=3);
 // artsy customer loves extras
 await p.evaluate(()=>{__g.newPatient();__g.persona=__g.PERSONAS.find(q=>q.trait==='artsy');__g.wishes.length=0;
   const ts=__g.T.filter(t=>t.present&&t.kind==='natural');__g.placeTooth(ts[0],'ruby');__g.placeTooth(ts[1],'cheese');__g.placeTooth(ts[2],'rainbow');__g.evaluate();});
 ok('artsy: extras cost nothing',await p.evaluate(()=>__g.patience===4&&__g.extras>=3));
 // final rinse: water over teeth raises the rinse average
 await p.evaluate(()=>{__g.newPatient();__g.setHeld('rinse');});
 const r0=await p.evaluate(()=>__g.rinse);
 await click(10,10);// no-op
 await p.evaluate(()=>{__g.drawers.R.target=0;});
 await move(60,150);await p.mouse.down();
 for(let k=0;k<2;k++)for(let x=60;x<=430;x+=14){await move(x,k?190:120);await p.waitForTimeout(30)}
 await p.waitForTimeout(100);await p.screenshot({path:OUT+'/r2_water.png'});await p.mouse.up();
 await p.evaluate(()=>__g.evaluate());
 const r3=await p.evaluate(()=>__g.rinse);
 ok('water raises rinse ('+r0.toFixed(2)+' -> '+r3.toFixed(2)+')',r3>r0+0.5);
 // nurse: button -> numbered teeth -> tap tooth -> persistent checklist
 await p.evaluate(()=>{__g.newPatient();__g.setHeld('mag');});
 await click(24,238);
 ok('nurse button shows numbered teeth',await p.evaluate(()=>__g.nurseMode));
 await p.screenshot({path:OUT+'/r2_numbers.png'});
 const tt=await p.evaluate(()=>{const t=__g.T.find(t=>t.present&&t.L&&t.dirt>0.1&&!t.rot);return{i:__g.T.indexOf(t),x:t.xc,y:t.y+t.H/2}});
 await click(tt.x,tt.y);
 const nr=await p.evaluate(()=>__g.nurse&&{n:__g.nurse.name,steps:__g.nurse.steps.length});
 ok('nurse bar opens with steps',!!nr&&nr.steps>=1);
 await p.evaluate(()=>{__g.setHeld('brush')});
 await p.screenshot({path:OUT+'/r2_dock.png'});
 // routing: with the nurse bar showing, opening the tools drawer and tapping Pliers must pick Pliers and leave the bar alone
 await click(470,150);await p.waitForTimeout(600);
 await click(286+3+(7%4)*47+22,60+24+Math.floor(7/4)*42+20);await p.waitForTimeout(500);
 ok('drawer tap goes to drawer, not nurse bar',await p.evaluate(()=>__g.held&&__g.held.id==='pliers'&&!!__g.nurse));
 await p.screenshot({path:OUT+'/r2_route.png'});
 // tap on the bar itself does nothing to the mouth
 const before=await p.evaluate(()=>JSON.stringify(__g.T.map(t=>t.present)));
 await click(240,235);
 ok('bar swallows its own taps',await p.evaluate(b=>JSON.stringify(__g.T.map(t=>t.present))===b&&!!__g.nurse,before));
 const tt2=tt;
 const before2=await p.evaluate(i=>__g.nurse.steps.map(s=>__g.stepDone(__g.nurse,s)),tt.i);
 await p.evaluate(i=>{const t=__g.T[i];if(t.L){t.L.pl.fill(0);t.L.ta.fill(0);t.L.sn.fill(0);t.L.sl.fill(0);t.L.fo.fill(0);}t.web=null;t.chip=null;t.yel=0;t.cav.forEach(q=>q.state='filled');t.rinse=1;__g.jams.length=0;},tt.i);
 const after=await p.evaluate(()=>({n:__g.nurse.steps.length,done:__g.nurse.steps.filter(s=>__g.stepDone(__g.nurse,s)).length}));
 console.log('steps',await p.evaluate(()=>__g.nurse.steps.map(s=>s.sh+':'+__g.stepDone(__g.nurse,s)).join(',')));ok('checklist keeps every step and ticks them ('+after.done+'/'+after.n+')',after.n>=1&&after.done===after.n&&before2.some(v=>!v));
 await p.waitForTimeout(200);await p.screenshot({path:OUT+'/r2_dockdone.png'});
 await click(470-3,150);await p.waitForTimeout(500);
 // close-up window while holding a tool
 await p.evaluate(()=>{window.__forcePip=true;__g.setHeld('scaler');});
 await move(tt.x,tt.y);await p.mouse.down();await p.waitForTimeout(150);await move(tt.x+4,tt.y+3);await p.waitForTimeout(150);
 await p.screenshot({path:OUT+'/r2_pip.png'});await p.mouse.up();
 // menu: opens, music toggles
 await click(462,39);
 ok('menu opens',await p.evaluate(()=>__g.menuOpen));
 await p.screenshot({path:OUT+'/r2_menu.png'});
 const mus0=await p.evaluate(()=>__g.SET.mus);
 await click(240,84+2*25+10);
 ok('music toggles',await p.evaluate(m=>__g.SET.mus!==m,mus0));
 await click(240,84+10);
 ok('resume closes menu',await p.evaluate(()=>!__g.menuOpen));
 // walkout at zero patience
 await p.evaluate(()=>{__g.newPatient();__g.patience=1;__g.loseHeart('test');});
 await p.waitForTimeout(1800);
 ok('walk out ends visit',await p.evaluate(()=>__g.mode==='result'&&__g.result.walk&&__g.result.pay===0));
 await p.screenshot({path:OUT+'/r2_walk.png'});
 // result screen bill for a good visit
 await click(240,245);await p.waitForTimeout(300);
 await p.evaluate(()=>{__g.newPatient();for(const t of __g.T){if(!t.present)__g.placeTooth(t,'white');t.rinse=1;}__g.finish();});
 await p.waitForTimeout(1800);await p.screenshot({path:OUT+'/r2_result.png'});
 console.log('errors',errs.join(' | ')||'none');console.log(fails?'FAILURES: '+fails:'ALL PASS');
 await b.close();process.exit(fails?1:0);
})();
