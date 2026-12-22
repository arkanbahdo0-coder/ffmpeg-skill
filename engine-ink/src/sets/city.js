// Set „city“: begehbare Stadt mit echter Geometrie (nach dem Vorbild „The Spike Effect“, eigene Gestaltung, keine Marken).
// 4x4 Blöcke um die Kreuzung im Ursprung. Hauptstraße entlang x (z=0), Querstraße entlang z (x=0), weitere Straßen bei ±S.
// Fahrbahn 12 m (±6), Gehweg 4 m (Bordstein bei ±6, Hauswände ab ±10). Held-Ecke: Gehweg Süd (z 6..10) bei x 0..30.
// Häuser: Ziegel/Putz-Körper mit plastischen Fenstern (Rahmen, Glas, Sims, Sturz), Gesims, Brüstung, Läden mit Markise und
// Schild im Erdgeschoss, Feuerleitern, Dachaufbauten (Klima, Treppenhaus, Wassertank). Ferne Türme + Skyline für Luftbilder.
// Fahrzeuge: geparkte Autos, fließender Verkehr auf der Hauptstraße, Heldenauto mit aufgehender Fahrertür (links, -z) und Innenraum
// (Sitze, Lenkrad, Armaturen mit Leuchtanzeigen) für Fahrer-Shots wie im Vorbild.
// Zustände (state/anim): heroX, heroZ, heroYaw (Grad), door 0..1, heroSpin (Radumdrehung in m, sonst aus heroX), traffic (bool),
//   signal 'green'|'yellow'|'red' (Ampeln der Hauptstraße; die Querstraße bekommt das Gegenteil), parked (bool), heroCar (bool),
//   pullOut 0..1 (Ausparken auf die Fahrspur z 1,7).
// Licht: 'exterior-sunny' (Straße), 'exterior-sunny@wide' (Luftbild, Schatten über die ganze Stadt), 'golden-hour', 'night-street'.
import * as THREE from 'three';
import {streetProps} from './cityprops.js';
import {boxUV,skyDome,horizon,brickMat,stoneMat,flat,rbox,put,cylm,signPlane,tree,hex} from '../world.js';
import {rng,tex} from '../painted.js';
import {car,asphaltMat,hydrant,trashCan} from './nyc.js';

export const CITY={S:56,ROAD:6,WALK:10,SLAB:.15,FH:3.2,GF:4.2,HERO:{x:24,z:8}};
const S=CITY.S,RD=CITY.ROAD,WK=CITY.WALK,SL=CITY.SLAB,FH=CITY.FH,GF=CITY.GF;
const BOX=new THREE.BoxGeometry(1,1,1);

// ---------- Instanzen: viele kleine Kästen pro Material in einem Draw-Call ----------
function Inst(){const M=new Map();const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(0,0,0,'YXZ'),p=new THREE.Vector3(),s=new THREE.Vector3();
  return{add(mat,x,y,z,sx,sy,sz,ry=0,rz=0){e.set(0,ry,rz,'YXZ');q.setFromEuler(e);m4.compose(p.set(x,y,z),q,s.set(sx,sy,sz));if(!M.has(mat))M.set(mat,[]);M.get(mat).push(m4.clone())},
    build(G,{shadow=true}={}){const out=[];for(const [mat,L] of M){const im=new THREE.InstancedMesh(BOX,mat,L.length);L.forEach((m,i)=>im.setMatrixAt(i,m));im.castShadow=shadow;im.receiveShadow=true;im.frustumCulled=false;G.add(im);out.push(im)}return out}}}

// ---------- Materialien ----------
const PAL=[['#b4563d','#c99d82'],['#9c4a38','#b88a70'],['#c46a4a','#d8b096'],['#7d8a96','#a8b0b8'],['#d8c3a0','#bfae90'],['#5f7f8a','#8fa6ac'],['#c89a5c','#e0c8a0'],['#3fa39a','#8cc8c0'],['#a8604a','#c9a084'],['#e2d6c0','#c8bca4']];
function facadeMat(i){const [b,m]=PAL[i%PAL.length];return i%10>=7?flat(b,{rough:.85}):brickMat({base:b,mortar:m,seed:40+i,tile:3.2,cols:10,rows:30})}
const M={trim:flat('#efe9dc',{rough:.7}),trimDark:flat('#3a3f48',{rough:.6}),frame:flat('#f4f0e6',{rough:.6}),frameDark:flat('#2c3036',{rough:.5}),
  glass:new THREE.MeshStandardMaterial({color:'#5f82a6',roughness:.1,metalness:.3,emissive:'#1c2a3a',emissiveIntensity:.6}),
  lit:new THREE.MeshStandardMaterial({color:'#ffd89a',emissive:'#ffc46a',emissiveIntensity:1.4,roughness:.4}),
  shop:new THREE.MeshStandardMaterial({color:'#9fb8cc',roughness:.08,metalness:.15,emissive:'#3a3020',emissiveIntensity:.5}),
  shopLit:new THREE.MeshStandardMaterial({color:'#ffe2b0',emissive:'#ffcf80',emissiveIntensity:1.1,roughness:.4}),
  iron:flat('#2b2f36',{rough:.55,metal:.4}),roof:flat('#6f6a66',{rough:.95}),ac:flat('#b9bcc2',{rough:.5,metal:.3}),
  white:flat('#f1f0ea',{rough:.7}),yellow:flat('#f2c230',{rough:.7}),pole:flat('#3d4249',{rough:.45,metal:.35}),wood:flat('#8a5a36',{rough:.85})};
const AWN=['#c9342b','#2f6f5a','#1f4fa8','#e08a2e','#6b3a7a','#2b2f36'].map((c,i)=>{const t=tex(256,64,(x,W,H)=>{for(let k=0;k<8;k++){x.fillStyle=k%2?'#f4efe2':c;x.fillRect(k*W/8,0,W/8,H)}x.fillStyle='rgba(0,0,0,.18)';x.fillRect(0,H*.82,W,H*.18)});
  return new THREE.MeshStandardMaterial({map:t,roughness:.8})});
