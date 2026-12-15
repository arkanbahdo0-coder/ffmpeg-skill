// Set: Tremont House innen (eigene Gestaltung, Look „Spielzeugwelt“). Mittelpunkt: Frühstückstisch am Fenster.
// Links (x<-2.4) die Rezeption mit Schlüsselbrett, Klingel und Gästebuch; hinten (z=-3.2) drei hohe Fenster, durch die man die Straße sieht.
// Zustände (o): sink 0..1 (die Straße draußen sinkt relativ zum Fenster = Hotel steigt), jiggle (Tassen zittern leicht), diners (Gäste an den Tischen)
import * as THREE from 'three';
import {boxUV,skyDome,brickMat,plankMat,stoneMat,flat,rbox,put,cylm,signPlane,houseRow,crowd,lamp,tree} from '../world.js';
import {rng,tex} from '../painted.js';
export const TR={W:9,D:6.4,H:3.4,BZ:-3.2};

export function buildTremont(scene,origin,opts={}){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(1862);
  const {W,D,H,BZ}=TR;
  // Boden: Dielen, Teppich
  const floor=rbox(W,.1,D,plankMat({base:'#b07a4a',seed:31,planks:9,tile:1.8}),.01);put(G,floor,0,-.05,BZ+D/2);
  const rugT=tex(512,512,(x,w,h)=>{x.fillStyle='#a83a3a';x.fillRect(0,0,w,h);x.strokeStyle='#e9c46a';x.lineWidth=14;x.strokeRect(24,24,w-48,h-48);x.lineWidth=5;x.strokeRect(50,50,w-100,h-100);
    x.fillStyle='#8a2e33';for(let i=0;i<6;i++)for(let j=0;j<6;j++){x.beginPath();x.arc(90+i*66,90+j*66,14,0,7);x.fill()}});
  const rug=new THREE.Mesh(new THREE.PlaneGeometry(4.2,3),new THREE.MeshStandardMaterial({map:rugT,roughness:.95}));rug.rotation.x=-Math.PI/2;rug.position.set(.8,.006,-1.1);rug.receiveShadow=true;G.add(rug);
  // Wände: Tapete oben, Holzvertäfelung unten
  const wallT=tex(512,512,(x,w,h)=>{x.fillStyle='#e8d9b5';x.fillRect(0,0,w,h);x.fillStyle='#dcc89c';for(let i=0;i<8;i++)x.fillRect(i*64+24,0,16,h);
    x.fillStyle='#c9ae7a';for(let i=0;i<8;i++)for(let j=0;j<8;j++){x.beginPath();x.ellipse(i*64+32,j*64+32+(i%2)*32,6,9,0,0,7);x.fill()}},{repeat:[W/1.2,H/1.2]});
  const wallM=new THREE.MeshStandardMaterial({map:wallT,roughness:.9});
  const wain=plankMat({base:'#7a4a2c',seed:32,planks:14,vertical:true,tile:2});
  const back=new THREE.Group();G.add(back);
  // Rückwand mit drei Fensteröffnungen (aus Stücken gebaut)
  const winX=[-.6,1.9,4.2],ww=1.3,wy0=.9,wy1=2.75;
  const pieces=[[-W/2,winX[0]-ww/2],[winX[0]+ww/2,winX[1]-ww/2],[winX[1]+ww/2,winX[2]-ww/2],[winX[2]+ww/2,W/2]];
  for(const [a,b] of pieces){if(b-a<.01)continue;put(back,new THREE.Mesh(boxUV(new THREE.BoxGeometry(b-a,H,.2)),wallM),(a+b)/2,H/2,BZ-.1)}
  for(const x of winX){put(back,new THREE.Mesh(boxUV(new THREE.BoxGeometry(ww,wy0,.2)),wallM),x,wy0/2,BZ-.1);put(back,new THREE.Mesh(boxUV(new THREE.BoxGeometry(ww,H-wy1,.2)),wallM),x,(H+wy1)/2,BZ-.1);
    const fr=flat('#f4efe6',{rough:.6});
    for(const [w,h,xx,yy] of [[ww+.16,.12,0,wy0],[ww+.16,.12,0,wy1],[.1,wy1-wy0,-ww/2,(wy0+wy1)/2],[.1,wy1-wy0,ww/2,(wy0+wy1)/2],[.06,wy1-wy0,0,(wy0+wy1)/2],[ww,.06,0,(wy0+wy1)/2+.3]])put(back,rbox(w,h,.14,fr,.015),x+xx,yy,BZ+.02);
    // Vorhänge
    for(const sd of [-1,1]){const c=rbox(.32,wy1-wy0+.5,.1,flat('#5f8f6a',{rough:.95}),.04);put(back,c,x+sd*(ww/2+.12),(wy0+wy1)/2+.1,BZ+.12)}
    put(back,rbox(ww+.9,.12,.16,flat('#d9b54a',{rough:.4,metal:.5}),.03),x,wy1+.35,BZ+.12)}
  // Glas (leicht spiegelnd)
  const glass=new THREE.MeshStandardMaterial({color:'#dff2ff',transparent:true,opacity:.12,roughness:.05,metalness:.0,depthWrite:false});
  for(const x of winX){const g=new THREE.Mesh(new THREE.PlaneGeometry(ww,wy1-wy0),glass);g.position.set(x,(wy0+wy1)/2,BZ-.02);g.userData.noAO=true;back.add(g)}
  put(back,rbox(W,1.0,.06,wain,.01),0,.5,BZ+.01);put(back,rbox(W,.08,.1,flat('#5a3420'),.01),0,1.02,BZ+.04);
  // Seitenwände
  for(const sd of [-1,1]){put(G,new THREE.Mesh(boxUV(new THREE.BoxGeometry(.2,H,D)),wallM),sd*(W/2+.1),H/2,BZ+D/2);put(G,rbox(.06,1.0,D,wain,.01),sd*(W/2-.02),.5,BZ+D/2)}
  // Decke mit Stuckleiste, Kronleuchter
  put(G,new THREE.Mesh(new THREE.BoxGeometry(W+.4,.2,D),flat('#f2e8d6',{rough:.9})),0,H+.1,BZ+D/2);put(G,rbox(W,.16,.2,flat('#efe2c6'),.03),0,H-.08,BZ+.1);
  const chand=new THREE.Group();chand.position.set(.8,H-.9,-1.0);G.add(chand);put(chand,cylm(.01,.01,.9,flat('#c9a14a',{metal:.6,rough:.35})),0,.45,0);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.38,.025,8,30),flat('#d9b54a',{metal:.6,rough:.35}));ring.rotation.x=Math.PI/2;chand.add(ring);
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2;const b=new THREE.Mesh(new THREE.SphereGeometry(.05,10,8),new THREE.MeshBasicMaterial({color:'#fff1c8',toneMapped:false}));b.position.set(Math.cos(a)*.38,.08,Math.sin(a)*.38);chand.add(b)}
  // Bilder an der Wand (Landschaften, eigene Motive)
  for(const [x,y,col] of [[-3.3,2.2,'#7fb3d5'],[3.05,2.4,'#9ccf8a']]){const pT=tex(256,192,(c,w,h)=>{c.fillStyle=col;c.fillRect(0,0,w,h);c.fillStyle='#e9e2c8';c.beginPath();c.arc(w*.7,h*.3,18,0,7);c.fill();
      c.fillStyle='#5f8f6a';c.beginPath();c.moveTo(0,h);c.lineTo(w*.3,h*.45);c.lineTo(w*.55,h*.8);c.lineTo(w*.8,h*.5);c.lineTo(w,h);c.fill()});
    put(G,rbox(.82,.66,.05,flat('#c9a14a',{metal:.5,rough:.4}),.02),x,y,BZ+.06);const p=new THREE.Mesh(new THREE.PlaneGeometry(.68,.52),new THREE.MeshStandardMaterial({map:pT,roughness:.8}));p.position.set(x,y,BZ+.09);G.add(p)}
  // Tische mit Tischdecken, Tassen, Tellern; Stühle
  const cloth=flat('#f6f1e6',{rough:.95});const wood=flat('#6e4428',{rough:.6});const cupM=flat('#ffffff',{rough:.35});const plateM=flat('#f2efe8',{rough:.35});
  const TABLES=[[.8,-1.9],[3.2,-1.6],[-1.4,-1.3],[2.0,.4]];const CUPS=[];
  for(const [tx,tz] of TABLES){const t=new THREE.Group();t.position.set(tx,0,tz);G.add(t);
    put(t,cylm(.55,.55,.04,cloth,32),0,.76,0);put(t,cylm(.6,.6,.28,cloth,32),0,.63,0).scale.set(1,1,1);put(t,cylm(.05,.07,.5,wood,10),0,.25,0);put(t,cylm(.28,.28,.03,wood,16),0,.015,0);
    for(const [dx,dz] of [[-.22,.12],[.22,-.12]]){const p=cylm(.13,.1,.02,plateM,24);put(t,p,dx,.79,dz);const c=new THREE.Group();c.position.set(dx+.12,.8,dz+.02);t.add(c);
      put(c,cylm(.045,.035,.08,cupM,16),0,.04,0);const h=new THREE.Mesh(new THREE.TorusGeometry(.025,.008,6,12),cupM);h.position.set(.05,.045,0);c.add(h);
      const cof=new THREE.Mesh(new THREE.CircleGeometry(.04,16),flat('#6b3f22',{rough:.3}));cof.rotation.x=-Math.PI/2;cof.position.y=.075;c.add(cof);CUPS.push({c,cof,ph:r()*6})}
    put(t,cylm(.04,.05,.14,flat('#e9c46a',{rough:.4,metal:.3}),10),0,.86,0);   // Kerzenhalter/Vase
    const fl=new THREE.Mesh(new THREE.SphereGeometry(.06,10,8),flat('#e2574c'));fl.position.set(0,.97,0);t.add(fl);
    for(const a of [0,Math.PI*.5,Math.PI,Math.PI*1.5]){const ch=new THREE.Group();ch.position.set(Math.sin(a)*.8,0,Math.cos(a)*.8);ch.rotation.y=a+Math.PI;t.add(ch);
      put(ch,rbox(.42,.06,.42,wood,.02),0,.46,0);put(ch,rbox(.42,.55,.06,wood,.02),0,.75,-.19);for(const [lx,lz] of [[-.17,-.17],[.17,-.17],[-.17,.17],[.17,.17]])put(ch,cylm(.02,.02,.44,wood,6),lx,.22,lz)}}
  // Rezeption links: Theke, Schlüsselbrett, Klingel, Gästebuch, Schild
  const desk=new THREE.Group();desk.position.set(-3.4,0,.6);desk.rotation.y=Math.PI/2;G.add(desk);
  put(desk,rbox(2.6,1.05,.7,plankMat({base:'#8a5432',seed:33,planks:4,tile:1.2}),.03),0,.525,0);put(desk,rbox(2.8,.08,.85,flat('#5a3420',{rough:.5}),.02),0,1.09,0);
  const bell=new THREE.Group();bell.position.set(.7,1.13,.12);desk.add(bell);put(bell,cylm(.07,.08,.02,flat('#3a2a22')),0,.01,0);
  const dome=new THREE.Mesh(new THREE.SphereGeometry(.065,16,10,0,Math.PI*2,0,Math.PI/2),flat('#e0b84a',{metal:.7,rough:.25}));dome.position.y=.02;bell.add(dome);
  const book=rbox(.42,.06,.3,flat('#7a2a2a',{rough:.6}),.01);put(desk,book,-.4,1.16,.1);const pg=rbox(.4,.02,.28,flat('#f4efe6'),.005);put(desk,pg,-.4,1.2,.1);
  const rack=new THREE.Group();rack.position.set(-4.4,1.6,.6);rack.rotation.y=Math.PI/2;G.add(rack);put(rack,rbox(1.8,1.1,.08,flat('#6e4428'),.02),0,0,0);
  for(let i=0;i<6;i++)for(let j=0;j<3;j++){put(rack,cylm(.012,.012,.08,flat('#d9b54a',{metal:.6,rough:.3}),6),-.75+i*.3,.3-j*.32,.06).rotation.x=Math.PI/2;
    if(r()<.7){const k=rbox(.05,.14,.02,flat(['#d9b54a','#c9342b','#3f8fd2'][j],{rough:.5}),.005);put(rack,k,-.75+i*.3,.2-j*.32,.08)}}
  const dsign=signPlane([['FRONT DESK',.5,.6]],{w:1.4,h:.32,bg:'#22344d',fg:'#f6e7c8',border:'#d9b54a'});dsign.position.set(-4.45,2.45,.6);dsign.rotation.y=Math.PI/2;G.add(dsign);
  // Pflanzen, Garderobe
  for(const [x,z] of [[-4.0,-2.6],[4.2,1.6]]){put(G,cylm(.2,.15,.4,flat('#c46a4a'),16),x,.2,z);const b=new THREE.Mesh(new THREE.IcosahedronGeometry(.42,1),flat('#5aa469',{rough:.9}));b.position.set(x,.75,z);b.scale.y=1.3;b.castShadow=true;G.add(b)}
  // ---- Außen hinter den Fenstern: Straße mit Häusern, sinkt mit „sink“ ----
  const OUT=new THREE.Group();G.add(OUT);
  skyDome(OUT,{R:60,seed:23,clouds:10});
  const street=new THREE.Group();OUT.add(street);
  const gr=new THREE.Mesh(boxUV(new THREE.PlaneGeometry(80,30).rotateX(-Math.PI/2)),new THREE.MeshStandardMaterial({color:'#b89a74',roughness:.95}));gr.position.set(0,0,BZ-14);gr.receiveShadow=true;street.add(gr);
  houseRow(street,{x0:-26,x1:26,z:BZ-11,face:1,seed:61,minF:2,maxF:3,signs:['DRY GOODS','BAKERY','HATS','PRINTER','BOOTS','GROCER','CLOCKS','SEEDS','TEA','BOOKS']});
  for(let x=-20;x<=20;x+=6.5)lamp(street,x,BZ-8);tree(street,-9,BZ-9.5,{seed:3});tree(street,7,BZ-9.5,{seed:4});
  const spots=[];for(let i=0;i<10;i++)spots.push([-8+i*1.7+r()*.5,BZ-6-r()*2.5,r()*6,{}]);const PASS=crowd(street,spots,{seed:63,hats:.6,flat:true});
  // Gäste an den Tischen (namenlos, gedämpft, sitzend = Körper tiefer)
  const dSpots=[[3.2+.0,-1.6-.75,0,{y:.25}],[3.2-.75,-1.6,Math.PI/2,{y:.25}],[-1.4,-1.3-.75,0,{y:.25}],[-1.4+.75,-1.3,-Math.PI/2,{y:.25}],[2.0+.75,.4,-Math.PI/2,{y:.25}],[2.0,.4+.75,Math.PI,{y:.25}]];
  const DIN=crowd(G,dSpots,{seed:64,hats:.3,face:0,flat:true,kind:'guests'});const dinG=new THREE.Group();G.add(dinG);DIN.list.forEach(e=>dinG.attach(e.g));DIN.list.forEach(e=>e.legs.forEach(l=>l.visible=false));
  G.traverse(o=>{if(o.isMesh&&!o.material.userData?.sky&&o.castShadow===undefined)o.castShadow=true});
  const lighting={'toy-interior':{toLight:[.25,.75,-1],center:[0.5,1,-1.2],extent:6,fillPos:[1.0,2.8,2.4],fillI:3.2,fillD:12,ambI:1.25,
      practicals:[{pos:[.8,H-.85,-1.0],color:'#ffd9a0',intensity:2.2,distance:6}]}};
  return {G,origin,outdoor:false,R:TR,
    fog:{'toy-interior':[0xe8dcc4,20,80]},
    lighting,
    apply(o,t){const s=o.sink??0;street.position.y=-s*1.8;   // 6 ft ≈ 1,8 m
      dinG.visible=o.diners!==false;DIN.update(t);PASS.update(t);
      const j=o.jiggle?1:0;CUPS.forEach(C=>{const k=j*Math.max(0,Math.sin(t*9+C.ph))*.004;C.c.position.y=.8+k;C.cof.rotation.z=Math.sin(t*3+C.ph)*.2});
      chand.rotation.z=Math.sin(t*1.1)*.012*(1+j*2)}};
}
