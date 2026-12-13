// Set: Studentenverbindungs-Wohnzimmer 1958 (eigene Gestaltung, keine echten Buchstaben/Logos). Dominant: Flaschengrün/Holz, Akzent: Rot (Sofa) + bunte Wimpel.
// Zustände: chalk (0..1 Tafeltext erscheint), dict (großes Wörterbuch offen auf dem Tisch), mark (Textmarker über "smoot" 0..1)
import * as THREE from 'three';
import {box,cyl,sph,at,outline,paint,tex,rng,dabs,signTex,planeWith,glow,room,wallTex,planksTex,books,frame,noAO} from '../common.js';
export const R={x0:-2.8,x1:2.8,z0:-2.2,z1:2.6,h:3.0};
export const BOARD={x:-.6,y:1.75,z:R.z0+.06};
export const HCX=1.0;
export const TABLE={x:1.3,y:.78,z:-.2};

function chalkTex(u){return tex(1024,640,(x,w,h)=>{x.fillStyle='#1f3a2e';x.fillRect(0,0,w,h);dabs(x,0,0,w,h,'#1f3a2e',500,rng(91),[.05,.12]);
  x.fillStyle='rgba(255,255,255,.07)';for(let i=0;i<30;i++)x.fillRect(rng(92+i)()*w,rng(93+i)()*h,120,30);
  const L=[['PLEDGE TASK',96,.17,'#f4f0e0'],['MEASURE THE',84,.4,'#f4f0e0'],['BRIDGE',120,.62,'#ffd23f'],['(no tape!)',64,.85,'#ff8fb1']];
  const n=Math.floor(u*L.length+1e-6);x.textAlign='center';x.textBaseline='middle';
  L.slice(0,n).forEach(([t,s,y,c])=>{x.font=`700 ${s}px "Comic Sans MS",Poppins`;x.fillStyle=c;x.globalAlpha=.92;x.fillText(t,w/2,y*h)});x.globalAlpha=1;
  if(u>=1){x.strokeStyle='#ffd23f';x.lineWidth=8;x.beginPath();x.moveTo(w*.28,h*.73);x.quadraticCurveTo(w*.5,h*.78,w*.72,h*.72);x.stroke()}})}