const SHOPS=['DINER','BAKERY','BOOKS','PHARMACY','CAFE','HARDWARE','PIZZA','LAUNDRY','FLOWERS','TAILOR','DELI','GROCERY','SHOES','NOODLES','BARBER','RECORDS','TOYS','FRAMES','BAGELS','REPAIRS'];
const SIGNC=[['#1f3550','#f6e7c8','#d9b54a'],['#7a1f1f','#fff1d6','#f2c230'],['#f4efe2','#1f2a44','#1f2a44'],['#2f6f5a','#fdf6e3','#f2c230'],['#2b2f36','#f2c230','#f2c230']];

// ---------- ein Haus an einer Blockseite ----------
// base: Punkt auf der Hauswand-Linie (Bodenhöhe), n: Normale zur Straße, u: Mitte entlang der Wand, bw Breite, bd Tiefe, fl Geschosse
function house(G,I,r,{base,n,u,bw,bd,fl,shop,pal,lit,fire,near}){const th=Math.atan2(n.x,n.z),t=new THREE.Vector3(Math.cos(th),0,-Math.sin(th));
  const W=(uu,yy,ww)=>new THREE.Vector3(base.x+t.x*uu+n.x*ww,SL+yy,base.z+t.z*uu+n.z*ww);
  const H=GF+(fl-1)*FH;const body=new THREE.Mesh(boxUV(new THREE.BoxGeometry(bw,H,bd)),facadeMat(pal));body.position.copy(W(u,H/2,-bd/2));body.rotation.y=th;body.castShadow=body.receiveShadow=true;G.add(body);
  const add=(mat,uu,yy,ww,sx,sy,sz,rz=0)=>{const p=W(uu,yy,ww);I.add(mat,p.x,p.y,p.z,sx,sy,sz,th,rz)};
  const dark=pal%3===0;const fr=dark?M.frameDark:M.frame;
  // Obergeschosse: Fenster mit Rahmen, Glas, Sims, Sturz
  const cols=Math.max(1,Math.floor((bw-.8)/2.3)),sp=(bw-.8)/cols;
  for(let f=1;f<fl;f++){const y0=GF+(f-1)*FH+.75;for(let c=0;c<cols;c++){const uu=u-bw/2+.4+sp*(c+.5),ww=.95,hh=1.6;
    add(fr,uu,y0+hh/2,.03,ww+.16,hh+.16,.06);add(M.glass,uu,y0+hh/2,.045,ww,hh,.04);add(fr,uu,y0+hh*.52,.07,.05,hh,.03);
    add(M.trim,uu,y0-.04,.09,ww+.34,.09,.18);add(M.trim,uu,y0+hh+.13,.05,ww+.26,.16,.1);
    if(lit&&r()<.38)add(M.lit,uu,y0+hh/2,.05,ww-.04,hh-.04,.03)}
    add(M.trim,u,GF+(f-1)*FH,.04,bw,.1,.08)}   // Geschossband
  // Gesims + Brüstung
  add(M.trim,u,H-.18,.22,bw+.3,.36,.44);add(M.trim,u,H-.45,.08,bw+.1,.12,.16);add(dark?M.trimDark:M.trim,u,H+.3,-.12,bw,.6,.24);
  // Erdgeschoss
  if(shop){const sw=bw-1.0;add(M.trimDark,u,GF-.55,.08,bw-.2,.5,.16);   // Schildband
    add(M.frameDark,u,1.55,.03,sw+.12,2.7,.06);add(lit?M.shopLit:M.shop,u,1.55,.05,sw,2.6,.04);
    for(let k=1;k<Math.floor(sw/1.6);k++)add(M.frameDark,u-sw/2+k*sw/Math.floor(sw/1.6),1.55,.08,.07,2.6,.05);
    add(M.frameDark,u+sw/2-.75,1.15,.1,1.0,2.3,.06);add(M.trimDark,u,.12,.1,sw+.2,.24,.12);
    const aw=new THREE.Mesh(BOX,AWN[Math.floor(r()*AWN.length)]);aw.scale.set(sw,.06,1.5);aw.position.copy(W(u,GF-1.1,.72));aw.rotation.set(0,0,0);aw.rotation.order='YXZ';aw.rotation.y=th;aw.rotation.x=.38;aw.castShadow=aw.receiveShadow=true;G.add(aw);
    const [bg,fg,bo]=SIGNC[Math.floor(r()*SIGNC.length)];const sg=signPlane([[SHOPS[Math.floor(r()*SHOPS.length)],.6,.56]],{w:Math.min(sw-.4,4.6),h:.62,bg,fg,border:bo});
    sg.position.copy(W(u,GF-.55,.17));sg.rotation.y=th;G.add(sg)}
  else{add(M.wood,u,1.2,.04,1.1,2.3,.08);add(fr,u,1.2,.02,1.4,2.55,.05);add(M.trim,u,.18,.6,1.8,.36,1.2);add(M.trim,u,.45,.35,1.6,.2,.7);
    for(const sd of [-1,1])if(bw>5){add(fr,u+sd*(bw/4+.3),1.7,.03,1.1,1.5,.06);add(M.glass,u+sd*(bw/4+.3),1.7,.045,.95,1.35,.04)}}
  // Feuerleiter
  if(fire&&fl>=4){const fu=u+(r()<.5?-1:1)*(bw/2-1.7);for(let f=1;f<fl;f++){const y=GF+(f-1)*FH;add(M.iron,fu,y,.55,2.6,.06,1.0);add(M.iron,fu,y+1.0,1.05,2.6,.05,.05);add(M.iron,fu,y+.5,1.05,2.6,.03,.03);
    for(const sd of [-1,1])add(M.iron,fu+sd*1.3,y+.5,.55,.05,1.0,1.0);add(M.iron,fu,y+FH/2,.35,3.4,.05,.28,(f%2?1:-1)*.78)}}
  // Dach
  const rt=W(u,H,-bd/2);if(near||r()<.6){for(let k=0;k<1+Math.floor(r()*3);k++){const p=W(u+(r()-.5)*(bw-2),H+.4,-1.5-r()*(bd-3));I.add(M.ac,p.x,p.y,p.z,1.1,.8,.9,th)}}
  if(r()<.22){const g=new THREE.Group();g.position.set(rt.x,rt.y,rt.z);G.add(g);for(const [a,b] of [[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]])put(g,cylm(.06,.06,2.2,M.iron,6),a,1.1,b);
    put(g,cylm(1.15,1.15,2.2,M.wood,16),0,3.3,0);const c=new THREE.Mesh(new THREE.ConeGeometry(1.25,.9,16),M.trimDark);c.position.y=4.85;c.castShadow=true;g.add(c)}
  return H}

