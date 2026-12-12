const {chromium}=require('playwright');
(async()=>{const [file,...ts]=process.argv.slice(2);
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+require('path').resolve(file),{timeout:600000});await p.waitForFunction(()=>window.__api&&document.getElementById('go').disabled===false,null,{timeout:900000});
for(const t of ts){const r=await p.evaluate(([t])=>{window.__api.render(+t,Math.round(t*30));const c=cam.getWorldPosition(new THREE.Vector3());const hits=[];
S.traverse(o=>{if(o.isMesh&&o.visible){let v=true,q=o;while(q){if(!q.visible)v=false;q=q.parent}if(!v)return;o.geometry.computeBoundingBox();const bb=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);if(bb.containsPoint(c))hits.push((o.geometry.type)+' '+bb.min.toArray().map(x=>x.toFixed(1))+' / '+bb.max.toArray().map(x=>x.toFixed(1)))}});
return {c:c.toArray().map(x=>x.toFixed(2)),hits}},[t]);console.log(t,JSON.stringify(r))}
await b.close()})();
