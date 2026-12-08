// One key at a time + swap + toy rising from chest
const { chromium } = require('playwright');
(async()=>{
  const b=await chromium.launch();
  const ctx=await b.newContext({viewport:{width:960,height:720}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.addInitScript(()=>{localStorage.setItem('pastEightMode','1');localStorage.setItem('pastEightMap','floors')});
  await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(400);
  await p.keyboard.press('Space');await p.waitForTimeout(200);await p.keyboard.press('Space');await p.waitForTimeout(500);
  const out=await p.evaluate(async()=>{const g=__g,T=16,w=ms=>new Promise(r=>setTimeout(r,ms));const o={};
    g.Wl.state='wait';g.Wl.timer=999;g.Wl.x=5*T;g.Wl.y=5*T;
    const k0=g.kitems[0],k1=g.kitems[1],c1=g.chests[1];
    k1.x=k0.x+40;k1.y=k0.y;                       // keep both close together
    g.P.x=k0.x;g.P.y=k0.y;await w(120);o.afterFirst=g.held.slice();
    g.P.x=k1.x;g.P.y=k1.y;await w(150);o.walkOver=g.held.slice();    // should NOT pick up
    g.tryHide();o.afterSwap=[g.held.slice(),g.kitems[0].got,g.kitems[1].got,g.kitems[0].x===k1.x];
    g.P.x=c1.x+16;g.P.y=c1.y;g.Wl.state='patrol';g.Wl.door=g.houses[0];g.Wl.path=[];g.Wl.x=c1.x+60;g.Wl.y=c1.y;
    g.tryHide();o.opened=[g.got,g.chests[1].open,g.held.length,g.kitems[1].used];
    return o});
  await p.evaluate(()=>{const g=__g;g.cam.x=g.P.x-107;g.cam.y=g.P.y-80});
  await p.waitForTimeout(450);await p.screenshot({path:'/tmp/claude-0/s/383188888460/scratchpad/willie/rise.png'});
  console.log(JSON.stringify(out),errs);await b.close();
})();
