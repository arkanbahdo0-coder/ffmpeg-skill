// Set: Hochbahnsteig MAPLE ST (Train Seat, Heimat-Set). Dominant: Türkis-Dach + Rot-Säulen, Akzent: Gelb (Kante, Schilder), warme Hängelampen.
// Blick nach -z: eigener Bahnsteig (y 0) → Gleisbett (2 Gleise) → Gegenbahnsteig mit Wand → Ferne = opts.bg (KI-Horizont) oder gemalter Platzhalter.
// Zustände: day (Kalenderblatt, Standard 300), trainX (Zug auf Gleis 1, x der Zugmitte; >40 = weg), train2X (Gleis 2), clock ('8:05')
import * as THREE from 'three';
import {box,cyl,at,outline,paint,tex,rng,dabs,planeWith} from '../common.js';
const INK='#1c1614';
const ol=(G,m,s=1.03)=>{G.add(outline(m,s,.92,{boil:false}));return m};
function live(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
  let key=null;return {t,set(k,...a){if(k===key)return;key=k;const x=c.getContext('2d');x.clearRect(0,0,w,h);draw(x,w,h,...a);t.needsUpdate=true}}}
function sign(x,w,h,txt,{bg='#fffaf0',fg=INK,size=.42,bd=INK}={}){x.fillStyle=bg;x.fillRect(0,0,w,h);x.strokeStyle=bd;x.lineWidth=Math.max(8,h*.06);x.strokeRect(x.lineWidth/2,x.lineWidth/2,w-x.lineWidth,h-x.lineWidth);
  x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';const L=txt.split('\n');x.font=`800 ${h*size/Math.max(1,L.length*.8)}px Poppins`;L.forEach((s,i)=>x.fillText(s,w/2,h/2+(i-(L.length-1)/2)*h*size*1.05/Math.max(1,L.length*.8)))}
export const P={x0:-8,x1:8,edge:-1.2,back:6,roof:3.3,bed:-1.1,t1:-2.05,t2:-3.75,far:-4.6,wall:-7.2};

// Zug (wiederverwendbar): Länge L entlang x, Mitte im Ursprung, Boden y=0
export function makeTrain(r,{L=15,col='#2fb5a6',stripe='#e8262b'}={}){
  const T=new THREE.Group();const body=new THREE.MeshStandardMaterial({roughness:.45,metalness:.1,map:tex(2048,512,(c,w,h)=>{c.fillStyle=col;c.fillRect(0,0,w,h);dabs(c,0,0,w,h,col,500,rng(9100));
    c.strokeStyle='rgba(28,22,20,.85)';c.lineWidth=9;for(let x=0;x<w;x+=128){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke()}c.beginPath();c.moveTo(0,h*.3);c.lineTo(w,h*.3);c.stroke();
    c.fillStyle='rgba(28,22,20,.8)';for(let x=10;x<w;x+=32)for(const y of [h*.27,h*.33,h*.93]){c.beginPath();c.arc(x,y,3.5,0,7);c.fill()}
    c.fillStyle='rgba(255,255,255,.18)';c.fillRect(0,h*.06,w,10)})});
  const hull=box(L,2.7,2.8,body,{bevel:.18});hull.position.y=1.55;T.add(hull);ol(T,hull,1.01);
  const st=box(L+.02,.22,2.82,paint(stripe,{seed:9102}),{bevel:.02});st.position.y=1.05;T.add(st);
  const roof=box(L-.4,.25,2.4,paint('#c9ccd6',{seed:9103,metal:.4}),{bevel:.08});roof.position.y=3.0;T.add(roof);ol(T,roof,1.01);
  const winT=tex(512,256,(c,w,h)=>{c.fillStyle='#bfe7ff';c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.moveTo(40,0);c.lineTo(140,0);c.lineTo(60,h);c.lineTo(0,h);c.fill();
    const pc=['#e8262b','#7a3fb0','#ffd21f','#3d8f4a'];for(let i=0;i<4;i++){const cx=90+i*110;c.fillStyle=pc[i];c.fillRect(cx-38,h*.72,76,h*.3);c.fillStyle='#e8b48a';c.beginPath();c.arc(cx,h*.6,30,0,7);c.fill();c.strokeStyle=INK;c.lineWidth=6;c.stroke();c.fillStyle=INK;c.beginPath();c.arc(cx-10,h*.6,4,0,7);c.arc(cx+10,h*.6,4,0,7);c.fill()}
    c.strokeStyle='#5a5f70';c.lineWidth=6;c.beginPath();c.moveTo(0,40);c.lineTo(w,40);c.stroke();for(let x=50;x<w;x+=70){c.beginPath();c.moveTo(x,40);c.lineTo(x,80);c.stroke();c.beginPath();c.arc(x,92,12,0,7);c.stroke()}c.strokeStyle=INK;c.lineWidth=18;c.strokeRect(9,9,w-18,h-18)});
  const doorT=tex(256,512,(c,w,h)=>{c.fillStyle='#e9e4d8';c.fillRect(0,0,w,h);c.fillStyle='#bfe7ff';c.fillRect(30,40,w-60,h*.42);c.strokeStyle=INK;c.lineWidth=12;c.strokeRect(30,40,w-60,h*.42);
    c.strokeRect(6,6,w-12,h-12);c.beginPath();c.moveTo(w/2,0);c.lineTo(w/2,h);c.stroke();c.fillStyle='#ffe14a';c.fillRect(20,h-40,w-40,22)});
  const openT=tex(256,420,(c,w,h)=>{c.fillStyle='#3a2f2a';c.fillRect(0,0,w,h);c.fillStyle='#d8322f';c.fillRect(0,h*.58,w,h*.12);c.fillStyle='#2fb5a6';c.fillRect(0,h*.45,w,h*.13);c.fillStyle='#ffd21f';c.fillRect(w*.45,0,20,h);c.strokeStyle='#ffd21f';c.lineWidth=16;c.strokeRect(8,8,w-16,h-16)});
  T.userData.open=[];T.userData.doorX=[];
  for(let i=0;i<Math.floor(L/2.5);i++){const x=-L/2+1.3+i*2.5;const isDoor=i%3===1;
    const p=planeWith(isDoor?doorT:winT,isDoor?1.3:1.9,isDoor?2.2:1.0);p.position.set(x,isDoor?1.3:2.1,isDoor?1.425:1.41);T.add(p);
    if(isDoor){const o=planeWith(openT,1.3,2.2);o.position.set(x,1.3,1.435);o.visible=false;T.add(o);T.userData.open.push(o);T.userData.doorX.push(x)}}
  for(const s of [-1,1]){const f=planeWith(tex(256,256,(c,w,h)=>{c.fillStyle='#bfe7ff';c.fillRect(0,0,w,h);c.strokeStyle=INK;c.lineWidth=16;c.strokeRect(8,8,w-16,h-16);c.fillStyle='#ffe14a';c.font='800 120px Poppins';c.textAlign='center';c.fillText('7',w/2,h*.62)}),1.6,1.1);
    f.position.set(s*(L/2+.01),2.0,0);f.rotation.y=s*Math.PI/2;T.add(f)}
  for(const x of [-L/2+2,L/2-2])for(const z of [-.9,.9]){const w=cyl(.36,.36,.2,paint(INK,{seed:9104}),16);w.rotation.x=Math.PI/2;w.position.set(x,.32,z*1.3);T.add(w)}
  return T}

export function buildPlatform(scene,origin,opts={}){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(9001);const W=P.x1-P.x0;
  // ---- Ferne (KI-Horizont oder Platzhalter-Skyline) ----
  let farT;if(opts.bg&&opts.bg.url){farT=new THREE.TextureLoader().load(opts.bg.url);farT.colorSpace=THREE.SRGBColorSpace}
  else farT=tex(1024,1820,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h*.6);g.addColorStop(0,'#3d86e8');g.addColorStop(1,'#ffd49a');c.fillStyle=g;c.fillRect(0,0,w,h);
    c.fillStyle='#ffe9a8';c.beginPath();c.arc(w*.72,h*.38,80,0,7);c.fill();
    const rr=rng(9002);let x0=0;while(x0<w){const bw=60+rr()*120,bh=h*(.12+rr()*.22),y0=h*.6-bh;c.fillStyle=['#e58a5c','#c76a6a','#8a6fb8','#d99a4e'][Math.floor(rr()*4)];c.fillRect(x0,y0,bw,h);
      c.strokeStyle='#2a1d1a';c.lineWidth=6;c.strokeRect(x0,y0,bw,h);c.fillStyle='#ffe7a6';for(let yy=y0+20;yy<h*.62;yy+=40)for(let xx=x0+12;xx<x0+bw-16;xx+=30)c.fillRect(xx,yy,12,18);x0+=bw+4}
    c.fillStyle='#3d8f4a';c.fillRect(0,h*.6,w,h*.4)});
  const FW=46,FH=FW*1672/941;const far=new THREE.Mesh(new THREE.PlaneGeometry(FW,FH),new THREE.MeshBasicMaterial({map:farT,toneMapped:false,fog:false}));
  far.position.set(0,1.6-.22*FH+FH/2,-34);far.userData.noAO=true;G.add(far);
  const far2=far.clone();far2.position.z=34;far2.rotation.y=Math.PI;G.add(far2);   // Gegenblick vom Gegenbahnsteig
  // ---- eigener Bahnsteig: Fliesen + gelbe Noppen-Kante + weiße Linie ----
  const pd=P.back-P.edge;
  const tileT=(d)=>tex(1600,Math.round(1600*d/W),(c,w,h)=>{const n=32,q=w/n;for(let i=0;i<n;i++)for(let j=0;j*q<h;j++){c.fillStyle=(i+j)%2?'#c9b48f':'#d8c6a2';c.fillRect(i*q,j*q,q,q);
      c.strokeStyle='rgba(40,30,25,.5)';c.lineWidth=3;c.strokeRect(i*q,j*q,q,q)}dabs(c,0,0,w,h,'#c9b48f',700,rng(9003));
    c.fillStyle='#ffd21f';c.fillRect(0,0,w,q*1.1);c.fillStyle='rgba(120,90,0,.55)';for(let i=8;i<w;i+=18)for(let j=8;j<q*1.05;j+=18){c.beginPath();c.arc(i,j,4.5,0,7);c.fill()}
    c.fillStyle='#fffaf0';c.fillRect(0,q*1.3,w,8)});
  const floorT=tileT(pd);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(W,pd),new THREE.MeshStandardMaterial({map:floorT,roughness:.9}));floor.rotation.x=-Math.PI/2;floor.position.set(0,0,(P.edge+P.back)/2);floor.receiveShadow=true;G.add(floor);
  // Bahnsteigkante (Stirnseite zum Gleis)
  const lip=box(W,1.1,.3,paint('#9aa0ad',{seed:9004}),{bevel:.03});at(lip,0,-.55,P.edge-.15);G.add(lip);ol(G,lip,1.005);
  // ---- Gleisbett: Schotter, Schwellen, Schienen ----
  const bedT=tex(1024,256,(c,w,h)=>{c.fillStyle='#6b6258';c.fillRect(0,0,w,h);const rr=rng(9005);for(let i=0;i<2600;i++){c.fillStyle=['#8a8076','#544c44','#a09284','#3e3832'][Math.floor(rr()*4)];c.beginPath();c.arc(rr()*w,rr()*h,1.5+rr()*3.5,0,7);c.fill()}},{repeat:[4,1]});
  const bed=new THREE.Mesh(new THREE.PlaneGeometry(W,P.edge-P.far),new THREE.MeshStandardMaterial({map:bedT,roughness:1}));bed.rotation.x=-Math.PI/2;bed.position.set(0,P.bed,(P.edge+P.far)/2);bed.receiveShadow=true;G.add(bed);
  const sleeperM=paint('#6b4228',{seed:9006}),railM=paint('#c9ccd6',{seed:9007,metal:.7,rough:.3});
  for(const tz of [P.t1,P.t2]){for(let x=P.x0+.3;x<P.x1;x+=.62)G.add(at(box(.22,.1,2.3,sleeperM,{bevel:.02,cast:false}),x,P.bed+.05,tz));
    for(const dz of [-.72,.72]){const rl=box(W,.12,.08,railM,{bevel:.01,cast:false});at(rl,0,P.bed+.16,tz+dz);G.add(rl);ol(G,rl,1.01)}}
  // ---- Gegenbahnsteig + Wand mit Fliesen, Bank, Schild ----
  const fp=box(W,1.1,P.far-P.wall,paint('#d8c6a2',{seed:9008}),{bevel:.03});at(fp,0,-.55,(P.far+P.wall)/2);G.add(fp);ol(G,fp,1.004);
  // Fliesen + gelbe Kante auch auf dem Gegenbahnsteig (Kante zeigt zum Gleis = +z)
  {const d=P.far-P.wall,f=new THREE.Mesh(new THREE.PlaneGeometry(W,d),new THREE.MeshStandardMaterial({map:tileT(d),roughness:.9}));f.rotation.set(-Math.PI/2,0,Math.PI);f.position.set(0,.006,(P.far+P.wall)/2);f.receiveShadow=true;G.add(f)}
  const fstrip=box(W,.02,.35,paint('#ffd21f',{seed:9009}),{bevel:.005,cast:false});at(fstrip,0,.01,P.far-.2);G.add(fstrip);
  const wallT=tex(2048,420,(c,w,h)=>{c.fillStyle='#1f8f8a';c.fillRect(0,0,w,h);const q=34;for(let y=0;y<h;y+=q/2)for(let x=(y/(q/2))%2?q/2:0;x<w;x+=q){c.fillStyle=((x+y)/q)%3<1?'#27a39c':'#1f8f8a';c.fillRect(x+1,y+1,q-2,q/2-2)}
    c.fillStyle='#e8262b';c.fillRect(0,h*.62,w,26);c.fillStyle='#fffaf0';c.fillRect(0,h*.62+30,w,8);
    for(let i=0;i<6;i++){const px=120+i*330;c.fillStyle='#fffaf0';c.fillRect(px,40,220,150);c.strokeStyle=INK;c.lineWidth=8;c.strokeRect(px,40,220,150);
      c.fillStyle=['#ffd21f','#e8262b','#7a3fb0','#3fb3a8','#e0713a','#2f4f7a'][i];c.beginPath();c.arc(px+110,100,40,0,7);c.fill();c.fillStyle=INK;c.fillRect(px+30,160,160,10)}});
  const wall=new THREE.Mesh(new THREE.PlaneGeometry(W,2.4),new THREE.MeshStandardMaterial({map:wallT,roughness:.8}));wall.position.set(0,1.2,P.wall);G.add(wall);
  const wcap=box(W,.18,.3,paint('#e8262b',{seed:9010}),{bevel:.03});at(wcap,0,2.45,P.wall);G.add(wcap);ol(G,wcap,1.005);
  for(const bx of [-4.5,2.2]){ol(G,at(box(1.6,.08,.45,paint('#8a5a33',{seed:9011}),{bevel:.02}),bx,.45,P.wall+.5));for(const d of [-.65,.65])G.add(at(box(.08,.45,.4,paint(INK,{seed:9012}),{bevel:.01}),bx+d,.22,P.wall+.5))}
  const farSign=planeWith(tex(1024,256,(c,w,h)=>sign(c,w,h,'MAPLE ST  →  DOWNTOWN',{bg:'#1d2b45',fg:'#fffaf0',size:.4,bd:'#ffd21f'})),3.2,.8,{emissive:.2});farSign.position.set(-1,2.0,P.wall+.02);G.add(farSign);
  // ---- Dach: Säulen (rot), Träger, türkises Wellblech ----
  const colM=paint('#d8322f',{seed:9013,rough:.5});const COLS=[-5.2,-2.6,-.3,2.6,5.2];
  for(const cx of COLS){const c=cyl(.14,.16,P.roof,colM,14);at(c,cx,P.roof/2,-.35);G.add(c);ol(G,c,1.06);
    const base=cyl(.24,.26,.18,paint('#9aa0ad',{seed:9014}),14);at(base,cx,.09,-.35);G.add(base);ol(G,base,1.05)}
  const beam=box(W,.22,.3,colM,{bevel:.04});at(beam,0,P.roof,-.35);G.add(beam);ol(G,beam,1.005);
  const roofT=tex(1024,512,(c,w,h)=>{c.fillStyle='#2fb5a6';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=24){c.fillStyle=(x/24)%2?'#279c90':'#38c4b4';c.fillRect(x,0,12,h)}dabs(c,0,0,w,h,'#2fb5a6',300,rng(9015))},{repeat:[4,1]});
  const roof=new THREE.Mesh(new THREE.PlaneGeometry(W,P.back-P.edge+.6),new THREE.MeshStandardMaterial({map:roofT,roughness:.7,side:THREE.DoubleSide}));roof.rotation.x=Math.PI/2-.08;roof.position.set(0,P.roof+.25,(P.edge+P.back)/2);G.add(roof);
  const fascia=box(W,.35,.12,paint('#ffd21f',{seed:9016}),{bevel:.03});at(fascia,0,P.roof+.05,P.edge-.25);G.add(fascia);ol(G,fascia,1.005);
  // Dach + Schild über dem Gegenbahnsteig (füllt den Himmel im Gegenblick s11)
  {const d=P.far-P.wall+.5,r2=new THREE.Mesh(new THREE.PlaneGeometry(W,d),new THREE.MeshStandardMaterial({map:roofT,roughness:.7,side:THREE.DoubleSide}));r2.rotation.x=Math.PI/2+.08;r2.position.set(0,3.05,P.wall+d/2);G.add(r2);
   const f2=box(W,.35,.12,paint('#ffd21f',{seed:9019}),{bevel:.03});at(f2,0,2.95,P.far+.45);G.add(f2);ol(G,f2,1.005);
   const es=planeWith(tex(1024,256,(c,w,h)=>sign(c,w,h,'TO  END OF LINE  →',{bg:'#1d2b45',fg:'#fffaf0',size:.42,bd:'#ffd21f'})),2.6,.65,{emissive:.2});es.position.set(3.4,2.55,P.far+.3);es.rotation.y=Math.PI;G.add(es);
   for(const dx of [-1.1,1.1])G.add(at(box(.03,.4,.03,paint(INK,{seed:9020})),3.4+dx,2.88,P.far+.3))}
  // Hängelampen (warm, sichtbar leuchtend)
  const lampM=new THREE.MeshStandardMaterial({color:'#fff2c8',emissive:new THREE.Color('#ffcf7a'),emissiveIntensity:2.2});
  for(const lx of [-6.5,-3.9,-1.3,1.3,3.9,6.5]){G.add(at(cyl(.012,.012,.5,paint(INK,{seed:9017}),6),lx,P.roof-.25,.6));const sh=cyl(.08,.26,.22,paint('#1d2b45',{seed:9018}),16);at(sh,lx,P.roof-.55,.6);G.add(sh);ol(G,sh,1.05);
    const b=new THREE.Mesh(new THREE.SphereGeometry(.1,12,8),lampM);b.position.set(lx,P.roof-.68,.6);b.userData.noAO=true;G.add(b)}
  // ---- Stationsschild MAPLE ST (hängt am Träger) ----
  const ms=ol(G,at(box(2.6,.62,.08,paint('#1d2b45',{seed:9019}),{bevel:.03}),-1.6,2.75,-.35),1.02);
  for(const d of [-1.0,1.0])G.add(at(cyl(.015,.015,.4,paint(INK,{seed:9020}),6),-1.6+d,3.1,-.35));
  const msT=tex(1024,240,(c,w,h)=>{sign(c,w,h,'MAPLE ST',{bg:'#1d2b45',fg:'#fffaf0',size:.62,bd:'#ffd21f'});c.fillStyle='#ffd21f';c.beginPath();c.arc(90,h/2,62,0,7);c.fill();c.fillStyle=INK;c.font='800 86px Poppins';c.textAlign='center';c.fillText('7',90,h/2+4)});
  const msf=planeWith(msT,2.5,.54,{emissive:.3});msf.position.z=.045;ms.add(msf);
  // ---- Bahnhofsuhr (hängt) ----
  const clk=live(512,512,(c,w,h,txt)=>{const[hh,mm]=txt.split(':').map(Number);c.fillStyle='#fffaf0';c.strokeStyle=INK;c.lineWidth=28;c.beginPath();c.arc(256,256,226,0,7);c.fill();c.stroke();
    c.lineWidth=10;for(let i=0;i<12;i++){const a=i/12*Math.PI*2;c.beginPath();c.moveTo(256+Math.sin(a)*180,256-Math.cos(a)*180);c.lineTo(256+Math.sin(a)*205,256-Math.cos(a)*205);c.stroke()}
    const hand=(a,l,wd,col)=>{c.strokeStyle=col;c.lineWidth=wd;c.lineCap='round';c.beginPath();c.moveTo(256,256);c.lineTo(256+Math.sin(a)*l,256-Math.cos(a)*l);c.stroke()};
    hand((hh%12+mm/60)/12*Math.PI*2,120,22,INK);hand(mm/60*Math.PI*2,175,14,INK);c.fillStyle='#e8262b';c.beginPath();c.arc(256,256,16,0,7);c.fill()});
  const cbox=ol(G,at(cyl(.32,.32,.12,paint('#e8262b',{seed:9021}),24),2.2,2.55,-.35,0,Math.PI/2),1.05);
  G.add(at(cyl(.015,.015,.6,paint(INK,{seed:9022}),6),2.2,3.0,-.35));
  const cf=new THREE.Mesh(new THREE.CircleGeometry(.29,32),new THREE.MeshStandardMaterial({map:clk.t,roughness:.6,emissive:0xffffff,emissiveMap:clk.t,emissiveIntensity:.25}));cf.position.set(2.2,2.55,-.28);G.add(cf);
  // ---- Abreißkalender DAY 300 an der Säule rechts (Text in der Welt) ----
  const cal=live(400,520,(c,w,h,n)=>{c.fillStyle='#fffaf0';c.fillRect(0,0,w,h);c.fillStyle='#e8262b';c.fillRect(0,0,w,120);c.strokeStyle=INK;c.lineWidth=16;c.strokeRect(8,8,w-16,h-16);c.beginPath();c.moveTo(0,120);c.lineTo(w,120);c.stroke();
    c.fillStyle='#fffaf0';c.font='800 78px Poppins';c.textAlign='center';c.textBaseline='middle';c.fillText('DAY',w/2,64);c.fillStyle=INK;c.font='800 190px Poppins';c.fillText(String(n),w/2,320);
    c.fillStyle='#e8262b';c.font='800 46px Poppins';c.fillText('SITTING',w/2,462)});
  const calB=ol(G,at(box(.6,.78,.04,paint('#1d2b45',{seed:9023}),{bevel:.015}),-.3,1.95,-.17),1.03);const calF=planeWith(cal.t,.52,.68,{emissive:.15});calF.position.z=.025;calB.add(calF);
  // ---- Linienplan LINE 7 an der Säule links (Vorschau auf Schema-Set) ----
  const mapT=tex(900,560,(c,w,h)=>{c.fillStyle='#fffaf0';c.fillRect(0,0,w,h);c.strokeStyle=INK;c.lineWidth=16;c.strokeRect(8,8,w-16,h-16);c.fillStyle='#1d2b45';c.fillRect(8,8,w-16,90);
    c.fillStyle='#fffaf0';c.font='800 60px Poppins';c.textAlign='center';c.fillText('LINE 7',w/2,74);c.strokeStyle='#ffd21f';c.lineWidth=26;c.beginPath();c.moveTo(80,330);c.lineTo(w-80,330);c.stroke();
    const st=['END','MAPLE','PARK','MARKET','DOWNTOWN'];st.forEach((s,i)=>{const x=80+i*(w-160)/4;c.fillStyle=i===1?'#e8262b':'#fffaf0';c.strokeStyle=INK;c.lineWidth=10;c.beginPath();c.arc(x,330,i===1?30:22,0,7);c.fill();c.stroke();
      c.fillStyle=INK;c.font='800 34px Poppins';c.fillText(s,x,i%2?420:270)})});
  const mapB=ol(G,at(box(1.0,.64,.04,paint('#1d2b45',{seed:9024}),{bevel:.015}),-2.6,1.55,-.17),1.03);const mapF=planeWith(mapT,.94,.58,{emissive:.15});mapF.position.z=.025;mapB.add(mapF);
  // ---- Vordergrund: Bank links (angeschnitten), Automat rechts, Mülleimer ----
  const benchM=paint('#e8262b',{seed:9025});
  ol(G,at(box(2.2,.09,.5,benchM,{bevel:.03}),-3.6,.48,2.6));ol(G,at(box(2.2,.5,.08,benchM,{bevel:.03}),-3.6,.82,2.85));
  for(const d of [-.9,.9])G.add(at(box(.08,.48,.46,paint(INK,{seed:9026}),{bevel:.01}),-3.6+d,.24,2.6));
  const vm=ol(G,at(box(.95,1.9,.8,paint('#3fb3a8',{seed:9027}),{bevel:.05}),3.7,.95,2.4,-.25),1.02);
  const vmT=tex(400,800,(c,w,h)=>{c.fillStyle='#1d2b45';c.fillRect(0,0,w,h);for(let j=0;j<5;j++)for(let i=0;i<3;i++){c.fillStyle=['#e8262b','#ffd21f','#fffaf0','#7a3fb0','#e0713a'][(i+j)%5];c.fillRect(30+i*115,40+j*110,90,80);c.strokeStyle=INK;c.lineWidth=6;c.strokeRect(30+i*115,40+j*110,90,80)}
    c.fillStyle='#fffaf0';c.font='800 70px Poppins';c.textAlign='center';c.fillText('SNACKS',w/2,h-70)});
  const vmf=planeWith(vmT,.75,1.5,{emissive:.35});vmf.position.set(0,.1,.41);vm.add(vmf);
  ol(G,at(cyl(.24,.21,.75,paint('#2f4f7a',{seed:9028}),14),-1.4,.375,3.6));
  // Bodenmarkierung „MIND THE GAP“ an der Kante
  const gapT=tex(1024,160,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#fffaf0';c.font='800 110px Poppins';c.textAlign='center';c.textBaseline='middle';c.fillText('MIND THE GAP',w/2,h/2)});
  const gap=new THREE.Mesh(new THREE.PlaneGeometry(2.6,.4),new THREE.MeshBasicMaterial({map:gapT,transparent:true,depthWrite:false}));gap.rotation.x=-Math.PI/2;gap.position.set(.8,.012,P.edge+.85);gap.userData.noAO=true;G.add(gap);
  const arT=tex(1024,512,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#ffd21f';c.strokeStyle=INK;c.lineWidth=14;c.beginPath();c.moveTo(60,170);c.lineTo(640,170);c.lineTo(640,60);c.lineTo(960,256);c.lineTo(640,452);c.lineTo(640,342);c.lineTo(60,342);c.closePath();c.fill();c.stroke();
    c.fillStyle=INK;c.font='800 130px Poppins';c.textAlign='center';c.textBaseline='middle';c.fillText('LINE 7',360,262)});
  const ar=new THREE.Mesh(new THREE.PlaneGeometry(1.8,.9),new THREE.MeshBasicMaterial({map:arT,transparent:true,depthWrite:false}));ar.rotation.x=-Math.PI/2;ar.position.set(-.3,.012,2.6);ar.userData.noAO=true;G.add(ar);
  for(const [tx,tz,ry] of [[1.6,3.9,.6],[-2.0,2.2,-.3],[2.4,1.2,1.2]]){const tk=new THREE.Mesh(new THREE.PlaneGeometry(.16,.08),new THREE.MeshStandardMaterial({color:'#fffaf0'}));tk.rotation.set(-Math.PI/2,0,ry);tk.position.set(tx,.01,tz);G.add(tk)}
  // ---- Züge ----
  const tr1=makeTrain(r);tr1.position.set(60,P.bed+.25,P.t1);G.add(tr1);
  const tr2=makeTrain(r,{col:'#f0b429',stripe:'#1d2b45'});tr2.rotation.y=Math.PI;tr2.position.set(60,P.bed+.25,P.t2);G.add(tr2);
  // Klappstuhl (Tina): chair 0 weg, 1 steht an der Kante, 2 von der Tür „gefressen“ (eingeklemmt, schief)
  const chair=new THREE.Group();const chM=paint('#e0713a',{seed:9030}),legM=paint('#5a5f70',{seed:9031,metal:.4});
  const cs=box(.46,.06,.42,chM,{bevel:.02});cs.position.y=.46;chair.add(cs);ol(chair,cs,1.04);const cb=box(.46,.4,.05,chM,{bevel:.02});cb.position.set(0,.78,-.2);chair.add(cb);ol(chair,cb,1.04);
  for(const sx of [-.2,.2])for(const [rz,dz] of [[.35,.12],[-.35,-.12]]){const lg=box(.04,.56,.04,legM,{bevel:.005});lg.position.set(sx,.24,dz);lg.rotation.x=rz;chair.add(lg)}
  chair.visible=false;G.add(chair);
  return {G,P,origin,
    lighting:{'toy-day':{toLight:[.45,.8,.55],center:[0,1,0],extent:8,practicals:[{pos:[-1.3,P.roof-.75,.6],color:'#ffd59a',intensity:.8,distance:4},{pos:[1.3,P.roof-.75,.6],color:'#ffd59a',intensity:.8,distance:4}]},
              'golden-hour':{toLight:[-.6,.5,-.6],center:[0,1,0],extent:8}},
    apply(o){cal.set(String(o.day??300),o.day??300);clk.set(o.clock||'8:05',o.clock||'8:05');tr1.position.x=o.trainX??60;tr2.position.x=o.train2X??60;
      tr1.userData.open.forEach(m=>m.visible=!!o.doors);tr2.userData.open.forEach(m=>m.visible=!!o.doors2);
      const c=o.chair||0;chair.visible=c>0;if(c===1){chair.position.set(o.chairX??.4,0,P.edge+.6);chair.rotation.set(0,.3,0);chair.scale.set(1,1,1)}
      if(c===2){chair.position.set((o.trainX??0)+tr1.userData.doorX[1]+.1,.75,P.t1+1.41+.12);chair.rotation.set(-.5,.2,.6);chair.scale.set(1,1,1)}/* in der geschlossenen Tür eingeklemmt, ragt schräg heraus */}};
}
