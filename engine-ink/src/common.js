// Gemeinsame Bau-Helfer für alle Sets: abgerundete Boxen, Tusche-Umriss mit Ink-Boil, Schilder, geschlossene Räume.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {rng,tex,dabs,grime,inkLine,crack,paint,jit} from './painted.js';
export {rng,tex,dabs,grime,inkLine,crack,paint,jit};
export const INK=0x231a17;

export function box(w,h,d,mat,{bevel=.04,seg=2,cast=true}={}){const g=new RoundedBoxGeometry(w,h,d,seg,Math.max(.001,Math.min(bevel,w/2.2,h/2.2,d/2.2)));
  const m=new THREE.Mesh(g,mat);m.castShadow=cast;m.receiveShadow=true;return m}
export function cyl(rt,rb,h,mat,seg=20,{open=false,cast=true}={}){const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg,1,open),mat);m.castShadow=cast;m.receiveShadow=true;return m}
export function sph(r,mat,{cast=true}={}){const m=new THREE.Mesh(new THREE.SphereGeometry(r,20,14),mat);m.castShadow=cast;m.receiveShadow=true;return m}
export function at(m,x,y,z,ry=0,rx=0,rz=0){m.position.set(x,y,z);m.rotation.set(rx,ry,rz);return m}

// Ink-Boil: alle Heldenrequisiten-Umrisse zittern alle 3 Frames um ~1 px (SPEC 12)
export const BOIL=[];
export function outline(mesh,s=1.035,op=.85,{boil=true}={}){const o=new THREE.Mesh(mesh.geometry,new THREE.MeshBasicMaterial({color:INK,side:THREE.BackSide,transparent:op<1,opacity:op}));
  o.scale.setScalar(s);o.userData.noAO=true;o.userData.baseS=s;mesh.add(o);if(boil)BOIL.push(o);return mesh}
export function boilUpdate(frame){const k=Math.floor(frame/3);
  for(let i=0;i<BOIL.length;i++){const r=rng(k*7919+i*104729);const o=BOIL[i],b=o.userData.baseS;
    o.scale.set(b*(1+(r()-.5)*.012),b*(1+(r()-.5)*.012),b*(1+(r()-.5)*.012));o.position.set((r()-.5)*.004,(r()-.5)*.004,(r()-.5)*.004)}}

export function signTex(lines,{bg='#1d2b45',fg='#f3ead6',w=1024,h=360,accent='#f28a2e',seed=7,border=null}={}){return tex(w,h,(x,W,H)=>{
  x.fillStyle=bg;x.fillRect(0,0,W,H);dabs(x,0,0,W,H,bg,160,rng(seed));
  if(accent){x.fillStyle=accent;x.fillRect(0,H-Math.round(H*.065),W,Math.round(H*.065))}
  if(border){x.strokeStyle=border;x.lineWidth=H*.04;x.strokeRect(H*.04,H*.04,W-H*.08,H*.08>0?H-H*.08:H)}
  x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';
  lines.forEach(l=>{x.font=`${l[3]||800} ${l[1]}px Poppins`;x.fillStyle=l[4]||fg;x.fillText(l[0],W/2,l[2]*H)})})}
export function planeWith(t,w,h,{rough=.7,emissive=0,transparent=false,side=THREE.FrontSide}={}){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:t,roughness:rough,transparent,side,
  emissive:emissive?0xffffff:0,emissiveMap:emissive?t:null,emissiveIntensity:emissive}));m.receiveShadow=true;return m}
export function glow(color,intensity=4){return new THREE.MeshStandardMaterial({color:0x111111,emissive:new THREE.Color(color),emissiveIntensity:intensity,roughness:.5})}
export function noAO(o){o.traverse(c=>c.userData.noAO=true);return o}

// weicher Kontaktschatten (Blob) unter Figuren/Objekten
let _blob=null;
export function blob(w,d,op=.5){if(!_blob)_blob=tex(128,128,(x)=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(20,12,10,1)');g.addColorStop(1,'rgba(20,12,10,0)');x.fillStyle=g;x.fillRect(0,0,128,128)});
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({map:_blob,transparent:true,opacity:op,depthWrite:false}));m.rotation.x=-Math.PI/2;m.userData.noAO=true;return m}

