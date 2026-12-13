// Set: Frachtraum eines Linienflugzeugs im Flug (eigene Gestaltung). Gewölbte, gesteppte Isolierung in Hellgrau-Mint,
// Spanten, gelbe Rollenbahnen, Frachtnetz, Postsäcke, Koffer, Käfiglampen mit warmem Licht. Die Kiste steht in der Mitte,
// ihre Tür (+x) zeigt zur Kamera rechts. Zustände: an die Kiste (lid/door/tins/...), shake (0..1 leichtes Rütteln des Raums).
import * as THREE from 'three';
import {box,cyl,sph,at,outline,paint,tex,rng,dabs,grime,glow,noAO} from '../common.js';
import {makeCrate,CR} from './crate.js';
export const H={rad:2.35,len:9,floorY:0};
export const CRATE={x:-.3,z:0};

function quiltTex(){return tex(1024,1024,(x,w,h)=>{x.fillStyle='#cfd8cc';x.fillRect(0,0,w,h);const r=rng(5101);dabs(x,0,0,w,h,'#cfd8cc',900,r,[.03,.07]);
  // Steppmuster
  x.strokeStyle='rgba(70,90,80,.55)';x.lineWidth=5;for(let i=0;i<=8;i++){x.beginPath();x.moveTo(0,i*h/8);x.lineTo(w,i*h/8);x.stroke();x.beginPath();x.moveTo(i*w/8,0);x.lineTo(i*w/8,h);x.stroke()}
  x.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<8;i++)for(let j=0;j<8;j++){x.beginPath();x.ellipse(i*w/8+w/16,j*h/8+h/16,w/22,h/26,0,0,7);x.fill()}
  x.fillStyle='rgba(60,70,60,.6)';for(let i=0;i<=8;i++)for(let j=0;j<=8;j++){x.beginPath();x.arc(i*w/8,j*h/8,7,0,7);x.fill()}
  grime(x,w,h,400,r,'#6a7468')})}
function floorTex(){return tex(1024,2048,(x,w,h)=>{x.fillStyle='#6f7478';x.fillRect(0,0,w,h);const r=rng(5102);dabs(x,0,0,w,h,'#6f7478',900,r,[.04,.1]);
  x.fillStyle='#4a4e52';for(let i=0;i<40;i++)for(let j=0;j<20;j++){x.beginPath();x.arc(j*w/20+w/40,i*h/40+h/80,5,0,7);x.fill()}
  // gelbe Warnstreifen am Rand
  for(const x0 of [0,w-70]){x.fillStyle='#f2c230';x.fillRect(x0,0,70,h);x.fillStyle='#231a17';for(let k=0;k<h;k+=90){x.beginPath();x.moveTo(x0,k);x.lineTo(x0+70,k+45);x.lineTo(x0+70,k+75);x.lineTo(x0,k+30);x.fill()}}
  grime(x,w,h,600,r,'#2a2e30')})}
function netTex(){return tex(512,512,(x,w,h)=>{x.clearRect(0,0,w,h);x.strokeStyle='#2f5f8a';x.lineWidth=9;x.lineCap='round';
  for(let i=-8;i<16;i++){x.beginPath();x.moveTo(i*64,0);x.lineTo(i*64+h,h);x.stroke();x.beginPath();x.moveTo(i*64+h,0);x.lineTo(i*64,h);x.stroke()}
  x.fillStyle='#f2c230';for(let i=0;i<9;i++)for(let j=0;j<9;j++){x.beginPath();x.arc(i*64,j*64,8,0,7);x.fill()}})}
function sackTex(){return tex(256,256,(x,w,h)=>{x.fillStyle='#d8c8a0';x.fillRect(0,0,w,h);dabs(x,0,0,w,h,'#d8c8a0',200,rng(5104),[.04,.08]);
  x.fillStyle='#c9342b';x.fillRect(0,h*.38,w,h*.24);x.fillStyle='#fff';x.font='900 40px Poppins';x.textAlign='center';x.textBaseline='middle';x.fillText('AIR MAIL',w/2,h/2)})}

