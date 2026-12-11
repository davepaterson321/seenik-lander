// Renders each enemy/Kan/level scene zoomed for a visual check. Usage: node tests/sprites.cjs <outdir>
const { chromium } = require('playwright');
(async()=>{
  const out=process.argv[2]||'/tmp/';const b=await chromium.launch();
  const p=await (await b.newContext({viewport:{width:960,height:540}})).newPage();
  await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(300);
  const shots=[['rt',1,30,10],['ork',1,46,10],['kan',2,28,10]];
  // level 1 near runtherd + ork; level 3 near Kan
  await p.evaluate(()=>{__g.loadLevel(0);__g.introT=0;const g=__g;g.pl.x=64*16;g.pl.y=10*16;g.cam.x=60*16;g.cam.y=0});await p.waitForTimeout(250);
  await p.screenshot({path:out+'a_run.png'});
  await p.evaluate(()=>{const g=__g;g.pl.x=51*16;g.pl.y=10*16+3;g.cam.x=45*16;g.cam.y=0});await p.waitForTimeout(250);
  await p.screenshot({path:out+'a_ork.png'});
  await p.evaluate(()=>{__g.loadLevel(4);__g.introT=0;const g=__g;g.pl.x=28*16;g.pl.y=10*16+3;g.cam.x=24*16;g.cam.y=0});await p.waitForTimeout(250);
  await p.screenshot({path:out+'a_kan.png'});
  await p.keyboard.press('KeyE');await p.waitForTimeout(500);
  await p.evaluate(()=>{const g=__g;g.cam.x=g.pl.x-160});await p.waitForTimeout(300);
  await p.screenshot({path:out+'a_kan2.png'});
  await b.close();
})();
