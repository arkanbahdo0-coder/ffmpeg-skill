// Set: lange Flussbrücke (eigene Gestaltung, kein Nachbau) – Gehweg mit aufgemalten Längenmarken, Geländer, Laternen,
// Fluss mit Lichtspiegelungen, Skyline-Silhouetten auf beiden Ufern. Dominant: Dämmerungsblau/Violett, Akzent: warme Laternen + bunte Farbmarken.
// Gehweg: Oberfläche y=0, z 0..2.2 (Geländer bei z=2.35, Fluss dahinter); Fahrbahn y=-.18, z -7.5..0.
// Zustände: paint (Anzahl sichtbarer Marken, stetig), kBase (Nummer der Marke 0), endMark (Endinschrift sichtbar), canX (Farbeimer x),
//   carX (Polizeiauto x, null = weg), beacon (Blaulicht an), works (Baustelle 0/1), day (Tageshimmel, auch über Preset), fresh (frische Farbe glänzt)
import * as THREE from 'three';
import {box,cyl,sph,at,outline,paint,tex,rng,dabs,grime,crack,signTex,planeWith,glow,noAO,blob} from '../common.js';

export const SM=1.287;            // 1 Smoot = Liegelänge der Hauptfigur (Skala 1) in m
export const MX0=-12;             // x der Marke 0 (lokal)
export const markX=k=>MX0+k*SM;
const MARK_COLS=['#ffd23f','#ff5d8f','#3ec1ff','#7cff6b','#ff8a1e','#c77dff'];

function skyTex(day){return tex(2048,1024,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);
  if(day){g.addColorStop(0,'#1f6fd8');g.addColorStop(.42,'#6fb0f5');g.addColorStop(.5,'#cfe6fa');g.addColorStop(1,'#7a98b8')}
  else{g.addColorStop(0,'#1c2246');g.addColorStop(.3,'#3a3666');g.addColorStop(.43,'#8a5a7e');g.addColorStop(.49,'#e8a070');g.addColorStop(.52,'#3a2f5a');g.addColorStop(1,'#141428')}
  x.fillStyle=g;x.fillRect(0,0,w,h);const r=rng(day?71:72);
  if(!day){for(let i=0;i<500;i++){x.globalAlpha=.25+r()*.6;x.fillStyle='#fff';x.fillRect(r()*w,r()*h*.3,1.6,1.6)}x.globalAlpha=1;
    x.fillStyle='#fff2d0';x.shadowColor='#fff2d0';x.shadowBlur=36;x.beginPath();x.arc(w*.3,h*.17,26,0,7);x.fill();x.shadowBlur=0}
  x.fillStyle=day?'rgba(255,255,255,.55)':'rgba(255,170,190,.16)';for(let i=0;i<18;i++){x.beginPath();x.ellipse(r()*w,h*(.18+r()*.26),90+r()*220,14+r()*22,0,0,7);x.fill()}})}

function skylineTex(seed,{h0=.25,h1=.95}={}){return tex(2048,512,(x,w,h)=>{x.clearRect(0,0,w,h);const r=rng(seed);
  // hintere Reihe heller (Dunst), vordere dunkler, Fenster warm
  for(const [col,sc,win] of [['#4a4668',.8,.12],['#24203a',1,.35]]){let xx=-20;while(xx<w){const bw=50+r()*120,bh=h*(h0+r()*(h1-h0))*sc;x.fillStyle=col;x.fillRect(xx,h-bh,bw,bh);
      if(r()<.25){x.beginPath();x.moveTo(xx,h-bh);x.lineTo(xx+bw/2,h-bh-20-r()*60);x.lineTo(xx+bw,h-bh);x.fill()}
      if(r()<.15){x.fillRect(xx+bw*.45,h-bh-50,6,50)}
      x.fillStyle='#ffcf6a';for(let k=0;k<bw*bh/500;k++)if(r()<win)x.fillRect(xx+4+r()*(bw-10),h-bh+8+r()*(bh-12),5,7);xx+=bw+3}}
  // Uferbäume
  x.fillStyle='#120f26';for(let i=0;i<120;i++){const cx=r()*w,rr=14+r()*26;x.beginPath();x.arc(cx,h-6,rr,0,7);x.fill()}x.fillRect(0,h-10,w,10)})}

function waterTex(){return tex(1024,1024,(x,w,h)=>{x.fillStyle='#1a1d48';x.fillRect(0,0,w,h);const r=rng(73);dabs(x,0,0,w,h,'#22285a',900,r,[.05,.12]);
  for(let i=0;i<500;i++){const y=r()*h;x.fillStyle=r()<.6?'rgba(255,200,120,.35)':'rgba(180,160,255,.25)';x.fillRect(r()*w,y,20+r()*80,2+r()*2)}})}

