// Set: eigener Fantasy-Marktplatz (Corrupted Blood, 21.12.2026). Eigene Formen, keine fremden Modelle oder Logos.
// Platz x -9..9, z -11..13; Stadttor hinten bei z=-11, Straße läuft auf z zur Kamera. Enthält Haustier (Echse) und Fluch-Effekt.
// Zustand: petX, petZ, petY, petYaw (Grad, 0 = zur Kamera), petS (0 = weg), petGlow 0..1, petWalk (m, Laufweg), wave (Radius der Fluchwelle), waveX, waveZ,
//          hex:[{x,z,at,end?,h?,back?}] = Fluch-Aura an einer Figur ab Shot-Zeit at; pet:true statt x,z = am Haustier.
import * as THREE from 'three';
import {box,cyl,sph,at,outline,tex,rng,dabs,INK} from '../common.js';
import {sky} from './karoo.js';

const std=(color,o={})=>new THREE.MeshStandardMaterial({color,roughness:.75,...o});
const rep=(t,u,v)=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(u,v);t.anisotropy=8;return t};
const line=(x,c,w,...p)=>{x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.stroke()};

const cobbleTex=()=>tex(1024,1024,(x,W,H)=>{const r=rng(11);x.fillStyle='#8a7d70';x.fillRect(0,0,W,H);const n=14,s=W/n;const C=['#d9cbb4','#cdbda4','#e3d6bf','#c2b29b','#d2c0a0'];
  for(let j=0;j<n;j++)for(let i=-1;i<=n;i++){const ox=(j%2)*s/2;x.fillStyle=C[Math.floor(r()*5)];x.strokeStyle='#4d423a';x.lineWidth=4;x.beginPath();x.roundRect(i*s+ox+4,j*s+4,s-8,s-8,18+r()*8);x.fill();x.stroke();
    x.strokeStyle='rgba(255,250,235,.55)';x.lineWidth=5;x.beginPath();x.moveTo(i*s+ox+18,j*s+14);x.lineTo(i*s+ox+s*.6,j*s+14);x.stroke()}});
const stoneTex=(base='#cdbfa9')=>tex(1024,1024,(x,W,H)=>{const r=rng(12);x.fillStyle='#6f6358';x.fillRect(0,0,W,H);const n=10,h=H/n;
  for(let j=0;j<n;j++){let cx=-r()*120;while(cx<W){const w=110+r()*110;const c=new THREE.Color(base).multiplyScalar(.86+r()*.26);x.fillStyle='#'+c.getHexString();x.strokeStyle='#40362f';x.lineWidth=4;x.beginPath();x.roundRect(cx+3,j*h+3,w-6,h-6,10);x.fill();x.stroke();line(x,'rgba(255,250,235,.4)',5,cx+16,j*h+14,cx+w*.6,j*h+14);cx+=w}}});
const tileTex=(base)=>tex(512,512,(x,W,H)=>{const r=rng(13);x.fillStyle=base;x.fillRect(0,0,W,H);const n=8,s=W/n;
  for(let j=0;j<n;j++)for(let i=-1;i<=n;i++){const c=new THREE.Color(base).multiplyScalar(.82+r()*.36);x.fillStyle='#'+c.getHexString();x.strokeStyle='#2e1c18';x.lineWidth=5;x.beginPath();x.roundRect(i*s+(j%2)*s/2,j*s-20,s,s+18,[0,0,26,26]);x.fill();x.stroke()}});
const stripeTex=(a,b)=>tex(512,128,(x,W,H)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?a:b;x.fillRect(i*W/8,0,W/8,H);line(x,'rgba(30,20,20,.55)',4,i*W/8,0,i*W/8,H)}});
const plankTex=()=>tex(512,512,(x,W,H)=>{const r=rng(14);for(let i=0;i<6;i++){const c=new THREE.Color('#b57a45').multiplyScalar(.85+r()*.3);x.fillStyle='#'+c.getHexString();x.fillRect(0,i*H/6,W,H/6);line(x,'#3a241a',6,0,i*H/6,W,i*H/6);for(let k=0;k<4;k++){const y=(i+r())*H/6;line(x,'rgba(70,40,25,.4)',3,r()*W,y,r()*W,y+4)}}});

