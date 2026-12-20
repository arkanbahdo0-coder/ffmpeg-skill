// Set: Zahnarztpraxis (Spit, Don't Rinse). Dominant: Petrol-Wände mit Fliesenband, Akzent: oranger Behandlungsstuhl + warme Behandlungslampe.
// Schema in der Welt: großes Zahnmodell auf Rollwagen mit Fluorid-Schicht (Zustand fluor 0..1), Tafel mit Pfeil zum Abfluss (Zustand drop 0..1), Schild „SPIT. DON'T RINSE.“ (sign 0/1)
import * as THREE from 'three';
import {box,cyl,sph,at,outline,paint,tex,rng,planeWith,glow,room,frame} from '../common.js';
export const R={x0:-2.4,x1:2.4,z0:-1.8,z1:3.2,h:2.8};
export const CHAIR={x:-.55,z:-.7};
export const TOOTH={x:.85,z:-.9};

function wallT(wM,hM,seed){const r=rng(seed);return tex(Math.round(wM*220),Math.round(hM*220),(c,W,H)=>{const ys=H-1.2*220;
  c.fillStyle='#1f7a80';c.fillRect(0,0,W,ys);c.strokeStyle='#0c3438';c.lineWidth=6;for(let x=0;x<W;x+=40){c.beginPath();c.moveTo(x,0);c.lineTo(x,ys);c.stroke()}
  c.fillStyle='#7fd8cf';for(let x=20;x<W;x+=40)for(let y=30;y<ys;y+=60){c.beginPath();c.moveTo(x,y-9);c.lineTo(x+7,y);c.lineTo(x,y+9);c.lineTo(x-7,y);c.fill()}
  c.fillStyle='rgba(255,255,255,.12)';for(let x=22;x<W;x+=88)c.fillRect(x,0,10,ys);
  const S=44;for(let y=ys;y<H;y+=S)for(let x=0;x<W;x+=S){c.fillStyle=r()<.5?'#f4f1ea':'#e6efe9';c.fillRect(x,y,S,S)}
  c.strokeStyle='#5f7f80';c.lineWidth=4;for(let y=ys;y<=H;y+=S){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}for(let x=0;x<=W;x+=S){c.beginPath();c.moveTo(x,ys);c.lineTo(x,H);c.stroke()}
  c.fillStyle='#e0713a';c.fillRect(0,ys-12,W,18);c.strokeStyle='#1c1614';c.lineWidth=5;c.strokeRect(-4,ys-12,W+8,18)})}

