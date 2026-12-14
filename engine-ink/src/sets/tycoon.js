// Set: Büro des Ölunternehmers (USA 1968), eigene Gestaltung, keine Marken. Warme Holzwände, großes Fenster mit Hügeln,
// Palmen und nickenden Ölpumpen, Schreibtisch mit Telefon und Globus, Bohrturm-Modell, Flipchart mit Preisrechnung,
// Zeitung "LONDON BRIDGE FOR SALE" auf dem Tisch.
// Zustände: price 0..4 (0 leer, 1 "$1,200,000", 2 "× 2", 3 "+ $1,000 × 60", 4 "= $2,460,000"), paper (bool Zeitung), check (bool Scheck auf dem Tisch)
import * as THREE from 'three';
import {box,cyl,sph,at,outline,paint,tex,rng,dabs,signTex,planeWith,glow,room,wallTex,planksTex,books,frame} from '../common.js';
export const RT={x0:-3.0,x1:3.0,z0:-2.4,z1:3.0,h:3.0};export const DESK2={x:-.3,z:-.9,y:.78};export const FLIP={x:1.7,z:-1.2};

function flipTex(stage){return tex(800,1000,(c,w,h)=>{c.fillStyle='#fbf8ef';c.fillRect(0,0,w,h);c.strokeStyle='#cfc8b8';c.lineWidth=3;for(let y=120;y<h;y+=80){c.beginPath();c.moveTo(40,y);c.lineTo(w-40,y);c.stroke()}
  c.textAlign='right';c.font='900 112px Poppins';const L=(t,y,col)=>{c.fillStyle=col;c.fillText(t,w-60,y)};
  if(stage>=1)L('$1,200,000',190,'#231a17');
  if(stage>=2){L('× 2',330,'#2f6fd8');c.fillStyle='#2f6fd8';c.fillRect(110,370,w-170,12)}
  if(stage>=2)L('$2,400,000',500,'#231a17');
  if(stage>=3){c.font='800 76px Poppins';L('+ $1,000 × 60',630,'#c9342b');c.font='600 46px Poppins';L('(his age at the opening)',700,'#c9342b')}
  if(stage>=4){c.fillStyle='#231a17';c.fillRect(110,750,w-170,12);c.font='900 118px Poppins';L('$2,460,000',890,'#1d8a5a');c.strokeStyle='#1d8a5a';c.lineWidth=10;c.strokeRect(90,790,w-140,140)}})}

