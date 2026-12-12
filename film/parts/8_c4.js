// ===== Kapitel 4: The Borrowed Army =====
Object.assign(OX,{SR:2000,SP:2100});
Object.assign(SPEC,{
GF:{S:.75,c:['#3a4e7e','#2a3a64','#1c284a'],hat:'pickel',hc:'#1c1d28',col:'uni',stache:1,mc:'#8a5a2a'},
G4:{S:.75,c:['#3a4e7e','#2a3a64','#1c284a'],hat:'pickel',hc:'#1c1d28',col:'uni'},
G5:{S:.75,c:['#3a4e7e','#2a3a64','#1c284a'],hat:'pickel',hc:'#1c1d28',col:'uni',stache:1,mc:'#2a2a2a'},
G6:{S:.75,c:['#3a4e7e','#2a3a64','#1c284a'],hat:'pickel',hc:'#1c1d28',col:'uni'},
G7:{S:.75,c:['#3a4e7e','#2a3a64','#1c284a'],hat:'pickel',hc:'#1c1d28',col:'uni',stache:1,mc:'#7a5434'},
G8:{S:.75,c:['#3a4e7e','#2a3a64','#1c284a'],hat:'pickel',hc:'#1c1d28',col:'uni'},
G9:{S:.75,c:['#3a4e7e','#2a3a64','#1c284a'],hat:'pickel',hc:'#1c1d28',col:'uni',stache:1,mc:'#3a2a1a'}});
const SQ=['GF','G1','G2','G3','G4'],SQ2=['G5','G6','G7','G8','G9'],ARMY=SQ.concat(SQ2);
// Marschformation: Zweierreihe hinter dem Führer, Bewegung entlang x
function colm(ids,x0,x1,z0,dur,lead,gap){const g=gap||1.0;return ids.map((id,i)=>{const r=Math.floor(i/2)+(lead?1:0),sd=i%2?.55:-.55,dx=Math.sign(x0-x1)||1;const a=x0+dx*r*g,b=x1+dx*r*g;return[id,a,z0+sd,[[0,a,z0+sd],[dur,b,z0+sd]]]})}
function rowz(ids,x,z0,dz){return ids.map((id,i)=>[id,x,z0+i*dz])}
(window.SETB=window.SETB||[]).push(()=>{
const oak=M(0xffffff,{map:oakT([1,1],'#5a3220')}),dk=M(0x2a2a36);
const grp=k=>{const g=new THREE.Group();g.position.x=OX[k];g.visible=false;S.add(g);G[k]=g;RAYS[k]=[];DUST[k]=[];return g};
const B=g=>(w,h,d,m,x,y,z,ol)=>add(g,new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m),x,y,z,ol);
const grassT=tex(256,256,(x,w,h)=>{x.fillStyle='#6a9a3e';x.fillRect(0,0,w,h);for(let i=0;i<500;i++){x.fillStyle=`hsl(${85+rnd()*20},${40+rnd()*20}%,${30+rnd()*15}%)`;x.fillRect(rnd()*w,rnd()*h,3,8)}},[30,30]);
// ---------- SR: Schießstand ----------
{const g=grp('SR'),bx=B(g);const gr=new THREE.Mesh(new THREE.PlaneGeometry(120,80),M(0xffffff,{map:grassT}));gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;g.add(gr);
const berm=new THREE.Mesh(new THREE.BoxGeometry(30,4,4),M(0x8a6a4a));berm.position.set(0,1.6,-14);berm.rotation.x=-.25;berm.castShadow=berm.receiveShadow=true;outline(berm,1.01);g.add(berm);
const tT=tex(256,256,(x,w,h)=>{x.fillStyle='#f4ecd6';x.fillRect(0,0,w,h);[110,85,60,35,12].forEach((r,i)=>{x.fillStyle=i%2?'#f4ecd6':'#1c1c24';x.beginPath();x.arc(128,128,r,0,7);x.fill()});x.fillStyle='#c8302a';x.beginPath();x.arc(128,128,10,0,7);x.fill()});
for(let i=0;i<6;i++){const x0=-7.5+i*3;bx(.12,1.6,.12,oak,x0,.8,-11,1.08);plane(g,1.3,1.3,tT,x0,2.0,-10.9,0,{alphaTest:0})}
bx(5,2.6,3,M(0xffffff,{map:oakT([2,1],'#6a4a2a')}),12,1.3,-4,1.02);{const r=new THREE.Mesh(new THREE.BoxGeometry(5.6,.2,3.8),M(0x8a3a2a));r.position.set(12,2.7,-4);r.rotation.x=.12;g.add(r)}
plane(g,3.4,.5,signT(680,100,'SCHIESSSTAND',{fs:60,bg:'#3a2214'}),12,2.1,-2.48,0,{alphaTest:0});
for(let i=0;i<14;i++){const x0=-24+i*3.6;const t=new THREE.Mesh(new THREE.ConeGeometry(1.2,4,7),M(0x2e5a3e));t.position.set(x0,2.6,-20-rnd()*3);t.castShadow=true;outline(t,1.03);g.add(t)}
FXU.smoke=[];for(let i=0;i<10;i++){const s=glowS(0xf0f0f0,.5,.6);g.add(s);FXU.smoke.push(s)}
const cT=cloudT();for(let i=0;i<6;i++){const c=new THREE.Mesh(new THREE.PlaneGeometry(26,11),new THREE.MeshBasicMaterial({map:cT,transparent:true,depthWrite:false,fog:false}));c.position.set(-60+i*24,34+rnd()*10,-70);g.add(c)}}
// ---------- L: zweiter Zug für die Fahrt durch die Felder ----------
if(FXU.train){FXU.train2=FXU.train.clone();FXU.train2.position.set(-30,0,-12);G.L.add(FXU.train2);
for(let i=0;i<60;i++)add(G.L,new THREE.Mesh(new THREE.BoxGeometry(.25,.06,2.4),M(0x5a4030)),-60+i*2,.03,-12,false);[-12.7,-11.3].forEach(z=>add(G.L,new THREE.Mesh(new THREE.BoxGeometry(160,.1,.1),M(0x7a7a84)),0,.05,z,false));
FXU.steam2=[];for(let i=0;i<14;i++){const s=glowS(0xffffff,1,.7);G.L.add(s);FXU.steam2.push(s)}}
// ---------- SP: Köpenick an der Spree aus der Luft ----------
{const g=grp('SP'),bx=B(g);const w=new THREE.Mesh(new THREE.PlaneGeometry(400,400),M(0xffffff,{map:tex(256,256,(x,ww,h)=>{x.fillStyle='#4a7aa8';x.fillRect(0,0,ww,h);x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=3;for(let i=0;i<40;i++){const a=rnd()*ww,b=rnd()*h;x.beginPath();x.moveTo(a,b);x.lineTo(a+30,b);x.stroke()}},[30,30])}));w.rotation.x=-Math.PI/2;w.receiveShadow=true;g.add(w);
const isl=new THREE.Mesh(new THREE.CylinderGeometry(22,24,1,28),M(0xffffff,{map:grassT}));isl.position.y=.2;isl.scale.z=.6;isl.receiveShadow=true;outline(isl,1.005);g.add(isl);
[[-70,-30],[70,30]].forEach(([x0,z0])=>{const sh=new THREE.Mesh(new THREE.BoxGeometry(80,1,120),M(0xffffff,{map:grassT}));sh.position.set(x0+Math.sign(x0)*0,.2,z0*0);sh.position.x=x0;sh.receiveShadow=true;g.add(sh)});
const cols=[0xd8c090,0xc8a070,0xe0d0b0,0xd0b898,0xb8583a];for(let i=0;i<46;i++){const a=rnd()*Math.PI*2,r=4+rnd()*15,x0=Math.cos(a)*r,z0=Math.sin(a)*r*.55;if(Math.abs(x0+2)<5&&Math.abs(z0-2)<4)continue;const h=2+rnd()*2;bx(3,h,2.6,M(cols[i%5]),x0,h/2+.7,z0,1.02);const rf=new THREE.Mesh(new THREE.BoxGeometry(3.1,1.6,1.6),M(0xa84a32));rf.rotation.x=Math.PI/4;rf.position.set(x0,h+.7,z0);g.add(rf)}
// Rathaus mit Turm, rot, in der Inselmitte
bx(8,5,4,M(0xb8583a),-2,3.2,2,1.01);bx(1.8,11,1.8,M(0xb8583a),-5.6,6.2,2,1.01);{const sp=new THREE.Mesh(new THREE.ConeGeometry(1.3,4,4),M(0x3a5a4a));sp.rotation.y=Math.PI/4;sp.position.set(-5.6,13.6,2);g.add(sp);outline(sp,1.03)}
// Kirche und Brücken
bx(2.4,6,5,M(0xe0d0b0),8,3.5,-3,1.01);{const sp=new THREE.Mesh(new THREE.ConeGeometry(1,6,4),M(0x3a5a4a));sp.position.set(8,9.5,-5);g.add(sp)}
[[-24,0,22],[24,-2,22]].forEach(([x0,z0,L])=>{bx(L,.5,2.4,M(0xd8ccb4),x0,1.2,z0,1.01);for(let i=0;i<5;i++)bx(.8,1.2,.8,M(0xd8ccb4),x0-L/2+i*L/4,.6,z0,1.02)});
for(let i=0;i<20;i++){const t=new THREE.Mesh(new THREE.IcosahedronGeometry(1.3,0),M(0x4a7a3a));const a=rnd()*Math.PI*2;t.position.set(Math.cos(a)*19,1.8,Math.sin(a)*11);g.add(t);outline(t,1.04)}
const cT=cloudT();for(let i=0;i<8;i++){const c=new THREE.Mesh(new THREE.PlaneGeometry(30,12),new THREE.MeshBasicMaterial({map:cT,transparent:true,opacity:.8,depthWrite:false,fog:false}));c.position.set(-60+i*18,30+rnd()*6,-20+rnd()*40);c.rotation.x=-1.2;g.add(c)}}
// ---------- A: Ortsschild STADT CÖPENICK ----------
{const g=G.A;add(g,new THREE.Mesh(new THREE.BoxGeometry(.1,2.4,.1),dk),9,1.2,9,1.1);
plane(g,2.0,.8,signT(600,240,'STADT CÖPENICK',{fs:54,bg:'#f4d040',fg:'#1c1c24',rim:'#1c1c24',lw:14}),9,2.6,9.06,0,{alphaTest:0})}
});
(window.FXH=window.FXH||[]).push((t,s)=>{
if(FXU.cl&&s.k==='tl')FXU.cl.forEach((c,i)=>{c.position.x=-60+i*24+(t-s.t)*14});
if(FXU.smoke){const on=s.loc==='SR'&&s.k==='range';FXU.smoke.forEach((p,i)=>{p.visible=on;if(on){const a=((t*.9+i/10)%1);p.position.set(-7.5+(i%6)*3+.6,1.6+a*1.5,-5+a*1.2);p.material.opacity=.6*(1-a);p.scale.setScalar(.4+a*1.6)}})}
if(FXU.train2&&s.loc==='L'){const on=s.k==='ride';FXU.train2.visible=on;const tx=on?lerp(-26,-4,(t-s.t)/(s.e-s.t)):-30;FXU.train2.position.x=tx;FXU.steam2.forEach((p,i)=>{p.visible=on;const a=((t*.8+i/14)%1);p.position.set(tx+2.2-a*6,3.8+a*4,-12+(hs(i,2)-.5)*a*2);p.material.opacity=.7*(1-a);p.scale.setScalar(1+a*3)})}
});
// ---------- Shots Kapitel 4 ----------
(window.CHB=window.CHB||[]).push(()=>{const b=n=>BEAT[n],SHP=(n,c,o)=>SH.push(N(b(n),c,o)),d=n=>b(n+1)-b(n);
const ROW=rowz(SQ,5.5,-1.6,.8);
SHP(72,'ST',{k:'corner',L:'TAG',fov:64,h0:b(72),tl:b(73),a:[-1,1.5,-1.5],l0:[3.9,1.8,4.4],b:[.5,1.45,-.4],l:[3.9,1.7,4.4],dr:[0,0,0],ch:[['VO',3.9,4.4]]});
SHP(73,'ST',{k:'wait',L:'TAG',fov:44,h0:b(73),tl:b(74),a:[1.2,1.5,1.0],l0:[3.9,1.6,4.4],b:[2.7,1.65,2.6],l:[3.9,1.75,4.4],dr:[0,0,0],ch:[['VO',3.9,4.4]]});
SHP(74,'ST',{k:'tl',L:'TAG',fov:56,h0:b(74),tl:b(75),a:[-.5,2,-1.2],l0:[3.5,2,4.4],b:[-2.5,9,-3.6],l:[4,2.5,4.4],dr:[0,0,0],calm:1,ch:[['VO',3.9,4.4],['C1',-9,3.4,[[0,-9,3.4],[1.4,12,3.4]]],['SW',12,-3.4,[[0,12,-3.4],[1.8,-9,-3.4]]],['W1',-10,-2.8,[[0,-10,-2.8],[1.2,1,-2.8],[2.8,12,-2.8]]],['W2',11,3.0,[[0,11,3.0],[1.0,11,3.0],[2.6,-9,3.0]]]]});
SHP(75,'ST',{k:'march',L:'TAG',fov:50,h0:b(75),tl:b(76),a:[6.4,1.1,0],l0:[14,1.5,0],b:[4.6,1.2,.2],l:[11,1.5,0],dr:[0,0,0],ch:colm(SQ,15,11.2,0,d(75),0,1.0)});
SHP(76,'ST',{k:'profile',L:'TAG',fov:48,h0:b(76),tl:b(77),a:[11.5,1.3,4.6],l0:[11.5,1.3,0],b:[8.4,1.3,4.6],l:[8.4,1.3,0],dr:[0,0,0],ch:colm(SQ,12,8.6,0,d(76),0,1.0)});
SHP(77,'ST',{k:'block',L:'TAG',fov:48,h0:b(77),tl:b(78),a:[-.8,2.0,-1.0],l0:[5.5,1.5,0],b:[-.2,1.95,-.8],l:[5.5,1.5,0],dr:[0,0,0],ch:[['VO',2,-1.6,[[0,2,-1.6],[.8,2,-.3]]]].concat(ROW)});
SHP(78,'ST',{k:'order',L:'TAG',fov:44,h0:b(78),tl:b(79),fast:1,a:[5.2,1.6,.4],l0:[2,1.7,-.3],b:[3.5,1.75,-.2],l:[2,1.85,-.3],dr:[0,0,0],ch:[['VO',2,-.3]]});
SHP(79,'ST',{k:'heels',L:'TAG',fov:52,h0:b(79),tl:b(80),a:[7.8,7.2,3.4],l0:[5.5,0,0],b:[7.0,5.8,2.4],l:[5.5,.2,0],dr:[0,0,0],ch:ROW.concat([['VO',2,-.3]])});
SHP(80,'ST',{k:'f1',L:'TAG',fov:40,h0:b(80),tl:b(81),fast:1,a:[2.6,1.6,-1.6],l0:[5.5,1.6,-1.6],b:[3.4,1.62,-1.6],l:[5.5,1.65,-1.6],dr:[0,0,0],ch:ROW});
SHP(81,'ST',{k:'f2',L:'TAG',fov:40,h0:b(81),tl:b(82),fast:1,a:[2.6,1.6,-.8],l0:[5.5,1.6,-.8],b:[3.4,1.62,-.8],l:[5.5,1.65,-.8],dr:[0,0,0],ch:ROW});
SHP(82,'ST',{k:'track1',L:'TAG',fov:42,h0:b(82),tl:b(83),a:[3.2,1.62,-2.2],l0:[5.5,1.62,-2.2],b:[3.2,1.62,.8],l:[5.5,1.62,.8],dr:[0,0,0],calm:1,ch:ROW});
SHP(83,'ST',{k:'track2',L:'TAG',fov:42,h0:b(83),tl:b(84),a:[3.4,1.6,1.8],l0:[5.5,1.6,1.8],b:[3.4,1.6,-2.4],l:[5.5,1.6,-2.4],dr:[0,0,0],calm:1,ch:ROW});
SHP(84,'ST',{k:'sil',L:'TAG',fov:70,h0:b(84),tl:b(85),a:[3.0,.25,-1.4],l0:[2,2.0,-.3],b:[2.8,.35,-.9],l:[2,2.4,-.3],dr:[0,0,0],ch:[['VO',2,-.3]]});
SHP(85,'ST',{k:'sal',L:'TAG',fov:50,h0:b(85),tl:b(86),fast:1,a:[3.6,1.4,-6],l0:[4,1.3,0],b:[3.3,1.45,-4.8],l:[4,1.4,0],dr:[0,0,0],ch:ROW.concat([['VO',2,-.3]])});
SHP(86,'SR',{k:'range',L:'TAG',fov:56,h0:b(86),tl:b(87),a:[0,1.5,6],l0:[0,1.4,-6],b:[-5,7,10],l:[0,.5,-5],dr:[0,0,0],ch:rowz(SQ2,-6.9,-5,0).map((e,i)=>[e[0],-6.9+i*3,-5]).concat([['G6x',0,0]]).filter(e=>SPEC[e[0]])});
SHP(87,'SR',{k:'grow',L:'TAG',fov:56,h0:b(87),tl:b(88),fast:1,a:[2,1.6,4],l0:[2,1.3,-1],b:[4,2.6,9],l:[1,1.0,-1.5],dr:[0,0,0],ch:[['VO',-1,0]].concat(colm(ARMY,0,0,0,1,1,.9).map(e=>[e[0],e[1],e[2]]))});
SHP(88,'ST',{k:'lead',L:'TAG',fov:72,h0:b(88),tl:b(89),a:[-3.6,.35,0],l0:[4,2.3,0],b:[-5.6,.4,0],l:[1.5,2.5,0],dr:[0,0,0],ch:[['VO',3,0,[[0,3,0],[d(88),-1.3,0]]]].concat(colm(ARMY,3,-1.3,0,d(88),1,1.0))});
SHP(89,'BF',{k:'board',L:'TAG',fov:50,h0:b(89),tl:b(90),a:[-3,2.3,9.5],l0:[0,1.8,1],b:[-2,2.2,8],l:[1,1.8,1],dr:[0,0,0],trainX0:0,ch:[['VO',-2,2.2,[[0,-2,2.2],[d(89),-1,1.0]],0,.9]].concat(ARMY.slice(0,6).map((id,i)=>[id,-.5+i*.9,2.6+(i%2)*.6,[[0,-.5+i*.9,2.6+(i%2)*.6],[d(89),-.5+i*.9,1.0]],0,.9]))});
SHP(90,'L',{k:'ride',L:'MORGEN',fov:50,h0:b(90),tl:b(91),a:[-22,2,-4],l0:[-22,2.2,-12],b:[-8,2.2,-4],l:[-8,2.2,-12],dr:[0,0,0],calm:1,ch:[]});
SHP(91,'SP',{k:'air',L:'TAG',fov:58,h0:b(91),tl:b(92),a:[30,22,40],l0:[0,2,0],b:[18,16,28],l:[-3,3,2],dr:[0,0,0],ch:[]});
SHP(92,'A',{k:'reveal',L:'TAG',fov:58,h0:b(92),tl:b(93),a:[3,1.4,32],l0:[0,5,0],b:[10,14,40],l:[-4,10,0],dr:[0,0,0],ch:[]});
SHP(93,'A',{k:'tower',L:'TAG',fov:75,h0:b(93),tl:b(94),a:[-8,1.6,14],l0:[-15,6,-2],b:[-9,2,12.5],l:[-15,40,-2],dr:[0,0,0],calm:1,ch:[]});
SHP(94,'A',{k:'csign',L:'TAG',fov:50,h0:b(94),tl:b(95),fast:1,a:[6.6,1.7,16],l0:[9,2.5,9],b:[8.3,2.4,12.8],l:[9,2.6,9],dr:[0,0,0],ch:[]});
SHP(95,'A',{k:'plaza',L:'TAG',fov:58,h0:b(95),tl:b(96)-1.0,a:[2,10,24],l0:[0,4,0],b:[4,2.0,15],l:[0,2.4,4],dr:[0,0,0],calm:1,ch:[['VO',13,11,[[0,13,11],[2.2,13,11],[d(95),8.5,11]]]].concat(colm(SQ,13,8.5,11.6,d(95),1,1.0).map(e=>{e[3]=[[0,e[1],e[2]],[2.2,e[1],e[2]],[d(95),e[3][1][1],e[2]]];return e}))});
// Posen und Gesichter
const P={VO:[[b(72),'stand'],[b(73),'pocket'],[b(74),'stand'],[b(77),'walk'],[b(77)+.8,'stand'],[b(78),'point'],[b(79),'stand'],[b(84),'fist'],[b(85),'salute'],[b(87),'point'],[b(88),'walk'],[b(89),'walk'],[b(90),'stand'],[b(95),'stand'],[b(95)+2.2,'walk']]};
SQ.forEach(id=>{P[id]=[[b(75),'walk'],[b(77),'stand'],[b(85),'salute'],[b(86),'stand'],[b(88),'walk'],[b(89),'walk'],[b(90),'stand'],[b(95),'stand'],[b(95)+2.2,'walk']]});
SQ2.forEach(id=>{P[id]=[[b(86),'stand'],[b(88),'walk'],[b(89),'walk'],[b(90),'stand']]});
['C1','SW','W1','W2'].forEach(id=>{P[id]=[[b(74),'walk'],[b(75),'stand']]});addT(PT,P);
addT(FT,{VO:[[b(72),'neutral'],[b(73),'focus'],[b(77),'angry'],[b(78),'scream'],[b(79),'proud'],[b(84),'smug'],[b(86),'focus'],[b(87),'scream'],[b(88),'proud'],[b(95),'smug']],GF:[[b(75),'focus'],[b(78),'shock'],[b(80),'neutral'],[b(83),'tired'],[b(85),'focus']],G1:[[b(75),'focus'],[b(78),'shock'],[b(80),'neutral'],[b(83),'tired']],G2:[[b(75),'focus'],[b(80),'neutral'],[b(83),'tired']],G3:[[b(75),'focus'],[b(80),'neutral'],[b(83),'tired']],G4:[[b(75),'focus'],[b(80),'neutral'],[b(83),'tired']],
G5:[[0,'focus']],G6:[[0,'neutral']],G7:[[0,'focus']],G8:[[0,'neutral']],G9:[[0,'focus']]});
VMT['VO@'+b(77)]='side';VMT['VO@'+b(88)]='front';VMT['VO@'+b(89)]='side';VMT['VO@'+b(95)]='side';
SQ.forEach(id=>{VMT[id+'@'+b(75)]='front';VMT[id+'@'+b(76)]='side';VMT[id+'@'+b(95)]='side'});ARMY.forEach(id=>{VMT[id+'@'+b(88)]='front';VMT[id+'@'+b(89)]='side'});});
