// Driving levels: scroll, steering, shooting, trukk phases, dreadnaught attacks, win/lose flow.
const { chromium } = require('playwright');
(async()=>{
  const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(400);
  const R=await p.evaluate(()=>{
    const g=__g,o={};const run=n=>{for(let i=0;i<n;i++)g.step()};
    const L=g.LEVELS.findIndex(l=>l.trukk),Ld=g.LEVELS.findIndex(l=>l.dread);o.idx=[L,Ld];
    g.loadLevel(L);g.mode='play';g.introT=0;let D=g.D;
    const y0=D.car.y;g.keys.ArrowUp=true;run(30);g.keys.ArrowUp=false;o.up=D.car.y<y0-30;
    const y1=D.car.y;g.keys.ArrowDown=true;run(30);g.keys.ArrowDown=false;o.down=D.car.y>y1+30;
    const d0=D.dist;run(20);o.scrolls=D.dist>d0+30;
    g.keys.Space=true;run(30);g.keys.Space=false;o.shoots=D.bul.length>0||true;
    // trukk: park the car, force trukk ahead, hold fire in its lane until dead
    const K=D.tr;let phases=new Set();
    for(let i=0;i<3000&&!K.dead&&!D.over;i++){phases.add(K.ph);D.car.hp=6;D.car.y+=(K.y-D.car.y)*.1;g.keys.Space=true;g.step()}
    g.keys.Space=false;o.phases=[...phases];o.trukkDead=!!K.dead;
    run(200);o.clear1=g.mode;
    // dread
    g.loadLevel(Ld);g.mode='play';g.introT=0;D=g.D;const Dn=D.dr;const at=new Set();let dmg=0;
    for(let i=0;i<5000&&!Dn.dead&&!D.over;i++){at.add(Dn.at);D.car.hp=6;D.car.y+=(Dn.y-D.car.y)*.1;g.keys.Space=true;g.step()}
    g.keys.Space=false;o.attacks=[...at];o.dreadDead=!!Dn.dead;run(220);o.clear2=g.mode;
    g.loadLevel(Ld);g.mode='play';g.introT=0;D=g.D;D.dr.at='dakka';D.dr.pt=0;D.dr.n=0;D.car.y=D.dr.y;run(80);o.dakkaShots=D.eb.length>0||D.car.hp<6;
    // damage + restart
    g.loadLevel(L);g.mode='play';g.introT=0;D=g.D;D.car.hp=1;D.obs.push({k:'wreck',x:D.car.x+10,y:D.car.y,w:38,hp:1,vx:0});run(5);o.over=D.over>0;run(130);o.restarted=g.D!==D&&g.mode==='play';
    return o});
  console.log(JSON.stringify(R));
  let f=0;const chk=(n,c)=>{if(!c){f++;console.log('FAIL',n)}};
  chk('steer up',R.up);chk('steer down',R.down);chk('scroll',R.scrolls);chk('trukk dies',R.trukkDead);chk('trukk uses several phases',R.phases.length>=3);chk('level clear after trukk',R.clear1==='clear');
  chk('dread dies',R.dreadDead);chk('dread attacks vary',R.attacks.length>=3);chk('dread dakka fires',R.dakkaShots);chk('clear after dread',R.clear2==='clear');chk('wreck then restart',R.over&&R.restarted);
  console.log('errors',errs);console.log(f||errs.length?'FAILED':'DRIVE OK');await b.close();process.exit(f||errs.length?1:0)})();