// ---------- Ampel ----------
function signalPole(G,x,z,ry,armLen=4.2){const g=new THREE.Group();g.position.set(x,SL,z);g.rotation.y=ry;G.add(g);put(g,cylm(.09,.12,5.4,M.pole,10),0,2.7,0);
  const arm=cylm(.06,.06,armLen,M.pole,8);arm.rotation.z=Math.PI/2;arm.position.set(armLen/2,5.2,0);g.add(arm);
  const heads=[];for(const hx of [armLen-.3,0.0]){const h=new THREE.Group();h.position.set(hx,hx?4.55:3.1,hx?0:.22);g.add(h);put(h,rbox(.36,1.05,.3,flat('#2b2f36',{rough:.5}),.05),0,0,0);
    const L=['#ff3b2f','#ffc21a','#35e06a'].map((c,i)=>{const m=new THREE.MeshStandardMaterial({color:'#222',emissive:c,emissiveIntensity:0,roughness:.3});const s=new THREE.Mesh(new THREE.CylinderGeometry(.11,.11,.06,14),m);s.rotation.x=Math.PI/2;s.position.set(0,.32-i*.32,.16);h.add(s);
      const v=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,.08,14,1,true,0,Math.PI),flat('#1f2227'));v.rotation.x=Math.PI/2;v.rotation.y=Math.PI;v.position.set(0,.36-i*.32,.2);h.add(v);return m});heads.push(L)}
  return heads}

