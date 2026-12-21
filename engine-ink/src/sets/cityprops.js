// Erzähl-Requisiten im Stadt-Set (Dutch Reach, 21.12.2026). Alles über state/anim des Shots, fehlt der Schlüssel, ist das Teil aus.
//   board:'MONDAY'      Kundenstopper vor dem Café (27.2, 6.9), Text wechselt
//   fruit:true          Obststand am Bordstein (26.6, 6.6); apples 0..1: sechs Äpfel rollen vom Stand über den Gehweg
//   pizza 0..1          drei Pizzakartons fliegen von der Tür über den Radweg und landen
//   note:'OTHER HAND.'  Zettel außen an der Fahrerscheibe (fährt mit der Tür), noteIn 0..1 = Aufklatschen
//   arrow 0..1          roter Bogen-Pfeil über dem Dach von der fernen Hand zum Türgriff; label:'DUTCH REACH' auf dem Asphalt
//   cone 0..1           grüner Sichtkegel vom Kopf über die linke Schulter auf den Radweg
//   score:true, count 0..1   Anzeigetafel am Gehweg (30, 9.2), Zähler laufen hoch
//   street:'A|B'        Straßenschild am Mast (41.2, 6.4)
import * as THREE from 'three';
import {flat} from '../world.js';
function canvasTex(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return {c,x:c.getContext('2d'),t,key:null}}
function redraw(T,key,fn){if(T.key===key)return;T.key=key;T.x.clearRect(0,0,T.c.width,T.c.height);fn(T.x,T.c.width,T.c.height);T.t.needsUpdate=true}
const INK='#1c1614';
function box(G,w,h,d,mat,x,y,z){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;G.add(m);return m}
function texPlane(T,w,h,double){return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:T.t,roughness:.6,emissive:0xffffff,emissiveMap:T.t,emissiveIntensity:.15,side:double?THREE.DoubleSide:THREE.FrontSide,transparent:true}))}
const ease=k=>k*k*(3-2*k),cl=k=>Math.min(1,Math.max(0,k));

