// Geometrie-Prüfer: node tests/geo.mjs <film> [step]  – ruft window.qa(i) für jedes step-te Frame auf
// Prüft: Kamera im Raum (Innen-Sets), Füße am Boden, Kopf nicht verdeckt, Schatten an, Mittelstrahl trifft Welt.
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
for(let i=+fromS;i<Math.min(N,+toS);i+=step){const r=await pg.evaluate(i=>window.qa(i),i);n++;
  const add=(k)=>{(issues[k]??=[]).push(i)};
  if(!r.inside)add(`${r.shot} Kamera in Wand/außerhalb`);
  if(r.center==null)add(`${r.shot} leere Welt (Mittelstrahl trifft nichts)`);
  if(!r.shadow)add(`${r.shot} Schatten aus`);
  for(const a of r.actors){if(!a.vis)continue;if(Math.abs(a.y-a.floor)>.02)add(`${r.shot} ${a.id} Füße nicht am Boden (y=${a.y}, Boden ${a.floor})`);
    if(a.occluder)add(`${r.shot} ${a.id} Kopf verdeckt von ${a.occluder.split('@')[0]}`)}}
console.log(`geprüft: ${n} Frames`);const keys=Object.keys(issues);
for(const k of keys){const f=issues[k];console.log(`  ${k}: ${f.length}× (Frames ${f[0]}–${f[f.length-1]})`)}
console.log(keys.length?'BEFUNDE: '+keys.length:'OK: keine Befunde');await br.close();srv.close();