// ---------- Heldenauto mit Innenraum und Fahrertür (+z-Seite) ----------
export function heroCar(G,{col='#c62f2f'}={}){const g=new THREE.Group();G.add(g);const body=flat(col,{rough:.3,metal:.2}),blk=flat('#22252a',{rough:.6}),seatM=flat('#3a2f2a',{rough:.8}),chrome=flat('#cfd3d8',{rough:.25,metal:.7});
  const glass=new THREE.MeshStandardMaterial({color:'#9fc2dc',roughness:.05,metalness:.1,transparent:true,opacity:.14,depthWrite:false});
  const L=4.5,Wd=1.86;put(g,rbox(L,.26,Wd,blk,.08),0,.42,0);
  put(g,rbox(1.3,.66,Wd,body,.2),1.6,.72,0);put(g,rbox(1.2,.66,Wd,body,.2),-1.65,.74,0);   // Motorhaube / Heck
  put(g,rbox(2.2,.6,.08,body,.03),-.05,.78,Wd/2-.04);put(g,rbox(.95,.6,.08,body,.03),-.62,.78,-Wd/2+.04);   // Seitenwände (Fahrerseite -z = links in Fahrtrichtung +x: hintere Tür fest)
  put(g,rbox(2.3,.06,Wd-.08,body,.03),-.1,1.86,0);   // Dach (cartoonhoch: Daves großer Kopf passt darunter)
  for(const [x,sx] of [[1.02,.07],[-.13,.09],[-1.14,.1]])for(const sd of [-1,1])put(g,rbox(sx,.8,.07,body,.02),x,1.46,sd*(Wd/2-.06)).rotation.z=x>.9?.42:x<-1?-.4:0;
  const ws=new THREE.Mesh(new THREE.PlaneGeometry(Wd-.16,.96),glass);ws.rotation.set(0,Math.PI/2,0);ws.rotation.order='YXZ';ws.rotation.x=-.98;ws.position.set(1.2,1.44,0);g.add(ws);
  const rw=ws.clone();rw.rotation.x=.98;rw.position.x=-1.32;g.add(rw);
  for(const sd of [-1,1]){const sw=new THREE.Mesh(new THREE.PlaneGeometry(2.0,.74),glass);sw.position.set(-.08,1.45,sd*(Wd/2-.05));g.add(sw)}
  // Fahrertür (links, Straßenseite beim Parken am Südrand): Scharnier vorn bei x=.95
  const door=new THREE.Group();door.position.set(.95,0,-Wd/2+.03);g.add(door);put(door,rbox(1.1,.6,.07,body,.03),-.55,.78,0);put(door,rbox(.5,.04,.04,chrome,.01),-.85,.98,-.05);
  for(const [x,y,sx,sy] of [[-.55,1.84,1.05,.05],[-1.06,1.45,.05,.8]])put(door,rbox(sx,sy,.06,body,.02),x,y,0);
  const dw=new THREE.Mesh(new THREE.PlaneGeometry(1.0,.74),glass);dw.position.set(-.55,1.45,0);door.add(dw);
  // Innenraum
  for(const sd of [1,-1]){put(g,rbox(.55,.16,.52,seatM,.05),-.05,.66,sd*.42);const bk=put(g,rbox(.14,.72,.5,seatM,.05),-.38,1.02,sd*.42);bk.rotation.z=.18}
  put(g,rbox(.55,.16,1.5,seatM,.05),-1.05,.66,0);put(g,rbox(.14,.66,1.5,seatM,.05),-1.35,1.0,0);
  const dash=put(g,rbox(.42,.3,Wd-.2,blk,.06),.82,.9,0);
  const gT=tex(512,256,(x,W,H)=>{x.fillStyle='#0d1014';x.fillRect(0,0,W,H);for(const cx of [W*.3,W*.7]){x.strokeStyle='#7ff0ff';x.lineWidth=8;x.beginPath();x.arc(cx,H*.55,H*.36,Math.PI*.8,Math.PI*2.2);x.stroke();
    x.strokeStyle='#ff7a3a';x.lineWidth=6;x.beginPath();x.moveTo(cx,H*.55);x.lineTo(cx+Math.cos(-.6)*H*.3,H*.55+Math.sin(-.6)*H*.3);x.stroke()}x.fillStyle='#7ff0ff';x.font='700 44px Poppins';x.textAlign='center';x.fillText('42',W*.3,H*.62)});
  const gm=new THREE.Mesh(new THREE.PlaneGeometry(.42,.2),new THREE.MeshStandardMaterial({map:gT,emissive:'#ffffff',emissiveMap:gT,emissiveIntensity:1.2}));gm.rotation.y=-Math.PI/2;gm.position.set(.6,.93,-.42);g.add(gm);
  const wheel=new THREE.Group();wheel.position.set(.46,1.0,-.42);wheel.rotation.z=-.42;g.add(wheel);const sw=new THREE.Group();wheel.add(sw);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(.24,.032,10,32),blk);rim.rotation.y=Math.PI/2;sw.add(rim);for(let k=0;k<3;k++){const sp=rbox(.03,.22,.04,chrome,.01);sp.position.set(0,0,0);sp.rotation.x=k*2.09;sp.translateY(.11);sw.add(sp)}
  put(sw,cylm(.06,.06,.06,chrome,14),0,0,0).rotation.z=Math.PI/2;const col2=cylm(.035,.035,.4,blk,8);col2.rotation.z=Math.PI/2;col2.position.set(.2,0,0);wheel.add(col2);
  put(g,rbox(.05,.07,.22,blk,.02),.98,1.78,0);
  // Räder, Lichter
  const wheels=[];for(const x of [1.45,-1.45])for(const sd of [-1,1]){const w=new THREE.Group();w.position.set(x,.36,sd*.86);g.add(w);const tm=cylm(.36,.36,.26,flat('#1d1d20',{rough:.9}),20);tm.rotation.x=Math.PI/2;w.add(tm);
    const h=cylm(.2,.2,.27,chrome,10);h.rotation.x=Math.PI/2;w.add(h);put(w,rbox(.06,.3,.28,blk,.01),0,0,0);wheels.push(w)}
  for(const sd of [-1,1]){put(g,rbox(.06,.14,.4,flat('#fff6d8',{emissive:'#fff2c0',ei:.6}),.03),L/2-.03,.86,sd*.6);put(g,rbox(.06,.12,.34,flat('#d32f2f',{emissive:'#ff3030',ei:.4}),.03),-L/2+.03,.88,sd*.62)}
  put(g,rbox(.1,.22,Wd,blk,.04),L/2,.5,0);put(g,rbox(.1,.22,Wd,blk,.04),-L/2,.5,0);
  // Details gegen glatte Flächen (Dutch Reach, Kanten-Ziel 15 %): Rennstreifen, Fugen, Spiegel, Kennzeichen, Sitznähte, Armaturen, Tür innen
  {const wht=flat('#f4efe3',{rough:.5}),ink=flat('#1c1614',{rough:.8}),tan=flat('#c9a27a',{rough:.8}),mir=flat('#bfe3f5',{rough:.05,metal:.6}),Z=Wd/2;
   for(const z of [-.15,.15]){put(g,rbox(1.28,.012,.13,wht,.004),1.6,1.056,z);put(g,rbox(2.3,.012,.13,wht,.004),-.1,1.895,z);put(g,rbox(1.18,.012,.13,wht,.004),-1.65,1.076,z)}
   for(const [x,w] of [[1.6,1.28],[-1.65,1.18]])for(const sd of [-1,1]){put(g,rbox(w,.09,.012,wht,.004),x,.92,sd*(Z+.006));put(g,rbox(w,.014,.012,ink,.002),x,.82,sd*(Z+.006));
     put(g,rbox(.014,.62,.012,ink,.002),x+(x>0?-w/2+.02:w/2-.02),.74,sd*(Z+.006))}
   put(g,rbox(2.2,.09,.012,wht,.004),-.05,.92,Z+.004);put(g,rbox(.95,.09,.012,wht,.004),-.62,.92,-Z-.004);
   put(door,rbox(1.1,.09,.012,wht,.004),-.55,.92,-.045);for(const [x,y,sx,sy] of [[-.55,.49,1.1,.014],[-.55,1.07,1.1,.014],[-.005,.78,.014,.6],[-1.095,.78,.014,.6]])put(door,rbox(sx,sy,.012,ink,.002),x,y,-.042);
   for(const x of [1.0,-1.0])for(const z of [-.5,0,.5])put(g,rbox(.012,.012,.36,ink,.002),x+(x>0?.27:-.27),x>0?1.056:1.076,z);
   put(g,rbox(.5,.014,.012,ink,.002),2.24,.72,0);
   // Seitenspiegel links (Fahrerseite) und rechts
   for(const sd of [-1,1]){put(g,rbox(.12,.04,.16,body,.01),1.02,1.22,sd*(Z+.06));const h=put(g,rbox(.1,.16,.22,body,.03),.98,1.3,sd*(Z+.18));put(g,rbox(.012,.12,.18,mir,.004),.925,1.3,sd*(Z+.18))}
   // Kennzeichen
   const plT=tex(512,256,(x,W,H)=>{x.fillStyle='#f4efe3';x.fillRect(0,0,W,H);x.strokeStyle='#1f3550';x.lineWidth=18;x.strokeRect(9,9,W-18,H-18);x.fillStyle='#1f3550';x.font='900 130px Poppins';x.textAlign='center';x.textBaseline='middle';x.fillText('DAVE 1',W/2,H/2+10)});
   for(const sd of [1,-1]){const pl=new THREE.Mesh(new THREE.PlaneGeometry(.52,.26),new THREE.MeshStandardMaterial({map:plT,roughness:.6}));pl.position.set(sd*(L/2+.056),.52,0);pl.rotation.y=sd*Math.PI/2;g.add(pl)}
   // Sitznähte und Kopfstützen
   for(const sd of [1,-1]){for(const dz of [-.12,0,.12])put(g,rbox(.02,.6,.025,tan,.004),-.3,1.04,sd*.42+dz).rotation.z=.18;put(g,rbox(.12,.2,.34,seatM,.05),-.47,1.5,sd*.42).rotation.z=.18;
     for(const dz of [-.12,.12])put(g,rbox(.5,.02,.025,tan,.004),-.05,.745,sd*.42+dz)}
   // Armaturen: Lüftungsgitter, Radio, Handschuhfach, Knöpfe
   for(const z of [-.62,-.18,.18,.62]){put(g,rbox(.03,.1,.16,chrome,.01),.6,.98,z);for(const dy of [-.03,0,.03])put(g,rbox(.035,.012,.15,ink,.002),.585,.98+dy,z)}
   put(g,rbox(.03,.12,.26,flat('#0d1014',{emissive:'#3fd0ff',ei:.5}),.01),.6,.84,0);put(g,rbox(.02,.012,.4,ink,.002),.6,.82,.5);
   for(const z of [-.06,.06])put(g,cylm(.022,.022,.03,chrome,10),.6,.76,z).rotation.z=Math.PI/2;
   // Tür innen: Armlehne, Tasche, Lautsprecher
   put(door,rbox(.6,.06,.1,blk,.02),-.5,1.0,.07);put(door,rbox(.55,.14,.05,blk,.02),-.55,.62,.06);
   const spk=put(door,cylm(.09,.09,.02,ink,16),-.95,.66,.05);spk.rotation.x=Math.PI/2;put(door,rbox(.5,.012,.02,tan,.003),-.55,.86,.045)}
  g.traverse(o=>{if(o.isMesh&&o.material!==glass){o.castShadow=true;o.receiveShadow=true}});
  // Griffpunkte am Kranz, 40° neben oben (wirkt aus Fahrerperspektive wie 10 und 2 Uhr) (drehen mit dem Lenkrad mit)
  const grip=[1,-1].map(z=>{const o=new THREE.Object3D();o.position.set(0,.184,z*.154);sw.add(o);return o});
  const handle=new THREE.Object3D();handle.position.set(-.85,1.0,.08);door.add(handle);   // Innengriff der Fahrertür (Dutch Reach)
  return {g,door,wheels,steer:sw,grip,handle,seat:{driver:[-.05,-.42],passenger:[-.05,.42]}}}

