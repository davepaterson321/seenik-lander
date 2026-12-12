// Round 18 mechanics: spring, moving plank, hold gate, stool, decoy lure, cover layering, buddies.
const { chromium } = require('playwright');
(async()=>{
  const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(300);
  const R=await p.evaluate(()=>{
    const g=__g,out={};
    const fresh=()=>{g.loadLevel(7);g.mode='play';g.introT=0;for(const k in g.keys)g.keys[k]=false};
    const run=n=>{for(let i=0;i<n;i++){g.step()}};
    const put=(tx,ty)=>{g.pl.x=tx*16+8-g.pl.w/2;g.pl.y=(ty+1)*16-g.pl.h;g.pl.vx=g.pl.vy=0;g.pl.rid=null};
    // A spring
    fresh();put(71,11);run(3);let minY=g.pl.y,y0=g.pl.y;for(let i=0;i<90;i++){g.step();minY=Math.min(minY,g.pl.y)}
    out.springRise=Math.round(y0-minY);
    fresh();put(71,11);run(3);g.keys.ArrowRight=true;for(let i=0;i<62;i++)g.step();g.keys.ArrowRight=false;out.springBlockY=Math.round(g.pl.y+g.pl.h);
    // B mover carry
    fresh();const m=g.movers[0];m.pause=0;put(Math.floor((m.x+16)/16),11);g.pl.y=m.y-g.pl.h;run(5);const mx0=g.pl.x;run(100);
    out.moverOnG=g.pl.onG;out.moverDx=Math.round(g.pl.x-mx0);
    // C hold gate
    fresh();put(52,11);run(6);out.gateOpen=g.grid[10][62]==='.';put(45,11);run(6);out.gateClosed=g.grid[10][62]==='U';
    // D free buddy, E stool
    fresh();const bd=g.grots.filter(x=>x.buddy)[1];put(Math.floor(bd.x/16)-1,11);g.keys.KeyE=true;run(200);g.keys.KeyE=false;
    out.buddyFreed=g.followers.includes(bd)&&bd.st==='buddy';
    run(60);put(36,11);run(30);g.doCall();run(240);
    out.stoolWorking=!!(bd.job&&bd.job.st==='work'&&bd.job.sp.k==='stool');
    const sp=g.spots.find(s=>s.k==='stool');
    g.pl.x=bd.x+bd.w/2-g.pl.w/2;g.pl.y=bd.y-g.pl.h;g.pl.vy=0;run(2);
    g.keys.Space=true;g.pressed.Space=true;g.keys.ArrowRight=true;let top=1e9;for(let i=0;i<90;i++){g.step();top=Math.min(top,g.pl.y+g.pl.h)}g.keys.Space=false;g.keys.ArrowRight=false;run(60);
    out.stoolLandY=Math.round(g.pl.y+g.pl.h);out.stoolLandX=Math.round(g.pl.x);
    // recall
    g.doCall();run(5);out.recalled=!bd.job;
    // F decoy lure
    fresh();const bd2=g.grots.filter(x=>x.buddy)[1];bd2.st='buddy';bd2.intro=0;bd2.safe=true;g.grots.splice(g.grots.indexOf(bd2),1);g.followers.push(bd2);
    put(112,11);for(let i=0;i<40;i++)g.pl.x=g.pl.x;bd2.x=g.pl.x-8;bd2.y=g.pl.y;g.pl.y=g.pl.y;
    const r=g.runs[0];r.x=105*16;const rx0=r.x;
    g.pl.y=6*16-g.pl.h;g.pl.x=106*16; // high plank, out of sight
    bd2.x=g.pl.x;bd2.y=g.pl.y;
    // buddy must be near decoy for the call: put hero beside decoy instead
    put(113,11);bd2.x=g.pl.x-8;bd2.y=g.pl.y;r.x=105*16;
    g.doCall();run(240);
    out.decoyJob=!!(bd2.job);out.lure=!!r.lure||r.x>rx0+20;out.runDx=Math.round(r.x-rx0);
    return out});
  console.log(JSON.stringify(R));
  let f=0;const chk=(n,c)=>{if(!c){f++;console.log('FAIL',n)}};
  chk('spring rise >=80px',R.springRise>=80);chk('spring lands on block (y=112)',R.springBlockY===112);chk('mover carries',R.moverOnG&&Math.abs(R.moverDx)>15);
  chk('hold gate opens',R.gateOpen);chk('hold gate closes',R.gateClosed);chk('buddy freed',R.buddyFreed);chk('stool job',R.stoolWorking);
  chk('stool reaches block top (y=128)',R.stoolLandY===128&&R.stoolLandX>=39*16-8&&R.stoolLandX<=47*16);chk('recall',R.recalled);chk('decoy lures',R.decoyJob&&R.runDx>20);
  console.log('errors',errs);console.log(f||errs.length?'FAILED':'BUDDIES OK');await b.close();process.exit(f||errs.length?1:0)})();
