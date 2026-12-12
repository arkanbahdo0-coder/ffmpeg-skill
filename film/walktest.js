// node walktest.js film.html si t0 n dt out.png ax ay az lx ly lz fov
const {chromium}=require('playwright');
(async()=>{const a=process.argv.slice(2);const [file,si,t0,n,dt,out]=a;const cp=a.slice(6).map(Number);
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:960,height:540}});
await p.goto('file://'+require('path').resolve(file),{timeout:600000});await p.waitForFunction(()=>window.__api&&document.getElementById('go').disabled===false,null,{timeout:900000});
const urls=await p.evaluate(([si,t0,n,dt,cp])=>{const s=SH[si];s.a=[cp[0],cp[1],cp[2]];s.b=s.a.slice();s.l0=[cp[3],cp[4],cp[5]];s.l=s.l0.slice();s.calm=1;s.fov=cp[6];const o=[];
 for(let i=0;i<n;i++){const t=t0+i*dt;window.__api.render(t,Math.round(t*30));o.push(R.domElement.toDataURL('image/jpeg',.8))}return o},[+si,+t0,+n,+dt,cp]);
const fs=require('fs');urls.forEach((u,i)=>fs.writeFileSync(`${out}_${i}.jpg`,Buffer.from(u.split(',')[1],'base64')));await b.close()})();
