// Sets für „Bike Lanes“ (New York 2011; eigene Gestaltung, Look „Spielzeugwelt“, keine echten Marken).
// buildAvenue: Avenue (Einbahnstraße) mit grünem Radweg entlang x (Mitte z=0, Breite 1,8), Pufferstreifen, 4 Fahrspuren (z -1,6..-15),
//   Bordstein + Gehweg Süd (z 1,1..5,6), Häuserzeilen Süd (ab z 5,6) und Nord (bis z -19), Skyline dahinter.
//   Hindernisse im Radweg (Zustände): taxi (x=AV.TAXI), cones (x=AV.CONES), truck (x=AV.TRUCK), cop (Streifenwagen im Radweg, x=AV.COP),
//   cop2 (Streifenwagen am Fahrbahnrand bei der Kontrolle, x=AV.STOP), traffic (fließender Verkehr), walkers (Passanten), lights (Blaulicht blinkt),
//   film (Kamera-Stativ am Gehwegrand bei x=film), tumble (Hütchen umgestoßen 0..1)
// buildLoft: Caseys Wohnung/Studio (Ziegelwand, großes Fenster mit Skyline, Schreibtisch mit Laptop). Zustände: screen 'edit'|'upload'|'views',
//   views (Zahl), up 0..1 (Upload-Balken), bent (verbogenes Rad an der Wand)
// buildPress: Pressekonferenz im Rathaus (Vorhang, Pult mit Mikrofonen, Reporter). Zustände: press (Reporter), flash (Blitzlichter)
import * as THREE from 'three';
import {boxUV,skyDome,horizon,brickMat,plankMat,stoneMat,flat,rbox,put,cylm,signPlane,lamp,tree,houseRow,window3,crowd,hex} from '../world.js';
import {rng,tex} from '../painted.js';
export const AV={TAXI:14,CONES:34,TRUCK:54,COP:76,STOP:4,LANE:0,CURB:1.1,WALK:.15};

// ---------- Fahrzeuge (eigene Formen, generische Beschriftung) ----------
const GLASS=new THREE.MeshStandardMaterial({color:'#3d5a78',roughness:.12,metalness:.25});
function wheelSet(g,xs,zs,r=.34){const tm=flat('#222226',{rough:.9}),hm=flat('#c9ccd2',{rough:.35,metal:.5});const W=[];
  for(const x of xs)for(const z of zs){const w=cylm(r,r,.24,tm,18);w.rotation.x=Math.PI/2;w.position.set(x,r,z);g.add(w);const h=cylm(r*.5,r*.5,.25,hm,12);h.rotation.x=Math.PI/2;h.position.set(x,r,z);g.add(h);W.push(w)}return W}
export function textPlane(txt,{w=1.2,h=.3,fg='#1f2a44',bg=null,font=800}={}){const t=tex(512,Math.round(512*h/w),(x,W,H)=>{if(bg){x.fillStyle=bg;x.fillRect(0,0,W,H)}else x.clearRect(0,0,W,H);
  x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.font=`${font} ${H*.72}px Poppins`;x.fillText(txt,W/2,H*.54)});
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:t,transparent:!bg,roughness:.5,alphaTest:bg?0:.3}));m.userData.noAO=true;return m}
export function car(G,x,z,{kind='sedan',col='#5b7fa8',ry=0}={}){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;G.add(g);
  const L=kind==='truck'?6.2:4.5,Wd=1.85;const body=flat(col,{rough:.35,metal:.15});const blink=[];
  if(kind==='truck'){put(g,rbox(1.9,1.7,Wd,body,.15),L/2-1.1,1.25,0);put(g,rbox(.06,.75,1.6,GLASS,.02),L/2-.14,1.65,0);for(const sd of [-1,1])put(g,rbox(.9,.6,.04,GLASS,.02),L/2-.9,1.65,sd*.93);
    const box=rbox(4.1,2.6,2.15,flat('#f2f0ea',{rough:.6}),.06);put(g,box,-L/2+2.05,1.75,0);put(g,rbox(4.2,.3,2.0,flat('#3a3d44'),.03),-L/2+2.05,.42,0);
    for(const sd of [-1,1]){const s=textPlane('DELIVERY',{w:3.2,h:.62,fg:'#c9342b',font:900});s.position.set(-L/2+2.05,2.0,sd*1.085);s.rotation.y=sd>0?0:Math.PI;g.add(s);
      const s2=textPlane('FRESH • FAST • LOCAL',{w:2.6,h:.26,fg:'#3a3d44',font:700});s2.position.set(-L/2+2.05,1.5,sd*1.085);s2.rotation.y=sd>0?0:Math.PI;g.add(s2)}
    wheelSet(g,[L/2-1.1,-L/2+1.1,-L/2+1.9],[-.85,.85],.42)}
  else{put(g,rbox(L,.72,Wd,body,.22),0,.68,0);const cab=rbox(2.3,.62,Wd-.12,body,.2);put(g,cab,-.15,1.3,0);
    put(g,rbox(.05,.52,Wd-.3,GLASS,.02),.98,1.3,0);put(g,rbox(.05,.5,Wd-.3,GLASS,.02),-1.28,1.3,0);for(const sd of [-1,1])put(g,rbox(1.9,.46,.04,GLASS,.02),-.15,1.32,sd*(Wd/2-.05));
    for(const sd of [-1,1]){put(g,rbox(.06,.14,.36,flat('#fff6d8',{emissive:'#fff2c0',ei:.5}),.02),L/2,.78,sd*.6);put(g,rbox(.06,.12,.3,flat('#d32f2f',{emissive:'#ff3030',ei:.3}),.02),-L/2,.8,sd*.65)}
    put(g,rbox(L+.1,.16,Wd+.06,flat('#2f3238'),.05),0,.36,0);wheelSet(g,[L/2-.85,-L/2+.85],[-.82,.82]);
    if(kind==='taxi'){const sg=textPlane('TAXI',{w:.62,h:.22,fg:'#1f1a17',bg:'#fff4c2',font:900});const box=rbox(.7,.26,.3,flat('#fff4c2',{emissive:'#ffe9a0',ei:.25}),.04);put(g,box,-.15,1.73,0);
      for(const sd of [-1,1]){const s=sg.clone();s.position.set(-.15,1.73,sd*.16);s.rotation.y=sd>0?0:Math.PI;g.add(s)}
      const ck=tex(512,64,(x,W,H)=>{for(let i=0;i<16;i++)for(let j=0;j<2;j++){x.fillStyle=(i+j)%2?'#1f1a17':'#f4c430';x.fillRect(i*W/16,j*H/2,W/16,H/2)}});
      for(const sd of [-1,1]){const p=new THREE.Mesh(new THREE.PlaneGeometry(3.6,.14),new THREE.MeshStandardMaterial({map:ck,roughness:.4}));p.position.set(0,.86,sd*(Wd/2+.012));p.rotation.y=sd>0?0:Math.PI;g.add(p)}}
    if(kind==='police'){for(const sd of [-1,1]){const st=rbox(L-.4,.16,.02,flat('#1f4fa8',{rough:.4}),.01);put(g,st,0,.82,sd*(Wd/2+.01));
        const tp=textPlane('POLICE',{w:1.5,h:.32,fg:'#1f3f8a',font:900});tp.position.set(-.2,.6,sd*(Wd/2+.015));tp.rotation.y=sd>0?0:Math.PI;g.add(tp)}
      put(g,rbox(.24,.1,1.3,flat('#2f3238'),.03),-.15,1.66,0);
      for(const [sd,c] of [[-1,'#2a5cff'],[1,'#ff2a2a']]){const l=rbox(.26,.14,.55,flat(c,{emissive:c,ei:1.2,rough:.3}),.04);put(g,l,-.15,1.76,sd*.32);blink.push(l)}
      const hood=textPlane('POLICE',{w:1.0,h:.24,fg:'#1f3f8a',font:900});hood.rotation.set(-Math.PI/2,0,-Math.PI/2);hood.position.set(1.55,1.05,0);g.add(hood)}}
  g.traverse(o=>{if(o.isMesh&&!o.userData.noAO){o.castShadow=true;o.receiveShadow=true}});
  return {g,L,blink}}
