// ===== Kapitel 3: The Costume =====
Object.assign(LIGHT,{
HERBST:{sky:0xa8d0f0,skyB:0xffe0b0,fog:0xd8b890,n:30,f:160,sun:0xffc880,i:2.3,sd:[-.9,.45,.5],hs:0xc8d0f0,hg:0x8a5a3a,h:.62,tn:[255,150,70,.12],sh:30}});
Object.assign(OX,{PH:1700,Y:1800,ZI:1900});
Object.assign(PL,{ZI:[[1.8,2.4,-1.4,0xffd8a0,.5,7]],Y:[[0,6,0,0xb8c8ff,.3,20]]});
Object.assign(SPEC,{
TH:{S:.72,c:['#6a5a48','#54483a','#3a3228'],hat:'bald',hc:'#c8c8d0',col:'shirt',apron:1,glasses:1,side:'#c8c8d0'},
HB:{S:.75,c:['#8a8a90','#6e6e74','#4a4a50'],hat:'bald',hc:'#5a5a5a',col:'shirt',stache:1,mc:'#4a3a2a'},
HC:{S:.75,c:['#8a8a90','#6e6e74','#4a4a50'],hat:'flat',hc:'#5a5a62',col:'shirt'},
HD:{S:.75,c:['#8a8a90','#6e6e74','#4a4a50'],hat:'bald',hc:'#7a5434',col:'shirt'},
HE:{S:.75,c:['#8a8a90','#6e6e74','#4a4a50'],hat:'flat',hc:'#5a5a62',col:'shirt',stache:1,mc:'#2a2a2a'},
VR:{S:.75,c:['#3a4e7e','#2a3a64','#1c284a'],hat:'schirm',hc:'#2c3a62',col:'uni',stache:1,mc:'#c4c4cc',side:'#bcbcc6'}});
Object.assign(AP,{salute:{L:DL,R:[[860,760],[660,470]]}});
// Uniformrock als flache Textur (für Tresen und Stuhl)
function coatT(){return tex(512,900,(x,w,h)=>{x.lineJoin='round';x.lineWidth=10;x.strokeStyle=INK;x.fillStyle='#2e4272';x.beginPath();x.moveTo(170,60);x.lineTo(342,60);x.lineTo(460,140);x.lineTo(470,560);x.lineTo(410,560);x.lineTo(400,300);x.lineTo(410,860);x.lineTo(102,860);x.lineTo(112,300);x.lineTo(102,560);x.lineTo(42,560);x.lineTo(52,140);x.closePath();x.fill();x.stroke();
x.fillStyle='#c8342a';x.fillRect(180,50,152,40);x.strokeRect(180,50,152,40);x.fillRect(250,90,12,770);[[42,520],[410,520]].forEach(([a,b])=>x.fillRect(a,b,60,40));
x.fillStyle='#e8c060';for(let i=0;i<8;i++){[214,298].forEach(cx=>{x.beginPath();x.arc(cx,130+i*80,13,0,7);x.fill();x.lineWidth=4;x.stroke()})}
[[100,150],[412,150]].forEach(([a,b])=>{x.fillStyle='#d8d8e0';x.fillRect(a-46,b-24,92,40);x.lineWidth=6;x.strokeRect(a-46,b-24,92,40)})})}
// Schirmmütze als Mesh
function capMesh(){const c=new THREE.Group();const top=new THREE.Mesh(new THREE.CylinderGeometry(.17,.14,.1,20),M(0x0c1028));top.position.y=.08;c.add(top);const bd=new THREE.Mesh(new THREE.CylinderGeometry(.142,.142,.05,20),M(0xc8302a));bd.position.y=.035;c.add(bd);
const vs=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,.012,20,1,false,-1.2,2.4),M(0x050508));vs.position.set(0,.01,.02);c.add(vs);const ck=new THREE.Mesh(new THREE.SphereGeometry(.022,10,8),M(0xe8c060));ck.position.set(0,.06,.142);c.add(ck);outline(c,1.06);c.traverse(m=>{if(m.isMesh)m.castShadow=true});return c}
(window.SETB=window.SETB||[]).push(()=>{
const oak=M(0xffffff,{map:oakT([1,1],'#5a3220')}),oakL=M(0xffffff,{map:oakT([1,1],'#8a5a30')}),brass=M(0xd8a840),dk=M(0x2a2a36);
const grp=k=>{const g=new THREE.Group();g.position.x=OX[k];g.visible=false;S.add(g);G[k]=g;RAYS[k]=[];DUST[k]=[];return g};
const B=g=>(w,h,d,m,x,y,z,ol)=>add(g,new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m),x,y,z,ol);
// ---------- PH: Holländisches Viertel Potsdam ----------
{const g=grp('PH'),bx=B(g);const pv=new THREE.Mesh(new THREE.PlaneGeometry(160,60),M(0xffffff,{map:paveT([50,20])}));pv.rotation.x=-Math.PI/2;pv.receiveShadow=true;g.add(pv);
[-3.6,3.6].forEach(z=>bx(160,.16,.3,M(0xb8aca0),0,.08,z,false));
const bk=brickT([2,3],1);
for(let i=0;i<10;i++){const x0=-36+i*8,hh=7.5,sd=-1;const m=new THREE.Mesh(new THREE.BoxGeometry(7.8,hh,7),M(0xffffff,{map:bk}));m.position.set(x0,hh/2,sd*8);m.castShadow=m.receiveShadow=true;outline(m,1.004);g.add(m);
// Schweifgiebel: gestuft, weiß abgesetzt
const st=[[5.6,1.1],[3.8,1.0],[2.2,.9]];let y=hh;st.forEach(([w,h2],k)=>{const s=new THREE.Mesh(new THREE.BoxGeometry(w,h2,.6),M(0xffffff,{map:bk}));s.position.set(x0,y+h2/2,sd*4.8);s.castShadow=true;outline(s,1.01);g.add(s);bx(w+.12,.14,.7,M(0xf4f0e6),x0,y+h2,sd*4.8,false);y+=h2});
const rf=new THREE.Mesh(new THREE.BoxGeometry(7.8,3.2,3.2),M(0x8a3a2a));rf.rotation.x=Math.PI/4;rf.position.set(x0,hh,sd*9);g.add(rf);
for(let r=0;r<2;r++)for(let c=0;c<3;c++){bx(1.1,1.5,.1,M(0xf4f0e6),x0-2.4+c*2.4,2+r*2.8,sd*4.46,1.03);bx(.8,1.2,.12,M(0x3a5a7a),x0-2.4+c*2.4,2+r*2.8,sd*4.42,false)}
bx(1.2,2.4,.12,M(0x2e5a3e),x0+(i%2?2.4:-2.4),1.2,sd*4.44,1.03)}
// Laden mit Schild
FXU.phSign=plane(g,3.6,.62,signT(900,156,'ALTWAREN · TRÖDEL',{fs:76,bg:'#3a2214'}),4,3.4,-4.38,0,{alphaTest:0});
bx(2.4,1.6,.1,M(0xffe2a8,{emissive:0x5a3a10}),4,1.6,-4.42,1.02);
// Straßenschild Mittelstraße an Eckhaus
plane(g,1.5,.36,signT(600,144,'MITTELSTRASSE',{fs:66,bg:'#f4f0e6',fg:'#1c2a5a',rim:'#1c2a5a'}),-12,3.1,-4.35,0,{alphaTest:0});
// Herbstbäume
for(let i=0;i<8;i++){const x0=-30+i*8+2;bx(.3,3,.3,M(0x5a3a22),x0,1.5,2.6,1.05);for(let k=0;k<5;k++){const f=new THREE.Mesh(new THREE.IcosahedronGeometry(1+rnd()*.5,0),M([0xe08a2a,0xc8502a,0xe8b040][k%3]));f.position.set(x0+(rnd()-.5)*1.6,3.6+rnd()*1.2,2.6+(rnd()-.5)*1.4);f.castShadow=true;outline(f,1.04);g.add(f)}}
FXU.leaves=[];for(let i=0;i<40;i++){const l=new THREE.Mesh(new THREE.PlaneGeometry(.12,.08),new THREE.MeshBasicMaterial({color:[0xe08a2a,0xc8502a,0xe8b040][i%3],side:THREE.DoubleSide}));g.add(l);FXU.leaves.push(l)}
const cT=cloudT();for(let i=0;i<6;i++){const c=new THREE.Mesh(new THREE.PlaneGeometry(26,11),new THREE.MeshBasicMaterial({map:cT,transparent:true,depthWrite:false,fog:false}));c.position.set(-60+i*24,36+rnd()*10,-70);g.add(c)}}
// ---------- Y: Gefängnishof ----------
{const g=grp('Y'),bx=B(g);const gr=new THREE.Mesh(new THREE.PlaneGeometry(40,40),M(0xffffff,{map:stoneT([8,8],'#a8a29a')}));gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;g.add(gr);
const bk=M(0xffffff,{map:brickT([6,2],2)});[[0,-9,18,.8],[0,9,18,.8]].forEach(([x,z,w,d])=>bx(w,8,d,bk,x,4,z,1.004));[[-9,0],[9,0]].forEach(([x,z])=>bx(.8,8,18,bk,x,4,z,1.004));
for(let i=0;i<6;i++){bx(.8,1.1,.1,dk,-6+i*2.4,5.5,-8.55,false);for(let k=0;k<3;k++)bx(.05,1.1,.12,M(0x8a8a98),-6.25+i*2.4+k*.25,5.5,-8.5,false)}
const ring=new THREE.Mesh(new THREE.RingGeometry(3.2,3.9,48),M(0x8a847c));ring.rotation.x=-Math.PI/2;ring.position.y=.01;ring.receiveShadow=true;g.add(ring)}
// ---------- ZI: Voigts Zimmer ----------
{const {g,bx,wall}=room('ZI',{X0:-3,X1:3,Z0:-3,Z1:4,HH:3.2,wall:wpT('#8a7a6a','#9a8a72','#b8a07a'),floor:tex(256,256,(x,w,h)=>{x.fillStyle='#6a4a2e';x.fillRect(0,0,w,h);for(let i=0;i<8;i++){x.fillStyle=`hsl(25,${30+rnd()*10}%,${24+rnd()*10}%)`;x.fillRect(i*32,0,30,h)}},[5,5]),win:[[-1.8,-.2]],sill:1.0,top:2.6,curt:0xa86a4a,ray:0xffd8a0});
// Bett, Stuhl mit Uniform, Waschtisch
bx(1.0,.45,2.0,oak,2.3,.22,1.4,1.03);bx(.95,.18,1.9,M(0xe8e0d0),2.3,.52,1.4,1.03);bx(.9,.15,.4,M(0xf4f0e6),2.3,.66,.6,1.04);
bx(.5,.06,.5,oakL,1.0,.5,-1.6,1.04);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,c])=>bx(.05,.5,.05,oakL,1.0+a*.2,.25,-1.6+c*.2,1.1));bx(.5,.7,.05,oakL,1.0,.9,-1.83,1.04);
FXU.chairCoat=plane(g,.6,1.05,coatT(),1.0,.95,-1.78,0);
FXU.cap=capMesh();FXU.cap.position.set(1.05,.54,-1.5);g.add(FXU.cap);
bx(.8,.8,.5,oak,-1.9,.4,-2.7,1.03);{const jug=new THREE.Mesh(new THREE.CylinderGeometry(.1,.14,.32,14),M(0xf0f0f6));jug.position.set(-1.9,.96,-2.7);g.add(jug);outline(jug,1.08)}
// Spiegel: Öffnung in der Rückwand mit gespiegeltem Raum dahinter (Spiegelbild = zweite Figur)
FXU.mirFr=[];const MX=.6,MY=1.65,MW=.9,MH=1.4;[[MW+.16,.1,MX,MY+MH/2+.05],[MW+.16,.1,MX,MY-MH/2-.05]].forEach(([w,h,x,y])=>bx(w,h,.08,brass,x,y,-2.97,1.05));[[MX-MW/2-.05],[MX+MW/2+.05]].forEach(([x])=>bx(.1,MH+.2,.08,brass,x,MY,-2.97,1.05));
const mg=new THREE.Mesh(new THREE.PlaneGeometry(MW,MH),new THREE.MeshBasicMaterial({color:0xc8d8f0,transparent:true,opacity:.14,depthWrite:false}));mg.position.set(MX,MY,-2.95);g.add(mg);
// Rückwand mit Loch: room() baute eine volle Rückwand, darum hier ein gespiegelter Raum dahinter und die Wand am Spiegel ausgeschnitten
g.children.forEach(c=>{if(c.isMesh&&c.geometry.type==='BoxGeometry'&&Math.abs(c.position.z-(-3.1))<.01&&c.geometry.parameters.width>5){c.visible=false;FXU.zBack=c}});
const wM=M(0xffffff,{map:wpT('#8a7a6a','#9a8a72','#b8a07a')});const wb=(w,h,x,y)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,.2),wM);m.position.set(x,y,-3.1);m.castShadow=m.receiveShadow=true;g.add(m)};
wb(MX-MW/2+3,3.2,(-3+MX-MW/2)/2,1.6);wb(3-(MX+MW/2),3.2,(MX+MW/2+3)/2,1.6);wb(MW,MY-MH/2,MX,(MY-MH/2)/2);wb(MW,3.2-(MY+MH/2),MX,(MY+MH/2+3.2)/2);
const mr=new THREE.Mesh(new THREE.BoxGeometry(3,3.2,3),new THREE.MeshLambertMaterial({map:wpT('#6a5e52','#7a6a5a','#8a7a62'),side:THREE.BackSide}));mr.position.set(MX,1.6,-4.6);g.add(mr);
// Abreißkalender an der Wand
FXU.zcal=new THREE.CanvasTexture(document.createElement('canvas'));FXU.zcal.encoding=THREE.sRGBEncoding;FXU.zcalM=plane(g,.42,.56,FXU.zcal,-.9,1.75,-2.98,0,{alphaTest:0});FXU.zcalK='';
FXU.zpages=[];for(let i=0;i<8;i++){const p=new THREE.Mesh(new THREE.PlaneGeometry(.42,.42),new THREE.MeshLambertMaterial({color:0xf6f0e0,side:THREE.DoubleSide}));p.visible=false;g.add(p);FXU.zpages.push(p)}}
// ---------- J: Mütze und ausgebreiteter Rock, Münzen ----------
{const g=G.J;FXU.jcap=capMesh();FXU.jcap.position.set(1.0,.92,-2.65);FXU.jcap.scale.setScalar(1.3);g.add(FXU.jcap);
FXU.jcoat=new THREE.Mesh(new THREE.PlaneGeometry(.62,1.05),new THREE.MeshLambertMaterial({map:coatT(),transparent:true,alphaTest:.05}));FXU.jcoat.rotation.x=-Math.PI/2;FXU.jcoat.position.set(3.4,.91,-2.8);FXU.jcoat.rotation.z=Math.PI/2;g.add(FXU.jcoat);
FXU.coins=[];for(let i=0;i<9;i++){const c=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.006,14),M(0xe0b850));c.position.set(2.0+(i%3)*.08,.905+Math.floor(i/3)*.007,-2.55+(i%2)*.03);g.add(c);FXU.coins.push(c)}}
// ---------- F: Kündigungszettel ----------
{const g=G.F;FXU.kz=plane(g,.42,.3,txtT(420,300,(x,w,h)=>{x.fillStyle='#f6eedc';x.fillRect(0,0,w,h);x.strokeStyle=INK;x.lineWidth=6;x.strokeRect(3,3,w-6,h-6);x.fillStyle='#b8302a';x.font='bold 56px '+serif;x.fillText('KÜNDIGUNG',w/2,80);x.fillStyle='#1c2050';x.font='40px Pinyon';x.fillText('W. Voigt',w/2,180);x.fillStyle=INK;x.font='26px '+serif;x.fillText('zum 6. Oktober 1906',w/2,250)}),-5.05,1.35,-4.38,0,{alphaTest:0});FXU.kz.visible=false}
});
// Kalender-Textur: Wochentag + Datum
function zcalDraw(k){const c=FXU.zcal.image;c.width=300;c.height=400;const x=c.getContext('2d');const [m,d,wd]=k.split('|');x.fillStyle='#f6f0e0';x.fillRect(0,0,300,400);x.fillStyle='#b8302a';x.fillRect(0,0,300,84);x.fillStyle='#fff';x.textAlign='center';x.font='bold 40px '+serif;x.fillText(m,150,58);
x.fillStyle=d==='16'?'#b8302a':INK;x.font='bold 160px '+serif;x.fillText(d,150,250);x.fillStyle=INK;x.font='bold 36px '+serif;x.fillText(wd,150,320);x.font='28px '+serif;x.fillText('1906',150,370);x.strokeStyle=INK;x.lineWidth=8;x.strokeRect(4,4,292,392);FXU.zcal.needsUpdate=true}
(window.FXH=window.FXH||[]).push((t,s)=>{
if(FXU.leaves){const on=s.loc==='PH';FXU.leaves.forEach((l,i)=>{l.visible=on;if(on){const a=((t*.25+hs(i,1))%1);l.position.set(s.lx!=null?s.lx+(hs(i,2)-.5)*14:(hs(i,2)-.5)*30,5-a*5,(hs(i,3)-.5)*6);l.rotation.set(t*2+i,t*3+i,0);if(Math.hypot(l.position.x+OX.PH-cam.position.x,l.position.y-cam.position.y,l.position.z-cam.position.z)<1.6)l.visible=false}})}
if(FXU.kz)FXU.kz.visible=s.k==='kuend';
if(FXU.zcal&&s.loc==='ZI'){const WD=['SONNTAG','MONTAG','DIENSTAG','MITTWOCH','DONNERSTAG','FREITAG','SAMSTAG'];let d=16;if(s.k==='flip'){const u=cl01((t-s.t-.2)/(s.e-s.t-1.0));d=Math.min(16,7+Math.floor(u*9.99))}
const key='OKTOBER|'+d+'|'+WD[(d+0)%7];if(FXU.zcalK!==key){FXU.zcalK=key;zcalDraw(key)}
FXU.zpages.forEach((p,i)=>{if(s.k!=='flip'){p.visible=false;return}const t0=s.t+.2+i*(s.e-s.t-1.0)/8,a=(t-t0)/.9;p.visible=a>0&&a<1;if(p.visible){p.position.set(-.9+a*.5+Math.sin(a*6+i)*.1,1.85-a*1.6,-2.9+a*.6);p.rotation.set(a*3+i,a*2,a*4)}})}
if(FXU.chairCoat){FXU.chairCoat.visible=s.loc==='ZI'&&!s.dressed;FXU.cap.visible=FXU.chairCoat.visible}
if(FXU.jcoat&&s.loc==='J'){const u=s.k==='coat'?ss(cl01((t-s.t)/.6)):(s.k==='coins'?1:0);FXU.jcoat.visible=s.k==='coat'||s.k==='coins';FXU.jcoat.scale.set(.25+.75*u,1,1);FXU.jcap.visible=s.k==='cap'||s.k==='coat'||s.k==='coins';
FXU.coins.forEach((c,i)=>{const tc=s.t+.2+i*.15;c.visible=s.k==='coins'?t>tc:true;c.position.x=s.k==='coins'?2.0+(i%3)*.08:2.0+(i%3)*.08})}
});
// ---------- Shots Kapitel 3 ----------
(window.CHB=window.CHB||[]).push(()=>{const b=n=>BEAT[n],SHP=(n,c,o)=>SH.push(N(b(n),c,o));
const circ=(r,cx,cz,ph,dur,n)=>{const P=[];for(let i=0;i<=n;i++){const a=ph+i/n*Math.PI*2*dur/8;P.push([i*dur/n,cx+r*Math.cos(a),cz+r*Math.sin(a)])}return P};
SHP(50,'J',{k:'uni',L:'WARM',fov:44,h0:b(50),tl:b(51),a:[.9,1.9,1.2],l0:[.6,1.9,-3.3],b:[.7,1.95,-1.4],l:[.6,1.95,-3.3],dr:[.1,0,0],ch:[]});
SHP(51,'ST',{k:'offwalk',L:'TAG',fov:68,h0:b(51),tl:b(52),a:[-15,1.5,2.6],l0:[-8,1.5,-4],b:[-8,1.5,2.2],l:[-1,1.5,-4],dr:[0,0,0],ch:[['OF',-10,-3.4,[[0,-10,-3.4],[3.2,-3,-3.4]]],['C1',-6.5,-3.4,[[0,-6.5,-3.4],[.6,-6.5,-3.4],[1.4,-6.6,-2.0]]],['SW',-4.5,-3.6,[[0,-4.5,-3.6],[1.4,-4.5,-3.6],[2.2,-4.6,-5.2]]],['W1',-2.6,-3.3,[[0,-2.6,-3.3],[2.2,-2.6,-3.3],[3.0,-2.6,-2.0]]]]});
SHP(52,'ST',{k:'macro',L:'TAG',fov:24,h0:b(52),tl:b(53),a:[-1.2,1.35,-1.7],l0:[0,1.15,-3.4],b:[-.6,1.45,-2.0],l:[.1,1.4,-3.4],dr:[.1,0,0],ch:[['OF',0,-3.4]]});
SHP(53,'ST',{k:'salute',L:'TAG',fov:58,h0:b(53),tl:b(54),fast:1,a:[1.6,.35,-.4],l0:[0,1.9,-3.6],b:[.9,.45,-1.2],l:[0,2.1,-3.6],dr:[.2,0,0],ch:[['G1',-1.2,-3.6],['G2',0,-3.7],['G3',1.2,-3.6]]});
SHP(54,'I',{k:'jump',L:'LAMPE',fov:46,h0:b(54),tl:b(55),fast:1,a:[2.9,1.3,.6],l0:[0,1.3,-1.5],b:[2.8,1.4,-.2],l:[-.4,1.5,-1.7],dr:[.15,0,0],ch:[['BE',.1,-3.0],['W2',-1.5,-1.6],['W1',1.4,-1.8]]});
SHP(55,'ST',{k:'gutter',L:'TAG',fov:50,h0:b(55),tl:b(56),a:[-2,5.5,2.2],l0:[0,.6,-5],b:[1,4.6,1.4],l:[2,.6,-5],dr:[0,0,0],ch:[['OF',-5,-5.4,[[0,-5,-5.4],[2.2,3,-5.4]]],['C1',0,-5.6,[[0,0,-5.6],[.4,0,-5.6],[1.0,.2,-3.9]]],['SW',2,-5.2,[[0,2,-5.2],[.9,2,-5.2],[1.5,2.1,-3.8]]]]});
SHP(56,'C',{k:'listen',L:'KALT',fov:40,h0:b(56),tl:b(57),a:[.25,1.5,3.6],l0:[1.3,1.1,-1.0],b:[.9,1.45,1.0],l:[1.4,1.4,-1.1],dr:[.1,0,0],taln:300,ch:[['VC',1.45,-1.1,0,0,.32]]});
SHP(57,'Y',{k:'yard',L:'KALT',fov:55,h0:b(57),tl:b(58),a:[0,8.5,7.5],l0:[0,.5,0],b:[1.5,6.5,5.5],l:[0,.6,-.2],orb:.3,dr:[0,0,0],ch:[['WA',0,-.4],['HA',3.5,0,circ(3.5,0,0,0,5.2,40)],['HB',0,3.5,circ(3.5,0,0,1.25,5.2,40)],['HC',-3.5,0,circ(3.5,0,0,2.5,5.2,40)],['HD',0,-3.5,circ(3.5,0,0,3.75,5.2,40)],['HE',2.5,-2.5,circ(3.5,0,0,5.0,5.2,40)]]});
SHP(58,'PH',{k:'dutch',L:'HERBST',fov:58,h0:b(58),tl:b(59),a:[-16,1.6,2.2],l0:[-14,3,-5],b:[-6,1.7,2.2],l:[-4,3.4,-5],dr:[0,0,0],lx:-10,ch:[['VC',-15,-2.0,[[0,-15,-2.0],[4.1,-7,-2.0]]],['SW',-11,-2.8,[[0,-11,-2.8],[4.1,-14,-2.8]]]]});
SHP(59,'PH',{k:'sign',L:'HERBST',fov:46,h0:b(59),tl:b(60),fast:1,a:[2,1.6,1.5],l0:[4,3.2,-4.4],b:[3.2,2.6,-1.4],l:[4,3.4,-4.4],dr:[.15,0,0],lx:4,ch:[]});
SHP(60,'PH',{k:'gable',L:'HERBST',fov:52,h0:b(60),tl:b(61),a:[-12,11,-1],l0:[-12,8,-5],b:[-12.4,3.6,-1.6],l:[-12,3.1,-4.4],dr:[.1,0,0],lx:-12,ch:[]});
SHP(61,'J',{k:'track',L:'WARM',fov:46,h0:b(61),tl:b(62),a:[-2.6,1.4,2.5],l0:[-3.5,1.4,-1.5],b:[.4,1.3,.4],l:[2.0,1.1,-2.6],dr:[0,0,0],ch:[['VC',1.4,-1.8],['TH',2.6,-3.4]]});
SHP(62,'J',{k:'cap',L:'WARM',fov:32,h0:b(62),tl:b(63),fast:1,a:[1.0,1.35,-1.9],l0:[1.0,.95,-2.65],b:[1.0,1.2,-2.15],l:[1.0,.98,-2.65],orb:.5,dr:[0,0,0],ch:[]});
SHP(63,'J',{k:'coat',L:'WARM',fov:36,h0:b(63),tl:b(64),a:[3.4,2.2,-2.1],l0:[3.4,.9,-2.8],b:[3.4,1.9,-2.5],l:[3.4,.9,-2.8],orb:.4,dr:[0,0,0],ch:[]});
SHP(64,'J',{k:'coins',L:'WARM',fov:40,h0:b(64),tl:b(65),a:[3.9,1.4,-.9],l0:[2.4,1.2,-3.2],b:[3.5,1.35,-1.4],l:[2.4,1.25,-3.3],dr:[.1,0,0],ch:[['TH',2.4,-3.35]]});
SHP(65,'F',{k:'kuend',L:'SONNE',fov:34,h0:b(65),tl:b(66),a:[-4.7,1.6,-3.0],l0:[-5.3,1.45,-4.4],b:[-4.9,1.5,-3.5],l:[-5.25,1.5,-4.4],orb:.3,dr:[0,0,0],cal:['OKTOBER','6','1906'],ch:[]});
SHP(66,'ZI',{k:'flip',L:'MORGEN',fov:36,h0:b(66),tl:b(67),a:[-.6,1.7,-1.6],l0:[-.9,1.75,-3],b:[-.75,1.75,-2.1],l:[-.9,1.75,-3],dr:[.1,0,0],ch:[]});
SHP(67,'ZI',{k:'tired',L:'MORGEN',fov:44,h0:b(67),tl:b(68),a:[2.4,1.5,2.4],l0:[.6,1.0,-1.2],b:[1.6,1.3,.8],l:[.6,1.1,-1.3],dr:[.1,0,0],ch:[['VC',.2,-1.0]]});
SHP(68,'ZI',{k:'coaton',L:'MORGEN',fov:44,h0:b(68),tl:b(69),a:[1.8,1.5,1.2],l0:[.3,1.4,-1.0],b:[-1.0,1.5,1.3],l:[.3,1.4,-1.0],dr:[0,0,0],dressed:1,ch:[['VO',.3,-1.0]]});
SHP(69,'ZI',{k:'mirror',L:'MORGEN',fov:40,h0:b(69),tl:b(70),a:[.45,1.7,-.2],l0:[.6,1.65,-3.0],b:[.55,1.68,-.9],l:[.6,1.65,-3.0],dr:[0,0,0],fov:34,dressed:1,ch:[['VR',.6,-5.2]]});
SHP(70,'ZI',{k:'straight',L:'MORGEN',fov:46,h0:b(70),tl:b(71),fast:1,a:[1.4,.4,1.0],l0:[.3,1.5,-1.2],b:[1.1,.5,.4],l:[.3,1.7,-1.2],dr:[.1,0,0],dressed:1,ch:[['VO',.3,-1.2]]});
SHP(71,'ZI',{k:'hero',L:'MORGEN',fov:52,h0:b(71),tl:b(72)-.6,a:[.4,.3,1.6],l0:[.3,1.7,-1.2],b:[.35,.6,.2],l:[.3,2.0,-1.2],dr:[.1,0,0],orb:.2,dressed:1,ch:[['VO',.3,-1.2]]});
addT(PT,{OF:[[b(51),'walk'],[b(52),'stand'],[b(55),'walk'],[b(56),'stand']],C1:[[b(51),'walk'],[b(52),'stand'],[b(55),'walk'],[b(56),'stand']],SW:[[b(51),'walk'],[b(52),'stand'],[b(55),'walk'],[b(56),'stand'],[b(58),'walk'],[b(59),'stand']],W1:[[b(51),'walk'],[b(52),'stand'],[b(54),'trip'],[b(54)+.5,'wide'],[b(55),'stand']],
G1:[[b(53),'stand'],[b(53)+.35,'salute']],G2:[[b(53),'stand'],[b(53)+.45,'salute']],G3:[[b(53),'stand'],[b(53)+.55,'salute']],BE:[[b(54),'trip'],[b(54)+.5,'wide'],[b(55),'hold']],W2:[[b(54),'trip'],[b(54)+.55,'wide'],[b(55),'hold']],
WA:[[b(57),'fist']],HA:[[b(57),'walk']],HB:[[b(57),'walk']],HC:[[b(57),'walk']],HD:[[b(57),'walk']],HE:[[b(57),'walk']],
VC:[[b(56),'stand'],[b(58),'walk'],[b(59),'stand'],[b(61),'hold'],[b(62),'stand'],[b(67),'stand']],TH:[[0,'hold']],VO:[[b(68),'hold'],[b(68)+.7,'stand'],[b(70),'stand']],VR:[[0,'stand']]});
for(let i=0;i<5;i++)PT.WA.push([b(57)+i*1.0,'fist'],[b(57)+i*1.0+.5,'point']);
addT(FT,{OF:[[b(51),'proud']],C1:[[b(51),'shock']],SW:[[b(51),'shock'],[b(58),'happy']],W1:[[b(51),'worried'],[b(54),'shock']],G1:[[b(53),'focus']],G2:[[b(53),'focus']],G3:[[b(53),'focus']],BE:[[b(54),'shock']],W2:[[b(54),'shock']],
WA:[[b(57),'scream']],HA:[[0,'tired']],HB:[[0,'tired']],HC:[[0,'sad']],HD:[[0,'tired']],HE:[[0,'sad']],
VC:[[b(56),'focus'],[b(58),'neutral'],[b(59),'smug'],[b(61),'focus'],[b(67),'tired']],TH:[[0,'focus']],VO:[[b(68),'neutral'],[b(69),'focus'],[b(70),'proud'],[b(71),'smug']],VR:[[0,'focus']]});
VMT['OF@'+b(51)]='side';VMT['OF@'+b(55)]='side';VMT['VC@'+b(58)]='side';VMT['SW@'+b(58)]='side';['HA','HB','HC','HD','HE'].forEach(k=>VMT[k+'@'+b(57)]='side');});
