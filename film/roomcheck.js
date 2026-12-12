const {chromium}=require('playwright');
(async()=>{const [file]=process.argv.slice(2);const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:400,height:300}});
await p.goto('file://'+require('path').resolve(file),{timeout:600000});await p.waitForFunction(()=>window.__api&&document.getElementById('go').disabled===false,null,{timeout:900000});
const r=await p.evaluate(()=>{const out=[];SH.forEach((s,si)=>{const loc=s.srcI!==undefined?SH[s.srcI].loc:s.loc;const o=ROOMS[loc];if(!o)return;const e=SH[si+1]?SH[si+1].t:END;let mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];
 for(let t=s.t;t<e;t+=.1){const c=s.src!==undefined?camAt(s.src+(t-s.t),s.srcI):camAt(t,si);const p=c.p;const x=p[0]-OX[loc];[x,p[1],p[2]].forEach((v,i)=>{mn[i]=Math.min(mn[i],v);mx[i]=Math.max(mx[i],v)})}
 const bad=mn[0]<o.X0+.25||mx[0]>o.X1-.25||mx[1]>o.HH-.15||mn[2]<o.Z0+.25||mx[2]>o.Z1-.2;
 out.push([si,loc,s.t.toFixed(2),bad?'OUT':'ok',mn.map(v=>v.toFixed(1)).join(','),mx.map(v=>v.toFixed(1)).join(','),[o.X0,o.X1,o.HH,o.Z0,o.Z1].join(',')])});return out});
r.forEach(x=>console.log(x.join(' | ')));await b.close()})();