// Fachwerk-Giebelfront: Fenster mit Läden und Blumenkästen, Tür, Balken, Ladenschild ohne Schrift
function frontTex(w,h,g,wall,shut,seed){const P=130;return tex(Math.round(w*P),Math.round((h+g)*P),(x,W,H)=>{const r=rng(seed);const Y=m=>H-m*P,X=m=>m*P;
  x.fillStyle=wall;x.fillRect(0,0,W,H);dabs(x,0,0,W,H,wall,500,r,[.03,.08]);
  for(let i=0;i<26;i++){const bx=r()*W,by=r()*H;x.strokeStyle='rgba(90,60,40,.35)';x.lineWidth=3;x.strokeRect(bx,by,34,14);x.strokeRect(bx+18,by+14,34,14)}
  const beam=(...p)=>{line(x,'#2a1a14',30,...p);line(x,'#7a4a2c',22,...p);line(x,'rgba(255,210,160,.25)',4,...p)};
  const fl=2.6;for(let y=fl;y<h+.1;y+=2)beam(0,Y(y),W,Y(y));beam(10,0,10,H);beam(W-10,0,W-10,H);
  for(let y=fl;y<h-.5;y+=2){beam(X(.1),Y(y),X(.75),Y(y+2));beam(W-X(.1),Y(y),W-X(.75),Y(y+2))}
  beam(W/2,0,W/2,Y(h));beam(X(w*.2),Y(h),W/2,Y(h+g*.8));beam(X(w*.8),Y(h),W/2,Y(h+g*.8));
  const win=(cx,cy,ww,hh)=>{const px=X(cx),py=Y(cy),pw=X(ww),ph=X(hh);for(const s of [-1,1]){x.fillStyle=shut;x.strokeStyle='#241712';x.lineWidth=6;const sx=s<0?px-pw*.92:px+pw*.5;x.fillRect(sx,py-ph/2,pw*.42,ph);x.strokeRect(sx,py-ph/2,pw*.42,ph);for(let k=1;k<7;k++)line(x,'rgba(20,12,10,.55)',4,sx+5,py-ph/2+k*ph/7,sx+pw*.42-5,py-ph/2+k*ph/7)}
    x.fillStyle='#ffd98a';x.fillRect(px-pw/2,py-ph/2,pw,ph);x.fillStyle='#7fc3e8';x.fillRect(px-pw/2,py-ph/2,pw,ph*.55);x.strokeStyle='#3a241a';x.lineWidth=12;x.strokeRect(px-pw/2,py-ph/2,pw,ph);
    for(const k of [-.17,.17])line(x,'#3a241a',5,px+k*pw,py-ph/2,px+k*pw,py+ph/2);for(const k of [-.2,.15])line(x,'#3a241a',5,px-pw/2,py+k*ph,px+pw/2,py+k*ph);
    x.fillStyle='#8a5530';x.fillRect(px-pw*.6,py+ph/2,pw*1.2,24);x.strokeStyle='#241712';x.lineWidth=5;x.strokeRect(px-pw*.6,py+ph/2,pw*1.2,24);
    for(let k=0;k<9;k++){const fx=px-pw*.55+k*pw*.137;x.fillStyle='#3f8f4a';x.beginPath();x.arc(fx,py+ph/2-3,13,0,7);x.fill();x.fillStyle=['#ff5a6a','#ffd23f','#ff9ad0'][k%3];x.beginPath();x.arc(fx,py+ph/2-10,8,0,7);x.fill();x.lineWidth=2.5;x.stroke()}};
  for(let y=fl+1.05;y<h;y+=2)for(const c of [.28,.72])win(w*c,y,.8,1.05);win(w*.5,h+g*.32,.55,.7);
  // Erdgeschoss: Tür + Schaufenster
  const dx=X(w*.3);x.fillStyle='#4a2c1c';x.beginPath();x.roundRect(dx-X(.55),Y(2.15),X(1.1),X(2.15),[70,70,0,0]);x.fill();x.fillStyle=shut;x.beginPath();x.roundRect(dx-X(.45),Y(2.03),X(.9),X(2.03),[60,60,0,0]);x.fill();x.strokeStyle='#241712';x.lineWidth=7;x.stroke();
  for(const k of [-.22,0,.22])line(x,'rgba(20,12,10,.6)',5,dx+X(k),Y(1.9),dx+X(k),Y(0));for(const k of [.5,1.5]){line(x,'#2b2b30',12,dx-X(.44),Y(k),dx+X(.3),Y(k))}x.fillStyle='#e6c04a';x.beginPath();x.arc(dx+X(.3),Y(1),10,0,7);x.fill();
  win(w*.72,1.35,1.0,1.1);
  x.fillStyle='rgba(60,45,40,.5)';for(let i=0;i<w*3;i++){x.beginPath();x.roundRect(i*44,H-40,40,38,8);x.fill();x.strokeStyle='#2e211c';x.lineWidth=3;x.stroke()}})}

