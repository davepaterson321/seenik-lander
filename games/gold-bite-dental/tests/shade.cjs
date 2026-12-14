// Tooth shades: shade guide tool, picker popout, matching rules.
const { chromium } = require('playwright');
const OUT=process.argv[2]||'/tmp/claude-0/s/264835120023/scratchpad';
(async()=>{
 const b=await chromium.launch();const c=await b.newContext({viewport:{width:960,height:540}});const p=await c.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(String(e)));
 await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(300);
 let fails=0;const ok=(n,v)=>{console.log((v?'PASS ':'FAIL ')+n);if(!v)fails++;};
 await p.mouse.click(480,270);await p.waitForTimeout(300);
 const C=(x,y)=>p.evaluate(([x,y])=>__g.client(x,y),[x,y]);
 const click=async(x,y)=>{const q=await C(x,y);await p.mouse.click(q.x,q.y);await p.waitForTimeout(120)};
 const move=async(x,y)=>{const q=await C(x,y);await p.mouse.move(q.x,q.y)};
 await click(240,150);await p.waitForTimeout(200);
 // patient with yellow-ish teeth (shade 3) and one gap
 await p.evaluate(()=>{__g.newPatient();const T=__g.T;T.forEach(t=>{if(t.present&&t.kind==='natural'){t.yel=0.32;t.rot=false;}});
  const g=T[4];g.present=false;g.post=true;__g.evaluate();});
 ok('target shade is 3 (index 2)',await p.evaluate(()=>__g.targetShade()===2));
 // Teeth drawer: first row has Tooth tile; select it by tapping (left tab then tile)
 await click(10,150);await p.waitForTimeout(300);
 const ti=await p.evaluate(()=>__g.TEETHITEMS.findIndex(t=>t.id==='t_white'));
 ok('tooth tile named Tooth',await p.evaluate(()=>__g.TEETHITEMS.find(t=>t.id==='t_white').name==='Tooth'));
 await click(3+(ti%4)*47+22,60+24+Math.floor(ti/4)*42+20);
 ok('tooth held',await p.evaluate(()=>__g.held&&__g.held.id==='t_white'));
 ok('default shade 1',await p.evaluate(()=>__g.curShade===0));
 await p.waitForTimeout(300);await p.screenshot({path:OUT+'/s_picker.png'});
 await click(41,117+2*17+7);
 ok('picker selects shade 3',await p.evaluate(()=>__g.curShade===2));
 // fit tooth in the gap
 const gp=await p.evaluate(()=>{const t=__g.T[4];return{x:t.x+t.w/2,y:t.y+t.H/2}});
 await click(gp.x,gp.y);
 ok('tooth fitted with chosen shade',await p.evaluate(()=>{const t=__g.T[4];return t.present&&t.kind==='white'&&Math.abs(t.shade-0.32)<1e-6;}));
 await p.evaluate(()=>__g.evaluate());
 ok('matched = no mismatch, counted match',await p.evaluate(()=>__g.stats.mism===0&&__g.stats.match===1));
 // wrong shade is penalised
 await p.evaluate(()=>{__g.T[4].shade=0;__g.evaluate();});
 ok('bright white on yellow teeth mismatches',await p.evaluate(()=>__g.stats.mism===1));
 // whitening the patient moves the target
 await p.evaluate(()=>{__g.T.forEach(t=>{if(t.kind==='natural')t.yel=0;});__g.evaluate();});
 ok('target follows whitening',await p.evaluate(()=>__g.targetShade()===0&&__g.stats.mism===0));
 // shade guide tool
 await p.evaluate(()=>{__g.T.forEach(t=>{if(t.kind==='natural')t.yel=0.48;});__g.drawers.L.target=0;__g.drawers.L.open=0;__g.setHeld('shade');});
 const tp=await p.evaluate(()=>{const t=__g.T.find(t=>t.present&&t.kind==='natural');return{x:t.x+t.w/2,y:t.y+t.H/2}});
 await move(tp.x,tp.y);await p.waitForTimeout(250);await p.screenshot({path:OUT+'/s_guide.png'});
 await p.mouse.down();await p.mouse.up();
 ok('shade guide tap does nothing',await p.evaluate(()=>__g.ouch===0));

 // shade guide reads the tooth under the finger (touch), lingers after release
 await p.evaluate(()=>{__g.newPatient();__g.T.forEach(t=>{if(t.kind==='natural')t.yel=0.32;});__g.setHeld('shade');__g.drawers.R.target=0;__g.drawers.R.open=0;});
 const tp2=await p.evaluate(()=>{const t=__g.T.find(t=>t.present&&t.kind==='natural'&&!t.upper);return{x:t.x+t.w/2,y:t.y+t.H*0.4}});
 await p.evaluate(([x,y])=>{__g.ptr.type='touch';__g.ptr.down=true;__g.ptr.seen=true;__g.ptr.x=x;__g.ptr.y=y;},[tp2.x,tp2.y]);
 await p.waitForTimeout(200);await p.screenshot({path:OUT+'/s_touch.png'});
 await p.evaluate(()=>{__g.ptr.down=false;});await p.waitForTimeout(200);await p.screenshot({path:OUT+'/s_touch2.png'});
 await p.evaluate(()=>{__g.ptr.type='mouse';});
 // magnifier shows shade
 await p.evaluate(([x,y])=>{__g.setHeld('mag');__g.ptr.x=x;__g.ptr.y=y;},[tp2.x,tp2.y]);
 await p.waitForTimeout(200);await p.screenshot({path:OUT+'/s_mag.png'});
 // fillings take the picked shade, whitening carries fillings and fitted teeth along
 const fx=await p.evaluate(()=>{const T=__g.T;const t=T.find(t=>t.present&&t.kind==='natural'&&!t.rot&&!t.chip);t.cav=[{x:t.w/2,y:t.len*0.5,r:5,hp:0,state:'hole'}];__g.setCurShade(2);__g.setHeld('fill');
  const u=T.find(u=>u.present&&u!==t&&u.kind==='natural');return{x:t.x+t.w/2,y:t.y+t.len*0.5+(t.upper?0:t.H-t.len),i:T.indexOf(t),j:T.indexOf(u)}});
 await p.evaluate(()=>{});
 await p.evaluate(([i])=>{const t=__g.T[i];const q=t.cav[0];q.shade=0.32;q.state='filled';__g.evaluate();},[fx.i]);
 ok('filling at matching shade: no mismatch',await p.evaluate(()=>__g.stats.mism===0));
 await p.evaluate(([i])=>{__g.T[i].cav[0].shade=0;__g.evaluate();},[fx.i]);
 ok('bright filling on yellow tooth mismatches',await p.evaluate(()=>__g.stats.mism===1));
 await p.evaluate(([i])=>{__g.T[i].cav[0].shade=0.32;const g=__g.T.find((t,k)=>k!==i&&t.present);},[fx.i]);
 const fw=await p.evaluate(([i])=>{const T=__g.T,t=T[i];const w=T.find((u,k)=>k!==i&&u.present&&u.kind==='natural');const wi=T.indexOf(w);
   const oT=__g.targetShade(),oy=t.yel;T.forEach(u=>{if(u.kind==='natural')u.yel=0;});__g.followWhiten(t,oy,oT,__g.targetShade());return t.cav[0].shade;},[fx.i]);
 ok('whitening carries a near-match filling along',fw===0);
 // new music styles play without errors
 await p.evaluate(()=>{});
 for(const nm of ['Velvet Waiting Room','Bamboo Garden']){ok('track plays: '+nm,await p.evaluate((nm)=>{const i=__g.TRACKS.findIndex(t=>t.name===nm);if(i<0)return false;__g.testTrack(i);return true;},nm));}
 // reset on next patient
 await p.evaluate(()=>{__g.setCurShade(3);__g.newPatient();});
 ok('shade resets for next patient',await p.evaluate(()=>__g.curShade===0));
 ok('errors none',errs.length===0);if(errs.length)console.log(errs);
 console.log(fails?'FAILED '+fails:'ALL PASS');await b.close();process.exit(fails?1:0);
})();