export function cone(G,x,z,{s=1}={}){const g=new THREE.Group();g.position.set(x,0,z);G.add(g);const o=flat('#f26a1b',{rough:.55}),w=flat('#f4f1ea',{rough:.5});
  put(g,rbox(.42*s,.04,.42*s,flat('#2b2626'),.02),0,.02,0);const c=new THREE.Mesh(new THREE.ConeGeometry(.16*s,.7*s,18),o);c.position.y=.39*s;c.castShadow=true;g.add(c);
  for(const [y,r] of [[.42,.095],[.58,.06]]){const b=new THREE.Mesh(new THREE.CylinderGeometry(r*s,(r+.022)*s,.09*s,18,1,true),w);b.position.y=y*s;g.add(b)}return g}
export function asphaltMat(tile=6){const r=rng(5);const t=tex(1024,1024,(x,W,H)=>{x.fillStyle='#5a5d63';x.fillRect(0,0,W,H);
  for(let i=0;i<70;i++){const gx=r()*W,gy=r()*H,rr=60+r()*180;const g=x.createRadialGradient(gx,gy,0,gx,gy,rr);g.addColorStop(0,r()<.5?'rgba(110,112,118,.22)':'rgba(60,62,68,.2)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(gx-rr,gy-rr,rr*2,rr*2)}
  for(let i=0;i<500;i++){x.fillStyle=r()<.5?'rgba(140,142,148,.35)':'rgba(55,57,62,.35)';x.fillRect(r()*W,r()*H,3,3)}
  x.strokeStyle='rgba(45,46,50,.5)';x.lineWidth=5;for(let i=0;i<4;i++){let px=r()*W,py=r()*H;x.beginPath();x.moveTo(px,py);for(let k=0;k<6;k++){px+=(r()-.5)*120;py+=(r()-.5)*120;x.lineTo(px,py)}x.stroke()}},{repeat:[1/tile,1/tile]});
  return new THREE.MeshStandardMaterial({map:t,roughness:.92})}
function laneTex(){return tex(2048,512,(x,W,H)=>{x.fillStyle='#3e9a58';x.fillRect(0,0,W,H);const r=rng(9);
  for(let i=0;i<120;i++){x.fillStyle=r()<.5?'rgba(255,255,255,.05)':'rgba(0,40,10,.06)';x.beginPath();x.ellipse(r()*W,r()*H,20+r()*60,8+r()*20,0,0,7);x.fill()}
  x.fillStyle='#f4f4ee';x.fillRect(0,0,W,18);x.fillRect(0,H-18,W,18);
  // Fahrrad-Piktogramm + Pfeil (Straßenmarkierung, generisch)
  x.save();x.translate(W*.32,H/2);x.rotate(Math.PI/2);x.strokeStyle='#f4f4ee';x.lineWidth=16;x.lineCap='round';
  for(const sx of [-70,70]){x.beginPath();x.arc(sx,40,52,0,7);x.stroke()}x.beginPath();x.moveTo(-70,40);x.lineTo(-20,-30);x.lineTo(40,-30);x.lineTo(70,40);x.moveTo(-20,-30);x.lineTo(5,40);x.lineTo(40,-30);x.moveTo(40,-30);x.lineTo(30,-62);x.lineTo(55,-62);x.moveTo(-28,-48);x.lineTo(-6,-48);x.stroke();
  x.fillStyle='#f4f4ee';x.beginPath();x.arc(0,-130,26,0,7);x.fill();x.restore();
  x.save();x.translate(W*.72,H/2);x.fillStyle='#f4f4ee';x.beginPath();x.moveTo(-150,-26);x.lineTo(60,-26);x.lineTo(60,-80);x.lineTo(170,0);x.lineTo(60,80);x.lineTo(60,26);x.lineTo(-150,26);x.closePath();x.fill();x.restore()},{repeat:[1,1]})}
function skyline(G,{R=95,seed=7,n=46,arc=[-Math.PI,Math.PI]}={}){const r=rng(seed);const winT=tex(256,512,(x,W,H)=>{x.fillStyle='#ffffff';x.fillRect(0,0,W,H);x.fillStyle='rgba(60,80,110,.55)';for(let j=0;j<24;j++)for(let i=0;i<6;i++)x.fillRect(12+i*40,10+j*21,26,13)},{repeat:[1,1]});
  for(let i=0;i<n;i++){const a=arc[0]+(arc[1]-arc[0])*r();const d=R*(.85+r()*.4);const h=22+r()*r()*80,w=7+r()*10;
    const t=winT.clone();t.needsUpdate=true;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(w/8,h/14);
    const col=['#b8c4d4','#c9c2b4','#aab6c8','#d4cbbd','#9fb0c4'][Math.floor(r()*5)];
    const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,w),new THREE.MeshStandardMaterial({color:col,map:t,roughness:.8,fog:true}));m.position.set(Math.sin(a)*d,h/2-1,Math.cos(a)*d);m.rotation.y=r()*1.5;m.userData.noAO=true;G.add(m);
    if(r()<.25){const sp=new THREE.Mesh(new THREE.ConeGeometry(w*.35,h*.25,4),new THREE.MeshStandardMaterial({color:hex(col,.95),roughness:.6}));sp.position.set(m.position.x,h-1+h*.12,m.position.z);sp.userData.noAO=true;G.add(sp)}}}
