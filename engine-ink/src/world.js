// Look „Spielzeugwelt / filmische Welt“ (ab Chicago, 15.12.2026): Himmel mit Sonne und weichen Wolken, Horizont (Baumreihe,
// ferne Dächer, Hügel), saubere kontrastarme Materialien (Ziegel, Holz, Pflaster, Erde) ohne Punkte/Ringe/Striche.
// Keine Tusche-Konturen an der Welt; nur die Figuren haben Konturen.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {rng,tex} from './painted.js';
import {drawChar,POSES,CW,CH,PPM} from './character.js';
const C=new THREE.Color();
export function hex(c,f=1){C.set(c).multiplyScalar(f);return '#'+C.getHexString()}
function vary(c,r,a=.06){C.set(c);const h={};C.getHSL(h);C.setHSL(h.h+(r()-.5)*a*.15,Math.min(1,Math.max(0,h.s+(r()-.5)*a)),Math.min(1,Math.max(0,h.l+(r()-.5)*a)));return '#'+C.getHexString()}

// ---------- Himmel ----------
// Kuppel mit Verlauf (Zenit -> Horizont), Sonnenhof, gemalte Haufenwolken mit sonniger Ober- und bläulicher Unterseite.
export function skyDome(G,{R=170,zen='#3f86e0',mid='#7db4f0',hor='#d7ecfb',sun=[.62,.22],seed=11,clouds=14,warm=false}={}){
  const t=tex(4096,2048,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h*.5);g.addColorStop(0,zen);g.addColorStop(.55,mid);g.addColorStop(1,hor);
    x.fillStyle=g;x.fillRect(0,0,w,h*.5);x.fillStyle=hor;x.fillRect(0,h*.5,w,h*.5);
    const sx=w*sun[0],sy=h*sun[1];const sg=x.createRadialGradient(sx,sy,0,sx,sy,420);sg.addColorStop(0,'rgba(255,253,240,1)');sg.addColorStop(.06,'rgba(255,250,225,.95)');sg.addColorStop(.25,'rgba(255,244,210,.35)');sg.addColorStop(1,'rgba(255,240,200,0)');
    x.fillStyle=sg;x.beginPath();x.arc(sx,sy,420,0,7);x.fill();
    const r=rng(seed);
    for(let i=0;i<clouds;i++){const cx=r()*w,cy=h*(.18+r()*.24),s=(50+r()*80)*(1.4-(cy/h-.18)*2.2);
      const puffs=[];for(let k=0;k<9;k++)puffs.push([cx+(r()-.5)*s*4.2,cy-(r()*.9)*s*.9*Math.sin(Math.PI*(.2+r()*.6)),s*(.45+r()*.55)]);
      // Unterseite (kühler Schatten), dann helle Puffs etwas höher
      x.fillStyle=warm?'rgba(236,196,190,.9)':'rgba(205,220,240,.95)';for(const [px,py,pr] of puffs){x.beginPath();x.ellipse(px,py+pr*.18,pr*1.25,pr*.72,0,0,7);x.fill()}
      for(const [px,py,pr] of puffs){const gg=x.createRadialGradient(px-pr*.2,py-pr*.35,pr*.1,px,py,pr*1.2);gg.addColorStop(0,'rgba(255,255,255,1)');gg.addColorStop(.7,warm?'rgba(255,236,220,.97)':'rgba(248,251,255,.97)');gg.addColorStop(1,'rgba(240,246,255,0)');
        x.fillStyle=gg;x.beginPath();x.ellipse(px,py,pr*1.15,pr*.8,0,0,7);x.fill()}
      x.fillStyle='rgba(255,255,255,0)';}
  });
  t.mapping=THREE.EquirectangularReflectionMapping;
  const m=new THREE.Mesh(new THREE.SphereGeometry(R,64,32),new THREE.MeshBasicMaterial({map:t,side:THREE.BackSide,fog:false,depthWrite:false}));
  m.material.map.wrapS=THREE.RepeatWrapping;m.renderOrder=-10;m.userData.noAO=true;m.material.userData.sky=true;G.add(m);return m}

