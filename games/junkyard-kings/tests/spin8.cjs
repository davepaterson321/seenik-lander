const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:1,hasTouch:true});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(2500);
for(const nm of ['hilux','ranger','transporter']){const m=await p.evaluate(n=>MODELS.findIndex(x=>x.spr===n),nm);
await p.evaluate(m=>{const g=__g;g.SV().garage.length=0;const c=g.makeCar(m,'junk');c.dirt=0;g.SV().garage.push(c);g.openShop(c);g.SH.tab=2;},m);
const ks=await p.evaluate(()=>[...Array(8)].length);
for(let i=0;i<8;i++){await p.evaluate(i=>{const k=['left','f34','front','f34m','right','r34m','back','r34'];__g.SH.vk=k[i];__g.SH.vflip=-9;},i);await p.waitForTimeout(350);await p.screenshot({path:`${OUT}/sp_${m}_${i}.png`,clip:{x:0,y:90,width:402,height:420}});}
}
await b.close();console.log(errs);})();