export function hydrant(G,x,z){const g=new THREE.Group();g.position.set(x,AV.WALK,z);G.add(g);const m=flat('#c9342b',{rough:.45});put(g,cylm(.12,.14,.55,m,14),0,.28,0);
  const top=new THREE.Mesh(new THREE.SphereGeometry(.13,14,8,0,Math.PI*2,0,Math.PI/2),m);top.position.y=.55;g.add(top);const n=cylm(.05,.05,.36,m,10);n.rotation.x=Math.PI/2;n.position.y=.4;g.add(n);return g}
export function streetLight(G,x,z){const g=new THREE.Group();g.position.set(x,AV.WALK,z);G.add(g);const m=flat('#5a6068',{rough:.45,metal:.3});put(g,cylm(.07,.1,7,m,10),0,3.5,0);
  const arm=cylm(.05,.05,2.2,m,8);arm.rotation.x=Math.PI/2;arm.position.set(0,6.9,-1.05);g.add(arm);put(g,rbox(.35,.14,.6,flat('#5a6068'),.05),0,6.85,-2.1);return g}
export function trashCan(G,x,z){const g=new THREE.Group();g.position.set(x,AV.WALK,z);G.add(g);const m=flat('#3f6b4f',{rough:.6});const c=new THREE.Mesh(new THREE.CylinderGeometry(.3,.26,.85,16,1,true),m);c.position.y=.43;c.castShadow=true;g.add(c);
  const lid=new THREE.Mesh(new THREE.TorusGeometry(.3,.03,6,20),m);lid.rotation.x=Math.PI/2;lid.position.y=.86;g.add(lid);return g}