// Horizont-Ring: Baumreihen/Hügel als weiche Silhouetten in Luftperspektive (heller und blauer mit der Entfernung).
export function horizon(G,{R=120,y=0,seed=5,layers=[['#7aa86a',.9,1],['#9cbf9a',.65,1.15],['#b9cfe0',.45,1.3]],hills=true,roofs=false,skip=null}={}){
  const r=rng(seed);
  layers.forEach(([col,hh,rk],li)=>{const RR=R*rk;const N=180;const pts=[];
    for(let i=0;i<=N;i++){const a=i/N*Math.PI*2;let hgt=hh*(1.6+Math.sin(a*3+li)*.6+Math.sin(a*7.3+li*2)*.35);if(hills)hgt+=Math.max(0,Math.sin(a*2+li*1.7))*hh*2.2;
      pts.push([a,hgt*(2.2+li*1.8)*(.9+r()*.25)])}
    const geo=new THREE.BufferGeometry();const pos=[],idx=[];
    pts.forEach(([a,hgt],i)=>{const x=Math.sin(a)*RR,z=Math.cos(a)*RR;pos.push(x,y-1,z,x,y+hgt,z);if(i<pts.length-1){const b=i*2;idx.push(b,b+1,b+2,b+1,b+3,b+2)}});
    geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();
    const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:col,side:THREE.DoubleSide,fog:false}));m.userData.noAO=true;m.renderOrder=-5;G.add(m);
    // runde Baumkronen auf der vordersten Reihe
    if(li===0){const tg=new THREE.SphereGeometry(1,10,8);const im=new THREE.InstancedMesh(tg,new THREE.MeshBasicMaterial({color:hex(col,.92),fog:false}),260);const M=new THREE.Matrix4();let n=0;
      for(let k=0;k<260;k++){const a=r()*Math.PI*2;if(skip&&skip(a))continue;const s=2.5+r()*3.5;M.compose(new THREE.Vector3(Math.sin(a)*RR*.985,y+1.5+r()*3,Math.cos(a)*RR*.985),new THREE.Quaternion(),new THREE.Vector3(s*1.2,s,s*1.2));im.setMatrixAt(n++,M)}
      im.count=n;im.userData.noAO=true;G.add(im)}});
}

// ---------- Materialien (Canvas, sauber, kontrastarm) ----------
const MC={};
function std(map,{rough=.85,color=0xffffff,metal=0}={}){return new THREE.MeshStandardMaterial({map,roughness:rough,metalness:metal,color})}
export function brickMat({base='#b4563d',mortar='#c99d82',seed=3,tile=1.6,cols=8,rows=24,soft=.07}={}){const w=1/tile,h=1/tile;const k='br'+[base,mortar,seed,tile,cols,rows].join();if(MC[k])return MC[k];const r=rng(seed);
  const t=tex(1024,1024,(x,W,H)=>{x.fillStyle=mortar;x.fillRect(0,0,W,H);const bw=W/cols,bh=H/rows,g=Math.max(3,bh*.12);
    for(let j=0;j<rows;j++)for(let i=-1;i<=cols;i++){const ox=(j%2)*bw/2;x.fillStyle=vary(base,r,soft);const X=i*bw+ox+g/2,Y=j*bh+g/2;x.beginPath();x.roundRect(X,Y,bw-g,bh-g,g*.6);x.fill();
      x.fillStyle='rgba(255,255,255,.05)';x.fillRect(X+2,Y+1,bw-g-4,(bh-g)*.3)}},{repeat:[w,h]});
  return MC[k]=std(t)}
export function plankMat({base='#a7744a',seed=4,tile=1.6,planks=8,vertical=false,seam=.72,seamW=3}={}){const w=1/tile,h=1/tile;const k='pl'+[base,seed,tile,planks,vertical,seam,seamW].join();if(MC[k])return MC[k];const r=rng(seed);
  const t=tex(1024,1024,(x,W,H)=>{const pw=W/planks;for(let i=0;i<planks;i++){const c=vary(base,r,.08);x.fillStyle=c;x.fillRect(i*pw,0,pw,H);
      x.strokeStyle=hex(c,.88);x.globalAlpha=.35;x.lineWidth=2;for(let g=0;g<5;g++){const gx=i*pw+pw*(.15+r()*.7);x.beginPath();x.moveTo(gx,0);for(let y=0;y<=H;y+=64)x.lineTo(gx+Math.sin(y*.01+g)*4,y);x.stroke()}x.globalAlpha=1;
      x.fillStyle=hex(c,seam);x.fillRect(i*pw,0,seamW,H);const cut=r()*H;x.fillRect(i*pw,cut,pw,seamW)}},{repeat:[w,h]});
  if(vertical){t.rotation=0}else{t.rotation=Math.PI/2}
  return MC[k]=std(t,{rough:.8})}
