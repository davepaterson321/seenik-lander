const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:2,hasTouch:true});const p=await x.newPage();const errs=[];p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(1500);
// logical->screen: canvas fills viewport; k=min(402/360,758/640)=1.1167
const pt=(lx,ly)=>{return p.evaluate(([lx,ly])=>{const r=document.querySelector('canvas').getBoundingClientRect();return[r.left+lx/360*r.width,r.top+ly/640*r.height]},[lx,ly]);};
const down=async(lx,ly)=>{const [a,b2]=await pt(lx,ly);await p.mouse.move(a,b2);await p.mouse.down();};
const move=async(lx,ly,st)=>{const [a,b2]=await pt(lx,ly);await p.mouse.move(a,b2,{steps:st||6});};
const up=async()=>{await p.mouse.up();};
const snap=async n=>{await p.waitForTimeout(250);await p.screenshot({path:OUT+'/w_'+n+'.png'});};
await p.evaluate(()=>{const g=__g;const c=g.makeCar(1,'junk');c.col='#d94a3a';c.t=[0,1,0,2,0,0];c.dirt=.9;g.SV().garage.push(c);g.SV().cash=3000;g.openShop(c);});await p.waitForTimeout(900);
await snap('0open');
// soap
await p.evaluate(()=>{});
for(let r=0;r<9;r++){await down(40,290+r*10);for(let k=0;k<12;k++)await move(40+k*26,290+r*10+(k%2?10:0),2);await up();}
await snap('1soap');
console.log('state1',await p.evaluate(()=>[__g.SH.wt,__g.SH.car.dirt]));
// force to rinse & hose
for(let r=0;r<10;r++){await down(30,290+r*10);for(let k=0;k<14;k++)await move(30+k*23,292+r*10,2);await up();}
await snap('2hose');
console.log('state2',await p.evaluate(()=>[__g.SH.wt,__g.SH.car.dirt,__g.SH.car.shine]));

// finish wash via quick state, then polish
await p.evaluate(()=>{const g=__g,c=g.SH.car;c.dirt=0;});
await p.evaluate(()=>{__g.openShop(__g.SH.car);});await p.waitForTimeout(500);
console.log('state3',await p.evaluate(()=>[__g.SH.wt,__g.SH.tab]));
for(let r=0;r<9;r++){await down(30,290+r*11);for(let k=0;k<14;k++)await move(30+k*23,292+r*11,2);await up();}
await p.waitForTimeout(500);await snap('3polish');
console.log('state4',await p.evaluate(()=>[__g.SH.car.shine,__g.SH.car.dirt]));
// ENGINE
await p.evaluate(()=>{__g.SH.tab=1;});await p.waitForTimeout(400);await snap('4engine');
const sp=await p.evaluate(()=>__g.SH.slotPos||[]);console.log('slotpos',JSON.stringify(sp));
await p.evaluate(()=>{const s=__g.SH;});
// hold slot 0
const s0=sp[0];await down(s0.x,s0.y);await p.waitForTimeout(350);await snap('5hold');await p.waitForTimeout(600);await up();
await p.waitForTimeout(900);await snap('6pulled');
console.log('mi',await p.evaluate(()=>JSON.stringify(__g.SH.car.mi)));
// drag part tier 2 from card 2 to slot
await down(14+112+54,500);await move(s0.x,s0.y,12);await snap('7drag');await up();await p.waitForTimeout(500);await snap('8fitted');
console.log('t',await p.evaluate(()=>JSON.stringify(__g.SH.car.t)+JSON.stringify(__g.SH.car.mi)+__g.SV().cash));
// WHEELS
await p.evaluate(()=>{__g.SH.tab=2;__g.SH.pv=null;});await p.waitForTimeout(300);
await down(15+6*47+22,472+22);await move(180,300,10);await snap('9wheeldrag');await up();await p.waitForTimeout(400);await snap('10wheeled');
// PAINT
await p.evaluate(()=>{__g.SH.tab=3;__g.SH.pv=null;__g.SH.page=0;});await p.waitForTimeout(300);
await down(14+5*56+26,470+20);await up();
for(let r=0;r<10;r++){await down(30,290+r*10);for(let k=0;k<14;k++)await move(30+k*23,292+r*10,2);await up();}
await snap('11spray');
console.log('pv',await p.evaluate(()=>JSON.stringify(__g.SH.pv)));
await b.close();console.log('errors',errs);})();