// ================= Avenue =================
export function buildAvenue(scene,origin,opts={}){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(2011);
  skyDome(G,{seed:20,clouds:16,sun:[.55,.18]});
  horizon(G,{R:130,seed:21,hills:false,layers:[['#9cb2c8',.6,1],['#b8c8da',.45,1.12]]});
  skyline(G,{R:105,seed:22,n:60});
  const asp=asphaltMat(6);
  const road=new THREE.Mesh(boxUV(new THREE.PlaneGeometry(260,15.2).rotateX(-Math.PI/2)),asp);road.position.set(30,0,-8.3);road.receiveShadow=true;G.add(road);
  const lane=new THREE.Mesh(new THREE.PlaneGeometry(260,1.8).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:laneTex(),roughness:.8}));lane.material.map.wrapS=THREE.RepeatWrapping;lane.material.map.repeat.set(260/9,1);
  lane.position.set(30,.006,0);lane.receiveShadow=true;G.add(lane);
  // Pufferstreifen mit Schraffur, Fahrspur-Striche
  const white=flat('#f1f0ea',{rough:.7});
  for(let x=-100;x<160;x+=2.4){const h=rbox(.12,.01,.9,white,.004);h.position.set(x,.008,-1.25);h.rotation.y=.6;h.castShadow=false;G.add(h)}
  put(G,rbox(260,.01,.1,white,.004),30,.008,-.95).castShadow=false;put(G,rbox(260,.01,.1,white,.004),30,.008,-1.6).castShadow=false;
  for(const z of [-5,-8.4,-11.8])for(let x=-100;x<160;x+=6){put(G,rbox(3,.01,.12,white,.004),x,.008,z).castShadow=false}
  // Bordstein + Gehwege
  const curbM=stoneMat({base:'#c8c4bc',seed:31,tile:1.4,cols:3,rows:1});const walkM=stoneMat({base:'#d9d4ca',seed:32,tile:1.6,cols:2,rows:2});
  put(G,rbox(260,.15,.25,curbM,.02),30,.075,AV.CURB);put(G,rbox(260,.15,4.4,walkM,.01),30,.075,1.22+2.2);
  put(G,rbox(260,.15,.25,curbM,.02),30,.075,-15.85);put(G,rbox(260,.15,4.2,walkM,.01),30,.075,-18.1);
  const PAL=['#b4563d','#c46a4a','#9c4a38','#d8c3a0','#8f9aa6','#c89a5c','#a8604a','#b98f6a'];
  const SIGNS_S=['DELI','PIZZA','LAUNDRY','BAGELS','HARDWARE','BOOKS','CAFE','FLOWERS','SHOES','DINER','BIKES','DRUGS','NAILS','TACOS','GROCERY','BAKERY','TAILOR','NOODLES','WINE','RECORDS','GYM','DONUTS','KEYS','HATS','TOYS','PHONES','FRAMES','BARBER','JUICE','DENTIST','CHECKS','PAINT','SUSHI','MUSIC'];
  houseRow(G,{x0:-80,x1:150,z:5.62,face:-1,seed:41,minF:4,maxF:7,floorH:3,pal:PAL,signs:SIGNS_S,depth:8});
  houseRow(G,{x0:-80,x1:150,z:-20.2,face:1,seed:42,minF:5,maxF:9,floorH:3,pal:PAL,signs:SIGNS_S.slice().reverse(),depth:8});
  houseRow(G,{x0:-60,x1:130,z:-36,face:1,seed:43,minF:9,maxF:14,floorH:3,pal:PAL,depth:10});   // zweite Reihe (höher) hinter der Nordzeile
  // Feuerleitern an der Nordzeile (typische Silhouette)
  const fe=flat('#56606c',{rough:.5,metal:.2});for(let x=-70;x<140;x+=9+r()*6){for(let f=1;f<5;f++){const y=f*3+.1;put(G,rbox(2.2,.05,.7,fe,.01),x,y,-19.85);put(G,rbox(2.2,.6,.03,fe,.005),x,y+.3,-19.5)}}
  for(let x=-76;x<150;x+=9){if(Math.abs(x-AV.STOP)<3||Math.abs(x-AV.COP)<5||Math.abs(x-AV.CONES)<4)continue;tree(G,x,2.1,{y:AV.WALK,seed:x+300,s:1.5,col:['#6f9e4c','#7aa652','#5f8f44'][Math.abs(x)%3]})}
  for(let x=-72;x<150;x+=18){if(Math.abs(x-AV.COP)>7)streetLight(G,x,1.55);streetLight(G,x+9,-16.2).rotation.y=Math.PI}
  for(const x of [-30,6,26,47,68,96])hydrant(G,x,1.6);for(const x of [-24,12,40,62,88])trashCan(G,x,4.9);
  // ---- Hindernisse im Radweg ----
  const TAXI=car(G,AV.TAXI,0,{kind:'taxi',col:'#f4c430'});
  const CONES=new THREE.Group();G.add(CONES);const coneL=[];for(let k=0;k<7;k++){const c=cone(CONES,AV.CONES-1.6+k*.55,(k%2?.35:-.35),{s:1});coneL.push(c)}
  const barrier=new THREE.Group();CONES.add(barrier);put(barrier,rbox(2.6,.2,.05,flat('#f26a1b'),.02),AV.CONES+.2,.85,.8);put(barrier,rbox(2.6,.2,.05,flat('#f4f1ea'),.02),AV.CONES+.2,.6,.8);for(const sx of [-1.1,1.5])put(barrier,rbox(.06,1,.06,flat('#3a3d44'),.01),AV.CONES+sx,.5,.8);
  const wk=textPlane('WORK ZONE',{w:1.6,h:.36,fg:'#1f1a17',bg:'#f2c230',font:900});wk.position.set(AV.CONES+.2,1.25,.82);barrier.add(wk);put(barrier,rbox(.05,1.6,.05,flat('#3a3d44'),.01),AV.CONES+.2,.8,.86);
  const TRUCK=car(G,AV.TRUCK,0,{kind:'truck'});
  const COP=car(G,AV.COP,0,{kind:'police',col:'#f4f4f6'});const COP2=car(G,AV.STOP,-2.6,{kind:'police',col:'#f4f4f6'});
  // fließender Verkehr (Fahrspuren nach +x? Einbahn nach -x wie Second Avenue: Fahrt Richtung Süden = -x)
  const TRAF=[];const tc=['#5b7fa8','#a8483d','#3f6f4f','#e0e0e4','#2f3238','#c9a24a','#7a5aa0','#f4c430'];
  for(let k=0;k<14;k++){const z=[-3.3,-6.7,-10.1,-13.4][k%4];const kind=tc[k%tc.length]==='#f4c430'?'taxi':'sedan';const c=car(G,0,z,{kind,col:tc[k%tc.length],ry:Math.PI});TRAF.push({c,x0:-60+k*17+r()*6,v:7+r()*4})}
  // Passanten auf den Gehwegen (Strichfiguren, phasenversetzt)
  const spots=[];const FREE=[[-14,9],[9,17],[28,37],[47,57],[66,81]];for(let i=0;i<64;i++){const north=i%2===0;const x=-50+i*2.6+(r()-.5)*1.5;if(!north&&FREE.some(([a,b])=>x>a&&x<b))continue;spots.push([x,north?-17.4-r()*1.2:4.4+r()*.9,north?(r()-.5)*.6:Math.PI,{y:AV.WALK}])}
  const WALK=crowd(G,spots,{seed:61,flat:true,kind:'town'});const walkG=new THREE.Group();G.add(walkG);WALK.list.forEach(e=>walkG.attach(e.g));
  // Stativ mit Kamera (Casey filmt sich selbst)
  const tri=new THREE.Group();G.add(tri);const tm=flat('#2f3238',{rough:.5});for(let k=0;k<3;k++){const a=k/3*Math.PI*2;const l=cylm(.015,.02,1.45,tm,6);l.position.set(Math.cos(a)*.22,.7,Math.sin(a)*.22);l.rotation.set(Math.sin(a)*.17,0,-Math.cos(a)*.17);tri.add(l)}
  put(tri,rbox(.28,.18,.16,flat('#1f1f24',{rough:.4}),.03),0,1.48,0);const lens=cylm(.05,.06,.12,flat('#2b2b30'),12);lens.rotation.x=Math.PI/2;lens.position.set(0,1.48,-.13);tri.add(lens);
  const rec=new THREE.Mesh(new THREE.SphereGeometry(.018,8,6),flat('#ff2020',{emissive:'#ff2020',ei:1.5}));rec.position.set(.1,1.56,-.08);tri.add(rec);
  G.traverse(o=>{if(o.isMesh&&o.castShadow===undefined)o.castShadow=true});
  const L0={toLight:[.55,.95,.18],extent:24};
  return {G,origin,outdoor:true,
    fog:{'toy-day':[0xdce8f4,60,240],day:[0xdce8f4,60,240]},
    lighting:{'toy-day':{...L0,center:[-6,2,-2]},'toy-day@a':{...L0,center:[16,2,-2]},'toy-day@b':{...L0,center:[40,2,-2]},'toy-day@c':{...L0,center:[70,2,-2]}},
    apply(o,t,preset,cam,lt){TAXI.g.visible=o.taxi!==false;CONES.visible=o.cones!==false;TRUCK.g.visible=o.truck!==false;COP.g.visible=!!o.cop;COP2.g.visible=!!o.cop2;
      const tb=o.tumble||0;coneL.forEach((c,k)=>{const kk=Math.max(0,Math.min(1,tb*1.6-k*.12));c.rotation.z=-kk*1.4*(k%2?1:.8);c.rotation.y=k*.7*kk;c.position.y=Math.sin(kk*Math.PI)*.15})
      for(const C of [COP,COP2])C.blink.forEach((l,i)=>{const on=o.lights!==false&&Math.floor(t*4+i)%2===0;l.material.emissiveIntensity=on?1.6:.15});
      const tr=o.traffic!==false;TRAF.forEach(e=>{e.c.g.visible=tr;const span=220;let x=e.x0-((t*e.v)%span);if(x<-80)x+=span;e.c.g.position.x=x});
      walkG.visible=o.walkers!==false;WALK.update(t,{cheer:o.laugh?1:0});tri.visible=o.film!=null;if(o.film!=null){tri.position.set(o.film,AV.WALK,1.55);tri.rotation.y=o.filmYaw??0}rec.visible=Math.floor(t*2)%2===0}};
}

