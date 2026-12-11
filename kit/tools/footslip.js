const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:270,height:480}});
await p.goto('file://'+require('path').resolve(process.argv[2]));await p.waitForFunction(()=>document.getElementById('go').disabled===false,null,{timeout:120000});
console.log(await p.evaluate(()=>{const out=[];for(const g of [1]){window.__GG=g;const row=[g];for(const [id,a,z] of [['AR',4.3,5.5],['AB',20.15,21.4],['TH',43.85,45.1],['AR',25.35,26.05]]){let prev=null,sl=[];const R=new THREE.Vector3();
for(let t=a;t<z;t+=1/30){window.__api.render(t,Math.round(t*30));const c=CM[id];cam.getWorldDirection(R);R.cross(cam.up).normalize();const f=['LL','LR'].map(k=>{const v=new THREE.Vector3();c[k].j2.getWorldPosition(v);return v});const lo=f[0].y<f[1].y?0:1;
if(prev&&prev.lo===lo)sl.push(Math.abs((f[lo].x-prev.f[lo].x)*R.x+(f[lo].z-prev.f[lo].z)*R.z)*30);prev={lo,f}}sl.sort((x,y)=>x-y);row.push(id+':'+sl[Math.floor(sl.length/2)].toFixed(2))}out.push(row.join(' '))}return out.join('\n')}));await b.close()})();