// Wand mit UV-gerechten Stücken um Öffnungen herum (Fenster/Türen). axis 'x' = Wand liegt in x-Richtung (Rück-/Vorderwand), 'z' = Seitenwand
export function wallWithHoles(G,mat,{axis='x',a0,a1,h,pos,T=.15,holes=[],inward=1}){
  const L=a1-a0;const pieces=[];
  // vertikale Streifen zwischen Löchern
  const hs=[...holes].sort((p,q)=>p.a0-q.a0);let cur=a0;
  const add=(b0,b1,y0,y1)=>{if(b1-b0<.001||y1-y0<.001)return;const g=axis==='x'?new THREE.BoxGeometry(b1-b0,y1-y0,T):new THREE.BoxGeometry(T,y1-y0,b1-b0);
    const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,((b0-a0)+uv.getX(i)*(b1-b0))/L,(y0+uv.getY(i)*(y1-y0))/h);
    const m=new THREE.Mesh(g,mat);m.castShadow=m.receiveShadow=true;
    if(axis==='x')m.position.set((b0+b1)/2,(y0+y1)/2,pos);else m.position.set(pos,(y0+y1)/2,(b0+b1)/2);G.add(m);pieces.push(m)};
  for(const o of hs){add(cur,o.a0,0,h);add(o.a0,o.a1,0,o.y0);add(o.a0,o.a1,o.y1,h);cur=o.a1}
  add(cur,a1,0,h);return pieces}

// Geschlossener Raum: Boden, Decke, 4 Wände (Vorderwand nur von innen sichtbar), Fenster-/Türöffnungen
export function room(G,R,{wallMat,floorMat,ceilMat,frontMat,holes={}}){
  const W=R.x1-R.x0,D=R.z1-R.z0,T=.15;
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(W,D),floorMat);fl.rotation.x=-Math.PI/2;fl.position.set((R.x0+R.x1)/2,0,(R.z0+R.z1)/2);fl.receiveShadow=true;G.add(fl);
  const ce=new THREE.Mesh(new THREE.PlaneGeometry(W,D),ceilMat);ce.rotation.x=Math.PI/2;ce.position.set((R.x0+R.x1)/2,R.h,(R.z0+R.z1)/2);ce.receiveShadow=true;G.add(ce);
  const wm=k=>typeof wallMat==='function'?wallMat(k):wallMat;
  wallWithHoles(G,wm('B'),{axis:'x',a0:R.x0-T,a1:R.x1+T,h:R.h,pos:R.z0-T/2,holes:holes.B||[]});
  wallWithHoles(G,wm('L'),{axis:'z',a0:R.z0,a1:R.z1,h:R.h,pos:R.x0-T/2,holes:holes.L||[]});
  wallWithHoles(G,wm('R'),{axis:'z',a0:R.z0,a1:R.z1,h:R.h,pos:R.x1+T/2,holes:holes.R||[]});
  // Vorderwand: einseitige Ebene, zeigt nach innen (von außen unsichtbar, von innen geschlossen)
  const fw=new THREE.Mesh(new THREE.PlaneGeometry(W+.3,R.h),frontMat||wm('F'));fw.rotation.y=Math.PI;fw.position.set((R.x0+R.x1)/2,R.h/2,R.z1);fw.receiveShadow=true;G.add(fw);
  return {fl,ce,fw};
}

// gemalte Wandtapete mit Sockel (wie im Look-Test, parametrisiert)
export function wallTex(wM,hM,seed,{top='#efe4cf',bottom='#2f6f6a',band=1.15,bricks=true,pattern=null,P=260}={}){const r=rng(seed);return tex(Math.round(wM*P),Math.round(hM*P),(x,W,H)=>{
  const bY=H-band*P;x.fillStyle=top;x.fillRect(0,0,W,bY);x.fillStyle=bottom;x.fillRect(0,bY,W,H-bY);
  dabs(x,0,0,W,bY,top,Math.round(W*H/170),r,[.04,.09]);dabs(x,0,bY,W,H-bY,bottom,Math.round(W*(H-bY)/120),r,[.05,.1]);
  if(pattern==='damask'){x.globalAlpha=.16;x.fillStyle='#1d140f';for(let yy=30;yy<bY;yy+=.36*P)for(let xx=((yy/(.36*P))%2)*.18*P;xx<W;xx+=.36*P){
      x.beginPath();x.ellipse(xx,yy,.05*P,.09*P,0,0,7);x.fill();x.beginPath();x.ellipse(xx,yy-.1*P,.025*P,.025*P,0,0,7);x.fill()}x.globalAlpha=1}
  if(pattern==='stripes'){x.globalAlpha=.12;x.fillStyle='#1d140f';for(let xx=0;xx<W;xx+=.22*P)x.fillRect(xx,0,.06*P,bY);x.globalAlpha=1}
  if(bricks){const bw=.4*P,bh=.2*P;x.lineWidth=3;
    for(let row=0;row*bh<H;row++){const y=row*bh,off=row%2?bw/2:0;x.strokeStyle=y<bY?'rgba(120,100,80,.2)':'rgba(10,40,40,.26)';
      x.beginPath();x.moveTo(0,y);x.lineTo(W,y);x.stroke();for(let c=-1;c*bw<W;c++){x.beginPath();x.moveTo(c*bw+off,y);x.lineTo(c*bw+off,y+bh);x.stroke()}}}
  if(band>0){x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,bY-.05*P,W,.05*P);x.fillStyle='rgba(255,255,255,.22)';x.fillRect(0,bY-.05*P,W,4);
    x.fillStyle='rgba(0,0,0,.3)';x.fillRect(0,H-.12*P,W,.12*P)}
  grime(x,W,H,Math.round(W*H/900),r);for(let i=0;i<5;i++)crack(x,r()*W,r()*bY,60+r()*80,r)})}
