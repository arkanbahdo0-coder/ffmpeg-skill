// Set: Lake Havasu, Arizona (1968–71), eigene Gestaltung. London Bridge steht auf trockenem Sand; darunter wird später ein Kanal
// gegraben und geflutet. Wüste mit Bergen, Saguaros, Kreosotbüschen; Baustelle mit Turmkran (Gitter), Gerüst, Paletten mit
// nummerierten Steinen, Baucontainer, zwei Baggern; Eröffnung mit Wimpeln, Podium und Feuerwerk.
// Zustände: build 0..1, skin 0..1, numbers, dig 0..1 (Kanal ausheben, von vorn nach hinten), water 0..1 (Wasser läuft von hinten ein),
//   site (Baustelle sichtbar, Standard true), crane 0..1 (Last am Kranhaken: Höhe), arm (Baggerarm 0..1), ceremony, fireworks 0..1 (Zeit),
//   lampsOn, pallets (Standard true)
import * as THREE from 'three';
import {box,cyl,sph,at,outline,paint,tex,rng,dabs,jit,noAO,signTex,planeWith,glow} from '../common.js';
import {sky,rock,bush} from './karoo.js';
import {makeBridge,LB,ARCH,PIERS,stoneTex} from './lbridge.js';
export const HV={chX0:ARCH[0].a1+.25,chX1:ARCH[4].a0-.25,chD:-1.6,waterY:-.55,zFront:40,zBack:-40};

function sandTex(w,d,seed,P=10,base='#e6c08c'){const r=rng(seed);const TS=8,PP=96;const t=tex(TS*PP,TS*PP,(x,W,H)=>{x.fillStyle=base;x.fillRect(0,0,W,H);
  dabs(x,0,0,W,H,base,900,r,[.06,.14],[.01,.05]);
  for(let i=0;i<W*H/60;i++){x.fillStyle=jit(r()<.5?'#a8784a':'#fff2d8',r,.2);x.globalAlpha=.35+r()*.3;x.beginPath();x.ellipse(r()*W,r()*H,1+r()*2.4,1+r()*1.6,r()*3,0,7);x.fill()}x.globalAlpha=1;
  // Kiesel mit Tusche-Rand
  for(let i=0;i<70;i++){const px=r()*W,py=r()*H,rr=3+r()*7;x.fillStyle=jit('#b89068',r,.2);x.beginPath();x.ellipse(px,py,rr,rr*.7,r()*3,0,7);x.fill();x.strokeStyle='rgba(35,26,23,.55)';x.lineWidth=2;x.stroke()}
  // kleine Windrippel
  x.strokeStyle='rgba(140,100,60,.22)';x.lineWidth=2;for(let i=0;i<50;i++){const px=r()*W,py=r()*H,l=20+r()*40;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+l/2,py-5,px+l,py);x.stroke()}});
  t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(w/TS,d/TS);return t}
export function saguaro(G,x,z,h,seed){const r=rng(seed);const m=paint('#5f8a46',{seed:seed,rough:.7});const g=new THREE.Group();
  const tr=cyl(.16*h/3,.2*h/3,h,m,12);tr.position.y=h/2;g.add(outline(tr,1.06,.9,{boil:false}));const top=sph(.16*h/3,m);top.position.y=h;g.add(top);
  for(const sd of [-1,1])if(r()<.85){const y0=h*(.35+r()*.25),len=h*(.25+r()*.2);const a=cyl(.11*h/3,.12*h/3,.5,m,10);a.rotation.z=Math.PI/2;a.position.set(sd*.3*h/3,y0,0);g.add(a);
    const up=cyl(.11*h/3,.12*h/3,len,m,10);up.position.set(sd*.55*h/3,y0+len/2,0);g.add(outline(up,1.07,.9,{boil:false}));const t=sph(.11*h/3,m);t.position.set(sd*.55*h/3,y0+len,0);g.add(t)}
  // Rippen als dunkle Linien
  g.traverse(c=>{if(c.isMesh)c.castShadow=true});at(g,x,0,z,r()*6);G.add(g);return g}
