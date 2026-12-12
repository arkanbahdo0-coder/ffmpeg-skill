// Set: städtisches Aktenarchiv, Tag, Sonne durch ein hohes vergittertes Fenster.
// Dominanter Farbton Creme/Petrol, Akzent Orange.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {rng,tex,dabs,grime,inkLine,crack,paint,jit} from './painted.js';
export const ROOM={x0:-2.2,x1:2.2,z0:-2.4,z1:2.6,h:3.2};
const WIN={y0:1.6,y1:2.85,z0:-2.25,z1:-.25};
const INK=0x231a17;

function box(w,h,d,mat,{bevel=.04,seg=2}={}){const g=new RoundedBoxGeometry(w,h,d,seg,Math.min(bevel,w/2.2,h/2.2,d/2.2));
  const m=new THREE.Mesh(g,mat);m.castShadow=m.receiveShadow=true;return m}
function outline(mesh,s=1.035,op=.85){const o=new THREE.Mesh(mesh.geometry,new THREE.MeshBasicMaterial({color:INK,side:THREE.BackSide,transparent:op<1,opacity:op}));
  o.scale.setScalar(s);o.userData.noAO=true;mesh.add(o);return mesh}
function at(m,x,y,z,ry=0){m.position.set(x,y,z);m.rotation.y=ry;return m}

// Wand mit Betonsteinen, Petrol-Sockel, Zierleiste, Schmutz und Rissen; Weltmaß wM×hM
function wallTex(wM,hM,seed){const P=300,r=rng(seed);return tex(Math.round(wM*P),Math.round(hM*P),(x,W,H)=>{
  const band=H-1.15*P;x.fillStyle='#efe4cf';x.fillRect(0,0,W,band);x.fillStyle='#2f6f6a';x.fillRect(0,band,W,H-band);
  dabs(x,0,0,W,band,'#efe4cf',900,r,[.04,.09]);dabs(x,0,band,W,H-band,'#2f6f6a',600,r,[.05,.1]);
  // Steinfugen weich gemalt
  const bw=.4*P,bh=.2*P;x.lineWidth=3;
  for(let row=0;row*bh<H;row++){const y=row*bh,off=row%2?bw/2:0;x.strokeStyle=y<band?'rgba(120,100,80,.22)':'rgba(10,40,40,.28)';
    x.beginPath();x.moveTo(0,y);x.lineTo(W,y);x.stroke();for(let c=-1;c*bw<W;c++){x.beginPath();x.moveTo(c*bw+off,y);x.lineTo(c*bw+off,y+bh);x.stroke()}}
  x.fillStyle='#1f4a47';x.fillRect(0,band-.05*P,W,.05*P);x.fillStyle='rgba(255,255,255,.25)';x.fillRect(0,band-.05*P,W,4);
  x.fillStyle='#24403e';x.fillRect(0,H-.12*P,W,.12*P);
  grime(x,W,H,260,r);for(let i=0;i<5;i++)crack(x,r()*W,r()*band,60+r()*80,r)})}
function floorTex(wM,dM,seed){const P=260,r=rng(seed);return tex(Math.round(wM*P),Math.round(dM*P),(x,W,H)=>{
  const pw=.2*P;for(let i=0;i*pw<H;i++){let xx=-r()*P;while(xx<W){const len=(1.2+r()*1.6)*P,c=jit('#b98552',r,.1);
      x.fillStyle=c;x.fillRect(xx,i*pw,len,pw);inkLine(x,[[xx,i*pw],[xx,i*pw+pw]],r,2,.5);xx+=len}
    inkLine(x,[[0,i*pw],[W,i*pw]],r,2.2,.55)}
  dabs(x,0,0,W,H,'#b98552',1400,r,[.03,.07]);
  const g=x.createRadialGradient(W/2,H/2,10,W/2,H/2,W*.6);g.addColorStop(0,'rgba(255,230,190,.12)');g.addColorStop(1,'rgba(40,20,10,.18)');x.fillStyle=g;x.fillRect(0,0,W,H);
  for(let i=0;i<8;i++)crack(x,r()*W,r()*H,40+r()*60,r)})}