function concreteTex(seed,W,D,{base='#9a96a6',P=120}={}){const r=rng(seed);return tex(Math.round(W*P),Math.round(D*P),(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);
  dabs(x,0,0,w,h,base,Math.round(w*h/150),r,[.04,.1]);x.strokeStyle='rgba(40,30,50,.55)';x.lineWidth=3;
  for(let i=0;i*P*1.5<w;i++){x.beginPath();x.moveTo(i*P*1.5,0);x.lineTo(i*P*1.5,h);x.stroke()}
  grime(x,w,h,Math.round(w*h/1400),r);for(let i=0;i<W*1.5;i++)crack(x,r()*w,r()*h,30+r()*60,r)})}

const NUMC={};
function numTex(n,col){const k=n+col;if(NUMC[k])return NUMC[k];return NUMC[k]=tex(512,256,(x,w,h)=>{x.clearRect(0,0,w,h);x.font='900 190px Poppins';x.textAlign='center';x.textBaseline='middle';
  x.lineJoin='round';x.lineWidth=22;x.strokeStyle='rgba(20,14,30,.85)';x.strokeText(String(n),w/2,h/2+8);x.fillStyle=col;x.fillText(String(n),w/2,h/2+8);
  const r=rng(n*7+3);x.fillStyle=col;for(let i=0;i<6;i++){x.beginPath();x.arc(w*.2+r()*w*.6,h*.85+r()*20,4+r()*6,0,7);x.fill()}})}

function lamp(G,xp,zp){const g=new THREE.Group();const iron=paint('#2a2838',{seed:74,rough:.45,metal:.4});
  const base=cyl(.16,.22,.5,iron,12);base.position.y=.25;g.add(base);const pole=cyl(.06,.08,4.6,iron,10);pole.position.y=2.6;g.add(outline(pole,1.08,.8,{boil:false}));
  const arm=box(.9,.06,.06,iron,{bevel:.01});arm.position.set(0,4.75,-.35);arm.rotation.y=Math.PI/2;g.add(arm);
  const hood=new THREE.Mesh(new THREE.ConeGeometry(.34,.3,14),iron);hood.position.set(0,4.75,-.8);g.add(hood);
  const bulb=sph(.2,glow('#ffc878',7));bulb.scale.y=.8;bulb.position.set(0,4.55,-.8);bulb.userData.noAO=true;g.add(bulb);
  at(g,xp,0,zp);G.add(g);return g}

function policeCar(){const g=new THREE.Group();const white=paint('#f2f0ea',{seed:75,rough:.35,metal:.15}),blue=paint('#1f3f9a',{seed:76,rough:.4}),dark=paint('#1a1a22',{seed:77,rough:.5}),glass=new THREE.MeshStandardMaterial({color:0x1d2540,roughness:.08,metalness:.6});
  const low=box(4.4,.6,1.8,white,{bevel:.12});low.position.y=.65;g.add(outline(low,1.02,.9,{boil:false}));
  const stripe=box(4.42,.16,1.82,blue,{bevel:.05});stripe.position.y=.7;g.add(stripe);
  const cab=box(2.3,.55,1.6,white,{bevel:.14});cab.position.set(-.2,1.2,0);g.add(outline(cab,1.02,.9,{boil:false}));
  for(const sz of [-1,1]){const w=box(2.0,.38,.02,glass,{bevel:.01});w.position.set(-.2,1.22,sz*.8);g.add(w)}
  for(const sx of [-1,1]){const w=box(.02,.38,1.4,glass,{bevel:.01});w.position.set(-.2+sx*1.16,1.22,0);g.add(w)}
  const T=signTex([['POLICE',150,.55,900,'#1f3f9a']],{bg:'#f2f0ea',fg:'#1f3f9a',w:1024,h:256,accent:null,seed:78});
  for(const sz of [-1,1]){const p=planeWith(T,1.5,.375);p.position.set(.2,.58,sz*.915);if(sz<0)p.rotation.y=Math.PI;g.add(p)}
  const bar=box(.9,.14,.4,dark,{bevel:.04});bar.position.set(-.2,1.55,0);g.add(bar);
  const red=sph(.13,glow('#ff2a2a',0)),blu=sph(.13,glow('#2a6aff',0));red.position.set(-.48,1.66,0);blu.position.set(.08,1.66,0);red.userData.noAO=blu.userData.noAO=true;g.add(red,blu);
  for(const sx of [1.3,-1.3])for(const sz of [-.85,.85]){const w=cyl(.34,.34,.24,dark,18);w.rotation.x=Math.PI/2;w.position.set(sx,.34,sz);g.add(w);const hub=cyl(.16,.16,.26,paint('#b8bcc8',{seed:79,metal:.6}),12);hub.rotation.x=Math.PI/2;hub.position.set(sx,.34,sz);g.add(hub)}
  for(const sz of [-.6,.6]){const hl=sph(.12,glow('#fff4d0',1.2));hl.position.set(2.2,.75,sz);hl.userData.noAO=true;g.add(hl)}
  const sh=blob(5,2.4,.55);sh.position.y=.01;g.add(sh);
  g.userData.beacons=[red,blu];return g}

