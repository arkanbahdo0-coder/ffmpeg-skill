// ===== Kapitel 5: The Town Hall =====
Object.assign(OX,{PS:2200,KU:2300,NWA:2400});
Object.assign(PL,{PS:[[0,2.6,-1,0xffd090,1.4,7]],KU:[[0,1.8,0,0xffe0b0,.5,4]]});
Object.assign(SPEC,{
OP:{S:.7,c:['#2a3a5a','#22304a','#161e30'],hat:'bun',hc:'#3a2a1a',col:'shirt',dress:1},
BU:{S:.75,c:['#6a5a7a','#544662','#3a3044'],hat:'bowler',hc:'#2a2a2a',col:'tie',tie:'#2a5a3a',stache:1,mc:'#4a3a2a'}});
// Kutsche: Kasten, Räder, Pferd
function coachMesh(){const c=new THREE.Group();const bd=M(0x1c2a1e),wh=M(0x5a3a22);const k=new THREE.Mesh(new THREE.BoxGeometry(2.2,1.4,1.5),bd);k.position.y=1.4;c.add(k);const rf=new THREE.Mesh(new THREE.BoxGeometry(2.4,.12,1.7),M(0x101010));rf.position.y=2.16;c.add(rf);
[[-.45],[.45]].forEach(([x])=>{const w=new THREE.Mesh(new THREE.BoxGeometry(.6,.5,.04),M(0xffe2a8,{emissive:0x403010}));w.position.set(x,1.6,.77);c.add(w)});
[[-.8,.8],[.8,.8],[-.8,-.8],[.8,-.8]].forEach(([x,z])=>{const w=new THREE.Mesh(new THREE.TorusGeometry(.42,.06,6,16),wh);w.position.set(x,.45,z);c.add(w);for(let i=0;i<4;i++){const s=new THREE.Mesh(new THREE.BoxGeometry(.04,.8,.03),wh);s.position.set(x,.45,z);s.rotation.z=i*Math.PI/4;c.add(s)}});
const h=new THREE.Group();const hb=new THREE.Mesh(new THREE.BoxGeometry(1.6,.7,.55),M(0x5a3a26));hb.position.y=1.35;h.add(hb);const hn=new THREE.Mesh(new THREE.BoxGeometry(.35,.8,.35),M(0x5a3a26));hn.position.set(.85,1.8,0);hn.rotation.z=-.5;h.add(hn);const hh=new THREE.Mesh(new THREE.BoxGeometry(.6,.3,.3),M(0x5a3a26));hh.position.set(1.15,2.1,0);h.add(hh);
[[-.6,.18],[.6,.18],[-.6,-.18],[.6,-.18]].forEach(([x,z])=>{const l=new THREE.Mesh(new THREE.BoxGeometry(.12,1.0,.12),M(0x4a2e1e));l.position.set(x,.5,z);h.add(l)});h.position.x=2.6;c.add(h);c.userData.h=h;
outline(c,1.03);c.traverse(m=>{if(m.isMesh)m.castShadow=true});return c}
(window.SETB=window.SETB||[]).push(()=>{
const oak=M(0xffffff,{map:oakT([1,1],'#5a3220')}),oakL=M(0xffffff,{map:oakT([1,1],'#8a5a30')}),brass=M(0xd8a840),dk=M(0x2a2a36);
const grp=k=>{const g=new THREE.Group();g.position.x=OX[k];g.visible=false;S.add(g);G[k]=g;RAYS[k]=[];DUST[k]=[];return g};
const B=g=>(w,h,d,m,x,y,z,ol)=>add(g,new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m),x,y,z,ol);
// ---------- PS: Fernsprechamt ----------
{const {g,bx}=room('PS',{X0:-4,X1:4,Z0:-3,Z1:5,HH:3.8,wall:wpT('#5a6a5a','#6a7a66','#a8a070'),floor:parquetT([4,4]),wain:wainT([4,1]),win:[[-1.5,.5]],top:3.0});
bx(5,2.4,.5,oak,0,1.2,-2.7,1.02);// Klappenschrank
const sbT=tex(1024,512,(x,w,h)=>{x.fillStyle='#2a1a10';x.fillRect(0,0,w,h);for(let r=0;r<8;r++)for(let c=0;c<20;c++){const cx=30+c*49,cy=36+r*58;x.fillStyle='#d8c890';x.fillRect(cx-14,cy-20,28,16);x.fillStyle='#0a0a0a';x.beginPath();x.arc(cx,cy+12,8,0,7);x.fill();x.strokeStyle='#d8a840';x.lineWidth=3;x.stroke()}});
plane(g,4.6,2.0,sbT,0,1.45,-2.44,0,{alphaTest:0});bx(5,.08,.7,oakL,0,.82,-2.2,1.03);
FXU.cords=[];for(let i=0;i<7;i++){const cd=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,1,6),M([0xc8302a,0x1c1c24,0x2a5a8a][i%3]));g.add(cd);FXU.cords.push(cd);cd.userData.a=[-1.8+i*.6,.9+(i%3)*.35]}
plane(g,2.4,.42,signT(800,140,'FERNSPRECHAMT',{fs:72,bg:'#1c2440'}),0,3.25,-2.9,0,{alphaTest:0});
FXU.psClock=new THREE.Group();{const ck=txtT(256,256,(x,w,h)=>{x.fillStyle='#f6eedc';x.beginPath();x.arc(128,128,120,0,7);x.fill();x.lineWidth=12;x.strokeStyle='#5a3a22';x.stroke();x.fillStyle=INK;x.font='bold 30px '+serif;['XII','III','VI','IX'].forEach((s,i)=>x.fillText(s,128+90*Math.sin(i*Math.PI/2),128-90*Math.cos(i*Math.PI/2)))});const f=new THREE.Mesh(new THREE.PlaneGeometry(.8,.8),new THREE.MeshLambertMaterial({map:ck,transparent:true,alphaTest:.3}));FXU.psClock.add(f);
FXU.psH=[[.03,.22,0x1c1c24],[.02,.32,0x1c1c24]].map(([w,l,c])=>{const p=new THREE.Group();const m=new THREE.Mesh(new THREE.BoxGeometry(w,l,.01),M(c));m.position.y=l/2;p.add(m);p.position.z=.02;FXU.psClock.add(p);return p})}
FXU.psClock.position.set(2.8,2.7,-2.88);g.add(FXU.psClock);
bx(.9,.06,.6,oakL,2.6,.9,.8,1.03);bx(.06,.9,.06,oakL,2.6,.45,.8,false);}
// ---------- KU: Kutsche innen ----------
{const g=grp('KU'),bx=B(g);const wM=M(0x3a2a22);bx(2.4,.1,2,wM,0,0,0,false);bx(2.4,1.9,.1,M(0x4a2a2a),0,1,-1,false);bx(2.4,1.9,.1,M(0x4a2a2a),0,1,1.4,false);bx(2.4,.1,2.4,M(0x2a1a14),0,1.95,.2,false);
[-1,1].forEach(z=>{bx(2.2,.35,.6,M(0x7a2a2a),0,.4,z*.65,1.02);bx(2.2,.7,.12,M(0x7a2a2a),0,.85,z*.95,1.02)});
// Fenster rechts mit Gegenlicht
bx(.1,1.9,.5,M(0x4a2a2a),1.2,1,-.8,false);bx(.1,1.9,.6,M(0x4a2a2a),1.2,1,1.1,false);bx(.1,.5,1.4,M(0x4a2a2a),1.2,.4,.15,false);bx(.1,.3,1.4,M(0x4a2a2a),1.2,1.8,.15,false);
const out=new THREE.Mesh(new THREE.PlaneGeometry(8,4),new THREE.MeshBasicMaterial({map:OUTT,fog:false}));out.rotation.y=-Math.PI/2;out.position.set(3.5,1.2,0);g.add(out);FXU.kuOut=out;
bx(-.1,1.9,2.4,M(0x4a2a2a),-1.2,1,.2,false);
const rT=props.beamT;for(let i=0;i<2;i++){const r=new THREE.Mesh(new THREE.PlaneGeometry(.8,3),new THREE.MeshBasicMaterial({map:rT,color:0xffe2a8,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));r.position.set(.4,1.1,.1+i*.4);r.rotation.z=1.1;g.add(r)}}
// ---------- NWA: Neue Wache, Unter den Linden ----------
{const g=grp('NWA'),bx=B(g);const pv=new THREE.Mesh(new THREE.PlaneGeometry(160,80),M(0xffffff,{map:paveT([50,24])}));pv.rotation.x=-Math.PI/2;pv.receiveShadow=true;g.add(pv);
const st=M(0xffffff,{map:stoneT([3,2],'#e0d6c2')}),stw=M(0xe8e0cc);bx(20,9,12,st,0,4.5,-12,1.004);[[-8.5],[8.5]].forEach(([x])=>bx(4,10,13,st,x,5,-11.5,1.004));
bx(12.4,.7,4.6,stw,0,.35,-4.4,1.01);for(let i=0;i<6;i++){const c=new THREE.Mesh(new THREE.CylinderGeometry(.42,.5,6.4,16),stw);c.position.set(-5+i*2,3.9,-3.0);c.castShadow=true;outline(c,1.04);g.add(c)}
bx(12.6,1.1,4.6,stw,0,7.6,-4.4,1.01);{const sh=new THREE.Shape();sh.moveTo(-6.3,0);sh.lineTo(6.3,0);sh.lineTo(0,2.2);sh.lineTo(-6.3,0);const p=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:4.4,bevelEnabled:false}),stw);p.position.set(0,8.15,-6.6);p.castShadow=true;outline(p,1.01);g.add(p)}
plane(g,6,.6,signT(1200,120,'KÖNIGSWACHE',{fs:72,bg:'#e8e0cc',fg:'#3a3a40',rim:'#e8e0cc'}),0,7.6,-2.08,0,{alphaTest:0});
for(let i=0;i<10;i++){[-1,1].forEach(sd=>{const x0=-22+i*5;bx(.35,3.2,.35,M(0x5a3a22),x0,1.6,sd*9+4,1.06);const f=new THREE.Mesh(new THREE.IcosahedronGeometry(1.8,0),M(0x4a8a3a));f.position.set(x0,4.4,sd*9+4);f.castShadow=true;outline(f,1.03);g.add(f)})}
[[-2.6],[2.6]].forEach(([x])=>{const sb=new THREE.Group();const h=new THREE.Mesh(new THREE.BoxGeometry(.9,2.4,.9),M(0x2a3a5a));h.position.y=1.2;sb.add(h);const r=new THREE.Mesh(new THREE.ConeGeometry(.75,.6,4),M(0x8a3a2a));r.rotation.y=Math.PI/4;r.position.y=2.7;sb.add(r);outline(sb,1.04);sb.position.set(x,0,1.2);g.add(sb)});
const cT=cloudT();for(let i=0;i<6;i++){const c=new THREE.Mesh(new THREE.PlaneGeometry(26,11),new THREE.MeshBasicMaterial({map:cT,transparent:true,depthWrite:false,fog:false}));c.position.set(-60+i*24,34+rnd()*8,-70);g.add(c)}}
// Kutschen in A und NWA
FXU.coaches=[];[['A',3,12],['A',-3,14],['NWA',-14,6],['NWA',-20,6.6]].forEach(([k,x,z])=>{const c=coachMesh();c.position.set(x,0,z);G[k].add(c);c.userData.k=k;c.userData.x0=x;FXU.coaches.push(c)});
// BF: Mütze auf der Bank
FXU.bcap=capMesh();FXU.bcap.position.set(-6.3,1.42,3.35);FXU.bcap.rotation.y=.4;G.BF.add(FXU.bcap);FXU.bcap.visible=false;
// Dokumente: Wachbuch und Kassenbuch
DOCS.wach=docT({head:['Königliche Wache','Berlin'],big:'WACHBUCH',bigS:76,bigY:420,lines:[['16. Okt. 1906',''],['Arreste:','—'],['Meldungen:','—']],ly:560,eagle:true});
DOCS.kbuch=docT({eagle:false,bg:'#f2ead2',head:['Stadthauptkasse Cöpenick','Kassenbuch 1906'],big:'4002,37 M',bigS:96,bigY:470,lines:[['Bestand:','4002,37 M'],['16. Okt.:','abgeholt'],['Quittung:','anbei']],ly:600});
});
(window.FXH=window.FXH||[]).push((t,s)=>{
if(FXU.cords&&s.loc==='PS'){FXU.cords.forEach((c,i)=>{const [x0,y0]=c.userData.a;const pulled=s.k==='plug'&&i===3&&t>s.t+1.2;const ex=pulled?x0+.5:x0+.15*Math.sin(i),ey=pulled?.95:.86,ez=pulled?-1.6:-2.1;
const a=new THREE.Vector3(x0,y0+.45,-2.42),bb=new THREE.Vector3(ex,ey,ez),m=a.clone().add(bb).multiplyScalar(.5);c.position.copy(m);c.scale.y=a.distanceTo(bb);c.lookAt(bb.clone().add(G.PS.position));c.rotateX(Math.PI/2)})}
if(FXU.psH&&s.loc==='PS'){const mins=59+(s.k==='clock'?(t-s.t)*12:0);FXU.psH[0].rotation.z=-(11+mins/60)/12*Math.PI*2;FXU.psH[1].rotation.z=-mins/60*Math.PI*2}
if(FXU.coaches)FXU.coaches.forEach((c,i)=>{const on=s.k==='coach'||s.k==='wache';c.visible=on;if(on){const v=s.k==='coach'?2.2:1.6,x=c.userData.x0+v*(t-s.t);c.position.x=x;c.userData.h.children.forEach((l,j)=>{if(j>2)l.rotation.z=.4*Math.sin(t*9+j*1.6)})}});
if(FXU.kuOut&&s.loc==='KU'){FXU.kuOut.position.z=((t*3)%6)-3}
if(FXU.bcap)FXU.bcap.visible=s.loc==='BF'&&!!s.capOn;
});
// ---------- Shots Kapitel 5 ----------
(window.CHB=window.CHB||[]).push(()=>{const b=n=>BEAT[n],SHP=(n,c,o)=>SH.push(N(b(n),c,o)),d=n=>b(n+1)-b(n);
const DOOR=[['G1',-1.5,2.4],['G2',1.5,2.4],['G3',-12,1.6],['G4',12,1.6],['G5',-6,1.6],['G6',6,1.6]];
SHP(96,'A',{k:'post',L:'TAG',fov:60,h0:b(96),tl:b(97),a:[-6,14,16],l0:[0,0,2],b:[4,12,14],l:[0,0,1.5],dr:[0,0,0],ch:DOOR});
SHP(97,'A',{k:'block',L:'TAG',fov:46,h0:b(97),tl:b(98),a:[2.4,1.6,9],l0:[0,1.6,1.9],b:[1.4,1.6,6.2],l:[0,1.6,1.9],dr:[0,0,0],ch:[['G1',-1.1,2.4],['G2',1.1,2.4],['BU',.8,7,[[0,.8,7],[.8,0,3.6],[1.3,0,3.6],[d(97),.6,7.4]]]]});
SHP(98,'A',{k:'cop',L:'TAG',fov:46,h0:b(98),tl:b(99),a:[6,1.5,10],l0:[3,1.5,7],b:[5,1.5,9.4],l:[2.6,1.6,7],dr:[0,0,0],ch:[['VO',1.6,7],['PO',3.6,7]]});
SHP(99,'PS',{k:'plug',L:'LAMPE',fov:46,h0:b(99),tl:b(100),a:[0,2.2,2.8],l0:[0,1.4,-2.4],b:[.4,1.8,.6],l:[.3,1.2,-2.4],dr:[0,0,0],ch:[['OP',-1.2,-1.6],['G3',.9,-1.3]]});
SHP(100,'PS',{k:'clock',L:'LAMPE',fov:30,h0:b(100),tl:b(101),a:[2.2,2.4,-1.4],l0:[2.8,2.7,-2.88],b:[2.6,2.65,-1.9],l:[2.8,2.7,-2.88],dr:[0,0,0],calm:1,ch:[]});
SHP(101,'T',{k:'up',L:'WARM',fov:54,h0:b(101),tl:b(102),a:[1.6,1.2,5.4],l0:[-1.8,1.4,3],b:[1.8,4.6,1.8],l:[-1.8,3.6,-.2],dr:[0,0,0],ch:[['VO',-1.8,4.3,[[0,-1.8,4.3],[d(101),-1.8,1.1]],0,.05,1.0],['G1',-1.5,5.6,[[0,-1.5,5.6],[d(101),-1.5,3.1]],0,0,.5]]});
SHP(102,'B',{k:'door',L:'WARM',fov:50,h0:b(102),tl:b(103),fast:1,a:[0,1.6,5.5],l0:[0,1.4,-2.5],b:[0,1.55,2.6],l:[0,1.45,-2.5],dr:[0,0,0],ch:[['LA',0,-3.0],['VO',.5,4.4,[[0,.5,4.4],[d(102),.3,1.4]]]]});
SHP(103,'B',{k:'warrant',L:'WARM',fov:44,h0:b(103),tl:b(104),a:[3.6,1.5,.3],l0:[0,1.4,-1.4],b:[3.0,1.5,-.4],l:[-.2,1.5,-1.6],dr:[0,0,0],ch:[['LA',0,-3.0,0,0,-.35,.25],['VO',.3,.4]]});
SHP(104,'B',{k:'whip',L:'WARM',fov:46,h0:b(104),tl:b(104)+.55,fast:1,a:[-1.2,1.6,-1.0],l0:[.3,1.5,.4],b:[-1.2,1.6,-1.0],l:[3.6,1.6,1.0],dr:[0,0,0],ch:[['VO',.3,.4],['G1',3.4,.4],['G2',3.6,1.6]]});
SHP(105,'B',{k:'sink',L:'WARM',fov:46,h0:b(105),tl:b(106),a:[.6,4.4,-.8],l0:[0,.8,-3.0],b:[.4,3.8,-1.2],l:[0,.8,-3.0],dr:[0,0,0],ch:[['LA',0,-3.0,0,0,0,-.4]]});
SHP(106,'K',{k:'kdoor',L:'WARM',fov:46,h0:b(106),tl:b(107),a:[-2,1.7,3.4],l0:[-2.2,2.6,-4.4],b:[-2.2,2.0,.4],l:[-2.2,3.0,-4.4],dr:[0,0,0],ch:[['VO',-1.2,-.6]]});
SHP(107,'K',{k:'wilt',L:'WARM',fov:42,h0:b(107),tl:b(108),a:[1.2,1.5,-.4],l0:[-1.55,1.4,-1.62],b:[.5,1.45,-.8],l:[-1.55,1.45,-1.62],dr:[0,0,0],ch:[['KS',-1.55,-1.62]]});
SHP(108,'K',{k:'safe',L:'WARM',fov:48,h0:b(108),tl:b(109),fast:1,a:[-4.2,1.0,-3.0],l0:[-2.5,1.4,0],b:[-3.9,1.1,-2.4],l:[-2.0,1.5,.4],dr:[0,0,0],ch:[['KS',-3.0,-1.6]]});
SHP(109,'K',{k:'money',L:'WARM',fov:44,src:18.5,a:[0,1,0],b:[0,1,1],l:[0,1,-1],tl:b(110),ch:[]});
SHP(110,'I',{k:'kbuch',L:'LAMPE',fov:40,h0:b(110),tl:b(111),a:[.25,1.9,-1.8],l0:[.1,1.0,-2.1],b:[.12,1.55,-1.98],l:[.1,1.0,-2.08],orb:.4,dr:[0,0,0],doc:'kbuch',ch:[]});
SHP(111,'K',{k:'glasses',L:'WARM',fov:48,h0:b(111),tl:b(112),a:[.6,1.6,.6],l0:[-1.55,1.6,-1.62],b:[-.4,1.62,-.6],l:[-1.55,1.65,-1.62],dr:[0,0,0],ch:[['KS',-1.55,-1.62]]});
SHP(112,'K',{k:'sign',L:'WARM',fov:38,h0:b(112),tl:b(113),a:[.43,2.25,-.05],l0:[.17,1.11,-.74],b:[.3,1.74,-.18],l:[.25,1.11,-.6],dr:[0,0,0],noArm:1,signT:999,ch:[]});
SHP(113,'K',{k:'pen',L:'WARM',fov:42,h0:b(113),tl:b(114),a:[3.6,1.7,1.6],l0:[.2,1.2,-.74],b:[2.8,1.6,1.1],l:[.2,1.25,-.74],dr:[0,0,0],ch:[['VO',.9,.1],['KS',-.6,-1.4]]});
SHP(114,'K',{k:'sign',L:'WARM',fov:38,h0:b(114),tl:b(115),a:[.43,2.25,-.05],l0:[.17,1.11,-.74],b:[.3,1.74,-.18],l:[.25,1.11,-.6],dr:[0,0,0],signT:b(114)+.3,signD:d(114)-.4,liftT:b(115)+.2,ch:[]});
SHP(115,'K',{k:'sign',L:'WARM',fov:30,h0:b(115),tl:b(116),a:[.3,1.6,-.4],l0:[.2,1.11,-.74],b:[.25,1.45,-.55],l:[.22,1.11,-.72],dr:[0,0,0],calm:1,signed:1,noArm:1,ch:[]});
SHP(116,'A',{k:'coach',L:'TAG',fov:58,h0:b(116),tl:b(117),a:[-6,2.2,24],l0:[0,1.5,12],b:[-2,3.4,22],l:[4,1.4,12],dr:[0,0,0],ch:[['G1',2,10.4,[[0,2,10.4],[d(116),8.4,10.4]]],['G2',-4,10.6,[[0,-4,10.6],[d(116),2.4,10.6]]],['G3',-1,15.6,[[0,-1,15.6],[d(116),5.4,15.6]]]]});
SHP(117,'NWA',{k:'wache',L:'TAG',fov:58,h0:b(117),tl:b(118),a:[-16,14,26],l0:[0,5,-4],b:[-4,2.6,10.5],l:[0,4.5,-3],dr:[0,0,0],ch:[]});
SHP(118,'KU',{k:'ride',calm:1,L:'TAG',fov:76,h0:b(118),tl:b(119),a:[-.75,1.28,.9],l0:[.1,1.15,-.65],b:[-.6,1.3,.85],l:[.25,1.2,-.65],dr:[0,0,0],ch:[['LA',-.3,-.65,0,0,-.42],['KS',.45,-.65,0,0,-.42]]});
SHP(119,'KU',{k:'honor',calm:1,L:'TAG',fov:62,h0:b(119),tl:b(120),a:[-.9,1.2,.95],l0:[-.3,1.2,-.65],b:[-.6,1.2,.8],l:[-.3,1.25,-.65],dr:[0,0,0],ch:[['LA',-.3,-.65,0,0,-.42],['KS',.45,-.65,0,0,-.42]]});
SHP(120,'I',{k:'stare',L:'LAMPE',fov:44,h0:b(120),tl:b(121),a:[-1.0,1.8,2.0],l0:[.1,1.5,-3],b:[-.6,1.75,1.3],l:[.1,1.6,-3],dr:[0,0,0],ch:[['OF',.1,-3.0],['LA',-.6,.6]]});
SHP(121,'I',{k:'back',L:'LAMPE',fov:44,h0:b(121),tl:b(122),a:[.5,1.7,-2.0],l0:[-.6,1.5,.6],b:[.2,1.7,-1.4],l:[-.6,1.6,.6],dr:[0,0,0],ch:[['OF',.1,-3.0],['LA',-.6,.6]]});
SHP(122,'I',{k:'book',L:'LAMPE',fov:44,h0:b(122),tl:b(123),a:[1.6,1.6,.4],l0:[.1,1.2,-2.4],b:[1.0,1.5,-.6],l:[.1,1.25,-2.5],dr:[0,0,0],doc:'wach',ch:[['OF',.1,-3.0]]});
SHP(123,'I',{k:'wbuch',L:'LAMPE',fov:40,h0:b(123),tl:b(124),a:[.25,1.9,-1.8],l0:[.1,1.0,-2.1],b:[.12,1.55,-1.98],l:[.1,1.0,-2.08],orb:.3,dr:[0,0,0],doc:'wach',ch:[]});
SHP(124,'A',{k:'still',L:'TAG',fov:62,h0:b(124),tl:b(125),a:[8,3,24],l0:[0,4,0],b:[5,2.4,19],l:[0,3.6,0],dr:[0,0,0],ch:DOOR});
SHP(125,'BF',{k:'walkst',L:'TAG',fov:46,h0:b(125),tl:b(126),a:[-10,1.9,7.4],l0:[-10,1.8,3],b:[-6.6,1.9,7.4],l:[-6.6,1.8,3],dr:[0,0,0],calm:1,trainX0:-60,ch:[['VO',-11,3.0,[[0,-11,3.0],[d(125),-7.2,3.0]],0,.9]]});
SHP(126,'BF',{k:'capb',L:'TAG',fov:32,h0:b(126),tl:b(127),a:[-6.0,2.2,1.9],l0:[-6.3,1.45,3.35],b:[-6.1,1.95,2.4],l:[-6.3,1.45,3.35],dr:[0,0,0],capOn:1,trainX0:-60,ch:[]});
SHP(127,'BF',{k:'leave',L:'TAG',fov:50,h0:b(127),tl:b(128),a:[-6.3,1.7,6],l0:[-6.3,1.2,3.4],b:[-4,3.4,11],l:[-4,1.4,0],dr:[0,0,0],capOn:1,trainX:[-4,30],ch:[]});
addT(PT,{G1:[[b(96),'stand'],[b(97),'hold'],[b(101),'walk'],[b(102),'stand'],[b(116),'walk'],[b(117),'stand']],G2:[[b(96),'stand'],[b(97),'hold'],[b(116),'walk'],[b(117),'stand']],G3:[[b(99),'grab'],[b(99)+1.2,'pocket'],[b(100),'stand'],[b(116),'walk'],[b(117),'stand']],
BU:[[b(97),'walk'],[b(97)+.8,'stand'],[b(97)+1.3,'walk']],PO:[[b(98),'salute']],OP:[[0,'hold']],
VO:[[b(98),'stand'],[b(101),'walk'],[b(102),'walk'],[b(103),'stand'],[b(104),'point'],[b(105),'stand'],[b(106),'stand'],[b(108),'point'],[b(109),'stand'],[b(113),'grab'],[b(114),'stand'],[b(125),'walk'],[b(126),'stand']],
LA:[[b(102),'stand'],[b(103),'hold'],[b(103)+.8,'point'],[b(104),'stand'],[b(105),'stand'],[b(118),'stand'],[b(119),'stand'],[b(120),'stand']],KS:[[b(107),'hold'],[b(108),'hold'],[b(113),'stand'],[b(118),'stand']],OF:[[b(120),'stand'],[b(122),'hold']]});
addT(FT,{G1:[[b(96),'focus']],G2:[[b(96),'focus']],BU:[[b(97),'neutral'],[b(97)+.8,'shock']],PO:[[b(98),'focus']],OP:[[b(99),'shock']],
VO:[[b(97),'smug'],[b(98),'proud'],[b(101),'focus'],[b(102),'angry'],[b(104),'smug'],[b(106),'focus'],[b(108),'smug'],[b(113),'smug'],[b(125),'neutral']],
LA:[[b(102),'shock'],[b(103),'angry'],[b(104),'worried'],[b(105),'sad'],[b(118),'tired'],[b(119),'proud'],[b(120),'neutral'],[b(121),'worried']],KS:[[b(107),'focus'],[b(108),'worried'],[b(111),'focus'],[b(118),'tired']],OF:[[b(120),'neutral'],[b(122),'worried']]});
VMT['BU@'+b(97)]='front';VMT['VO@'+b(101)]='back';VMT['G1@'+b(101)]='back';VMT['VO@'+b(102)]='front';VMT['VO@'+b(125)]='side';['G1','G2','G3'].forEach(k=>VMT[k+'@'+b(116)]='side');});