export function earthMat({base='#8b6a48',wet='#6e5238',seed=6,tile=8,puddles=.0,ruts=false}={}){const w=1/tile,h=1/tile;const k='ea'+[base,wet,seed,tile,puddles,ruts].join();if(MC[k])return MC[k];const r=rng(seed);
  const t=tex(1024,1024,(x,W,H)=>{x.fillStyle=base;x.fillRect(0,0,W,H);
    for(let i=0;i<90;i++){const gx=r()*W,gy=r()*H,rr=60+r()*160;const g=x.createRadialGradient(gx,gy,0,gx,gy,rr);g.addColorStop(0,r()<.6?hex(base,1.05)+'55':hex(wet,1)+'30');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(gx-rr,gy-rr,rr*2,rr*2)}
    for(let i=0;i<260;i++){const px=r()*W,py=r()*H,rw=3+r()*6;x.fillStyle=r()<.5?hex(base,1.12):hex(base,.86);x.beginPath();x.ellipse(px,py,rw,rw*.7,r()*3,0,7);x.fill()}   // Kiesel
    if(ruts){x.strokeStyle=hex(wet,.92);x.globalAlpha=.5;x.lineWidth=26;for(const yy of [.3,.42,.62,.74]){x.beginPath();x.moveTo(0,H*yy);for(let X=0;X<=W;X+=64)x.lineTo(X,H*yy+Math.sin(X*.006+yy*9)*10);x.stroke()}x.globalAlpha=1}
    for(let i=0;i<puddles*20;i++){const px=r()*W,py=r()*H,rw=40+r()*120;x.fillStyle=hex(wet,.82);x.beginPath();x.ellipse(px,py,rw,rw*.45,r()*.4,0,7);x.fill();x.fillStyle='rgba(150,180,205,.4)';x.beginPath();x.ellipse(px-rw*.1,py-rw*.08,rw*.75,rw*.28,r()*.4,0,7);x.fill()}},{repeat:[w,h]});
  return MC[k]=std(t,{rough:.92})}
export function stoneMat({base='#cfc2ad',seed=7,tile=1.2,cols=4,rows=4}={}){const w=1/tile,h=1/tile;const k='st'+[base,seed,tile,cols,rows].join();if(MC[k])return MC[k];const r=rng(seed);
  const t=tex(1024,1024,(x,W,H)=>{x.fillStyle=hex(base,.86);x.fillRect(0,0,W,H);const bw=W/cols,bh=H/rows;for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){x.fillStyle=vary(base,r,.05);x.beginPath();x.roundRect(i*bw+4,j*bh+4,bw-8,bh-8,10);x.fill()}},{repeat:[w,h]});
  return MC[k]=std(t,{rough:.9})}
export function flat(color,{rough=.75,metal=0,emissive=null,ei=0,side=THREE.FrontSide}={}){const k='fl'+[color,rough,metal,emissive,ei,side].join();if(MC[k])return MC[k];
  const m=new THREE.MeshStandardMaterial({color,roughness:rough,metalness:metal,side});if(emissive){m.emissive=new THREE.Color(emissive);m.emissiveIntensity=ei}return MC[k]=m}

// ---------- Bau-Helfer ----------
// UVs in Metern (Box-Projektion nach Normalenrichtung): Texturen mit repeat = 1/Kachelgröße sind dann überall gleich groß.
export function boxUV(geo){const p=geo.attributes.position,n=geo.attributes.normal;const uv=new Float32Array(p.count*2);
  for(let i=0;i<p.count;i++){const ax=Math.abs(n.getX(i)),ay=Math.abs(n.getY(i)),az=Math.abs(n.getZ(i));let u,v;
    if(ay>=ax&&ay>=az){u=p.getX(i);v=p.getZ(i)}else if(ax>=az){u=p.getZ(i)*(n.getX(i)>0?-1:1);v=p.getY(i)}else{u=p.getX(i)*(n.getZ(i)>0?1:-1);v=p.getY(i)}
    uv[i*2]=u;uv[i*2+1]=v}geo.setAttribute('uv',new THREE.BufferAttribute(uv,2));return geo}
export function rbox(w,h,d,mat,r=.03){const m=new THREE.Mesh(boxUV(new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/2.1,h/2.1,d/2.1))),mat);m.castShadow=true;m.receiveShadow=true;return m}
export function put(G,m,x,y,z,ry=0){m.position.set(x,y,z);m.rotation.y=ry;G.add(m);return m}
export function cylm(rt,rb,h,mat,seg=16){const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),mat);m.castShadow=true;m.receiveShadow=true;return m}
export function signPlane(lines,{w=2,h=.5,bg='#1f3550',fg='#f6e7c8',border='#d9b54a',font='Poppins'}={}){
  const t=tex(1024,Math.round(1024*h/w),(x,W,H)=>{x.fillStyle=bg;x.beginPath();x.roundRect(0,0,W,H,H*.12);x.fill();if(border){x.strokeStyle=border;x.lineWidth=H*.06;x.beginPath();x.roundRect(H*.06,H*.06,W-H*.12,H-H*.12,H*.08);x.stroke()}
    x.textAlign='center';x.textBaseline='middle';lines.forEach(([s,sz,y,col])=>{x.font=`800 ${sz*H}px ${font}`;x.fillStyle=col||fg;x.fillText(s,W/2,y*H)})});
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:t,roughness:.6,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.12}));m.receiveShadow=true;return m}

// ---------- Deko-Bausatz ----------
export function lamp(G,x,z,{y=0,h=2.6,col='#2f3a44'}={}){const g=new THREE.Group();const m=flat(col,{rough:.5,metal:.3});
  put(g,cylm(.035,.05,h,m,10),0,h/2,0);put(g,cylm(.09,.11,.12,m,12),0,.06,0);
  const lan=new THREE.Group();lan.position.y=h+.12;g.add(lan);put(lan,cylm(.13,.08,.06,m,4),0,.22,0).rotation.y=Math.PI/4;
  put(lan,new THREE.Mesh(new THREE.CylinderGeometry(.1,.07,.22,4,1,true),flat('#fff3c8',{emissive:'#ffe7a0',ei:.6,side:THREE.DoubleSide})),0,.08,0).rotation.y=Math.PI/4;
  g.position.set(x,y,z);G.add(g);return g}
