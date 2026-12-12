// Held-Requisit: geschnitzte Holzplakette mit Adler (eigene Zeichnung, kein echtes Siegel), innen die Kapsel mit Membran und Antenne.
import * as THREE from 'three';
import {tex,rng,dabs,paint,cyl,box,outline,at,glow} from './common.js';

function eagleArt(x,W,H,{bump=false}={}){const c=W/2,r=rng(55);
  // Holzgrund mit Maserung
  x.fillStyle=bump?'#808080':'#a8723f';x.fillRect(0,0,W,H);
  if(!bump){dabs(x,0,0,W,H,'#a8723f',900,r,[.04,.1]);x.strokeStyle='rgba(80,45,20,.25)';x.lineWidth=3;
    for(let i=0;i<40;i++){x.beginPath();const y0=i*H/40;x.moveTo(0,y0);for(let xx=0;xx<=W;xx+=32)x.lineTo(xx,y0+Math.sin(xx*.01+i)*10);x.stroke()}}
  const hi=bump?'#ffffff':'#d9a066', mid=bump?'#c8c8c8':'#b97c44', dk=bump?'#404040':'#5a3518';
  // äußerer Ring mit Sternen-Bogen
  x.lineWidth=W*.035;x.strokeStyle=hi;x.beginPath();x.arc(c,c,W*.44,0,7);x.stroke();x.lineWidth=W*.012;x.strokeStyle=dk;x.beginPath();x.arc(c,c,W*.415,0,7);x.stroke();
  for(let i=0;i<9;i++){const a=-Math.PI*.85+i*Math.PI*.7/8;star(x,c+Math.cos(a)*W*.33,c+Math.sin(a)*W*.33,W*.022,hi)}
  // Flügel (federartige Bögen), Körper, Kopf, Schild
  for(const sd of [-1,1]){for(let f=0;f<6;f++){x.fillStyle=f%2?mid:hi;x.beginPath();const bx=c+sd*W*.06,by=c-W*.02;
      x.moveTo(bx,by);x.quadraticCurveTo(c+sd*W*(.2+f*.025),c-W*(.26-f*.03),c+sd*W*(.34-f*.012),c-W*(.1-f*.055));
      x.quadraticCurveTo(c+sd*W*(.2),c+W*(.0+f*.02),bx,by+W*.06);x.fill();x.strokeStyle=dk;x.lineWidth=W*.006;x.stroke()}}
  x.fillStyle=hi;x.beginPath();x.ellipse(c,c+W*.03,W*.08,W*.14,0,0,7);x.fill();x.strokeStyle=dk;x.lineWidth=W*.008;x.stroke();
  x.beginPath();x.ellipse(c+W*.015,c-W*.17,W*.045,W*.05,0,0,7);x.fill();x.stroke();
  x.fillStyle=dk;x.beginPath();x.moveTo(c+W*.05,c-W*.175);x.lineTo(c+W*.1,c-W*.16);x.lineTo(c+W*.05,c-W*.145);x.fill();
  x.beginPath();x.arc(c+W*.028,c-W*.18,W*.008,0,7);x.fill();
  // Schild auf der Brust
  x.fillStyle=mid;x.beginPath();x.moveTo(c-W*.07,c-W*.06);x.lineTo(c+W*.07,c-W*.06);x.lineTo(c+W*.07,c+W*.05);x.quadraticCurveTo(c,c+W*.15,c-W*.07,c+W*.05);x.closePath();x.fill();x.stroke();
  for(let i=-2;i<=2;i++){x.fillStyle=i%2?hi:dk;x.fillRect(c+i*W*.025-W*.008,c-W*.03,W*.016,W*.09)}
  // Fänge mit Zweig und Pfeilen (stilisiert)
  x.strokeStyle=dk;x.lineWidth=W*.012;x.beginPath();x.moveTo(c-W*.06,c+W*.18);x.quadraticCurveTo(c-W*.16,c+W*.22,c-W*.22,c+W*.16);x.stroke();
  x.beginPath();x.moveTo(c+W*.06,c+W*.18);x.lineTo(c+W*.22,c+W*.24);x.stroke();
  if(!bump){const g=x.createRadialGradient(c*.7,c*.6,W*.05,c,c,W*.5);g.addColorStop(0,'rgba(255,230,180,.18)');g.addColorStop(1,'rgba(40,20,5,.35)');x.fillStyle=g;x.fillRect(0,0,W,H)}}
function star(x,cx,cy,R,col){x.fillStyle=col;x.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?R*.45:R;x.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr)}x.fill()}

let _art=null;
export function eagleTextures(){if(!_art)_art={map:tex(1024,1024,(x,W,H)=>eagleArt(x,W,H)),bump:tex(512,512,(x,W,H)=>eagleArt(x,W,H,{bump:true}))};_art.bump.colorSpace=THREE.NoColorSpace;for(const t of [_art.map,_art.bump]){t.center.set(.5,.5);t.rotation=-Math.PI/2}return _art}