function house(G,{x,z,ry,w,d,h,g,wall,shut,roof,seed}){const A=new THREE.Group();A.position.set(x,0,z);A.rotation.y=ry;G.add(A);
  const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(w,0);s.lineTo(w,h);s.lineTo(w/2,h+g);s.lineTo(0,h);s.closePath();
  const t=frontTex(w,h,g,wall,shut,seed);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1/w,1/(h+g));t.anisotropy=8;
  const m=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}),[new THREE.MeshStandardMaterial({map:t,roughness:.85}),std(wall)]);m.position.set(-w/2,0,-d);m.castShadow=m.receiveShadow=true;A.add(m);
  const L=Math.hypot(w/2,g)+.4,an=Math.atan2(g,w/2);for(const sd of [-1,1]){const R=box(L,.16,d+.7,new THREE.MeshStandardMaterial({map:roof,roughness:.8}),{bevel:.03});R.rotation.z=-sd*an;R.position.set(sd*(w/4+.08),h+g/2+.02,-d/2+.05);A.add(R)}
  const ch=box(.5,1.3,.5,std('#b0634a'));ch.position.set(w*.27,h+g*.75,-d*.45);A.add(ch);
  const beam=box(w+.12,.16,.16,std('#6a3f26'),{bevel:.03});beam.position.set(0,2.6,.06);A.add(beam);
  // Aushängeschild als Form (Krug, Schwert-frei): runde Scheibe an Stange
  const pole=box(.06,.06,.9,std('#2b2b30'),{bevel:.01});pole.position.set(w*.02,2.95,.5);A.add(pole);const di=cyl(.32,.32,.08,std(shut),24);di.rotation.z=Math.PI/2;di.position.set(w*.02,2.55,.62);A.add(di);outline(di,1.06);const di2=cyl(.18,.18,.1,std('#ffd23f'),24);di2.rotation.z=Math.PI/2;di2.position.copy(di.position);A.add(di2);return A}

function stall(G,{x,z,ry,a,b,goods,plank}){const A=new THREE.Group();A.position.set(x,0,z);A.rotation.y=ry;G.add(A);const wood=std('#8a5530');
  const c=box(2.5,.9,.8,new THREE.MeshStandardMaterial({map:plank,roughness:.8}));at(c,0,.45,.3);A.add(c);outline(c,1.02);const top=box(2.7,.08,.95,std('#d39a5c'));at(top,0,.93,.3);A.add(top);
  for(const [px,pz] of [[-1.25,.65],[1.25,.65],[-1.25,-.95],[1.25,-.95]]){const p=box(.09,2.55,.09,wood);at(p,px,1.27,pz);A.add(p)}
  const st=rep(stripeTex(a,b),1,1);const aw=box(2.95,.07,2.1,new THREE.MeshStandardMaterial({map:st,roughness:.8}),{bevel:.02});at(aw,0,2.62,-.1,0,.22);A.add(aw);
  for(let i=0;i<8;i++){const f=cyl(.185,.185,.05,std(i%2?a:b),18);f.rotation.x=Math.PI/2;f.scale.z=1.1;f.position.set(-1.29+i*.369,2.36,.94);A.add(f)}
  const r=rng(Math.round(x*77+z*13)+900);const S=new THREE.SphereGeometry(1,14,10);
  for(let k=0;k<3;k++){const bx=box(.72,.2,.6,wood,{bevel:.02});at(bx,-.82+k*.82,1.06,.32,0,.25);A.add(bx);const col=goods[k%goods.length];for(let i=0;i<14;i++){const m=new THREE.Mesh(S,std(col));const q=.075+r()*.02;m.scale.setScalar(q);m.position.set(-1.08+k*.82+(i%5)*.13,1.2+(i>9?.1:0)-Math.floor(i/5)*.03,.14+Math.floor(i/5)*.17);m.castShadow=true;A.add(m)}}
  for(let k=0;k<5;k++){const bt=cyl(.05,.08,.2,std(['#e0453a','#3f8fe0','#8a4fd0','#3fb06a','#f2b01e'][k]),12);at(bt,-1.05+k*.5,2.1,-.8);A.add(bt)}const sh=box(2.5,.06,.3,wood);at(sh,0,1.97,-.8);A.add(sh);return A}

