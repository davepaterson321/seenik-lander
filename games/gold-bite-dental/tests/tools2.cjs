// Tab dragging, whitening, crown, braces, tweezers, upper pliers, healthy-tooth penalties.
const { chromium } = require('playwright');
(async()=>{
  const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:960,height:540}});const p=await ctx.newPage();
  const errs=[];p.on('pageerror',e=>errs.push(String(e)));
  await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(300);
  const C=(x,y)=>p.evaluate(([x,y])=>__g.client(x,y),[x,y]);
  const click=async(x,y)=>{const c=await C(x,y);await p.mouse.click(c.x,c.y);await p.waitForTimeout(80)};
  const move=async(x,y)=>{const c=await C(x,y);await p.mouse.move(c.x,c.y)};
  const ok=(n,v)=>console.log((v?'PASS ':'FAIL ')+n);
  await p.mouse.click(480,270);await p.waitForTimeout(300);await click(240,150);await p.waitForTimeout(200);
  // drag right tab leftwards to open
  await move(470,150);await p.mouse.down();for(let x=470;x>=260;x-=8){await move(x,152);await p.waitForTimeout(16)}await p.mouse.up();await p.waitForTimeout(500);
  ok('drag opens right drawer',await p.evaluate(()=>__g.drawers.R.open>0.9));
  // drag it shut
  await move(275,152);await p.mouse.down();for(let x=275;x<=470;x+=8){await move(x,152);await p.waitForTimeout(16)}await p.mouse.up();await p.waitForTimeout(500);
  ok('drag closes right drawer',await p.evaluate(()=>__g.drawers.R.open<0.1));
  const pick=async(side,page,i)=>{ if(side==='R'){await click(470,150);await p.waitForTimeout(450);await click(286+3+(i%4)*47+22,60+24+Math.floor(i/4)*42+20);} else {await click(10,150);await p.waitForTimeout(450);await click(page?145:50,72);await p.waitForTimeout(100);await click(3+(i%4)*47+22,60+24+Math.floor(i/4)*42+20);} await p.waitForTimeout(450)};
  // clean slate for determinism
  await p.evaluate(()=>{for(const t of __g.T){if(!t.present)__g.placeTooth(t,'white');t.rot=false;t.chip=null;t.cav=[];t.crown=null;t.kind='natural';t.yel=0.6;t.L=null;t.dirty=true;t.ox=t.oy=0}});
  const tt=await p.evaluate(()=>{const t=__g.T[11];return{x:t.xc,y:t.y+t.H/2}});
  // whitening: BLING page1 item 9
  await pick('L',1,9);await move(tt.x,tt.y);await p.mouse.down();await p.waitForTimeout(1600);await p.mouse.up();
  ok('whitening lowers yellowness',await p.evaluate(()=>__g.T[11].yel<0.2));
  // braces: item 8 on three teeth
  await pick('L',1,8);for(const i of[10,11,12]){const q=await p.evaluate(i=>({x:__g.T[i].xc,y:__g.T[i].y+__g.T[i].H/2}),i);await click(q.x,q.y)}
  ok('braces fitted',await p.evaluate(()=>[10,11,12].every(i=>__g.T[i].braces)));
  // tweezers remove braces from 12
  await p.evaluate(()=>{__g.T[12].web=null});
  await pick('R',0,8);{const q=await p.evaluate(()=>({x:__g.T[12].xc,y:__g.T[12].y+__g.T[12].H/2}));await click(q.x,q.y)}
  ok('tweezers remove braces',await p.evaluate(()=>!__g.T[12].braces));
  // crown: needs a rotten tooth
  await p.evaluate(()=>{__g.T[13].rot=true;__g.T[13].dirty=true});
  await pick('L',1,0);{const q=await p.evaluate(()=>({x:__g.T[13].xc,y:__g.T[13].y+__g.T[13].H/2}));await click(q.x,q.y)}
  ok('gold crown on rotten tooth',await p.evaluate(()=>__g.T[13].crown==='gold'));
  // upper-row pliers pull DOWN
  await p.evaluate(()=>{__g.T[4].rot=true;__g.T[4].dirty=true});
  await pick('R',0,7);{const q=await p.evaluate(()=>({x:__g.T[4].xc,y:__g.T[4].y+__g.T[4].H/2}));await move(q.x,q.y);await p.mouse.down();
   for(let i=0;i<8;i++){await move(q.x+(i%2?10:-10),q.y);await p.waitForTimeout(20)}
   for(let i=0;i<14;i++){await move(q.x,q.y+i*2.5);await p.waitForTimeout(20)}await p.mouse.up();}
  ok('upper tooth pulled out by pulling down',await p.evaluate(()=>!__g.T[4].present));
  // replacement refused on present tooth
  await pick('L',0,2);{const q=await p.evaluate(()=>({x:__g.T[2].xc,y:__g.T[2].y+__g.T[2].H/2}));await click(q.x,q.y)}
  ok('gold tooth refused on present tooth',await p.evaluate(()=>__g.T[2].kind==='natural'));
  // a tooth without an implant post is refused; fit the post first, then the fang
  await pick('L',0,4);{const q=await p.evaluate(()=>({x:__g.T[4].xc,y:__g.T[4].y+__g.T[4].H/2}));await click(q.x,q.y)}
  ok('tooth refused without implant post',await p.evaluate(()=>!__g.T[4].present));
  await pick('L',0,0);{const q=await p.evaluate(()=>({x:__g.T[4].xc,y:__g.T[4].y+__g.T[4].H/2}));await click(q.x,q.y)}
  ok('implant post fitted into empty socket',await p.evaluate(()=>__g.T[4].post&&!__g.T[4].present));
  await pick('L',0,4);{const q=await p.evaluate(()=>({x:__g.T[4].xc,y:__g.T[4].y+__g.T[4].H/2}));await click(q.x,q.y)}
  ok('fang fitted into gap',await p.evaluate(()=>__g.T[4].present&&__g.T[4].kind==='fang'&&__g.T[4].len>__g.T[4].h));
  // drill a healthy tooth -> ouch + hole
  await pick('R',0,5);{const q=await p.evaluate(()=>({x:__g.T[9].xc,y:__g.T[9].y+__g.T[9].H/2}));await move(q.x,q.y);await p.mouse.down();await p.waitForTimeout(1200);await p.mouse.up();}
  ok('drilling healthy tooth is an ouch',await p.evaluate(()=>__g.ouch>=1&&__g.T[9].cav.some(c=>c.state==='hole')));
  await p.screenshot({path:'/tmp/claude-0/s/264835120023/scratchpad/tools2.png'});
  console.log('errors',errs.join(' | ')||'none');
  await b.close();
})();
