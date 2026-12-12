// Gemeinsame Landschaftsteile für die Bahn- und Markt-Sets: gemalter Himmel, staubiger Boden, rote Felsformationen
// (Canyon-Kulisse), Büsche, Aloen, Schirmakazien, Dampf/Rauch. Alles prozedural und seeded.
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {box,cyl,sph,at,outline,paint,tex,rng,dabs,grime,inkLine,crack,jit,noAO} from '../common.js';

// Himmelskuppel: Tag (blau mit Sonne und Wolken) oder Abend (orange-violett)
export function sky(G,{golden=false,seed=401,R=90}={}){
  const draw=(gold)=>tex(2048,1024,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h*.52);
    if(gold){g.addColorStop(0,'#3a3f8a');g.addColorStop(.45,'#c4609a');g.addColorStop(.8,'#ff9a52');g.addColorStop(1,'#ffd08a')}
    else{g.addColorStop(0,'#2f6fd8');g.addColorStop(.6,'#7fb2ff');g.addColorStop(1,'#d8ecff')}
    x.fillStyle=g;x.fillRect(0,0,w,h*.52);x.fillStyle=gold?'#a85a48':'#c9b49a';x.fillRect(0,h*.52,w,h*.48);
    const r=rng(seed);
    // Sonne
    const sx=w*.62,sy=gold?h*.44:h*.2;const sg=x.createRadialGradient(sx,sy,0,sx,sy,gold?260:200);sg.addColorStop(0,gold?'rgba(255,240,200,1)':'rgba(255,255,240,1)');sg.addColorStop(.12,gold?'rgba(255,210,140,.9)':'rgba(255,250,220,.9)');sg.addColorStop(1,'rgba(255,220,160,0)');
    x.fillStyle=sg;x.beginPath();x.arc(sx,sy,gold?260:200,0,7);x.fill();
    // gemalte Wolken: Gruppen weicher Ellipsen mit dunklerer Unterseite
    for(let i=0;i<16;i++){const cx=r()*w,cy=h*(.08+r()*.3),s=40+r()*90;
      for(let k=0;k<7;k++){const ox=(r()-.5)*s*3,oy=(r()-.4)*s*.6,rr=s*(.5+r()*.6);
        x.fillStyle=gold?'rgba(255,190,170,.55)':'rgba(255,255,255,.75)';x.beginPath();x.ellipse(cx+ox,cy+oy,rr*1.4,rr*.6,0,0,7);x.fill();
        x.fillStyle=gold?'rgba(140,70,110,.18)':'rgba(150,170,210,.22)';x.beginPath();x.ellipse(cx+ox,cy+oy+rr*.35,rr*1.2,rr*.25,0,0,7);x.fill()}}
    dabs(x,0,0,w,h*.52,gold?'#ff9a52':'#7fb2ff',500,r,[.02,.05])});
  const tDay=draw(false),tGold=draw(true);
  const m=new THREE.MeshBasicMaterial({map:golden?tGold:tDay,side:THREE.BackSide,fog:false});
  const s=new THREE.Mesh(new THREE.SphereGeometry(R,48,24),m);s.userData.noAO=true;G.add(s);
  return {mesh:s,set(gold,boost=1){m.map=gold?tGold:tDay;m.color.setScalar(boost);m.needsUpdate=true}};
}

// Staubiger Boden mit Pinseltupfern, Fahrspuren, Steinchen
export function ground(G,{w=140,d=140,base='#c9955e',seed=402,P=24,y=0}={}){
  const r=rng(seed);const t=tex(Math.round(w*P),Math.round(d*P),(x,W,H)=>{x.fillStyle=base;x.fillRect(0,0,W,H);dabs(x,0,0,W,H,base,Math.round(W*H/40),r,[.05,.12],[.004,.02]);
    for(let i=0;i<W*H/220;i++){x.fillStyle=jit('#8a5a3a',r,.2);x.globalAlpha=.5;x.beginPath();x.ellipse(r()*W,r()*H,1+r()*2.5,1+r()*1.6,r()*3,0,7);x.fill()}x.globalAlpha=1;
    grime(x,W,H,Math.round(W*H/500),r,'#6a4028');for(let i=0;i<40;i++)crack(x,r()*W,r()*H,20+r()*40,r)});
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshStandardMaterial({map:t,roughness:.95}));m.rotation.x=-Math.PI/2;m.position.y=y;m.receiveShadow=true;G.add(m);return m}

