// Game-over screen: screenshot, TRY AGAIN and CHOOSE CHARACTER buttons
const { chromium } = require('playwright');
(async()=>{
  const b=await chromium.launch();const errs=[];
  const ctx=await b.newContext({viewport:{width:960,height:720}});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(String(e)));
  await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(400);
  await p.keyboard.press('Space');await p.waitForTimeout(200);await p.keyboard.press('Space');await p.waitForTimeout(500);
  const r=await p.evaluate(()=>{const c=document.querySelector('canvas').getBoundingClientRect();return[c.x,c.y,c.width,c.height]});
  const click=async(x,y)=>{await p.mouse.click(r[0]+x/320*r[2],r[1]+y/240*r[3]);await p.waitForTimeout(300)};
  const st=()=>p.evaluate(()=>[__g.state,__g.level]);const out=[];
  await p.evaluate(()=>{__g.state='over'});await p.waitForTimeout(1500);
  await p.screenshot({path:'/tmp/claude-0/s/383188888460/scratchpad/willie/over.png'});
  await click(160,170);out.push(await st());      // choose character
  await click(160,193);await p.waitForTimeout(300);out.push(await st());   // START
  await p.evaluate(()=>{__g.state='over'});await p.waitForTimeout(1200);
  await click(160,144);out.push(await st());      // try again
  console.log(JSON.stringify(out),errs);await b.close();
})();
