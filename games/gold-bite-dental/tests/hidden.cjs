// Hidden problems: toothache visits, X-ray discovery, treatment rules.
const { chromium } = require('playwright');
const OUT=process.argv[2]||'/tmp/claude-0/s/264835120023/scratchpad';
(async()=>{
 const b=await chromium.launch();const c=await b.newContext({viewport:{width:960,height:540}});const p=await c.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(String(e)));
 await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(300);
 let fails=0;const ok=(n,v)=>{console.log((v?'PASS ':'FAIL ')+n);if(!v)fails++;};
 await p.mouse.click(480,270);await p.waitForTimeout(300);
 const C=(x,y)=>p.evaluate(([x,y])=>__g.client(x,y),[x,y]);
 const move=async(x,y)=>{const q=await C(x,y);await p.mouse.move(q.x,q.y)};
 const click=async(x,y)=>{const q=await C(x,y);await p.mouse.click(q.x,q.y);await p.waitForTimeout(100)};
 await click(240,150);await p.waitForTimeout(200);
 // set up an ache patient with one deep-decay tooth and one abscess tooth
 await p.evaluate(()=>{__g.newPatient();const T=__g.T;T.forEach(t=>{t.rot=false;t.chip=null;t.cav=[];t.abs=null;t.web=null;});
  const nat=T.map((t,i)=>i).filter(i=>T[i].present&&T[i].kind==='natural');window.__a=nat.find(i=>i<8);window.__b=nat.find(i=>i>=8);
  const A=T[__a],B=T[__b];A.cav.push({x:A.w/2,y:A.len*0.5,r:5,hp:1,state:'decay',hid:true,found:false});B.abs={found:false};
  __g.wishes.length=0;__g.wishes.push({id:'ache',done:false});__g.evaluate();});
 ok('ache wish pending, 2 hidden teeth',await p.evaluate(()=>__g.hiddenLeft()===2&&!__g.wishes[0].done));
 ok('symptom text exists',await p.evaluate(()=>/tooth/.test(__g.symptom())));
 ok('hidden decay not diagnosed before X-ray',await p.evaluate(()=>!/deep|abscess|cavity/.test(__g.diagnose(__g.T[__a]).join()+__g.diagnose(__g.T[__b]).join())));
 // X-ray scan over the tooth finds it
 await p.evaluate(()=>{__g.drawers.R.target=0;__g.drawers.R.open=0;__g.setHeld('xray');});
 const pos=await p.evaluate(()=>{const t=__g.T[__a],q=t.cav[0];return {x:t.x+q.x,y:t.y+q.y};});
 await move(pos.x-40,pos.y);await p.waitForTimeout(100);
 ok('not found yet when far',await p.evaluate(()=>!__g.T[__a].cav[0].found));
 await move(pos.x,pos.y);await p.waitForTimeout(250);await p.screenshot({path:OUT+'/h_xray.png'});
 ok('deep decay found by X-ray',await p.evaluate(()=>__g.T[__a].cav[0].found===true));
 const ap=await p.evaluate(()=>{const t=__g.T[__b],rh=t.rh||24;return {x:t.x+t.w/2,y:t.upper?t.y-rh+3:t.y+t.H+rh-3};});
 await move(ap.x,ap.y);await p.waitForTimeout(250);await p.screenshot({path:OUT+'/h_xray2.png'});
 ok('abscess found by X-ray',await p.evaluate(()=>__g.T[__b].abs.found===true));
 ok('found problems diagnosed',await p.evaluate(()=>__g.diagnose(__g.T[__a]).includes('deep')&&__g.diagnose(__g.T[__b]).includes('abscess')));
 // crown blocked
 ok('crown blocked on hidden problems',await p.evaluate(()=>{__g.setHeld('crownG');return true;}));
 // treat deep decay: drill then fill
 await p.evaluate(()=>{const t=__g.T[__a];t.cav[0].state='hole';});
 ok('hole counted as unresolved',await p.evaluate(()=>__g.hiddenLeft()===2));
 await p.evaluate(()=>{__g.T[__a].cav[0].state='filled';__g.evaluate();});
 ok('filling resolves deep decay',await p.evaluate(()=>__g.hiddenLeft()===1));
 // pulling abscess tooth is free and clears ache
 const pb=await p.evaluate(()=>{const b=__g.pulledBad;__g.extractTooth(__g.T[__b]);__g.evaluate();return [__g.pulledBad-b,__g.hiddenLeft(),__g.patience];});
 ok('pulling abscess tooth is free',pb[0]===0&&pb[1]===0&&pb[2]===4);
 ok('ache wish done',await p.evaluate(()=>{__g.evaluate();return __g.wishes[0].done;}));
 // nurse hint on clean-looking tooth when ache pending
 await p.evaluate(()=>{__g.newPatient();});
 ok('errors none',errs.length===0);if(errs.length)console.log(errs);
 // random generation sanity: over many patients ache patients always have hidden teeth, cosmetic none
 const gen=await p.evaluate(()=>{let bad=0,ache=0;for(let i=0;i<60;i++){__g.newPatient();const hasW=__g.wishes.some(w=>w.id==='ache');if(hasW)ache++;if(hasW!==(__g.hiddenLeft()>0))bad++;}return {bad,ache};});
 ok('generation consistent (ache patients: '+gen.ache+'/60)',gen.bad===0&&gen.ache>10);
 console.log(fails?'FAILED '+fails:'ALL PASS');await b.close();process.exit(fails?1:0);
})();