export function buildDentist(scene,origin,opts={}){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(9101);const W=R.x1-R.x0,D=R.z1-R.z0;
  const wm={};const wallMat=k=>wm[k]||(wm[k]=new THREE.MeshStandardMaterial({map:wallT(k==='B'||k==='F'?W+.3:D,R.h,{B:911,L:912,R:913,F:914}[k]),roughness:.7}));
  const floorMat=new THREE.MeshStandardMaterial({map:tex(1200,1250,(c,w,h)=>{c.fillStyle='#c9b48a';c.fillRect(0,0,w,h);const s=w/12;
      for(let i=0;i<12;i++)for(let j=0;j*s<h;j++){c.fillStyle=(i+j)%3?'#d8c49a':'#bfa77a';c.fillRect(i*s+3,j*s+3,s-6,s-6)}
      c.fillStyle='#2fb5a6';for(let i=0;i<12;i++)for(let j=0;j*s<h;j++)if((i*7+j*3)%5===0){c.beginPath();c.arc(i*s+s/2,j*s+s/2,s*.18,0,7);c.fill()}}),roughness:.8});
  room(G,R,{wallMat,floorMat,ceilMat:new THREE.MeshStandardMaterial({color:'#f6efdc',roughness:.95})});
  const ol=(m,s=1.03)=>{G.add(m);outline(m,s,.9,{boil:false});return m};

  // Behandlungsstuhl (orange Polster, Fußteil schräg), Speibecken daneben (passt zum Thema)
  const pad=new THREE.MeshStandardMaterial({roughness:.5,map:tex(256,256,(c,w,h)=>{c.fillStyle='#e0713a';c.fillRect(0,0,w,h);c.strokeStyle='#9a3f1c';c.lineWidth=6;c.setLineDash([14,10]);for(let x=32;x<w;x+=64){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke()}c.setLineDash([]);c.fillStyle='#9a3f1c';for(let x=32;x<w;x+=64)for(let y=32;y<h;y+=64){c.beginPath();c.arc(x,y,7,0,7);c.fill()}})});const base=cyl(.22,.3,.35,paint('#f4f1ea',{seed:916}),20);at(base,CHAIR.x,.18,CHAIR.z);ol(base,1.04);
  const seat=box(.62,.14,.7,pad,{bevel:.06});at(seat,CHAIR.x,.48,CHAIR.z);ol(seat,1.02);
  const back=box(.62,.14,.85,pad,{bevel:.06});at(back,CHAIR.x,.78,CHAIR.z-.62,0,-1.05);ol(back,1.02);
  const legs=box(.55,.12,.75,pad,{bevel:.05});at(legs,CHAIR.x,.4,CHAIR.z+.62,0,.45);ol(legs,1.02);
  const hr=box(.3,.1,.2,pad,{bevel:.04});at(hr,CHAIR.x,1.2,CHAIR.z-.98,0,-1.05);ol(hr,1.05);
  for(const dx of [-.36,.36]){const a=box(.08,.08,.5,paint('#f4f1ea',{seed:917}),{bevel:.03});at(a,CHAIR.x+dx,.62,CHAIR.z);ol(a,1.05)}
  const spit=cyl(.15,.08,.12,paint('#dfe9ef',{seed:918,rough:.2}),24);at(spit,CHAIR.x-.62,.85,CHAIR.z-.2);ol(spit,1.05);
  const spp=cyl(.04,.05,.8,paint('#f4f1ea',{seed:919}),12);at(spp,CHAIR.x-.62,.4,CHAIR.z-.2);ol(spp,1.05);
  const cupP=cyl(.03,.025,.07,paint('#f2c230',{seed:920}),12);at(cupP,CHAIR.x-.5,.94,CHAIR.z-.2);ol(cupP,1.1);
  // Behandlungslampe am Arm (warme Lichtquelle im Bild)
  const arm=cyl(.025,.025,1.1,paint('#f4f1ea',{seed:921}),8);at(arm,CHAIR.x+.35,2.3,CHAIR.z-.6,0,0,1.25);G.add(arm);
  const lampH=new THREE.Mesh(new THREE.CylinderGeometry(.08,.2,.12,20,1,true),paint('#f4f1ea',{seed:922}));lampH.material.side=THREE.DoubleSide;at(lampH,CHAIR.x+.05,1.8,CHAIR.z-.25,0,0,.3);G.add(lampH);
  const lb=sph(.09,glow('#ffe7a8',2.4));lb.userData.noAO=true;at(lb,CHAIR.x+.06,1.73,CHAIR.z-.25);G.add(lb);
  // Instrumententablett
  const tray=box(.45,.03,.3,paint('#c9d3dc',{seed:923,metal:.35}),{bevel:.01});at(tray,CHAIR.x+.55,1.0,CHAIR.z+.15);ol(tray,1.04);
  for(let i=0;i<4;i++){const t=cyl(.008,.008,.25,paint('#c9d3dc',{seed:924,metal:.35}),6);at(t,CHAIR.x+.42+i*.08,1.02,CHAIR.z+.15,0,Math.PI/2,0);G.add(t)}
  const tp=cyl(.012,.012,.85,paint('#f4f1ea',{seed:925}),6);at(tp,CHAIR.x+.55,.57,CHAIR.z+.15);G.add(tp);

  // Rollwagen mit großem Zahnmodell (Schema): Zahn weiß, Fluorid-Schicht blau glänzend
  const cart=box(.6,.06,.45,paint('#2f4f7a',{seed:926}),{bevel:.02});at(cart,TOOTH.x,.8,TOOTH.z);ol(cart,1.03);
  for(const [dx,dz] of [[-.25,-.18],[.25,-.18],[-.25,.18],[.25,.18]]){const l=cyl(.02,.02,.78,paint('#c9d3dc',{seed:927,metal:.3}),6);at(l,TOOTH.x+dx,.4,TOOTH.z+dz);G.add(l)}
  const tooth=new THREE.Group();const crown=new THREE.Mesh(new THREE.SphereGeometry(.22,28,20),paint('#fbf7ee',{seed:928,rough:.35}));crown.scale.set(1.1,.85,.9);crown.position.y=.32;tooth.add(crown);
  for(const dx of [-.1,.1]){const root=new THREE.Mesh(new THREE.ConeGeometry(.09,.32,16),paint('#f1e6cf',{seed:929}));root.rotation.x=Math.PI;root.position.set(dx,.08,0);tooth.add(root);outline(root,1.06,.9,{boil:false})}
  outline(crown,1.04,.9,{boil:false});
  const coat=new THREE.Mesh(new THREE.SphereGeometry(.235,28,20,0,Math.PI*2,0,Math.PI*.55),new THREE.MeshStandardMaterial({color:'#3fc9ff',emissive:'#1a8fd0',emissiveIntensity:.6,transparent:true,opacity:.45,roughness:.1}));
  coat.scale.set(1.1,.85,.9);coat.position.y=.32;coat.userData.noAO=true;tooth.add(coat);
  const sparkT=tex(128,128,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#ffffff';c.beginPath();for(let k=0;k<8;k++){const a=k*Math.PI/4,l=k%2?18:60;c.lineTo(64+Math.cos(a)*l,64+Math.sin(a)*l)}c.fill()});
  const sparks=[];for(const [x,y] of [[-.18,.5],[.2,.46],[0,.58]]){const s=new THREE.Mesh(new THREE.PlaneGeometry(.12,.12),new THREE.MeshBasicMaterial({map:sparkT,transparent:true,depthWrite:false,toneMapped:false}));s.position.set(x,y,.22);s.userData.noAO=true;tooth.add(s);sparks.push(s)}
  // Wassertropfen über dem Zahn (Zustand drop)
  const dropM=new THREE.Mesh(new THREE.SphereGeometry(.07,16,12),new THREE.MeshStandardMaterial({color:'#7fd8ff',transparent:true,opacity:.85,roughness:.05}));dropM.scale.set(1,1.4,1);tooth.add(dropM);outline(dropM,1.1,.9,{boil:false});
  at(tooth,TOOTH.x,.85,TOOTH.z);G.add(tooth);
  // Tafel hinter dem Zahn: „FLUORIDE“ Etikett mit Pfeil (Schema)
  const boardT=tex(900,620,(c,w,h)=>{c.fillStyle='#22402e';c.fillRect(0,0,w,h);c.strokeStyle='#8a5a34';c.lineWidth=36;c.strokeRect(0,0,w,h);
    c.fillStyle='#f4f1ea';c.font='800 74px Poppins';c.textAlign='left';c.fillText('FLUORIDE',70,130);c.strokeStyle='#3fc9ff';c.lineWidth=14;c.beginPath();c.moveTo(440,105);c.quadraticCurveTo(640,110,700,300);c.stroke();
    c.fillStyle='#3fc9ff';c.beginPath();c.moveTo(700,320);c.lineTo(670,270);c.lineTo(730,276);c.fill();
    c.fillStyle='#f4f1ea';c.font='700 46px Poppins';c.fillText('brush',70,280);c.fillText('spit',70,370);c.fillStyle='#e8262b';c.fillText('rinse?',70,460);
    c.strokeStyle='#e8262b';c.lineWidth=10;c.beginPath();c.moveTo(60,475);c.lineTo(230,420);c.stroke();c.fillStyle='#f2c230';c.fillText('✓',230,280);c.fillText('✓',200,370)});
  const board=planeWith(boardT,1.3,.9);board.position.set(TOOTH.x+.05,1.75,R.z0+.03);G.add(board);
  // Poster, Diplome, Uhr, Schrank mit Gläsern, Pflanze
  frame(G,.4,.3,(c,w,h)=>{c.fillStyle='#fffaf0';c.fillRect(0,0,w,h);c.fillStyle='#1c1614';c.font=`800 ${h*.16}px Poppins`;c.textAlign='center';c.fillText('DIPLOMA',w/2,h*.3);c.font=`600 ${h*.09}px Poppins`;c.fillText('Doctor of Dental Surgery',w/2,h*.5);
    c.fillStyle='#e8262b';c.beginPath();c.arc(w*.8,h*.78,h*.12,0,7);c.fill()},{x:-1.55,y:2.0,z:R.z0+.03,frameCol:'#d9a536'});
  frame(G,.4,.3,(c,w,h)=>{c.fillStyle='#fffaf0';c.fillRect(0,0,w,h);c.fillStyle='#1c1614';c.font=`800 ${h*.16}px Poppins`;c.textAlign='center';c.fillText('LICENSE',w/2,h*.3);c.fillStyle='#3d86e8';c.fillRect(w*.15,h*.5,w*.7,h*.08);c.fillRect(w*.15,h*.66,w*.5,h*.08)},{x:-.95,y:2.05,z:R.z0+.03,frameCol:'#d9a536'});
  frame(G,.5,.7,(c,w,h)=>{c.fillStyle='#ffe7f0';c.fillRect(0,0,w,h);c.fillStyle='#1c1614';c.font=`800 ${w*.13}px Poppins`;c.textAlign='center';c.fillText('SMILE!',w/2,h*.14);
    for(let i=0;i<4;i++){const y=h*(.3+i*.17);c.fillStyle='#ffffff';c.strokeStyle='#1c1614';c.lineWidth=6;c.beginPath();c.roundRect(w*.2,y,w*.6,h*.12,14);c.fill();c.stroke();for(let k=1;k<5;k++){c.beginPath();c.moveTo(w*.2+k*w*.12,y);c.lineTo(w*.2+k*w*.12,y+h*.12);c.stroke()}}},{x:-1.95,y:1.4,z:R.z0+.03,frameCol:'#e8262b'});
  const cab=box(.9,1.0,.4,paint('#f4f1ea',{seed:930}),{bevel:.03});at(cab,1.85,.5,-1.5);ol(cab,1.02);
  for(let i=0;i<3;i++){const d=box(.8,.02,.3,paint('#e0713a',{seed:931}),{bevel:.008});at(d,1.85,.25+i*.32,-1.29);ol(d,1.03)}
  for(const [dx,col] of [[-.3,'#3d86e8'],[-.1,'#f2c230'],[.1,'#3fae4f'],[.3,'#ff7aa8']]){const j=cyl(.06,.06,.2,new THREE.MeshStandardMaterial({color:col,transparent:true,opacity:.85,roughness:.15}),14);at(j,1.85+dx,1.1,-1.5);ol(j,1.07)}
  const pot=cyl(.2,.15,.38,paint('#2f4f7a',{seed:932}),16);at(pot,2.05,.19,.4);ol(pot,1.04);
  for(let i=0;i<9;i++){const a=i/9*Math.PI*2,l=.3+r()*.2;const lf=sph(.15,paint(i%2?'#2f8a4a':'#3fa85a',{seed:933+i}));lf.scale.set(1,.35,1.6);at(lf,2.05+Math.cos(a)*l*.5,.7+r()*.5,.4+Math.sin(a)*l*.4,a,.5,0);ol(lf,1.06)}
  const wc=box(1.0,.6,.3,paint('#f4f1ea',{seed:940}),{bevel:.02});at(wc,-1.75,2.2,R.z0+.18);ol(wc,1.02);
  for(let i=0;i<3;i++){const d=box(.3,.52,.02,paint(['#e0713a','#2fb5a6','#f2c230'][i],{seed:941+i}),{bevel:.01});at(d,-2.07+i*.32,2.2,R.z0+.34);ol(d,1.03);const k=sph(.02,paint('#1c1614',{seed:944}));at(k,-1.95+i*.32,2.2,R.z0+.36);G.add(k)}
  for(const [x,col] of [[-1.1,'#3d86e8'],[-.95,'#ff7aa8'],[-.8,'#3fae4f']]){const b=box(.12,.18,.08,paint(col,{seed:945}),{bevel:.01});at(b,x,1.09,R.z0+.1);ol(b,1.05)}
  const shelf2=box(.6,.03,.16,paint('#8a5a34',{seed:946}),{bevel:.01});at(shelf2,-.95,1.0,R.z0+.1);ol(shelf2,1.03);
  frame(G,.3,.36,(c,w,h)=>{c.fillStyle='#fffaf0';c.fillRect(0,0,w,h);c.fillStyle='#e8262b';c.fillRect(0,0,w,h*.22);c.fillStyle='#fffaf0';c.font=`800 ${h*.13}px Poppins`;c.textAlign='center';c.fillText('MAY',w/2,h*.16);
    c.strokeStyle='#1c1614';c.lineWidth=3;for(let i=1;i<7;i++){c.beginPath();c.moveTo(i*w/7,h*.25);c.lineTo(i*w/7,h);c.stroke()}for(let j=1;j<5;j++){c.beginPath();c.moveTo(0,h*.25+j*h*.15);c.lineTo(w,h*.25+j*h*.15);c.stroke()}},{x:1.75,y:1.85,z:R.z0+.03,frameCol:'#1c1614'});
  // Schild „SPIT. DON'T RINSE.“ (hält die Zahnärztin; als Weltobjekt neben ihr)
  const signT=tex(700,420,(c,w,h)=>{c.fillStyle='#fffaf0';c.fillRect(0,0,w,h);c.strokeStyle='#1c1614';c.lineWidth=26;c.strokeRect(13,13,w-26,h-26);c.fillStyle='#1f7a80';c.font='800 120px Poppins';c.textAlign='center';c.fillText('SPIT.',w/2,170);
    c.fillStyle='#e8262b';c.font='800 92px Poppins';c.fillText("DON'T RINSE.",w/2,320)});
  const sign=planeWith(signT,.7,.42);sign.userData.noAO=true;G.add(sign);
  return {G,R,origin,
    lighting:{'toy-interior':{toLight:[.4,.75,.55],center:[0,1,-.6],extent:3.8,practicals:[{pos:[CHAIR.x+.06,1.65,CHAIR.z-.1],color:'#ffe2a0',intensity:1.0,distance:3.2}]},
              'day-interior-window':{toLight:[.4,.75,.55],center:[0,1,-.6],extent:3.8}},
    apply(o,t,preset,cam){const f=o.fluor??1;coat.visible=f>0.01;coat.material.opacity=.45*f;sparks.forEach((s,k)=>{s.visible=f>.5;s.rotation.z=t*2+k;s.scale.setScalar(.7+.3*Math.sin(t*6+k))});
      const d=o.drop||0;dropM.visible=d>0&&d<1;dropM.position.set(0,1.0-d*.62,0);
      const sp=o.sign;sign.visible=!!sp;if(sp){sign.position.set(...(sp.pos||[.2,1.05,0]));if(cam)sign.quaternion.copy(cam.quaternion)}}};
}