export function tree(G,x,z,{y=0,s=1,seed=1,col='#6f9e4c'}={}){const r=rng(seed);const g=new THREE.Group();put(g,cylm(.07*s,.11*s,1.3*s,flat('#7a5636')),0,.65*s,0);
  for(let k=0;k<5;k++){const b=new THREE.Mesh(new THREE.IcosahedronGeometry(.55*s*(.7+r()*.4),2),flat(vary(col,r,.08),{rough:.9}));b.castShadow=true;b.receiveShadow=true;b.position.set((r()-.5)*.7*s,1.5*s+r()*.6*s,(r()-.5)*.7*s);g.add(b)}
  g.position.set(x,y,z);G.add(g);return g}
export function barrel(G,x,z,{y=0,s=1,ry=0}={}){const g=new THREE.Group();const p=new THREE.LatheGeometry([[.16,0],[.2,.15],[.21,.3],[.2,.45],[.16,.6]].map(a=>new THREE.Vector2(a[0]*s,a[1]*s)),18);
  const m=new THREE.Mesh(p,plankMat({base:'#9a6a40',seed:9,planks:12,vertical:true,tile:1.2}));m.castShadow=m.receiveShadow=true;g.add(m);
  for(const yy of [.12,.48]){const ring=new THREE.Mesh(new THREE.TorusGeometry(.2*s,.012*s,6,24),flat('#454a50',{rough:.5,metal:.4}));ring.rotation.x=Math.PI/2;ring.position.y=yy*s;g.add(ring)}
  g.position.set(x,y,z);g.rotation.y=ry;G.add(g);return g}
export function crate(G,x,z,{y=0,s=.5,ry=0}={}){const m=rbox(s,s,s,plankMat({base:'#b98a55',seed:12,planks:5,tile:.6}),.02);return put(G,m,x,y+s/2,z,ry)}
export function wagon(G,x,z,{y=0,ry=0,col='#7a4a2c',load=null}={}){const g=new THREE.Group();const pm=plankMat({base:'#9a6a40',seed:14,planks:6,tile:1.2});
  put(g,rbox(2.2,.12,1.1,pm,.02),0,.62,0);for(const sd of [-1,1]){put(g,rbox(2.2,.35,.06,pm,.02),0,.85,sd*.52);}put(g,rbox(.06,.35,1.1,pm,.02),-1.07,.85,0);
  for(const [wx,wz] of [[-.75,-.6],[.75,-.6],[-.75,.6],[.75,.6]]){const wh=new THREE.Mesh(new THREE.TorusGeometry(.38,.04,8,24),flat(col));wh.position.set(wx,.42,wz);wh.castShadow=true;g.add(wh);
    for(let k=0;k<6;k++){const sp=cylm(.015,.015,.74,flat(col),6);sp.rotation.z=k/6*Math.PI;sp.position.set(wx,.42,wz);g.add(sp)}}
  const sh=cylm(.03,.03,1.6,flat('#6b4a2c'),6);sh.rotation.z=Math.PI/2.2;sh.position.set(1.7,.55,0);g.add(sh);
  if(load==='pipes'){for(let i=0;i<5;i++){const p=cylm(.14,.14,1.9,flat('#b57a55',{rough:.7}),14);p.rotation.z=Math.PI/2;p.position.set(0,.85+(i>2?.25:0),-.3+(i%3)*.3);g.add(p)}}
  if(load==='dirt'){const d=new THREE.Mesh(new THREE.SphereGeometry(1,16,10,0,Math.PI*2,0,Math.PI/2),earthMat({seed:15,tile:2}));d.scale.set(1.05,.45,.5);d.position.y=.68;d.castShadow=true;g.add(d)}
  g.position.set(x,y,z);g.rotation.y=ry;G.add(g);return g}
export function pennants(G,a,b,{n=12,cols=['#e2574c','#f2c230','#3f8fd2','#f4efe6','#5aa469'],sag=.4}={}){const g=new THREE.Group();const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b);
  const pts=[];for(let i=0;i<=24;i++){const u=i/24;const p=A.clone().lerp(B,u);p.y-=Math.sin(Math.PI*u)*sag;pts.push(p)}
  const line=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),40,.008,4),flat('#3a2e28'));g.add(line);
  const tri=new THREE.BufferGeometry();tri.setAttribute('position',new THREE.Float32BufferAttribute([-.09,0,0,.09,0,0,0,-.22,0],3));tri.computeVertexNormals();
  for(let i=1;i<n;i++){const u=i/n;const p=A.clone().lerp(B,u);p.y-=Math.sin(Math.PI*u)*sag;const f=new THREE.Mesh(tri,flat(cols[i%cols.length],{side:THREE.DoubleSide,rough:.7}));f.position.copy(p);f.lookAt(p.clone().add(new THREE.Vector3(0,0,1)));f.castShadow=true;f.userData.flag=i;g.add(f)}
  G.add(g);return g}
