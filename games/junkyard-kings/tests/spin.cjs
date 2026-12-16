const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:1,hasTouch:true});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(2500);
await p.evaluate(()=>{const g=__g;g.SV().garage.length=0;const c=g.makeCar(2,'junk');c.dirt=0;g.SV().garage.push(c);g.SV().cash=900;g.startDrive(c);g.D.sp=60;g.D.start=0;g.D.pos=600;g.D.px=0;});
await p.waitForTimeout(600);
const hit=(sp,lane,tsp,dm)=>p.evaluate(([sp,lane,tsp,dm])=>{const D=__g.D;D.ang=null;D.inv=0;D.dmg=dm||0;D.sp=sp;D.traffic=[{z:D.pos+2,lane:D.px+lane,sp:tsp,kind:'car',col:'#c00',body:'hatch',wrap:'',seed:1,hit:0,pass:false}];D.coins=[];},[sp,lane,tsp,dm]);
// prang
await hit(80,.2,70);const pr=[];for(let i=0;i<6;i++){await p.waitForTimeout(110);pr.push(await p.evaluate(()=>[__g.D.ang&&__g.D.ang.k,Math.round(__g.D.sp)]));if(i==2)await p.screenshot({path:OUT+'/pr.png',clip:{x:0,y:380,width:402,height:300}});}
console.log('prang',JSON.stringify(pr));
await p.waitForTimeout(1200);console.log('after prang sp',await p.evaluate(()=>[__g.D.sp,!!__g.D.ang,__g.D.dmg]));
// big
await hit(140,0,40);const bg=[];for(let i=0;i<8;i++){await p.waitForTimeout(260);bg.push(await p.evaluate(()=>[__g.D.ang&&__g.D.ang.k,Math.round(__g.D.sp)]));await p.screenshot({path:OUT+`/bg${i}.png`,clip:{x:100,y:420,width:200,height:250}});}
console.log('big',JSON.stringify(bg));
await p.waitForTimeout(800);console.log('after big',await p.evaluate(()=>[Math.round(__g.D.sp),!!__g.D.ang,Math.round(__g.D.dmg),!!__g.modal]));
// write-off
await hit(150,0,30,95);await p.waitForTimeout(2800);console.log('wreck modal',await p.evaluate(()=>[!!__g.modal,__g.D.wreck]));await p.screenshot({path:OUT+'/wr.png'});
await b.close();console.log(errs);})();
