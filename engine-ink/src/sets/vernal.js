// Sets für „The Bank That Came by Mail“ (Vernal, Utah, 1916; eigene Gestaltung, Look „Spielzeugwelt“).
// buildVernal: Main Street. Mittelpunkt Nord: Bank of Vernal (Holzbau, Ziegelfront wächst Reihe für Reihe), Süd: Post Office mit Veranda,
//   Aushangbrett, Kistenstapel, Tisch zum Unterschreiben; Berge (Uinta) im Norden.
//   Zustände: bank 0..1 (0 = leeres Grundstück mit Pflöcken, >0 Holzbau + Ziegelreihen bis bank), sign (Bankschild), pile 0..1 (Kisten am Postamt),
//   poster 'parcel'|'rule'|null, crowd (Stadtvolk vor dem Postamt, Blick nach Norden), laugh (Menge hüpft), queue (Schlange mit Kisten), cheer, mailwagon
// buildBrickyard: Ziegelei Salt Lake City. Zustände: packed 0..10 (Ziegel in der offenen Kiste), wrapped 0..1 (Stapel eingewickelter Ziegel),
//   pile 0..1 (Kistenberg), freight (Frachtwagen)
// buildRoute: Bergstrecke. Zustände: trainX (Lok-Position x), wagonU 0..1 (Postwagen auf der Bergstraße), smoke
import * as THREE from 'three';
import {boxUV,skyDome,horizon,brickMat,plankMat,earthMat,stoneMat,flat,rbox,put,cylm,signPlane,lamp,tree,barrel,crate,wagon,pennants,flag,houseRow,window3,crowd,hex} from '../world.js';
import {rng,tex} from '../painted.js';
export const VE={BZ:-6.2,BW:8,BH:5.2,PZ:6.2,PORCH:4.4};

// ---------- gemeinsame Bauteile ----------
function mountains(G,{R=140,seed=7,n=9,arc=[Math.PI*.6,Math.PI*1.4],h=[22,40],snow=true,col='#7d8fa8'}={}){const r=rng(seed);const out=[];
  for(let i=0;i<n;i++){const a=arc[0]+(arc[1]-arc[0])*(i+.5)/n+(r()-.5)*.12;const hh=h[0]+r()*(h[1]-h[0]);const rr=hh*(1.3+r()*.6);
    const geo=new THREE.ConeGeometry(rr,hh,9,6);const p=geo.attributes.position;const cols=[];const c1=new THREE.Color(col),c2=new THREE.Color('#f4f6fa'),c3=new THREE.Color(hex(col,.85));
    for(let k=0;k<p.count;k++){const y=p.getY(k)+hh/2;const ang=Math.atan2(p.getZ(k),p.getX(k));const nz=Math.sin(ang*3+i)*.12+Math.sin(ang*7+i*2)*.06;
      if(y<hh*.98){p.setX(k,p.getX(k)*(1+nz));p.setZ(k,p.getZ(k)*(1+nz))}
      const sn=snow&&y>hh*(.68+Math.sin(ang*5+i)*.06);const c=sn?c2:(Math.sin(ang*4+i)>0?c1:c3);cols.push(c.r,c.g,c.b)}
    geo.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));geo.computeVertexNormals();
    const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,flatShading:true,fog:true}));m.position.set(Math.sin(a)*R,hh/2-2,Math.cos(a)*R);m.userData.noAO=true;G.add(m);out.push(m)}
  return out}
function pine(G,x,z,{s=1,y=0,seed=1}={}){const r=rng(seed);const g=new THREE.Group();put(g,cylm(.08*s,.12*s,.8*s,flat('#6e4a2e')),0,.4*s,0);
  const col=['#3f7a4e','#4a8a55','#386f47'][Math.floor(r()*3)];for(let k=0;k<3;k++){const c=new THREE.Mesh(new THREE.ConeGeometry((.9-k*.22)*s,1.2*s,8),flat(col,{rough:.9}));c.position.y=(1+k*.55)*s;c.castShadow=true;c.receiveShadow=true;g.add(c)}
  g.position.set(x,y,z);G.add(g);return g}
function smokeSprite(){const t=tex(128,128,(x,w,h)=>{const g=x.createRadialGradient(64,64,0,64,64,62);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.6,'rgba(240,240,245,.6)');g.addColorStop(1,'rgba(240,240,245,0)');x.fillStyle=g;x.fillRect(0,0,w,h)});return t}
function smoke(G,pos,{n=8,s=.8,rise=2.2}={}){const t=smokeSprite();const L=[];for(let i=0;i<n;i++){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false,opacity:.8}));m.userData.noAO=true;G.add(m);L.push(m)}
  return {update(tt,on=true){L.forEach((m,i)=>{const k=((tt*.35+i/n)%1);m.visible=on;m.position.set(pos[0]+Math.sin(i*2.1+tt)*.15*k+k*.6,pos[1]+k*rise,pos[2]);m.scale.setScalar(s*(.4+k*1.4));m.material.opacity=.75*(1-k)})},list:L}}
// Kiste (3D) mit Etikett und Briefmarke
let CRATE_M=null;function crateMats(){if(CRATE_M)return CRATE_M;const wood=plankMat({base:'#c99a5e',seed:71,planks:4,tile:.5});
  const lab=tex(256,256,(x,w,h)=>{x.fillStyle='#c99a5e';x.fillRect(0,0,w,h);x.strokeStyle='#8e6638';x.lineWidth=8;for(const y of [70,180]){x.beginPath();x.moveTo(0,y);x.lineTo(w,y);x.stroke()}
    x.fillStyle='#f4ecd8';x.fillRect(22,84,150,80);x.strokeStyle='#2b1d16';x.lineWidth=4;x.strokeRect(22,84,150,80);x.fillStyle='#2b1d16';x.font='800 30px Poppins';x.fillText('BRICKS',34,118);x.font='700 20px Poppins';x.fillText('VERNAL',34,150);
    x.fillStyle='#d14b3c';x.fillRect(186,88,48,58);x.strokeRect(186,88,48,58)});
  const lm=new THREE.MeshStandardMaterial({map:lab,roughness:.85});CRATE_M=[lm,lm,wood,wood,lm,lm];return CRATE_M}
