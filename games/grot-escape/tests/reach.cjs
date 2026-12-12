// Conservative tile-grid reachability check for every level (hero, then Kan on the Kan level).
// Approximates jumps (hero: rise<=3, gap<=3; Kan: rise<=2, gap<=2), vents (lift up to 6 rows), gates opened by pads.
const { chromium } = require('playwright');
(async()=>{
  const b=await chromium.launch();const p=await b.newPage();
  await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(300);
  let fail=0;
  const NL=await p.evaluate(()=>__g.LEVELS.length);
  for(let i=0;i<NL;i++){
    if(await p.evaluate(i=>!!(__g.LEVELS[i].drive||__g.LEVELS[i].arena),i)){console.log('L'+(i+1)+' driving level: see drive.cjs');continue}
    const d=await p.evaluate(i=>{__g.loadLevel(i);const g=__g;
      return {grid:g.grid.map(r=>r.join('')),pl:[Math.floor((g.pl.x+5)/16),Math.floor((g.pl.y+12)/16)],
        grots:g.grots.map(o=>[Math.floor((o.x+5)/16),Math.floor((o.y+12)/16)]),
        exit:[Math.floor((g.exitT.x+8)/16),Math.floor((g.exitT.y-1)/16)],
        kan:g.kanE?[Math.floor((g.kanE.x+g.kanE.w/2)/16),Math.floor((g.kanE.y+g.kanE.h-1)/16)]:null,
        vents:g.vents.map(v=>[v.x,v.y]),boss:!!g.boss}},i);
    const H=d.grid.length,Wd=d.grid[0].length;
    const mk=(open,crateOpen)=>(x,y)=>{if(x<0||x>=Wd||y<0)return true;if(y>=H)return false;const c=d.grid[y][x];
      if(c==='#'||c==='f')return true;if(c==='c')return !crateOpen;if('QWE'.includes(c))return d.boss?false:!open[c];return false};
    const reach=(start,kan,crateOpen)=>{
      const open={Q:false,W:false,E:false};let seen;
      for(let iter=0;iter<4;iter++){
        const solid=mk(open,crateOpen);const stand=(x,y)=>{if(x<0||x>=Wd||y<0||y>=H)return false;
          const c=d.grid[y][x];const below=d.grid[y+1]?.[x];
          return !solid(x,y)&&(!kan||!solid(x,y-1))&&(below==='#'||below==='f'||below==='='||below==='c'||below==='Q'||below==='W'||below==='E')&&(!kan||true)};
        seen=new Set();const q=[start];seen.add(start.join());
        while(q.length){const[x,y]=q.shift();
          const add=(nx,ny)=>{const k=nx+','+ny;if(!seen.has(k)&&stand(nx,ny)){seen.add(k);q.push([nx,ny])}};
          const rise=kan?2:3,lim=kan?{0:3,1:2,2:1}:{0:4,1:4,2:3,3:2};
          for(let dx=-5;dx<=5;dx++)for(let dy=-rise;dy<=10;dy++){ // dy<0 means up
            const nx=x+dx,ny=y+dy;if(!stand(nx,ny))continue;
            const up=-dy;
            if(up>0){ if(Math.abs(dx)>(lim[up]??0))continue}
            else if(Math.abs(dx)>(kan?3:4)+Math.min(2,-up>>1))continue;
            // simple clearance: target column and mid column must be free up to jump height
            let ok=true;for(let yy=Math.min(y,ny)-(kan?1:1);yy<=Math.max(y,ny);yy++){const mx=Math.round((x+nx)/2);if(Math.abs(dx)>0&&solid(mx,yy)&&yy<Math.max(y,ny))ok=false}
            if(Math.abs(dx)<=1||ok)add(nx,ny);
          }
          for(const v of d.vents)if(Math.abs(v[0]-x)<=1&&v[1]===y){for(let dx=-3;dx<=3;dx++)for(let dy=-6;dy<=0;dy++)add(x+dx+(v[0]-x),y+dy)}
        }
        let changed=false;
        for(let y=0;y<H;y++)for(let x=0;x<Wd;x++){const c=d.grid[y][x];if('qwe'.includes(c)&&!open[c.toUpperCase()]&&seen.has(x+','+y)){open[c.toUpperCase()]=true;changed=true}}
        if(!changed)break;
      }
      return seen;
    };
    const near=(seen,[x,y])=>[0,1,2].some(dy=>[-1,0,1].some(dx=>seen.has((x+dx)+','+(y-dy+0))));
    let seen=reach(d.pl,false,false),line=[];
    
    let startKan=null,seenK=null;
    if(d.kan){ // hero must reach kan; then kan reaches everything with crates open
      const okK=near(seen,d.kan);line.push('heroReachesKan:'+okK);if(!okK)fail++;
      seenK=reach(d.kan,true,true);
    }
    const S2=seenK||seen;
    const missG=d.grots.filter(g=>!near(S2,g)),exitOk=near(S2,d.exit);
    if(missG.length||!exitOk)fail++;
    console.log('L'+(i+1),line.join(' '),'grots unreachable:',JSON.stringify(missG),'exit:',exitOk,'cells:',S2.size);
  }
  console.log(fail?'FAILED '+fail:'ALL REACHABLE');await b.close();
})();
