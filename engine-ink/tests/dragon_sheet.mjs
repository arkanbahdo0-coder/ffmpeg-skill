// node tests/dragon_sheet.mjs <out.jpg> [plate.jpg]  – Kontrollbogen des Drachen: Ansichten und Gesichter
import {createRequire} from 'node:module';const {chromium}=createRequire(import.meta.url)('/opt/node22/lib/node_modules/playwright');
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';
const [,,out,plate]=process.argv;const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..');
const T={'.html':'text/html','.js':'text/javascript','.jpg':'image/jpeg','.woff2':'font/woff2','.css':'text/css'};
const im=fs.readFileSync(path.join(root,'index.html'),'utf8').match(/<script type="importmap">.*?<\/script>/s)[0];
const page=`<!DOCTYPE html><meta charset=utf-8><link rel=stylesheet href="node_modules/@fontsource/poppins/latin-800.css"><style>body{margin:0}</style><canvas id=c width=2160 height=1560></canvas>${im}<script type=module>
import {drawChar,setInk,CW,CH} from './src/character.js';import {drawDragon} from './src/dragon.js';setInk('#1c1614');await document.fonts.load('800 40px Poppins');
const x=document.getElementById('c').getContext('2d');const cv=()=>{const c=document.createElement('canvas');c.width=CW;c.height=CH;return c};
const dave=cv();const {POSES}=await import('./src/character.js');drawChar(dave.getContext('2d'),{cast:{body:'human',color:'#1f5ad6',hat:{type:'beanie',color:'#f01616'},hair:{style:'messy',color:'#7a4420'}},pose:POSES.stand,face:{eyes:'dot',mouth:'grin',brows:'raised'},light:-.6,t:0});
const dd=dave.getContext('2d').getImageData(0,0,CW,CH).data;let foot=0;for(let y=CH-1;y>0&&!foot;y--)for(let i=0;i<CW;i+=2)if(dd[(y*CW+i)*4+3]>200){foot=y;break}
const bg=${plate?'await (async()=>{const i=new Image();i.src="PLATE";await i.decode();return i})()':'null'};
const V=[{view:'front',face:'innocent'},{view:'q',pose:'sit',face:'happy'},{view:'q',pose:'stand',face:'shock',walk:60},{view:'side',face:'innocent',walk:20},{view:'side',face:'happy',walk:150},{view:'front',face:'cursed',curse:1},{view:'q',pose:'sit',face:'cursed',curse:1},{view:'side',face:'cursed',curse:1}];
x.fillStyle='#e9dcc3';x.fillRect(0,0,2160,1560);V.forEach((v,i)=>{x.save();x.translate(310+(i%4)*530,700+Math.floor(i/4)*760);x.scale(.52,.52);drawDragon(x,{t:.4,...v});x.restore();x.fillStyle='#000';x.font='800 28px Poppins';x.fillText([v.view,v.pose||'',v.face].join(' '),120+(i%4)*530,750+Math.floor(i/4)*760)});
window.DONE=1</script>`;
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);if(u==='/sheet.html'){r.writeHead(200,{'content-type':'text/html'});return r.end(page)}
  fs.readFile(u==='/PLATE'?plate:path.join(root,u),(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(u)]||'image/jpeg'});r.end(d)})});await new Promise(a=>srv.listen(0,'127.0.0.1',a));
const br=await chromium.launch();const pg=await br.newPage({viewport:{width:2160,height:1560}});pg.on('pageerror',e=>console.log('ERR',e.message));pg.on('console',m=>{if(m.type()==='error')console.log(m.text())});
await pg.goto(`http://127.0.0.1:${srv.address().port}/sheet.html`);await pg.waitForFunction('window.DONE===1',null,{timeout:60000});await pg.locator('#c').screenshot({path:out,type:'jpeg',quality:90});await br.close();srv.close();console.log('ok',out);
