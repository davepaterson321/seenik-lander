const { chromium } = require('playwright');
(async()=>{
  const out=process.argv[2]||'/tmp/claude-0/s/264835120023/scratchpad';
  const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:960,height:540}});const p=await ctx.newPage();
  const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(500);
  await p.screenshot({path:out+'/title.png'});
  await p.mouse.click(480,270);await p.waitForTimeout(600);
  await p.screenshot({path:out+'/play1.png'});
  console.log('mode',await p.evaluate(()=>__g.mode),'errors',errs.join(' | ')||'none');
  await b.close();
})();