function dictTex(mark){return tex(1400,1000,(x,w,h)=>{x.fillStyle='#f6efdc';x.fillRect(0,0,w,h);const g=x.createLinearGradient(w*.46,0,w*.54,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,'rgba(60,40,20,.35)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(w*.44,0,w*.12,h);
  x.fillStyle='#231a17';x.textBaseline='top';const r=rng(94);
  // Füllzeilen (nicht lesbar, nur Textur)
  for(const [x0,x1] of [[60,w*.45],[w*.55+20,w-60]])for(let y=60;y<h-60;y+=34){if(x0<w/2&&y>380&&y<640)continue;const ww=(x1-x0)*(.6+r()*.4);x.fillStyle='rgba(35,26,23,.45)';x.fillRect(x0,y+8,ww,12)}
  x.font='800 64px Georgia,serif';x.fillStyle='#231a17';x.fillText('SMOLDER – SMUDGE',w*.58,24);
  if(mark>0){x.fillStyle='rgba(255,226,60,.75)';x.fillRect(48,392,(w*.45-40)*mark,74)}
  x.font='900 66px Georgia,serif';x.fillStyle='#231a17';x.fillText('smoot',60,400);x.font='italic 44px Georgia,serif';x.fillText('n.',275,414);
  x.font='40px Georgia,serif';['A unit of length equal to','five feet seven inches, first','used to measure a bridge.'].forEach((t,i)=>x.fillText(t,60,486+i*48))})}

export function buildFrat(scene,origin){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(8181);const W=R.x1-R.x0,D=R.z1-R.z0;
  const wm=k=>new THREE.MeshStandardMaterial({map:wallTex(k==='B'||k==='F'?W+.3:D,R.h,{B:131,L:132,R:133,F:134}[k],{top:'#2f6a4f',bottom:'#6b4426',band:1.0,bricks:false,pattern:'stripes',P:150}),roughness:.85});
  room(G,R,{wallMat:wm,floorMat:new THREE.MeshStandardMaterial({map:planksTex(W,D,135,{base:'#9a6236',pw:.16,P:150}),roughness:.5}),ceilMat:paint('#e8dcc4',{seed:136}),
    holes:{L:[{a0:-.2,a1:1.2,y0:1.0,y1:2.4}]}});
  // Fenster links (Nachthimmel)
  const win=new THREE.Mesh(new THREE.PlaneGeometry(1.4,1.4),new THREE.MeshBasicMaterial({map:tex(256,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#141a52');g.addColorStop(1,'#a8508a');x.fillStyle=g;x.fillRect(0,0,w,h);
    const rr=rng(137);for(let i=0;i<40;i++){x.fillStyle='#fff';x.fillRect(rr()*w,rr()*h*.6,2,2)}x.fillStyle='#120f26';for(let i=0;i<8;i++){const bw=20+rr()*30,bh=30+rr()*70,xx=rr()*w;x.fillRect(xx,h-bh,bw,bh)}}),color:new THREE.Color(1.2,1.2,1.3)}));
  win.position.set(R.x0-.2,1.7,.5);win.rotation.y=Math.PI/2;win.userData.noAO=true;G.add(win);
  const wf=paint('#efe4cf',{seed:138});for(const [dz,dy,w,h] of [[0,0,.06,1.45],[-.7,0,.08,1.48],[.7,0,.08,1.48]]){const b=box(.08,h,w,wf,{bevel:.01});at(b,R.x0+.02,1.7+dy,.5+dz);G.add(b)}
  const wh=box(.08,.06,1.45,wf,{bevel:.01});at(wh,R.x0+.02,1.7,.5);G.add(wh);
  // Tafel hinten
  const bf=box(2.2,1.4,.06,paint('#6b4426',{seed:139}),{bevel:.02});at(bf,BOARD.x,BOARD.y,R.z0+.03);G.add(bf);
  const CH=[];for(let i=0;i<=4;i++)CH.push(chalkTex(i/4));
  const board=planeWith(CH[0],2.0,1.25,{rough:.9});at(board,BOARD.x,BOARD.y,R.z0+.07);G.add(board);
  const tray=box(2.0,.04,.08,paint('#6b4426',{seed:139}),{bevel:.01});at(tray,BOARD.x,BOARD.y-.68,R.z0+.1);G.add(tray);
  // Wimpel (ohne Buchstaben), Fotos, Pokale
  const PC=[['#c9342b','#f4efe6'],['#2f4f7a','#ffd23f'],['#ffd23f','#2f4f7a'],['#7d4fc9','#f4efe6']];
  PC.forEach(([a,b],i)=>{const t=tex(512,192,(x,w,h)=>{x.fillStyle=a;x.beginPath();x.moveTo(0,0);x.lineTo(w,h/2);x.lineTo(0,h);x.fill();x.fillStyle=b;x.fillRect(0,0,40,h);x.beginPath();x.arc(w*.38,h/2,h*.18,0,7);x.fill()});
    const p=new THREE.Mesh(new THREE.PlaneGeometry(1.1,.4),new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:.8,side:THREE.DoubleSide}));
    const z=-1.6+i*1.0;at(p,R.x1-.03,2.45-(i%2)*.25,z,-Math.PI/2,0,-.08+(i%2)*.12);G.add(p)});
  const ph=(seed,c)=>(x,w,h)=>{x.fillStyle='#d8cfb8';x.fillRect(0,0,w,h);const rr=rng(seed);for(let i=0;i<6;i++){x.fillStyle=['#5a5048','#7a6e60','#3a3430'][i%3];x.beginPath();x.arc(w*(.15+i*.14),h*.55,h*.14,0,7);x.fill();x.fillRect(w*(.15+i*.14)-h*.1,h*.62,h*.2,h*.4)}};
  frame(G,1.0,.6,ph(140),{x:1.5,y:2.1,z:R.z0+.04,frameCol:'#2a1e14'});frame(G,.5,.6,ph(141),{x:1.7,y:1.3,z:R.z0+.04,frameCol:'#2a1e14'});
  const shelf=box(1.6,.05,.3,paint('#6b4426',{seed:142}),{bevel:.01});at(shelf,R.x1-.16,1.7,.9,Math.PI/2);G.add(shelf);
  for(let i=0;i<4;i++){const cg=new THREE.Group();const gold=paint('#e0b040',{seed:143,metal:.7,rough:.25});const cup=cyl(.09,.04,.16,gold,14);cup.position.y=.2;cg.add(cup);
    const st=cyl(.02,.02,.08,gold,8);st.position.y=.08;cg.add(st);const ba=box(.12,.04,.12,paint('#231a17',{seed:144}),{bevel:.01});ba.position.y=.02;cg.add(ba);at(cg,R.x1-.16,1.73,.3+i*.4);G.add(cg)}
  books(G,R.x1-.3,R.x1-.02,1.73,1.9,r,{depth:.18});
  // Sofa (rot), Teppich, Stehlampe
  const sofaM=paint('#b8322b',{seed:145,rough:.75});const sofa=new THREE.Group();const seat=box(2.0,.4,.8,sofaM,{bevel:.1});seat.position.y=.35;sofa.add(seat);
  const back=box(2.0,.6,.22,sofaM,{bevel:.1});back.position.set(0,.75,-.36);sofa.add(back);for(const sx of [-1,1]){const arm=box(.22,.55,.8,sofaM,{bevel:.1});arm.position.set(sx*1.0,.5,0);sofa.add(arm)}
  for(let i=0;i<3;i++){const c=box(.6,.14,.62,paint('#c9443a',{seed:146+i}),{bevel:.06});c.position.set(-.64+i*.64,.6,.05);sofa.add(c)}
  at(sofa,-1.5,0,-1.2,.25);G.add(outline(sofa.children[0],1.02,.85,{boil:false}));G.add(sofa);
  const rug=new THREE.Mesh(new THREE.PlaneGeometry(3.2,2.2),new THREE.MeshStandardMaterial({map:tex(512,352,(x,w,h)=>{x.fillStyle='#7a2f2f';x.fillRect(0,0,w,h);x.strokeStyle='#e0b040';x.lineWidth=12;x.strokeRect(20,20,w-40,h-40);
    x.fillStyle='#2f4f7a';x.fillRect(50,50,w-100,h-100);x.strokeStyle='#e0b040';x.lineWidth=6;for(let i=0;i<6;i++){x.beginPath();x.ellipse(w/2,h/2,40+i*30,20+i*18,0,0,7);x.stroke()}}),roughness:.95}));
  rug.rotation.x=-Math.PI/2;rug.position.set(-.2,.005,.3);rug.receiveShadow=true;G.add(rug);
  const fl=new THREE.Group();const brass=paint('#c9a14a',{seed:147,metal:.6,rough:.3});const pole=cyl(.025,.025,1.6,brass,8);pole.position.y=.8;fl.add(pole);const ft=cyl(.18,.2,.04,brass,16);ft.position.y=.02;fl.add(ft);
  const shade=new THREE.Mesh(new THREE.CylinderGeometry(.2,.32,.35,20,1,true),new THREE.MeshStandardMaterial({color:0xf2dca8,emissive:0xffc070,emissiveIntensity:.9,side:THREE.DoubleSide,roughness:.8}));shade.position.y=1.7;fl.add(shade);
  const bulb=sph(.07,glow('#ffd59a',6));bulb.position.y=1.62;bulb.userData.noAO=true;fl.add(bulb);at(fl,-2.45,0,-1.85);G.add(fl);
  // Tisch rechts mit Farbeimern, Pinseln, Schnurrolle und Wörterbuch
  const wood=paint('#7a4a26',{seed:148,rough:.55});const tb=box(1.4,.06,.8,wood,{bevel:.02});at(tb,TABLE.x,TABLE.y-.03,TABLE.z);G.add(outline(tb,1.02,.85,{boil:false}));
  for(const [dx,dz] of [[-.62,-.33],[.62,-.33],[-.62,.33],[.62,.33]]){const l=box(.06,TABLE.y-.06,.06,wood,{bevel:.01});at(l,TABLE.x+dx,(TABLE.y-.06)/2,TABLE.z+dz);G.add(l)}
  const cans=[];for(const [dx,col] of [[-.45,'#ffd23f'],[-.2,'#ff5d8f']]){const cg=new THREE.Group();const tin=paint('#c9ccd6',{seed:149,metal:.3,rough:.35});const c=cyl(.11,.11,.2,tin,18);c.position.y=.1;cg.add(outline(c,1.06,.9,{boil:false}));
    const lab=cyl(.112,.112,.1,paint(col,{seed:150}),18);lab.position.y=.1;cg.add(lab);const top=cyl(.105,.105,.01,paint(col,{seed:151,rough:.15}),18);top.position.y=.2;cg.add(top);at(cg,TABLE.x+dx,TABLE.y,TABLE.z+.2);G.add(cg);cans.push(cg)}
  for(let i=0;i<2;i++){const bg=new THREE.Group();const h=box(.03,.02,.28,paint('#c08a52',{seed:152}),{bevel:.005});bg.add(h);const br=box(.06,.025,.08,paint('#3a2a20',{seed:153}),{bevel:.005});br.position.z=.17;bg.add(br);
    at(bg,TABLE.x-.05+i*.12,TABLE.y+.02,TABLE.z+.15,.5+i*.4);G.add(bg)}
  const coil=new THREE.Mesh(new THREE.TorusGeometry(.1,.035,8,20),paint('#e8dcb8',{seed:154}));coil.rotation.x=Math.PI/2;at(coil,TABLE.x+.45,TABLE.y+.035,TABLE.z+.2);G.add(coil);
  // Wörterbuch (offen)
  const DT=[0,.25,.5,.75,1].map(dictTex);
  const dict=new THREE.Group();const cover=box(.86,.06,.6,paint('#5a1f1f',{seed:155,rough:.6}),{bevel:.015});cover.position.y=.03;dict.add(cover);
  const pages=box(.82,.05,.56,paint('#f2ead2',{seed:156}),{bevel:.01});pages.position.y=.08;dict.add(pages);
  const pg=new THREE.Mesh(new THREE.PlaneGeometry(.82,.56),new THREE.MeshStandardMaterial({map:DT[0],roughness:.85}));pg.rotation.x=-Math.PI/2;pg.position.y=.106;pg.userData.noAO=true;dict.add(pg);
  at(dict,TABLE.x+.1,TABLE.y,TABLE.z-.12);G.add(dict);
  // Messlatte an der Rückwand: 5'7" = Scheitelhöhe der Hauptfigur (1.287 m), 1 Zoll = 1.287/67 m
  const IN=1.287/67;const HC=tex(256,1024,(x,w,h)=>{x.fillStyle='#f4ecd8';x.fillRect(0,0,w,h);x.strokeStyle='#231a17';x.fillStyle='#231a17';x.textAlign='left';x.textBaseline='middle';
    const y=v=>h-(v/2.2)*h;for(let i=0;i*IN<2.2;i++){const big=i%12===0;x.lineWidth=big?6:2;x.beginPath();x.moveTo(0,y(i*IN));x.lineTo(big?100:(i%6===0?70:40),y(i*IN));x.stroke()}
    for(const f of [3,4,5,6]){x.font='800 52px Poppins';x.fillText(f+"'",112,y(f*12*IN))}
    x.fillStyle='#e8322b';x.fillRect(0,y(67*IN)-6,w,12);x.font='900 60px Poppins';x.fillText('5\'7"',96,y(67*IN)-44)});
  const hc=planeWith(HC,.36,2.2,{rough:.8});at(hc,HCX,1.1,R.z0+.07);G.add(hc);
  return {G,R,origin,
    lighting:{'office-lamp':{toLight:[.5,.9,.3],center:[0,1,0],extent:4,practicals:[{pos:[-2.45,1.65,-1.85],color:'#ffc070',intensity:3.2,distance:6},{pos:[1.3,2.4,.4],color:'#ffd9a0',intensity:2.2,distance:5}]},
      'day-interior-window':{toLight:[-.8,.6,.2],center:[0,1,0],extent:4,fillPos:[1.2,2.4,1.4]}},
    apply(o,t){board.material.map=CH[Math.round(Math.min(1,o.chalk??1)*4)];
      dict.visible=o.dict!==0;pg.material.map=DT[Math.round(Math.min(1,o.mark||0)*4)];}};
}
