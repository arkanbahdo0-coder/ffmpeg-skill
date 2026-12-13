// Set: Luftfracht-Schuppen in Perth, 1964 (eigene Gestaltung). Wellblech in Hellblau-Grau, Holzregale mit Paketen,
// großes Schild AIR FREIGHT · PERTH, Waage, Pult mit Lampe, Rolltor hinten. Die Kiste steht in der Mitte.
// Zustände: hole (0..1 Loch in der linken Holzwand wird ausgesägt, dahinter Nacht), night (true = Nachtlicht im Tor), an die Kiste.
import * as THREE from 'three';
import {box,cyl,sph,at,outline,paint,tex,rng,dabs,grime,glow,noAO,room,planksTex} from '../common.js';
import {makeCrate,CR} from './crate.js';
export const R={x0:-3.0,x1:3.0,z0:-2.6,z1:3.0,h:3.6};
export const CRATE={x:.2,z:-.2};
export const HOLE={x:R.x0+.02,y:.7,z:.6};

function tinTex(seed,col){return tex(1024,620,(x,w,h)=>{x.fillStyle=col;x.fillRect(0,0,w,h);const r=rng(seed);dabs(x,0,0,w,h,col,700,r,[.04,.09]);
  for(let i=0;i<w;i+=26){const g=x.createLinearGradient(i,0,i+26,0);g.addColorStop(0,'rgba(255,255,255,.22)');g.addColorStop(.5,'rgba(0,0,0,.12)');g.addColorStop(1,'rgba(255,255,255,.22)');x.fillStyle=g;x.fillRect(i,0,26,h)}
  x.fillStyle='rgba(120,70,40,.35)';for(let i=0;i<30;i++){x.fillRect(r()*w,h*.7+r()*h*.3,4+r()*10,20+r()*60)}
  x.fillStyle='#4a5560';for(let i=0;i<w;i+=128)for(let j=40;j<h;j+=200){x.beginPath();x.arc(i+13,j,5,0,7);x.fill()}grime(x,w,h,500,r,'#4a4a50')})}
function holeTex(k){return tex(512,512,(x,w,h)=>{x.fillStyle='#c9965a';x.fillRect(0,0,w,h);const r=rng(5201);dabs(x,0,0,w,h,'#c9965a',300,r,[.05,.1]);
  x.strokeStyle='#8a5a33';x.lineWidth=5;for(let i=1;i<6;i++){x.beginPath();x.moveTo(0,i*h/6);x.lineTo(w,i*h/6);x.stroke()}
  for(let i=0;i<20;i++){x.strokeStyle='rgba(110,70,40,.4)';x.lineWidth=2;x.beginPath();const y=r()*h;x.moveTo(0,y);x.bezierCurveTo(w*.3,y+10,w*.6,y-10,w,y+5);x.stroke()}
  if(k>0){// Loch: unregelmäßiges Viereck, Sägelinie läuft um, bei k=1 ganz offen
    const pts=[[.22,.25],[.78,.22],[.8,.8],[.2,.82]].map(([a,b])=>[a*w,b*h]);const L=k*4;x.lineWidth=10;x.strokeStyle='#231a17';x.lineCap='round';x.beginPath();x.moveTo(...pts[0]);
    for(let s=0;s<4;s++){const a=pts[s],b=pts[(s+1)%4];const f=Math.max(0,Math.min(1,L-s));if(f<=0)break;
      const n=12;for(let i=1;i<=n*f;i++){const u=i/n;x.lineTo(a[0]+(b[0]-a[0])*u+(r()-.5)*6,a[1]+(b[1]-a[1])*u+(r()-.5)*6)}}x.stroke();
    if(k>=1){x.fillStyle='#141a3a';x.beginPath();x.moveTo(...pts[0]);for(const p of pts)x.lineTo(...p);x.closePath();x.fill();
      x.fillStyle='#fff';for(let i=0;i<14;i++){x.globalAlpha=.4+r()*.6;x.beginPath();x.arc(pts[0][0]+20+r()*(w*.5),pts[0][1]+20+r()*(h*.5),2+r()*3,0,7);x.fill()}x.globalAlpha=1;
      x.fillStyle='#ffd23f';x.beginPath();x.arc(w*.62,h*.38,26,0,7);x.fill();x.fillStyle='#141a3a';x.beginPath();x.arc(w*.6+12,h*.38-8,24,0,7);x.fill()}}})}