// Sandstein-Textur mit Schichtlinien (rot-orange)
let _rockT=null;
function rockTex(){if(_rockT)return _rockT;const r=rng(403);_rockT=tex(512,512,(x,W,H)=>{x.fillStyle='#b8573a';x.fillRect(0,0,W,H);
  for(let y=0;y<H;y+=10+r()*22){x.fillStyle=jit(['#c4643f','#a84a32','#d27a4e','#9a4430'][Math.floor(r()*4)],r,.08);x.fillRect(0,y,W,8+r()*20)}
  dabs(x,0,0,W,H,'#b8573a',900,r,[.05,.12],[.01,.05]);
  for(let i=0;i<26;i++){let px=r()*W,py=r()*H;const pts=[[px,py]];for(let k=0;k<5;k++){px+=(r()-.5)*30;py+=10+r()*30;pts.push([px,py])}inkLine(x,pts,r,2.4,.45)}
  for(let i=0;i<14;i++){const y=r()*H;inkLine(x,[[0,y],[W*.3,y+(r()-.5)*8],[W*.7,y+(r()-.5)*8],[W,y]],r,1.6,.3)}
  grime(x,W,H,260,r,'#4a2018')},{repeat:[1,1]});_rockT.wrapS=_rockT.wrapT=THREE.RepeatWrapping;return _rockT}
const rockMats={};
function rockMat(k=0){return rockMats[k]||(rockMats[k]=new THREE.MeshStandardMaterial({map:rockTex(),roughness:.92,color:new THREE.Color().setHSL(.03+k*.01,.35,.62+k*.04)}))}
// Felsformation: verformter Zylinder (Tafelberg/Felsnadel/Wand) mit senkrechten Rissen, Simsen und Geröllkegel am Fuß
export function rock(G,x,z,{w=6,h=10,d=5,seed=1,kind='mesa',outlineIt=false,shade=0}={}){const r=rng(seed);const g=new THREE.Group();
  const top=kind==='spire'?.55:kind==='wall'?.85:.78;const geo=new THREE.CylinderGeometry(top,1,h,40,22,false);
  const P=geo.attributes.position,uv=geo.attributes.uv,ph=r()*20,ph2=r()*20,ledges=[.3+r()*.15,.6+r()*.15];
  for(let j=0;j<P.count;j++){let X=P.getX(j),Y=P.getY(j),Z=P.getZ(j);const a=Math.atan2(Z,X),yy=Y/h+.5,rad=Math.hypot(X,Z);
    if(rad<1e-4)continue;
    let n=1+.13*Math.sin(a*5+ph)+.08*Math.sin(a*11+ph2+yy*3)+.06*Math.sin(a*23+ph*2)+.05*Math.sin(yy*9+a*3);
    n+=-.07*Math.pow(Math.abs(Math.sin(a*7+ph2)),12);              // senkrechte Risse
    for(const L of ledges)n+=.06*(1/(1+Math.exp(-(yy-L)*60))-1);   // Simse (Stufe nach innen)
    if(Y>h/2-.01){n*=.98}
    P.setXYZ(j,X*n*w/2,Y,Z*n*d/2)}
  for(let j=0;j<uv.count;j++)uv.setXY(j,uv.getX(j)*(w+d)*1.6/9,uv.getY(j)*h/10);
  geo.computeVertexNormals();const m=new THREE.Mesh(geo,rockMat(shade));m.castShadow=m.receiveShadow=true;m.position.y=h/2;g.add(m);
  if(outlineIt)outline(m,1.015,.5,{boil:false});
  const talus=new THREE.Mesh(new THREE.ConeGeometry(1,1,24,1,true),rockMat((shade+1)%3));talus.scale.set(w*.68,h*.16,d*.68);talus.position.y=h*.08;talus.receiveShadow=true;g.add(talus);
  for(let k2=0;k2<7;k2++){const s=.4+r()*1.1;const rb=box(s,s*.7,s,rockMat(shade),{bevel:s*.2});at(rb,(r()-.5)*w*1.3,s*.3,(r()-.5)*d*1.3+d*.55,r()*3);g.add(rb)}
  at(g,x,0,z,r()*6);G.add(g);return g}

// Busch (Gruppe grüner Kugeln), Aloe (Fächer aus Kegeln mit roter Blüte), Schirmakazie
const bushM=[paint('#6f8a3a',{seed:404}),paint('#5a7a34',{seed:405}),paint('#8a9a48',{seed:406})];
export function bush(G,x,z,s=1,seed=7){const r=rng(seed);const g=new THREE.Group();for(let i=0;i<5;i++){const b=sph(.35*s*(.6+r()*.5),bushM[i%3]);b.scale.y=.75;at(b,(r()-.5)*.6*s,.22*s+r()*.2*s,(r()-.5)*.6*s);g.add(b)}at(g,x,0,z);G.add(g);return g}
const aloeM=paint('#5f8a6a',{seed:407,rough:.6}),aloeF=paint('#e2552a',{seed:408,emissive:'#7a1a00',ei:.3});
export function aloe(G,x,z,s=1,seed=9){const r=rng(seed);const g=new THREE.Group();for(let i=0;i<9;i++){const l=new THREE.Mesh(new THREE.ConeGeometry(.07*s,.8*s,5),aloeM);l.castShadow=true;
    const a=i/9*Math.PI*2;l.position.set(Math.cos(a)*.12*s,.35*s,Math.sin(a)*.12*s);l.rotation.set(Math.sin(a)*.6,0,-Math.cos(a)*.6);g.add(l)}
  const st=cyl(.02*s,.025*s,.9*s,aloeM,6);st.position.y=.8*s;g.add(st);const fl=new THREE.Mesh(new THREE.ConeGeometry(.08*s,.35*s,8),aloeF);fl.position.y=1.35*s;g.add(fl);at(g,x,0,z,r()*3);G.add(g);return g}