// ================= Wohnung / Studio =================
export function buildLoft(scene,origin,opts={}){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const W=8,D=6,H=3.4,BZ=-3;
  put(G,rbox(W,.1,D,plankMat({base:'#b88a5a',seed:71,planks:9,tile:1.6,seam:.55,seamW:6}),.01),0,-.05,BZ+D/2);
  const bm=brickMat({base:'#b4563d',mortar:'#d9b49a',seed:72,tile:1.2});const wm=flat('#efe8da',{rough:.9});
  // Rückwand mit großem Fenster (Skyline draußen)
  const wx0=-1.9,wx1=1.9,wy0=.75,wy1=2.95;
  for(const [a,b] of [[-W/2,wx0],[wx1,W/2]])put(G,new THREE.Mesh(boxUV(new THREE.BoxGeometry(b-a,H,.2)),bm),(a+b)/2,H/2,BZ-.1);
  put(G,new THREE.Mesh(boxUV(new THREE.BoxGeometry(wx1-wx0,wy0,.2)),bm),0,wy0/2,BZ-.1);put(G,new THREE.Mesh(boxUV(new THREE.BoxGeometry(wx1-wx0,H-wy1,.2)),bm),0,(H+wy1)/2,BZ-.1);
  const fr=flat('#2f3238',{rough:.5,metal:.2});for(const [w,h,x,y] of [[wx1-wx0,.08,0,wy0],[wx1-wx0,.08,0,wy1],[.08,wy1-wy0,wx0,(wy0+wy1)/2],[.08,wy1-wy0,wx1,(wy0+wy1)/2],[.05,wy1-wy0,-.63,(wy0+wy1)/2],[.05,wy1-wy0,.63,(wy0+wy1)/2],[wx1-wx0,.05,0,2.2]])put(G,rbox(w,h,.1,fr,.01),x,y,BZ+.02);
  for(const [x,sd] of [[-3.99,1],[3.99,-1]])put(G,new THREE.Mesh(boxUV(new THREE.BoxGeometry(.2,H,D)),x<0?wm:bm),x,H/2,BZ+D/2);
  put(G,rbox(W,.1,D,flat('#f4efe6',{rough:.95}),.01),0,H+.05,BZ+D/2);
  // draußen: Häuser gegenüber + Skyline + Himmel
  const out=new THREE.Group();G.add(out);skyDome(out,{seed:30,clouds:10,R:80});skyline(out,{R:45,seed:31,n:30,arc:[Math.PI*.7,Math.PI*1.3]});
  houseRow(out,{x0:-20,x1:20,z:-14,face:1,seed:33,minF:6,maxF:10,floorH:3,depth:6,pal:['#b4563d','#d8c3a0','#c46a4a','#8f9aa6']});
  // Schreibtisch mit Laptop, Stuhl, Regal, Lampe
  const desk=new THREE.Group();desk.position.set(-.2,0,-1.9);G.add(desk);const dm=plankMat({base:'#8a5a36',seed:74,planks:5,tile:1});
  put(desk,rbox(2.2,.07,.9,dm,.02),0,.76,0);for(const [a,b] of [[-1.02,-.38],[1.02,-.38],[-1.02,.38],[1.02,.38]])put(desk,cylm(.03,.03,.76,flat('#2f3238'),8),a,.38,b);
  const scrC=document.createElement('canvas');scrC.width=640;scrC.height=400;const scrT=new THREE.CanvasTexture(scrC);scrT.colorSpace=THREE.SRGBColorSpace;
  const lap=new THREE.Group();lap.position.set(0,.8,.05);desk.add(lap);put(lap,rbox(.62,.025,.42,flat('#b9bcc4',{rough:.35,metal:.4}),.01),0,0,0);
  const lid=new THREE.Group();lid.position.set(0,.01,-.2);lid.rotation.x=-.28;lap.add(lid);put(lid,rbox(.62,.4,.02,flat('#b9bcc4',{rough:.35,metal:.4}),.01),0,.2,0);
  const scr=new THREE.Mesh(new THREE.PlaneGeometry(.56,.35),new THREE.MeshBasicMaterial({map:scrT,toneMapped:false}));scr.position.set(0,.2,.012);scr.userData.noAO=true;lid.add(scr);
  const chair=new THREE.Group();chair.position.set(.1,0,-.9);G.add(chair);put(chair,rbox(.5,.06,.5,flat('#2f3238'),.03),0,.5,0);put(chair,rbox(.5,.6,.06,flat('#2f3238'),.03),0,.85,.24);put(chair,cylm(.03,.03,.45,flat('#5a6068'),8),0,.26,0);
  const shelf=new THREE.Group();shelf.position.set(3.2,0,-2.4);G.add(shelf);const sm=plankMat({base:'#c99a5e',seed:75,planks:3,tile:.8});
  for(let k=0;k<4;k++)put(shelf,rbox(1.3,.04,.4,sm,.01),0,.4+k*.55,0);for(const sx of [-.63,.63])put(shelf,rbox(.04,2.1,.4,sm,.01),sx,1.05,0);
  const cols=['#c9342b','#2f6fd8','#e6c04a','#3f6f4f','#7a4a2a'];for(let k=0;k<4;k++)for(let i=0;i<5;i++){const h=.22+((i*7+k)%3)*.05;put(shelf,rbox(.08,h,.24,flat(cols[(i+k)%5]),.01),-.5+i*.12,.42+k*.55+h/2,0)}
  for(const [x,y] of [[.25,.97],[.45,1.52]]){put(shelf,rbox(.2,.12,.12,flat('#1f1f24'),.02),x,y,0);const l=cylm(.04,.045,.08,flat('#2b2b30'),10);l.rotation.x=Math.PI/2;l.position.set(x,y,.09);shelf.add(l)}
  const lampG=new THREE.Group();lampG.position.set(-.95,.8,-1.95);G.add(lampG);put(lampG,cylm(.08,.1,.03,flat('#2f3238'),12),0,.015,0);put(lampG,cylm(.012,.012,.45,flat('#2f3238'),6),0,.24,0);
  put(lampG,new THREE.Mesh(new THREE.ConeGeometry(.12,.14,16,1,true),flat('#e6c04a',{emissive:'#ffe2a0',ei:.6,side:THREE.DoubleSide})),.05,.48,0);
  const poster=signPlane([['RIDE',.4,.35,'#f4efe6'],['ANYWAY',.4,.72,'#ffd23f']],{w:1.2,h:1.6,bg:'#1f3550',fg:'#f4efe6',border:'#f4efe6'});poster.position.set(-3.88,1.8,-.6);poster.rotation.y=Math.PI/2;G.add(poster);
  // verbogenes Rad an der Wand (nach dem letzten Sturz)
  const bentG=new THREE.Group();bentG.position.set(2.0,0,-2.6);G.add(bentG);{const t=new THREE.Mesh(new THREE.TorusGeometry(.29,.028,10,36),flat('#24201e',{rough:.9}));t.scale.set(1,.82,1);t.position.set(-.48,.3,0);t.rotation.y=.25;bentG.add(t);
    const t2=t.clone();t2.scale.set(.9,1,1);t2.position.set(.45,.32,.05);t2.rotation.set(.3,-.4,0);bentG.add(t2);const fm=flat('#d9483b',{rough:.45});
    for(const [a,b] of [[[-.48,.3,0],[0,.3,0]],[[0,.3,0],[-.1,.72,0]],[[-.1,.72,0],[.3,.75,.05]],[[0,.3,0],[.36,.62,.08]],[[.36,.62,.08],[.45,.32,.05]]]){const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b);const c=new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,A.distanceTo(B),8),fm);c.position.copy(A).add(B).multiplyScalar(.5);c.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),B.clone().sub(A).normalize());c.castShadow=true;bentG.add(c)}}
  const rug=new THREE.Mesh(new THREE.PlaneGeometry(3,2.2),new THREE.MeshStandardMaterial({map:tex(512,512,(x,w,h)=>{x.fillStyle='#2f6f8a';x.fillRect(0,0,w,h);x.strokeStyle='#e6c04a';x.lineWidth=16;x.strokeRect(20,20,w-40,h-40);x.fillStyle='#3f86a8';for(let i=0;i<6;i++)x.fillRect(60+i*68,60,30,h-120)}),roughness:.95}));
  rug.rotation.x=-Math.PI/2;rug.position.set(.2,.004,-.6);rug.receiveShadow=true;G.add(rug);
  let lastKey='';
  function drawScreen(o,t){const mode=o.screen||'edit';const v=Math.round(o.views||0);const up=o.up??0;const key=mode+v+'|'+up.toFixed(2)+'|'+Math.floor(t*2);if(key===lastKey)return;lastKey=key;
    const x=scrC.getContext('2d'),w=640,h=400;x.fillStyle='#f4f5f7';x.fillRect(0,0,w,h);x.fillStyle='#2b2f38';x.fillRect(0,0,w,36);x.fillStyle='#e8eaee';for(const cx of [20,40,60]){x.beginPath();x.arc(cx,18,7,0,7);x.fill()}
    // Video-Vorschau: Strichfigur auf dem Rad kracht ins Taxi (generisch, eigene Zeichnung)
    const vx=24,vy=56,vw=340,vh=200;x.fillStyle='#8fc4ea';x.fillRect(vx,vy,vw,vh);x.fillStyle='#3e9a58';x.fillRect(vx,vy+vh*.72,vw,vh*.28);x.fillStyle='#f4c430';x.beginPath();x.roundRect(vx+190,vy+110,120,46,10);x.fill();
    x.strokeStyle='#231a17';x.lineWidth=4;for(const cx of [vx+90,vx+150]){x.beginPath();x.arc(cx,vy+160,18,0,7);x.stroke()}x.fillStyle='#fff';x.beginPath();x.arc(vx+128,vy+86,16,0,7);x.fill();x.stroke();x.beginPath();x.moveTo(vx+128,vy+102);x.lineTo(vx+120,vy+140);x.stroke();
    if(mode!=='edit'){x.fillStyle='rgba(0,0,0,.45)';x.beginPath();x.arc(vx+vw/2,vy+vh/2,30,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.moveTo(vx+vw/2-10,vy+vh/2-16);x.lineTo(vx+vw/2+16,vy+vh/2);x.lineTo(vx+vw/2-10,vy+vh/2+16);x.closePath();x.fill()}
    x.fillStyle='#1f2430';x.font='800 26px Poppins';x.textAlign='left';x.fillText('bike lanes',vx,vy+vh+38);
    if(mode==='edit'){x.fillStyle='#2b2f38';x.fillRect(0,h-90,w,90);for(let i=0;i<14;i++){x.fillStyle=['#5fa8d3','#e8b04b','#7fb069'][i%3];x.fillRect(16+i*44,h-70,38,24)}x.fillStyle='#ff4040';x.fillRect(16+((t*60)%600),h-86,3,70)}
    if(mode==='upload'){x.fillStyle='#d9dce2';x.beginPath();x.roundRect(vx,vy+vh+58,vw,22,11);x.fill();x.fillStyle='#d9483b';x.beginPath();x.roundRect(vx,vy+vh+58,Math.max(22,vw*up),22,11);x.fill();
      x.fillStyle='#1f2430';x.font='700 20px Poppins';x.fillText(up>=1?'PUBLISHED':'UPLOADING '+Math.round(up*100)+'%',vx,vy+vh+106)}
    if(mode==='views'){x.fillStyle='#1f2430';x.font='900 52px Poppins';x.fillText(v.toLocaleString('en-US'),vx,vy+vh+96);x.font='700 22px Poppins';x.fillStyle='#5a6070';x.fillText('views',vx+12+x.measureText?x.measureText(v.toLocaleString('en-US')).width*0+0:0,vy+vh+126)}
    // rechte Spalte: Kommentare (Platzhalter-Balken mit Lach-Smileys)
    for(let i=0;i<5;i++){const yy=60+i*64;x.fillStyle='#e3e6ec';x.beginPath();x.roundRect(390,yy,230,50,10);x.fill();x.fillStyle='#ffd23f';x.beginPath();x.arc(414,yy+25,14,0,7);x.fill();x.strokeStyle='#231a17';x.lineWidth=3;x.beginPath();x.arc(414,yy+27,8,.2,Math.PI-.2);x.stroke();
      x.fillStyle='#9aa0ac';x.fillRect(436,yy+14,150-(i*23%60),8);x.fillRect(436,yy+30,110-(i*17%40),8)}
    scrT.needsUpdate=true}
  return {G,origin,R:{x0:-4,x1:4,z0:BZ,z1:BZ+D,h:H},
    lighting:{'toy-interior':{toLight:[.2,.75,-.65],center:[0,1,-1],extent:7,fillPos:[.5,2.6,1.8],fillI:4.2,fillD:10,ambI:1.6,practicals:[{pos:[-.9,1.3,-1.9],color:'#ffd9a0',intensity:2.2,distance:3}]}},
    apply(o,t){drawScreen(o,t);bentG.visible=!!o.bent}};
}