function crateMesh(s=.42){const m=new THREE.Mesh(boxUV(new THREE.BoxGeometry(s,s*.62,s*.62)),crateMats());m.castShadow=true;m.receiveShadow=true;
  // boxUV würde die Etikettentextur verzerren: Standard-UVs für die Seiten zurück
  m.geometry=new THREE.BoxGeometry(s,s*.62,s*.62);return m}
function cratePile(G,x0,z0,{n=60,w=4,d=2,seed=5,ry=0}={}){const r=rng(seed);const L=[];const g=new THREE.Group();g.position.set(x0,0,z0);g.rotation.y=ry;G.add(g);
  const s=.42;const nx=Math.floor(w/s),nz=Math.floor(d/(s*.62));let i=0;
  for(let lay=0;i<n;lay++){const cx=nx-lay,cz=Math.max(1,nz-Math.floor(lay/2));for(let a=0;a<cx&&i<n;a++)for(let b=0;b<cz&&i<n;b++){const m=crateMesh(s);m.position.set(-w/2+s/2+(lay*s/2)+a*s+(r()-.5)*.03,s*.31+lay*s*.62,-d/2+s*.31+b*s*.62+(lay%2)*.05);m.rotation.y=(r()-.5)*.12;g.add(m);L.push(m);i++}}
  return {g,set(k){const c=Math.round(k*L.length);L.forEach((m,j)=>m.visible=j<c)}}}
// Spielzeug-Pferd (eigene einfache Form): Körper, Hals, Kopf, Mähne, 4 Beine mit Gangzyklus
function horse(G,{col='#8a5a3a',mane='#3a2a20'}={}){const g=new THREE.Group();G.add(g);const M=flat(col,{rough:.8}),D=flat(mane,{rough:.9});
  const body=rbox(1.1,.5,.42,M,.18);body.position.y=1.0;g.add(body);const neck=rbox(.28,.6,.3,M,.1);neck.position.set(.55,1.32,0);neck.rotation.z=-.5;g.add(neck);
  const head=rbox(.5,.24,.24,M,.09);head.position.set(.82,1.55,0);head.rotation.z=-.35;g.add(head);const mn=rbox(.1,.5,.08,D,.03);mn.position.set(.5,1.45,0);mn.rotation.z=-.5;g.add(mn);
  for(const sd of [-1,1]){const e=rbox(.06,.14,.06,M,.02);e.position.set(.72,1.72,sd*.08);g.add(e);const ey=new THREE.Mesh(new THREE.SphereGeometry(.035,8,6),flat('#1a1210'));ey.position.set(.92,1.6,sd*.12);g.add(ey)}
  const tail=rbox(.1,.45,.08,D,.03);tail.position.set(-.62,.95,0);tail.rotation.z=.4;g.add(tail);
  const legs=[[.4,.14],[.4,-.14],[-.4,.14],[-.4,-.14]].map(([lx,lz],i)=>{const p=new THREE.Group();p.position.set(lx,.85,lz);g.add(p);const l=cylm(.06,.05,.8,M,8);l.position.y=-.4;p.add(l);const hf=cylm(.07,.07,.08,D,8);hf.position.y=-.8;p.add(hf);return p});
  return {g,walk(t){legs.forEach((p,i)=>p.rotation.z=Math.sin(t*6+(i===0||i===3?0:Math.PI))*.35);body.position.y=1.0+Math.abs(Math.sin(t*6))*.03}}}
// Postwagen (eigener Bau) mit 2 Pferden und Kisten-Ladung
function mailWagon(G,{load=14}={}){const g=new THREE.Group();G.add(g);const w=wagon(g,0,0,{load:null,col:'#5a3a24'});
  const cv=new THREE.Mesh(new THREE.CylinderGeometry(.62,.62,2.0,16,1,true,0,Math.PI),flat('#efe6d0',{rough:.9,side:THREE.DoubleSide}));cv.rotation.z=Math.PI/2;cv.rotation.y=0;cv.position.set(-.1,1.0,0);cv.rotation.set(0,0,Math.PI/2);
  const sign=signPlane([['U.S. MAIL',.55,.55]],{w:1.1,h:.34,bg:'#efe6d0',fg:'#8b1e1e',border:'#8b1e1e'});sign.position.set(-.1,1.05,.56);g.add(sign);
  const cr=[];for(let i=0;i<load;i++){const m=crateMesh(.38);m.position.set(-.85+(i%5)*.38,.86+Math.floor(i/10)*.24,-.25+Math.floor((i%10)/5)*.5);g.add(m);cr.push(m)}
  const H=[horse(g,{col:'#8a5a3a'}),horse(g,{col:'#6e4a32'})];H[0].g.position.set(2.5,0,-.35);H[1].g.position.set(2.5,0,.35);
  const seat=rbox(.5,.08,.9,plankMat({base:'#8a5a36',seed:5}),.02);seat.position.set(1.0,1.1,0);g.add(seat);
  return {g,horses:H,walk(t){H.forEach((h,i)=>h.walk(t+i*.3))}}}
function noticeTex(kind){return tex(512,640,(x,w,h)=>{x.fillStyle='#f6efdc';x.fillRect(0,0,w,h);x.strokeStyle='#8b1e1e';x.lineWidth=14;x.strokeRect(16,16,w-32,h-32);x.textAlign='center';x.fillStyle='#2b1d16';
  const L=kind==='rule'?[['NEW RULE',74,150,'#8b1e1e'],['NO MORE THAN',44,280],['200 LBS',92,380,'#8b1e1e'],['A DAY TO',44,470],['ONE PERSON',52,540]]:
    [['PARCEL',80,140,'#1f3550'],['POST',80,230,'#1f3550'],['UP TO',46,330],['50 LBS',100,440,'#8b1e1e'],['PER PACKAGE',46,530]];
  for(const [s,sz,y,c] of L){x.font=`900 ${sz}px Poppins`;x.fillStyle=c||'#2b1d16';x.fillText(s,w/2,y)}})}

