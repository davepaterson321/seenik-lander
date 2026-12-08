// Level-complete screen + easy-mode chest hint (screenshots)
const { chromium } = require('playwright');
(async()=>{
  const b=await chromium.launch();const errs=[];
  const ctx=await b.newContext({viewport:{width:960,height:720}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(String(e)));
  await p.addInitScript(()=>{localStorage.setItem('pastEightMode','0');localStorage.setItem('pastEightMap','floors')});
  await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(400);
  await p.keyboard.press('Space');await p.waitForTimeout(200);await p.keyboard.press('Space');await p.waitForTimeout(500);
  const out='/tmp/claude-0/s/383188888460/scratchpad/willie/';
  await p.evaluate(()=>{const g=__g;g.Wl.state='wait';g.Wl.timer=999;g.Wl.x=5*16;g.Wl.y=5*16;g.P.x=g.kitems[0].x;g.P.y=g.kitems[0].y;g.cam.x=g.P.x-107;g.cam.y=g.P.y-80});
  await p.waitForTimeout(400);await p.screenshot({path:out+'hint.png'});
  await p.evaluate(()=>{__g.state='clear';});await p.waitForTimeout(1600);await p.screenshot({path:out+'clear.png'});
  await p.keyboard.press('Space');await p.waitForTimeout(400);
  console.log(await p.evaluate(()=>[__g.state,__g.level]),errs);await b.close();
})();
