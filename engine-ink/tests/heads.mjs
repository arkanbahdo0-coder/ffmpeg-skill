// node tests/heads.mjs <film>  – ohne Rendern: Kopf hinter Daves Kopf („Bommel“), Köpfe/Drache im Untertitel-Band oder am Bildrand abgeschnitten. Exit 1 bei Befund.
import {createRequire} from 'node:module';const {chromium}=createRequire(import.meta.url)('/opt/node22/lib/node_modules/playwright');
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';
const [,,film,xq='']=process.argv;const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..');
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2','.woff':'font/woff','.json':'application/json'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})});
await new Promise(res=>srv.listen(0,'127.0.0.1',res));
const br=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const pg=await br.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
pg.on('console',m=>{if(['error','warning'].includes(m.type()))console.log('[page]',m.text())});pg.on('pageerror',e=>console.log('[pageerror]',e.message));
const t0=Date.now();await pg.goto(`http://127.0.0.1:${srv.address().port}/index.html?film=${film}${xq?'&'+xq:''}`);await pg.waitForFunction('window.READY===true',null,{timeout:+(process.env.TO||600000)});console.log('init',Date.now()-t0,'ms');
const all=await pg.evaluate(()=>Array.from({length:Math.ceil(window.FRAMES/5)},(_,i)=>window.heads(i*5)));
const bad={};const hit=(s,m)=>{(bad[s]??={})[m]=(bad[s][m]||0)+1};
for(const f of all){const up=f.heads.filter(h=>!h.lie),in_=h=>h.x>-h.r&&h.x<1080+h.r&&h.y>-h.r&&h.y<1920+h.r;const D=up.find(h=>h.id==='dave');
  for(const h of up){if(!in_(h))continue;if(D&&h!==D&&h.d>D.d&&Math.abs(h.x-D.x)<(h.r+D.r)*.95&&Math.abs(h.y-D.y)<(h.r+D.r)*1.25)hit(f.shot,h.id+' hinter Daves Kopf');
    if(f.cap&&h.y-h.r*1.35<f.cap+45&&h.y+h.r>f.cap-45&&Math.abs(h.x-540)<h.r+330)hit(f.shot,h.id+' im Untertitel')}
  if(D&&(D.x-D.r*.95<0||D.x+D.r*.95>1080))hit(f.shot,'Dave angeschnitten');
  const p=f.pet;if(p){if(f.cap&&p.y-p.r*1.6<f.cap+45&&p.y+p.r>f.cap-45)hit(f.shot,'Drache im Untertitel');if(p.x-p.r<0||p.x+p.r>1080)hit(f.shot,'Drachenkopf angeschnitten')}}
for(const s in bad)console.log(s,bad[s]);await br.close();srv.close();if(!Object.keys(bad).length)console.log('ok');process.exit(Object.keys(bad).length?1:0);
