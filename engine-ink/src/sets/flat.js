// Set: Untermiet-Zimmer in London, 1964 (eigene Gestaltung). Dominant: Senfgelb/Creme-Tapete + Holz, Akzent: Türkis-Rot.
// Fenster hinten mit nebligen Dächern und Schornsteinen. Tisch mit Zeitung (Olympia-Kader), Foto der Tochter, Wandkalender mit Kreis,
// Speer in der Ecke, Bett, Werkzeugkiste, Hobelspäne; die Kiste wird in der Mitte gebaut.
// Zustände: circle (0..1 Kreis im Kalender), crate (false = keine Kiste), build/lid/door/perth/cod/tins (an die Kiste), cross (0..1 Name durchgestrichen)
import * as THREE from 'three';
import {box,cyl,sph,at,outline,paint,tex,rng,dabs,grime,inkLine,signTex,planeWith,glow,room,wallTex,planksTex,frame,noAO} from '../common.js';
import {makeCrate,CR} from './crate.js';
export const R={x0:-2.4,x1:2.4,z0:-2.0,z1:2.5,h:2.8};
export const TABLE={x:1.45,y:.76,z:-1.15};
export const CAL={x:R.x1-.03,y:1.65,z:.2};
export const CRATE={x:-.25,z:.15};
export const JAV={x:-2.2,z:-1.8};

function paperTex(cross){return tex(900,1200,(x,w,h)=>{x.fillStyle='#f1ead8';x.fillRect(0,0,w,h);dabs(x,0,0,w,h,'#f1ead8',300,rng(711),[.03,.06]);
  x.fillStyle='#231a17';x.textAlign='center';x.font='900 92px Georgia,serif';x.fillText('THE DAILY POST',w/2,110);x.fillRect(40,135,w-80,8);x.fillRect(40,150,w-80,3);
  x.font='900 112px Poppins';x.fillText('TOKYO 1964',w/2,300);x.font='800 70px Poppins';x.fillText('OLYMPIC TEAM',w/2,390);x.fillText('NAMED',w/2,470);
  x.textAlign='left';x.font='700 46px Poppins';const names=['JAVELIN','R. SPIERS','D. KELLY','M. BROOKS'];
  names.forEach((n,i)=>{x.fillStyle=i===0?'#c9342b':'#231a17';x.fillText(n,110,600+i*70)});
  if(cross>0){x.strokeStyle='#d6322b';x.lineWidth=14;x.lineCap='round';x.beginPath();x.moveTo(96,656);x.lineTo(96+330*cross,656);x.stroke();
    if(cross>=1){x.font='italic 800 44px Poppins';x.fillStyle='#d6322b';x.fillText('INJURED',470,668)}}
  x.fillStyle='rgba(35,26,23,.4)';for(let i=0;i<9;i++)x.fillRect(110,900+i*30,w-220-((i*53)%120),10);
  x.strokeStyle='#231a17';x.lineWidth=4;x.strokeRect(560,560,250,250);x.fillStyle='#8a8f9a';x.fillRect(570,570,230,230);x.fillStyle='#e8e2d4';x.beginPath();x.moveTo(620,780);x.lineTo(700,600);x.lineTo(760,780);x.fill()})}
function calTex(c){return tex(700,900,(x,w,h)=>{x.fillStyle='#fbf7ec';x.fillRect(0,0,w,h);x.fillStyle='#2f4f7a';x.fillRect(0,0,w,190);
  x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.font='900 96px Poppins';x.fillText('1964',w/2,98);
  x.fillStyle='#231a17';x.font='700 44px Poppins';for(let i=0;i<35;i++){const cx=70+(i%7)*94,cy=260+Math.floor(i/7)*120;x.globalAlpha=i<30?1:.25;x.fillText(String(i%31+1),cx,cy)}x.globalAlpha=1;
  // Geburtstag: Tag 21 (Kuchen-Skizze), Kreis zeichnet sich
  const cx=70+(20%7)*94,cy=260+Math.floor(20/7)*120;x.font='60px serif';
  if(c>0){x.strokeStyle='#e8322b';x.lineWidth=12;x.lineCap='round';x.beginPath();x.ellipse(cx,cy,62,52,-.2,-1.6,-1.6+c*6.6);x.stroke()}
  if(c>=1){x.fillStyle='#ff5d8f';x.fillRect(cx-40,cy+60,80,40);x.fillStyle='#ffd23f';for(const d of [-22,0,22])x.fillRect(cx+d-4,cy+36,8,24);
    x.fillStyle='#e8322b';x.font='800 40px Poppins';x.fillText('3!',cx+90,cy+70)}})}

