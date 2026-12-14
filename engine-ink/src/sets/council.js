// Set: Londoner Ratszimmer 1968 (eigene Gestaltung). Holzvertäfelung, grüne Wand, hohe Fenster mit Nebel und Dächern,
// langer Tisch mit grünem Filz, Stühle, Akten, Brückenmodell, Staffelei mit Plakat "LONDON BRIDGE FOR SALE", Kronleuchter, Uhr.
// Zustände: poster 0..1 (Tuch vom Plakat ziehen), sold (bool, Stempel SOLD), cost (bool: Kostenzettel $1,200,000 auf der Tafel)
import * as THREE from 'three';
import {box,cyl,sph,at,outline,paint,tex,rng,dabs,signTex,planeWith,glow,room,wallTex,planksTex,books,frame} from '../common.js';
import {makeBridge} from './lbridge.js';
export const RC={x0:-3.2,x1:3.2,z0:-2.4,z1:3.0,h:3.6};export const EASEL={x:1.5,z:-1.3};export const TABLE={x:-.6,z:-.4,y:.78};

export function buildCouncil(scene,origin){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(9700);const W=RC.x1-RC.x0,D=RC.z1-RC.z0;
  const wm={};const wallMat=k=>wm[k]||(wm[k]=new THREE.MeshStandardMaterial({map:wallTex(k==='B'||k==='F'?W+.3:D,RC.h,{B:971,L:972,R:973,F:974}[k],{top:'#9cbfa9',bottom:'#8a5a36',band:1.3,bricks:false,pattern:'stripes',P:200}),roughness:.85}));
  const floorMat=new THREE.MeshStandardMaterial({map:planksTex(W,D,975,{base:'#a8703f',pw:.12}),roughness:.55});
  const ceilMat=new THREE.MeshStandardMaterial({map:planksTex(W,D,976,{base:'#efe4cc',pw:.6}),roughness:.9});
  room(G,RC,{wallMat,floorMat,ceilMat,holes:{B:[{a0:-2.6,a1:-1.4,y0:1.0,y1:3.0},{a0:-.6,a1:.6,y0:1.0,y1:3.0}]}});
  // Vertäfelungs-Pilaster
  const wood=paint('#5a3622',{seed:977,rough:.5});for(const x of [-3.0,-2.0,-1.0,0,1.0,2.0,3.0]){if(x>-2.7&&x<-1.3||x>-.7&&x<.7)continue;const p=box(.16,RC.h,.08,wood,{bevel:.02});at(p,x,RC.h/2,RC.z0+.05);G.add(p)}
  // Fensteraussicht: Dächer und Kamine im Nebel
  const outT=tex(1024,700,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#b8c0c8');g.addColorStop(1,'#dfe0dc');c.fillStyle=g;c.fillRect(0,0,w,h);const rr=rng(978);
    for(let k=0;k<3;k++){c.fillStyle=['#8c9098','#a4a8ae','#babcc0'][2-k];for(let x=0;x<w;){const bw=60+rr()*120,bh=h*(.35+k*.12+rr()*.15);c.fillRect(x,h-bh,bw,bh);if(rr()<.6)c.fillRect(x+bw*.3,h-bh-30,18,30);x+=bw}}
    c.fillStyle='#7a7e86';c.beginPath();c.arc(w*.7,h*.42,70,Math.PI,0);c.fill();c.fillRect(w*.7-55,h*.42,110,h)});
  const out=new THREE.Mesh(new THREE.PlaneGeometry(9,5),new THREE.MeshBasicMaterial({map:outT}));out.position.set(-1,2.1,RC.z0-2.5);out.userData.noAO=true;G.add(out);
  const fr=paint('#efe6d2',{seed:979});for(const [a0,a1] of [[-2.6,-1.4],[-.6,.6]]){for(const y of [1.0,3.0,2.0]){const b=box(a1-a0,.06,.12,fr,{bevel:.01});at(b,(a0+a1)/2,y,RC.z0+.02);G.add(b)}
    for(const x of [a0,(a0+a1)/2,a1]){const b=box(.06,2.0,.12,fr,{bevel:.01});at(b,x,2.0,RC.z0+.02);G.add(b)}
    const cur=box(.3,2.6,.08,paint('#8b2d24',{seed:980}),{bevel:.04});at(cur,a0-.2,2.1,RC.z0+.12);G.add(cur);const cur2=cur.clone();cur2.position.x=a1+.2;G.add(cur2)}
  // Tisch mit Filz, Stühle, Akten, Tintenfass, Brückenmodell
  const tt=box(3.2,.08,1.1,wood,{bevel:.02});at(tt,TABLE.x,TABLE.y,TABLE.z);G.add(outline(tt,1.01,.9,{boil:false}));
  const felt=box(3.0,.01,.9,paint('#2f6a48',{seed:981}),{bevel:.003});at(felt,TABLE.x,TABLE.y+.045,TABLE.z);G.add(felt);
  for(const sx of [-1,1])for(const sz of [-1,1]){const l=box(.08,.74,.08,wood,{bevel:.01});at(l,TABLE.x+sx*1.45,.37,TABLE.z+sz*.45);G.add(l)}
  for(const x of [-1.6,-.6,.4])for(const sd of [-1,1]){const ch=new THREE.Group();const s=box(.48,.08,.45,paint('#7a2f2f',{seed:982}),{bevel:.03});s.position.y=.48;ch.add(s);const b=box(.48,.7,.08,paint('#7a2f2f',{seed:982}),{bevel:.03});b.position.set(0,.85,-.2);ch.add(b);
    for(const [dx,dz] of [[-.2,-.18],[.2,-.18],[-.2,.18],[.2,.18]]){const l=box(.04,.46,.04,wood,{bevel:.01});l.position.set(dx,.23,dz);ch.add(l)}at(ch,TABLE.x+x+.6,0,TABLE.z+sd*.85,sd>0?Math.PI:0);G.add(ch)}
  for(let i=0;i<5;i++){const st=new THREE.Group();for(let k=0;k<4;k++){const p=box(.28,.012,.36,paint('#f6efdc',{seed:983}),{bevel:.002});p.position.set((r()-.5)*.03,k*.014,(r()-.5)*.03);p.rotation.y=(r()-.5)*.15;st.add(p)}at(st,TABLE.x-1.2+i*.6,TABLE.y+.05,TABLE.z+(r()-.5)*.4);G.add(st)}
  const model=new THREE.Group();G.add(model);makeBridge(model,{core:'#8a7262',seed:984});model.scale.setScalar(.045);model.position.set(TABLE.x+.3,TABLE.y+.15,TABLE.z);
  const mbase=box(2.0,.06,.5,paint('#3f6a8a',{seed:985}),{bevel:.01});at(mbase,TABLE.x+.3,TABLE.y+.08,TABLE.z);G.add(mbase);
  // Staffelei mit Plakat
  const posterT=tex(800,1100,(c,w,h)=>{c.fillStyle='#f4ead2';c.fillRect(0,0,w,h);dabs(c,0,0,w,h,'#f4ead2',200,rng(986));c.strokeStyle='#231a17';c.lineWidth=16;c.strokeRect(18,18,w-36,h-36);
    c.fillStyle='#c9342b';c.font='900 120px Poppins';c.textAlign='center';c.fillText('FOR SALE',w/2,190);c.fillStyle='#231a17';c.font='900 96px Poppins';c.fillText('LONDON',w/2,330);c.fillText('BRIDGE',w/2,430);
    c.strokeStyle='#231a17';c.lineWidth=10;c.beginPath();c.moveTo(80,780);c.lineTo(w-80,780);c.stroke();for(let k=0;k<5;k++){const cx=150+k*125;c.beginPath();c.ellipse(cx,780,55,110,0,Math.PI,0);c.stroke()}
    c.fillStyle='#2f4f7a';c.font='800 54px Poppins';c.fillText('1831 · GRANITE',w/2,900);c.fillText('ENQUIRE WITHIN',w/2,980)});
  const ea=new THREE.Group();const lg=paint('#6b4a2e',{seed:987});for(const [x,rz] of [[-.4,.08],[.4,-.08]]){const l=box(.06,2.1,.06,lg,{bevel:.01});l.position.set(x,1.05,0);l.rotation.z=rz;ea.add(l)}
  const back=box(.06,1.9,.06,lg,{bevel:.01});back.position.set(0,.95,-.35);back.rotation.x=.2;ea.add(back);const ledge=box(1.0,.06,.12,lg,{bevel:.01});ledge.position.set(0,.95,.06);ea.add(ledge);
  const poster=planeWith(posterT,.9,1.24,{rough:.8});poster.position.set(0,1.6,.08);poster.rotation.x=-.06;ea.add(poster);
  const cloth=box(.98,1.32,.03,paint('#8b2d24',{seed:988}),{bevel:.01});cloth.position.set(0,1.6,.1);ea.add(cloth);
  const stamp=planeWith(signTex([['SOLD',140,.52,900,'#c9342b']],{bg:'#f4ead2',fg:'#c9342b',w:600,h:240,accent:null,seed:989,border:'#c9342b'}),.6,.24,{transparent:false});stamp.position.set(.05,1.38,.1);stamp.rotation.z=.2;ea.add(stamp);
  at(ea,EASEL.x,0,EASEL.z,-.35);G.add(ea);
  // Porträts, Uhr, Bücherschrank, Kronleuchter, Wappen-freies Schild
  frame(G,.6,.8,(c,w,h)=>{c.fillStyle='#2a2a32';c.fillRect(0,0,w,h);c.fillStyle='#ff8a50';c.beginPath();c.ellipse(w/2,h*.62,w*.3,h*.3,0,0,7);c.fill();c.fillStyle='#231a17';c.fillRect(w*.28,h*.2,w*.44,h*.16)},{x:RC.x0+.04,y:2.2,z:-1.0,ry:Math.PI/2});
  frame(G,.6,.8,(c,w,h)=>{c.fillStyle='#2a2a32';c.fillRect(0,0,w,h);c.fillStyle='#ffd24d';c.beginPath();c.ellipse(w/2,h*.62,w*.3,h*.3,0,0,7);c.fill();c.fillStyle='#fff';c.fillRect(w*.3,h*.3,w*.4,h*.05)},{x:RC.x0+.04,y:2.2,z:.4,ry:Math.PI/2});
  const cab=box(1.4,2.2,.45,wood,{bevel:.03});at(cab,RC.x1-.3,1.1,.6,-Math.PI/2);G.add(cab);for(const y of [.5,1.0,1.5,1.95])books(G,RC.x1-.5,RC.x1-.1,y,.6,r,{depth:.3});
  const clockT=tex(256,256,(x)=>{x.fillStyle='#f4efe6';x.beginPath();x.arc(128,128,124,0,7);x.fill();x.strokeStyle='#231a17';x.lineWidth=10;x.stroke();x.fillStyle='#231a17';x.font='700 30px Poppins';x.textAlign='center';x.textBaseline='middle';
    for(let i=1;i<=12;i++){const a=i/12*Math.PI*2-Math.PI/2;x.fillText(String(i),128+Math.cos(a)*92,128+Math.sin(a)*92)}x.lineWidth=8;x.beginPath();x.moveTo(128,128);x.lineTo(128,58);x.moveTo(128,128);x.lineTo(170,150);x.stroke()});
  const clock=new THREE.Mesh(new THREE.CircleGeometry(.26,32),new THREE.MeshStandardMaterial({map:clockT,roughness:.5}));clock.position.set(1.8,2.8,RC.z0+.03);G.add(clock);
  const sgn=planeWith(signTex([['BRIDGE HOUSE ESTATES',70,.5,800]],{bg:'#231a17',fg:'#e0b04a',w:1024,h:180,accent:null,seed:990}),1.5,.26);sgn.position.set(1.9,2.3,RC.z0+.03);G.add(sgn);
  const ch=new THREE.Group();const brass=paint('#e0b04a',{seed:991,metal:.5,rough:.3});const rod=cyl(.02,.02,.6,brass,6);rod.position.y=.3;ch.add(rod);const ring=new THREE.Mesh(new THREE.TorusGeometry(.4,.025,6,24),brass);ring.rotation.x=Math.PI/2;ch.add(ring);
  for(let k=0;k<6;k++){const a=k/6*6.283;const b=sph(.05,glow('#ffe2a0',3));b.userData.noAO=true;b.position.set(Math.cos(a)*.4,.06,Math.sin(a)*.4);ch.add(b)}ch.position.set(-.6,RC.h-.7,-.2);G.add(ch);
  // Kosten-Tafel an der linken Wand
  const costT=tex(900,560,(c,w,h)=>{c.fillStyle='#24382e';c.fillRect(0,0,w,h);c.strokeStyle='#8a5a33';c.lineWidth=28;c.strokeRect(14,14,w-28,h-28);c.fillStyle='#f4f1e8';c.textAlign='center';
    c.font='700 62px Poppins';c.fillText('COST TO DISMANTLE',w/2,150);c.font='900 150px Poppins';c.fillStyle='#ffd24d';c.fillText('$1,200,000',w/2,350);c.font='600 50px Poppins';c.fillStyle='#f4f1e8';c.fillText('estimate, 1968',w/2,460)});
  const board=planeWith(costT,1.5,.93,{rough:.8});board.position.set(RC.x0+.04,1.7,1.6);board.rotation.y=Math.PI/2;G.add(board);
  return {G,R:RC,origin,
    lighting:{'day-interior-window':{toLight:[-.2,.55,-1],center:[0,1,-.6],extent:4.2,fillPos:[.6,2.7,2.2],fillI:4.5,fillD:9,ambI:1.6},'office-lamp':{toLight:[-.2,.55,-1],center:[0,1,-.6],extent:4.2,practicals:[{pos:[-.6,RC.h-.7,-.2],color:'#ffd59a',intensity:3,distance:6}]}},
    apply(o,t){const k=o.poster??1;cloth.position.y=1.6+k*1.6;cloth.visible=k<.99;stamp.visible=!!o.sold;board.visible=o.cost!==false}};
}