function signTex(lines,{bg='#1d2b45',fg='#f3ead6',w=1024,h=360,accent='#f28a2e'}={}){return tex(w,h,(x,W,H)=>{
  x.fillStyle=bg;x.fillRect(0,0,W,H);dabs(x,0,0,W,H,bg,200,rng(lines[0].length*7));
  x.fillStyle=accent;x.fillRect(0,H-24,W,24);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';
  lines.forEach((l,i)=>{x.font=`800 ${l[1]}px Poppins`;x.fillText(l[0],W/2,l[2]*H)})})}
function planeWith(t,w,h,{rough=.7,emissive=0}={}){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:t,roughness:rough,emissive:emissive?0xffffff:0,emissiveMap:emissive?t:null,emissiveIntensity:emissive}));m.receiveShadow=true;return m}

export function buildRecords(scene){
  const G=new THREE.Group();scene.add(G);const R=ROOM,W=R.x1-R.x0,D=R.z1-R.z0;const r=rng(4242);
  // Boden, Decke
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(W,D),new THREE.MeshStandardMaterial({map:floorTex(W,D,11),roughness:.55,metalness:.05}));
  fl.rotation.x=-Math.PI/2;fl.position.set((R.x0+R.x1)/2,0,(R.z0+R.z1)/2);fl.receiveShadow=true;G.add(fl);
  const ce=box(W+.4,.15,D+.4,paint('#e8e0cf',{seed:3}),{bevel:.01});at(ce,(R.x0+R.x1)/2,R.h+.075,(R.z0+R.z1)/2);G.add(ce);
  // Wände (Rückwand, linke Wand, Front, rechte Wand mit Fensteröffnung)
  const T=.15;
  const back=new THREE.Mesh(new THREE.BoxGeometry(W+.3,R.h,T),new THREE.MeshStandardMaterial({map:wallTex(W+.3,R.h,21),roughness:.85}));
  back.position.set(0,R.h/2,R.z0-T/2);back.castShadow=back.receiveShadow=true;G.add(back);
  const left=new THREE.Mesh(new THREE.BoxGeometry(T,R.h,D),new THREE.MeshStandardMaterial({map:wallTex(D,R.h,22),roughness:.85}));
  left.position.set(R.x0-T/2,R.h/2,(R.z0+R.z1)/2);left.castShadow=left.receiveShadow=true;G.add(left);
  const front=new THREE.Mesh(new THREE.BoxGeometry(W+.3,R.h,T),paint('#efe4cf',{seed:5}));front.position.set(0,R.h/2,R.z1+T/2);front.castShadow=true;G.add(front);
  const rtex=wallTex(D,R.h,23);const rmat=new THREE.MeshStandardMaterial({map:rtex,roughness:.85});
  // rechte Wand aus 4 Stücken; UV passend versetzen
  function rpiece(z0,z1,y0,y1){const g=new THREE.BoxGeometry(T,y1-y0,z1-z0);const uv=g.attributes.uv;
    for(let i=0;i<uv.count;i++){uv.setXY(i,((z0-R.z0)+uv.getX(i)*(z1-z0))/D,(y0+uv.getY(i)*(y1-y0))/R.h)}
    const m=new THREE.Mesh(g,rmat);m.position.set(R.x1+T/2,(y0+y1)/2,(z0+z1)/2);m.castShadow=m.receiveShadow=true;G.add(m)}
  rpiece(R.z0,R.z1,0,WIN.y0);rpiece(R.z0,R.z1,WIN.y1,R.h);rpiece(R.z0,WIN.z0,WIN.y0,WIN.y1);rpiece(WIN.z1,R.z1,WIN.y0,WIN.y1);
  // Fenster: Rahmen, Gitterstäbe, Himmel dahinter
  const fr=paint('#3b3f47',{seed:7,rough:.5,metal:.4});
  for(const [zz,yy,w,h] of [[WIN.z0,null,.07,WIN.y1-WIN.y0],[WIN.z1,null,.07,WIN.y1-WIN.y0]]){const m=box(.2,h,w,fr,{bevel:.015});at(m,R.x1+.02,(WIN.y0+WIN.y1)/2,zz);G.add(m)}
  for(const yy of [WIN.y0,WIN.y1]){const m=box(.24,.07,WIN.z1-WIN.z0+.1,fr,{bevel:.015});at(m,R.x1+.02,yy,(WIN.z0+WIN.z1)/2);G.add(m)}
  for(let i=1;i<7;i++){const m=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,WIN.y1-WIN.y0,10),fr);m.castShadow=true;at(m,R.x1+.02,(WIN.y0+WIN.y1)/2,WIN.z0+i*(WIN.z1-WIN.z0)/7);G.add(m)}
  const sky=new THREE.Mesh(new THREE.PlaneGeometry(3,2),new THREE.MeshBasicMaterial({map:tex(256,256,(x,W2,H2)=>{const g=x.createLinearGradient(0,0,0,H2);g.addColorStop(0,'#9cc4ff');g.addColorStop(1,'#fff3dc');x.fillStyle=g;x.fillRect(0,0,W2,H2)}),color:new THREE.Color(2.2,2.2,2.2)}));
  sky.position.set(R.x1+.6,2.4,-1.25);sky.rotation.y=-Math.PI/2;sky.userData.noAO=true;G.add(sky);
  // Heizkörper unter dem Fenster
  const rad=new THREE.Group();const rm=paint('#d9d2c2',{seed:8,rough:.45,metal:.3});
  for(let i=0;i<9;i++){const fin=box(.1,.62,.06,rm,{bevel:.025});at(fin,0,0,i*.085);rad.add(fin)}
  at(rad,R.x1-.12,.5,-1.6);G.add(rad);
  // Rohr an der Decke
  const pipe=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,W,16),paint('#c8642e',{seed:9,rough:.4,metal:.5}));pipe.rotation.z=Math.PI/2;pipe.position.set(0,R.h-.18,R.z0+.25);pipe.castShadow=true;G.add(outline(pipe,1.08,.6));
  // Aktenschränke an der Rückwand (mit Schubladen, Griffen, Etiketten)
  const cm=paint('#7c8b7a',{seed:12,rough:.55,metal:.25});const hm=paint('#d8c49a',{seed:13,rough:.3,metal:.7});
  const labels=['A–F','G–K','L–P','Q–T','U–Z','FORMS'];
  [-1.75,-1.15,-.55].forEach((cx,ci)=>{const cab=box(.56,1.32,.55,cm,{bevel:.03});at(cab,cx,.66,R.z0+.3);G.add(cab);
    for(let d=0;d<4;d++){const dr=box(.5,.28,.04,cm,{bevel:.012});at(dr,cx,.18+d*.31,R.z0+.58);G.add(dr);
      const hd=box(.16,.03,.04,hm,{bevel:.012});at(hd,cx,.22+d*.31,R.z0+.61);G.add(hd);
      const lb=planeWith(signTex([[labels[(ci*4+d)%6],150,.55]],{bg:'#f4ecd9',fg:'#231a17',w:256,h:180,accent:'#f4ecd9'}),.12,.08);at(lb,cx,.27+d*.31,R.z0+.605);G.add(lb)}});
  // Regal mit Ordnern über den Schränken
  const sh=box(1.9,.05,.32,paint('#8a5a36',{seed:14}),{bevel:.012});at(sh,-1.15,1.95,R.z0+.18);G.add(sh);
  const sh2=sh.clone();sh2.position.y=2.45;G.add(sh2);
  const cols=['#d9342b','#2f5fd0','#f5c518','#2fb5a6','#7d4fc9','#f28a2e','#6b4a2e','#4caf50'];
  for(const yy of [1.975,2.475]){let xx=-2.05;while(xx<-.3){const w=.05+r()*.03,h=.28+r()*.08;const b=box(w,h,.25,paint(cols[Math.floor(r()*8)],{seed:Math.floor(r()*50)}),{bevel:.01});
      at(b,xx+w/2,yy+h/2,R.z0+.2);b.rotation.z=(r()<.12)?.18:0;G.add(b);xx+=w+.006}}
  // Schilder, Uhr, Plakat
  const s1=planeWith(signTex([['RECORDS',150,.4],['ROOM 4  ·  SILENCE',62,.78]]),.95,.33);at(s1,.55,2.45,R.z0+.005);G.add(s1);
  const s2=planeWith(signTex([['ALL FORMS',96,.3],['IN TRIPLICATE',96,.62]],{bg:'#c9342b',fg:'#fff6e6',w:768,h:420,accent:'#231a17'}),.6,.33);at(s2,1.35,1.7,R.z0+.005);G.add(s2);
  const clock=new THREE.Group();const cf=new THREE.Mesh(new THREE.CylinderGeometry(.17,.17,.05,40),new THREE.MeshStandardMaterial({map:tex(256,256,(x)=>{x.fillStyle='#fbf6ea';x.fillRect(0,0,256,256);x.strokeStyle='#231a17';x.lineWidth=6;
    for(let i=0;i<12;i++){const a=i/12*Math.PI*2;x.beginPath();x.moveTo(128+Math.sin(a)*96,128-Math.cos(a)*96);x.lineTo(128+Math.sin(a)*112,128-Math.cos(a)*112);x.stroke()}
    x.lineWidth=9;x.beginPath();x.moveTo(128,128);x.lineTo(128+50,128-20);x.stroke();x.lineWidth=6;x.beginPath();x.moveTo(128,128);x.lineTo(128-10,128-88);x.stroke()}),roughness:.4}));
  cf.rotation.x=Math.PI/2;clock.add(outline(cf,1.06));at(clock,-.05,2.6,R.z0+.03);G.add(clock);
  // Tisch mit Papier, Stempelkissen, Ablage, Tasse, Lampe
  const desk=new THREE.Group();const wood=paint('#8a5634',{seed:15,rough:.6});
  const top=box(1.15,.06,.62,wood,{bevel:.02});at(top,0,.74,0);desk.add(top);
  for(const [lx,lz] of [[-.52,-.26],[.52,-.26],[-.52,.26],[.52,.26]]){const l=box(.06,.72,.06,wood,{bevel:.015});at(l,lx,.36,lz);desk.add(l)}
  const drw=box(.4,.22,.56,wood,{bevel:.02});at(drw,.33,.6,0);desk.add(drw);
  const paperM=paint('#fbf8ef',{seed:16,rough:.9,grm:.1});
  const stack=box(.3,.12,.22,paperM,{bevel:.01});at(stack,-.42,.83,.12,.1);desk.add(outline(stack,1.04));
  const form=new THREE.Mesh(new THREE.PlaneGeometry(.24,.32),new THREE.MeshStandardMaterial({map:tex(512,680,(x,Wf,Hf)=>{x.fillStyle='#fbf8ef';x.fillRect(0,0,Wf,Hf);x.fillStyle='#231a17';
      x.font='800 52px Poppins';x.fillText('FORM 7-B',30,80);x.font='600 26px Poppins';for(let i=0;i<9;i++){x.fillText(['NAME','ADDRESS','PURPOSE','DATE','SIGNATURE'][i%5]+' ________________',30,150+i*56)}
      }),roughness:.9}));
  const mark=new THREE.Mesh(new THREE.PlaneGeometry(.11,.11),new THREE.MeshStandardMaterial({transparent:true,roughness:.9,map:tex(256,256,(x)=>{x.strokeStyle='#c9342b';x.lineWidth=14;x.beginPath();x.arc(128,128,100,0,7);x.stroke();x.fillStyle='#c9342b';x.font='800 58px Poppins';x.textAlign='center';x.textBaseline='middle';x.fillText('FILED',128,132)})}));
  mark.rotation.x=-Math.PI/2;mark.rotation.z=-.2;mark.position.set(-.18,.774,.17);mark.visible=false;desk.add(mark);
  form.rotation.x=-Math.PI/2;form.rotation.z=.12;form.position.set(-.22,.772,.12);form.receiveShadow=true;desk.add(form);
  const pad=box(.16,.03,.1,paint('#c9342b',{seed:17,rough:.5}),{bevel:.008});at(pad,-.02,.785,.2);desk.add(outline(pad,1.06));
  const tray=box(.3,.07,.24,paint('#3b3f47',{seed:18,rough:.4,metal:.5}),{bevel:.01});at(tray,.3,.805,-.16);desk.add(tray);
  const tp=box(.26,.02,.2,paperM,{bevel:.005});at(tp,.3,.84,-.16);desk.add(tp);
  const mug=new THREE.Mesh(new THREE.CylinderGeometry(.045,.04,.1,20),paint('#2f5fd0',{seed:19,rough:.4}));mug.castShadow=true;at(mug,-.05,.82,-.2);desk.add(outline(mug,1.08));
  // Schreibtischlampe (orange Akzent, Praktikal-Licht)
  const lamp=new THREE.Group();const lm=paint('#f28a2e',{seed:20,rough:.4,metal:.3});
  const base=new THREE.Mesh(new THREE.CylinderGeometry(.08,.09,.03,24),lm);base.castShadow=true;lamp.add(base);
  const arm=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.38,8),paint('#3b3f47',{seed:21,metal:.6,rough:.3}));arm.position.set(.05,.19,0);arm.rotation.z=-.25;lamp.add(arm);
  const shade=new THREE.Mesh(new THREE.ConeGeometry(.1,.14,24,1,true),new THREE.MeshStandardMaterial({color:0xf28a2e,roughness:.4,side:THREE.DoubleSide}));shade.position.set(.12,.37,0);shade.rotation.z=.6;shade.castShadow=true;lamp.add(shade);
  const bulb=new THREE.Mesh(new THREE.SphereGeometry(.035,16,12),new THREE.MeshStandardMaterial({color:0xfff2d0,emissive:0xffd9a0,emissiveIntensity:9}));bulb.position.set(.14,.33,0);bulb.userData.noAO=true;lamp.add(bulb);
  const pl=new THREE.PointLight(0xffc27a,1.6,3.2,1.6);pl.position.set(.16,.3,0);lamp.add(pl);
  at(lamp,.42,.77,-.12);desk.add(lamp);
  at(desk,.5,0,-.95,-.08);G.add(desk);
  const chair=new THREE.Group();const chm=paint('#6b4a2e',{seed:22});const seat=box(.42,.05,.4,chm,{bevel:.015});at(seat,0,.46,0);chair.add(seat);
  const backr=box(.42,.45,.04,chm,{bevel:.015});at(backr,0,.7,.2);chair.add(backr);for(const [lx,lz] of [[-.18,-.17],[.18,-.17],[-.18,.17],[.18,.17]]){const l=box(.04,.46,.04,chm,{bevel:.01});at(l,lx,.23,lz);chair.add(l)}
  at(chair,1.05,0,-.15,-.9);G.add(chair);
  // Papierkorb mit Papierkugeln, Archivkisten (Vordergrund), Garderobe, Pinnwand
  const bin=new THREE.Mesh(new THREE.CylinderGeometry(.16,.13,.34,20,1,true),paint('#3b3f47',{seed:23,metal:.5,rough:.4}));bin.material.side=THREE.DoubleSide;bin.castShadow=true;at(bin,-1.0,.17,-1.35);G.add(outline(bin,1.05));
  for(let i=0;i<5;i++){const b=new THREE.Mesh(new THREE.IcosahedronGeometry(.045+r()*.02,1),paperM);b.castShadow=true;at(b,-1.0+(i<3?(r()-.5)*.15:.25+i*.08),i<3?.33:.04,-1.35+(r()-.5)*.15+(i<3?0:.2));G.add(b)}
  const boxM=paint('#c9a46c',{seed:24,rough:.85});
  for(const [bx,by,bz,ry] of [[-1.45,.2,.55,.1],[-1.4,.6,.5,-.08],[-1.8,.2,.15,.3],[1.7,.2,-2.0,.0],[1.7,.6,-1.95,.15]]){const b=box(.48,.4,.36,boxM,{bevel:.02});at(b,bx,by,bz,ry);G.add(b);
    const lab=planeWith(signTex([['1906',120,.5]],{bg:'#f4ecd9',fg:'#231a17',w:256,h:180,accent:'#f4ecd9'}),.16,.11);lab.position.set(0,.05,.182);b.add(lab)}
  const board=box(.05,.7,1.0,paint('#b5895a',{seed:25,rough:.9}),{bevel:.015});at(board,R.x0+.03,1.55,-.7);G.add(board);
  for(let i=0;i<6;i++){const n=planeWith(tex(128,128,(x)=>{x.fillStyle=['#fff6c9','#fbf8ef','#ffd6e0'][i%3];x.fillRect(0,0,128,128);x.fillStyle='#231a17';for(let k=0;k<5;k++)x.fillRect(12,18+k*20,60+((i*7+k*13)%40),5)}),.2,.2);
    n.position.set(R.x0+.06,1.4+(i%2)*.28,-1.05+Math.floor(i/2)*.32);n.rotation.y=Math.PI/2;n.rotation.z=(i%3-1)*.06;G.add(n)}
  const rack=new THREE.Group();const rp=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,1.8,10),paint('#3b3f47',{seed:26,metal:.5}));rp.position.y=.9;rp.castShadow=true;rack.add(rp);
  const coat=box(.34,.75,.16,paint('#2f5fd0',{seed:27}),{bevel:.07});coat.position.set(0,1.3,.05);rack.add(coat);const hat=new THREE.Mesh(new THREE.CylinderGeometry(.13,.15,.12,20),paint('#231a17',{seed:28}));hat.position.y=1.82;hat.castShadow=true;rack.add(hat);
  at(rack,-1.95,0,.9);G.add(rack);
  return {G,WIN,mark};
}