// ================= Vernal Main Street =================
export function buildVernal(scene,origin,opts={}){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(1916);
  skyDome(G,{seed:16,clouds:15,sun:[.58,.2]});
  horizon(G,{R:120,seed:19,hills:true,layers:[['#8fae72',.9,1],['#a9c3a0',.7,1.15],['#bfd0e2',.55,1.3]]});
  mountains(G,{R:150,seed:3,n:11,arc:[Math.PI*.55,Math.PI*1.45],h:[26,48]});
  mountains(G,{R:175,seed:4,n:8,arc:[-Math.PI*.35,Math.PI*.35],h:[16,28],col:'#93a3b8',snow:false});
  const ground=new THREE.Mesh(boxUV(new THREE.PlaneGeometry(260,260).rotateX(-Math.PI/2)),earthMat({base:'#a8b06e',wet:'#97a060',seed:3,tile:10}));ground.position.y=-.06;ground.receiveShadow=true;G.add(ground);
  const town=new THREE.Mesh(boxUV(new THREE.PlaneGeometry(110,40).rotateX(-Math.PI/2)),earthMat({base:'#c4a77c',wet:'#b0936a',seed:4,tile:4}));town.position.y=-.03;town.receiveShadow=true;G.add(town);
  const road=new THREE.Mesh(boxUV(new THREE.PlaneGeometry(110,8).rotateX(-Math.PI/2)),earthMat({base:'#c09c6c',wet:'#a8885e',seed:5,tile:3.5,ruts:true}));road.position.y=.005;road.receiveShadow=true;G.add(road);
  const walkM=plankMat({base:'#b08456',seed:10,planks:10,tile:1.6,seam:.55,seamW:6});
  put(G,rbox(110,.12,2.2,walkM,.01),0,.06,-5.1);put(G,rbox(110,.12,2.2,walkM,.01),0,.06,5.1);
  const PAL=['#c9a06a','#a6744a','#d8c3a0','#8fa0a6','#b98a5a','#c46a4a','#9c5a3a'];
  houseRow(G,{x0:-55,x1:-5.2,z:-6.2,face:1,seed:31,minF:1,maxF:2,floorH:2.6,pal:PAL,plankOpt:{planks:14,tile:1.4,seam:.5,seamW:7},signs:['GENERAL STORE','HARDWARE','HOTEL','DRUGS','BARBER','LIVERY','FEED','SADDLES','BAKERY','DRY GOODS','LAND OFFICE','TINSMITH']});
  houseRow(G,{x0:5.2,x1:55,z:-6.2,face:1,seed:32,minF:1,maxF:2,floorH:2.6,pal:PAL,plankOpt:{planks:14,tile:1.4,seam:.5,seamW:7},signs:['NEWS','BOOTS','GROCER','CAFE','TAILOR','LUMBER','HATS','SEEDS','WAGONS','DENTIST','CLOCKS']});
  houseRow(G,{x0:-55,x1:-4.2,z:6.2,face:-1,seed:33,minF:1,maxF:2,floorH:2.6,pal:PAL,plankOpt:{planks:14,tile:1.4,seam:.5,seamW:7},signs:['TELEGRAPH','MEAT MARKET','JAIL','COURT HOUSE','SCHOOL','BLACKSMITH','CANDY','PHOTOS','INN','SHOES','COFFEE','PAINT']});
  houseRow(G,{x0:4.2,x1:55,z:6.2,face:-1,seed:34,minF:1,maxF:2,floorH:2.6,pal:PAL,plankOpt:{planks:14,tile:1.4,seam:.5,seamW:7},signs:['BOOKS','CHEMIST','QUILTS','FURS','LAMPS','CHINA','TOOLS','HARNESS','POTTERY','SOAP','MAPS']});
  for(const [z,sd] of [[16,1],[-18,-1],[26,1],[-28,-1]]){const rr=rng(z+77);for(let x=-50;x<50;x+=4+rr()*5){if(rr()<.35){pine(G,x,z+(rr()-.5)*4,{s:1.2+rr()*.8,seed:Math.floor(rr()*99)});continue}const h=2.5+rr()*3;put(G,rbox(3+rr()*2,h,4,plankMat({base:PAL[Math.floor(rr()*PAL.length)],seed:Math.floor(rr()*40),planks:8,tile:2}),.03),x,h/2,z)}}
  houseRow(G,{x0:-7,x1:7,z:-17,face:1,seed:36,minF:1,maxF:2,floorH:2.6,pal:PAL,plankOpt:{planks:14,tile:1.4,seam:.5,seamW:7},signs:['STABLES','SCHOOL','MILL']});   // Hinterhof hinter dem Bauplatz
  for(let x=-50;x<=50;x+=8){if(Math.abs(x)>5){lamp(G,x,-3.9);lamp(G,x+4,3.9)}}
  for(const x of [-26,-14,18,30])tree(G,x,-8.5+(x%3),{seed:x+50,s:1.2,col:'#7aa652'});
  barrel(G,-6,-4.4);barrel(G,-6.5,-4.6,{ry:1});crate(G,7,4.5,{s:.5});barrel(G,9,4.6);
  // ---- Bank of Vernal ----
  const {BZ,BW,BH}=VE;const B=new THREE.Group();G.add(B);
  const wood=plankMat({base:'#c9a06a',seed:41,planks:14,tile:1.6,seam:.55,seamW:6});const frame=new THREE.Group();B.add(frame);
  put(frame,rbox(BW,BH,9,wood,.02),0,BH/2,BZ-4.6);put(frame,rbox(BW+.5,.4,9.6,flat('#8a6a50'),.03),0,BH+.2,BZ-4.6);
  const found=rbox(BW+.4,.3,.5,stoneMat({base:'#cfc2ad',seed:42}),.02);put(B,found,0,.15,BZ+.1);
  // Ziegelfront als Instanzen (Reihe für Reihe), Öffnungen für Tür und Fenster
  const bw=.25,bh=.085,cols=Math.floor(BW/bw),rows=Math.floor((BH-.3)/bh);const holes=[[-.7,.7,.3,2.6],[-3.3,-1.9,1.0,2.4],[1.9,3.3,1.0,2.4],[-3.3,-1.9,3.2,4.6],[-.7,.7,3.2,4.6],[1.9,3.3,3.2,4.6]];
  const bpos=[];for(let j=0;j<rows;j++)for(let i=0;i<cols+1;i++){const x=-BW/2+(i+(j%2?.5:0))*bw;if(x>BW/2-bw/2||x<-BW/2)continue;const y=.3+j*bh+bh/2;if(holes.some(([a,b,c,d])=>x>a-bw/2&&x<b+bw/2&&y>c&&y<d))continue;bpos.push([x,y,j])}
  const bgeo=new THREE.BoxGeometry(bw-.02,bh-.015,.12);const bmat=new THREE.MeshStandardMaterial({roughness:.85});const BI=new THREE.InstancedMesh(bgeo,bmat,bpos.length);
  const M4=new THREE.Matrix4(),col=new THREE.Color();bpos.forEach(([x,y],k)=>{M4.makeTranslation(x,y,BZ+.06);BI.setMatrixAt(k,M4);col.set(['#b9583e','#a94f38','#c2644a','#b35a40'][Math.floor(r()*4)]);BI.setColorAt(k,col)});
  BI.castShadow=true;BI.receiveShadow=true;B.add(BI);const mortar=rbox(BW,BH-.3,.06,flat('#d9b49a',{rough:.95}),.01);put(B,mortar,0,.3+(BH-.3)/2,BZ+.0);
  const bwin=[];for(const [a,b,c,d] of holes){const w=b-a,h=d-c;if(c<.5){put(B,rbox(w,h,.08,flat('#4a2e22',{rough:.6}),.02),(a+b)/2,(c+d)/2,BZ+.02);continue}window3(B,(a+b)/2,(c+d)/2,BZ+.03,{w:w-.1,h:h-.1,seed:Math.floor(a*10+c*7)})}
  const corn=rbox(BW+.3,.3,.3,flat('#efe6d3',{rough:.8}),.03);put(B,corn,0,BH-.05,BZ+.12);
  const bsign=signPlane([['BANK OF VERNAL',.55,.56]],{w:4.6,h:.6,bg:'#1f3550',fg:'#f6e7c8',border:'#d9b54a'});bsign.position.set(0,2.85,BZ+.16);B.add(bsign);
  const flags=[flag(B,-3.5,BH+.3,BZ-.4,{col:'#3f8fd2'}),flag(B,3.5,BH+.3,BZ-.4,{col:'#e2574c'})];
  // leeres Grundstück: Pflöcke + Schnur + Bauplan-Tafel
  const LOT=new THREE.Group();G.add(LOT);const stakeM=flat('#8a6a46');for(const [x,z] of [[-4,-6],[4,-6],[-4,-14],[4,-14]]){put(LOT,cylm(.04,.04,.7,stakeM,6),x,.35,z)}
  for(const [a,b] of [[[-4,-6],[4,-6]],[[-4,-6],[-4,-14]],[[4,-6],[4,-14]]]){const l=Math.hypot(b[0]-a[0],b[1]-a[1]);const s=new THREE.Mesh(new THREE.BoxGeometry(l,.012,.012),flat('#f2efe6'));s.position.set((a[0]+b[0])/2,.6,(a[1]+b[1])/2);s.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0]);LOT.add(s)}
  const lotSign=signPlane([['FUTURE SITE OF',.2,.3,'#2b1d16'],['BANK OF VERNAL',.3,.66]],{w:2.2,h:1.1,bg:'#efe6d0',fg:'#1f3550',border:'#8a6a46'});lotSign.position.set(2.6,1.25,-5.9);LOT.add(lotSign);put(LOT,cylm(.05,.05,1.3,stakeM,6),2.6,.65,-5.96);
  const lumber=new THREE.Group();LOT.add(lumber);for(let k=0;k<6;k++)put(lumber,rbox(3,.12,.2,plankMat({base:'#c9a06a',seed:k}),.01),-1.5,.06+k*.12,-8+(k%2)*.22);
  // ---- Post Office (Süd, Blick nach -z) ----
  const PO=new THREE.Group();G.add(PO);const PZ=VE.PZ;const poW=7;
  put(PO,rbox(poW,3.4,6,plankMat({base:'#d8c3a0',seed:51,planks:16,tile:1.4,seam:.5,seamW:7}),.02),0,1.7,PZ+3);
  put(PO,rbox(poW+.3,1.0,.3,plankMat({base:'#d8c3a0',seed:52,planks:8,tile:1.4,seam:.5,seamW:7}),.02),0,3.9,PZ+.1);   // falsche Front
  put(PO,rbox(poW+.6,.12,2.2,plankMat({base:'#9a6a40',seed:53,planks:12,tile:1.4,seam:.5,seamW:7}),.02),0,.24,PZ-1.0);  // Veranda
  const proof=put(PO,rbox(poW+.8,.1,2.4,flat('#7a4a2c'),.02),0,3.0,PZ-1.0);proof.castShadow=false;for(const x of [-3.6,3.6])put(PO,cylm(.06,.06,2.8,flat('#efe6d3'),8),x,1.6,PZ-2.05);
  const poSign=signPlane([['POST OFFICE',.6,.55]],{w:4,h:.62,bg:'#8b1e1e',fg:'#f6e7c8',border:'#f6e7c8'});poSign.position.set(0,3.75,PZ-.07);poSign.rotation.y=Math.PI;PO.add(poSign);
  const pwin=new THREE.Group();pwin.position.set(-2.2,1.6,PZ-.02);pwin.rotation.y=Math.PI;PO.add(pwin);window3(pwin,0,0,0,{w:1.4,h:1.3,seed:61,shop:true});
  const door=rbox(1.0,2.1,.08,flat('#5b2f22'),.02);put(PO,door,.9,1.35,PZ-.03);
  const trimM=flat('#f1e9d8',{rough:.8});for(const x of [-3.45,3.45])put(PO,rbox(.16,3.4,.08,trimM,.01),x,1.7,PZ-.04);put(PO,rbox(poW,.14,.08,trimM,.01),0,.95,PZ-.045);put(PO,rbox(poW,.12,.08,trimM,.01),0,3.3,PZ-.045);
  for(const [a,b] of [[.38,1.42]])put(PO,rbox(b-a+.16,.1,.1,trimM,.01),(a+b)/2,2.45,PZ-.05);
  const lampW=new THREE.Group();lampW.position.set(1.65,2.35,PZ-.12);PO.add(lampW);put(lampW,rbox(.06,.3,.1,flat('#2f2a26'),.01),0,0,.05);put(lampW,rbox(.2,.28,.2,flat('#f6d98a',{emissive:'#f6c86a',ei:.4}),.02),0,-.05,-.12);put(lampW,rbox(.26,.05,.26,flat('#2f2a26'),.01),0,.12,-.12);
  const slot=signPlane([['LETTERS',.14,.55]],{w:.55,h:.22,bg:'#3a3f48',fg:'#e9c46a',border:'#e9c46a'});slot.position.set(-.15,1.25,PZ-.06);slot.rotation.y=Math.PI;PO.add(slot);
  const sackM=flat('#cdbb92',{rough:.95});for(const [x,z,s2] of [[-3.15,PZ-.45,1],[-2.85,PZ-.35,.8],[3.15,PZ-.4,.9]]){const sk=new THREE.Mesh(new THREE.SphereGeometry(.28*s2,12,10),sackM);sk.scale.set(1,1.35,.8);sk.position.set(x,.3+.34*s2,z);sk.castShadow=true;PO.add(sk);put(PO,cylm(.05*s2,.09*s2,.12,flat('#8a6a46'),8),x,.3+.78*s2,z)}
  // Aushangbrett links neben dem Fenster
  const board=rbox(1.1,1.4,.06,plankMat({base:'#8a5a36',seed:55,planks:4,tile:1}),.02);put(PO,board,2.4,1.7,PZ-.06);
  const posterM={parcel:new THREE.MeshStandardMaterial({map:noticeTex('parcel'),roughness:.8,emissive:0xffffff,emissiveIntensity:.1}),rule:new THREE.MeshStandardMaterial({map:noticeTex('rule'),roughness:.8,emissive:0xffffff,emissiveIntensity:.1})};
  posterM.parcel.emissiveMap=posterM.parcel.map;posterM.rule.emissiveMap=posterM.rule.map;
  const poster=new THREE.Mesh(new THREE.PlaneGeometry(.9,1.12),posterM.parcel);poster.position.set(2.4,1.7,PZ-.1);poster.rotation.y=Math.PI;PO.add(poster);
  // Tisch zum Unterschreiben auf der Veranda
  const table=new THREE.Group();table.position.set(-1.3,.3,PZ-1.3);PO.add(table);put(table,rbox(1.2,.06,.6,plankMat({base:'#9a6a40',seed:56}),.02),0,.48,0);for(const [a,b] of [[-.5,-.22],[.5,-.22],[-.5,.22],[.5,.22]])put(table,cylm(.03,.03,.48,flat('#6e4428'),6),a,.24,b);
  const book=rbox(.5,.04,.35,flat('#f2e8d0'),.01);put(table,book,0,.53,0);const scaleG=new THREE.Group();scaleG.position.set(-3,.3,PZ-1.4);PO.add(scaleG);put(scaleG,rbox(.5,.06,.5,flat('#3a3f48',{metal:.3}),.02),0,.6,0);put(scaleG,cylm(.04,.04,.6,flat('#3a3f48'),8),0,.3,0);
  const dial=new THREE.Mesh(new THREE.CircleGeometry(.18,24),new THREE.MeshStandardMaterial({map:tex(128,128,(x,w,h)=>{x.fillStyle='#f4efe6';x.beginPath();x.arc(64,64,62,0,7);x.fill();x.strokeStyle='#2b1d16';x.lineWidth=5;x.stroke();x.font='800 26px Poppins';x.fillStyle='#8b1e1e';x.textAlign='center';x.fillText('50',64,56);x.strokeStyle='#8b1e1e';x.beginPath();x.moveTo(64,64);x.lineTo(98,30);x.stroke()})}));dial.position.set(0,.9,-.02);dial.rotation.y=Math.PI;scaleG.add(dial);
  // Kistenstapel vor dem Postamt
  const PILE=cratePile(G,-5.6,PZ-2.3,{n:70,w:3.6,d:1.6,seed:8});const PILE2=cratePile(G,5.2,PZ-2.3,{n:40,w:2.4,d:1.4,seed:9});
  const MW=mailWagon(G,{load:16});MW.g.position.set(7.8,0,1.9);MW.g.rotation.y=Math.PI;
  // ---- Menge vor dem Postamt / auf der Straße (Blick nach Norden = -z) ----
  const spots=[];const cr=rng(55);for(let i=0;i<18;i++){const x=-6+i*.75+(cr()-.5)*.3;const z=1.2+(i%3)*.6+cr()*.25;if(Math.abs(x-.2)<1.0&&z<2.2)continue;spots.push([x,z,Math.PI,{s:i%6===2?.78:1}])}
  const CROWD=crowd(G,spots,{seed:91,hats:.5,flat:true,kind:'town'});const crowdG=new THREE.Group();G.add(crowdG);CROWD.list.forEach(e=>crowdG.attach(e.g));
  // Schlange mit Kisten: vom Postamt nach Westen
  const qs=[];for(let i=0;i<11;i++)qs.push([-2.6-i*1.05,3.1+(i%2)*.15,Math.PI/2,{}]);const QUEUE=crowd(G,qs,{seed:93,hats:.6,flat:true,kind:'town'});const queueG=new THREE.Group();G.add(queueG);
  QUEUE.list.forEach((e,i)=>{queueG.attach(e.g);const c=crateMesh(.42);c.position.set(-2.95-i*1.05,.13,3.35+(i%2)*.15);queueG.add(c)});
  G.traverse(o=>{if(o.isMesh&&!o.material.userData?.sky&&o.castShadow===undefined)o.castShadow=true});
  return {G,origin,outdoor:true,
    fog:{'toy-day':[0xd6e8f6,55,230],day:[0xd6e8f6,55,230]},
    lighting:{'toy-day':{toLight:[.4,.85,.55],center:[0,2,-2],extent:22},'toy-day@po':{toLight:[.45,.85,-.45],center:[0,2,3],extent:22}},
    apply(o,t,preset,cam,lt){const b=o.bank??1;LOT.visible=b<.02;B.visible=b>=.02;frame.visible=b>=.02;
      const rowsOn=Math.round(Math.min(1,Math.max(0,(b-.02)/.98))*rows);BI.count=bpos.length;let c=0;for(let k=0;k<bpos.length;k++)if(bpos[k][2]<rowsOn)c=k+1;BI.count=c;
      mortar.scale.y=Math.max(.001,rowsOn/rows);mortar.position.y=.3+(BH-.3)*rowsOn/rows/2;mortar.visible=rowsOn>0;corn.visible=rowsOn>=rows;
      bsign.visible=o.sign??(b>=.999);B.children.forEach(ch=>{if(ch.userData.win)ch.visible=true});flags.forEach(f=>{f.visible=b>=.999;f.userData.wave(t)});
      PILE.set(o.pile??.6);PILE2.set(o.pile??.6);poster.visible=!!o.poster;if(o.poster)poster.material=posterM[o.poster];
      MW.g.visible=!!o.mailwagon;crowdG.visible=!!o.crowd;CROWD.update(t,{cheer:(o.laugh||o.cheer)?1:0});queueG.visible=!!o.queue;QUEUE.update(t,{cheer:o.cheer?1:0});
    }};
}

