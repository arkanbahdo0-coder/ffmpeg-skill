// node tests/page.mjs <relpath.html?query> <out.(png|jpg)>  – lädt eine Seite, wartet auf window.READY, speichert window.SHOT() (DataURL)
import {createRequire} from 'node:module';const {chromium}=createRequire(import.meta.url)('/opt/node22/lib/node_modules/playwright');
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';
const [,,page,out]=process.argv;const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..');
const types={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.woff2':'font/woff2','.woff':'font/woff','.json':'application/json','.flac':'audio/flac'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})});
await new Promise(res=>srv.listen(0,'127.0.0.1',res));
const br=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const pg=await br.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
pg.on('console',m=>{if(['error','warning'].includes(m.type()))console.log('[page]',m.text())});pg.on('pageerror',e=>console.log('[pageerror]',e.message));
await pg.goto(`http://127.0.0.1:${srv.address().port}/${page}`);await pg.waitForFunction('window.READY===true',null,{timeout:300000});
const url=await pg.evaluate(()=>window.SHOT());fs.writeFileSync(out,Buffer.from(url.split(',')[1],'base64'));await br.close();srv.close();console.log('ok',out);
