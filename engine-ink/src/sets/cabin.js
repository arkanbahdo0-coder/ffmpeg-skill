// Set: Stellwerk innen. Dominant: Grün/Creme + Holz, Akzent: Rot/Blau/Gelb der Hebel. Fenster nach hinten auf die Gleise.
// Zustände: lev1..lev6 (0 = Grundstellung, 1 = gezogen), keyOut (Schlüssel 4 vom Brett), coins (0..1 Münzen fallen in die Dose),
// chalk (0..1 Tafel sichtbar), shavings (Holzspäne), board ('code'), glowLever (Nummer hervorheben)
import * as THREE from 'three';
import {box,cyl,sph,at,outline,paint,tex,rng,dabs,grime,inkLine,signTex,planeWith,glow,room,wallTex,planksTex,frame,noAO} from '../common.js';
import {godrays,particles} from '../fx.js';
export const R={x0:-2.4,x1:2.4,z0:-2.0,z1:2.3,h:2.9};
export const LEVER_X=i=>-1.5+(i-1)*.6;     // Hebel i (1..6) x-Position
export const LEVER_Z=-1.3;
const WIN={y0:.95,y1:2.35};

export function buildCabin(scene,origin){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(6101);const W=R.x1-R.x0,D=R.z1-R.z0;
  const wm={};const wallMat=k=>wm[k]||(wm[k]=new THREE.MeshStandardMaterial({map:wallTex(k==='B'||k==='F'?W+.3:D,R.h,{B:61,L:62,R:63,F:64}[k],{top:'#efe2c2',bottom:'#2f6a58',band:.9,bricks:false,pattern:'stripes',P:220}),roughness:.85}));
  const floorMat=new THREE.MeshStandardMaterial({map:planksTex(W,D,65,{base:'#9a6a3e',pw:.16}),roughness:.6});
  const ceilMat=new THREE.MeshStandardMaterial({map:planksTex(W,D,66,{base:'#c9a274',pw:.2}),roughness:.8});
  room(G,R,{wallMat,floorMat,ceilMat,holes:{B:[{a0:-2.25,a1:-.08,y0:WIN.y0,y1:WIN.y1},{a0:.08,a1:2.25,y0:WIN.y0,y1:WIN.y1}],L:[{a0:-1.6,a1:.4,y0:WIN.y0,y1:WIN.y1}],R:[{a0:1.0,a1:1.9,y0:0,y1:2.1}]}});
  // Fensterrahmen + Sprossen
  const fr=paint('#efe6d2',{seed:67,rough:.5});
  for(const [a0,a1] of [[-2.25,-.08],[.08,2.25]]){for(const yy of [WIN.y0,WIN.y1,(WIN.y0+WIN.y1)/2]){const b=box(a1-a0,.06,.12,fr,{bevel:.015});at(b,(a0+a1)/2,yy,R.z0+.02);G.add(b)}
    for(let k=0;k<=3;k++){const b=box(.06,WIN.y1-WIN.y0,.12,fr,{bevel:.015});at(b,a0+(a1-a0)*k/3,(WIN.y0+WIN.y1)/2,R.z0+.02);G.add(b)}}
  const sill=box(W,.08,.35,planksMat(),{bevel:.02});at(sill,0,WIN.y0-.04,R.z0+.18);G.add(sill);
  // Außenansicht hinter den Fenstern: gemalte Gleise, Felsen, Himmel
  const outT=tex(2048,1024,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h*.55);g.addColorStop(0,'#3f82e6');g.addColorStop(1,'#cfe4ff');x.fillStyle=g;x.fillRect(0,0,w,h*.55);
    const rr=rng(68);x.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<7;i++){const cx=rr()*w,cy=h*(.08+rr()*.2);for(let k=0;k<5;k++){x.beginPath();x.ellipse(cx+(rr()-.5)*160,cy+(rr()-.5)*30,70+rr()*60,24+rr()*16,0,0,7);x.fill()}}
    for(let i=0;i<9;i++){const bx=rr()*w,bw=120+rr()*260,bh=h*(.18+rr()*.22);x.fillStyle=['#c4643f','#b8573a','#d27a4e'][i%3];x.beginPath();x.moveTo(bx-bw*.6,h*.56);x.lineTo(bx-bw*.45,h*.56-bh);x.lineTo(bx+bw*.45,h*.56-bh*(.9+rr()*.15));x.lineTo(bx+bw*.6,h*.56);x.fill();
      x.strokeStyle='rgba(90,30,20,.35)';x.lineWidth=3;for(let k=0;k<8;k++){const yy=h*.56-bh*rr();x.beginPath();x.moveTo(bx-bw*.45,yy);x.lineTo(bx+bw*.45,yy+(rr()-.5)*6);x.stroke()}}
    x.fillStyle='#d4a46a';x.fillRect(0,h*.55,w,h*.45);dabs(x,0,h*.55,w,h*.45,'#d4a46a',600,rr,[.05,.12]);
    // Gleise in Perspektive (3 Stränge auseinander)
    x.strokeStyle='#5a4a40';x.lineWidth=10;for(const [x0,x1] of [[.18,.42],[.5,.5],[.82,.58]]){x.beginPath();x.moveTo(w*x0-30,h);x.lineTo(w*x1-6,h*.6);x.stroke();x.beginPath();x.moveTo(w*x0+30,h);x.lineTo(w*x1+6,h*.6);x.stroke()}
    x.fillStyle='#6b4a30';for(let k=0;k<14;k++){const yy=h*(.62+k*.028);x.fillRect(w*.08,yy,w*.84,3+k*.5)}
    // Formsignal
    x.fillStyle='#e8e2d6';x.fillRect(w*.7,h*.22,10,h*.4);x.fillStyle='#c9342b';x.fillRect(w*.7-110,h*.24,110,22);x.strokeStyle='#231a17';x.lineWidth=4;x.strokeRect(w*.7-110,h*.24,110,22)});
  const outM=new THREE.MeshBasicMaterial({map:outT,color:new THREE.Color(.62,.66,.72)});const out=new THREE.Mesh(new THREE.PlaneGeometry(16,8),outM);out.position.set(0,1.4,R.z0-5);out.userData.noAO=true;G.add(out);
  const outL=out.clone();outL.position.set(R.x0-5,1.4,0);outL.rotation.y=Math.PI/2;G.add(outL);
  // ---- Hebelrahmen ----
  const iron=paint('#2b2e33',{seed:69,rough:.45,metal:.35});
  const fbase=box(4.0,.3,.55,iron,{bevel:.04});at(fbase,0,.15,LEVER_Z);G.add(fbase);
  const quad=box(4.0,.1,.25,paint('#9aa0a8',{seed:70,metal:.4,rough:.35}),{bevel:.02});at(quad,0,.34,LEVER_Z);G.add(quad);
  const LC=['#c9342b','#c9342b','#2f5fd0','#231a17','#e0b030','#c9342b'];const levers=[];
  for(let i=1;i<=6;i++){const piv=new THREE.Group();const rod=box(.07,1.25,.07,paint(LC[i-1],{seed:71+i,rough:.45,metal:.2}),{bevel:.012});rod.position.y=.62;piv.add(outline(rod,1.08,.9));
    const grip=cyl(.045,.045,.22,paint('#d8d2c4',{seed:78,metal:.6,rough:.25}),12);grip.position.y=1.28;piv.add(grip);
    const latch=box(.04,.5,.05,paint('#9aa0a8',{seed:70}),{bevel:.01});latch.position.set(0,.95,.06);piv.add(latch);
    at(piv,LEVER_X(i),.3,LEVER_Z);G.add(piv);levers.push(piv);
    // Nummernschild vorn am Rahmen + groß über dem Hebel
    const nT=signTex([[String(i),220,.55,800,'#231a17']],{bg:'#f4efe6',fg:'#231a17',w:300,h:300,accent:null,seed:80+i,border:LC[i-1]});
    const np=planeWith(nT,.26,.26,{rough:.6});np.position.set(LEVER_X(i),.24,LEVER_Z+.285);G.add(np);
    }
  // Gleisplan-Tafel über den Fenstern (Grafik im Raum)
  const diaT=tex(1600,300,(x,w,h)=>{x.fillStyle='#1d2b45';x.fillRect(0,0,w,h);dabs(x,0,0,w,h,'#1d2b45',200,rng(86));x.strokeStyle='#f4efe6';x.lineWidth=10;x.lineCap='round';
    x.beginPath();x.moveTo(60,150);x.lineTo(w-60,150);x.stroke();x.beginPath();x.moveTo(600,150);x.quadraticCurveTo(820,150,950,70);x.lineTo(w-60,70);x.stroke();x.beginPath();x.moveTo(800,150);x.quadraticCurveTo(1000,150,1100,235);x.lineTo(w-60,235);x.stroke();
    x.font='800 70px Poppins';x.fillStyle='#f2c230';x.textAlign='center';x.textBaseline='middle';x.fillText('1',w-110,118);x.fillText('2',w-110,38+0);x.fillText('3',w-110,205);
    x.fillStyle='#ff5a4a';for(const [px,py] of [[600,150],[800,150]]){x.beginPath();x.arc(px,py,16,0,7);x.fill()}x.fillStyle='#f4efe6';x.font='700 44px Poppins';x.textAlign='left';x.fillText('UITENHAGE JUNCTION',70,60)});
  const dia=planeWith(diaT,3.6,.62,{rough:.7});dia.position.set(0,2.6,R.z0+.03);dia.scale.set(.92,.92,1);G.add(dia);
  // Pfeifcode-Tafel (rechte Wand)
  const chT=tex(1000,1200,(x,w,h)=>{x.fillStyle='#22382e';x.fillRect(0,0,w,h);dabs(x,0,0,w,h,'#22382e',500,rng(87),[.05,.12]);x.strokeStyle='#8a5a33';x.lineWidth=40;x.strokeRect(0,0,w,h);
    x.fillStyle='#f4f1e6';x.font='800 96px Poppins';x.textAlign='center';x.fillText('WHISTLE CODE',w/2,150);x.fillRect(120,185,w-240,8);
    const rows=[[1,'TRACK 1'],[2,'TRACK 2'],[3,'TRACK 3'],[4,'KEY']];rows.forEach(([n,t],i)=>{const y=330+i*215;for(let k=0;k<n;k++){x.beginPath();x.arc(150+k*80,y,30,0,7);x.fill()}
      x.font='800 92px Poppins';x.textAlign='left';x.fillStyle=i===3?'#f2c230':'#f4f1e6';x.fillText('→ '+t,480,y+32);x.fillStyle='#f4f1e6'});
    x.globalAlpha=.25;for(let i=0;i<300;i++){x.fillRect((i*137)%w,(i*71)%h,2,2)}x.globalAlpha=1});
  const chalk=planeWith(chT,1.25,1.5,{rough:.9});chalk.position.set(R.x1-.045,1.65,-.55);chalk.rotation.y=-Math.PI/2;G.add(chalk);
  const chF=box(.05,1.58,1.33,planksMat(),{bevel:.01});at(chF,R.x1-.01,1.65,-.55);G.add(chF);
  // Schlüsselbrett (linke Wand) mit 4 Messingschlüsseln
  const kb=box(.04,.5,.9,planksMat(),{bevel:.01});at(kb,R.x0+.03,1.6,1.1);G.add(kb);const keys=[];
  for(let i=0;i<4;i++){const kg=new THREE.Group();const ring=new THREE.Mesh(new THREE.TorusGeometry(.04,.012,8,16),paint('#e0b04a',{seed:88,metal:.6,rough:.25}));kg.add(ring);
    const sh=box(.016,.16,.016,paint('#e0b04a',{seed:88,metal:.6,rough:.25}),{bevel:.004});sh.position.y=-.11;kg.add(sh);const tag=planeWith(signTex([[String(i+1),200,.55]],{bg:'#f4efe6',fg:'#231a17',w:200,h:200,accent:null,seed:89}),.07,.07);tag.position.set(.0,-.05,.02);kg.add(tag);
    at(kg,R.x0+.07,1.72,.8+i*.2,Math.PI/2);G.add(kg);keys.push(kg)}
  // Blockinstrumente + Glocke auf Bord über den Hebeln (vor dem Fenster liegt nichts im Weg)
  const shelf=box(4.2,.05,.3,planksMat(),{bevel:.01});at(shelf,0,WIN.y0-.02,R.z0+.32);G.add(shelf);
  for(const bx of [-1.6,-.2,1.3]){const ib=box(.36,.42,.22,paint('#6b4228',{seed:90,rough:.5}),{bevel:.03});at(ib,bx,WIN.y0+.22,R.z0+.3);G.add(ib);const dial=new THREE.Mesh(new THREE.CircleGeometry(.11,24),new THREE.MeshStandardMaterial({map:tex(128,128,(x)=>{x.fillStyle='#f4efe6';x.fillRect(0,0,128,128);x.fillStyle='#c9342b';x.fillRect(20,56,50,16);x.fillStyle='#231a17';x.font='700 22px Poppins';x.fillText('LINE CLEAR',8,110)}),roughness:.5}));dial.position.set(bx,WIN.y0+.25,R.z0+.415);G.add(dial)}
  const bell=sph(.11,paint('#e0b04a',{seed:91,metal:.6,rough:.25}));bell.scale.y=.7;at(bell,.55,WIN.y0+.12,R.z0+.3);G.add(outline(bell,1.06,.85));
  // Schreibpult mit Dienstbuch, Tintenfass, Öllampe, Münzdose
  const desk=box(1.1,.08,.6,planksMat(),{bevel:.02});at(desk,1.6,.95,.8);G.add(desk);for(const [dx,dz] of [[-.5,-.25],[.5,-.25],[-.5,.25],[.5,.25]]){const l=box(.05,.92,.05,planksMat(),{bevel:.01});at(l,1.6+dx,.47,.8+dz);G.add(l)}
  const book=box(.42,.05,.3,paint('#7a2f2f',{seed:92}),{bevel:.01});at(book,1.45,1.01,.8,.2);G.add(book);const pg=planeWith(tex(256,190,(x,w,h)=>{x.fillStyle='#f6efdc';x.fillRect(0,0,w,h);x.fillStyle='#4a3a30';for(let i=0;i<9;i++)x.fillRect(16,14+i*19,w-40-(i*31%60),3)}),.38,.27);pg.rotation.x=-Math.PI/2;pg.rotation.z=.2;pg.position.set(1.45,1.04,.8);G.add(pg);
  const lampB=cyl(.07,.09,.12,paint('#e0b04a',{seed:93,metal:.6}),12);at(lampB,1.95,1.05,.62);G.add(lampB);const lampG=sph(.08,glow('#ffd59a',2));lampG.userData.noAO=true;at(lampG,1.95,1.2,.62);G.add(lampG);
  const tin=cyl(.1,.1,.14,paint('#9aa0a8',{seed:94,metal:.5,rough:.35}),18,{open:true});tin.material.side=THREE.DoubleSide;at(tin,1.25,1.06,.62);G.add(outline(tin,1.05,.9,{boil:false}));
  const coins=[];const coinM=paint('#e6c04a',{seed:95,metal:.6,rough:.25});for(let i=0;i<5;i++){const c=cyl(.06,.06,.012,coinM,20);G.add(c);coins.push(c)}
  const coinT=signTex([['20',150,.55,800,'#231a17']],{bg:'#e6c04a',fg:'#231a17',w:256,h:256,accent:null,seed:96});const coinFace=new THREE.Mesh(new THREE.CircleGeometry(.06,24),new THREE.MeshStandardMaterial({map:coinT,roughness:.3,metalness:.4}));G.add(coinFace);
  // Ofen mit Kessel, Uhr, Kalender, Ersatz-Holzbein, Späne, Hocker, Rollbrett
  const stove=cyl(.25,.28,.8,iron,16);at(stove,-1.95,.4,1.7);G.add(stove);const pipe=cyl(.07,.07,2.1,iron,10);at(pipe,-1.95,1.85,1.7);G.add(pipe);const ket=sph(.16,paint('#2f6a58',{seed:97,rough:.4}));ket.scale.y=.8;at(ket,-1.95,.92,1.7);G.add(ket);
  const glowF=sph(.06,glow('#ff8a3a',3));glowF.userData.noAO=true;at(glowF,-1.95,.35,1.95);G.add(glowF);
  const clockT=tex(256,256,(x)=>{x.fillStyle='#f4efe6';x.beginPath();x.arc(128,128,124,0,7);x.fill();x.strokeStyle='#231a17';x.lineWidth=10;x.stroke();x.fillStyle='#231a17';x.font='700 30px Poppins';x.textAlign='center';x.textBaseline='middle';
    for(let i=1;i<=12;i++){const a=i/12*Math.PI*2-Math.PI/2;x.fillText(String(i),128+Math.cos(a)*92,128+Math.sin(a)*92)}x.lineWidth=8;x.beginPath();x.moveTo(128,128);x.lineTo(128,60);x.moveTo(128,128);x.lineTo(180,140);x.stroke()});
  const clock=new THREE.Mesh(new THREE.CircleGeometry(.22,32),new THREE.MeshStandardMaterial({map:clockT,roughness:.5}));clock.position.set(-1.1,2.45,R.z1-.03);clock.rotation.y=Math.PI;G.add(clock);
  const calT=signTex([['1884',120,.35,800,'#c9342b'],['MARCH',70,.68,700,'#231a17']],{bg:'#f6efdc',fg:'#231a17',w:360,h:440,accent:null,seed:98});const cal=planeWith(calT,.36,.44);cal.position.set(R.x0+.03,1.75,-.6);cal.rotation.y=Math.PI/2;G.add(cal);
  const peg=new THREE.Group();const pg1=cyl(.05,.03,.75,paint('#c08a52',{seed:99}),10);pg1.position.y=.38;peg.add(pg1);const cup=cyl(.1,.07,.18,paint('#8a5a33',{seed:100}),12);cup.position.y=.82;peg.add(cup);at(peg,-1.5,0,.7,0,0,.25);G.add(outline(peg,1.08,.8,{boil:false}));
  const shav=new THREE.Group();for(let i=0;i<40;i++){const s=new THREE.Mesh(new THREE.TorusGeometry(.03+r()*.02,.006,4,8,Math.PI*1.3),paint('#e0b47a',{seed:101}));at(s,-1.0+(r()-.5)*.9,.01,1.0+(r()-.5)*.7,r()*3,Math.PI/2);shav.add(s)}G.add(shav);
  const stool=new THREE.Group();const ss=cyl(.22,.22,.06,planksMat(),16);ss.position.y=.5;stool.add(ss);for(let i=0;i<3;i++){const a=i/3*Math.PI*2;const l=cyl(.025,.025,.5,planksMat(),6);l.position.set(Math.cos(a)*.14,.25,Math.sin(a)*.14);stool.add(l)}at(stool,-1.0,0,1.25);G.add(stool);
  // Dachbalken
  for(const x of [-1.5,0,1.5]){const b=box(.14,.14,D,planksMat(),{bevel:.02});at(b,x,R.h-.07,(R.z0+R.z1)/2);G.add(b)}
  // Sonne durchs Rückfenster (Schatten fallen zur Kamera)
  const toSun=new THREE.Vector3(.25,.7,-1).normalize();
  const corners=[[-2.2,WIN.y0],[2.2,WIN.y0],[2.2,WIN.y1],[-2.2,WIN.y1]].map(([x,y])=>new THREE.Vector3(x,y,R.z0));
  const rays=godrays(G,corners,toSun.clone().negate(),{opacity:.09,len:3.6});
  const dust=particles(G,{min:new THREE.Vector3(-2,.4,-1.8),max:new THREE.Vector3(2,2.5,1),n:90,size:.005,color:[1.1,1,.85],opacity:.3,seed:102});
  return {G,R,origin,levers,
    lighting:{'day-interior-window':{toLight:[.25,.7,-1],center:[0,1,-.3],extent:3.6,fillPos:[0,2.4,1.8]}},
    apply(o,t,preset,cam,lt){levers.forEach((l,i)=>{const v=o['lev'+(i+1)]||0;l.rotation.x=.32-v*.78});
      keys[3].visible=!o.keyOut;chalk.visible=true;shav.visible=o.shavings!==false;peg.visible=o.peg!==false;
      const c=o.coins??-1;coins.forEach((m,i)=>{const k=Math.max(0,Math.min(1,c*5-i));const y=1.4-k*(1.4-(1.0+.014*i));m.position.set(1.25+(i%2)*.01,k>=1?.995+.014*i:y,.62);m.rotation.x=k>=1?0:(1-k)*3;m.visible=c>=0&&c*5>i});
      const top=coins.filter(m=>m.visible).pop();coinFace.visible=!!top&&c>=.98;if(top){coinFace.position.copy(top.position);coinFace.position.y+=.008;coinFace.rotation.x=-Math.PI/2}
      rays.update(t);dust.update(t)}};
}
let _pm=null;function planksMat(){return _pm||(_pm=new THREE.MeshStandardMaterial({map:planksTex(2,2,103,{base:'#8a5a33',pw:.14}),roughness:.8}))}