export function makePencil(){const g=new THREE.Group();
  const body=cyl(.0045,.0045,.15,paint('#f5c518',{seed:61,rough:.45}),6);body.rotation.z=Math.PI/2;g.add(outline(body,1.12,.9));
  const tip=cyl(.0001,.0045,.02,paint('#e8c690',{seed:62}),6);tip.rotation.z=Math.PI/2;tip.position.x=.085;g.add(tip);
  const lead=cyl(.0001,.0012,.006,paint('#2b2b2b',{seed:63}),8);lead.rotation.z=-Math.PI/2;lead.position.x=.096;g.add(lead);
  const fer=cyl(.0048,.0048,.012,paint('#b8b8b0',{seed:64,metal:.7,rough:.3}),12);fer.rotation.z=Math.PI/2;fer.position.x=-.081;g.add(fer);
  const er=cyl(.0046,.0046,.012,paint('#ef8fb3',{seed:65}),12);er.rotation.z=Math.PI/2;er.position.x=-.093;g.add(er);
  return g}

// Kapsel: Metall-Zylinder (Hohlraum), oben die dünne Membran, seitlich die Stabantenne
export function makeCapsule(){const g=new THREE.Group();const met=paint('#c7cad2',{seed:71,metal:.35,rough:.38});
  const body=cyl(.013,.013,.032,met,28);body.rotation.x=Math.PI/2;g.add(outline(body,1.08,.9));
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.0128,.0016,8,28),paint('#8f939c',{seed:72,metal:.9,rough:.25}));ring.position.z=.016;g.add(ring);
  const memGeo=new THREE.CircleGeometry(.0118,40,0,Math.PI*2);
  const mem=new THREE.Mesh(memGeo,new THREE.MeshStandardMaterial({color:0xd9dde6,metalness:.45,roughness:.2,side:THREE.DoubleSide}));mem.position.z=.0165;g.add(mem);
  const base=memGeo.attributes.position.array.slice();
  const ant=cyl(.0012,.0012,.17,paint('#c9ccd3',{seed:73,metal:.9,rough:.2}),10);ant.position.set(.0,-.095,0);g.add(ant);
  const antTip=new THREE.Mesh(new THREE.SphereGeometry(.0022,10,8),paint('#c9ccd3',{seed:73,metal:.9,rough:.2}));antTip.position.set(0,-.18,0);g.add(antTip);
  const glowM=glow('#57d6ff',0);const aglow=new THREE.Mesh(new THREE.CylinderGeometry(.0035,.0035,.172,10),glowM);aglow.position.copy(ant.position);aglow.material.transparent=true;aglow.material.opacity=0;aglow.userData.noAO=true;g.add(aglow);
  g.userData={mem,base,ant,aglow};
  g.userData.wobble=(t,amp)=>{const p=memGeo.attributes.position;for(let i=0;i<p.count;i++){const x=base[i*3],y=base[i*3+1];const rr=Math.hypot(x,y)/.0118;
      p.array[i*3+2]=amp*.0035*(1-rr*rr)*Math.sin(t*38+rr*5)*Math.sin(t*11.3+1)}p.needsUpdate=true;memGeo.computeVertexNormals()};
  g.userData.antGlow=(v)=>{aglow.material.opacity=v*.6;aglow.material.emissiveIntensity=v*2.2;aglow.visible=v>0.01};
  return g}

// Plakette (Radius R), Vorderseite schaut nach +z. update({explode,xray,wobble,antGlow,t})
export function makeEagle({R=.3}={}){const G=new THREE.Group();const art=eagleTextures();
  const wood=paint('#7a4a26',{seed:81,rough:.6});
  const frontMat=new THREE.MeshStandardMaterial({map:art.map,bumpMap:art.bump,bumpScale:2.2,roughness:.55,transparent:true,opacity:1});
  const back=cyl(R,R,.035,wood,48);back.rotation.x=Math.PI/2;back.position.z=-.03;G.add(outline(back,1.03,.9));
  const front=new THREE.Group();const fd=new THREE.Mesh(new THREE.CylinderGeometry(R*.985,R*.985,.03,64),[new THREE.MeshStandardMaterial({color:0x7a4a26,roughness:.6,transparent:true}),frontMat,new THREE.MeshStandardMaterial({color:0x7a4a26,transparent:true})]);
  fd.rotation.x=Math.PI/2;fd.castShadow=fd.receiveShadow=true;front.add(outline(fd,1.03,.9));
  // Zylinder-Kappe zeigt nach +y; nach Drehung um x zeigt sie nach +z. UV der Kappe drehen, damit der Adler aufrecht steht
  front.position.z=.003;G.add(front);
  const cap=makeCapsule();cap.scale.setScalar(2.2);cap.position.set(0,.12,-.012);cap.rotation.z=0;G.add(cap);cap.visible=false;
  const cavity=new THREE.Mesh(new THREE.CircleGeometry(.07,32),new THREE.MeshStandardMaterial({color:0x2a160b,roughness:.9}));cavity.position.set(0,.05,-.0115);cavity.visible=false;G.add(cavity);
  G.userData={front,back,cap,cavity,frontMat,fd};
  G.userData.update=({explode=0,xray=0,wobble=0,antGlow=0,t=0}={})=>{
    const e=explode;front.position.set(0,e*.05,.003+e*.32);front.rotation.set(-e*.35,e*.25,e*.12);
    back.position.z=-.03-e*.12;cap.visible=e>0.001||xray>0.001;cavity.visible=cap.visible;cap.position.set(e*-.05,.12+e*.02,-.012+e*.12);cap.rotation.set(e*.4,e*.6,0);
    const op=1-xray*.78;fd.material.forEach(m=>{m.opacity=op;m.transparent=op<.999;m.depthWrite=op>.5});
    fd.children.forEach(o=>{o.material.opacity=.9*op});
    cap.userData.wobble(t,wobble);cap.userData.antGlow(antGlow)};
  return G}
