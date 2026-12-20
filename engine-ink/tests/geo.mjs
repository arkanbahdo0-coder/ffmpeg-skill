// Geometrie-Prüfer: node tests/geo.mjs <film> [step]  – ruft window.qa(i) für jedes step-te Frame auf
// Prüft: Kamera im Raum (Innen-Sets), Füße am Boden, Kopf nicht verdeckt, Schatten an, Mittelstrahl trifft Welt,
// Fußrutschen (stehende Figur wandert > 2 px gegenüber dem Boden), Kamera-Ruck (einzelne Spitzen in Beschleunigung/Drehung).
// Idee aus nocodehack/animation-engine (Apache-2.0), eigene Umsetzung.
import {createRequire} from 'node:module';const {chromium}=createRequire(import.meta.url)('/opt/node22/lib/node_modules/playwright');
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';
const [,,film='great-seal',stepS='1',fromS='0',toS='1e9']=process.argv;const step=+stepS;const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..');
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2','.json':'application/json'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})});
await new Promise(res=>srv.listen(0,'127.0.0.1',res));
const br=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const pg=await br.newPage({viewport:{width:1080,height:1920}});pg.on('pageerror',e=>console.log('[pageerror]',e.message));
await pg.goto(`http://127.0.0.1:${srv.address().port}/index.html?film=${film}`);await pg.waitForFunction('window.READY===true',null,{timeout:300000});
const N=await pg.evaluate(()=>window.FRAMES);const issues={};let n=0;
const FILMJ=JSON.parse(fs.readFileSync(path.join(root,'films',film,'film.json'),'utf8'));let prev=null;const camHist={};const STAT={slip:0,slipN:0,acc:0,rot:0};
for(let i=+fromS;i<Math.min(N,+toS);i+=step){const r=await pg.evaluate(i=>window.qa(i),i);n++;
  const add=(k)=>{(issues[k]??=[]).push(i)};
  const sh=FILMJ.shots.find(q=>q.id===r.shot),lt=i/30-sh.t0;
  if(step===1){(camHist[r.shot]??=[]).push({i,p:r.camRaw,q:r.camQ});
    if(prev&&prev.shot===r.shot)for(const a of r.actors){const b=prev.actors.find(x=>x.id===a.id),A=(sh.actors||[]).find(x=>x.id===a.id);if(!b||!a.vis||!A)continue;
      const walking=A.walk&&!A.walk.ride&&lt>A.walk.t[0]-.04&&lt<A.walk.t[1]+.04;if(walking)continue;
      const dw=Math.hypot(a.w[0]-b.w[0],a.w[1]-b.w[1]);if(dw<1e-4)continue;
      // Rutschen in Pixeln: Figur bewegt sich in der Welt, obwohl sie steht
      const slip=Math.hypot(a.px[0]-b.px[0],a.px[1]-b.px[1]);STAT.slip=Math.max(STAT.slip,slip);STAT.slipN++;if(slip>2&&!A.lie&&!A.sit)add(`${r.shot} ${a.id} Fußrutschen > 2 px (stehend, Welt-Versatz ${(dw*100).toFixed(1)} cm)`)}
    prev=r}
  if(!r.inside)add(`${r.shot} Kamera in Wand/außerhalb`);
  if(r.center==null)add(`${r.shot} leere Welt (Mittelstrahl trifft nichts)`);
  if(!r.shadow)add(`${r.shot} Schatten aus`);
  for(const a of r.actors){if(!a.vis)continue;if(Math.abs(a.y-a.floor)>.02)add(`${r.shot} ${a.id} Füße nicht am Boden (y=${a.y}, Boden ${a.floor})`);
    if(a.occluder)add(`${r.shot} ${a.id} Kopf verdeckt von ${a.occluder.split('@')[0]}`)}}
// Kamera-Ruck: Beschleunigung und Drehung je Frame; Spitze = > 4× Median der Einstellung und deutlich über Null
const med=v=>{const s=[...v].sort((a,b)=>a-b);return s[s.length>>1]||0};
for(const [id,h] of Object.entries(camHist)){if(h.length<5)continue;
  const v=h.slice(1).map((c,k)=>c.p.map((x,j)=>x-h[k].p[j]));const acc=v.slice(1).map((c,k)=>Math.hypot(...c.map((x,j)=>x-v[k][j])));
  const rot=h.slice(1).map((c,k)=>2*Math.acos(Math.min(1,Math.abs(c.q.reduce((s,x,j)=>s+x*h[k].q[j],0))))*180/Math.PI);
  const ma=med(acc),mr=med(rot);STAT.acc=Math.max(STAT.acc,...acc.map(x=>x/Math.max(ma,1e-9)).filter(x=>isFinite(x)&&acc.length));STAT.rot=Math.max(STAT.rot,...rot);acc.forEach((a,k)=>{if(a>Math.max(4*ma,.002))(issues[`${id} Kamera-Ruck (Beschleunigung > 4× Median ${(ma*1000).toFixed(2)} mm/Frame²)`]??=[]).push(h[k+2].i)});
  rot.forEach((a,k)=>{if(a>Math.max(4*mr,.5))(issues[`${id} Kamera-Drehsprung (> 4× Median ${mr.toFixed(2)}°/Frame)`]??=[]).push(h[k+1].i)})}
if(step!==1)console.log('Hinweis: Fußrutschen und Kamera-Ruck nur mit step=1');
console.log(`Messwerte: stehende Figuren mit Weltbewegung ${STAT.slipN} Frames, max. Rutschen ${STAT.slip.toFixed(1)} px; Kamera max. Beschleunigung ${STAT.acc.toFixed(1)}× Median, max. Drehung ${STAT.rot.toFixed(2)}°/Frame`);
console.log(`geprüft: ${n} Frames`);const keys=Object.keys(issues);
for(const k of keys){const f=issues[k];console.log(`  ${k}: ${f.length}× (Frames ${f[0]}–${f[f.length-1]})`)}
console.log(keys.length?'BEFUNDE: '+keys.length:'OK: keine Befunde');await br.close();srv.close();
