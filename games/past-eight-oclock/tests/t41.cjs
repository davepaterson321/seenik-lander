// Key / chest mechanic on the two-floor map
const { chromium } = require('playwright');
(async()=>{
  const b=await chromium.launch();
  for(const mode of ['1','0']){
    const ctx=await b.newContext({viewport:{width:960,height:720}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
    await p.addInitScript(m=>{localStorage.setItem('pastEightMode',m);localStorage.setItem('pastEightMap','floors')},mode);
    await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(400);
    await p.keyboard.press('Space');await p.waitForTimeout(200);await p.keyboard.press('Space');await p.waitForTimeout(500);
    // gameplay on level 1
    const flow=await p.evaluate(async()=>{const g=__g,T=16;
      // restart level 1 via nextLevel trick not possible; use current level
      const out={};
      const c0=g.chests[0],c1=g.chests[1],k0=g.kitems[0];
      g.Wl.state='patrol';g.Wl.door=g.houses[0];g.Wl.path=[];g.Wl.x=c0.x+60;g.Wl.y=c0.y;
      g.P.x=c0.x+16;g.P.y=c0.y;g.P.hidden=false;
      g.tryHide();out.noKey=[g.got,g.chests[0].open];                // no key -> stays shut
      g.P.x=k0.x;g.P.y=k0.y;await new Promise(r=>setTimeout(r,100));out.held=g.held.slice();
      g.P.x=c1.x+16;g.P.y=c1.y;g.tryHide();out.wrongKey=[g.got,g.chests[1].open]; // wrong colour
      g.P.x=c0.x+16;g.P.y=c0.y;g.Wl.state='patrol';g.Wl.x=c0.x+60;g.Wl.y=c0.y;g.Wl.door=g.houses[0];g.Wl.path=[];
      g.tryHide();out.opened=[g.got,g.chests[0].open,g.held.length];
      await new Promise(r=>setTimeout(r,200));out.willie=g.Wl.state;
      return out});
    const res=[];
    for(let lv=1;lv<=4;lv++){
      res.push(await p.evaluate(()=>{const g=__g,T=16;const st=g.startT,f=g.floodCount(st.x,st.y);
        const reach=o=>f.seen[Math.floor(o.y/T)*40+Math.floor(o.x/T)];
        const up=o=>o.y<15*T;
        return{lv:g.level,n:g.chests.length,toys:g.toys.length,keysReach:g.kitems.every(k=>reach(k)),
          chestsAdjReach:g.chests.every(c=>[[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>f.seen[(c.ty+dy)*40+c.tx+dx])),
          cross:g.chests.filter((c,i)=>up(c)!==up(g.kitems[i])).length,rows:g.solid.length}}));
      await p.evaluate(()=>__g.nextLevel());await p.waitForTimeout(250);
    }
    console.log(mode==='1'?'NORMAL':'EASY',JSON.stringify(res),JSON.stringify(flow),errs);
    if(mode==='1')await p.screenshot({path:'/tmp/claude-0/s/383188888460/scratchpad/willie/keys1.png'});
    await ctx.close();
  }
  await b.close();
})();