export function buildShed(scene,origin){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(5200);
  const tinM=new THREE.MeshStandardMaterial({map:tinTex(5202,'#9fb4c2'),roughness:.6,metalness:.15});
  const tinB=new THREE.MeshStandardMaterial({map:tinTex(5203,'#a9bccb'),roughness:.6,metalness:.15});
  const fl=new THREE.MeshStandardMaterial({map:tex(1024,1024,(x,w,h)=>{x.fillStyle='#8f8a80';x.fillRect(0,0,w,h);const rr=rng(5204);dabs(x,0,0,w,h,'#8f8a80',900,rr,[.04,.1]);
    x.strokeStyle='rgba(60,55,50,.5)';x.lineWidth=4;for(let i=1;i<4;i++){x.beginPath();x.moveTo(i*w/4,0);x.lineTo(i*w/4,h);x.stroke();x.beginPath();x.moveTo(0,i*h/4);x.lineTo(w,i*h/4);x.stroke()}
    x.fillStyle='rgba(60,50,40,.35)';for(let i=0;i<6;i++){x.beginPath();x.ellipse(rr()*w,rr()*h,40+rr()*60,20+rr()*30,rr()*3,0,7);x.fill()}
    x.fillStyle='#f2c230';x.fillRect(0,h*.12,w,18);grime(x,w,h,700,rr,'#4a4038')}),roughness:.9});
  room(G,R,{wallMat:k=>k==='B'?tinB:tinM,floorMat:fl,ceilMat:paint('#6f7a84',{seed:5205})});
  // Dachbinder
  const beamM=paint('#5a6470',{seed:5206,metal:.3});for(let k=0;k<4;k++){const b=box(R.x1-R.x0,.16,.12,beamM,{bevel:.01});at(b,0,R.h-.2,R.z0+.6+k*1.5);G.add(b)}
  // Rolltor hinten (halb offen, Nacht dahinter), Schild
  const doorOpen=new THREE.Mesh(new THREE.PlaneGeometry(2.6,1.1),new THREE.MeshBasicMaterial({map:tex(512,220,(x,w,h)=>{x.fillStyle='#16204a';x.fillRect(0,0,w,h);x.fillStyle='#ffd88a';for(let i=0;i<20;i++){x.beginPath();x.arc(Math.random()*w,h*.55+Math.random()*h*.3,2+Math.random()*3,0,7);x.fill()}
    x.fillStyle='#0a0e22';x.fillRect(0,h*.82,w,h*.18)}),fog:false}));doorOpen.position.set(.8,.55,R.z0+.01);G.add(noAO(doorOpen));
  const roll=box(2.7,2.1,.08,paint('#c9cfd6',{seed:5207,metal:.2}),{bevel:.01});at(roll,.8,2.15,R.z0+.06);G.add(roll);
  for(let i=0;i<14;i++){const ln=box(2.7,.02,.1,paint('#8a96a2',{seed:5208}),{bevel:.005});at(ln,.8,1.15+i*.15,R.z0+.1);G.add(ln)}
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(2.6,.62),new THREE.MeshStandardMaterial({map:tex(1024,250,(x,w,h)=>{x.fillStyle='#c9342b';x.fillRect(0,0,w,h);x.strokeStyle='#f4efe6';x.lineWidth=10;x.strokeRect(12,12,w-24,h-24);
    x.fillStyle='#f4efe6';x.font='900 96px Poppins';x.textAlign='center';x.textBaseline='middle';x.fillText('AIR FREIGHT · PERTH',w/2,h/2+4)}),roughness:.7,emissive:new THREE.Color('#ffffff'),emissiveIntensity:.08}));
  sign.material.emissiveMap=sign.material.map;sign.position.set(-.9,2.9,R.z0+.03);G.add(sign);
  // linke Wand: Holzverschlag mit Loch-Paneel
  const HT=[0,.25,.5,.75,1].map(holeTex);const panel=new THREE.Mesh(new THREE.PlaneGeometry(1.3,1.3),new THREE.MeshStandardMaterial({map:HT[0],roughness:.9}));panel.rotation.y=Math.PI/2;panel.position.set(HOLE.x,HOLE.y,HOLE.z);G.add(noAO(panel));
  const ply=new THREE.Mesh(new THREE.PlaneGeometry(R.z1-R.z0-1.2,1.5),new THREE.MeshStandardMaterial({map:planksTex(4.4,1.5,5209,{base:'#b98552'}),roughness:.9}));ply.rotation.y=Math.PI/2;ply.position.set(R.x0+.01,.75,(R.z0+R.z1)/2-.6);G.add(ply);
  // Regale rechts mit Paketen
  const shelfM=paint('#8a5a33',{seed:5210});const pk=['#d8b47a','#c9a06a','#e0c48a','#b98a52','#f1ead8'];
  for(let lv=0;lv<3;lv++){const sh=box(.6,.05,3.6,shelfM,{bevel:.01});at(sh,R.x1-.35,.35+lv*.8,-.2);G.add(sh);
    for(let k=0;k<6;k++){if(r()<.2)continue;const w=.3+r()*.2,h=.2+r()*.3;const p=box(.45,h,w,paint(pk[(lv*6+k)%5],{seed:5220+lv*6+k}),{bevel:.02});at(p,R.x1-.38,.375+lv*.8+h/2,-1.8+k*.62+(r()-.5)*.1,(r()-.5)*.2);G.add(outline(p,1.03,.85,{boil:false}));
      const lab=box(.01,.08,.14,paint('#ffffff',{seed:5250}),{bevel:.002});at(lab,R.x1-.6,.375+lv*.8+h/2,-1.8+k*.62);G.add(lab)}}
  for(const z of [-2.0,1.6]){const post=box(.06,2.4,.06,shelfM,{bevel:.01});at(post,R.x1-.35,1.2,z);G.add(post)}
  // Waage + Pult mit Lampe und Telefon
  const scale=new THREE.Group();const sp=box(.9,.1,.7,paint('#3a5a7a',{seed:5260}),{bevel:.02});sp.position.y=.05;scale.add(sp);const col=cyl(.05,.05,1.0,paint('#3a3f47',{seed:5261}),10);col.position.set(-.4,.55,0);scale.add(col);
  const dial=new THREE.Mesh(new THREE.CircleGeometry(.2,24),new THREE.MeshStandardMaterial({map:tex(256,256,(x,w,h)=>{x.fillStyle='#f4efe6';x.fillRect(0,0,w,h);x.strokeStyle='#231a17';x.lineWidth=6;x.beginPath();x.arc(w/2,h/2,110,0,7);x.stroke();
    for(let i=0;i<12;i++){const a=i/12*6.28;x.beginPath();x.moveTo(w/2+Math.cos(a)*90,h/2+Math.sin(a)*90);x.lineTo(w/2+Math.cos(a)*108,h/2+Math.sin(a)*108);x.stroke()}x.strokeStyle='#c9342b';x.beginPath();x.moveTo(w/2,h/2);x.lineTo(w/2+70,h/2-50);x.stroke()}),roughness:.6}));
  dial.position.set(-.4,1.15,.06);scale.add(dial);at(scale,-1.6,0,-1.6,.3);G.add(scale);
  const desk=new THREE.Group();const dt=box(1.3,.06,.6,paint('#6b4a2e',{seed:5262}),{bevel:.02});dt.position.y=.9;desk.add(outline(dt,1.02,.85,{boil:false}));
  for(const [dx,dz] of [[-.6,-.25],[.6,-.25],[-.6,.25],[.6,.25]]){const l=box(.05,.9,.05,paint('#4a3020',{seed:5263}),{bevel:.01});l.position.set(dx,.45,dz);desk.add(l)}
  const lampB=cyl(.07,.09,.04,paint('#2f6a58',{seed:5264}),12);lampB.position.set(-.45,.95,0);desk.add(lampB);const arm=cyl(.015,.015,.45,paint('#2f6a58',{seed:5264}),6);arm.position.set(-.45,1.17,0);arm.rotation.z=.3;desk.add(arm);
  const shade=new THREE.Mesh(new THREE.ConeGeometry(.13,.16,14,1,true),paint('#2f6a58',{seed:5264}));shade.position.set(-.38,1.38,0);desk.add(shade);const lb=sph(.04,glow('#ffe0a0',5));lb.position.set(-.38,1.33,0);desk.add(noAO(lb));
  const phone=box(.18,.08,.14,paint('#231a17',{seed:5265}),{bevel:.03});phone.position.set(.35,.97,0);desk.add(phone);
  const papers=box(.3,.02,.22,paint('#f1ead8',{seed:5266}),{bevel:.002});papers.position.set(0,.94,.05);papers.rotation.y=.2;desk.add(papers);
  at(desk,1.3,0,-1.9);G.add(desk);
  // Leuchtstoffröhren
  const tubes=[];for(const z of [-1.2,1.2]){const tb=box(1.4,.05,.1,glow('#e8f4ff',4),{bevel:.02});at(tb,0,R.h-.35,z);G.add(noAO(tb));tubes.push([0,R.h-.5,z])}
  // Fass, Sackkarre, Gabelstapler-Palette, Kistenstapel links hinten
  const drum=cyl(.28,.28,.85,paint('#2f6fd8',{seed:5270}),16);at(drum,-2.5,.425,-2.1);G.add(outline(drum,1.04,.85,{boil:false}));
  for(let i=0;i<4;i++){const c=box(.6,.5,.6,paint(pk[i%5],{seed:5280+i}),{bevel:.02});at(c,-2.4+(i%2)*.65,.25+Math.floor(i/2)*.51,-.6,(r()-.5)*.2);G.add(outline(c,1.03,.85,{boil:false}))}
  const crate=makeCrate({seed:5290});at(crate.g,CRATE.x,0,CRATE.z,0);G.add(crate.g);
  const L=(I1)=>tubes.map(p=>({pos:p,color:'#e8f0ff',intensity:I1,distance:6}));
  return {G,R,origin,
    lighting:{'office-lamp':{toLight:[.3,1,.5],center:[0,1,0],extent:4.5,keyI:1.4,ambI:1.0,practicals:[...L(2.8),{pos:[1.3-.38,1.33,-1.9],color:'#ffd08a',intensity:1.6,distance:3}]},
              'day-interior-window':{toLight:[.3,1,.5],center:[0,1,0],extent:4.5,practicals:L(1.6)}},
    apply(o,t){panel.material.map=HT[Math.round(Math.min(1,o.hole??0)*4)];crate.g.visible=o.crate!==false;crate.set(o)}};
}