export function flag(G,x,y,z,{col='#e2574c',col2='#f4efe6',h=1.6}={}){const g=new THREE.Group();put(g,cylm(.02,.025,h,flat('#d8d2c6')),0,h/2,0);
  const t=tex(256,160,(c,W,H)=>{c.fillStyle=col;c.fillRect(0,0,W,H);c.fillStyle=col2;for(let i=0;i<3;i++)c.fillRect(0,H*(.2+i*.25),W,H*.1)});
  const geo=new THREE.PlaneGeometry(.7,.42,12,2);geo.translate(.35,0,0);const f=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({map:t,side:THREE.DoubleSide,roughness:.7}));f.position.y=h-.25;f.castShadow=true;g.add(f);
  g.userData.wave=(tt)=>{const p=geo.attributes.position;for(let i=0;i<p.count;i++){const X=p.getX(i);p.setZ(i,Math.sin(X*7-tt*5)*.05*X/.7)}p.needsUpdate=true};
  g.position.set(x,y,z);G.add(g);return g}

// ---------- Häuserzeile (bis zum Horizont) ----------
// Fassaden mit Fensterreihen, Gesimsen, Dächern; Farben aus Palette; Läden mit Schildern im Erdgeschoss.
export function houseRow(G,{x0,x1,z,face=1,y=0,seed=21,depth=6,minF=2,maxF=4,floorH=2.1,signs=[],pal=['#b4563d','#c46a4a','#9c4a38','#d8c3a0','#8f9aa6','#c89a5c'],plankOpt={}}={}){
  const r=rng(seed);let x=x0;const out=[];let si=0;
  while(x<x1){const w=3+r()*3.5;const fl=minF+Math.floor(r()*(maxF-minF+1));const H=fl*floorH+.6;const col=pal[Math.floor(r()*pal.length)];
    const g=new THREE.Group();g.position.set(x+w/2,y,z);g.rotation.y=face>0?0:Math.PI;G.add(g);
    const isBrick=!['#d8c3a0','#8f9aa6'].includes(col);const wall=isBrick?brickMat({base:col,mortar:hex(col,1.18),seed:Math.floor(r()*99)}):plankMat({base:col,seed:Math.floor(r()*99),planks:10,vertical:false,tile:2,...plankOpt});
    put(g,rbox(w-.06,H,depth,wall,.02),0,H/2,-depth/2);
    const trim=flat('#efe6d6',{rough:.8});put(g,rbox(w,.18,.2,trim,.02),0,H-.1,.05);put(g,rbox(w,.12,.12,trim,.02),0,floorH+.05,.03);
    // Fenster
    const nw=Math.max(2,Math.round(w/1.2));for(let f=1;f<fl;f++)for(let i=0;i<nw;i++){const wx=-w/2+(i+.5)*w/nw,wy=f*floorH+.95;window3(g,wx,wy,.02,{w:.55,h:.95,seed:Math.floor(r()*999)})}
    // Erdgeschoss: Laden mit Schaufenster und Tür
    window3(g,-w*.18,1.05,.02,{w:Math.min(1.6,w*.42),h:1.2,seed:Math.floor(r()*999),shop:true});
    const door=put(g,rbox(.8,1.7,.08,flat(hex(pal[(si+2)%pal.length],.7)),.02),w*.28,.85,.02);
    if(signs[si]){const s=signPlane([[signs[si],.55,.55]],{w:Math.min(w*.8,2.6),h:.42,bg:['#1f3550','#5a2e2a','#2e4a2e','#4a3a22'][si%4]});s.position.set(0,floorH-.25,.07);g.add(s)}
    // Dachgesims / Giebel
    if(r()<.4){const gb=new THREE.Mesh(new THREE.CylinderGeometry(.01,w*.6,1,3,1),flat(hex(col,.75)));gb.rotation.set(Math.PI/2,0,0);gb.scale.set(1,depth*.9,1);gb.position.set(0,H+.4,-depth/2);gb.castShadow=true;}
    out.push({g,x:x+w/2,w,H});si++;x+=w}
  return out}