export function buildFlat(scene,origin){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(7101);const W=R.x1-R.x0,D=R.z1-R.z0;
  const wm={};const wallMat=k=>wm[k]||(wm[k]=new THREE.MeshStandardMaterial({map:wallTex(k==='B'||k==='F'?W+.3:D,R.h,{B:711,L:712,R:713,F:714}[k],{top:'#e8c766',bottom:'#2f7a72',band:.9,bricks:false,pattern:'damask',P:200}),roughness:.85}));
  room(G,R,{wallMat,floorMat:new THREE.MeshStandardMaterial({map:planksTex(W,D,715,{base:'#a8703f',pw:.15,P:170}),roughness:.6}),ceilMat:paint('#f1e6cc',{seed:716}),
    holes:{B:[{a0:-.9,a1:.7,y0:1.0,y1:2.35}]}});
  // Blick aus dem Fenster: neblige Dächer, Schornsteine, Rauch
  const outT=tex(1400,900,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#c9d2dc');g.addColorStop(1,'#e9e4d8');x.fillStyle=g;x.fillRect(0,0,w,h);const rr=rng(717);
    for(const [col,y0,a] of [['#9aa4b4',.5,.7],['#7a8394',.62,.9],['#5a6270',.76,1]]){x.fillStyle=col;x.globalAlpha=a;let xx=-20;while(xx<w){const bw=90+rr()*140,bh=h*(.12+rr()*.14);x.beginPath();x.moveTo(xx,h);x.lineTo(xx,h*y0+bh*.3);x.lineTo(xx+bw/2,h*y0-bh*.2);x.lineTo(xx+bw,h*y0+bh*.3);x.lineTo(xx+bw,h);x.fill();
      for(let k=0;k<2;k++){const cx=xx+bw*(.25+rr()*.5);x.fillRect(cx,h*y0-bh*.55,22,bh*.5);x.fillStyle='#c46a4a';x.fillRect(cx-2,h*y0-bh*.6,26,10);x.fillStyle=col}xx+=bw+6}}
    x.globalAlpha=.35;x.fillStyle='#fff';for(let i=0;i<10;i++){x.beginPath();x.ellipse(rr()*w,h*(.25+rr()*.4),160+rr()*200,30+rr()*30,0,0,7);x.fill()}x.globalAlpha=1});
  const out=new THREE.Mesh(new THREE.PlaneGeometry(4.2,2.6),new THREE.MeshBasicMaterial({map:outT,color:new THREE.Color(1.05,1.05,1.05)}));out.position.set(-.1,1.7,R.z0-1.2);out.userData.noAO=true;G.add(out);
  const wf=paint('#f4efe6',{seed:718});for(const xx of [-.9,-.1,.7]){const b=box(.07,1.4,.12,wf,{bevel:.01});at(b,xx,1.675,R.z0+.02);G.add(b)}for(const yy of [1.0,1.68,2.35]){const b=box(1.66,.07,.12,wf,{bevel:.01});at(b,-.1,yy,R.z0+.02);G.add(b)}
  const sill=box(1.8,.06,.25,wf,{bevel:.02});at(sill,-.1,.98,R.z0+.1);G.add(sill);
  const pot=cyl(.09,.07,.15,paint('#c4643f',{seed:719}),12);at(pot,.45,1.09,R.z0+.12);G.add(pot);for(let i=0;i<5;i++){const lf=sph(.06,paint('#3d8a45',{seed:720+i}));lf.scale.set(1,1.6,.6);at(lf,.45+(r()-.5)*.1,1.22+r()*.06,R.z0+.12);G.add(lf)}
  // Gardinen
  for(const s of [-1,1]){const cu=new THREE.Mesh(new THREE.PlaneGeometry(.55,1.6,8,1),new THREE.MeshStandardMaterial({map:tex(128,256,(x,w,h)=>{x.fillStyle='#c9342b';x.fillRect(0,0,w,h);x.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<w;i+=16)x.fillRect(i,0,7,h);x.fillStyle='#f4efe6';for(let y=10;y<h;y+=40)for(let i=8;i<w;i+=32){x.beginPath();x.arc(i,y,4,0,7);x.fill()}}),roughness:.9,side:THREE.DoubleSide}));
    const P=cu.geometry.attributes.position;for(let j=0;j<P.count;j++)P.setZ(j,Math.sin(P.getX(j)*22)*.04);cu.geometry.computeVertexNormals();at(cu,-.1+s*1.12,1.65,R.z0+.12);G.add(cu)}
  // Bett links
  const bedM=paint('#6b4228',{seed:721});const bed=new THREE.Group();const fr=box(1.0,.35,2.0,bedM,{bevel:.04});fr.position.y=.22;bed.add(fr);const mat=box(.95,.18,1.9,paint('#f4efe6',{seed:722}),{bevel:.07});mat.position.y=.47;bed.add(mat);
  const blanket=box(.98,.06,1.3,new THREE.MeshStandardMaterial({map:tex(256,320,(x,w,h)=>{x.fillStyle='#2f4f7a';x.fillRect(0,0,w,h);x.strokeStyle='#ffd23f';x.lineWidth=10;for(let i=0;i<w;i+=48){x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke()}x.strokeStyle='#c9342b';x.lineWidth=6;for(let i=0;i<h;i+=48){x.beginPath();x.moveTo(0,i);x.lineTo(w,i);x.stroke()}}),roughness:.95}),{bevel:.03});blanket.position.set(0,.58,.3);bed.add(blanket);
  const pill=box(.6,.14,.35,paint('#fbf8ef',{seed:723}),{bevel:.07});pill.position.set(0,.62,-.7);bed.add(pill);const hb=box(1.0,.9,.07,bedM,{bevel:.03});hb.position.set(0,.6,-1.0);bed.add(hb);
  at(bed,-1.75,0,-.85);G.add(bed);
  // Speer in der Ecke + Laufschuhe + Medaille an der Wand
  const jav=new THREE.Group();const sh=cyl(.016,.016,2.5,paint('#e8d2a0',{seed:724}),8);sh.position.y=1.25;jav.add(sh);const tip=new THREE.Mesh(new THREE.ConeGeometry(.024,.16,8),paint('#b9bcc4',{seed:725,metal:.4}));tip.position.y=2.58;jav.add(tip);
  const grip=cyl(.022,.022,.2,paint('#c9342b',{seed:726}),8);grip.position.y=1.2;jav.add(grip);at(jav,JAV.x,0,JAV.z,0,.12,-.1);G.add(jav);
  frame(G,.45,.45,(x,w,h)=>{x.fillStyle='#2f4f7a';x.fillRect(0,0,w,h);x.fillStyle='#e0b040';x.beginPath();x.arc(w/2,h*.58,w*.26,0,7);x.fill();x.fillStyle='#c9342b';x.fillRect(w*.4,0,w*.2,h*.4);x.fillStyle='#231a17';x.font=`900 ${w*.2}px Poppins`;x.textAlign='center';x.textBaseline='middle';x.fillText('1',w/2,h*.6)},{x:-1.75,y:1.9,z:R.z0+.04,frameCol:'#2a1e14'});
  // Tisch rechts hinten: Zeitung, Foto der Tochter, Teetasse, Lampe
  const wood=paint('#7a4a26',{seed:727,rough:.55});const tb=box(1.2,.06,.75,wood,{bevel:.02});at(tb,TABLE.x,TABLE.y-.03,TABLE.z);G.add(outline(tb,1.02,.85,{boil:false}));
  for(const [dx,dz] of [[-.54,-.3],[.54,-.3],[-.54,.3],[.54,.3]]){const l=box(.05,TABLE.y-.06,.05,wood,{bevel:.01});at(l,TABLE.x+dx,(TABLE.y-.06)/2,TABLE.z+dz);G.add(l)}
  const PT=[0,.25,.5,.75,1].map(paperTex);const paper=new THREE.Mesh(new THREE.PlaneGeometry(.42,.56),new THREE.MeshStandardMaterial({map:PT[0],roughness:.9}));paper.rotation.set(-Math.PI/2,0,.12);paper.position.set(TABLE.x-.2,TABLE.y+.004,TABLE.z+.08);paper.userData.noAO=true;G.add(paper);
  const photo=new THREE.Group();const pf=box(.26,.32,.025,paint('#c9a14a',{seed:728,metal:.5,rough:.3}),{bevel:.008});photo.add(pf);
  const pic=planeWith(tex(260,320,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#bfe3ff');g.addColorStop(1,'#ffe7b0');x.fillStyle=g;x.fillRect(0,0,w,h);
    x.fillStyle='#f48fb1';x.strokeStyle='#231a17';x.lineWidth=8;x.beginPath();x.ellipse(w/2,h*.62,w*.3,h*.3,0,0,7);x.fill();x.stroke();
    x.fillStyle='#fff';for(const s of [-1,1]){x.beginPath();x.arc(w/2+s*24,h*.56,15,0,7);x.fill();x.stroke()}x.fillStyle='#231a17';for(const s of [-1,1]){x.beginPath();x.arc(w/2+s*22,h*.57,6,0,7);x.fill()}
    x.beginPath();x.arc(w/2,h*.66,16,.2,2.9);x.stroke();x.fillStyle='#ffd23f';x.beginPath();x.moveTo(w/2,h*.33);x.lineTo(w/2-50,h*.26);x.lineTo(w/2-50,h*.4);x.closePath();x.moveTo(w/2,h*.33);x.lineTo(w/2+50,h*.26);x.lineTo(w/2+50,h*.4);x.closePath();x.fill();x.stroke();
    x.fillStyle='#231a17';x.font='800 30px Poppins';x.textAlign='center';x.fillText('ADELAIDE',w/2,h*.97)}),.22,.27,{rough:.6});pic.position.z=.014;photo.add(pic);
  const leg=box(.03,.2,.03,wood,{bevel:.005});leg.position.set(0,-.08,-.07);leg.rotation.x=.5;photo.add(leg);at(photo,TABLE.x+.32,TABLE.y+.16,TABLE.z-.12,-.35,-.12);G.add(photo);
  const cup=cyl(.045,.035,.08,paint('#f4efe6',{seed:729}),14);at(cup,TABLE.x+.05,TABLE.y+.04,TABLE.z+.25);G.add(cup);
  const lamp=new THREE.Group();const lb=cyl(.07,.09,.03,paint('#2f6a58',{seed:730}),12);lamp.add(lb);const ls=cyl(.012,.012,.35,paint('#c9a14a',{seed:731,metal:.5}),6);ls.position.y=.18;lamp.add(ls);
  const shd=new THREE.Mesh(new THREE.CylinderGeometry(.08,.16,.15,16,1,true),new THREE.MeshStandardMaterial({color:0xf2dca8,emissive:0xffc070,emissiveIntensity:.8,side:THREE.DoubleSide}));shd.position.y=.38;lamp.add(shd);at(lamp,TABLE.x+.45,TABLE.y,TABLE.z+.15);G.add(lamp);
  const chair=new THREE.Group();const cs=box(.42,.05,.42,wood,{bevel:.02});cs.position.y=.45;chair.add(cs);const cb=box(.42,.5,.05,wood,{bevel:.02});cb.position.set(0,.72,.2);chair.add(cb);
  for(const [dx,dz] of [[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]]){const l=box(.04,.44,.04,wood,{bevel:.01});l.position.set(dx,.22,dz);chair.add(l)}at(chair,TABLE.x-.1,0,TABLE.z+.65,.3);G.add(chair);
  // Kalender rechts an der Wand
  const CT=[0,.25,.5,.75,1].map(calTex);const cal=new THREE.Mesh(new THREE.PlaneGeometry(.56,.72),new THREE.MeshStandardMaterial({map:CT[0],roughness:.85}));cal.rotation.y=-Math.PI/2;cal.position.set(CAL.x,CAL.y,CAL.z);cal.userData.noAO=true;G.add(cal);
  const nail=sph(.015,paint('#3a3430',{seed:732}));at(nail,CAL.x-.01,CAL.y+.38,CAL.z);G.add(nail);
  // Kommode rechts vorne mit Wasserkocher, Koffer
  const dr=box(.5,.85,1.1,paint('#8a5a33',{seed:733}),{bevel:.03});at(dr,R.x1-.28,.425,1.4);G.add(dr);for(let k=0;k<3;k++){const h=sph(.025,paint('#e0b04a',{seed:734,metal:.6,rough:.25}));at(h,R.x1-.53,.2+k*.26,1.4);G.add(h)}
  const kettle=sph(.12,paint('#c9ccd6',{seed:735,metal:.4,rough:.3}));kettle.scale.y=.85;at(kettle,R.x1-.28,.95,1.6);G.add(kettle);
  const suit=box(.7,.45,.22,paint('#5a3a22',{seed:736}),{bevel:.04});at(suit,-1.9,.23,1.2,.4);G.add(outline(suit,1.03,.85,{boil:false}));
  // Teppich, Hobelspäne, Bretter, Werkzeugkiste
  const rug=new THREE.Mesh(new THREE.PlaneGeometry(2.6,1.9),new THREE.MeshStandardMaterial({map:tex(512,380,(x,w,h)=>{x.fillStyle='#b8322b';x.fillRect(0,0,w,h);x.strokeStyle='#ffd23f';x.lineWidth=12;x.strokeRect(18,18,w-36,h-36);x.fillStyle='#2f7a72';x.fillRect(60,60,w-120,h-120);
    x.strokeStyle='#f4efe6';x.lineWidth=5;for(let i=0;i<5;i++){x.beginPath();x.ellipse(w/2,h/2,30+i*34,18+i*22,0,0,7);x.stroke()}}),roughness:.95}));rug.rotation.x=-Math.PI/2;rug.position.set(CRATE.x,.004,CRATE.z+.2);rug.receiveShadow=true;G.add(rug);
  const shav=paint('#f0cf8a',{seed:737});for(let i=0;i<40;i++){const s=new THREE.Mesh(new THREE.TorusGeometry(.03+r()*.02,.008,4,8,4),shav);s.rotation.set(r()*3,r()*3,r()*3);s.position.set(CRATE.x+(r()-.5)*2.2,.012,CRATE.z+(r()-.5)*1.6);G.add(s)}
  const planks=new THREE.Group();for(let i=0;i<4;i++){const p=box(1.5,.025,.16,paint('#c9965a',{seed:738+i}),{bevel:.005});p.position.set(0,.013+i*.026,i*.02);p.rotation.y=(r()-.5)*.1;planks.add(p)}at(planks,1.0,0,1.05,.35);G.add(planks);
  const tbx=new THREE.Group();const tbb=box(.55,.22,.25,paint('#c9342b',{seed:742}),{bevel:.02});tbb.position.y=.11;tbx.add(outline(tbb,1.03,.85,{boil:false}));const tbh=box(.4,.03,.03,paint('#3a3430',{seed:743}),{bevel:.01});tbh.position.y=.3;tbx.add(tbh);
  for(const dx of [-.18,.18]){const p=box(.03,.1,.03,paint('#3a3430',{seed:743}),{bevel:.01});p.position.set(dx,.26,0);tbx.add(p)}at(tbx,.95,0,-.55,-.4);G.add(tbx);
  // Deckenlampe
  const cord=cyl(.006,.006,.5,paint('#231a17',{seed:744}),4);at(cord,0,R.h-.25,.3);G.add(cord);const bulb=sph(.06,glow('#ffe2a0',4));bulb.userData.noAO=true;at(bulb,0,R.h-.52,.3);G.add(bulb);
  const crate=makeCrate({seed:751});at(crate.g,CRATE.x,0,CRATE.z);G.add(crate.g);
  return {G,R,origin,
    lighting:{'day-interior-window':{toLight:[.25,.7,-.9],center:[0,1,0],extent:4,fillPos:[1.4,2.3,1.6],practicals:[{pos:[0,R.h-.55,.3],color:'#ffd59a',intensity:1.6,distance:5}]},
              'office-lamp':{toLight:[.25,.7,-.9],center:[0,1,0],extent:4,practicals:[{pos:[0,R.h-.55,.3],color:'#ffd59a',intensity:3,distance:6},{pos:[TABLE.x+.45,TABLE.y+.4,TABLE.z+.15],color:'#ffc070',intensity:2,distance:3}]}},
    apply(o,t){cal.material.map=CT[Math.round(Math.min(1,o.circle??1)*4)];paper.material.map=PT[Math.round(Math.min(1,o.cross??1)*4)];
      crate.g.visible=o.crate!==false;crate.set(o)}};
}