// ================= Pressekonferenz (Rathaus, eigene Gestaltung) =================
export function buildPress(scene,origin,opts={}){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const W=12,D=10,H=4.2,BZ=-4;
  put(G,rbox(W,.1,D,plankMat({base:'#9a6a40',seed:81,planks:10,tile:1.6}),.01),0,-.05,BZ+D/2);
  const carpet=new THREE.Mesh(new THREE.PlaneGeometry(10,6).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#8a2e33',roughness:.95}));carpet.position.set(0,.004,BZ+4);carpet.receiveShadow=true;G.add(carpet);
  // Rückwand: Vorhang (Falten) + Wappen-Schild
  const curT=tex(1024,512,(x,w,h)=>{for(let i=0;i<32;i++){const g=x.createLinearGradient(i*32,0,i*32+32,0);g.addColorStop(0,'#1f3f7a');g.addColorStop(.5,'#3a64b0');g.addColorStop(1,'#1f3f7a');x.fillStyle=g;x.fillRect(i*32,0,32,h)}},{repeat:[2,1]});
  const cur=new THREE.Mesh(new THREE.PlaneGeometry(W,H),new THREE.MeshStandardMaterial({map:curT,roughness:.85}));cur.position.set(0,H/2,BZ);cur.receiveShadow=true;G.add(cur);
  const wallM=flat('#e9e1cf',{rough:.9});for(const sd of [-1,1])put(G,rbox(.2,H,D,wallM,.01),sd*W/2,H/2,BZ+D/2);put(G,rbox(W,.2,D,flat('#f4efe6'),.01),0,H+.1,BZ+D/2);
  for(const sx of [-4.6,4.6]){put(G,cylm(.28,.32,H,stoneMat({base:'#efe8d8',seed:82,tile:1.5,cols:1,rows:6}),20),sx,H/2,BZ+.4)}
  const seal=new THREE.Mesh(new THREE.CircleGeometry(.75,40),new THREE.MeshStandardMaterial({roughness:.6,map:tex(512,512,(x,w,h)=>{x.fillStyle='#f4efe6';x.beginPath();x.arc(256,256,250,0,7);x.fill();x.strokeStyle='#c9a24a';x.lineWidth=28;x.beginPath();x.arc(256,256,226,0,7);x.stroke();
    x.fillStyle='#1f3f7a';x.font='900 58px Poppins';x.textAlign='center';x.textBaseline='middle';x.fillText('CITY',256,210);x.fillText('HALL',256,280);x.strokeStyle='#1f3f7a';x.lineWidth=6;x.beginPath();x.arc(256,256,140,0,7);x.stroke()})}));
  seal.position.set(0,2.75,BZ+.02);G.add(seal);
  // Pult mit Mikrofonen
  const pod=new THREE.Group();pod.position.set(0,0,BZ+1.6);G.add(pod);const pm=plankMat({base:'#7a4a2c',seed:83,planks:6,tile:1,vertical:true});
  const podB=new THREE.Mesh(boxUV(new THREE.CylinderGeometry(.5,.6,1.15,6,1)),pm);podB.position.y=.575;podB.rotation.y=Math.PI/6;podB.castShadow=podB.receiveShadow=true;pod.add(podB);
  const pl=signPlane([['CITY HALL',.42,.55]],{w:.8,h:.26,bg:'#1f3f7a',fg:'#f4efe6',border:'#c9a24a'});pl.position.set(0,.85,.53);pod.add(pl);
  put(G,rbox(3.2,.3,1.6,plankMat({base:'#6e4428',seed:85,planks:8,tile:1}),.03),0,.15,BZ+1.0);
  const mics=[];const mc=['#c9342b','#2f6fd8','#e6c04a','#3f6f4f','#7a5aa0','#2f3238'];for(let k=0;k<6;k++){const a=(k-2.5)*.16;const s=new THREE.Group();s.position.set(Math.sin(a)*.25,1.0,.2+Math.cos(a)*.05);s.rotation.set(-.9,a,0);pod.add(s);
    put(s,cylm(.008,.008,.35,flat('#2f3238'),6),0,.17,0);put(s,new THREE.Mesh(new THREE.SphereGeometry(.035,10,8),flat('#2b2b30',{rough:.5})),0,.36,0);put(s,rbox(.07,.06,.03,flat(mc[k]),.01),0,.28,.03);mics.push(s)}
  // Reporter (Strichfiguren) in Reihen, Blick zum Pult; Kameras auf Stativen
  const spots=[];for(let row=0;row<3;row++)for(let i=0;i<7;i++){const x=-3.3+i*1.1+(row%2)*.5;if(Math.abs(x)<.6&&row===0)continue;spots.push([x,BZ+4.4+row*1.1,Math.PI,{s:1}])}
  const PRESS=crowd(G,spots,{seed:84,flat:true,kind:'town'});const pressG=new THREE.Group();G.add(pressG);PRESS.list.forEach(e=>pressG.attach(e.g));
  const cams=[];for(const [x,z] of [[-4.3,BZ+6.2],[4.2,BZ+6.4],[-1.8,BZ+7.6],[2.2,BZ+7.8]]){const g=new THREE.Group();g.position.set(x,0,z);g.lookAt(new THREE.Vector3(0,0,BZ+1.6).add(origin).sub(origin));G.add(g);
    for(let k=0;k<3;k++){const a=k/3*Math.PI*2;const l=cylm(.015,.02,1.5,flat('#2f3238'),6);l.position.set(Math.cos(a)*.24,.72,Math.sin(a)*.24);l.rotation.set(Math.sin(a)*.17,0,-Math.cos(a)*.17);g.add(l)}
    put(g,rbox(.3,.26,.5,flat('#1f1f24'),.04),0,1.6,0);const fl=new THREE.Mesh(new THREE.BoxGeometry(.12,.08,.02),flat('#ffffff',{emissive:'#ffffff',ei:0}));fl.position.set(.1,1.8,.24);g.add(fl);cams.push(fl)}
  return {G,origin,R:{x0:-W/2,x1:W/2,z0:BZ,z1:BZ+D,h:H},
    lighting:{'toy-interior':{toLight:[.25,.8,.55],center:[0,1.2,BZ+3],extent:8,fillPos:[0,3.2,BZ+5],fillI:5,fillD:12,ambI:1.7}},
    apply(o,t){pressG.visible=o.press!==false;PRESS.update(t);cams.forEach((c,k)=>{const on=o.flash&&((Math.floor(t*7+k*3)%9)===0);c.material.emissiveIntensity=on?4:0})}};
}
