// Key overlay, magnifier lens + diagnosis card, new slime/web problems.
const { chromium } = require('playwright');
const OUT=process.argv[2]||'/tmp/claude-0/s/264835120023/scratchpad';
(async()=>{
  const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1440,height:810}});const p=await ctx.newPage();
  const errs=[];p.on('pageerror',e=>errs.push(String(e)));
  await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(300);
  const C=(x,y)=>p.evaluate(([x,y])=>__g.client(x,y),[x,y]);
  const move=async(x,y)=>{const c=await C(x,y);await p.mouse.move(c.x,c.y)};
  const click=async(x,y)=>{const c=await C(x,y);await p.mouse.click(c.x,c.y);await p.waitForTimeout(100)};
  const ok=(n,v)=>console.log((v?'PASS ':'FAIL ')+n);
  await p.mouse.click(720,400);await p.waitForTimeout(400);
  ok('key opens on first start',await p.evaluate(()=>__g.keyOpen));
  await p.screenshot({path:OUT+'/key.png'});
  await click(240,150);ok('tap closes key',await p.evaluate(()=>!__g.keyOpen));
  ok('magnifier held at start',await p.evaluate(()=>__g.held&&__g.held.id==='mag'));
  // force problems on teeth so the card has content
  await p.evaluate(()=>{const T=__g.T;
    const mk=(t)=>{if(!t.present)__g.placeTooth(t,'white');t.kind='natural';t.rot=false;t.chip=null;t.cav=[];t.crown=null;t.web=null;
      const n=t.w*t.H;t.L={pl:new Uint8Array(n),ta:new Uint8Array(n),sn:new Uint8Array(n),fo:new Uint8Array(n),sl:new Uint8Array(n)};};
    [2,3,4,11,12,13].forEach(i=>mk(T[i]));
    // slime blob + drips on T[3]
    const t=T[3];for(let y=2;y<26;y++)for(let x=6;x<18;x++){if(t.mask[y*t.w+x])t.L.sl[y*t.w+x]=255;}
    t.web={side:-1,spider:true};
    for(let y=4;y<22;y++)for(let x=3;x<16;x++){const t2=T[2];if(t2.mask[y*t2.w+x])t2.L.pl[y*t2.w+x]=230;}
    for(let y=3;y<14;y++)for(let x=3;x<14;x++){const t2=T[2];if(t2.mask[y*t2.w+x])t2.L.ta[y*t2.w+x]=255;}
    T[4].cav.push({x:12,y:20,r:5,hp:1,state:'decay'});T[4].web={side:1,spider:false};
    T[11].rot=true;T[12].chip={side:1,size:0.45};
    T.forEach(t=>t.dirty=true);__g.jams.length=0;});
  await p.waitForTimeout(300);
  const diag=await p.evaluate(()=>[2,3,4,11,12,13].map(i=>__g.T[i].id+':'+__g.diagnose(__g.T[i]).join(',')));
  console.log(diag.join(' | '));
  ok('diagnose slime+web',await p.evaluate(()=>{const d=__g.diagnose(__g.T[3]);return d.includes('slime')&&d.includes('web');}));
  ok('diagnose plaque+tartar',await p.evaluate(()=>{const d=__g.diagnose(__g.T[2]);return d.includes('plaque')&&d.includes('tartar');}));
  ok('diagnose cavity',await p.evaluate(()=>__g.diagnose(__g.T[4]).includes('cavity')));
  ok('diagnose rot/chip',await p.evaluate(()=>__g.diagnose(__g.T[11]).includes('rot')&&__g.diagnose(__g.T[12]).includes('chip')));
  ok('clean tooth says nothing',await p.evaluate(()=>__g.diagnose(__g.T[13]).filter(x=>x!=='yellow').length===0));
  const pos=i=>p.evaluate(i=>({x:__g.T[i].xc,y:__g.T[i].y+__g.T[i].H/2}),i);
  let q=await pos(3);await move(q.x,q.y);await p.waitForTimeout(150);await p.screenshot({path:OUT+'/lens_slime.png'});
  q=await pos(2);await move(q.x,q.y);await p.waitForTimeout(150);await p.screenshot({path:OUT+'/lens_plaque.png'});
  q=await pos(4);await move(q.x,q.y);await p.waitForTimeout(150);await p.screenshot({path:OUT+'/lens_cavity.png'});
  q=await pos(11);await move(q.x,q.y);await p.waitForTimeout(150);await p.screenshot({path:OUT+'/lens_rot.png'});
  console.log('errors',errs.join(' | ')||'none');await b.close();
})();
