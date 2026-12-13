// Scoring + wish rules via debug hooks, plus a touch-input pass.
const { chromium } = require('playwright');
(async()=>{
  const b=await chromium.launch();
  const ctx=await b.newContext({viewport:{width:844,height:390},hasTouch:true,isMobile:true});const p=await ctx.newPage();
  const errs=[];p.on('pageerror',e=>errs.push(String(e)));
  await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(300);
  const C=(x,y)=>p.evaluate(([x,y])=>__g.client(x,y),[x,y]);
  const tap=async(x,y)=>{const c=await C(x,y);await p.touchscreen.tap(c.x,c.y);await p.waitForTimeout(120)};
  await tap(240,135);await p.waitForTimeout(300);await tap(240,150);await p.waitForTimeout(200);
  console.log('touch start ->',await p.evaluate(()=>__g.mode));
  // touch: open tools drawer, choose brush
  await tap(470,150);await p.waitForTimeout(500);await tap(296+4+58+28,50+24+20);await p.waitForTimeout(500);
  console.log('touch held ->',await p.evaluate(()=>__g.held&&__g.held.id),'drawerR open',await p.evaluate(()=>+__g.drawers.R.open.toFixed(2)));
  // Perfect play via hooks: clear every defect and satisfy wishes
  const r=await p.evaluate(()=>{
    const out={};
    __g.wishes.forEach(w=>{const id=w.id;const T=__g.T;
      const slots=T.filter(t=>!t.present||true);
      window.__off=window.__off||0;const place=(kind,n)=>{for(let c=0;c<n;c++){__g.placeTooth(T[(window.__off++)%16],kind);}};
      if(id==='gold1')place('gold',1);else if(id==='gold2')place('gold',2);else if(id==='silver1')place('silver',1);else if(id==='fangs')place('fang',2);
      else if(id==='ruby')place('ruby',1);else if(id==='emerald')place('emerald',1);else if(id==='diamondT')place('diamond',1);else if(id==='rainbow')place('rainbow',1);
      else if(id==='wood')place('wood',1);else if(id==='cheese')place('cheese',1);
      else if(id==='gems3'){let c=0;for(const t of T){if(c>=3)break;if(t.present){t.gem='D';t.gx=t.w/2;t.gy=t.len/2;c++}}}
      else if(id==='star'){const t=T.find(t=>t.present);t.sticker='star';t.sx=t.w/2;t.sy=t.len/2}
      else if(id==='heart'){const t=T.find(t=>t.present);t.sticker='heart';t.sx=t.w/2;t.sy=t.len/2}
      else if(id==='braces'){let c=0;for(const t of T){if(c>=4)break;if(t.present){t.braces='#3b82f6';c++}}}
    });
    for(const t of __g.T){ if(!t.present)__g.placeTooth(t,'white'); else if(t.kind==='natural'){t.yel=0;t.L=null;t.dirt=0;t.web=null;t.cav.forEach(q=>q.state='filled');if(t.rot||t.chip){t.crown='silver';} } t.dirty=true; if(t.present)t.rinse=1; }
    __g.evaluate();
    return {wishes:__g.wishes.map(w=>w.id+':'+w.done),health:+__g.health.toFixed(2)};
  });
  console.log('after perfect play',JSON.stringify(r));
  await p.waitForTimeout(300);
  await tap(446,16);await p.waitForTimeout(1500);
  console.log('result',JSON.stringify(await p.evaluate(()=>({score:__g.result.score,stars:__g.result.stars,up:__g.result.up,pay:__g.result.pay,hints:__g.result.hints}))));
  await p.screenshot({path:'/tmp/claude-0/s/264835120023/scratchpad/result_good.png'});
  console.log('errors',errs.join(' | ')||'none');
  await b.close();
})();
