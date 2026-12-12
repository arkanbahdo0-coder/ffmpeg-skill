// node render.mjs <start> <end> <outdir> [query]  – rendert Frames als JPEG und misst die Zeit
import {createRequire} from 'node:module';const {chromium}=createRequire(import.meta.url)('/opt/node22/lib/node_modules/playwright');import http from 'node:http';import fs from 'node:fs';import path from 'node:path';
const [,,a='0',b='0',out='out/frames',qs='']=process.argv;const root=path.dirname(new URL(import.meta.url).pathname);
const types={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.woff2':'font/woff2','.woff':'font/woff','.json':'application/json'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})});
await new Promise(res=>srv.listen(0,'127.0.0.1',res));const port=srv.address().port;fs.mkdirSync(out,{recursive:true});
const br=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const pg=await br.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
pg.on('console',m=>{if(m.type()==='error'||m.type()==='warning')console.log('[page]',m.text())});pg.on('pageerror',e=>console.log('[pageerror]',e.message));
const t0=Date.now();await pg.goto(`http://127.0.0.1:${port}/index.html${qs?'?'+qs:''}`);await pg.waitForFunction('window.READY===true',null,{timeout:300000});
console.log('init_ms',Date.now()-t0);let tr=0,ts=0;
for(let i=+a;i<=+b;i++){const s=Date.now();const url=await pg.evaluate(i=>window.renderFrame(i),i);const ms=await pg.evaluate('window.LASTMS');const s2=Date.now();
  fs.writeFileSync(`${out}/f_${String(i).padStart(4,'0')}.jpg`,Buffer.from(url.split(',')[1],'base64'));tr+=s2-s;ts+=Date.now()-s2;
  if(i===+a)console.log('first_frame_ms',s2-s,'gpu_ms',Math.round(ms))}
const n=+b-+a+1;console.log(`frames ${n} render_avg_ms ${Math.round(tr/n)} shot_avg_ms ${Math.round(ts/n)}`);await br.close();srv.close();