export function buildTycoon(scene,origin){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(9800);const W=RT.x1-RT.x0,D=RT.z1-RT.z0;
  const wm={};const wallMat=k=>wm[k]||(wm[k]=new THREE.MeshStandardMaterial({map:wallTex(k==='B'||k==='F'?W+.3:D,RT.h,{B:981,L:982,R:983,F:984}[k],{top:'#e8d2a8',bottom:'#8a5a33',band:.9,bricks:false,pattern:'stripes',P:200}),roughness:.85}));
  const floorMat=new THREE.MeshStandardMaterial({map:tex(512,512,(c,w,h)=>{c.fillStyle='#2f6a6a';c.fillRect(0,0,w,h);dabs(c,0,0,w,h,'#2f6a6a',500,rng(985));c.strokeStyle='rgba(242,194,48,.35)';c.lineWidth=6;c.strokeRect(30,30,w-60,h-60)},{repeat:[2,2]}),roughness:.95});
  const ceilMat=new THREE.MeshStandardMaterial({map:planksTex(W,D,986,{base:'#f2e8d4',pw:.6}),roughness:.9});
  room(G,RT,{wallMat,floorMat,ceilMat,holes:{B:[{a0:-2.4,a1:.9,y0:.9,y1:2.6}]}});
  // Aussicht: Hügel, Palmen, Ölpumpen (animiert als eigene Ebenen-Objekte draußen)
  const outT=tex(1400,700,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h*.7);g.addColorStop(0,'#3f86e6');g.addColorStop(1,'#cfe6ff');c.fillStyle=g;c.fillRect(0,0,w,h);
    c.fillStyle='#c8a26e';c.beginPath();c.moveTo(0,h*.62);for(let x=0;x<=w;x+=40)c.lineTo(x,h*.55-Math.sin(x*.006)*60-Math.sin(x*.017)*20);c.lineTo(w,h);c.lineTo(0,h);c.fill();
    c.fillStyle='#b48a58';c.fillRect(0,h*.72,w,h*.28);c.fillStyle='rgba(255,255,255,.7)';for(let k=0;k<6;k++){c.beginPath();c.ellipse(100+k*240,80+k%2*50,90,24,0,0,7);c.fill()}});
  const out=new THREE.Mesh(new THREE.PlaneGeometry(14,7),new THREE.MeshBasicMaterial({map:outT}));out.position.set(-.8,1.6,RT.z0-6);out.userData.noAO=true;G.add(out);
  const PJ=[];for(let k=0;k<3;k++){const g=new THREE.Group();const dk=paint('#231a17',{seed:987});const red=paint('#c9342b',{seed:988});
    const a=box(.12,1.2,.12,dk,{bevel:.01});a.position.set(0,.6,0);a.rotation.z=.15;g.add(a);const b=a.clone();b.rotation.z=-.15;g.add(b);
    const beam=new THREE.Group();beam.position.y=1.2;g.add(beam);const bm=box(2.0,.16,.14,red,{bevel:.02});beam.add(bm);const head=box(.3,.5,.16,red,{bevel:.03});head.position.set(1.0,-.15,0);beam.add(head);
    const base=box(2.4,.12,.6,dk,{bevel:.01});base.position.y=.06;g.add(base);at(g,-3.2+k*2.2,-.2,RT.z0-3.5-k*.8);g.scale.setScalar(.8-k*.12);G.add(g);PJ.push(beam)}
  for(const [x,z,h] of [[-1.2,-4.2,3.2],[1.6,-5.2,3.8]]){const tr=cyl(.07,.1,h,paint('#8a6a4a',{seed:989}),8);tr.position.set(x,h/2-.3,z);G.add(tr);for(let k=0;k<7;k++){const lf=box(1.1,.04,.22,paint('#3d7a3d',{seed:990}),{bevel:.02});lf.position.set(x+Math.cos(k)*.5,h-.3,z+Math.sin(k)*.5);lf.rotation.set(0,-k,-.35);G.add(lf)}}
  const fr=paint('#4a3020',{seed:991});for(const y of [.9,2.6])G.add(at(box(3.3,.08,.12,fr,{bevel:.01}),-.75,y,RT.z0+.02));for(const x of [-2.4,-.75,.9])G.add(at(box(.08,1.7,.12,fr,{bevel:.01}),x,1.75,RT.z0+.02));
  // Schreibtisch, Telefon, Globus, Bohrturm-Modell, Zeitung, Scheck
  const dw=paint('#5a3622',{seed:992,rough:.45});const top=box(2.2,.08,1.0,dw,{bevel:.02});at(top,DESK2.x,DESK2.y,DESK2.z);G.add(outline(top,1.01,.9,{boil:false}));
  for(const s of [-1,1]){const p=box(.55,.76,.9,dw,{bevel:.03});at(p,DESK2.x+s*.78,.38,DESK2.z);G.add(p)}
  const ph=new THREE.Group();const phb=box(.26,.12,.22,paint('#231a17',{seed:993}),{bevel:.04});phb.position.y=.06;ph.add(phb);const hs=box(.3,.06,.07,paint('#231a17',{seed:993}),{bevel:.03});hs.position.set(0,.15,0);ph.add(hs);at(ph,DESK2.x+.75,DESK2.y+.04,DESK2.z-.15);G.add(ph);
  const globeT=tex(512,256,(c,w,h)=>{c.fillStyle='#6fbcc4';c.fillRect(0,0,w,h);c.fillStyle='#e0c890';const rr=rng(994);for(let k=0;k<14;k++){c.beginPath();c.ellipse(rr()*w,h*.2+rr()*h*.6,30+rr()*50,20+rr()*40,rr()*3,0,7);c.fill()}c.strokeStyle='rgba(35,26,23,.4)';c.lineWidth=2;for(let x=0;x<w;x+=64){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke()}});
  const globe=new THREE.Mesh(new THREE.SphereGeometry(.18,24,16),new THREE.MeshStandardMaterial({map:globeT,roughness:.5}));globe.position.set(DESK2.x-.8,DESK2.y+.3,DESK2.z-.2);G.add(globe);
  const gst=cyl(.02,.06,.12,paint('#e0b04a',{seed:995,metal:.5}),8);gst.position.set(DESK2.x-.8,DESK2.y+.08,DESK2.z-.2);G.add(gst);
  const der=new THREE.Group();const dm=paint('#8a96a2',{seed:996,metal:.4});for(const [x,z] of [[-.08,-.08],[.08,-.08],[.08,.08],[-.08,.08]]){const l=cyl(.008,.008,.62,dm,4);l.position.set(x*.6,.3,z*.6);l.rotation.set(z*1.2,0,-x*1.2);der.add(l)}
  for(let y=.1;y<.6;y+=.12){const rg=new THREE.Mesh(new THREE.TorusGeometry(.08-y*.09,.006,4,4),dm);rg.rotation.x=Math.PI/2;rg.rotation.z=Math.PI/4;rg.position.y=y;der.add(rg)}at(der,DESK2.x+.3,DESK2.y+.04,DESK2.z-.3);G.add(der);
  const newsT=tex(700,900,(c,w,h)=>{c.fillStyle='#f1ead8';c.fillRect(0,0,w,h);c.fillStyle='#231a17';c.font='900 64px Poppins';c.textAlign='center';c.fillText('THE DAILY WIRE',w/2,80);c.fillRect(30,100,w-60,8);
    c.font='900 92px Poppins';c.fillText('LONDON',w/2,230);c.fillText('BRIDGE',w/2,330);c.fillStyle='#c9342b';c.fillText('FOR SALE',w/2,440);c.fillStyle='#4a3a30';for(let i=0;i<9;i++)c.fillRect(40,500+i*40,w-80-((i*61)%140),10)});
  const paper=planeWith(newsT,.42,.54,{rough:.8});paper.rotation.set(-Math.PI/2,0,.25);paper.position.set(DESK2.x-.1,DESK2.y+.05,DESK2.z+.15);G.add(paper);
  const checkT=tex(900,380,(c,w,h)=>{c.fillStyle='#e6f2e0';c.fillRect(0,0,w,h);c.strokeStyle='#2f6a48';c.lineWidth=12;c.strokeRect(10,10,w-20,h-20);c.fillStyle='#231a17';c.font='700 40px Poppins';c.textAlign='left';
    c.fillText('PAY TO: THE CITY OF LONDON',40,90);c.font='900 96px Poppins';c.fillStyle='#1d5a3a';c.fillText('$2,460,000',40,210);c.fillStyle='#231a17';c.font='italic 600 46px Poppins';c.fillText('R. McCulloch',w-360,320);c.fillRect(w-380,330,340,4)});
  const check=planeWith(checkT,.5,.21,{rough:.7});check.rotation.set(-Math.PI/2,0,-.15);check.position.set(DESK2.x+.4,DESK2.y+.052,DESK2.z+.25);G.add(check);
  const chair=new THREE.Group();const cs=box(.6,.12,.55,paint('#7a2f2f',{seed:997}),{bevel:.05});cs.position.y=.5;chair.add(cs);const cb=box(.6,.9,.12,paint('#7a2f2f',{seed:997}),{bevel:.05});cb.position.set(0,1.0,-.25);chair.add(cb);at(chair,DESK2.x,0,DESK2.z-.85);G.add(chair);
  // Flipchart
  const FT=[0,1,2,3,4].map(flipTex);const fc=new THREE.Group();const lg=paint('#8a96a2',{seed:998,metal:.4});for(const [x,rz] of [[-.38,.06],[.38,-.06]]){const l=cyl(.02,.02,2.0,lg,6);l.position.set(x,1.0,0);l.rotation.z=rz;fc.add(l)}
  const bl=cyl(.02,.02,1.9,lg,6);bl.position.set(0,.95,-.3);bl.rotation.x=.18;fc.add(bl);const pad=planeWith(FT[0],.8,1.0,{rough:.8});pad.position.set(0,1.45,.03);fc.add(pad);const clip=box(.86,.06,.06,paint('#231a17',{seed:999}),{bevel:.01});clip.position.set(0,1.96,.03);fc.add(clip);
  at(fc,FLIP.x,0,FLIP.z,-.45);G.add(fc);
  // Regal, Bilder, Stehlampe
  const sh=box(1.3,2.0,.4,dw,{bevel:.03});at(sh,RT.x1-.25,1.0,.7,-Math.PI/2);G.add(sh);for(const y of [.5,1.0,1.5])books(G,RT.x1-.45,RT.x1-.08,y,.7,r,{depth:.3,cols:['#c9342b','#2f6fd8','#f2c230','#2f6a58','#ff8a3d']});
  frame(G,.8,.55,(c,w,h)=>{c.fillStyle='#ffcf7a';c.fillRect(0,0,w,h);c.fillStyle='#c9342b';c.beginPath();c.arc(w*.7,h*.35,h*.18,0,7);c.fill();c.fillStyle='#8a5a33';c.fillRect(0,h*.7,w,h*.3);c.fillStyle='#231a17';c.fillRect(w*.2,h*.3,8,h*.4);c.fillRect(w*.14,h*.3,w*.12,8)},{x:RT.x0+.04,y:1.9,z:.2,ry:Math.PI/2});
  const lamp=new THREE.Group();const lp=cyl(.02,.02,1.6,paint('#e0b04a',{seed:1000,metal:.5}),6);lp.position.y=.8;lamp.add(lp);const sd=new THREE.Mesh(new THREE.ConeGeometry(.22,.3,16,1,true),paint('#f4e6b8',{seed:1001}));sd.material.side=THREE.DoubleSide;sd.position.y=1.7;lamp.add(sd);
  const bb=sph(.05,glow('#ffe2a0',3));bb.userData.noAO=true;bb.position.y=1.62;lamp.add(bb);at(lamp,-2.4,0,.4);G.add(lamp);
  let lastP=-1;
  return {G,R:RT,origin,
    lighting:{'day-interior-window':{toLight:[.3,.55,-1],center:[0,1,-.6],extent:4.2,fillPos:[1.5,2.4,2.0]},'golden-hour':{toLight:[.3,.45,-1],center:[0,1,-.6],extent:4.2}},
    apply(o,t){const p=Math.round(o.price||0);if(p!==lastP){pad.material.map=FT[p];pad.material.needsUpdate=true;lastP=p}paper.visible=o.paper!==false;check.visible=!!o.check;
      PJ.forEach((b,i)=>b.rotation.z=Math.sin(t*2.2+i*1.7)*.28)}};
}
