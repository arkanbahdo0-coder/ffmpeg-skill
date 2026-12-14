// Set: Highway durch das australische Outback (eigene Gestaltung), Perth -> Adelaide. Rote Erde, Asphalt mit Mittelstreifen,
// Straßenschild ADELAIDE 2,700 km, Buschwerk, Tafelberge am Horizont, ein eigener Lastwagen (keine Marke).
// Zustände: truckX (Versatz entlang x, Straße läuft entlang x), truck (false = ausblenden), gold (true = Abendlicht-Himmel)
import * as THREE from 'three';
import {box,cyl,sph,at,outline,paint,tex,rng,dabs,grime,noAO} from '../common.js';
import {sky,ground,rock,bush,acacia} from './karoo.js';
import {saguaro} from './havasu.js';
import {stoneTex} from './lbridge.js';
export const ROAD={z:0,w:3.2};
export const SIGN={x:2.2,z:-2.4};

function asphalt(){return tex(4096,256,(x,w,h)=>{x.fillStyle='#4a4648';x.fillRect(0,0,w,h);const r=rng(5301);dabs(x,0,0,w,h,'#4a4648',2400,r,[.05,.12],[.002,.008]);
  x.fillStyle='#f2c230';for(let i=0;i<w;i+=160)x.fillRect(i,h/2-6,90,12);x.fillStyle='#e8e2d4';x.fillRect(0,10,w,7);x.fillRect(0,h-17,w,7);
  x.strokeStyle='rgba(20,18,18,.5)';x.lineWidth=2;for(let i=0;i<60;i++){x.beginPath();let px=r()*w,py=r()*h;x.moveTo(px,py);for(let k=0;k<5;k++){px+=(r()-.5)*40;py+=(r()-.5)*20;x.lineTo(px,py)}x.stroke()}})}

function truck(az){const g=new THREE.Group();const red=paint('#d6322b',{seed:5310,rough:.45}),cream=paint('#f4efe6',{seed:5311}),dark=paint('#231a17',{seed:5312}),chrome=paint('#c9ccd6',{seed:5313,metal:.6,rough:.25});
  const cab=box(1.5,1.4,1.7,red,{bevel:.12});cab.position.set(2.2,1.3,0);g.add(outline(cab,1.03,.85,{boil:false}));
  const hood=box(1.1,.8,1.6,red,{bevel:.12});hood.position.set(3.4,1.0,0);g.add(outline(hood,1.03,.85,{boil:false}));
  const grill=box(.05,.6,1.2,chrome,{bevel:.02});grill.position.set(3.96,1.0,0);g.add(grill);
  for(const s of [-1,1]){const hl=sph(.13,paint('#ffe8a0',{seed:5314}));hl.position.set(3.95,1.2,s*.6);g.add(hl)}
  const win=box(.05,.55,1.4,paint('#7fb2ff',{seed:5315,rough:.15}),{bevel:.02});win.position.set(2.96,1.65,0);g.add(win);
  for(const s of [-1,1]){const sw=box(1.0,.5,.05,paint('#7fb2ff',{seed:5316,rough:.15}),{bevel:.02});sw.position.set(2.2,1.65,s*.86);g.add(sw)}
  const bed=box(4.2,1.3,2.0,cream,{bevel:.06});bed.position.set(-.9,1.35,0);g.add(outline(bed,1.02,.85,{boil:false}));
  const st=new THREE.Mesh(new THREE.PlaneGeometry(3.6,.9),new THREE.MeshStandardMaterial({map:tex(1024,256,(x,w,h)=>{x.fillStyle='#f4efe6';x.fillRect(0,0,w,h);x.fillStyle='#2f6a58';x.font='900 120px Poppins';x.textAlign='center';x.textBaseline='middle';x.fillText(az?'LONDON BRIDGE':'WOOL & GRAIN',w/2,h/2+6)}),roughness:.7}));
  st.position.set(-.9,1.4,1.011);g.add(noAO(st));
  for(const [wx,wz] of [[3.2,-.85],[3.2,.85],[-.2,-.85],[-.2,.85],[-2.2,-.85],[-2.2,.85]]){const w=cyl(.42,.42,.32,dark,18);w.rotation.x=Math.PI/2;w.position.set(wx,.42,wz);g.add(w);const hub=cyl(.18,.18,.34,chrome,12);hub.rotation.x=Math.PI/2;hub.position.set(wx,.42,wz);g.add(hub)}
  const stack=cyl(.07,.07,1.2,chrome,10);stack.position.set(1.4,2.3,.75);g.add(stack);
  if(az){for(let k=0;k<6;k++){const s=box(.7,.36,.6,new THREE.MeshStandardMaterial({map:stoneTex(['1·02·11','2·07·19','3·12·07','3·12·08','4·06·22','5·03·17'][k],5470+k),roughness:.85}),{bevel:.02});s.position.set(-2.4+(k%3)*1.0,2.2+Math.floor(k/3)*.37,.0);g.add(outline(s,1.03,.9,{boil:false}))}}
  return g}