// ================= Ziegelei Salt Lake City =================
export function buildBrickyard(scene,origin,opts={}){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(1915);
  skyDome(G,{seed:21,clouds:13,sun:[.4,.2]});horizon(G,{R:120,seed:23,hills:true});
  mountains(G,{R:140,seed:11,n:12,arc:[Math.PI*.5,Math.PI*1.5],h:[30,55]});
  const ground=new THREE.Mesh(boxUV(new THREE.PlaneGeometry(260,260).rotateX(-Math.PI/2)),earthMat({base:'#c8a676',wet:'#b8946a',seed:24,tile:4}));ground.position.y=-.03;ground.receiveShadow=true;G.add(ground);
  const yard=new THREE.Mesh(boxUV(new THREE.PlaneGeometry(40,30).rotateX(-Math.PI/2)),earthMat({base:'#b97a58',wet:'#a86c4c',seed:25,tile:2.5}));yard.position.y=-.01;yard.receiveShadow=true;G.add(yard);
  // Brennofen: Kuppel aus Ziegel + Schornstein mit Rauch
  const kilnM=brickMat({base:'#b55a40',mortar:'#d6a088',seed:26,tile:1.2});const kiln=new THREE.Mesh(boxUV(new THREE.SphereGeometry(3.2,32,16,0,Math.PI*2,0,Math.PI/2)),kilnM);kiln.position.set(-6,0,-9);kiln.castShadow=kiln.receiveShadow=true;G.add(kiln);
  put(G,rbox(1.4,2.0,.5,flat('#3a2a22'),.05),-6,1.0,-5.9);const chim=rbox(1,10,1,kilnM,.05);put(G,chim,-2.4,5,-10.5);const SM=smoke(G,[-2.4,10.2,-10.5],{n:9,s:1.6,rise:6});
  // Ziegelstapel
  const brickStack=(x,z,w=1.6,h=1.2,d=1.0,ry=0)=>put(G,rbox(w,h,d,brickMat({base:'#c0604a',mortar:'#b85a44',seed:Math.floor(x*7+z),tile:.8,cols:6,rows:14}),.02),x,h/2,z,ry);
  for(let i=0;i<8;i++)brickStack(4+(i%4)*1.9,-6.5-Math.floor(i/4)*1.6,1.6,.9+r()*.6,1.0);for(let i=0;i<5;i++)brickStack(-11+i*1.8,-2.8,1.5,1+r()*.5,1);
  for(let i=0;i<4;i++)brickStack(-1.6+i*1.75,-4.7,1.5,.7+r()*.5,.9);
  // lose Ziegel und Bruchstücke im Hof (nicht vor Bank, Wagen, Kistenberg)
  {const lr=rng(4242);const LB=new THREE.InstancedMesh(new THREE.BoxGeometry(.22,.07,.11),new THREE.MeshStandardMaterial({roughness:.9}),160);const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler(),P=new THREE.Vector3(),S=new THREE.Vector3(1,1,1),C=new THREE.Color();let n=0;
   for(let k=0;k<600&&n<160;k++){const x=(lr()-.5)*26,z=-9+lr()*15;if(Math.abs(x)<2.2&&z>-3&&z<.8)continue;if(x>-9.5&&x<-2.8&&z>-.5&&z<3.8)continue;if(x>2&&x<9&&z>-1.5&&z<4.5)continue;if(x>-3.4&&x<-1.4&&z>-1.6&&z<-.6)continue;
     const f=lr()<.4?.55:1;S.set(f,1,f);E.set(0,lr()*6.3,lr()<.2?.3:0);Q.setFromEuler(E);P.set(x,.035,z);M.compose(P,Q,S);LB.setMatrixAt(n,M);C.set(['#b9583e','#a94f38','#c2644a','#8f3f2e'][Math.floor(lr()*4)]);LB.setColorAt(n,C);n++}
   LB.count=n;LB.castShadow=true;LB.receiveShadow=true;G.add(LB)}
  // Schuppen mit Schild
  put(G,rbox(8,3.4,4,plankMat({base:'#a6744a',seed:27,planks:16,tile:1.4,seam:.5,seamW:7}),.02),10,1.7,-14);put(G,rbox(8.6,.25,4.6,flat('#6e4a32'),.03),10,3.5,-14);
  const ys=signPlane([['SALT LAKE BRICKYARD',.42,.55]],{w:5,h:.7,bg:'#5a2e2a',fg:'#f6e7c8',border:'#e9c46a'});ys.position.set(10,2.8,-11.95);G.add(ys);
  // Werkbank mit offener Kiste (packed 0..10) und Papierrolle; Stapel eingewickelter Ziegel (wrapped)
  const bench=new THREE.Group();bench.position.set(0,0,-1.4);G.add(bench);put(bench,rbox(2.6,.08,1.0,plankMat({base:'#9a6a40',seed:28}),.02),0,.52,0);for(const [a,b] of [[-1.2,-.42],[1.2,-.42],[-1.2,.42],[1.2,.42]])put(bench,rbox(.1,.52,.1,flat('#6e4428'),.01),a,.26,b);
  const box=new THREE.Group();box.position.set(.75,.56,.25);bench.add(box);const bwM=plankMat({base:'#c99a5e',seed:29,planks:3,tile:.4});
  put(box,rbox(.8,.04,.5,bwM,.01),0,.02,0);for(const [x,z,w,d] of [[0,-.23,.8,.04],[0,.23,.8,.04],[-.38,0,.04,.5],[.38,0,.04,.5]])put(box,rbox(w,.2,d,bwM,.01),x,.12,z);
  const BR=[];const brM=brickMat({base:'#c0604a',mortar:'#a84e3a',seed:30,tile:.3,cols:2,rows:2});for(let k=0;k<10;k++){const b=rbox(.22,.07,.11,brM,.01);b.position.set(-.27+(k%3)*.25,.08+Math.floor(k/6)*.08,-.13+Math.floor((k%6)/3)*.26);box.add(b);BR.push(b)}
  const roll=cylm(.09,.09,.7,flat('#c79a62',{rough:.9}),16);roll.rotation.z=Math.PI/2;put(bench,roll,-.8,.65,.2);
  const WR=[];const wrM=flat('#c79a62',{rough:.85});for(let k=0;k<40;k++){const b=rbox(.24,.09,.13,wrM,.02);b.position.set(-3.0+(k%5)*.27,.05+Math.floor(k/10)*.1,-1.2+Math.floor((k%10)/5)*.16);G.add(b);WR.push(b)}
  const PILE=cratePile(G,5.5,.5,{n:120,w:5,d:2.6,seed:31});
  // Frachtwagen mit Kutscher-Platz (freight)
  const FW=mailWagon(G,{load:0});FW.g.position.set(-7.2,0,1.6);FW.g.rotation.y=Math.PI+.2;FW.g.children.forEach(c=>{if(c.material&&c.material.map&&c.geometry.type==='PlaneGeometry')c.visible=false});
  const fsign=signPlane([['FREIGHT',.6,.55]],{w:1.1,h:.34,bg:'#2f3a33',fg:'#f2c230',border:'#f2c230'});fsign.position.set(-.1,1.05,.565);FW.g.add(fsign);
  for(let i=0;i<6;i++)pine(G,-18+i*3.2,-20-(i%2)*2,{s:1.6,seed:i+3});tree(G,14,2,{seed:3,s:1.3});tree(G,-14,-8,{seed:4,s:1.2});
  const fence=new THREE.Group();G.add(fence);for(let x=-16;x<=16;x+=2){put(fence,rbox(.1,.9,.1,flat('#8a6a46'),.01),x,.45,8)}put(fence,rbox(32,.08,.06,flat('#8a6a46'),.01),0,.75,8);put(fence,rbox(32,.08,.06,flat('#8a6a46'),.01),0,.4,8);
  G.traverse(o=>{if(o.isMesh&&!o.material.userData?.sky&&o.castShadow===undefined)o.castShadow=true});
  return {G,origin,outdoor:true,fog:{'toy-day':[0xd6e8f6,55,230]},lighting:{'toy-day':{toLight:[-.3,.85,.8],center:[0,1.5,-2],extent:18}},
    apply(o,t,preset,cam,lt){const pk=o.packed??10;BR.forEach((b,k)=>b.visible=k<pk);const w=o.wrapped??.5;WR.forEach((b,k)=>b.visible=k<w*WR.length);
      PILE.set(o.pile??0);PILE.g.visible=(o.pile??0)>0;FW.g.visible=o.freight!==false;SM.update(t,true)}};
}

