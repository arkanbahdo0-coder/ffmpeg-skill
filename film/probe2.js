const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+require('path').resolve(process.argv[2]),{timeout:600000});await p.waitForFunction(()=>window.__api&&document.getElementById('go').disabled===false,null,{timeout:900000});
const r=await p.evaluate(()=>{const o={};SH.forEach(s=>{const k=s.loc;o[k]=o[k]||{n:0,L:{},mn:[1e9,1e9,1e9],mx:[-1e9,-1e9,-1e9],t:[]};const q=o[k];q.n++;q.L[s.L]=1;q.t.push(Math.round(s.t));[s.a,s.b].forEach(v=>{if(v)for(let i=0;i<3;i++){q.mn[i]=Math.min(q.mn[i],v[i]);q.mx[i]=Math.max(q.mx[i],v[i])}})});
const g={};Object.entries(G).forEach(([k,gr])=>{const bb=new THREE.Box3().setFromObject(gr);g[k]=[bb.min.toArray().map((x,i)=>Math.round(i?x:x-gr.position.x)),bb.max.toArray().map((x,i)=>Math.round(i?x:x-gr.position.x)),gr.children.length]});return {o,g}});
for(const [k,q] of Object.entries(r.o))console.log(k,q.n,Object.keys(q.L).join('/'),'cam',q.mn.map(Math.round),q.mx.map(Math.round),'| bbox',JSON.stringify(r.g[k]),'| t',q.t.slice(0,8).join(','));
await b.close()})();