function paintCan(col){const g=new THREE.Group();const tin=paint('#c9ccd6',{seed:80,rough:.35,metal:.3});
  const c=cyl(.16,.16,.3,tin,20);c.position.y=.15;g.add(outline(c,1.06,.9,{boil:false}));
  const top=cyl(.15,.15,.02,paint(col,{seed:81,rough:.15}),20);top.position.y=.305;g.add(top);
  const lab=cyl(.162,.162,.14,paint(col,{seed:82,rough:.5}),20);lab.position.y=.15;g.add(lab);
  for(let i=0;i<3;i++){const d=box(.05,.12+i*.04,.02,paint(col,{seed:83,rough:.15}),{bevel:.01});d.position.set(-.08+i*.08,.24-i*.02,.16);g.add(d)}
  const hd=new THREE.Mesh(new THREE.TorusGeometry(.16,.012,6,20,Math.PI),tin);hd.position.y=.3;g.add(hd);return g}

export function buildBridge(scene,origin){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(7070);
  // Himmel (Dämmerung / Tag)
  const skyM=[skyTex(false),skyTex(true)].map(t=>new THREE.MeshBasicMaterial({map:t,side:THREE.BackSide,color:new THREE.Color(1.15,1.15,1.2),fog:false}));
  const sky=new THREE.Mesh(new THREE.SphereGeometry(180,48,24),skyM[0]);sky.userData.noAO=true;G.add(sky);
  // Fluss
  const wt=waterTex();wt.wrapS=wt.wrapT=THREE.RepeatWrapping;wt.repeat.set(8,8);
  const water=new THREE.Mesh(new THREE.PlaneGeometry(400,400),new THREE.MeshStandardMaterial({map:wt,roughness:.18,metalness:.55,color:new THREE.Color(1.3,1.3,1.4)}));water.rotation.x=-Math.PI/2;water.position.y=-6;water.userData.noAO=true;G.add(water);
  // Skylines auf beiden Ufern
  const sk1=skylineTex(74),sk2=skylineTex(75,{h0:.15,h1:.6});
  const bd1=new THREE.Mesh(new THREE.PlaneGeometry(320,40),new THREE.MeshBasicMaterial({map:sk1,transparent:true,fog:false,color:new THREE.Color(1.25,1.2,1.35)}));bd1.position.set(0,12,140);bd1.rotation.y=Math.PI;bd1.userData.noAO=true;G.add(bd1);
  const bd2=new THREE.Mesh(new THREE.PlaneGeometry(320,40),new THREE.MeshBasicMaterial({map:sk2,transparent:true,fog:false,color:new THREE.Color(1.25,1.2,1.35)}));bd2.position.set(0,12,-140);bd2.userData.noAO=true;G.add(bd2);
  const skyBD=[bd1,bd2];
  // Brückenkörper: Gehweg, Bordstein, Fahrbahn, Seitenträger
  const L=90;const swT=concreteTex(76,L,2.2,{base:'#c4bfcc'});
  const sw=new THREE.Mesh(new THREE.BoxGeometry(L,.35,2.2),new THREE.MeshStandardMaterial({map:swT,roughness:.75}));sw.position.set(0,-.175,1.1);sw.receiveShadow=true;sw.castShadow=true;G.add(sw);
  const curb=box(L,.12,.18,paint('#b6b2c0',{seed:77}),{bevel:.03});curb.position.set(0,-.06,.09);G.add(curb);
  const rdT=tex(2048,256,(x,w,h)=>{x.fillStyle='#3a3848';x.fillRect(0,0,w,h);dabs(x,0,0,w,h,'#3a3848',1600,rng(78),[.03,.08]);x.fillStyle='#e8d27a';for(let i=0;i<40;i++)x.fillRect(i*w/40,h*.48,w/80,6)});rdT.wrapS=THREE.RepeatWrapping;rdT.repeat.set(4,1);
  const road=new THREE.Mesh(new THREE.BoxGeometry(L,.3,7.5),new THREE.MeshStandardMaterial({map:rdT,roughness:.5,metalness:.05}));road.position.set(0,-.33,-3.75);road.receiveShadow=true;G.add(road);
  const girder=box(L,1.2,.4,paint('#5c5470',{seed:79}),{bevel:.05});girder.position.set(0,-.95,2.3);G.add(girder);
  const girder2=box(L,1.2,.4,paint('#5c5470',{seed:79}),{bevel:.05});girder2.position.set(0,-1.1,-7.6);G.add(girder2);
  // Geländer: Brüstung + Pfosten + Handlauf + Stäbe (instanziert)
  const iron=paint('#3a3550',{seed:80,rough:.45,metal:.35});
  const par=box(L,.25,.3,paint('#a8a2b6',{seed:81}),{bevel:.04});par.position.set(0,.125,2.35);G.add(par);
  const hand=box(L,.08,.12,iron,{bevel:.03});hand.position.set(0,1.1,2.35);G.add(outline(hand,1.04,.85,{boil:false}));
  const mid=box(L,.05,.06,iron,{bevel:.01});mid.position.set(0,.4,2.35);G.add(mid);
  const nb=Math.floor(L/.16);const bars=new THREE.InstancedMesh(new THREE.BoxGeometry(.03,.85,.03),iron,nb);const M=new THREE.Matrix4();
  for(let i=0;i<nb;i++){M.makeTranslation(-L/2+i*.16,.67,2.35);bars.setMatrixAt(i,M)}bars.castShadow=true;G.add(bars);
  for(let xx=-L/2;xx<=L/2;xx+=2.4){const p=box(.12,1.2,.16,iron,{bevel:.02});p.position.set(xx,.6,2.35);G.add(p)}
  // Gegenseite: Geländer am anderen Fahrbahnrand (einfacher)
  const hand2=box(L,.08,.1,iron,{bevel:.02});hand2.position.set(0,.85,-7.5);G.add(hand2);
  for(let xx=-L/2;xx<=L/2;xx+=2.4){const p=box(.1,1.0,.12,iron,{bevel:.02});p.position.set(xx,.35,-7.5);G.add(p)}
  // Laternen
  const lampXs=[-20,-6,8,22];lampXs.forEach(xx=>lamp(G,xx,2.25));
  // Marken + Zahlen (Pool von 48)
  const NM=48;const marks=[];
  for(let k=0;k<NM;k++){const col=MARK_COLS[k%MARK_COLS.length];const mg=new THREE.Group();
    const line=new THREE.Mesh(new THREE.PlaneGeometry(.07,1.5),new THREE.MeshStandardMaterial({color:new THREE.Color(col),roughness:.35,emissive:new THREE.Color(col),emissiveIntensity:.25}));line.rotation.x=-Math.PI/2;line.position.set(0,.004,1.0);mg.add(line);
    const num=new THREE.Mesh(new THREE.PlaneGeometry(1.0,.5),new THREE.MeshStandardMaterial({transparent:true,roughness:.35,emissive:new THREE.Color(1,1,1),emissiveIntensity:.25}));
    num.rotation.set(-Math.PI/2,0,Math.PI);num.position.set(.55,.006,.5);mg.add(num);noAO(mg);
    mg.position.x=markX(k);G.add(mg);marks.push({mg,line,num,col})}
  // Endinschrift
  const endT=tex(1024,512,(x,w,h)=>{x.clearRect(0,0,w,h);x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';
    for(const [t,y,s,c] of [['364.4',.3,220,'#ffd23f'],['SMOOTS',.62,130,'#ff5d8f'],['± 1 EAR',.86,90,'#3ec1ff']]){x.font=`900 ${s}px Poppins`;x.lineWidth=20;x.strokeStyle='rgba(20,14,30,.85)';x.strokeText(t,w/2,y*h);x.fillStyle=c;x.fillText(t,w/2,y*h)}});
  const endM=new THREE.Mesh(new THREE.PlaneGeometry(2.0,1.0),new THREE.MeshStandardMaterial({map:endT,transparent:true,roughness:.35,emissive:new THREE.Color(1,1,1),emissiveMap:endT,emissiveIntensity:.3}));
  endM.rotation.set(-Math.PI/2,0,Math.PI);endM.position.set(0,.007,.75);endM.userData.noAO=true;G.add(endM);
  // Brückenende: Steinpfeiler + Treppe (Sichtziel für Totale)
  const pier=box(1.4,2.2,1.4,paint('#8a8296',{seed:82}),{bevel:.06});
  // Farbeimer
  const can=paintCan('#ffd23f');G.add(can);
  // Polizeiauto
  const car=policeCar();car.position.set(0,-.18,-2.4);G.add(car);
  // Baustelle: Kegel + Absperrungen
  const works=new THREE.Group();const orange=paint('#ff7a1a',{seed:83,rough:.5}),wht=paint('#f4f2ea',{seed:84});
  for(let i=0;i<11;i++){const cg=new THREE.Group();const c=new THREE.Mesh(new THREE.ConeGeometry(.18,.6,16),orange);c.position.y=.3;c.castShadow=true;cg.add(outline(c,1.05,.85,{boil:false}));
    const b=cyl(.13,.155,.1,wht,16,{open:true});b.position.y=.3;cg.add(b);const ft=box(.4,.04,.4,paint('#222',{seed:85}),{bevel:.01});ft.position.y=.02;cg.add(ft);at(cg,-8+i*1.6,-.18,-.6);works.add(cg)}
  const bT=tex(512,64,(x,w,h)=>{for(let i=0;i<10;i++){x.fillStyle=i%2?'#f4f2ea':'#ff5a1a';x.beginPath();x.moveTo(i*w/10,0);x.lineTo(i*w/10+w/10,0);x.lineTo(i*w/10+w/20,h);x.lineTo(i*w/10-w/20,h);x.fill()}});
  for(const xx of [-4,4]){const bg=new THREE.Group();const pl=box(2.2,.3,.05,new THREE.MeshStandardMaterial({map:bT,roughness:.6}),{bevel:.01});pl.position.y=.9;bg.add(outline(pl,1.03,.9,{boil:false}));
    for(const sx of [-.95,.95]){const l=box(.06,.95,.06,wht,{bevel:.01});l.position.set(sx,.47,0);bg.add(l)}at(bg,xx,0,.6);works.add(bg)}
  const fresh=new THREE.Mesh(new THREE.PlaneGeometry(18,2.1),new THREE.MeshStandardMaterial({color:0xc8c4d2,roughness:.6}));fresh.rotation.x=-Math.PI/2;fresh.position.set(0,.002,1.1);fresh.receiveShadow=true;works.add(fresh);
  G.add(works);
  return {G,origin,outdoor:true,markX,SM,halo:'rgba(255,236,210,.55)',
    fog:{'blue-hour':[0x4a3f7a,40,170],'exterior-sunny':[0x9cc4f0,90,240],day:[0x9cc4f0,90,240],gold:[0xe8a070,40,170]},
    lighting:{'blue-hour':{toLight:[-.6,.55,.5],center:[0,0,0],extent:14,practicals:lampXs.slice(1,3).map(xx=>({pos:[xx,4.4,1.5],color:'#ffbe70',intensity:14,distance:15,decay:1.2})).concat([{pos:[-20,4.4,1.5],color:'#ffbe70',intensity:9,distance:13,decay:1.3}])},
      'exterior-sunny':{toLight:[-.5,.8,.6],center:[0,0,0],extent:14}},
    apply(o,t,preset,cam,lt){const day=preset==='exterior-sunny'||!!o.day;sky.material=skyM[day?1:0];
      const kb=o.kBase||0,pn=o.paint??NM;
      for(let k=0;k<NM;k++){const m=marks[k];const n=kb+k;const vis=k<pn;m.mg.visible=vis&&!o.works;
        if(vis){const u=Math.min(1,pn-k);m.line.scale.y=Math.max(.02,u);m.line.position.z=1.0-(1-u)*.75;
          const show=n%10===0&&n>0;m.num.visible=show&&u>=1;const nu=(o.numK===k)?Math.max(.001,Math.min(1,o.numU??1)):1;m.num.scale.set(nu,nu,1);if(o.numK===k&&(o.numU??1)<=.01)m.num.visible=false;if(show){const tx=numTex(n,m.col);if(m.num.material.map!==tx){m.num.material.map=tx;m.num.material.emissiveMap=tx;m.num.material.needsUpdate=true}}}}
      endM.visible=o.endMark!=null;if(o.endMark!=null)endM.position.x=o.endMark;
      can.visible=o.canX!=null;if(o.canX!=null)can.position.set(o.canX,0,o.canZ??.35);
      car.visible=o.carX!=null;if(o.carX!=null)car.position.x=o.carX;
      const bc=o.beacon?Math.floor(t*4)%2:-1;car.userData.beacons[0].material.emissiveIntensity=bc===0?9:(o.beacon?.6:0);car.userData.beacons[1].material.emissiveIntensity=bc===1?9:(o.beacon?.6:0);
      works.visible=!!o.works;}};
}