const barkM=paint('#4a3426',{seed:409}),canopyM=paint('#5c7a32',{seed:410});
export function acacia(G,x,z,s=1,seed=11){const r=rng(seed);const g=new THREE.Group();const tr=cyl(.08*s,.14*s,2.2*s,barkM,8);tr.position.y=1.1*s;tr.rotation.z=(r()-.5)*.2;g.add(tr);
  for(let i=0;i<5;i++){const c=sph(.9*s*(.7+r()*.4),canopyM);c.scale.set(1.4,.32,1.2);at(c,(r()-.5)*1.6*s,2.25*s+r()*.2*s,(r()-.5)*1.2*s);g.add(c)}at(g,x,0,z);G.add(g);return g}

// Gleis entlang einer Bahn path(u)->[x,z] (u in Metern 0..L): Schwellen, Schotter, zwei Schienen; alles zusammengefasst
const railM=new THREE.MeshStandardMaterial({color:0x6a6460,roughness:.35,metalness:.45}),sleeperM=paint('#6b4a30',{seed:411}),ballastM=paint('#8a7a6a',{seed:412,rough:1});
export function track(G,path,L,{gauge=1.0,step=.55,ballast=true}={}){const rails=[],sl=[],bl=[];const dl=.5;
  for(let u=0;u<L;u+=dl){const [x0,z0]=path(u),[x1,z1]=path(Math.min(L,u+dl));const a=Math.atan2(z1-z0,x1-x0);const nx=-Math.sin(a),nz=Math.cos(a);const len=Math.hypot(x1-x0,z1-z0)+.02;
    for(const sd of [-1,1]){const g=new THREE.BoxGeometry(len,.1,.07);g.rotateY(-a);g.translate((x0+x1)/2+nx*sd*gauge/2,.2,(z0+z1)/2+nz*sd*gauge/2);rails.push(g)}
    if(ballast){const g=new THREE.BoxGeometry(len,.12,gauge*2.2);g.rotateY(-a);g.translate((x0+x1)/2,.04,(z0+z1)/2);bl.push(g)}}
  for(let u=0;u<L;u+=step){const [x0,z0]=path(u),[x1,z1]=path(Math.min(L,u+.1));const a=Math.atan2(z1-z0,x1-x0);const g=new THREE.BoxGeometry(.22,.08,gauge*1.7);g.rotateY(-a);g.translate(x0,.13,z0);sl.push(g)}
  const R=new THREE.Mesh(mergeGeometries(rails),railM),S=new THREE.Mesh(mergeGeometries(sl),sleeperM);R.castShadow=S.castShadow=true;R.receiveShadow=S.receiveShadow=true;G.add(R,S);
  if(ballast){const B=new THREE.Mesh(mergeGeometries(bl),ballastM);B.receiveShadow=true;G.add(B)}return {R,S}}

// Dampfwolken: weiche Sprites, die ab Ausstoßzeit aufsteigen und wachsen (deterministisch aus der Liste der Zeiten)
let _puff=null;const puffT=()=>_puff||(_puff=tex(128,128,(x)=>{const r=rng(413);for(let i=0;i<9;i++){const g=x.createRadialGradient(64+(r()-.5)*40,64+(r()-.5)*40,0,64,64,40+r()*20);
  g.addColorStop(0,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128)}}));
export function steam(parent,{n=40,color=0xffffff,size=.6,rise=1.4,life=1.6,drift=[.0,0,0]}={}){const G=new THREE.Group();parent.add(G);const sp=[];
  for(let i=0;i<n;i++){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:puffT(),color,transparent:true,depthWrite:false,opacity:0}));m.userData.noAO=true;m.visible=false;G.add(m);sp.push(m)}
  return {G,update(t,emits,src){sp.forEach(m=>m.visible=false);let k=0;for(const e of emits){const age=t-e;if(age<0||age>life||k>=n)continue;const m=sp[k++];const u=age/life;
      m.visible=true;m.position.set(src.x+drift[0]*age+Math.sin(e*7)*.1*u,src.y+rise*Math.sqrt(age)+drift[1]*age,src.z+drift[2]*age);m.scale.setScalar(size*(.4+u*1.6));m.material.opacity=.85*Math.min(1,age*8)*(1-u)}}};
}
