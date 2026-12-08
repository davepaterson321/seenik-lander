const { chromium } = require('playwright');
(async()=>{
  const b=await chromium.launch();
  for(const mode of [0,2]){
    const ctx=await b.newContext({viewport:{width:960,height:720}});
    const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
    await p.addInitScript(m=>{localStorage.setItem('pastEightMode',String(m));localStorage.setItem('pastEightMap','floors')},mode);
    await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(400);
    await p.keyboard.press('Space');await p.waitForTimeout(200);await p.keyboard.press('Space');await p.waitForTimeout(600);
    const info=await p.evaluate(()=>[__g.level,__g.world.height]);
    // chase test: banister
    const r=await p.evaluate(async()=>{const g=__g,T=16;
      g.Wl.x=10*T+8;g.Wl.y=12*T+8;g.lives=99;g.Wl.state='chase';g.Wl.loseT=0;
      let bad=0,prev=12;
      for(let i=0;i<1200;i++){await new Promise(r=>requestAnimationFrame(r));g.P.x=10*T+8;g.P.y=18*T+8;g.P.hidden=false;
        const tx=Math.floor(g.Wl.x/T),ty=Math.floor(g.Wl.y/T);
        if((prev<15&&ty>15)||(prev>15&&ty<15)){if(!((tx>=1&&tx<=3)||(tx>=18&&tx<=20)||(tx>=36&&tx<=38)))bad++}
        if(ty!==15)prev=ty;
        if(g.Wl.state!=='chase'){g.Wl.state='chase';g.Wl.loseT=0;g.Wl.last={x:g.P.x,y:g.P.y}}}
      return bad});
    const sp=async(wx,wy,px,py)=>p.evaluate(async([wx,wy,px,py])=>{const g=__g,T=16;g.Wl.x=wx*T+8;g.Wl.y=wy*T+8;g.Wl.state='chase';g.Wl.loseT=0;g.lives=99;const x0=g.Wl.x,y0=g.Wl.y;let t=0,l=performance.now();
      for(let i=0;i<20;i++){await new Promise(r=>requestAnimationFrame(r));g.P.x=px*T+8;g.P.y=py*T+8;g.P.hidden=false;const n=performance.now();t+=Math.min(.05,(n-l)/1000);l=n}
      return Math.round(Math.hypot(g.Wl.x-x0,g.Wl.y-y0)/t)},[wx,wy,px,py]);
    const w=[await sp(19,18,19,15),await sp(22,10,22,7)];
    await p.evaluate(()=>{const g=__g;g.lives=3;g.Wl.state='wait';g.Wl.timer=999;g.P.x=19*16+8;g.P.y=17*16+8});
    await p.waitForTimeout(300);
    await p.screenshot({path:'m'+mode+'.png'});
    // player stairs speed
    await p.keyboard.down('ArrowUp');const a=await p.evaluate(()=>__g.P.y);await p.waitForTimeout(400);const c=await p.evaluate(()=>__g.P.y);await p.keyboard.up('ArrowUp');
    console.log('mode',mode,info,'bad',r,'willie stairs/open',w,'player',Math.round((a-c)/.4),errs);
    await ctx.close();
  }
  await b.close();
})();
