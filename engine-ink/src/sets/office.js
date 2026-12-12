// Set: Büro des Bahndirektors. Dominant: Bordeaux/Dunkelholz, Akzent: Messing + grüne Schreibtischlampe.
// Zustände: letter ('desk'|'air'|false, Beschwerdebrief), slam (0..1, Faust/Papiere springen), steamPipe (Kessel pfeift)
import * as THREE from 'three';
import {box,cyl,sph,at,outline,paint,tex,rng,dabs,signTex,planeWith,glow,room,wallTex,planksTex,books,frame} from '../common.js';
export const R={x0:-2.6,x1:2.6,z0:-2.0,z1:2.6,h:3.0};
export const DESK={x:0,z:-.6,y:.82};

export function buildOffice(scene,origin){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(6501);const W=R.x1-R.x0,D=R.z1-R.z0;
  const wm={};const wallMat=k=>wm[k]||(wm[k]=new THREE.MeshStandardMaterial({map:wallTex(k==='B'||k==='F'?W+.3:D,R.h,{B:651,L:652,R:653,F:654}[k],{top:'#8a2f35',bottom:'#4a2a1e',band:1.0,bricks:false,pattern:'damask',P:220}),roughness:.85}));
  const floorMat=new THREE.MeshStandardMaterial({map:planksTex(W,D,655,{base:'#6b4228',pw:.14}),roughness:.55});
  const ceilMat=new THREE.MeshStandardMaterial({map:planksTex(W,D,656,{base:'#e8d9bc',pw:.5}),roughness:.9});
  room(G,R,{wallMat,floorMat,ceilMat,holes:{L:[{a0:-1.2,a1:.6,y0:1.0,y1:2.5}]}});
  // Teppich
  const rug=new THREE.Mesh(new THREE.PlaneGeometry(3.2,2.2),new THREE.MeshStandardMaterial({map:tex(512,360,(c,w,h)=>{c.fillStyle='#2f4f7a';c.fillRect(0,0,w,h);c.strokeStyle='#f2c230';c.lineWidth=14;c.strokeRect(20,20,w-40,h-40);c.strokeStyle='#c9342b';c.lineWidth=8;c.strokeRect(50,50,w-100,h-100);dabs(c,0,0,w,h,'#2f4f7a',200,rng(657))}),roughness:.95}));
  rug.rotation.x=-Math.PI/2;rug.position.set(0,.005,0);G.add(rug);
  // Schreibtisch
  const dw=paint('#4a2a1e',{seed:658,rough:.45});const top=box(2.0,.08,.95,dw,{bevel:.02});at(top,DESK.x,DESK.y,DESK.z);G.add(outline(top,1.01,.9,{boil:false}));
  for(const s of [-1,1]){const ped=box(.5,.78,.85,dw,{bevel:.03});at(ped,DESK.x+s*.72,.39,DESK.z);G.add(ped);for(let k=0;k<3;k++){const h=sph(.025,paint('#e0b04a',{seed:659,metal:.6,rough:.25}));at(h,DESK.x+s*.72,.18+k*.24,DESK.z+.44);G.add(h)}}
  const blot=box(.9,.01,.55,paint('#2f6a58',{seed:660}),{bevel:.004});at(blot,DESK.x,DESK.y+.045,DESK.z+.08);G.add(blot);
  // grüne Bankerlampe
  const lb=cyl(.1,.12,.04,paint('#e0b04a',{seed:661,metal:.6}),14);at(lb,DESK.x-.7,DESK.y+.06,DESK.z-.2);G.add(lb);const ls=cyl(.015,.015,.35,paint('#e0b04a',{seed:661,metal:.6}),6);at(ls,DESK.x-.7,DESK.y+.24,DESK.z-.2);G.add(ls);
  const shade=new THREE.Mesh(new THREE.CylinderGeometry(.06,.18,.14,16,1,true,0,Math.PI),paint('#1f8a5a',{seed:662,rough:.3}));shade.material.side=THREE.DoubleSide;shade.rotation.set(Math.PI/2,0,Math.PI/2);at(shade,DESK.x-.7,DESK.y+.42,DESK.z-.2);shade.rotation.set(0,0,Math.PI/2);G.add(shade);
  const bulb=sph(.04,glow('#ffe2a0',3));bulb.userData.noAO=true;at(bulb,DESK.x-.7,DESK.y+.38,DESK.z-.2);G.add(bulb);
  // Tintenfass, Stempel, Telegraf-Taste, Papierstapel
  const ink=cyl(.05,.06,.07,paint('#231a17',{seed:663}),10);at(ink,DESK.x+.6,DESK.y+.08,DESK.z-.15);G.add(ink);
  const stack=new THREE.Group();for(let i=0;i<6;i++){const p=box(.3,.012,.4,paint('#f6efdc',{seed:664}),{bevel:.002});p.position.set((r()-.5)*.03,i*.014,(r()-.5)*.03);p.rotation.y=(r()-.5)*.1;stack.add(p)}at(stack,DESK.x+.55,DESK.y+.05,DESK.z+.1);G.add(stack);
  // Beschwerdebrief
  const letT=tex(512,700,(c,w,h)=>{c.fillStyle='#fbf4e2';c.fillRect(0,0,w,h);c.fillStyle='#c9342b';c.font='800 78px Poppins';c.textAlign='center';c.fillText('COMPLAINT',w/2,110);c.fillRect(60,135,w-120,8);
    c.fillStyle='#4a3a30';for(let i=0;i<11;i++)c.fillRect(60,190+i*40,w-120-((i*57)%140),7);c.font='italic 600 48px Poppins';c.fillStyle='#2f4f7a';c.fillText('A BABOON!',w/2,h-50)});
  const letter=planeWith(letT,.32,.44,{rough:.8,side:THREE.DoubleSide});G.add(letter);
  // Streckenkarte an der Rückwand
  const mapT=tex(1400,900,(c,w,h)=>{c.fillStyle='#efe0bc';c.fillRect(0,0,w,h);dabs(c,0,0,w,h,'#efe0bc',300,rng(665));c.strokeStyle='#8a5a33';c.lineWidth=24;c.strokeRect(12,12,w-24,h-24);
    c.fillStyle='#231a17';c.font='800 70px Poppins';c.textAlign='center';c.fillText('CAPE EASTERN LINES',w/2,110);c.strokeStyle='#231a17';c.lineWidth=12;c.setLineDash([30,16]);
    c.beginPath();c.moveTo(150,700);c.bezierCurveTo(400,640,520,420,760,430);c.bezierCurveTo(980,440,1080,260,1260,220);c.stroke();c.beginPath();c.moveTo(760,430);c.lineTo(1100,720);c.stroke();c.setLineDash([]);
    for(const [x,y,n] of [[150,700,'PORT'],[760,430,'UITENHAGE'],[1260,220,'GRAAFF-REINET'],[1100,720,'COAST']]){c.fillStyle='#c9342b';c.beginPath();c.arc(x,y,22,0,7);c.fill();c.fillStyle='#231a17';c.font='700 40px Poppins';c.fillText(n,x,y-40)}});
  const map=planeWith(mapT,2.1,1.35,{rough:.8});map.position.set(0,1.95,R.z0+.03);G.add(map);
  // Porträt des Gründers (eigene Blob-Silhouette), Uhr, Aktenschrank mit Büchern, Kleiderständer, Wanduhr
  frame(G,.7,.9,(c,w,h)=>{c.fillStyle='#3a2a22';c.fillRect(0,0,w,h);c.fillStyle='#7d4fc9';c.beginPath();c.ellipse(w/2,h*.62,w*.3,h*.3,0,0,7);c.fill();c.fillStyle='#231a17';c.fillRect(w*.3,h*.18,w*.4,h*.2);c.fillRect(w*.22,h*.36,w*.56,h*.04);
    c.fillStyle='#fff';c.beginPath();c.arc(w*.43,h*.56,w*.05,0,7);c.arc(w*.57,h*.56,w*.05,0,7);c.fill()},{x:R.x1-.04,y:1.9,z:-.8,ry:-Math.PI/2});
  const cab=box(1.0,2.0,.45,dw,{bevel:.03});at(cab,R.x1-.35,1.0,1.2,-Math.PI/2);G.add(cab);books(G,R.x1-.6,R.x1-.1,1.55,1.2,r,{depth:.3});
  const clockT=tex(256,256,(x)=>{x.fillStyle='#f4efe6';x.beginPath();x.arc(128,128,124,0,7);x.fill();x.strokeStyle='#231a17';x.lineWidth=10;x.stroke();x.fillStyle='#231a17';x.font='700 30px Poppins';x.textAlign='center';x.textBaseline='middle';
    for(let i=1;i<=12;i++){const a=i/12*Math.PI*2-Math.PI/2;x.fillText(String(i),128+Math.cos(a)*92,128+Math.sin(a)*92)}x.lineWidth=8;x.beginPath();x.moveTo(128,128);x.lineTo(128,58);x.moveTo(128,128);x.lineTo(80,150);x.stroke()});
  const clock=new THREE.Mesh(new THREE.CircleGeometry(.24,32),new THREE.MeshStandardMaterial({map:clockT,roughness:.5}));clock.position.set(-1.7,2.35,R.z0+.03);G.add(clock);
  const sgn=planeWith(signTex([['GENERAL MANAGER',90,.5,800]],{bg:'#231a17',fg:'#e0b04a',w:1024,h:200,accent:null,seed:666}),1.2,.24);sgn.position.set(1.6,2.5,R.z0+.03);G.add(sgn);
  const chair=new THREE.Group();const cs=box(.6,.1,.55,paint('#7a2f2f',{seed:667}),{bevel:.04});cs.position.y=.5;chair.add(cs);const cb=box(.6,.75,.1,paint('#7a2f2f',{seed:667}),{bevel:.04});cb.position.set(0,.9,-.25);chair.add(cb);
  for(const [dx,dz] of [[-.25,-.22],[.25,-.22],[-.25,.22],[.25,.22]]){const l=box(.05,.48,.05,dw,{bevel:.01});l.position.set(dx,.24,dz);chair.add(l)}at(chair,DESK.x,0,DESK.z-.85);G.add(chair);
  // Fenster links: Aussicht auf Rangiergleise
  const outT=tex(1024,640,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h*.6);g.addColorStop(0,'#3f82e6');g.addColorStop(1,'#cfe4ff');c.fillStyle=g;c.fillRect(0,0,w,h*.6);c.fillStyle='#c4643f';c.beginPath();c.moveTo(0,h*.6);c.lineTo(w*.1,h*.3);c.lineTo(w*.4,h*.32);c.lineTo(w*.5,h*.6);c.fill();
    c.fillStyle='#d4a46a';c.fillRect(0,h*.6,w,h*.4);c.fillStyle='#2f6a58';c.fillRect(w*.55,h*.45,w*.3,h*.15);c.fillStyle='#231a17';c.fillRect(w*.55,h*.6,w*.3,8)});
  const out=new THREE.Mesh(new THREE.PlaneGeometry(8,5),new THREE.MeshBasicMaterial({map:outT,color:new THREE.Color(.7,.72,.78)}));out.position.set(R.x0-3,1.6,0);out.rotation.y=Math.PI/2;out.userData.noAO=true;G.add(out);
  const fr=paint('#efe6d2',{seed:668});for(const y of [1.0,2.5,1.75]){const b=box(.12,.06,1.8,fr,{bevel:.01});at(b,R.x0+.02,y,-.3);G.add(b)}for(const z of [-1.2,-.3,.6]){const b=box(.12,1.5,.06,fr,{bevel:.01});at(b,R.x0+.02,1.75,z);G.add(b)}
  return {G,R,origin,
    lighting:{'office-lamp':{toLight:[-.9,.6,.2],center:[0,1,-.5],extent:3.6,practicals:[{pos:[DESK.x-.7,DESK.y+.38,DESK.z-.2],color:'#ffd59a',intensity:2.5,distance:4}]},
              'day-interior-window':{toLight:[-.9,.6,.2],center:[0,1,-.5],extent:3.6}},
    apply(o,t,preset,cam,lt){const L=o.letter??'desk';letter.visible=!!L;const sl=o.slam||0;
      if(L==='air'){const k=Math.min(1,lt/.5);letter.position.set(DESK.x+.1,DESK.y+.06+(1-k)*.8,DESK.z+.15);letter.rotation.set(-Math.PI/2+(1-k)*1.2,0,(1-k)*.6)}
      else{letter.position.set(DESK.x+.05,DESK.y+.06+sl*.06,DESK.z+.15);letter.rotation.set(-Math.PI/2+sl*.2,0,.15)}
      stack.position.y=DESK.y+.05+sl*.05}};
}
