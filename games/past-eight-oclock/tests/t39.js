const { chromium } = require('playwright');
(async()=>{
  const b=await chromium.launch();
  for(const M of ['1','0']){
  const ctx=await b.newContext({viewport:{width:960,height:720}});const p=await ctx.newPage();
  await p.addInitScript(m=>{localStorage.setItem('pastEightMode',m);localStorage.setItem('pastEightMap','floors')},M);
  await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(400);
  await p.keyboard.press('Space');await p.waitForTimeout(200);await p.keyboard.press('Space');await p.waitForTimeout(600);
  const out=[];
  for(const [wx,wy,px,py] of [[22,8,25,8],[22,8,25,8],[19,18,19,15]]){
    out.push(await p.evaluate(async([wx,wy,px,py])=>{const g=__g,T=16;g.Wl.x=wx*T+8;g.Wl.y=wy*T+8;g.Wl.state='chase';g.Wl.loseT=0;g.lives=99;g.Wl.path=[];const x0=g.Wl.x,y0=g.Wl.y;let t=0,l=performance.now();let st=[];
      for(let i=0;i<10;i++){await new Promise(r=>requestAnimationFrame(r));g.P.x=px*T+8;g.P.y=py*T+8;g.P.hidden=false;const n=performance.now();t+=Math.min(.05,(n-l)/1000);l=n;st.push(g.Wl.state)}
      return[Math.round(Math.hypot(g.Wl.x-x0,g.Wl.y-y0)/t),st[9],g.state]},[wx,wy,px,py]));
  }
  console.log(M,JSON.stringify(out));await ctx.close();}
  await b.close();
})();
