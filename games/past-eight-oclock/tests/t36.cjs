const { chromium } = require('playwright');
(async()=>{
  const b=await chromium.launch();
  for(const mode of [1,0,2]){
    const ctx=await b.newContext({viewport:{width:960,height:720}});
    const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
    await p.addInitScript(m=>{localStorage.setItem('pastEightMode',String(m));localStorage.setItem('pastEightMap','floors')},mode);
    await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(400);
    await p.keyboard.press('Space');await p.waitForTimeout(200);await p.keyboard.press('Space');await p.waitForTimeout(600);
    const r=await p.evaluate(async()=>{const g=__g;const T=16;
      g.Wl.x=14*T+8;g.Wl.y=10*T;g.Wl.state='patrol';g.Wl.door=g.houses[0];g.Wl.path=[];
      g.P.x=9*T+8;g.P.y=16*T+6;                   // under the lamp at tile 9
      const wl=g.Wl.state;
      await new Promise(r=>setTimeout(r,300));
      return[wl,g.Wl.state];});
    console.log('mode',mode,r,errs);
    if(mode===1)await p.screenshot({path:'lamp1.png'});
    await ctx.close();
  }
  await b.close();
})();
