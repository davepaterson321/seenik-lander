const { chromium } = require('playwright');
(async()=>{
  const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:960,height:720}});
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
  await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(400);
  await p.keyboard.press('Space');await p.keyboard.press('Space');await p.waitForTimeout(400);
  await p.evaluate(()=>__g.nextLevel());await p.waitForTimeout(400);
  const run=(wx,wy,pxx,pyy)=>p.evaluate(async([wx,wy,pxx,pyy])=>{const g=__g,T=16;
    g.Wl.x=wx*T+8;g.Wl.y=wy*T+8;g.Wl.state='chase';g.Wl.loseT=0;g.lives=99;
    const x0=g.Wl.x,y0=g.Wl.y;let t=0,last=performance.now();
    for(let i=0;i<20;i++){await new Promise(r=>requestAnimationFrame(r));g.P.x=pxx*T+8;g.P.y=pyy*T+8;g.P.hidden=false;const n=performance.now();t+=Math.min(.05,(n-last)/1000);last=n}
    return Math.hypot(g.Wl.x-x0,g.Wl.y-y0)/t},[wx,wy,pxx,pyy]);
  console.log('stairs',await run(19,18,19,13),'open',await run(22,10,22,5),'player-far-open',await run(24,10,24,6));
  // player speed on stairs vs open
  const ps=async(x,y)=>{await p.evaluate(([x,y])=>{const g=__g;g.Wl.state='wait';g.Wl.timer=999;g.P.x=x*16+8;g.P.y=y*16+8},[x,y]);
    await p.keyboard.down('ArrowUp');const a=await p.evaluate(()=>__g.P.y);await p.waitForTimeout(500);const b2=await p.evaluate(()=>__g.P.y);await p.keyboard.up('ArrowUp');return (a-b2)/.5};
  console.log('player stairs',await ps(19,18),'open',await ps(24,10));
  console.log(errs);await b.close();
})();
