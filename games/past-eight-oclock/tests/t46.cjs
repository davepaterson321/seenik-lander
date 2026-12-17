// Cart v2: planned parking on long trips; freed kids run home; Willie grabs them back
const { chromium } = require('playwright');
(async()=>{
  const b=await chromium.launch();
  for(const mode of ['1','0','2']){
    const ctx=await b.newContext({viewport:{width:960,height:720}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
    await p.addInitScript(m=>{localStorage.setItem('pastEightMode',m);localStorage.setItem('pastEightMap','cart')},mode);
    await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(400);
    await p.keyboard.press('Space');await p.waitForTimeout(200);await p.keyboard.press('Space');await p.waitForTimeout(500);
    const out=await p.evaluate(async()=>{const g=__g,w=ms=>new Promise(r=>setTimeout(r,ms));const o={};
      // 1. planned parking: watch a few trips with the player far away
      g.P.x=g.Wl.x>320?40:600;g.P.y=g.Wl.y>240?40:440;
      let parked=false,gap=0;
      for(let i=0;i<1200&&!parked;i++){await w(50);if(!g.cart.attached){parked=true;gap=Math.hypot(g.cart.x-g.Wl.x,g.cart.y-g.Wl.y)}
        if(g.P.x!==undefined){g.Wl.angry=0}}
      o.parkedByTrip=[parked,Math.round(gap),g.Wl.state];
      // 2. free kid -> runner -> arrives home
      g.Wl.state='wait';g.Wl.timer=9999;g.Wl.x=g.cart.x>320?60:580;g.Wl.y=g.cart.y>240?60:420;g.P.x=g.cart.x+14;g.P.y=g.cart.y;
      g.freeKid();o.afterFree=[g.got,g.cart.kids,g.runners.length,g.toys.map(q=>q.st).join('')];
      for(let i=0;i<400&&g.runners.length;i++)await w(50);
      o.arrived=[g.got,g.runners.length,g.toys.map(q=>q.st).join('')];
      // 3. second kid grabbed
      g.Wl.x=g.cart.x>320?60:580;g.Wl.y=g.cart.y>240?60:420;g.P.x=g.cart.x+14;g.P.y=g.cart.y;g.freeKid();await w(1100);
      const r=g.runners[0];if(r){g.Wl.x=r.x+4;g.Wl.y=r.y;g.Wl.state='patrol';g.Wl.path=[]}
      await w(200);
      o.grabbed=[g.got,g.runners.length,g.cart.kids,g.toys.map(q=>q.st).join('')];
      return o});
    console.log(mode,JSON.stringify(out),errs);
    await ctx.close();
  }
  await b.close();
})();