// ================= Stadt =================
export function buildCity(scene,origin,opts={}){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(opts.seed||7);const I=new THREE.Group();G.add(I);const inst=Inst();
  const day=skyDome(G,{R:600,seed:31,clouds:18,sun:[.58,.16],zen:'#3a7fd8',mid:'#7ab2ee',hor:'#dcecf8'});
  const night=skyDome(G,{R:600,seed:32,clouds:0,sun:[.5,.95],zen:'#070b22',mid:'#141c48',hor:'#3a3468'});night.visible=false;
  horizon(G,{R:300,seed:33,hills:true,layers:[['#8aa6c2',1.6,1],['#a8bed4',1.2,1.1]]});
  // Boden, Straßen
  const asp=asphaltMat(5).clone();asp.color.setScalar(1.45);put(G,new THREE.Mesh(new THREE.PlaneGeometry(900,900).rotateX(-Math.PI/2),flat('#8a8c90',{rough:1})),0,-.02,0).receiveShadow=true;
  for(const c of [-S,0,S]){const a=new THREE.Mesh(boxUV(new THREE.PlaneGeometry(260,RD*2).rotateX(-Math.PI/2)),asp);a.position.set(0,0,c);a.receiveShadow=true;G.add(a);
    const b=new THREE.Mesh(boxUV(new THREE.PlaneGeometry(RD*2,260).rotateX(-Math.PI/2)),asp);b.position.set(c,.001,0);b.receiveShadow=true;G.add(b)}
  // Markierungen: doppelte gelbe Mittellinie, weiße Strichlinien, Zebrastreifen, Haltelinien
  for(const c of [-S,0,S])for(const along of ['x','z']){for(let k=-130;k<130;k+=1){const inX=[-S,0,S].some(q=>Math.abs(k-q)<RD+3.2);if(inX)continue;
      if(along==='x'){for(const o of [-.12,.12])inst.add(M.yellow,k+.5,.012,c+o,1,.01,.1);if(k%6===0)for(const o of [-3,3])inst.add(M.white,k+1.5,.012,c+o,3,.01,.12)}
      else{for(const o of [-.12,.12])inst.add(M.yellow,c+o,.012,k+.5,.1,.01,1);if(k%6===0)for(const o of [-3,3])inst.add(M.white,c+o,.012,k+1.5,.12,.01,3)}}}
  for(const cx of [-S,0,S])for(const cz of [-S,0,S]){for(let k=-5;k<=5;k++){for(const sd of [-1,1]){inst.add(M.white,cx+k*1.05,.013,cz+sd*(RD+1.6),.55,.01,2.6);inst.add(M.white,cx+sd*(RD+1.6),.013,cz+k*1.05,2.6,.01,.55)}}
    for(const sd of [-1,1]){inst.add(M.white,cx+sd*(RD+3.3),.013,cz+sd*RD/2,.3,.01,RD);inst.add(M.white,cx-sd*RD/2,.013,cz+sd*(RD+3.3),RD,.01,.3)}}
  // Radweg (opts.bikeLane, Dutch Reach 21.12.2026): Hauptstraße z 2.7..3.6 zwischen Verkehr (1.7) und Parkspur (4.8), grün, weiße Linie, Rad-Symbole
  if(opts.bikeLane){const gM=flat('#3f9a5a',{rough:.85});const cv=document.createElement('canvas');cv.width=cv.height=256;const x=cv.getContext('2d');
    x.strokeStyle='#f1f0ea';x.lineWidth=14;x.lineCap='round';for(const cx of [70,186]){x.beginPath();x.arc(cx,160,46,0,Math.PI*2);x.stroke()}
    x.beginPath();x.moveTo(70,160);x.lineTo(110,90);x.lineTo(170,90);x.lineTo(186,160);x.moveTo(110,90);x.lineTo(128,160);x.lineTo(170,90);x.moveTo(100,70);x.lineTo(124,70);x.moveTo(170,90);x.lineTo(162,62);x.lineTo(182,58);x.stroke();
    const sym=new THREE.MeshStandardMaterial({map:new THREE.CanvasTexture(cv),transparent:true,roughness:.7,depthWrite:false});sym.map.colorSpace=THREE.SRGBColorSpace;
    for(let k=-130;k<130;k+=1){if([-S,0,S].some(q=>Math.abs(k-q)<RD+3.2))continue;inst.add(gM,k+.5,.011,3.15,1,.01,.9);inst.add(M.white,k+.5,.013,2.62,1,.01,.1)}
    // Türzonen-Puffer (schraffiert) zwischen Radweg und Parkspur, Flicken, Risse, Gullydeckel: kein glatter Asphalt im unteren Bilddrittel (Regel 14)
    const patch=flat('#4a4d55',{rough:1}),crack=flat('#22242a',{rough:1}),lid=flat('#5a5048',{rough:.7,metal:.3});
    for(let k=-130;k<130;k+=.55){if([-S,0,S].some(q=>Math.abs(k-q)<RD+3.2))continue;inst.add(M.white,k,.012,3.78,.07,.01,.44,.75)}
    for(const z of [3.6,3.96])for(let k=-130;k<130;k+=1){if([-S,0,S].some(q=>Math.abs(k-q)<RD+3.2))continue;inst.add(M.white,k+.5,.013,z,1,.01,.05)}
    const pr=rng(77);for(let k=0;k<60;k++){const x=8+pr()*36,z=-5.5+pr()*10.5;if(Math.abs(z-3.15)<.6)continue;inst.add(patch,x,.006,z,.6+pr()*1.6,.01,.4+pr()*1.1,pr()*3)}
    for(let k=0;k<90;k++){const x=8+pr()*36,z=-5.6+pr()*11,l=.3+pr()*.9;inst.add(crack,x,.009,z,l,.01,.035,pr()*3)}
    for(const [x,z] of [[19.5,-.9],[28.5,1.1],[33,-3.2],[14,2.0]]){const m=cylm(.38,.38,.02,lid,20);m.position.set(x,.012,z);G.add(m);for(let j=-2;j<=2;j++)inst.add(crack,x,.024,z+j*.12,.6-Math.abs(j)*.12,.01,.03)}
    for(let k=-126;k<130;k+=9){if([-S,0,S].some(q=>Math.abs(k-q)<RD+4))continue;const p=new THREE.Mesh(new THREE.PlaneGeometry(1.1,1.1).rotateX(-Math.PI/2).rotateY(Math.PI/2),sym);p.position.set(k,.016,3.15);p.receiveShadow=true;G.add(p)}}
  // Blöcke: Gehweg-Platte + Häuserreihen + Hof-Füllung
  const walkM=stoneMat({base:'#d6d1c6',seed:51,tile:1.5,cols:2,rows:2}),curbM=flat('#bdb8ae',{rough:.8});
  const BL=[-1.5,-.5,.5,1.5].map(k=>k*S);let pal=0;const ZONES=[];
  for(const bx of BL)for(const bz of BL){const half=S/2-RD;const slab=new THREE.Mesh(boxUV(new THREE.BoxGeometry(half*2,SL,half*2)),walkM);slab.position.set(bx,SL/2,bz);slab.receiveShadow=true;slab.castShadow=false;G.add(slab);
    for(const sd of [-1,1]){inst.add(curbM,bx,SL/2,bz+sd*(half-.12),half*2,SL+.01,.25);inst.add(curbM,bx+sd*(half-.12),SL/2,bz,.25,SL+.01,half*2)}
    const near=Math.abs(bx)<S&&Math.abs(bz)<S,far=Math.max(Math.abs(bx),Math.abs(bz))>S;const down=bz<-S&&Math.abs(bx)<S*1.2;   // Innenstadt hinten (Hochhäuser)
    const zone=S/2-WK;const bd=12;
    const faces=[[new THREE.Vector3(0,0,1),new THREE.Vector3(bx,0,bz+zone),zone],[new THREE.Vector3(0,0,-1),new THREE.Vector3(bx,0,bz-zone),zone],[new THREE.Vector3(1,0,0),new THREE.Vector3(bx+zone,0,bz),zone-bd],[new THREE.Vector3(-1,0,0),new THREE.Vector3(bx-zone,0,bz),zone-bd]];
    if(down){let th=0;for(const [dx,dz,h] of [[-6,-5,38+r()*20],[7,6,26+r()*16],[8,-8,52+r()*24]]){const w=9+r()*5;tower(G,inst,r,bx+dx,bz+dz,w,h);th=Math.max(th,h)}ZONES.push([bx,bz,S/2-WK+.6,th+5]);continue}
    let maxH=0;for(const [n,base,ext] of faces){let u=-ext;while(u<ext-1){let bw=Math.min(ext-u,6.5+r()*6);if(ext-u-bw<4)bw=ext-u;
        const fl=3+Math.floor(r()*(far?4:5));const main=Math.abs(n.z)>.5;
        maxH=Math.max(maxH,house(I,inst,r,{base,n,u:u+bw/2,bw,bd,fl,shop:main||r()<.4,pal:pal++,lit:opts.night,fire:r()<.35,near}));u+=bw}}
    ZONES.push([bx,bz,S/2-WK+.6,SL+maxH+6]);   // Schutzzone bis über Dach + Wassertank
    const inner=(zone-bd)*2;if(inner>0){const f=new THREE.Mesh(BOX,M.roof);f.scale.set(inner,5,inner);f.position.set(bx,SL+2.5,bz);f.receiveShadow=true;G.add(f)}}
  // Straßenmöbel (nur im Nahbereich ausführlich): Laternen, Bäume, Hydranten, Mülleimer, Ampeln
  const LAMPS=[];const lampHead=new THREE.MeshStandardMaterial({color:'#fff4d0',emissive:'#ffdf9a',emissiveIntensity:.2});
  for(const c of [-S,0,S])for(let k=-100;k<=100;k+=18){if([-S,0,S].some(q=>Math.abs(k-q)<12))continue;
    for(const sd of [-1,1]){for(const [x,z,ry] of [[k,c+sd*(RD+.6),sd>0?Math.PI:0],[c+sd*(RD+.6),k,sd>0?-Math.PI/2:Math.PI/2]]){const g=new THREE.Group();g.position.set(x,SL,z);g.rotation.y=ry;G.add(g);
      put(g,cylm(.07,.1,6.2,M.pole,8),0,3.1,0);const a=cylm(.045,.045,1.6,M.pole,6);a.rotation.x=Math.PI/2;a.position.set(0,6.1,.75);g.add(a);const h=put(g,rbox(.36,.16,.62,M.pole,.05),0,6.02,1.45);
      const bulb=new THREE.Mesh(new THREE.BoxGeometry(.28,.04,.5),lampHead);bulb.position.set(0,5.93,1.45);g.add(bulb);LAMPS.push(g)}}}
  const nearZ=[[RD+2.6,1],[-(RD+2.6),-1]];
  for(const [z,sd] of nearZ)for(let i=0;i<=10;i++){const x=-45+i*9;if(Math.abs(x)<12)continue;if(i%2===0)tree(G,x,z,{y:SL,s:1.5,seed:70+x+sd});else if(r()<.4)hydrant(G,x+2,z*.98);else trashCan(G,x+1.5,z)}
  for(const [z,sd] of nearZ)for(let i=0;i<=10;i++){const x=-45+i*9;if(Math.abs(x)<12||i%2===0)continue;const b=new THREE.Group();b.position.set(x,SL,z+sd*1.4);b.rotation.y=sd>0?Math.PI:0;G.add(b);
    put(b,rbox(1.6,.08,.45,M.wood,.02),0,.48,0);put(b,rbox(1.6,.4,.06,M.wood,.02),0,.75,.22);for(const s2 of [-.7,.7])put(b,rbox(.06,.48,.45,M.iron,.01),s2,.24,0)}
  const SIG=[];for(const [x,z,ry] of [[RD+.8,RD+.8,Math.PI/2],[-RD-.8,-RD-.8,-Math.PI/2],[-RD-.8,RD+.8,Math.PI],[RD+.8,-RD-.8,0]]){const h=signalPole(G,x,z,ry);SIG.push({h,main:Math.abs(Math.sin(ry))>.5})}
  // Autos: geparkt (Bordsteinspur), Verkehr (Hauptstraße), Heldenauto
  const COLS=['#5b7fa8','#a8483d','#3f6f4f','#e0e0e4','#2f3238','#c9a24a','#7a5aa0','#3fa39a','#f4c430','#d8d4cc'];const PARK=[];
  for(const c of [-S,0,S])for(let x=-90;x<90;x+=5.6+r()*3){if([-S,0,S].some(q=>Math.abs(x-q)<RD+5))continue;if(c===0&&x>15&&x<33)continue;
    for(const sd of [-1,1])if(r()<(c===0?.55:.22)){const col=COLS[Math.floor(r()*COLS.length)];PARK.push(car(G,x,c+sd*(RD-1.2),{kind:col==='#f4c430'?'taxi':'sedan',col,ry:sd>0?0:Math.PI}).g)}}
  for(const c of [-S,S])for(let z=-90;z<90;z+=6+r()*4){if([-S,0,S].some(q=>Math.abs(z-q)<RD+5))continue;if(r()<.22){const col=COLS[Math.floor(r()*COLS.length)];PARK.push(car(G,c+(r()<.5?-1:1)*(RD-1.2),z,{kind:'sedan',col,ry:Math.PI/2}).g)}}
  const TRAF=[];for(let k=0;k<12;k++){const lane=k%2?-1.7:1.7,dir=lane>0?1:-1;const col=COLS[(k*3)%COLS.length];const c=car(G,0,lane,{kind:col==='#f4c430'?'taxi':'sedan',col,ry:dir>0?0:Math.PI});TRAF.push({g:c.g,x0:-110+k*19+r()*6,v:(8+r()*4)*dir})}
  const HC=heroCar(G,{col:opts.heroCol||'#c62f2f'});
  const SP=streetProps(G,HC);
  inst.build(I);
  // Ferne Skyline (Luftbilder, Blick die Straße hinunter)
  const sr=rng(9);for(let i=0;i<70;i++){const a=sr()*Math.PI*2,d=170+sr()*80,h=20+sr()*sr()*90,w=10+sr()*14;const m=new THREE.Mesh(BOX,flat(['#9fb0c4','#b8c4d4','#aab6c8','#c9c2b4'][i%4],{rough:.8}));m.scale.set(w,h,w);m.position.set(Math.sin(a)*d,h/2,Math.cos(a)*d);m.userData.noAO=true;G.add(m)}
  G.traverse(o=>{if(o.isMesh&&o.castShadow===undefined)o.castShadow=true});
  const sun={toLight:[.55,.78,.42]};
  // Kamera-Schutz: liegt die Kamera in einem Häuserblock, rückt sie auf der Linie zum Blickpunkt heraus (Regel: Kamera nie in Wänden)
  const inBlock=p=>ZONES.some(([x,z,h,y])=>Math.abs(p.x-x)<h&&Math.abs(p.z-z)<h&&p.y<y);
  function camSafe(p,l){if(!inBlock(p))return false;const d=l.clone().sub(p);const L=d.length();d.normalize();for(let k=0;k<L;k+=.25){p.addScaledVector(d,.25);if(!inBlock(p))break}return true}
  return {G,origin,outdoor:true,R:300,hero:HC,camSafe,grips:{wheel:HC.grip,handle:[HC.handle],handleFar:Object.assign([HC.handle],{far:true})},
    fog:{'exterior-sunny':[0xcfdff0,70,330],'golden-hour':[0xf0c8a0,60,300],'night-street':[0x141a38,40,260]},
    far:900,
    lighting:{'exterior-sunny':{...sun,center:[8,0,6],extent:26,dist:40,far:90,mapSize:4096},
      'exterior-sunny@wide':{...sun,center:[0,0,-10],extent:130,dist:200,far:420,mapSize:4096},
      'golden-hour':{toLight:[.8,.35,.3],center:[8,0,6],extent:30,dist:50,far:120,mapSize:4096},
      'night-street':{toLight:[-.3,.8,.5],center:[8,0,6],extent:26,dist:40,far:90,keyI:.6,
        practicals:[[ -9.5,8.6],[8.5,8.6],[26.5,8.6],[8.5,-8.6],[-9.5,-8.6]].map(([x,z])=>({pos:[x,5.7,z],color:'#ffcf8a',intensity:26,distance:16,decay:1.4}))}},
    apply(o,t,preset,cam,lt){
      // pullOut 0..1: Heldenauto schert aus der Parkreihe auf die Fahrspur (z 1,7), Nase dreht dabei kurz zur Spur
      if(o.pullOut!=null){const p=Math.min(1,Math.max(0,o.pullOut)),z0=o.heroZ??RD-1.6,e=p*p*(3-2*p);o={...o,heroZ:z0+(1.7-z0)*e,heroYaw:(o.heroYaw??0)+24*Math.sin(Math.PI*p)}}
      SP.apply(o,t);
      const nt=preset.startsWith('night');day.visible=!nt;night.visible=nt;lampHead.emissiveIntensity=nt?2.2:.15;
      const tr=o.traffic!==false;TRAF.forEach(e=>{e.g.visible=tr;let x=e.x0+t*e.v;x=((x+120)%240+240)%240-120;e.g.position.x=x;if(Math.abs(x-(o.heroX??CITY.HERO.x))<5&&Math.abs(e.g.position.z-(o.heroZ??RD-1.7))<1.5)e.g.visible=false;
        if(cam&&Math.hypot(x+origin.x-cam.position.x,e.g.position.z+origin.z-cam.position.z)<4.5&&cam.position.y<3)e.g.visible=false});   // nie durch die Linse fahren
      PARK.forEach(g=>g.visible=o.parked!==false);
      const sg=o.signal||'green';SIG.forEach(({h,main})=>{const st=main?sg:(sg==='green'?'red':'green');h.forEach(L=>L.forEach((m,i)=>m.emissiveIntensity=(['red','yellow','green'][i]===st)?2.6:0))});
      const H=HC;H.g.visible=o.heroCar!==false;H.g.position.set(o.heroX??CITY.HERO.x,0,o.heroZ??RD-1.6);H.g.rotation.y=(o.heroYaw??0)*Math.PI/180;H.door.rotation.y=-(o.door||0)*1.15;
      const spin=(o.heroSpin??o.heroX??0)/.36;H.wheels.forEach(w=>w.rotation.z=-spin);H.steer.rotation.x=o.steer||0}};
}

