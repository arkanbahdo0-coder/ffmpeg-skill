// Set: Abhörposten (enger Raum im Lieferwagen-Aufbau). Dominant: Blau/Stahl, Akzent: Grün (Schirm) + Rot (REC).
import * as THREE from 'three';
import {box,cyl,sph,at,outline,paint,tex,rng,dabs,signTex,planeWith,glow,room,wallTex,planksTex,noAO} from '../common.js';
export const R={x0:-1.7,x1:1.7,z0:-1.3,z1:1.9,h:2.4};
export function buildListen(scene,origin){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(8181);const W=R.x1-R.x0,D=R.z1-R.z0;
  const panelT=(w,h,seed)=>tex(Math.round(w*220),Math.round(h*220),(x,Wp,Hp)=>{x.fillStyle='#3c4a5e';x.fillRect(0,0,Wp,Hp);dabs(x,0,0,Wp,Hp,'#3c4a5e',Math.round(Wp*Hp/150),rng(seed));
    const pw=.6*220;x.strokeStyle='rgba(10,14,24,.6)';x.lineWidth=4;for(let xx=0;xx<Wp;xx+=pw){x.beginPath();x.moveTo(xx,0);x.lineTo(xx,Hp);x.stroke();for(let yy=20;yy<Hp;yy+=60){x.fillStyle='rgba(200,210,230,.35)';x.beginPath();x.arc(xx+12,yy,4,0,7);x.fill()}}
    x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,Hp-.3*220,Wp,.3*220)});
  room(G,R,{wallMat:k=>new THREE.MeshStandardMaterial({map:panelT(k==='B'||k==='F'?W+.3:D,R.h,{B:171,L:172,R:173,F:174}[k]),roughness:.55,metalness:.3}),
    floorMat:new THREE.MeshStandardMaterial({map:planksTex(W,D,175,{base:'#5a4a3c',pw:.12}),roughness:.6}),ceilMat:paint('#2a3242',{seed:176,metal:.3})});
  // Geräte-Rack an der Rückwand
  const rackM=paint('#2b3340',{seed:177,metal:.5,rough:.4});const rack=box(3.1,1.5,.45,rackM,{bevel:.02});at(rack,0,1.45,R.z0+.23);G.add(rack);
  // Oszilloskop (animierter Schirm)
  const scC=document.createElement('canvas');scC.width=512;scC.height=384;const scX=scC.getContext('2d');const scT=new THREE.CanvasTexture(scC);scT.colorSpace=THREE.SRGBColorSpace;
  const scr=new THREE.Mesh(new THREE.PlaneGeometry(.62,.46),new THREE.MeshStandardMaterial({map:scT,emissive:0xffffff,emissiveMap:scT,emissiveIntensity:1.6,roughness:.2}));at(scr,-.75,1.6,R.z0+.465);scr.userData.noAO=true;G.add(scr);
  const bez=box(.72,.56,.06,paint('#1a1e26',{seed:178,metal:.4}),{bevel:.03});at(bez,-.75,1.6,R.z0+.44);G.add(bez);
  // Empfänger mit Röhren + Skala
  const dialT=signTex([['88  ·  110  ·  135  ·  160',54,.45,700,'#231a17'],['CH 3',64,.82,800,'#c9342b']],{bg:'#f0e2b8',fg:'#231a17',w:800,h:220,accent:null,seed:179});
  const dial=planeWith(dialT,.7,.19,{emissive:.9});at(dial,.35,1.82,R.z0+.465);G.add(dial);
  for(let i=0;i<5;i++){const kn=cyl(.05,.05,.04,paint('#d8c49a',{seed:180,metal:.3}),16);kn.rotation.x=Math.PI/2;at(kn,.08+i*.14,1.55,R.z0+.47);G.add(outline(kn,1.08,.8,{boil:false}))}
  const tubes=[];for(let i=0;i<4;i++){const tb=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.16,12),new THREE.MeshStandardMaterial({color:0xffb060,emissive:0xff7a20,emissiveIntensity:3,transparent:true,opacity:.85}));at(tb,.92+i*.1,2.3,R.z0+.3);tb.userData.noAO=true;G.add(tb);tubes.push(tb)}
  // Tonbandgerät mit Spulen (drehen sich)
  const tape=new THREE.Group();const tb2=box(.7,.14,.5,paint('#5a5f6a',{seed:181,metal:.4}),{bevel:.03});tb2.position.y=.07;tape.add(tb2);
  const reels=[];for(const sx of [-.17,.17]){const rl=new THREE.Group();const d=cyl(.13,.13,.02,paint('#c9ccd3',{seed:182,metal:.7,rough:.3}),28);rl.add(outline(d,1.05,.9));
    for(let k=0;k<3;k++){const h=box(.06,.025,.03,paint('#231a17',{seed:183}),{bevel:.005});h.position.set(Math.cos(k*2.09)*.07,.005,Math.sin(k*2.09)*.07);h.rotation.y=-k*2.09;rl.add(h)}
    const hub=cyl(.035,.035,.03,paint('#3a2a22',{seed:184}),12);rl.add(hub);rl.position.set(sx,.16,0);tape.add(rl);reels.push(rl)}
  const recL=sph(.025,glow('#ff2a2a',6));recL.position.set(.28,.15,.23);recL.userData.noAO=true;tape.add(recL);
  const recT=planeWith(signTex([['REC',120,.5]],{bg:'#1a1e26',fg:'#ff4a4a',w:300,h:160,accent:null,seed:185}),.1,.05,{emissive:1});recT.rotation.x=-Math.PI/2;recT.position.set(.18,.145,.2);tape.add(recT);
  // Tisch, Notizblock, Teeglas, Lampe, Lautsprecher, Kabel
  const desk=box(2.6,.06,.85,paint('#6b4a2e',{seed:186}),{bevel:.015});at(desk,0,.76,R.z0+.85);G.add(desk);
  for(const [lx,lz] of [[-1.2,.5],[1.2,.5],[-1.2,1.2],[1.2,1.2]]){const l=box(.05,.74,.05,paint('#3b3f47',{seed:187}),{bevel:.01});at(l,lx,.37,R.z0+lz);G.add(l)}
  at(tape,.55,.79,R.z0+.75);G.add(tape);
  const pad=box(.25,.01,.32,paint('#fbf8ef',{seed:188,grm:.1}),{bevel:.002});at(pad,-.55,.8,R.z0+.95,.15);G.add(pad);
  const padT=planeWith(tex(256,320,(x,w,h)=>{x.fillStyle='#fbf8ef';x.fillRect(0,0,w,h);x.fillStyle='#231a17';x.font='700 26px Poppins';x.fillText('00:47 ...',16,40);for(let i=0;i<8;i++)x.fillRect(16,64+i*30,100+(i*61%110),5)}),.24,.3);padT.rotation.x=-Math.PI/2;padT.rotation.z=-.15;at(padT,-.55,.807,R.z0+.95);G.add(padT);
  const glass=cyl(.04,.035,.1,new THREE.MeshStandardMaterial({color:0xc96a2a,roughness:.05,transparent:true,opacity:.7}),14);at(glass,-.15,.84,R.z0+1.05);G.add(glass);
  const spk=box(.36,.36,.2,paint('#6b4a2e',{seed:189}),{bevel:.03});at(spk,-1.15,.97,R.z0+.75);G.add(spk);const cone=cyl(.12,.12,.01,paint('#2a2018',{seed:190}),20);cone.rotation.x=Math.PI/2;at(cone,-1.15,.97,R.z0+.86);G.add(cone);
  const lampM=paint('#c9342b',{seed:191,metal:.3,rough:.4});const lamp=new THREE.Group();const lb=cyl(.06,.07,.03,lampM,16);lamp.add(lb);const la=cyl(.01,.01,.35,paint('#3b3f47',{seed:192}),6);la.position.y=.17;la.rotation.z=-.3;lamp.add(la);
  const ls=new THREE.Mesh(new THREE.ConeGeometry(.09,.12,20,1,true),new THREE.MeshStandardMaterial({color:0xc9342b,side:THREE.DoubleSide,roughness:.4}));ls.position.set(.08,.35,0);ls.rotation.z=.7;lamp.add(ls);
  const lbulb=sph(.03,glow('#ffe2a8',8));lbulb.position.set(.1,.3,0);lbulb.userData.noAO=true;lamp.add(lbulb);at(lamp,1.0,.79,R.z0+.95);G.add(lamp);
  for(let i=0;i<5;i++){const c=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-1+i*.45,1.0,R.z0+.45),new THREE.Vector3(-.9+i*.45,.5,R.z0+.6),new THREE.Vector3(-1.1+i*.5,.05,R.z0+.9)]),20,.012,6),paint('#1a1a1a',{seed:193}));c.castShadow=true;G.add(c)}
  // Wand links: Stadtplan (erfunden), Uhr; rechts: Fotos, Kalender
  const map=planeWith(tex(700,520,(x,w,h)=>{x.fillStyle='#efe4cf';x.fillRect(0,0,w,h);const rr=rng(194);x.strokeStyle='#8a8f99';x.lineWidth=10;for(let i=0;i<9;i++){x.beginPath();x.moveTo(rr()*w,0);x.lineTo(rr()*w,h);x.stroke();x.beginPath();x.moveTo(0,rr()*h);x.lineTo(w,rr()*h);x.stroke()}
    x.fillStyle='#6fa0c8';x.beginPath();x.moveTo(0,h*.7);x.bezierCurveTo(w*.3,h*.6,w*.5,h*.9,w,h*.75);x.lineTo(w,h);x.lineTo(0,h);x.fill();x.strokeStyle='#c9342b';x.lineWidth=8;x.beginPath();x.arc(w*.58,h*.38,26,0,7);x.stroke();
    x.fillStyle='#231a17';x.font='800 40px Poppins';x.fillText('SECTOR 7',24,52)}),.8,.6);at(map,R.x0+.02,1.55,.1,Math.PI/2);G.add(map);
  const clk=cyl(.14,.14,.04,new THREE.MeshStandardMaterial({map:tex(256,256,(x)=>{x.fillStyle='#fbf6ea';x.fillRect(0,0,256,256);x.strokeStyle='#231a17';x.lineWidth=8;x.beginPath();x.arc(128,128,110,0,7);x.stroke();x.lineWidth=9;x.beginPath();x.moveTo(128,128);x.lineTo(140,50);x.stroke();x.beginPath();x.moveTo(128,128);x.lineTo(70,150);x.stroke()})}),24);clk.rotation.z=Math.PI/2;at(clk,R.x0+.03,2.0,1.0);G.add(clk);
  for(let i=0;i<3;i++){const ph=planeWith(tex(200,260,(x,w,h)=>{x.fillStyle='#d8d0c0';x.fillRect(0,0,w,h);x.fillStyle='#4a4440';x.fillRect(20,20,w-40,h-60);x.fillStyle='#d8d0c0';x.beginPath();x.arc(w/2,h*.4,40,0,7);x.fill()}),.2,.26);at(ph,R.x1-.02,1.5+(i%2)*.3,-.4+i*.35,-Math.PI/2,0,(i-1)*.08);G.add(ph)}
  const sign=planeWith(signTex([['CHANNEL 3',110,.38],['● LIVE',90,.75,800,'#ff4a4a']],{bg:'#1a1e26',fg:'#9fe8ff',w:700,h:320,accent:'#ff4a4a',seed:195}),.6,.27,{emissive:.8});at(sign,.9,2.25,R.z0+.03);G.add(sign);
  // Stuhl für den Lauscher
  const chair=new THREE.Group();const cs=box(.45,.06,.42,paint('#3b3f47',{seed:196}),{bevel:.015});cs.position.y=.47;chair.add(cs);const cb=box(.45,.5,.05,paint('#3b3f47',{seed:196}),{bevel:.015});cb.position.set(0,.75,.2);chair.add(cb);at(chair,0,0,R.z0+1.5);G.add(chair);
  return {G,R,origin,
    lighting:{'control-room-blue':{toLight:[.3,.9,.6],center:[0,1,0],extent:2.6,practicals:[{pos:[-.75,1.6,R.z0+.8],color:'#5dff9a',intensity:2.2,distance:3},{pos:[1.0,1.25,R.z0+1.0],color:'#ffd59a',intensity:3.5,distance:3.2},{pos:[1.1,2.2,R.z0+.6],color:'#ff8a3a',intensity:1.5,distance:2.5},{pos:[0,2.1,1.2],color:'#6a8cff',intensity:1.6,distance:4}]}},
    apply(o,t){const sig=o.sig??1;scX.fillStyle='#04160c';scX.fillRect(0,0,512,384);scX.strokeStyle='rgba(93,255,154,.25)';scX.lineWidth=2;for(let i=1;i<8;i++){scX.beginPath();scX.moveTo(i*64,0);scX.lineTo(i*64,384);scX.stroke()}for(let i=1;i<6;i++){scX.beginPath();scX.moveTo(0,i*64);scX.lineTo(512,i*64);scX.stroke()}
      scX.strokeStyle='#5dff9a';scX.lineWidth=5;scX.shadowColor='#5dff9a';scX.shadowBlur=12;scX.beginPath();for(let i=0;i<=128;i++){const xx=i*4;const yy=192+Math.sin(i*.35+t*20)*sig*70*Math.sin(i*.07+t*3)+Math.sin(i*1.3+t*31)*sig*18;i?scX.lineTo(xx,yy):scX.moveTo(xx,yy)}scX.stroke();scX.shadowBlur=0;scT.needsUpdate=true;
      reels.forEach((rl,k)=>rl.rotation.y=-t*(k?3.2:2.4));recL.material.emissiveIntensity=(Math.floor(t*2)%2)?7:1.5;tubes.forEach((tb,k)=>tb.material.emissiveIntensity=2.6+Math.sin(t*7+k)*.4)}};
}