export function window3(g,x,y,z,{w=.6,h=1,seed=1,shop=false,lit=0}={}){const r=rng(seed);const fr=flat('#f2ede2',{rough:.7});
  const glass=new THREE.MeshStandardMaterial({color:shop?'#9fc4d8':'#86aac4',roughness:.15,metalness:.1,emissive:new THREE.Color('#ffd9a0'),emissiveIntensity:lit});
  put(g,rbox(w,h,.04,glass,.01),x,y,z);
  put(g,rbox(w+.12,.08,.1,fr,.015),x,y+h/2+.04,z+.02);put(g,rbox(w+.16,.07,.14,fr,.015),x,y-h/2-.03,z+.03);
  for(const sd of [-1,1])put(g,rbox(.05,h,.07,fr,.01),x+sd*w/2,y,z+.01);
  put(g,rbox(.03,h,.05,fr,.008),x,y,z+.02);put(g,rbox(w,.03,.05,fr,.008),x,y+(shop?.15:.05),z+.02);
  if(!shop&&r()<.6){const cur=flat(['#e9dcc0','#d98b6a','#c4d4a8'][Math.floor(r()*3)],{rough:.9});put(g,rbox(w*.32,h*.85,.02,cur,.005),x-w*.33,y,z+.025)}}

// ---------- Komparsen (namenlose Blobs, gedeckte Farben, ohne Requisit) ----------
// Leichte 3D-Blobs mit dunkelbrauner Kontur, Strichbeinen; Wippen phasenversetzt (nie synchron). Gesicht nur als zwei Punktaugen,
// meist von hinten gesehen. update(t) im apply() des Sets aufrufen.
const EXTRA_COLS=['#7f9a8c','#a08a74','#8c86a6','#b09070','#6f8fa8','#a6787a','#8aa07a','#9a9a8a','#b0a080','#7a8aa0'];
// 2D-Komparsen im Zielbild-Stil (gleiche Zeichnung wie die Hauptfiguren, style 'target'): vorgerenderte Varianten als Billboards,
// die sich pro Bild zur Kamera drehen. Gleiche Schnittstelle wie die 3D-Menge (g, body, legs, update).
const FLAT_CACHE=new Map();
function flatTex(key,cast,pose){if(FLAT_CACHE.has(key))return FLAT_CACHE.get(key);
  const big=document.createElement('canvas');big.width=CW;big.height=CH;drawChar(big.getContext('2d'),{cast,pose:POSES[pose]||POSES.stand,t:0,light:.6,face:cast.face||{}});
  const c=document.createElement('canvas');c.width=CW/2;c.height=CH/2;c.getContext('2d').drawImage(big,0,0,c.width,c.height);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;FLAT_CACHE.set(key,t);return t}
const NECK=['#b03a2e','#2f4f7f','#7a5a2e','#3f6f4f','#8a2f5f'];
const OUT_TOWN=[{w:3,hat:{type:'bowler',color:'#3a2f28'},ex:{bowtie:'#2b2b33'}},{w:2,hat:{type:'tophat',color:'#2f2f38',band:'#7a5a40'},ex:{bowtie:'#8b2d24'}},
  {w:2,hat:{type:'flower',color:'#e9d8b0',band:'#7d4fc9',flower:'#ff6f91'}},{w:1,hat:{type:'bow',color:'#d9485f'}},{w:2,ex:{neckerchief:'#b03a2e'}},{w:2,hat:{type:'flatcap',color:'#5a5248'},ex:{neckerchief:'#2f4f7f'}},{w:2,scarf:true}];