function lattice(G,len,w,mat,{axis='y',seed=1}={}){const g=new THREE.Group();const N=Math.round(len/w);const ch=new THREE.CylinderGeometry(.035,.035,1,6);
  const im=new THREE.InstancedMesh(ch,mat,4+N*8);let i=0;const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),s=new THREE.Vector3(),p=new THREE.Vector3(),Y=new THREE.Vector3(0,1,0);
  const seg=(a,b)=>{const d=new THREE.Vector3().subVectors(b,a);s.set(1,d.length(),1);q.setFromUnitVectors(Y,d.clone().normalize());p.addVectors(a,b).multiplyScalar(.5);m4.compose(p,q,s);im.setMatrixAt(i++,m4)};
  const C=[[-1,-1],[1,-1],[1,1],[-1,1]].map(c=>[c[0]*w/2,c[1]*w/2]);const V=(t,c)=>axis==='y'?new THREE.Vector3(c[0],t,c[1]):new THREE.Vector3(t,c[0],c[1]);
  for(const c of C)seg(V(0,c),V(len,c));
  for(let k=0;k<N;k++){const t0=k*w,t1=(k+1)*w;for(let j=0;j<4;j++){const a=C[j],b=C[(j+1)%4];seg(V(t1,a),V(t1,b));seg(k%2?V(t0,a):V(t0,b),k%2?V(t1,b):V(t1,a))}}
  im.count=i;im.castShadow=true;g.add(im);G.add(g);return g}
function excavator(seed){const g=new THREE.Group();const y=paint('#f2b822',{seed,rough:.5}),dk=paint('#2b2826',{seed:seed+1}),gl=paint('#9fd0ff',{seed:seed+2,rough:.2});
  for(const sd of [-1,1]){const t=box(1.9,.42,.42,dk,{bevel:.12});t.position.set(0,.21,sd*.55);g.add(outline(t,1.03,.9,{boil:false}))}
  const up=new THREE.Group();up.position.y=.42;g.add(up);const body=box(1.5,.7,1.2,y,{bevel:.08});body.position.set(-.2,.4,0);up.add(outline(body,1.03,.9,{boil:false}));
  const cab=box(.6,.75,.6,y,{bevel:.06});cab.position.set(.3,1.1,.28);up.add(outline(cab,1.04,.9,{boil:false}));const w=box(.05,.45,.5,gl,{bevel:.02});w.position.set(.61,1.18,.28);up.add(w);
  const stripe=box(1.52,.08,1.22,dk,{bevel:.01});stripe.position.set(-.2,.25,0);up.add(stripe);
  const b1=new THREE.Group();b1.position.set(.45,.75,-.25);up.add(b1);const bm=box(1.7,.22,.2,y,{bevel:.05});bm.position.x=.85;b1.add(outline(bm,1.04,.9,{boil:false}));
  const b2=new THREE.Group();b2.position.x=1.7;b1.add(b2);const st=box(1.2,.18,.16,y,{bevel:.05});st.position.x=.6;b2.add(outline(st,1.05,.9,{boil:false}));
  const bk=new THREE.Group();bk.position.x=1.2;b2.add(bk);const bu=box(.45,.4,.5,dk,{bevel:.04});bu.position.set(.1,-.2,0);bk.add(bu);
  for(let k=0;k<4;k++){const tooth=box(.06,.12,.06,paint('#c9ccd6',{seed:seed+3,metal:.4}),{bevel:.01});tooth.position.set(.3,-.42,-.18+k*.12);bk.add(tooth)}
  g.traverse(c=>{if(c.isMesh)c.castShadow=true});return {g,up,b1,b2,bk,pose(k){b1.rotation.z=.55-.75*k;b2.rotation.z=-1.2+.3*k;bk.rotation.z=-.9+1.1*k}}}