// Volumetrischer Lichtstrahl durch das Fenster + Staub darin
export function godrays(scene,sunDir,{len=4.2,opacity=.16}={}){
  const R=ROOM,d=sunDir.clone().normalize();
  const c=[[WIN.z0,WIN.y0],[WIN.z1,WIN.y0],[WIN.z1,WIN.y1],[WIN.z0,WIN.y1]].map(([z,y])=>new THREE.Vector3(R.x1,y,z));
  const pos=[],uv=[];const far=c.map(p=>p.clone().addScaledVector(d,len));
  for(let i=0;i<4;i++){const a=c[i],b=c[(i+1)%4],a2=far[i],b2=far[(i+1)%4];
    pos.push(...a.toArray(),...b.toArray(),...b2.toArray(),...a.toArray(),...b2.toArray(),...a2.toArray());
    const u0=i/4,u1=(i+1)/4;uv.push(u0,0,u1,0,u1,1,u0,0,u1,1,u0,1)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  const mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,
    uniforms:{t:{value:0},op:{value:opacity},col:{value:new THREE.Color(1,.93,.78)}},
    vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 vUv;uniform float t,op;uniform vec3 col;
      float h(float n){return fract(sin(n)*43758.5453);}
      float noise(float x){float i=floor(x),f=fract(x);return mix(h(i),h(i+1.),f*f*(3.-2.*f));}
      void main(){float along=vUv.y;float fade=smoothstep(0.,.1,along)*(1.-smoothstep(.3,.85,along));
        float e=fract(vUv.x*4.);fade*=pow(sin(3.14159*e),1.6);
        float stripes=.65+.35*noise(vUv.x*40.+t*.6)*noise(vUv.x*13.-t*.3);
        gl_FragColor=vec4(col*op*fade*stripes,1.);}`});
  const m=new THREE.Mesh(g,mat);m.userData.noAO=true;scene.add(m);
  // Staub
  const N=420,r=rng(77),P=new Float32Array(N*3),base=[];
  for(let i=0;i<N;i++){const s=r()*len*.7,ci=r(),cj=r();const p=new THREE.Vector3(R.x1,WIN.y0+cj*(WIN.y1-WIN.y0),WIN.z0+ci*(WIN.z1-WIN.z0)).addScaledVector(d,s);base.push([p,r()*6.28,.3+r()*.7])}
  const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(P,3));
  const spr=tex(64,64,(x)=>{const gg=x.createRadialGradient(32,32,0,32,32,32);gg.addColorStop(0,'rgba(255,255,255,1)');gg.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gg;x.fillRect(0,0,64,64)});
  const pts=new THREE.Points(pg,new THREE.PointsMaterial({map:spr,size:.018,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,color:new THREE.Color(1.6,1.45,1.2)}));scene.add(pts);
  return {update(t){mat.uniforms.t.value=t;for(let i=0;i<N;i++){const [p,ph,sp]=base[i];
      P[i*3]=p.x+Math.sin(t*.35*sp+ph)*.06;P[i*3+1]=p.y+Math.sin(t*.22*sp+ph*1.7)*.05+((t*.03*sp)%.2);P[i*3+2]=p.z+Math.cos(t*.3*sp+ph)*.06}
    pg.attributes.position.needsUpdate=true}};
}
