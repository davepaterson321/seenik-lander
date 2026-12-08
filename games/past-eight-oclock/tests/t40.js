const { chromium } = require('playwright');
(async()=>{
  const b=await chromium.launch();const out=[];
  for(const map of ['floors','town','house']){
    const ctx=await b.newContext({viewport:{width:960,height:720}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
    await p.addInitScript(m=>{localStorage.setItem('pastEightMap',m)},map);
    await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(400);
    await p.keyboard.press('Space');await p.waitForTimeout(200);await p.keyboard.press('Space');await p.waitForTimeout(500);
    const rows=[];
    for(let i=0;i<4;i++){rows.push(await p.evaluate(()=>[__g.level,__g.solid.length,__g.solid[15].filter(v=>v===5).length]));await p.evaluate(()=>__g.nextLevel());await p.waitForTimeout(250)}
    out.push(map,JSON.stringify(rows),errs.join());await ctx.close();
  }
  console.log(out.join('\n'));await b.close();
})();
