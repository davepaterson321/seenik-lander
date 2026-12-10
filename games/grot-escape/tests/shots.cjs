// Screenshots of key gameplay moments. Usage: node tests/shots.cjs <outdir>
const { chromium } = require('playwright');
(async()=>{
  const out=process.argv[2]||'/tmp/';const b=await chromium.launch();
  const p=await (await b.newContext({viewport:{width:1152,height:648}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
  await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(300);
  const adv=(n)=>p.evaluate(n=>{for(let i=0;i<n;i++)__g.step()},n);
  // persuading (L1)
  await p.evaluate(()=>{__g.loadLevel(0);__g.introT=0;const P=__g.pl;P.x=10*16+3;P.y=10*16+3;P.onG=true;__g.keys.KeyE=true;__g.runs.forEach(r=>r.x=-999)});
  await adv(40);await p.screenshot({path:out+'s_talk.png'});
  await adv(40);await p.evaluate(()=>{__g.keys.KeyE=false;__g.keys.ArrowRight=true});await adv(50);await p.screenshot({path:out+'s_follow.png'});
  // level 2 scenes
  await p.evaluate(()=>{__g.loadLevel(1);__g.introT=0;const P=__g.pl;P.x=8*16;P.y=12*16+3;__g.cam.x=0;__g.cam.y=999});await adv(100);await p.screenshot({path:out+'s_l2a.png'});
  await p.evaluate(()=>{const P=__g.pl;P.x=66*16;P.y=12*16+3;__g.runs[0].x=70*16;});await adv(30);await p.evaluate(()=>{__g.cam.x=__g.pl.x-160});await adv(10);await p.screenshot({path:out+'s_l2b.png'});
  // hiding behind a barrel with the runtherd nearby (L1)
  await p.evaluate(()=>{__g.loadLevel(0);__g.introT=0;const P=__g.pl;P.x=67*16+3;P.y=10*16+3;P.onG=true;__g.runs[0].x=72*16;__g.keys.ArrowDown=true;__g.cam.x=60*16});await adv(60);await p.screenshot({path:out+'s_hide.png'});await p.evaluate(()=>{__g.keys.ArrowDown=false});
  // talk prompt + stubborn grot prompt + runtherd cone
  await p.evaluate(()=>{__g.loadLevel(0);__g.introT=0;const P=__g.pl;P.x=38*16+3;P.y=10*16+3;P.onG=true;__g.teef=1;__g.runs.forEach(r=>r.x=-999)});await adv(30);await p.screenshot({path:out+'s_prompt.png'});
  await p.evaluate(()=>{__g.loadLevel(0);__g.introT=0;const P=__g.pl;P.x=63*16+3;P.y=10*16+3;P.onG=true;__g.runs[0].x=71*16;__g.runs[0].dir=-1;__g.cam.x=58*16});await adv(20);await p.screenshot({path:out+'s_cone.png'});
  // kan with followers
  await p.evaluate(()=>{__g.loadLevel(2);__g.introT=0;const P=__g.pl;__g.runs.forEach(r=>r.x=-999);P.x=30*16-6;P.y=10*16+3;__g.pressed.KeyE=true;});await adv(5);
  await p.evaluate(()=>{const g=__g;g.grots.slice(0,2).forEach(o=>{o.st='follow';g.followers.push(o)});g.pl.x=38*16;g.keys.ArrowRight=true;g.keys.KeyE=true});await adv(70);await p.screenshot({path:out+'s_kan.png'});
  await p.evaluate(()=>{__g.keys.ArrowRight=false;__g.keys.KeyE=false;__g.clearLevel()});await adv(5);await p.screenshot({path:out+'s_clear.png'});
  console.log('errors',errs);await b.close();
})();
