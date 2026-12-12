// Dreadnaught arena: one fixed screen, 3 buttons on foot, Kan drops, Kan finishes it.
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:768,height:432}})).newPage();p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(600);
let fail=0;const ok=(n,c,x)=>{console.log(c?'PASS':'FAIL',n,x===undefined?'':JSON.stringify(x));if(!c)fail++};
let r=await p.evaluate(()=>{const g=__g;const L=g.LEVELS.findIndex(l=>l.arena);g.loadLevel(L);g.introT=0;const P=g.pl,o={L};
  o.platformer=!g.LEVELS[L].drive;o.fixed=g.LEVELS[L].w*16<=384;
  for(let i=0;i<400;i++){P.inv=1e9;g.step()}o.camX=g.cam.x;o.attacked=g.dd.at!=='idle'||g.ebul.length>0||g.dd.sh.length>0;
  o.noShootEarly=true;
  // jump works
  P.x=40;P.y=11*16-13;P.vy=0;P.onG=true;g.pressed.Space=true;g.keys.Space=true;g.step();g.keys.Space=false;o.jumped=P.vy<0||!P.onG;
  const st=(x,y)=>{P.x=x*16+3;P.y=y*16-13;P.vy=0;P.onG=true;g.step();g.step()};
  st(3,10);o.b1=g.dd.btn;st(7,8);o.b2=g.dd.btn;o.hpMid=g.dd.hp;st(11,6);o.b3=g.dd.btn;
  for(let i=0;i<200;i++){P.inv=1e9;g.step()}o.phase=g.dd.phase;o.kan=!!g.kanE&&!g.kanE.fall;o.hp=g.dd.hp;
  // enter kan, shoot
  P.x=g.kanE.x+g.kanE.w/2-5;P.y=12*16-13;P.vy=0;P.onG=true;g.step();g.pressed.KeyE=true;g.step();o.inKan=P.kan;
  g.dd.at='idle';g.dd.pt=9999;
  for(let i=0;i<1200&&!g.dd.dead;i++){P.inv=1e9;P.hp=99;g.keys.KeyF=true;g.step()}g.keys.KeyF=false;
  o.dead=!!g.dd.dead;o.exit=!!g.exitT;
  // walk to exit
  P.x=g.exitT.x+3;P.y=g.exitT.y-P.h;P.kan=false;P.w=10;P.h=13;P.y=g.exitT.y-13;for(let i=0;i<3;i++)g.step();o.clear=g.mode;return o});
ok('arena is a fixed-screen platformer',r.platformer&&r.fixed&&r.camX===0,r);
ok('dread attacks and hero can jump',r.attacked&&r.jumped,r);
ok('3 buttons, bits of damage, Kan drops after the third',r.b1===1&&r.b2===2&&r.b3===3&&r.phase===2&&r.kan,r);
ok('can enter Kan, shoot the dread to death, exit opens and level clears',r.inKan&&r.dead&&r.exit&&r.clear==='clear',r);
// hero caught by the saw on the floor, safe on a plank
r=await p.evaluate(()=>{const g=__g;g.loadLevel(g.LEVELS.findIndex(l=>l.arena));g.introT=0;const P=g.pl;
  g.dd.at='saw';g.dd.pt=40;P.x=14*16;P.y=11*16-13;P.vy=0;P.onG=true;P.inv=0;let caught=0;for(let i=0;i<30;i++){g.step();if(P.caught)caught=1}
  g.loadLevel(g.LEVELS.findIndex(l=>l.arena));g.introT=0;const Q=g.pl;g.dd.at='saw';g.dd.pt=40;g.dd.x=1e4;g.dd.x=314;Q.x=10*16+2;Q.y=6*16-13;Q.vy=0;Q.onG=true;Q.inv=0;let c2=0;for(let i=0;i<30;i++){Q.x=10*16+2;Q.y=6*16-13;Q.vy=0;g.step();if(Q.caught)c2=1}
  return {caught,c2}});
ok('saw catches you on the floor but not on a plank',r.caught===1&&r.c2===0,r);
ok('no page errors '+JSON.stringify(errs),errs.length===0);
await b.close();process.exit(fail?1:0)})();
