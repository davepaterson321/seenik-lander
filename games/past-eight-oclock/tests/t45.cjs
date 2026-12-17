// Cart rescue on Toy Town: park on distraction, free a kid, Willie fetches the cart back
const { chromium } = require('playwright');
(async()=>{
  const b=await chromium.launch();
  for(const mode of ['1','0','2']){
    const ctx=await b.newContext({viewport:{width:960,height:720}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
    await p.addInitScript(m=>{localStorage.setItem('pastEightMode',m);localStorage.setItem('pastEightMap','cart')},mode);
    await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(400);
    await p.keyboard.press('Space');await p.waitForTimeout(200);await p.keyboard.press('Space');await p.waitForTimeout(500);
    const out=await p.evaluate(async()=>{const g=__g,T=16,w=ms=>new Promise(r=>setTimeout(r,ms));const o={};
      o.start=[g.CARTMODE,g.cart&&g.cart.kids,g.toys.length,g.cart&&g.cart.attached,g.solid.length];
      g.Wl.timer=0;await w(300);o.patrol=[g.Wl.state];
      // attached: player beside cart -> cannot free
      g.P.x=g.cart.x+14;g.P.y=g.cart.y;o.attachedNear=g.nearCart();
      // distraction: Willie investigates -> cart is parked
      g.P.x=g.Wl.x+200;g.P.y=g.Wl.y+200;if(g.P.x>600)g.P.x=g.Wl.x-200;
      g.Wl.state='investigate';g.Wl.rp=99;g.Wl.path=[];await w(200);o.parked=[g.cart.attached];
      g.Wl.x+=60;g.Wl.state='wait';g.Wl.timer=999;                       // Willie wanders away from the parked cart
      g.P.x=g.cart.x+14;g.P.y=g.cart.y;o.nearParked=g.nearCart();
      g.freeKid();o.freed=[g.got,g.cart.kids,g.toys.filter(q=>q.got).length];
      // Willie returns for the cart
      g.Wl.state='look';g.Wl.timer=.1;g.P.x=g.cart.x+400;g.P.y=g.cart.y;await w(500);o.fetching=g.Wl.state;
      for(let i=0;i<150&&!g.cart.attached;i++)await w(50);
      o.rehitched=g.cart.attached;
      return o});
    console.log(mode,JSON.stringify(out),errs);
    if(mode==='1'){await p.evaluate(()=>{const g=__g;g.Wl.state='wait';g.Wl.timer=999;g.P.x=g.cart.x+30;g.P.y=g.cart.y+10;g.cam.x=g.P.x-107;g.cam.y=g.P.y-80});await p.waitForTimeout(400);await p.screenshot({path:'/tmp/claude-0/s/383188888460/scratchpad/willie/cart.png'})}
    await ctx.close();
  }
  await b.close();
})();
