// node tests/stills.mjs <film> <out.jpg> <frame,frame,...> [cols] [extraQuery]  – Kontaktbogen aus Einzelframes
import {createRequire} from 'node:module';const {chromium}=createRequire(import.meta.url)('/opt/node22/lib/node_modules/playwright');
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';
const [,,film,out,frames,cols='4',xq='']=process.argv;const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..');
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2','.woff':'font/woff','.json':'application/json'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})});
await new Promise(res=>srv.listen(0,'127.0.0.1',res));
const br=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const pg=await br.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
pg.on('console',m=>{if(['error','warning'].includes(m.type()))console.log('[page]',m.text())});pg.on('pageerror',e=>console.log('[pageerror]',e.message));
const t0=Date.now();await pg.goto(`http://127.0.0.1:${srv.address().port}/index.html?film=${film}${xq?'&'+xq:''}`);await pg.waitForFunction('window.READY===true',null,{timeout:+(process.env.TO||600000)});console.log('init',Date.now()-t0,'ms');
const fr=frames.split(',').map(Number);const urls=[];for(const f of fr){const s=Date.now();urls.push(await pg.evaluate(i=>window.renderFrame(i),f));console.log('frame',f,Date.now()-s,'ms',JSON.stringify(await pg.evaluate(i=>window.shotInfo(i),f)))}
const C=+cols,TW=360,TH=640;const html=`<canvas id=c width=${C*TW} height=${Math.ceil(fr.length/C)*TH}></canvas>`;
const p2=await br.newPage();await p2.setContent(html);
const sheet=await p2.evaluate(async({urls,C,TW,TH,fr})=>{const c=document.getElementById('c'),x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,c.width,c.height);
  for(let i=0;i<urls.length;i++){const im=new Image();im.src=urls[i];await im.decode();x.drawImage(im,(i%C)*TW,Math.floor(i/C)*TH,TW,TH);x.fillStyle='#ff0';x.font='bold 22px sans-serif';x.fillText(String(fr[i]),(i%C)*TW+6,Math.floor(i/C)*TH+24)}
  return c.toDataURL('image/jpeg',.88)},{urls,C,TW,TH,fr});
fs.writeFileSync(out,Buffer.from(sheet.split(',')[1],'base64'));
if(process.env.FULL)urls.forEach((u,k)=>fs.writeFileSync(out.replace(/\.jpg$/,`_${fr[k]}.jpg`),Buffer.from(u.split(',')[1],'base64')));
await br.close();srv.close();console.log('ok',out);
