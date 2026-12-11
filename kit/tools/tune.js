// node tune.js file.html outdir overrides.json t1 t2 ...  -> overrides {k:{a:[..],b:[..],...}} applied before render; prints cam
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [file,out,ov,...ts]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
const errs=[];p.on('pageerror',e=>errs.push('pageerror: '+e.message));
await p.goto('file://'+require('path').resolve(file));await p.waitForFunction(()=>window.__api&&document.getElementById('go').disabled===false,null,{timeout:120000});
await p.evaluate(()=>document.getElementById('go').style.display='none');
const O=ov&&ov!=='-'?JSON.parse(fs.readFileSync(ov,'utf8')):{};
await p.evaluate(O=>{for(const k in O){const s=SH.find(q=>q.k===k);Object.assign(s,O[k])}SH.forEach(q=>q.sn=true)},O);
const el=await p.$('#stage');
for(const t of ts.map(Number)){const info=await p.evaluate(t=>{window.__api.render(t,Math.round(t*30));const C=camAt(t);const rc=new THREE.Raycaster();rc.setFromCamera({x:0,y:0},cam);const hs=rc.intersectObjects(S.children,true).filter(h=>{let o=h.object;while(o){if(!o.visible)return false;o=o.parent}return h.object.isMesh});let hit='none';if(hs[0]){const o=hs[0].object;o.geometry.computeBoundingBox();const bb=o.geometry.boundingBox;const wp=new THREE.Vector3();o.getWorldPosition(wp);hit=hs[0].distance.toFixed(1)+'m '+o.geometry.type+' at '+[wp.x,wp.y,wp.z].map(v=>v.toFixed(1))+' size '+[bb.max.x-bb.min.x,bb.max.y-bb.min.y,bb.max.z-bb.min.z].map(v=>v.toFixed(1))+' scl '+[o.scale.x,o.scale.y,o.scale.z].map(v=>v.toFixed(2))}return hit+' | '+C.s.k+' p='+C.p.map(v=>v.toFixed(1))+' l='+C.l.map(v=>v.toFixed(1))},t);
await el.screenshot({path:`${out}/t_${t.toFixed(2)}.jpg`,type:'jpeg',quality:70});console.log(t,info)}
console.log(errs.length?errs.join('\n'):'ok');await b.close()})();