export function buildRoad(scene,origin,opts={}){const AZ=opts.look==='arizona';
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(5300);
  const SK=sky(G,{golden:true,seed:5302});
  ground(G,{w:160,d:160,base:AZ?'#d9a86e':'#c46a3a',seed:5303,P:16});
  const at_=asphalt();at_.wrapS=THREE.RepeatWrapping;at_.repeat.set(4,1);
  const road=new THREE.Mesh(new THREE.PlaneGeometry(140,ROAD.w),new THREE.MeshStandardMaterial({map:at_,roughness:.85}));road.rotation.x=-Math.PI/2;road.position.set(0,.012,ROAD.z);road.receiveShadow=true;G.add(road);
  // Bankette
  for(const s of [-1,1]){const sh=new THREE.Mesh(new THREE.PlaneGeometry(140,.8),new THREE.MeshStandardMaterial({color:'#d89a68',roughness:.95}));sh.rotation.x=-Math.PI/2;sh.position.set(0,.008,ROAD.z+s*(ROAD.w/2+.4));sh.receiveShadow=true;G.add(sh)}
  // Leitpfosten
  for(let i=-12;i<=12;i++){for(const s of [-1,1]){const p=box(.08,.7,.08,paint('#f4efe6',{seed:5320}),{bevel:.01});at(p,i*5+(s>0?2.5:0),.35,ROAD.z+s*(ROAD.w/2+.7));G.add(p);
    const rf=box(.09,.1,.09,paint(s>0?'#d6322b':'#f2c230',{seed:5321}),{bevel:.005});at(rf,p.position.x,.6,p.position.z);G.add(rf)}}
  // Schild
  const sg=new THREE.Group();for(const dx of [-.55,.55]){const post=cyl(.05,.05,2.2,paint('#8a96a2',{seed:5330,metal:.4}),8);post.position.set(dx,1.1,0);sg.add(post)}
  const plate=box(1.7,.95,.05,paint('#2f7a4a',{seed:5331}),{bevel:.03});plate.position.y=2.0;sg.add(outline(plate,1.03,.85,{boil:false}));
  const face=new THREE.Mesh(new THREE.PlaneGeometry(1.6,.85),new THREE.MeshStandardMaterial({map:tex(800,425,(x,w,h)=>{x.fillStyle='#2f7a4a';x.fillRect(0,0,w,h);x.strokeStyle='#f4efe6';x.lineWidth=10;x.strokeRect(14,14,w-28,h-28);
    x.fillStyle='#f4efe6';x.textAlign='center';x.textBaseline='middle';x.font='900 96px Poppins';x.fillText(AZ?'HAVASU':'ADELAIDE',w/2-20,h*.36);x.font='900 100px Poppins';x.fillText(AZ?'20 mi':'2,700 km',w/2,h*.72);
    x.beginPath();x.moveTo(w-90,h*.36-40);x.lineTo(w-40,h*.36);x.lineTo(w-90,h*.36+40);x.fill()}),roughness:.6,emissive:new THREE.Color('#ffffff'),emissiveIntensity:.35}));face.material.emissiveMap=face.material.map;face.position.set(0,2.0,.03);sg.add(noAO(face));
  at(sg,SIGN.x,0,SIGN.z,.25);G.add(sg);
  // Busch, Bäume, Tafelberge
  for(let i=0;i<60;i++){const x=(r()-.5)*90,z=(r()<.5?-1:1)*(3+r()*30);if(Math.abs(z-ROAD.z)<3)continue;bush(G,x,z,.8+r()*.9,5340+i)}
  if(AZ){for(let i=0;i<26;i++){const x=(r()-.5)*70,z=(r()<.5?-1:1)*(4+r()*25);saguaro(G,x,z,1.8+r()*2.2,5450+i)}}else for(let i=0;i<10;i++){const x=(r()-.5)*70,z=(r()<.5?-1:1)*(6+r()*25);acacia(G,x,z,.9+r()*.6,5400+i)}
  rock(G,-30,-55,{w:22,h:9,d:10,seed:5410,kind:'mesa'});rock(G,18,-60,{w:16,h:7,d:9,seed:5411,kind:'mesa'});rock(G,45,-48,{w:10,h:5,d:6,seed:5412,kind:'mesa'});
  rock(G,-50,50,{w:18,h:7,d:9,seed:5413,kind:'mesa'});
  // Termitenhügel
  for(let i=0;i<(AZ?0:8);i++){const t=new THREE.Mesh(new THREE.ConeGeometry(.35+r()*.2,1+r()*.8,9),paint('#b8573a',{seed:5420+i}));const x=(r()-.5)*40,z=(r()<.5?-1:1)*(3.5+r()*10);t.position.set(x,.5,z);t.castShadow=true;G.add(t)}
  const tr=truck(AZ);tr.position.set(-20,0,ROAD.z+.8);G.add(tr);
  return {G,origin,outdoor:true,fog:{'golden-hour':[0xe8a070,40,160],'exterior-sunny':[0xd8c8b0,45,170],day:[0xd8c8b0,45,170],gold:[0xe8a070,40,160]},
    lighting:{'golden-hour':{toLight:[.55,.42,.72],center:[0,1,0],extent:8},'exterior-sunny':{toLight:[.5,.9,-.4],center:[0,1,0],extent:8}},
    apply(o,t,preset){SK.set(preset!=='exterior-sunny');tr.visible=o.truck!==false;tr.position.x=(o.truckX??-20)}};
}
