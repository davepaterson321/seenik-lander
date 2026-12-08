const { chromium } = require('playwright');
(async()=>{
  const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:960,height:720}});
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(500);
  const r=await p.evaluate(()=>{const c=document.querySelector('canvas').getBoundingClientRect();return[c.x,c.y,c.width,c.height]});
  const click=async(x,y)=>{await p.mouse.click(r[0]+x/320*r[2],r[1]+y/240*r[3]);await p.waitForTimeout(250)};
  const st=()=>p.evaluate(()=>__g.state);const out=[];
  await click(160,170);out.push(await st());          // PLAY
  await click(70,175+0);                              // back? (hits 2 floors row y 158..174 -> select map) 
  await click(30,222);out.push(await st());          // BACK
  await click(160,170);await click(160,193);out.push(await st()); // PLAY, START
  await p.waitForTimeout(400);
  await click(300,6);out.push(await p.evaluate(()=>__g.paused));   // pause icon
  await p.screenshot({path:'n_pause2.png'});
  await click(160,165);await click(120,137);          // QUIT -> YES? (yes at 80..156,y128..146)
  out.push(await st());
  await click(160,170);await click(160,193);await p.waitForTimeout(300);
  await click(300,6);await click(160,143);await click(120,137);  // restart -> YES
  out.push([await st(),await p.evaluate(()=>__g.paused)]);
  console.log(JSON.stringify(out),errs);await b.close();
})();