export function buildHold(scene,origin){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(5100);const sway=new THREE.Group();G.add(sway);
  // Hülle: halber Zylinder entlang z, innen sichtbar
  const qt=quiltTex();qt.wrapS=qt.wrapT=THREE.RepeatWrapping;qt.repeat.set(5,3);
  const shell=new THREE.Mesh(new THREE.CylinderGeometry(H.rad,H.rad,H.len,48,1,true,-Math.PI*.62,Math.PI*1.24),new THREE.MeshStandardMaterial({map:qt,roughness:.9,side:THREE.BackSide}));
  shell.rotation.x=Math.PI/2;shell.rotation.y=Math.PI;shell.position.set(0,.55,0);shell.receiveShadow=true;sway.add(shell);
  // Rückwand (Schott) mit Tür und Schild
  const bulk=new THREE.Mesh(new THREE.CircleGeometry(H.rad,48),new THREE.MeshStandardMaterial({map:tex(1024,1024,(x,w,h)=>{x.fillStyle='#b9c4ba';x.fillRect(0,0,w,h);dabs(x,0,0,w,h,'#b9c4ba',600,rng(5105),[.03,.07]);
    x.fillStyle='#8a948c';x.fillRect(w*.36,h*.3,w*.28,h*.5);x.strokeStyle='#231a17';x.lineWidth=8;x.strokeRect(w*.36,h*.3,w*.28,h*.5);
    x.fillStyle='#f2c230';x.fillRect(w*.3,h*.18,w*.4,h*.08);x.fillStyle='#231a17';x.font='900 52px Poppins';x.textAlign='center';x.textBaseline='middle';x.fillText('CARGO  HOLD  2',w/2,h*.22);
    grime(x,w,h,300,rng(5106),'#5a6058')}),roughness:.85}));bulk.position.set(0,.55,-H.len/2+.01);sway.add(bulk);
  // Boden mit Rollenbahnen
  const ft=floorTex();const fl=new THREE.Mesh(new THREE.PlaneGeometry(3.6,H.len),new THREE.MeshStandardMaterial({map:ft,roughness:.8}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;sway.add(fl);
  const rollM=paint('#c9ccd2',{seed:5107,metal:.5,rough:.35});
  for(const rx of [-1.1,1.1])for(let k=0;k<26;k++){const rl=cyl(.04,.04,.4,rollM,8);rl.rotation.z=Math.PI/2;at(rl,rx,.04,-H.len/2+.3+k*.33);rl.rotation.z=Math.PI/2;sway.add(rl)}
  // Spanten (Rippen)
  const ribM=paint('#8fa69a',{seed:5108});for(let k=0;k<9;k++){const rb=new THREE.Mesh(new THREE.TorusGeometry(H.rad-.04,.06,6,40,Math.PI*1.24),ribM);rb.rotation.z=Math.PI/2-Math.PI*.62+Math.PI/2;
    rb.rotation.set(0,0,-Math.PI*.12);rb.position.set(0,.55,-H.len/2+.6+k*1.0);rb.castShadow=false;sway.add(rb)}
  // Käfiglampen an der Decke
  const lampY=.55+H.rad-.28;const lamps=[];for(let k=0;k<4;k++){const z=-3+k*2;const g=new THREE.Group();const b=sph(.09,glow('#ffd08a',5));b.userData.noAO=true;g.add(b);
    for(let i=0;i<4;i++){const w=new THREE.Mesh(new THREE.TorusGeometry(.12,.008,4,16),paint('#231a17',{seed:5109}));w.rotation.y=i*Math.PI/4;g.add(w)}
    const base=cyl(.08,.1,.06,paint('#3a3f47',{seed:5110}),12);base.position.y=.12;g.add(base);at(g,0,lampY,z);sway.add(g);lamps.push([0,lampY-.05,z])}
  // Frachtnetz links + Koffer/Säcke dahinter
  const nt=netTex();nt.wrapS=nt.wrapT=THREE.RepeatWrapping;nt.repeat.set(3,1.4);
  const net=new THREE.Mesh(new THREE.PlaneGeometry(4.2,1.7),new THREE.MeshStandardMaterial({map:nt,transparent:true,alphaTest:.3,side:THREE.DoubleSide,roughness:.8}));net.rotation.y=Math.PI/2;net.position.set(-1.35,.88,-1.6);sway.add(noAO(net));
  const bagCols=['#8b2d24','#2f4f7a','#6b4a2e','#3d6b45','#a8782e','#4a2d5c','#c96a2b','#2b5560'];
  for(let i=0;i<9;i++){const w=.5+r()*.3,h=.32+r()*.22,d=.22+r()*.1;const b=box(w,h,d,paint(bagCols[i%8],{seed:5120+i}),{bevel:.04});
    const row=i<5?0:1;at(b,-1.6+r()*.1,h/2+row*.42,-3.4+((i%5)*.85)+r()*.1,Math.PI/2+(r()-.5)*.3);sway.add(outline(b,1.03,.85,{boil:false}));
    const hd=box(.16,.04,.03,paint('#231a17',{seed:5130}),{bevel:.01});at(hd,b.position.x+.12,b.position.y+h/2+.02,b.position.z,Math.PI/2);sway.add(hd)}
  const st=sackTex();const sackM=new THREE.MeshStandardMaterial({map:st,roughness:.95});
  for(let i=0;i<6;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(.32,16,12),sackM);s.scale.set(.9,1.05,.9);s.castShadow=s.receiveShadow=true;const sx=1.4+(r()-.5)*.15,sy=.3+(i>3?.5:0),sz=-3.9+(i%4)*.6;at(s,sx,sy,sz,r()*3);sway.add(s);const tie=new THREE.Mesh(new THREE.ConeGeometry(.1,.22,8),paint('#c8b890',{seed:5105}));at(tie,sx,sy+.38,sz);sway.add(tie);const rope=new THREE.Mesh(new THREE.TorusGeometry(.07,.015,6,12),paint('#6b4a2e',{seed:5106}));rope.rotation.x=Math.PI/2;at(rope,sx,sy+.3,sz);rope.rotation.x=Math.PI/2;sway.add(rope)}
  // rechts: Paletten mit Kartons, Gurte
  for(let i=0;i<3;i++){const p=new THREE.Group();const pal=box(1.0,.1,1.0,paint('#b98552',{seed:5140+i}),{bevel:.01});pal.position.y=.05;p.add(pal);
    for(let k=0;k<4;k++){const c=box(.45,.36,.45,paint(k%2?'#c9a06a':'#d8b47a',{seed:5150+i*4+k}),{bevel:.02});c.position.set((k%2-.5)*.48,.29+Math.floor(k/2)*.37,(r()-.5)*.1);p.add(outline(c,1.03,.85,{boil:false}))}
    const strap=box(.04,.85,1.02,paint('#f2c230',{seed:5160}),{bevel:.005});strap.position.set(0,.5,0);p.add(strap);
    at(p,1.2,0,-1.5+i*1.15,r()*.2);if(i<2)sway.add(p)}
  // Feuerlöscher, Gurtbänder an der Wand, Fenster-Bullauge (kleines Fensterchen in der Frachttür mit Wolken)
  const ext=cyl(.07,.07,.45,paint('#d6322b',{seed:5170}),12);at(ext,-1.55,.9,1.9);sway.add(outline(ext,1.05,.85,{boil:false}));
  const port=new THREE.Mesh(new THREE.CircleGeometry(.2,24),new THREE.MeshBasicMaterial({map:tex(256,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#5a8ad8');g.addColorStop(.6,'#ffd8a8');g.addColorStop(1,'#fff');x.fillStyle=g;x.fillRect(0,0,w,h);
    x.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<8;i++){x.beginPath();x.ellipse(Math.random()*w,h*.7+Math.random()*h*.3,40,14,0,0,7);x.fill()}}),fog:false}));
  port.position.set(1.62,1.45,-.4);port.rotation.y=-Math.PI/2-.15;sway.add(noAO(port));const pr=new THREE.Mesh(new THREE.TorusGeometry(.21,.035,8,24),paint('#8fa69a',{seed:5171}));pr.position.copy(port.position);pr.rotation.y=port.rotation.y;sway.add(pr);
  // Kiste
  const crate=makeCrate({seed:5180});at(crate.g,CRATE.x,0,CRATE.z,0);sway.add(crate.g);
  return {G,origin,
    lighting:{'office-lamp':{toLight:[.2,1,.3],center:[0,.8,0],extent:4,keyI:1.2,ambI:1.0,practicals:lamps.map(p=>({pos:p,color:'#ffcf8a',intensity:2.6,distance:4.5}))},
              'day-interior-window':{toLight:[.2,1,.3],center:[0,.8,0],extent:4,practicals:lamps.map(p=>({pos:p,color:'#ffcf8a',intensity:1.8,distance:4.5}))}},
    apply(o,t){const sh=o.shake??.4;sway.rotation.z=Math.sin(t*1.3)*.006*sh;sway.position.y=Math.sin(t*7.1)*.004*sh;crate.g.visible=o.crate!==false;crate.set(o)}};
}