export function planksTex(wM,dM,seed,{base='#b98552',pw=.2,P=220}={}){const r=rng(seed);return tex(Math.round(wM*P),Math.round(dM*P),(x,W,H)=>{
  const ph=pw*P;for(let i=0;i*ph<H;i++){let xx=-r()*P;while(xx<W){const len=(1.2+r()*1.6)*P,c=jit(base,r,.1);
      x.fillStyle=c;x.fillRect(xx,i*ph,len,ph);inkLine(x,[[xx,i*ph],[xx,i*ph+ph]],r,2,.5);xx+=len}
    inkLine(x,[[0,i*ph],[W,i*ph]],r,2.2,.55)}
  dabs(x,0,0,W,H,base,Math.round(W*H/90),r,[.03,.07]);
  const g=x.createRadialGradient(W/2,H/2,10,W/2,H/2,W*.6);g.addColorStop(0,'rgba(255,230,190,.1)');g.addColorStop(1,'rgba(40,20,10,.2)');x.fillStyle=g;x.fillRect(0,0,W,H);
  for(let i=0;i<8;i++)crack(x,r()*W,r()*H,40+r()*60,r)})}
export function cobbleTex(wM,dM,seed,{base='#5d6270',P=160}={}){const r=rng(seed);return tex(Math.round(wM*P),Math.round(dM*P),(x,W,H)=>{
  x.fillStyle='#2e3038';x.fillRect(0,0,W,H);const s=.16*P;
  for(let yy=0;yy<H;yy+=s*.9)for(let xx=((yy/(s*.9))%2)*s/2;xx<W;xx+=s){x.fillStyle=jit(base,r,.18);x.beginPath();
    x.ellipse(xx+(r()-.5)*4,yy+(r()-.5)*4,s*.44,s*.38,r(),0,7);x.fill();x.strokeStyle='rgba(20,16,20,.5)';x.lineWidth=2;x.stroke()}
  dabs(x,0,0,W,H,base,Math.round(W*H/200),r,[.03,.08])})}
// Bücherreihe auf einem Brett
export function books(G,x0,x1,y,z,r,{depth=.22,hMin=.24,hMax=.34,cols=['#8b2d24','#2f4f7a','#6b4a2e','#3d6b45','#a8782e','#4a2d5c','#7a2f2f','#2b5560']}={}){
  let xx=x0;while(xx<x1){const w=.04+r()*.035,h=hMin+r()*(hMax-hMin);const b=box(w,h,depth,paint(cols[Math.floor(r()*cols.length)],{seed:Math.floor(r()*60)}),{bevel:.006});
    at(b,xx+w/2,y+h/2,z,0,0,r()<.1?.16:0);G.add(b);xx+=w+.004}}
// Bilderrahmen mit gemaltem Motiv
export function frame(G,w,h,draw,{x,y,z,ry=0,frameCol='#7a5530'}={}){const g=new THREE.Group();
  const fr=box(w+.08,h+.08,.04,paint(frameCol,{seed:31,rough:.5,metal:.2}),{bevel:.012});g.add(fr);
  const pic=planeWith(tex(Math.round(w*400),Math.round(h*400),draw),w,h,{rough:.8});pic.position.z=.022;g.add(pic);
  at(g,x,y,z,ry);G.add(g);return g}
