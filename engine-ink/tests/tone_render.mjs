// node tests/tone_render.mjs films/spiers/audio/score_tone.js out.wav [dauer]  – Tone.js-Partitur offline im Browser rendern
import {createRequire} from 'node:module';const {chromium}=createRequire(import.meta.url)('/opt/node22/lib/node_modules/playwright');
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';
const [,,mod,out,dur='63.5']=process.argv;const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..');
const T={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript'};
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];if(u==='/'){r.writeHead(200,{'content-type':'text/html'});r.end(`<script src="/node_modules/tone/build/Tone.js"></script>`);return}
  const f=path.join(root,decodeURIComponent(u));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});r.end(d)})});
await new Promise(res=>srv.listen(0,'127.0.0.1',res));const br=await chromium.launch();const pg=await br.newPage();pg.on('pageerror',e=>console.log('[pageerror]',e.message));
await pg.goto(`http://127.0.0.1:${srv.address().port}/`);
const b64=await pg.evaluate(async([m,d])=>{const {render}=await import('/'+m);const [L,R]=await render(+d);const n=L.length,sr=44100;
  const dv=new DataView(new ArrayBuffer(44+n*4));const w=(o,s)=>[...s].forEach((c,i)=>dv.setUint8(o+i,c.charCodeAt(0)));
  w(0,'RIFF');dv.setUint32(4,36+n*4,true);w(8,'WAVE');w(12,'fmt ');dv.setUint32(16,16,true);dv.setUint16(20,1,true);dv.setUint16(22,2,true);dv.setUint32(24,sr,true);dv.setUint32(28,sr*4,true);dv.setUint16(32,4,true);dv.setUint16(34,16,true);w(36,'data');dv.setUint32(40,n*4,true);
  let pk=1e-9;for(let i=0;i<n;i++)pk=Math.max(pk,Math.abs(L[i]),Math.abs(R[i]));const g=.5/pk;
  for(let i=0;i<n;i++){dv.setInt16(44+i*4,Math.max(-1,Math.min(1,L[i]*g))*32767,true);dv.setInt16(46+i*4,Math.max(-1,Math.min(1,R[i]*g))*32767,true)}
  let s='';const u=new Uint8Array(dv.buffer);for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)},[mod,dur]);
fs.writeFileSync(out,Buffer.from(b64,'base64'));await br.close();srv.close();console.log('ok',out);