const OUT_WORK=[{w:5,hat:{type:'flatcap',color:'#4f473e'},ex:{neckerchief:'#b03a2e'}},{w:3,hat:{type:'flatcap',color:'#3d4650'},ex:{neckerchief:'#7a5a2e'}},{w:2,hat:{type:'bowler',color:'#3a2f28'},ex:{neckerchief:'#2f4f7f'}}];
const OUT_GUEST=[{w:3,ex:{bowtie:'#2b2b33'}},{w:2,ex:{bowtie:'#8b2d24'}},{w:2,hat:{type:'flower',color:'#e9d8b0',band:'#7d4fc9',flower:'#ff6f91'}},{w:2,hat:{type:'bow',color:'#d9485f'}},{w:1,scarf:true}];
const FLAT_COLS=['#e07a5f','#8c7fd0','#5fa8d3','#e8b04b','#7fb069','#d4848f','#6c8ea0','#c98c5a','#9a7fb0','#5fb3a0'];
function crowdFlat(G,spots,{seed=31,hats=.35,scale=1,zoff=0,kind='town'}={}){const r=rng(seed);const list=[];
  const FY=1860,w=CW/PPM,h=CH/PPM;const geo=new THREE.PlaneGeometry(w,h);geo.translate(0,h/2-(CH-FY)/PPM,0);
  const HATS=[{type:'tophat',color:'#3b3f47',band:'#7a5a40'},{type:'bowler',color:'#5a4a3a'},{type:'tophat',color:'#4a3a50',band:'#c9342b'},{type:'bowler',color:'#2f3a2f'}];
  const POSE=['stand','stand','hip','talk','stand','think'];
  for(const sp of spots){const [x,z,ry=null,opt={}]=sp;const ci=Math.floor(r()*FLAT_COLS.length);const col=opt.col||FLAT_COLS[ci];const s=(opt.s||1)*scale*(.9+r()*.2);
    const hi=r()<hats&&!opt.noHat?Math.floor(r()*HATS.length):-1;const pi=Math.floor(r()*POSE.length);const bh=.86+r()*.18;
    const FACES=[{brows:'raised',mouth:'smile'},{brows:'raised',mouth:'line'},{brows:'flat',mouth:'line'},{brows:'raised',mouth:'grin'}];const fi=Math.floor(r()*FACES.length);
    let cast={body:'blob',style:'target',sprite:(window.FILM&&window.FILM.spriteCrowd)?'e'+ci:undefined,color:col,legs:.79,blobW:.9,blobH:bh,tuft:hi<0&&r()<.5,hat:hi<0?null:HATS[hi],face:FACES[fi]};
    let oi=-1;if(window.FILM&&window.FILM.spriteCrowd){ // Kleidung passend zur Zeit (Chicago 1861): nicht jeder trägt Schal
      const O=kind==='workers'?OUT_WORK:kind==='guests'?OUT_GUEST:OUT_TOWN;const tot=O.reduce((a,o)=>a+o.w,0);let q=r()*tot;oi=0;while(q>O[oi].w){q-=O[oi].w;oi++}const o=O[oi];
      cast={...cast,sprite:(o.scarf?'e':'n')+ci,hat:o.hat||null,tuft:!o.hat,extras:o.ex||{}}}
    if(window.FILM&&window.FILM.crowdStyle==='stick'){// Strichfiguren-Komparsen (Bike Lanes): Frisur/Mütze/Kleidung variieren, gleiche Zeichnung wie die Hauptfiguren
      const HS=['side','buzz','receding','tuft','bun','pigtails'],HC=['#3a2a22','#1f1a17','#7a4a2a','#c99a4a','#4a3a30'],OF=['shirt','coat','suit','overalls','shirt'];
      cast={color:col,hair:{style:HS[Math.floor(r()*HS.length)],color:HC[Math.floor(r()*HC.length)]},outfit:OF[Math.floor(r()*OF.length)],hat:r()<.2?{type:'cap',color:['#2f3a4a','#b03a2e','#3f6f4f'][Math.floor(r()*3)]}:null,extras:r()<.3?{glasses:true}:{},face:FACES[fi]};oi=99}
    const key=[col,hi,POSE[pi],bh.toFixed(2),cast.tuft,fi,kind,oi,ci,JSON.stringify(cast.hair||''),cast.outfit,JSON.stringify(cast.hat||'')].join('|');
    const m=new THREE.MeshBasicMaterial({map:flatTex(key,cast,POSE[pi]),alphaTest:.5,toneMapped:false});m.userData.blobToneMap=true;
    const g=new THREE.Group();g.position.set(x,opt.y||0,z);g.scale.setScalar(s*.92);G.add(g);
    const body=new THREE.Group();body.position.y=.34;g.add(body);
    const mesh=new THREE.Mesh(geo,m);mesh.position.y=-.34;mesh.position.z=zoff;body.add(mesh); // bewusst ohne noAO: sonst rechnet die AO die Kulisse dahinter und sie scheint durch die Figur
    {const mk=new THREE.Mesh(geo,new THREE.ShaderMaterial({uniforms:{map:{value:m.map}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D map;varying vec2 vUv;void main(){if(texture2D(map,vUv).a<.5)discard;gl_FragColor=vec4(1.);}'}));mk.layers.set(2);mk.userData.noAO=true;mesh.add(mk)} // AO-Maske wie bei den Hauptfiguren: sonst scheint die AO von Dingen dahinter durch
    const shm=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:m.map,alphaTest:.5,colorWrite:false,depthWrite:false}));shm.castShadow=true;shm.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:m.map,alphaTest:.5});shm.position.y=-.34;shm.userData.noAO=true;body.add(shm);
    const face=(o,cam)=>{const wp=new THREE.Vector3();g.getWorldPosition(wp);const cp=new THREE.Vector3();cam.getWorldPosition(cp);const pq=new THREE.Quaternion();g.parent.getWorldQuaternion(pq);
      const yaw=Math.atan2(cp.x-wp.x,cp.z-wp.z)-new THREE.Euler().setFromQuaternion(pq,'YXZ').y;g.rotation.set(0,yaw,0);g.updateMatrixWorld(true)};
    mesh.onBeforeRender=(rd,sc,cam)=>{if(!cam.isOrthographicCamera)face(mesh,cam)};
    list.push({g,body,legs:[],ph:r()*Math.PI*2,sp:1.6+r()*1.4,amp:opt.amp??1,cheer:opt.cheer||0})}
  return {list,update(t,{cheer=0}={}){for(const e of list){const k=Math.sin(t*e.sp+e.ph);const ch=cheer||e.cheer;e.body.position.y=.34+Math.abs(k)*.012*e.amp+(ch?Math.max(0,Math.sin(t*7+e.ph))*.06:0);e.body.rotation.z=k*.03*e.amp+(ch?Math.sin(t*5+e.ph)*.08:0);const q=1+.015*Math.sin(t*e.sp*1.3+e.ph)+(ch?.05*Math.sin(t*7+e.ph):0);e.body.scale.set(1/Math.sqrt(q),q,1)}}}
}
export function crowd(G,spots,{seed=31,ink=0x2b1d16,face=0.0,hats=.35,scale=1,flat=false}={}){if(flat)return crowdFlat(G,spots,{seed,hats,scale,zoff:arguments[2].zoff||0,kind:arguments[2].kind||'town'});const r=rng(seed);const list=[];
  const gm=(()=>{const d=new Uint8Array([120,120,120,255,132,132,132,255,236,236,236,255,255,255,255,255]);const t=new THREE.DataTexture(d,4,1);t.minFilter=t.magFilter=THREE.LinearFilter;t.needsUpdate=true;return t})();
  const prof=[];const BH=.74,w2=BH*.38;for(let i=0;i<=20;i++){const u=i/20,y=BH*u;const k=(1-u)<.62?((1-u)-.62)/.62:((1-u)-.62)/.38;prof.push(new THREE.Vector2(Math.max(.001,w2*Math.sqrt(Math.max(0,1-k*k))),y))}
  const bg=new THREE.LatheGeometry(prof,24);bg.scale(1,1,.86);
  const inkM=new THREE.MeshBasicMaterial({color:ink,side:THREE.BackSide});inkM.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed += normalize(normal)*0.012;')};
  const legM=new THREE.MeshBasicMaterial({color:ink});const legG=new THREE.CylinderGeometry(.011,.011,.34,6);legG.translate(0,.17,0);const shoeG=new THREE.SphereGeometry(.045,10,8);shoeG.scale(1,.6,1.4);
  const eyeT=tex(256,128,(x,W,H)=>{x.clearRect(0,0,W,H);for(const sx of [W*.36,W*.64]){x.fillStyle='#fff';x.beginPath();x.ellipse(sx,H*.5,26,32,0,0,7);x.fill();x.lineWidth=6;x.strokeStyle='#2b1d16';x.stroke();x.fillStyle='#2b1d16';x.beginPath();x.arc(sx,H*.54,11,0,7);x.fill()}});
  const eyeM=new THREE.MeshBasicMaterial({map:eyeT,transparent:true,alphaTest:.5});
  for(const sp of spots){const [x,z,ry=null,opt={}]=sp;const col=opt.col||EXTRA_COLS[Math.floor(r()*EXTRA_COLS.length)];const s=(opt.s||1)*scale*(.88+r()*.24);
    const g=new THREE.Group();g.position.set(x,opt.y||0,z);g.rotation.y=ry==null?r()*Math.PI*2:ry;g.scale.setScalar(s);G.add(g);
    const body=new THREE.Group();body.position.y=.34;g.add(body);
    const bm=new THREE.MeshToonMaterial({color:col,gradientMap:gm});const b=new THREE.Mesh(bg,bm);b.castShadow=true;b.receiveShadow=true;body.add(b);const o=new THREE.Mesh(bg,inkM);o.userData.noAO=true;body.add(o);
    if(opt.face||r()<face){const e=new THREE.Mesh(new THREE.PlaneGeometry(.26,.13),eyeM);e.position.set(0,BH*.64,w2*.86+.012);body.add(e)}
    if(r()<hats&&!opt.noHat){const hc=new THREE.MeshToonMaterial({color:['#3b3f47','#5a4a3a','#2f3a2f','#4a3a50'][Math.floor(r()*4)],gradientMap:gm});
      const brim=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,.012,20),hc);brim.position.y=BH-.005;body.add(brim);const cr=new THREE.Mesh(new THREE.CylinderGeometry(.08,.085,r()<.5?.16:.08,20),hc);cr.position.y=BH+.05;body.add(cr);[brim,cr].forEach(m=>{m.castShadow=true;const oo=new THREE.Mesh(m.geometry,inkM);oo.userData.noAO=true;m.add(oo)})}
    const legs=[-1,1].map(sd=>{const l=new THREE.Mesh(legG,legM);l.position.set(sd*.07,0,0);g.add(l);const sh=new THREE.Mesh(shoeG,legM);sh.position.set(sd*.07,.02,.03);g.add(sh);return l});
    list.push({g,body,legs,ph:r()*Math.PI*2,sp:1.6+r()*1.4,amp:opt.amp??1,cheer:opt.cheer||0})}
  return {list,update(t,{cheer=0}={}){for(const e of list){const k=Math.sin(t*e.sp+e.ph);e.body.position.y=.34+Math.abs(k)*.012*e.amp+(cheer||e.cheer?Math.max(0,Math.sin(t*7+e.ph))*.06:0);e.body.rotation.z=k*.04*e.amp;e.body.rotation.x=Math.sin(t*e.sp*.5+e.ph)*.03}}}
}