// Hochhaus mit Glasfassade (Textur), Lisenen und Krone
const CW=tex(256,512,(x,W,H)=>{x.fillStyle='#3a5878';x.fillRect(0,0,W,H);for(let j=0;j<16;j++)for(let i=0;i<4;i++){const g=x.createLinearGradient(0,j*32,0,j*32+26);g.addColorStop(0,'#7fa6c8');g.addColorStop(1,'#2f4a68');x.fillStyle=g;x.fillRect(i*64+5,j*32+4,54,24)}},{repeat:[1,1]});
function tower(G,inst,r,x,z,w,h){const t=CW.clone();t.needsUpdate=true;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(w/6,h/12);
  const m=new THREE.Mesh(BOX,new THREE.MeshStandardMaterial({map:t,roughness:.25,metalness:.35}));m.scale.set(w,h,w);m.position.set(x,SL+h/2,z);m.castShadow=m.receiveShadow=true;G.add(m);
  for(let k=0;k<=4;k++)for(const sd of [-1,1]){inst.add(M.trim,x-w/2+k*w/4,SL+h/2,z+sd*(w/2+.1),.3,h,.25);inst.add(M.trim,x+sd*(w/2+.1),SL+h/2,z-w/2+k*w/4,.25,h,.3)}
  inst.add(M.trim,x,SL+h+.6,z,w+.6,1.2,w+.6);inst.add(M.trimDark,x,SL+h+2.2,z,w*.6,2.2,w*.6);inst.add(M.trim,x,SL+3,z,w+.8,6,w+.8)}