export function buildHavasu(scene,origin){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(9100);
  const SK=sky(G,{seed:9101,R:95});
  // Boden in drei Teilen: links und rechts vom Kanal, Kanalbett tiefer; darin Sandfüllung, die beim Graben absinkt
  const gm=(w,d,s)=>new THREE.MeshStandardMaterial({map:sandTex(w,d,s),roughness:.95});
  const side=(x0,x1)=>{const w=x1-x0,d=180;const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),gm(w,d,9102+Math.round(x0)));
    m.rotation.x=-Math.PI/2;m.position.set((x0+x1)/2,0,0);m.receiveShadow=true;G.add(m)};
  side(-90,HV.chX0);side(HV.chX1,90);
  const cw=HV.chX1-HV.chX0,cx=(HV.chX0+HV.chX1)/2;
  const bed=new THREE.Mesh(new THREE.PlaneGeometry(cw,180),new THREE.MeshStandardMaterial({map:sandTex(cw,180,9104,10,'#b98656'),roughness:.95}));
  bed.rotation.x=-Math.PI/2;bed.position.set(cx,HV.chD,0);bed.receiveShadow=true;G.add(bed);
  for(const [x,sd] of [[HV.chX0,1],[HV.chX1,-1]]){const wall=new THREE.Mesh(new THREE.PlaneGeometry(180,-HV.chD),new THREE.MeshStandardMaterial({map:sandTex(180,1.6,9105,20,'#a87648'),roughness:.95}));
    wall.rotation.y=sd*Math.PI/2;wall.position.set(x,HV.chD/2,0);wall.receiveShadow=true;G.add(wall)}
  // Sandfüllung in Segmenten entlang z (vorn zuerst ausgehoben)
  const SEG=[];const fillMat=new THREE.MeshStandardMaterial({map:sandTex(cw,6,9106,10,'#d8ac78'),roughness:.95});
  for(let z=-90;z<90;z+=6){const f=new THREE.Mesh(new THREE.BoxGeometry(cw,1,6),fillMat);f.receiveShadow=true;f.castShadow=true;G.add(f);SEG.push({m:f,z:z+3})}
  // Wasser im Kanal, läuft von hinten (−z) nach vorn
  const wT=tex(512,512,(x,w,h)=>{x.fillStyle='#3f93a3';x.fillRect(0,0,w,h);const rr=rng(9107);for(let i=0;i<260;i++){x.strokeStyle=`rgba(255,255,255,${.15+rr()*.3})`;x.lineWidth=2+rr()*3;const y=rr()*h,x0=rr()*w;x.beginPath();x.moveTo(x0,y);x.quadraticCurveTo(x0+20,y-6,x0+44,y);x.stroke()}},{repeat:[cw/6,30]});
  const water=new THREE.Mesh(new THREE.PlaneGeometry(cw,1),new THREE.MeshStandardMaterial({map:wT,roughness:.3,metalness:.0,color:'#e8f4f4',transparent:true,opacity:.95}));water.rotation.x=-Math.PI/2;water.receiveShadow=true;G.add(water);
  const ghost=new THREE.Mesh(new THREE.PlaneGeometry(cw+6,70),new THREE.MeshStandardMaterial({map:wT,roughness:.2,color:'#cfeff4',transparent:true,opacity:0,depthWrite:false}));ghost.rotation.x=-Math.PI/2;ghost.position.set(cx,.05,0);ghost.userData.noAO=true;G.add(ghost);
  const foam=new THREE.Mesh(new THREE.BoxGeometry(cw,.18,.9),new THREE.MeshStandardMaterial({color:'#f4fbff',roughness:.6}));G.add(foam);
  // See im Hintergrund (hinter dem Damm, immer da) und Damm, der beim Fluten verschwindet
  const lake=new THREE.Mesh(new THREE.PlaneGeometry(300,120),new THREE.MeshStandardMaterial({map:tex(512,256,(x,w,h)=>{x.fillStyle='#3aa7c0';x.fillRect(0,0,w,h);dabs(x,0,0,w,h,'#3aa7c0',300,rng(9108))}),roughness:.2}));
  lake.rotation.x=-Math.PI/2;lake.position.set(0,-.4,-130);G.add(lake);
  // Berge (Mohave-Ketten) und Tafelfelsen
  rock(G,-60,-120,{w:40,h:14,d:16,seed:9110,kind:'mesa'});rock(G,10,-140,{w:50,h:20,d:18,seed:9111,kind:'mesa'});rock(G,70,-115,{w:30,h:12,d:14,seed:9112,kind:'mesa'});
  rock(G,-80,70,{w:30,h:10,d:12,seed:9113,kind:'mesa'});rock(G,75,80,{w:26,h:9,d:12,seed:9114,kind:'mesa'});
  // Brücke
  const BR=makeBridge(G,{core:'#a3a29c',seed:9120});
  // Kakteen und Büsche
  const cacti=[];for(let i=0;i<46;i++){let x=(r()-.5)*120,z=(r()-.5)*120;if(x>HV.chX0-3&&x<HV.chX1+3&&Math.abs(z)<60)x+=x>0?16:-16;if(Math.abs(z)<4&&Math.abs(x)<30)z+=z>0?8:-8;
    if(r()<.4)cacti.push(saguaro(G,x,z,2.2+r()*2.4,9130+i));else bush(G,x,z,.5+r()*.6,9180+i)}
  // Baustelle (Gruppe, abschaltbar)
  const S=new THREE.Group();G.add(S);
  const crM=paint('#e8b21e',{seed:9201,rough:.5});const mast=lattice(S,15,.8,crM,{seed:9202});const MX=-16;mast.position.set(MX,0,-6.5);
  const jib=lattice(S,16,.6,crM,{axis:'x',seed:9203});jib.position.set(MX-4,15.3,-6.5);const cabC=box(1,1,1,paint('#d6322b',{seed:9204}),{bevel:.06});cabC.position.set(MX,14.6,-6.5);S.add(outline(cabC,1.04,.9,{boil:false}));
  const cw2=box(2.2,1.2,1.0,paint('#8d877c',{seed:9205}),{bevel:.04});cw2.position.set(MX-3.2,15.3,-6.5);S.add(cw2);
  const cable=cyl(.02,.02,1,paint('#231a17',{seed:9206}),5);S.add(cable);const load=new THREE.Group();S.add(load);
  const slab=box(1.0,.5,.6,new THREE.MeshStandardMaterial({map:stoneTex('3·12·07',9207),roughness:.85}),{bevel:.02});load.add(outline(slab,1.03,.9));
  const hook=box(.14,.3,.14,paint('#231a17',{seed:9208}),{bevel:.02});hook.position.y=.45;load.add(hook);
  // Gerüst am mittleren Bogen (Rohre + Bretter)
  const scM=paint('#8a96a2',{seed:9210,metal:.4,rough:.4});const plM=paint('#b98552',{seed:9211});const scaf=new THREE.Group();S.add(scaf);
  const sx0=ARCH[1].a1-.2,sx1=ARCH[3].a0+.2;for(let x=sx0;x<=sx1+.01;x+=1.5)for(const z of [LB.W/2+.7,LB.W/2+1.6]){const p=cyl(.03,.03,LB.D+.6,scM,6);p.position.set(x,(LB.D+.6)/2,z);scaf.add(p)}
  for(let y=1;y<LB.D+.6;y+=1.2){for(const z of [LB.W/2+.7,LB.W/2+1.6]){const h=cyl(.03,.03,sx1-sx0,scM,6);h.rotation.z=Math.PI/2;h.position.set((sx0+sx1)/2,y,z);scaf.add(h)}
    const pl=box(sx1-sx0,.05,.9,plM,{bevel:.01});pl.position.set((sx0+sx1)/2,y+.03,LB.W/2+1.15);scaf.add(pl)}
  for(let x=sx0;x<sx1;x+=1.5){const d=cyl(.025,.025,Math.hypot(1.5,1.2),scM,5);d.rotation.z=Math.atan2(1.2,1.5)-Math.PI/2;d.position.set(x+.75,1.6,LB.W/2+1.6);scaf.add(d)}
  scaf.traverse(c=>{if(c.isMesh)c.castShadow=true});
  // Paletten mit nummerierten Steinen
  const PAL=[];const codes=['1·04·11','1·05·02','2·07·19','2·08·03','3·12·07','3·12·08','3·13·01','4·06·22','4·09·14','5·02·05','5·03·17','2·11·09'];
  const palWood=paint('#a8783e',{seed:9220});const pals=new THREE.Group();S.add(pals);
  [[14.2,4.2],[15.6,4.6],[17.0,4.1],[14.8,6.0],[16.4,6.2],[-16,5.0],[-14.6,5.4]].forEach(([x,z],k)=>{const p=new THREE.Group();const base=box(1.2,.14,1.0,palWood,{bevel:.01});base.position.y=.07;p.add(base);
    for(let j=0;j<4;j++){const c=codes[(k*4+j)%codes.length];const sm=new THREE.MeshStandardMaterial({map:stoneTex(c,9230+k*4+j),roughness:.85});const s=box(.56,.28,.46,sm,{bevel:.02});
      s.position.set(j%2?.29:-.29,.14+.14+Math.floor(j/2)*.3,0);p.add(outline(s,1.03,.9,{boil:false}))}
    at(p,x,0,z,(r()-.5)*.4);p.traverse(c=>{if(c.isMesh)c.castShadow=true});pals.add(p);PAL.push(p)});
  // Baucontainer mit Schild
  const tr=box(4,2.2,2,paint('#f4efe6',{seed:9240}),{bevel:.05});tr.position.set(-15,1.25,9);S.add(outline(tr,1.02,.9,{boil:false}));
  const sg=planeWith(signTex([['LONDON BRIDGE',92,.36,900,'#231a17'],['REBUILDING SITE · 1968',54,.72,700,'#c9342b']],{bg:'#f2c230',fg:'#231a17',w:1024,h:300,accent:'#231a17',seed:9241}),3.4,1.0,{emissive:.25});sg.position.set(-15,1.6,10.02);S.add(noAO(sg));
  for(const dx of [-1.4,1.4]){const wn=box(.8,.6,.04,paint('#9fd0ff',{seed:9242,rough:.2}),{bevel:.01});wn.position.set(-15+dx,1.55,10.0);S.add(wn)}
  // Zementmischer-Trommel und Sandhaufen
  for(const [x,z,s] of [[18,-6,2.2],[20,-3,1.4],[-22,-4,1.8]]){const h=new THREE.Mesh(new THREE.ConeGeometry(s,s*.7,14),new THREE.MeshStandardMaterial({map:sandTex(4,4,9250+x,24,'#dcae78'),roughness:.95}));h.position.set(x,s*.35,z);h.castShadow=h.receiveShadow=true;S.add(h)}
  const drum=cyl(.6,.9,1.6,paint('#ff8a3d',{seed:9252}),14);drum.rotation.z=1.2;drum.position.set(17,1.2,1.5);S.add(outline(drum,1.04,.9,{boil:false}));
  // Bagger am Kanalufer
  const EX=[excavator(9260),excavator(9270)];EX[0].g.position.set(HV.chX0-1.6,0,8);EX[0].g.rotation.y=0;EX[1].g.position.set(HV.chX1+1.6,0,-6);EX[1].g.rotation.y=Math.PI;EX.forEach(e=>G.add(e.g));
  // Feier: Wimpelketten auf der Brüstung, Fahnenmasten, Podium
  const C=new THREE.Group();G.add(C);const flagCols=['#c9342b','#f4efe6','#2f4f9a','#f2c230'];
  const tri=new THREE.BufferGeometry();tri.setAttribute('position',new THREE.Float32BufferAttribute([-.14,0,0,.14,0,0,0,-.3,0],3));tri.computeVertexNormals();
  const NB=Math.floor(LB.L/.36);const bun=new THREE.InstancedMesh(tri,new THREE.MeshStandardMaterial({color:'#ffffff',side:THREE.DoubleSide,roughness:.7}),NB*2);let bi=0;const m4=new THREE.Matrix4();
  for(let k=0;k<NB;k++)for(const sd of [1,-1]){const x=-LB.L/2+.2+k*.36;const sag=-.35*Math.pow(Math.sin(((x+LB.L/2)%3.2)/3.2*Math.PI),1);m4.makeTranslation(x,LB.D+2.45+sag,sd*(LB.W/2-.02));bun.setMatrixAt(bi,m4);bun.setColorAt(bi,new THREE.Color(flagCols[k%4]));bi++}
  C.add(noAO(bun));
  const pod=box(1.4,.5,1.0,paint('#8b2d24',{seed:9280}),{bevel:.04});pod.position.set(2.0,LB.D+.31,0);C.add(outline(pod,1.03,.9,{boil:false}));
  const lect=box(.5,1.0,.4,paint('#6b4a2e',{seed:9281}),{bevel:.03});lect.position.set(2.4,LB.D+1.05,0);C.add(lect);
  for(const x of [-12,-6,6,12]){const pole=cyl(.04,.04,3,paint('#e8e2d4',{seed:9282}),6);pole.position.set(x,LB.D+1.6,LB.W/2+.25);C.add(pole);
    const fl=box(1.0,.6,.02,paint(flagCols[Math.abs(x)%4===0?0:2],{seed:9283+x}),{bevel:.005});fl.position.set(x+.52,LB.D+2.8,LB.W/2+.25);C.add(fl)}
  // Feuerwerk: Funken-Sterne
  const FW=[];const fwG=new THREE.SphereGeometry(.12,6,4);const fwCols=['#ffd24d','#ff6a8a','#7fe0ff','#b8ff7a'];
  for(let b=0;b<5;b++){const col=fwCols[b%4];const im=new THREE.InstancedMesh(fwG,new THREE.MeshBasicMaterial({color:col,transparent:true,fog:false}),48);im.userData.noAO=true;im.frustumCulled=false;C.add(im);
    const c=[-12+b*6+(r()-.5)*3,14+r()*5,-18-r()*10];const dirs=[];for(let k=0;k<48;k++){const u=r()*2-1,a=r()*6.283;dirs.push([Math.sqrt(1-u*u)*Math.cos(a),u,Math.sqrt(1-u*u)*Math.sin(a)])}FW.push({im,c,dirs,t0:b*.55})}
  const lights={'exterior-sunny':{toLight:[.5,.82,.55],center:[0,2,0],extent:24},'golden-hour':{toLight:[.62,.4,.68],center:[0,2,0],extent:24},'blue-hour':{toLight:[-.5,.6,.6],center:[0,2,0],extent:24}};
  const v=new THREE.Vector3();
  return {G,origin,outdoor:true,bridge:BR,
    fog:{'exterior-sunny':[0xf0d8b8,70,220],'golden-hour':[0xf0a878,60,200],'blue-hour':[0x3a3a78,50,170],day:[0xf0d8b8,70,220],gold:[0xf0a878,60,200]},
    lighting:lights,
    apply(o,t,preset,cam,lt){SK.set(preset==='golden-hour'||preset==='blue-hour');if(preset==='blue-hour')SK.mesh.material.color.setRGB(.22,.26,.62);else if(preset==='exterior-sunny')SK.mesh.material.color.setRGB(.72,.84,1.0);
      BR.set(o,origin.y);const dig=o.dig??0,wat=o.water??0;
      // Ausheben: Segmente von vorn (+z) nach hinten, jedes Segment senkt sich über ein Stück der Zeit
      for(const s of SEG){const k=Math.min(1,Math.max(0,dig*1.6-(1-(s.z+90)/180)*.6));const top=0-k*(-HV.chD)+(k>=1?-.01:0);const h=Math.max(.01,top-HV.chD);s.m.scale.y=h;s.m.position.set(cx,HV.chD+h/2-.005,s.z);s.m.visible=k<.999}
      // Wasser: Front von hinten nach vorn
      const zf=-90+wat*180;water.visible=wat>0.001;water.scale.y=Math.max(.01,zf+90);water.position.set(cx,HV.waterY-(1-Math.min(1,wat*4))*.4,(zf-90)/2);
      wT.offset.set(t*.03,-t*.12);foam.visible=wat>.001&&wat<.999;foam.position.set(cx,HV.waterY+.02,zf);
      S.visible=o.site!==false;scaf.visible=!(o.dig>0)&&o.scaffold!==false;pals.visible=o.pallets!==false;
      const cr=o.crane??.5;cable.position.set(MX+10.5,15.3-(7+cr*5)/2,-6.5);cable.scale.y=7+cr*5;load.position.set(MX+10.5,15.3-(7+cr*5)-.5,-6.5);load.rotation.y=Math.sin(t*.7)*.15;
      EX.forEach((e,i)=>{const a=o.arm!=null?o.arm:.5;e.pose(.5+.5*Math.sin((t+i*1.3)*2.2)*(o.dig>0&&o.dig<1?1:.15)*(a));e.up.rotation.y=Math.sin(t*.8+i)*.25*(o.dig>0&&o.dig<1?1:0)});
      C.visible=!!o.ceremony;const gh=o.ghost||0;ghost.visible=gh>.001;ghost.material.opacity=gh*.6;
      const fwt=o.fireworks;FW.forEach(f=>{const tt=fwt!=null?((lt??0)-f.t0):-1;const on=fwt!=null&&tt>0&&tt<1.6;f.im.visible=on;if(!on)return;const k=1-Math.pow(1-Math.min(1,tt/1.2),3);
        f.dirs.forEach((d,j)=>{v.set(f.c[0]+d[0]*k*4,f.c[1]+d[1]*k*4-tt*tt*.8,f.c[2]+d[2]*k*4);m4.makeScale(1-tt/1.8,1-tt/1.8,1-tt/1.8);m4.setPosition(v);f.im.setMatrixAt(j,m4)});f.im.instanceMatrix.needsUpdate=true;f.im.material.opacity=Math.max(0,1-tt/1.6)})}};
}
