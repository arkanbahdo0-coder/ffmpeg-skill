// node tests/dragon_sheet.mjs <out.jpg> [plate.jpg]  – Entwurfsbogen: je Entwurf neben Dave + schwarze Silhouette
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
['a','b','c'].forEach((k,i)=>{const X=i*720;x.save();x.beginPath();x.rect(X,0,716,1100);x.clip();if(bg)x.drawImage(bg,0,bg.height*.13,bg.width,bg.width*1100/716,X,0,716,1100);else{x.fillStyle='#e9dcc3';x.fillRect(X,0,716,1100)}
  const s=.74,gy=1020;const sh=(cx,w)=>{const g=x.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(40,25,30,.55)');g.addColorStop(1,'rgba(40,25,30,0)');x.save();x.translate(cx,gy);x.scale(w,w*.16);x.fillStyle=g;x.beginPath();x.arc(0,0,1,0,7);x.fill();x.restore()};sh(X+170,190);sh(X+470,270);
  x.drawImage(dave,X+170-CW/2*s,gy-foot*s,CW*s,CH*s);x.save();x.translate(X+530,gy+14);x.scale(s*.7,s*.7);drawDragon(x,k);x.restore();
  x.font='800 54px Poppins';x.lineWidth=12;x.strokeStyle='#000';x.fillStyle='#fff';x.lineJoin='round';x.strokeText(k.toUpperCase(),X+24,70);x.fillText(k.toUpperCase(),X+24,70);x.restore();
  x.fillStyle='#fff';x.fillRect(X,1104,716,456);const t=document.createElement('canvas');t.width=t.height=1300;const q=t.getContext('2d');q.translate(700,1120);drawDragon(q,k);q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-in';q.fillStyle='#000';q.fillRect(0,0,1300,1300);x.drawImage(t,X+420-700*.5,1535-1120*.5,650,650)});
window.DONE=1</script>`;
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);if(u==='/sheet.html'){r.writeHead(200,{'content-type':'text/html'});return r.end(page)}
  fs.readFile(u==='/PLATE'?plate:path.join(root,u),(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(u)]||'image/jpeg'});r.end(d)})});await new Promise(a=>srv.listen(0,'127.0.0.1',a));
const br=await chromium.launch();const pg=await br.newPage({viewport:{width:2160,height:1560}});pg.on('pageerror',e=>console.log('ERR',e.message));pg.on('console',m=>{if(m.type()==='error')console.log(m.text())});
await pg.goto(`http://127.0.0.1:${srv.address().port}/sheet.html`);await pg.waitForFunction('window.DONE===1',null,{timeout:60000});await pg.locator('#c').screenshot({path:out,type:'jpeg',quality:90});await br.close();srv.close();console.log('ok',out);