// ---- Haustier: pummelige Echse mit Hörnchen (eigene Figur), blickt nach +z ----
export function makePet(parent){const G=new THREE.Group();parent.add(G);const B=new THREE.Group();G.add(B);const mats=[];
  const M=(c,o)=>{const m=std(c,{roughness:.55,...o});m.userData.base=new THREE.Color(c);mats.push(m);return m};
  const skin=M('#35c98d'),dark=M('#1f9a78'),belly=M('#fff0a8'),horn=M('#ff9a2e'),white=new THREE.MeshStandardMaterial({color:'#fff',roughness:.3,emissive:'#fff',emissiveIntensity:.25}),black=new THREE.MeshStandardMaterial({color:'#17110f',roughness:.2});
  const el=(m,x,y,z,sx,sy,sz,p=B,ol=1.05)=>{const e=sph(1,m);e.scale.set(sx,sy,sz);e.position.set(x,y,z);p.add(e);if(ol)outline(e,ol,1);return e};
  el(skin,0,.42,0,.33,.31,.4);el(belly,0,.38,.13,.25,.25,.31,B,0);
  const legs=[];for(const [x,z] of [[-.23,.2],[.23,.2],[-.25,-.22],[.25,-.22]]){const L=new THREE.Group();L.position.set(x,.3,z);B.add(L);el(skin,0,-.12,0,.105,.17,.115,L);el(skin,0,-.25,.06,.12,.065,.15,L);for(const k of [-1,0,1])el(horn,k*.065,-.265,.19,.03,.028,.035,L,0);legs.push(L)}
  const tail=[];let P=B;for(let i=0;i<6;i++){const T=new THREE.Group();T.position.set(0,i?0:.38,i?-.135:-.3);P.add(T);const q=.19-.027*i;el(i%2?dark:skin,0,0,-.07,q,q*.92,.13,T,1.06);tail.push(T);P=T}
  const tip=new THREE.Mesh(new THREE.ConeGeometry(.09,.2,10),horn);tip.rotation.x=-Math.PI/2;tip.position.z=-.22;P.add(tip);outline(tip,1.1,1);
  for(let i=0;i<4;i++){const c=new THREE.Mesh(new THREE.ConeGeometry(.075,.17,8),horn);c.position.set(0,.74-.05*i,.05-.13*i);c.rotation.x=-.35-.12*i;B.add(c);outline(c,1.12,1)}
  const H=new THREE.Group();H.position.set(0,.82,.27);B.add(H);el(skin,0,0,0,.33,.285,.3,H,1.04);el(belly,0,-.1,.18,.225,.125,.17,H,1.04);
  const lids=[];for(const s of [-1,1]){el(white,s*.155,.1,.2,.125,.145,.1,H,1.07);el(black,s*.14,.1,.288,.062,.08,.03,H,0);el(white,s*.12,.135,.312,.022,.026,.012,H,0);
    const h=new THREE.Mesh(new THREE.ConeGeometry(.07,.2,10),horn);h.position.set(s*.19,.3,-.03);h.rotation.z=-s*.4;H.add(h);outline(h,1.1,1);
    el(dark,s*.05,-.055,.345,.014,.012,.01,H,0);const lid=el(skin,s*.155,.125,.21,.132,.15,.103,H,0);lids.push(lid);
    const ear=el(dark,s*.33,.0,-.06,.1,.055,.035,H,1.08);ear.rotation.z=s*.5}
  const mouth=new THREE.Mesh(new THREE.TorusGeometry(.105,.012,6,20,Math.PI*.8),black);mouth.rotation.z=Math.PI*1.1;mouth.position.set(0,-.07,.335);mouth.rotation.x=.12;H.add(mouth);
  for(const s of [-1,1]){const f=new THREE.Mesh(new THREE.ConeGeometry(.02,.05,6),white);f.rotation.x=Math.PI;f.position.set(s*.07,-.155,.325);H.add(f)}
  const li=new THREE.PointLight(0xff2010,0,3.2,1.4);li.position.set(0,.12,.95);G.add(li);const red=new THREE.Color('#ff2a18');
  return {G,set({x=0,y=0,z=0,yaw=0,s=1,glow=0,walk=0},t){G.visible=s>.01;G.position.set(x,y,z);G.rotation.y=yaw*Math.PI/180;G.scale.setScalar(Math.max(.001,s));const ph=walk/.16;const mv=walk>0?1:0;
    legs.forEach((L,i)=>L.rotation.x=mv*Math.sin(ph+(i===0||i===3?0:Math.PI))*.7);B.position.y=mv*Math.abs(Math.sin(ph))*.05;B.scale.y=1+.02*Math.sin(t*4);H.rotation.z=.07*Math.sin(t*2.1);H.rotation.x=mv*.05*Math.sin(ph*2);
    tail.forEach((T,i)=>{T.rotation.y=.22*Math.sin(t*5-i*.6);T.rotation.x=.12});const bl=(t%2.7)<.1;lids.forEach(l=>l.visible=bl);
    const p=glow*(.75+.25*Math.sin(t*9));for(const m of mats){m.color.copy(m.userData.base).lerp(red,.05*glow);m.emissive.copy(red);m.emissiveIntensity=.05*p}li.intensity=.8*p}}}

