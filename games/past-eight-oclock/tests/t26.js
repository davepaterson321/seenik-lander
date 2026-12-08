const { chromium } = require('playwright');
(async()=>{
  const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:960,height:720}});
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(400);
  await p.keyboard.press('Space');await p.keyboard.press('Space');await p.waitForTimeout(500);
  const out=[];
  for(let i=0;i<4;i++){
    out.push(await p.evaluate(()=>{const g=__g;const st=g.startT,f=g.floodCount(st.x,st.y);
      return[g.level,g.solid.length,g.world.height,g.houses.every(h=>f.seen[h.fty*40+h.ftx])]}));
    await p.evaluate(()=>__g.nextLevel());await p.waitForTimeout(300);
  }
  // bottom edge: put player at bottom of level 2 map and render
  await p.evaluate(()=>{const g=__g;while(g.level%2)g.nextLevel();g.Wl.x=20;g.Wl.y=20;g.Wl.state='wait';g.Wl.timer=999;g.P.x=20*16;g.P.y=29*16;g.cam.x=g.P.x-107;g.cam.y=g.P.y-80});
  await p.waitForTimeout(400);await p.screenshot({path:'sp_bottom.png'});
  console.log(JSON.stringify(out),errs);await b.close();
})();
