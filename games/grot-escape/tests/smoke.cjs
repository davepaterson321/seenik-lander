// Loads the game, walks title -> level 1, takes screenshots of each level start. Usage: node tests/smoke.cjs <outdir>
const { chromium } = require('playwright');
(async()=>{
  const out=process.argv[2]||'/tmp/';const b=await chromium.launch();const errs=[];
  const p=await (await b.newContext({viewport:{width:1152,height:648}})).newPage();
  p.on('pageerror',e=>errs.push('PAGEERR '+e));p.on('console',m=>{if(m.type()==='error')errs.push('CONSOLE '+m.text())});
  await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(500);
  await p.screenshot({path:out+'title.png'});
  for(let i=0;i<3;i++){
    await p.evaluate(i=>{__g.loadLevel(i);__g.introT=0},i);await p.waitForTimeout(300);
    await p.screenshot({path:out+'lvl'+(i+1)+'.png'});
  }
  console.log('errors:',errs);await b.close();
})();
