const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758}});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
for(let i=0;i<6;i++){await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(1200);
 console.log(await p.evaluate(()=>{const c=__g.SV().garage;const r=c.map(q=>q.m+' '+q.col+' kerb:'+!!q.kerb);__g.SV().cash+=0;localStorage.setItem('jyk1',JSON.stringify(__g.SV()));return r.join(' | ')}));}
// touched starter must persist
await p.evaluate(()=>{const g=__g.SV();g.garage[0].cost=50;g.garage[0].t[0]=1;localStorage.setItem('jyk1',JSON.stringify(g));});
const before=await p.evaluate(()=>__g.SV().garage[0].m);await p.reload();await p.waitForTimeout(1200);
console.log('kept',before===await p.evaluate(()=>__g.SV().garage[0].m));
await b.close();console.log(errs);})();