// ---- Fluch: Aura-Tafel hinter der Figur + kreisende rote Tropfen; Welle über den Boden ----
function makeCurse(G){const gt=tex(256,256,x=>{const g=x.createRadialGradient(128,128,10,128,128,128);g.addColorStop(0,'rgba(255,60,30,.95)');g.addColorStop(.45,'rgba(255,20,20,.5)');g.addColorStop(1,'rgba(255,0,0,0)');x.fillStyle=g;x.fillRect(0,0,256,256)});
  const dg=new THREE.SphereGeometry(1,10,8),dm=new THREE.MeshBasicMaterial({color:'#ff2418'}),ink=new THREE.MeshBasicMaterial({color:INK,side:THREE.BackSide});const pool=[];
  const make=()=>{const g=new THREE.Group();G.add(g);const a=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:gt,transparent:true,depthWrite:false,fog:false}));a.userData.noAO=true;g.add(a);
    const d=[...Array(14)].map(()=>{const m=new THREE.Mesh(dg,dm);const o=new THREE.Mesh(dg,ink);o.scale.setScalar(1.28);m.add(o);g.add(m);return m});return {g,a,d}};
  const ring=new THREE.Mesh(new THREE.RingGeometry(.8,1,72),new THREE.MeshBasicMaterial({color:'#ff2418',transparent:true,opacity:.85,side:THREE.DoubleSide,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.userData.noAO=true;G.add(ring);
  const wt=tex(16,128,(x,W,H)=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(255,40,20,0)');g.addColorStop(1,'rgba(255,40,20,.8)');x.fillStyle=g;x.fillRect(0,0,W,H)});
  const wall=new THREE.Mesh(new THREE.CylinderGeometry(1,1,.8,72,1,true),new THREE.MeshBasicMaterial({map:wt,transparent:true,side:THREE.DoubleSide,depthWrite:false}));wall.userData.noAO=true;G.add(wall);
  return {set(list,wave,wx,wz,t,lt,cam,origin){while(pool.length<list.length)pool.push(make());pool.forEach((p,i)=>{const h=list[i];const u=h?Math.min(1,(lt-h.at)/.18):-1;p.g.visible=!!h&&u>0&&!(h.end&&lt>h.end);if(!p.g.visible)return;const H=h.h||1.7,y=h.y||0;p.g.position.set(h.x,y,h.z);
      const back=new THREE.Vector3(h.x+origin.x-cam.position.x,0,h.z+origin.z-cam.position.z).normalize().multiplyScalar(h.back??.35);p.a.position.set(back.x,H*.5,back.z);p.a.quaternion.copy(cam.quaternion);const pul=1+.08*Math.sin(t*9+i);p.a.scale.set(H*1.15*u*pul,H*1.35*u*pul,1);
      p.d.forEach((m,k)=>{const r=rng(k*31+i*7+5),v=(t*(.5+r()*.5)+r())%1,an=r()*6.28+t*2.2,R=H*.36*(.8+r()*.4);m.position.set(Math.cos(an)*R,v*H*1.05,Math.sin(an)*R);const q=(.022+.03*r())*Math.sin(Math.PI*v)*u*(H/1.7+.15)*(h.pet?.55:1);m.scale.set(q,q*1.35,q)})});
    ring.visible=wall.visible=wave>.05;if(wave>.05){ring.position.set(wx,.03,wz);ring.scale.setScalar(wave);wall.position.set(wx,.4,wz);wall.scale.set(wave,1,wave)}}}}

export function buildSquare(scene,origin,opts={}){const G=new THREE.Group();G.position.copy(origin);scene.add(G);sky(G,{seed:77,R:90}).mesh.material.color.setRGB(.62,.86,1.3);const r=rng(5);
  const gr=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshStandardMaterial({map:rep(cobbleTex(),13,13),roughness:.9}));gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;G.add(gr);
  const stone=new THREE.MeshStandardMaterial({map:rep(stoneTex(),.28,.28),roughness:.9});const T1=rep(tileTex('#d2543a'),2,2),T2=rep(tileTex('#2f8f9a'),2,2),T3=rep(tileTex('#7a56b8'),2,2);const plank=plankTex();
  // Häuser
  const HS=[[-9.2,-7.6,1,4.2,5,4.8,2.4,'#fbe8c2','#2f8f9a',T1],[-9.6,-3.0,1,4.4,5,6.6,2.6,'#f4c9a0','#c8402f',T2],[-9.2,1.7,1,4.4,5,4.8,2.6,'#fdf0d8','#3f8f4a',T3],[-9.4,6.4,1,4.4,5,6.6,2.4,'#f7dca0','#2f5fb0',T1],
    [9.2,-7.6,-1,4.2,5,6.6,2.4,'#f7dca0','#c8402f',T3],[9.5,-3.0,-1,4.4,5,4.8,2.6,'#fdf0d8','#2f5fb0',T1],[9.2,1.7,-1,4.4,5,6.6,2.6,'#fbe0c0','#3f8f4a',T2],[9.4,6.4,-1,4.4,5,4.8,2.4,'#f4c9a0','#2f8f9a',T1]];
  HS.forEach(([x,z,s,w,d,h,g,wall,shut,roof],i)=>house(G,{x,z,ry:s*Math.PI/2,w,d,h,g,wall,shut,roof,seed:50+i}));
  [[-6.6,T2,'#fbe8c2','#c8402f'],[-2.2,T1,'#fdf0d8','#2f8f9a'],[2.2,T3,'#f7dca0','#3f8f4a'],[6.6,T1,'#fbe0c0','#2f5fb0']].forEach(([x,roof,wall,shut],i)=>house(G,{x,z:14.5,ry:Math.PI,w:4.3,d:5,h:i%2?6.6:4.8,g:2.4,wall,shut,roof,seed:70+i}));
  // Stadtmauer mit Tor
  const bh=[];const wallM=(w,h,d,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),stone);const uv=m.geometry.attributes.uv,n=m.geometry.attributes.normal;for(let i=0;i<uv.count;i++){const ax=Math.abs(n.getX(i))>.5?d:w,ay=Math.abs(n.getY(i))>.5?d:h;uv.setXY(i,uv.getX(i)*ax,uv.getY(i)*ay)}m.castShadow=m.receiveShadow=true;m.position.set(x,y,z);G.add(m);return m};
  for(const s of [-1,1]){wallM(6,4.6,1.2,s*5,2.3,-11.6);for(let i=0;i<5;i++)wallM(.7,.7,1.2,s*(2.6+i*1.2),4.95,-11.6)}
  const arch=new THREE.Shape();arch.moveTo(-2,0);arch.lineTo(-2,6);arch.lineTo(2,6);arch.lineTo(2,0);arch.lineTo(1.25,0);arch.lineTo(1.25,2.6);arch.absarc(0,2.6,1.25,0,Math.PI,false);arch.lineTo(-1.25,0);arch.closePath();
  const am=new THREE.Mesh(new THREE.ExtrudeGeometry(arch,{depth:1.8,bevelEnabled:false,curveSegments:24}),stone);am.position.set(0,0,-12.4);am.castShadow=am.receiveShadow=true;G.add(am);
  for(let i=0;i<9;i++){const an=Math.PI*(i+.5)/9;const v=box(.42,.5,.25,std(i%2?'#e8dcc6':'#b9aa94'));v.position.set(Math.cos(an)*1.5,2.6+Math.sin(an)*1.5,-10.55);v.rotation.z=an-Math.PI/2;G.add(v);outline(v,1.05)}
  for(const s of [-1,1]){const tw=cyl(1.15,1.3,7.4,stone.clone(),20);tw.material.map=rep(stoneTex(),2.2,2);at(tw,s*3,3.7,-11.5);G.add(tw);const ro=new THREE.Mesh(new THREE.ConeGeometry(1.6,2.6,20),new THREE.MeshStandardMaterial({map:rep(tileTex('#2f8f9a'),6,2),roughness:.8}));at(ro,s*3,8.6,-11.5);ro.castShadow=true;G.add(ro);outline(ro,1.03);
    for(let i=0;i<8;i++){const an=i/8*6.28;const b=box(.34,.45,.34,std('#cdbfa9'));at(b,s*3+Math.cos(an)*1.15,7.5,-11.5+Math.sin(an)*1.15,-an);G.add(b)}
    const ban=new THREE.Mesh(new THREE.PlaneGeometry(.9,2.4),new THREE.MeshStandardMaterial({map:tex(180,480,(x,W,H)=>{x.fillStyle='#c8402f';x.fillRect(0,0,W,H);x.fillStyle='#ffd23f';x.fillRect(0,0,W,16);x.fillRect(0,0,14,H);x.fillRect(W-14,0,14,H);x.beginPath();for(let k=0;k<16;k++){const q=k%2?26:62,an=k/16*6.283;x.lineTo(W/2+Math.cos(an)*q,H*.42+Math.sin(an)*q)}x.fill();x.lineWidth=5;x.strokeStyle='#3a1a14';x.stroke()}),side:THREE.DoubleSide,roughness:.8}));at(ban,s*3,4.6,-10.15);ban.castShadow=true;G.add(ban)}
  // Hügel + Burg in der Ferne
  for(const [x,z,q,c] of [[-26,-44,16,'#6fae5a'],[8,-52,20,'#7fba62'],[34,-46,15,'#5f9f58']]){const m=new THREE.Mesh(new THREE.SphereGeometry(q,28,14),std(c));m.scale.y=.55;m.position.set(x,-3,z);G.add(m)}
  for(const [x,y,h] of [[2,6,9],[5,6,13],[8,6,8]]){const m=cyl(1.3,1.4,h,std('#d9cde0'),14);at(m,x,y+h/2-1,-46);G.add(m);const c=new THREE.Mesh(new THREE.ConeGeometry(1.8,3.4,14),std('#5a62b8'));at(c,x,y+h+.6,-46);G.add(c)}
  // Brunnen
  const F=new THREE.Group();at(F,-4.1,0,-2.2);G.add(F);const fs=stone.clone();fs.map=rep(stoneTex(),3,.35);const b1=cyl(1.55,1.65,.62,fs,28);at(b1,0,.31,0);F.add(b1);outline(b1,1.015);const wa=cyl(1.36,1.36,.03,new THREE.MeshStandardMaterial({color:'#4fc3f0',roughness:.1,emissive:'#1f7fb0',emissiveIntensity:.35}),28);at(wa,0,.62,0);F.add(wa);const pi=cyl(.2,.28,1.6,std('#d9cbb4'),16);at(pi,0,1,0);F.add(pi);outline(pi,1.05);const b2=cyl(.75,.3,.28,std('#d9cbb4'),24);at(b2,0,1.72,0);F.add(b2);outline(b2,1.03);const kn=sph(.2,std('#ffd23f'));at(kn,0,2.05,0);F.add(kn);outline(kn,1.08);
  const jets=[...Array(24)].map(()=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.045,8,6),new THREE.MeshBasicMaterial({color:'#c8f0ff'}));F.add(m);return m});
  // Stände
  stall(G,{x:-5.6,z:3.2,ry:1.1,a:'#e0453a',b:'#fff4e0',goods:['#e0453a','#f2b01e','#6fbf4a'],plank});stall(G,{x:-2.75,z:-7.5,ry:.22,a:'#3f8f4a',b:'#fff4e0',goods:['#d98a3a','#b5653a','#f0d090'],plank});
  stall(G,{x:4.7,z:-3.4,ry:-.95,a:'#2f6fc0',b:'#fff4e0',goods:['#8a4fd0','#3f8fe0','#e0453a'],plank});stall(G,{x:5.7,z:2.6,ry:-1.15,a:'#f2a01e',b:'#fff4e0',goods:['#f2b01e','#6fbf4a','#e0453a'],plank});stall(G,{x:2.85,z:-7.3,ry:-.25,a:'#8a4fd0',b:'#fff4e0',goods:['#6fbf4a','#f0d090','#d98a3a'],plank});
  // Fässer, Kisten, Laternen, Wimpel
  const barrel=(x,z,q=1)=>{const b=cyl(.3*q,.27*q,.75*q,std('#a5683a'),16);at(b,x,.375*q,z);G.add(b);outline(b,1.04);for(const y of [.18,.56]){const h=cyl(.312*q,.312*q,.06*q,std('#3a3a42'),16);at(h,x,y*q,z);G.add(h)}};
  for(const [x,z,q] of [[-6.6,.6,1],[-6.9,1.2,.9],[6.9,-.4,1],[6.6,-1,1.1],[-2.1,-10,1],[2.2,-9.9,1.05],[7,5,1],[-7,6,1.1],[2.7,-9.4,.8]])barrel(x,z,q);
  const cm=new THREE.MeshStandardMaterial({map:plank,roughness:.8});for(const [x,z,q,a] of [[6.3,.3,.65,.3],[6.9,.4,.5,.1],[-6.8,-.4,.6,.2],[-2.7,-9.4,.6,.5],[-6.6,5.1,.7,.2],[6.7,4.3,.6,.4],[3.2,-10,.7,.1]]){const b=box(q,q,q,cm);at(b,x,q/2,z,a);G.add(b);outline(b,1.03)}
  for(const [x,z] of [[-4.6,-7.6],[4.7,-7.2],[-3.2,4.6],[3.4,5]]){const p=cyl(.05,.07,2.7,std('#2f2f38'),10);at(p,x,1.35,z);G.add(p);const l=box(.26,.34,.26,new THREE.MeshStandardMaterial({color:'#ffe08a',emissive:'#ffb83a',emissiveIntensity:.7}));at(l,x,2.85,z);G.add(l);outline(l,1.12);const c=new THREE.Mesh(new THREE.ConeGeometry(.25,.2,4),std('#2f2f38'));at(c,x,3.12,z,Math.PI/4);G.add(c)}
  const PC=['#e0453a','#ffd23f','#2f8fd0','#3fb06a','#ff8a2e','#8a4fd0'];const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.Float32BufferAttribute([-.17,0,0,.17,0,0,0,-.42,0],3));pg.computeVertexNormals();
  for(const [z,y,s] of [[-8.4,5.2,1.1],[-4.6,5.4,1.3],[-.6,5.3,1.2],[3.6,7.4,1.2],[8,7.6,1.2]]){const pts=[];for(let i=0;i<=30;i++){const u=i/30*2-1;pts.push(new THREE.Vector3(u*7.4,y-s*(1-u*u),z))}
    const c=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),40,.018,5),std('#3a241a'));G.add(c);for(let i=1;i<30;i++){const m=new THREE.Mesh(pg,new THREE.MeshStandardMaterial({color:PC[(i+Math.round(z+9))%6],side:THREE.DoubleSide,roughness:.8}));m.position.copy(pts[i]);m.rotation.y=(r()-.5)*.5;m.castShadow=true;G.add(m)}}
  const pet=makePet(G),curse=makeCurse(G);
  const sun={toLight:[.45,.8,.55],center:[0,0,-2],extent:15,dist:30,far:70,mapSize:4096,ambI:opts.ambI??1.9};
  return {G,origin,outdoor:true,R:90,fog:{'exterior-sunny':[0xd8e6f4,45,130]},lighting:{'exterior-sunny':sun},
    apply(o,t,preset,cam,lt){pet.set({x:o.petX||0,y:o.petY||0,z:o.petZ||0,yaw:o.petYaw||0,s:o.petS??0,glow:o.petGlow||0,walk:o.petWalk||0},t);curse.set((o.hex||[]).map(h=>h.pet?{...h,x:o.petX||0,z:o.petZ||0}:h),o.wave||0,o.waveX||0,o.waveZ||0,t,lt,cam,origin);
      jets.forEach((m,i)=>{const u=(t*.9+i/24*3)%1,an=i/8*6.28;m.position.set(Math.cos(an)*(.7+u*.35),1.75-1.15*u*u,Math.sin(an)*(.7+u*.35))})}}}
