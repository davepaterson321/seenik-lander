// Drives the game with real mouse events through the drawers and tools.
const { chromium } = require('playwright');
const OUT=process.argv[2]||'/tmp/claude-0/s/264835120023/scratchpad';
(async()=>{
  const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:960,height:540}});const p=await ctx.newPage();
  const errs=[];p.on('pageerror',e=>errs.push(String(e)));
  await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(300);
  const C=async(x,y)=>p.evaluate(([x,y])=>__g.client(x,y),[x,y]);
  const click=async(x,y)=>{const c=await C(x,y);await p.mouse.click(c.x,c.y);await p.waitForTimeout(80)};
  const move=async(x,y)=>{const c=await C(x,y);await p.mouse.move(c.x,c.y)};
  const down=async()=>p.mouse.down(), up=async()=>p.mouse.up();
  const drag=async(pts)=>{await move(pts[0][0],pts[0][1]);await down();for(const q of pts.slice(1)){await move(q[0],q[1]);await p.waitForTimeout(12)}await up()};
  const st=()=>p.evaluate(()=>({mode:__g.mode,held:__g.held&&__g.held.id,health:+__g.health.toFixed(2),stats:__g.stats}));
  const pickTool=async(i)=>{ // open right drawer by tapping tab, tap tile i
    await click(470,150);await p.waitForTimeout(500);
    const col=i%4,row=Math.floor(i/4);await click(286+3+col*47+22,60+24+row*42+20);await p.waitForTimeout(500);};
  const pickBling=async(page,i)=>{
    await click(10,150);await p.waitForTimeout(500);
    if(page){await click(145,72);await p.waitForTimeout(100);}
    const col=i%4,row=Math.floor(i/4);await click(3+col*47+22,60+24+row*42+20);await p.waitForTimeout(500);};
  await p.mouse.click(480,270);await p.waitForTimeout(300);await click(240,150);await p.waitForTimeout(200);
  // force a known patient: seed by building then editing
  await p.evaluate(()=>{});
  console.log('start',JSON.stringify(await st()));
  await click(470,150);await p.waitForTimeout(500);await p.screenshot({path:OUT+'/drawerR.png'});
  await click(240,150);await p.waitForTimeout(500); // outside click closes
  await click(10,150);await p.waitForTimeout(500);await p.screenshot({path:OUT+'/drawerL.png'});
  await click(240,150);await p.waitForTimeout(500);
  // brush a dirty tooth
  const target=await p.evaluate(()=>{const t=__g.T.filter(t=>t.present&&t.L&&!t.rot).sort((a,b)=>b.dirt-a.dirt)[0];return{id:t.id,x:t.x,y:t.y,w:t.w,H:t.H,d:t.dirt}});
  console.log('target',JSON.stringify(target));
  await pickTool(1);console.log('held',JSON.stringify(await st()));
  const pts=[];for(let k=0;k<6;k++){for(let i=0;i<=10;i++)pts.push([target.x+3+(target.w-6)*(k%2?1-i/10:i/10),target.y+8+k*((target.H-16)/5)]);}
  await drag(pts);await p.waitForTimeout(200);
  const after=await p.evaluate(id=>{const t=__g.T[id];return{plaque:Array.from(t.L.pl).filter(v=>v>30).length,tartar:Array.from(t.L.ta).filter(v=>v>30).length,foam:Array.from(t.L.fo).filter(v=>v>30).length,dirt:+t.dirt.toFixed(3)}},target.id);
  console.log('after brush',JSON.stringify(after));
  await p.screenshot({path:OUT+'/brushed.png'});
  // water rinse
  await pickTool(4);await move(target.x+target.w/2,target.y+target.H/2);await down();
  for(let i=0;i<20;i++){await move(target.x+5+i,target.y+10+(i%5));await p.waitForTimeout(40)}await up();
  console.log('after rinse',JSON.stringify(await p.evaluate(id=>{const t=__g.T[id];return{foam:Array.from(t.L.fo).filter(v=>v>30).length}},target.id)));
  // drill cavity
  const cav=await p.evaluate(()=>{const t=__g.T.find(t=>t.present&&t.cav.length);return t?{id:t.id,x:t.x+t.cav[0].x,y:t.y+t.cav[0].y}:null});
  console.log('cavity',JSON.stringify(cav));
  if(cav){await pickTool(5);await move(cav.x,cav.y);await down();await p.waitForTimeout(1800);await up();
   console.log('cav state',await p.evaluate(id=>__g.T[id].cav.map(c=>c.state+':'+c.hp.toFixed(2)),cav.id));
   await pickTool(6);await click(cav.x,cav.y);
   console.log('cav state after fill',await p.evaluate(id=>__g.T[id].cav.map(c=>c.state),cav.id));}
  // pliers on rotten tooth
  const rot=await p.evaluate(()=>{const t=__g.T.find(t=>t.present&&t.rot);return t?{id:t.id,x:t.xc,y:t.y+t.H/2,up:t.upper}:null});
  console.log('rot',JSON.stringify(rot));
  if(rot){await pickTool(7);const dir=rot.up?1:-1;
   await move(rot.x,rot.y);await down();
   for(let i=0;i<8;i++){await move(rot.x+(i%2?10:-10),rot.y);await p.waitForTimeout(20)}
   for(let i=0;i<14;i++){await move(rot.x,rot.y+dir*i*2.5);await p.waitForTimeout(20)}
   await up();await p.waitForTimeout(200);
   console.log('rot present after pull',await p.evaluate(id=>__g.T[id].present,rot.id));
   await p.screenshot({path:OUT+'/pulled.png'});
   // fit a gold tooth: BLING drawer page 0 item 1
   await pickBling(0,0);await click(rot.x,rot.y);await p.waitForTimeout(200);
   await pickBling(0,2);await click(rot.x,rot.y);await p.waitForTimeout(300);
   console.log('after gold',await p.evaluate(id=>({present:__g.T[id].present,kind:__g.T[id].kind}),rot.id));
   // gem
   await pickBling(1,2);const t2=await p.evaluate(()=>{const t=__g.T.find(t=>t.present&&t.kind==='natural');return{id:t.id,x:t.xc,y:t.y+t.H/2}});await click(t2.x,t2.y);
   console.log('gem',await p.evaluate(id=>__g.T[id].gem,t2.id));
  }
  await p.screenshot({path:OUT+'/mid.png'});
  // done
  await click(446,16);await p.waitForTimeout(1200);
  console.log('result',JSON.stringify(await p.evaluate(()=>__g.result&&{score:__g.result.score,stars:__g.result.stars,up:__g.result.up,hints:__g.result.hints})));
  await p.screenshot({path:OUT+'/result.png'});
  await p.waitForTimeout(800);await click(145,245);await p.waitForTimeout(400);
  console.log('after next',JSON.stringify(await st()),'patient',await p.evaluate(()=>__g.patientNo));
  console.log('errors',errs.join(' | ')||'none');
  await b.close();
})();
