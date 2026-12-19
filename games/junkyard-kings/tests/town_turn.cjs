const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758}});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(2500);
await p.evaluate(()=>{const g=__g,c=g.SV().garage[0];c.dead=null;c.fuel=1;g.SV().own=c.id;g.tnCar('store');});
await p.waitForFunction(()=>__g.TNS&&__g.TNS.ready,null,{timeout:60000});
const st=()=>p.evaluate(()=>{const t=__g.TNS;return[+t.x.toFixed(1),+t.y.toFixed(1),+(t.h*57.3).toFixed(0),+t.v.toFixed(1),t.hits];});
await p.evaluate(()=>{__g.TNS.ai=[];});
await p.keyboard.down('ArrowUp');
for(let i=0;i<80;i++){const s=await st();if(s[0]>236)break;await p.waitForTimeout(100);}
await p.keyboard.up('ArrowUp');await p.keyboard.down('ArrowDown');
for(let i=0;i<40;i++){const s=await st();if(s[3]<5.5)break;await p.waitForTimeout(60);}
await p.keyboard.up('ArrowDown');console.log('approach',await st());
await p.keyboard.down('ArrowLeft');
let n=0;for(let i=0;i<60;i++){const s=await st();if(i%6===2&&n<4){await p.screenshot({path:OUT+'/u_'+(n++)+'.png'});}if(s[2]<=-85)break;await p.waitForTimeout(50);}
await p.keyboard.up('ArrowLeft');console.log('turned',await st());
await p.keyboard.down('ArrowUp');await p.waitForTimeout(1500);console.log('north',await st());await p.screenshot({path:OUT+'/u_4.png'});
await b.close();console.log('errors',errs);})();