export function streetProps(G,HC){
  const SL=.15,wood=flat('#8a5a36',{rough:.85}),woodD=flat('#5e3c22',{rough:.9}),red=flat('#d8322a',{rough:.45}),green=flat('#3f9a3a',{rough:.6}),
    cream=flat('#f4efe3',{rough:.7}),pole=flat('#3d4249',{rough:.45,metal:.35});
  // Kundenstopper
  const board=new THREE.Group();G.add(board);board.position.set(27.2,SL,6.9);const BT=canvasTex(512,768);
  for(const s of [-1,1]){const p=new THREE.Group();p.rotation.x=s*.16;p.position.z=s*.12;board.add(p);box(p,.72,1.02,.04,woodD,0,.52,0);
    const f=texPlane(BT,.62,.9);f.position.set(0,.53,s*.025);if(s<0)f.rotation.y=Math.PI;p.add(f)}
  // Obststand + Äpfel
  const stand=new THREE.Group();G.add(stand);stand.position.set(26.6,SL,6.6);box(stand,1.7,.08,.85,wood,0,.82,0);
  for(const [x,z] of [[-.78,-.36],[.78,-.36],[-.78,.36],[.78,.36]])box(stand,.07,.82,.07,woodD,x,.41,z);
  for(const [x,z] of [[-.78,.38],[.78,.38]])box(stand,.06,2.3,.06,pole,x,1.15,z);
  for(let k=0;k<6;k++)box(stand,.3,.04,1.1,k%2?cream:red,-.75+k*.3,2.28,.0).rotation.x=-.25;
  const appleG=new THREE.SphereGeometry(.055,12,10);
  for(let c=0;c<3;c++){box(stand,.48,.2,.6,wood,-.55+c*.55,.96,-.05);
    const col=c===1?green:red;for(let i=0;i<12;i++){const a=new THREE.Mesh(appleG,col);a.position.set(-.55+c*.55+((i%4)-1.5)*.1,1.08+((i*7)%3)*.015,-.05+(Math.floor(i/4)-1)*.14);a.castShadow=true;stand.add(a)}}
  const loose=[...Array(6)].map((_,k)=>{const a=new THREE.Mesh(appleG,red);a.castShadow=true;G.add(a);return {a,from:[26.4+.1*k,SL+1.1,6.5],to:[25.3-.33*k,SL+.055,6.95+.08*k],d:.55+.12*k}});
  // Pizzakartons
  const pz=[0,1,2].map(k=>{const g=new THREE.Group();G.add(g);box(g,.42,.06,.42,cream,0,0,0);box(g,.2,.005,.2,red,0,.033,0);return {g,from:[23.7,1.25,3.3],to:[25.6+.8*k,.03,3.0+.2*k],d:.6+.2*k}});
  // Zettel an der Fahrerscheibe
  const NT=canvasTex(512,384);const note=texPlane(NT,.44,.33,true);note.position.set(-.55,1.47,-.06);note.rotation.y=Math.PI;HC.door.add(note);
  // Bogen-Pfeil + Bodenschrift
  const curve=new THREE.CatmullRomCurve3([[23.95,2.0,4.55],[23.9,2.75,4.0],[24.05,2.3,3.4],[24.1,1.75,3.12]].map(p=>new THREE.Vector3(...p)));
  const arrowMat=new THREE.MeshStandardMaterial({color:'#e0302a',emissive:'#e0302a',emissiveIntensity:.35,roughness:.4});
  const tubeG=new THREE.TubeGeometry(curve,60,.06,10,false);const tube=new THREE.Mesh(tubeG,arrowMat);G.add(tube);
  const head=new THREE.Mesh(new THREE.ConeGeometry(.16,.36,16),arrowMat);G.add(head);
  {const p=curve.getPoint(1),tg=curve.getTangent(1);head.position.copy(p);head.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),tg)}
  const LT=canvasTex(1024,256);const label=texPlane(LT,4.2,1.05);label.rotation.set(-Math.PI/2,0,0);label.position.set(24,.02,1.0);G.add(label);
  redraw(LT,'x',(x,W,H)=>{x.font='900 170px Poppins';x.textAlign='center';x.textBaseline='middle';x.lineWidth=26;x.strokeStyle=INK;x.strokeText('DUTCH REACH',W/2,H/2+8);x.fillStyle='#f2c230';x.fillText('DUTCH REACH',W/2,H/2+8)});
  // Sichtkegel (Spitze am Kopf, Öffnung zum Radweg hinten links)
  const coneG=new THREE.ConeGeometry(1.1,3.2,32,1,true);coneG.translate(0,-1.6,0);coneG.rotateX(Math.PI);   // Spitze im Ursprung, öffnet nach +y
  const cone=new THREE.Mesh(coneG,new THREE.MeshBasicMaterial({color:'#4fd46a',transparent:true,opacity:.32,depthWrite:false,side:THREE.DoubleSide}));
  cone.position.set(23.95,1.55,3.98);cone.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(21.2-23.95,1.0-1.55,3.15-3.98).normalize());G.add(cone);
  // Anzeigetafel
  const score=new THREE.Group();G.add(score);score.position.set(30,SL,9.2);const ST=canvasTex(1024,640);
  for(const x of [-1.6,1.6])box(score,.12,4.6,.12,pole,x,2.3,0);box(score,3.8,2.4,.16,flat('#20283a',{rough:.6}),0,3.7,.02);
  const sf=texPlane(ST,3.6,2.25);sf.position.set(0,3.7,-.07);sf.rotation.y=Math.PI;score.add(sf);
  // Straßenschild
  const street=new THREE.Group();G.add(street);street.position.set(41.2,SL,6.4);const SST=canvasTex(1024,384);
  box(street,.1,3.9,.1,pole,0,1.95,0);box(street,1.9,.7,.04,flat('#1f6b3a',{rough:.5}),1.0,3.45,0);box(street,1.0,.06,.06,pole,.5,3.86,0);
  for(const s of [-1,1]){const f=texPlane(SST,1.8,.62);f.position.set(1.0,3.45,s*.025);if(s<0)f.rotation.y=Math.PI;street.add(f)}
  const fly=(o,k,h,spin)=>{const e=ease(k);o.position.set(o.userData.f[0]+(o.userData.t[0]-o.userData.f[0])*e,o.userData.f[1]+(o.userData.t[1]-o.userData.f[1])*k*k+h*4*k*(1-k),o.userData.f[2]+(o.userData.t[2]-o.userData.f[2])*e);o.rotation.set(spin*k*.4,spin*k,0)};
  return {apply(o){
    board.visible=!!o.board;if(o.board)redraw(BT,o.board,(x,W,H)=>{x.fillStyle='#1d2a24';x.fillRect(0,0,W,H);x.strokeStyle='#e9e2c8';x.lineWidth=14;x.strokeRect(22,22,W-44,H-44);
      x.fillStyle='#f4efe3';x.textAlign='center';x.textBaseline='middle';x.font='700 64px Poppins';x.fillText('TODAY',W/2,170);x.font=`900 ${o.board.length>7?92:120}px Poppins`;x.fillStyle='#f2c230';x.fillText(o.board,W/2,370);
      x.strokeStyle='#f4efe3';x.lineWidth=8;x.beginPath();x.moveTo(110,500);x.lineTo(W-110,500);x.stroke();x.font='600 54px Poppins';x.fillStyle='#f4efe3';x.fillText('COFFEE  2$',W/2,600)});
    stand.visible=!!o.fruit;loose.forEach(L=>{L.a.visible=o.apples!=null;if(o.apples!=null){const k=cl(o.apples/L.d);L.a.userData.f=L.from;L.a.userData.t=L.to;fly(L.a,k,.25*(1-k),12)}});
    pz.forEach(P=>{P.g.visible=o.pizza!=null;if(o.pizza!=null){const k=cl(o.pizza/P.d);P.g.userData.f=P.from;P.g.userData.t=P.to;fly(P.g,k,1.4,6);if(k>=1)P.g.rotation.set(0,P.d*3,0)}});
    note.visible=!!o.note;if(o.note){redraw(NT,o.note,(x,W,H)=>{x.fillStyle='#f7e26a';x.fillRect(0,0,W,H);x.fillStyle='rgba(0,0,0,.08)';x.fillRect(0,0,W,40);x.fillStyle=INK;x.textAlign='center';x.textBaseline='middle';
      const L=o.note.split('|');L.forEach((l,i)=>{x.font='900 96px Poppins';x.fillText(l,W/2,H/2+(i-(L.length-1)/2)*110+10)})});const k=o.noteIn??1;note.scale.setScalar(Math.max(.001,k<1?ease(k)*1.15:1))}
    const ak=o.arrow??0;tube.visible=ak>0;head.visible=ak>.97;tube.geometry.setDrawRange(0,Math.floor(tubeG.index.count*ak/6)*6);label.visible=!!o.label;
    cone.visible=(o.cone??0)>0;if(cone.visible)cone.scale.set(1,ease(o.cone),1);
    score.visible=!!o.score;if(o.score){const k=ease(cl(o.count??1));const a=Math.round(8*cl(k*1.6)),b=Math.round(3108*k);
      redraw(ST,a+'/'+b,(x,W,H)=>{x.fillStyle='#141b2c';x.fillRect(0,0,W,H);x.fillStyle='#f2c230';x.textAlign='center';x.textBaseline='middle';x.font='800 70px Poppins';x.fillText('UK  2011 – 2015',W/2,80);
        x.strokeStyle='#3a4560';x.lineWidth=6;x.beginPath();x.moveTo(60,140);x.lineTo(W-60,140);x.stroke();
        [['CAR DOOR CRASHES',null,200],['KILLED',a,330],['INJURED',b.toLocaleString('en-US'),500]].forEach(([l,n,y])=>{if(n==null){x.font='700 52px Poppins';x.fillStyle='#c8cfe0';x.fillText(l,W/2,y);return}
          x.textAlign='left';x.font='800 72px Poppins';x.fillStyle='#f4efe3';x.fillText(l,80,y);x.textAlign='right';x.font='900 130px Poppins';x.fillStyle='#ff5a4a';x.fillText(String(n),W-80,y);x.textAlign='center'})})}
    street.visible=!!o.street;if(o.street)redraw(SST,o.street,(x,W,H)=>{x.fillStyle='#1f6b3a';x.fillRect(0,0,W,H);x.strokeStyle='#f4efe3';x.lineWidth=14;x.strokeRect(16,16,W-32,H-32);
      const L=o.street.split('|');x.fillStyle='#f4efe3';x.textAlign='center';x.textBaseline='middle';x.font='800 104px Poppins';x.fillText(L[0],W/2,L[1]?140:H/2);if(L[1]){x.font='900 120px Poppins';x.fillStyle='#f2c230';x.fillText(L[1],W/2,280)}});
  }};
}
