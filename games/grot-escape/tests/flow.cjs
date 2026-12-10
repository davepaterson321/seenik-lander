// Title -> start by keyboard, pause/resume, then a touch-device layout screenshot. Usage: node tests/flow.cjs <outdir>
const { chromium } = require('playwright');
(async()=>{
  const out=process.argv[2]||'/tmp/';const b=await chromium.launch();const errs=[];
  let p=await (await b.newContext({viewport:{width:960,height:540}})).newPage();p.on('pageerror',e=>errs.push(String(e)));
  await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(300);
  await p.keyboard.press('Enter');await p.waitForTimeout(300);
  const story=await p.evaluate(()=>__g.mode);
  await p.keyboard.press('Enter');await p.waitForTimeout(100);await p.keyboard.press('Escape');await p.waitForTimeout(300);
  const m1=await p.evaluate(()=>[__g.mode,__g.lvl]);
  await p.keyboard.down('ArrowRight');await p.waitForTimeout(800);await p.keyboard.up('ArrowRight');
  const x1=await p.evaluate(()=>__g.pl.x);
  await p.keyboard.press('Escape');await p.waitForTimeout(200);const m2=await p.evaluate(()=>__g.mode);
  await p.keyboard.press('Escape');await p.waitForTimeout(200);const m3=await p.evaluate(()=>__g.mode);
  console.log('story first:',story==='story','start:',m1,'moved:',x1>60,'pause:',m2,'resume:',m3);
  await p.close();
  const ctx=await b.newContext({viewport:{width:844,height:390},hasTouch:true,isMobile:true});p=await ctx.newPage();p.on('pageerror',e=>errs.push(String(e)));
  await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(300);
  await p.touchscreen.tap(400,200);await p.evaluate(()=>{__g.loadLevel(0);__g.introT=0});await p.waitForTimeout(400);
  await p.evaluate(()=>document.body.classList.add('touch'));await p.waitForTimeout(100);
  await p.screenshot({path:out+'touch.png'});
  console.log('errors',errs);await b.close();
})();
