const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true});const p=await x.newPage();const errs=[];p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(900);
await p.evaluate(()=>{__g.scr='hub'});await p.waitForTimeout(400);await p.screenshot({path:OUT+'/m0_hub.png'});
await p.evaluate(()=>{__g.openMarket()});await p.waitForTimeout(600);await p.screenshot({path:OUT+'/m1_market.png'});
await p.evaluate(()=>{const c=document.createElement('canvas');});
await p.evaluate(()=>{__g.startAuction('buy')});await p.waitForTimeout(2500);await p.screenshot({path:OUT+'/m2_auction.png'});
const st=await p.evaluate(()=>{const A=__g.A;return{type:A.type,watch:A.watch,val:A.val,cur:A.cur,bids:A.bids}});console.log(st);
// simulate bidding sim for stats
const sim=await p.evaluate(()=>{const out=[];for(let n=0;n<300;n++){__g.startAuction('buy');const A=__g.A;let t=0,guard=0;// run rivals only
 while(guard++<400){const ok=A.caps.some((c,i)=>c>=A.cur+A.inc);if(!ok)break;
  const i=A.caps.map((c,k)=>k).filter(k=>A.names[k]!==A.top&&A.caps[k]>=A.cur+A.inc);if(!i.length)break;const k=i[Math.floor(Math.random()*i.length)];const j=[1,1,1,2,2,3][Math.floor(Math.random()*6)];let nb=A.cur+A.inc*j;nb=Math.min(nb,Math.floor(A.caps[k]/10)*10);if(nb<=A.cur)nb=A.cur+A.inc;A.cur=nb;A.top=A.names[k];A.bids++;}
 out.push({type:A.type,ratio:A.cur/A.val,bids:A.bids});}
 const g=(t)=>{const a=out.filter(o=>o.type===t);return{n:a.length,avgRatio:+(a.reduce((s,o)=>s+o.ratio,0)/a.length).toFixed(2),avgBids:+(a.reduce((s,o)=>s+o.bids,0)/a.length).toFixed(1),maxBids:Math.max(...a.map(o=>o.bids))}};return{hot:g('hot'),normal:g('normal'),sleeper:g('sleeper')}});console.log(JSON.stringify(sim));
await p.evaluate(()=>{__g.startAuction('buy')});await p.waitForTimeout(300);
await p.evaluate(()=>{window.__info=1});
const bb=await p.evaluate(()=>{const r=document.getElementById('c').getBoundingClientRect();return[r.left,r.top,r.width,r.height]});
await p.mouse.click(bb[0]+(360-32)/360*bb[2],bb[1]+241/640*bb[3]);await p.waitForTimeout(400);await p.screenshot({path:OUT+'/m3_info.png'});
await p.mouse.click(bb[0]+180/360*bb[2],bb[1]+565/640*bb[3]);await p.waitForTimeout(300);
await p.evaluate(()=>{__g.openMarket()});await p.waitForTimeout(300);await p.mouse.click(bb[0]+180/360*bb[2],bb[1]+150/640*bb[3]);await p.waitForTimeout(500);await p.screenshot({path:OUT+'/m4_listing.png'});
console.log('scr',await p.evaluate(()=>__g.scr));
// scenes montage
await p.evaluate(()=>{const m=document.createElement('canvas');m.width=180*4;m.height=100*4;const g=m.getContext('2d');for(let i=0;i<16;i++)g.drawImage(__g.sceneLR(i),(i%4)*180,Math.floor(i/4)*100);window.__m=m.toDataURL()});
const d=await p.evaluate(()=>window.__m);require('fs').writeFileSync(OUT+'/scenes.png',Buffer.from(d.split(',')[1],'base64'));
console.log('errors',errs);await b.close()})();