// ================= Bergstrecke =================
export function buildRoute(scene,origin,opts={}){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);
  skyDome(G,{seed:31,clouds:12,sun:[.5,.18]});horizon(G,{R:130,seed:33,hills:true,layers:[['#86a36e',1.4,1],['#a2bc98',1.1,1.15],['#bcd0e2',.8,1.3]]});
  mountains(G,{R:150,seed:21,n:14,arc:[0,Math.PI*2],h:[30,58]});
  // Gelände: Tal entlang x (Bahn bei z=0), Hang nach -z mit Serpentinen-Straße
  const N=160,S=200;const geo=new THREE.PlaneGeometry(S,S,N,N).rotateX(-Math.PI/2);const p=geo.attributes.position;const cols=[];
  const H=(x,z)=>{let h=0;if(z<-3)h+=Math.pow((-z-3)/10,1.5)*3.2;if(z>6)h+=Math.pow((z-6)/14,1.6)*3;h+=Math.sin(x*.07)*Math.max(0,-z-6)*.08+Math.sin(x*.13+z*.09)*.4*Math.min(1,Math.abs(z)/8);return h};
  const cg=new THREE.Color('#8fb069'),cd=new THREE.Color('#a9a06a'),cr=new THREE.Color('#9c8f80'),cs=new THREE.Color('#f1f3f7');
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);const h=H(x,z);p.setY(i,h);const c=h>16?cs:h>9?cr:(Math.sin(x*.3)*Math.cos(z*.25)>.4?cd:cg);cols.push(c.r,c.g,c.b)}
  geo.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));geo.computeVertexNormals();
  const terr=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95,flatShading:false}));terr.receiveShadow=true;G.add(terr);
  // Bahn: Schotter, Schwellen, Schienen
  put(G,rbox(200,.12,1.6,earthMat({base:'#9a9088',wet:'#8a8078',seed:34,tile:3}),.02),0,.04,0);
  const tie=new THREE.InstancedMesh(new THREE.BoxGeometry(.18,.08,1.2),flat('#6e4a32'),220);const M4=new THREE.Matrix4();for(let i=0;i<220;i++){M4.makeTranslation(-100+i*.9,.13,0);tie.setMatrixAt(i,M4)}tie.receiveShadow=true;G.add(tie);
  for(const sd of [-1,1])put(G,rbox(200,.06,.05,flat('#7d828a',{metal:.5,rough:.4}),.01),0,.2,sd*.38);
  // Schmalspur-Zug: Lok + 3 Flachwagen mit Kisten
  const T=new THREE.Group();G.add(T);const red='#b8443a',blk='#2f3238';
  const loco=new THREE.Group();T.add(loco);put(loco,cylm(.42,.42,2.4,flat(blk,{rough:.5,metal:.3}),20),0,1.0,0).rotation.z=Math.PI/2;put(loco,rbox(1.1,1.3,1.1,flat(red,{rough:.6}),.06),-1.5,1.3,0);put(loco,rbox(1.3,.12,1.3,flat(blk),.03),-1.5,2.0,0);
  put(loco,cylm(.14,.22,.7,flat(blk),12),.8,1.7,0);put(loco,rbox(3.2,.25,1.1,flat(blk),.03),-.4,.5,0);put(loco,cylm(.16,.16,.12,flat('#e2c04a',{metal:.4}),12),1.21,1.0,0).rotation.z=Math.PI/2;
  for(const x of [-1.3,-.3,.7])for(const sd of [-1,1]){const w=cylm(.3,.3,.08,flat(red),16);w.rotation.x=Math.PI/2;w.position.set(x,.3,sd*.42);loco.add(w)}
  const cars=[];for(let c=0;c<3;c++){const g=new THREE.Group();g.position.x=-3.6-c*3.2;T.add(g);put(g,rbox(2.9,.18,1.2,plankMat({base:'#8a5a36',seed:40+c}),.02),0,.5,0);for(const x of [-1,1])for(const sd of [-1,1]){const w=cylm(.22,.22,.06,flat(blk),12);w.rotation.x=Math.PI/2;w.position.set(x,.25,sd*.42);g.add(w)}
    for(let k=0;k<12;k++){const m=crateMesh(.42);m.position.set(-1.1+(k%6)*.44,.75+Math.floor(k/6)*.27,0);g.add(m)}cars.push(g)}
  const SM=smoke(G,[0,0,0],{n:8,s:.9,rise:2.6});
  // Bergstraße: Kurve am Hang (Bezier), Postwagen fährt
  const pts=[[-30,-6],[-14,-8],[-4,-11],[6,-12.5],[16,-15],[26,-19]].map(([x,z])=>new THREE.Vector3(x,H(x,z)+.02,z));const curve=new THREE.CatmullRomCurve3(pts);
  const rp=curve.getPoints(160);const rgeo=new THREE.BufferGeometry();const rv=[],ri=[];rp.forEach((q,i)=>{const tg=curve.getTangentAt(i/160);const n=new THREE.Vector3(-tg.z,0,tg.x).normalize().multiplyScalar(1.6);rv.push(q.x+n.x,H(q.x+n.x,q.z+n.z)+.05,q.z+n.z,q.x-n.x,H(q.x-n.x,q.z-n.z)+.05,q.z-n.z);if(i<rp.length-1){const b=i*2;ri.push(b,b+2,b+1,b+1,b+2,b+3)}});
  rgeo.setAttribute('position',new THREE.Float32BufferAttribute(rv,3));rgeo.setIndex(ri);rgeo.computeVertexNormals();const roadM=earthMat({base:'#c4a27a',wet:'#ac8c66',seed:41,tile:4,ruts:true});
  const uv=[];for(let i=0;i<rv.length/3;i++)uv.push(rv[i*3]*.25,rv[i*3+2]*.25);rgeo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));const road=new THREE.Mesh(rgeo,roadM);road.receiveShadow=true;G.add(road);
  const MW=mailWagon(G,{load:18});
  const pr=rng(77);for(let i=0;i<90;i++){const x=(pr()-.5)*120,z=-6-pr()*40;if(Math.abs(z+11)<4&&x>-32&&x<30)continue;pine(G,x,z,{y:H(x,z)-.05,s:1.2+pr()*1.2,seed:i})}
  for(let i=0;i<40;i++){const x=(pr()-.5)*120,z=8+pr()*30;pine(G,x,z,{y:H(x,z)-.05,s:1.2+pr(),seed:i+200})}
  for(let i=0;i<20;i++){const x=(pr()-.5)*60,z=-4-pr()*6;const rk=new THREE.Mesh(new THREE.DodecahedronGeometry(.4+pr()*.6,0),flat('#a49a8e',{rough:1}));rk.position.set(x,H(x,z)+.1,z);rk.castShadow=true;rk.receiveShadow=true;G.add(rk)}
  {const gr=rng(515);const tuftG=new THREE.ConeGeometry(.12,.32,5);tuftG.translate(0,.16,0);const TU=new THREE.InstancedMesh(tuftG,new THREE.MeshStandardMaterial({roughness:1}),2200);
   const flG=new THREE.SphereGeometry(.07,6,5);const FL=new THREE.InstancedMesh(flG,new THREE.MeshStandardMaterial({roughness:.8}),700);const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler(),P=new THREE.Vector3(),S=new THREE.Vector3(),C=new THREE.Color();
   const onRoad=(x,z)=>{for(let u=0;u<=1;u+=.01){const q=curve.getPointAt(u);if(Math.hypot(q.x-x,q.z-z)<2.1)return true}return false};let nt=0,nf=0;
   for(let k=0;k<9000&&(nt<2200||nf<700);k++){const x=(gr()-.5)*70,z=-16+gr()*26;if(Math.abs(z)<1.1)continue;if(z<-3.5&&z>-20&&onRoad(x,z))continue;const y=H(x,z);
     if(nt<2200&&gr()<.78){const sc=.7+gr()*.9;S.set(sc,sc*(.8+gr()*.6),sc);E.set((gr()-.5)*.3,gr()*6,(gr()-.5)*.3);Q.setFromEuler(E);P.set(x,y-.02,z);M.compose(P,Q,S);TU.setMatrixAt(nt,M);C.set(['#5f8f3e','#6e9d45','#4f7f37','#7fae52'][Math.floor(gr()*4)]);TU.setColorAt(nt,C);nt++}
     else if(nf<700){S.set(1,1,1);Q.identity();P.set(x,y+.1,z);M.compose(P,Q,S);FL.setMatrixAt(nf,M);C.set(['#f2d64b','#f4f1e8','#e98ab0','#b49ae0'][Math.floor(gr()*4)]);FL.setColorAt(nf,C);nf++}}
   TU.count=nt;FL.count=nf;TU.receiveShadow=true;G.add(TU);G.add(FL)}
  // Telegrafenmasten entlang der Bahn
  for(let x=-60;x<=60;x+=10){if(x===-10||x===-20)continue;put(G,cylm(.06,.08,4,flat('#7a5636'),6),x,2,-2.4);put(G,rbox(.9,.08,.08,flat('#7a5636'),.01),x,3.7,-2.4)}
  G.traverse(o=>{if(o.isMesh&&!o.material.userData?.sky&&o.castShadow===undefined)o.castShadow=true});
  return {G,origin,outdoor:true,H,curve,fog:{'toy-day':[0xd6e8f6,60,240]},lighting:{'toy-day':{toLight:[.3,.85,.75],center:[0,2,-4],extent:26}},
    apply(o,t,preset,cam,lt){const tx=o.trainX??0;T.position.x=tx;T.visible=o.train!==false;SM.update(t,T.visible);SM.list.forEach(m=>{m.position.x+=tx+.8;m.position.y+=2.05});
      const u=Math.min(1,Math.max(0,o.wagonU??.3));const q=curve.getPointAt(u),tg=curve.getTangentAt(u);MW.g.visible=o.wagon!==false;MW.g.position.set(q.x,H(q.x,q.z)+.02,q.z);MW.g.rotation.y=-Math.atan2(tg.z,tg.x);MW.walk(t)}};
}
