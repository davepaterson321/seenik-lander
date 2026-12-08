const { chromium } = require('playwright');
(async()=>{
  const b=await chromium.launch();
  for(const M of ['1','0']){
  const ctx=await b.newContext({viewport:{width:960,height:720}});
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.addInitScript(m=>{localStorage.setItem('pastEightMode',m);localStorage.setItem('pastEightMap','floors')},M);
  await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(400);
  await p.keyboard.press('Space');await p.waitForTimeout(200);await p.keyboard.press('Space');await p.waitForTimeout(600);
  const sp=(wx,wy,px,py)=>p.evaluate(async([wx,wy,px,py])=>{const g=__g,T=16;g.Wl.x=wx*T+8;g.Wl.y=wy*T+8;g.Wl.state='chase';g.Wl.loseT=0;g.lives=99;const x0=g.Wl.x,y0=g.Wl.y;let t=0,l=performance.now();
    for(let i=0;i<10;i++){await new Promise(r=>requestAnimationFrame(r));g.P.x=px*T+8;g.P.y=py*T+8;g.P.hidden=false;const n=performance.now();t+=Math.min(.05,(n-l)/1000);l=n}
    return Math.round(Math.hypot(g.Wl.x-x0,g.Wl.y-y0)/t)},[wx,wy,px,py]);
  const res={};
  res.speeds={stairs:await sp(19,18,19,14),open:await sp(22,8,26,8)};
  // banister crossing from both stair sets, repeated
  res.bad=await p.evaluate(async()=>{const g=__g,T=16;let bad=0,reached=0;
    for(const [wx,px] of [[10,10],[30,30],[19,6]]){
      g.Wl.x=wx*T+8;g.Wl.y=12*T+8;g.lives=99;g.Wl.state='chase';g.Wl.loseT=0;let prev=12,got=false;
      for(let i=0;i<900;i++){await new Promise(r=>requestAnimationFrame(r));g.P.x=px*T+8;g.P.y=18*T+8;g.P.hidden=false;
        const tx=Math.floor(g.Wl.x/T),ty=Math.floor(g.Wl.y/T);
        if((prev<15&&ty>15)||(prev>15&&ty<15)){if(!((tx>=1&&tx<=3)||(tx>=18&&tx<=20)||(tx>=36&&tx<=38)))bad++;else got=true}
        if(ty!==15)prev=ty;
        if(g.Wl.state!=='chase'){g.Wl.state='chase';g.Wl.loseT=0;g.Wl.last={x:g.P.x,y:g.P.y}}}
      if(got)reached++}
    return[bad,reached]});
  // player on stairs speed + screenshot with willie nearby
  await p.evaluate(()=>{const g=__g;g.lives=3;g.Wl.state='wait';g.Wl.timer=999;g.Wl.x=19*16+8;g.Wl.y=11*16;g.P.x=19*16+8;g.P.y=18*16});
  await p.keyboard.down('ArrowUp');const a=await p.evaluate(()=>__g.P.y);await p.waitForTimeout(400);const c=await p.evaluate(()=>__g.P.y);
  await p.screenshot({path:'h_stairs'+M+'.png'});await p.keyboard.up('ArrowUp');
  res.player=Math.round((a-c)/.4);
  // hard mode lamp attraction
  res.lamp=await p.evaluate(async()=>{const g=__g,T=16;g.Wl.x=14*T+8;g.Wl.y=10*T;g.Wl.state='patrol';g.Wl.door=g.houses[0];g.Wl.path=[];g.P.x=9*T+8;g.P.y=16*T+6;await new Promise(r=>setTimeout(r,300));return g.Wl.state});
  console.log(M==='1'?'normal':'easy',JSON.stringify(res),errs);await ctx.close();}
  await b.close();
})();
