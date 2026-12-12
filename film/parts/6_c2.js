// ===== Kapitel 2: The Paper Prison =====
Object.assign(LIGHT,{
MORGEN:{sky:0x9cc4ec,skyB:0xffd8a8,fog:0xc8b0b8,n:40,f:220,sun:0xffd090,i:2.0,sd:[-.9,.38,.55],hs:0xc0c8f0,hg:0x7a5a6a,h:.62,tn:[255,160,90,.12],sh:40},
KALT:{sky:0xa0b8d8,skyB:0xd8e0f0,fog:0x5a6a8a,n:10,f:45,sun:0xd8e4ff,i:1.9,sd:[-1,.42,.3],hs:0x90a8e0,hg:0x3a3a5a,h:.6,tn:[90,130,220,.12],sh:11},
NACHT:{sky:0x1a2246,skyB:0x2a3460,fog:0x141a34,n:8,f:40,sun:0x8aa0ff,i:.8,sd:[-1,.5,.3],hs:0x5a6aa8,hg:0x1a1a30,h:.38,tn:[60,80,200,.16],sh:11},
WINTER:{sky:0xb0c4e0,skyB:0xeef2f8,fog:0xc8d0e0,n:25,f:120,sun:0xfff2e0,i:1.4,sd:[-.8,.5,.6],hs:0xd0d8f0,hg:0x8a90a8,h:.85,tn:[200,220,255,.08],sh:30,pr:'snow'},
REGEN:{sky:0x7a8aa4,skyB:0xa8b0c0,fog:0x6a7488,n:15,f:90,sun:0xd0d8e8,i:.6,sd:[-.6,.7,.4],hs:0xa8b4cc,hg:0x4a4a5a,h:.85,tn:[110,140,190,.12],sh:30,pr:'rain'},
SONNE:{sky:0xbfe2ff,skyB:0xfff0d0,fog:0x8a78a8,n:14,f:70,sun:0xffe0a0,i:3.0,sd:[-1,.3,.4],hs:0xc4c8ff,hg:0x7a5a8a,h:.7,tn:[255,170,90,.1],sh:14}});
Object.assign(OX,{ST:800,WS:900,Z:1000,C:1100,R:1200,L:1300,F:1400,BF:1500,Q:1600});
Object.assign(PL,{WS:[[0,2.4,-2.0,0xffb860,2.2,5],[3,2.5,2,0xffd090,.4,8]],Z:[[0,3.2,-6,0xb8c8ff,.6,10]],C:[[0,2.6,0,0x9aa8d8,.4,6]],F:[[0,4,-1,0xffe0b0,.5,12]],Q:[[0,3.8,-6,0xffd8a0,1.2,9],[0,3.8,-16,0xffd8a0,1.2,9]]});
Object.assign(SPEC,{
VC:{S:.75,c:['#6a6258','#54504a','#3a3832'],hat:'flat',hc:'#4a4a4a',col:'shirt',stache:1,mc:'#c4c4cc',side:'#bcbcc6'},
VJ:{S:.55,c:['#7a5a3a','#5a4430','#3a2c20'],hat:'flat',hc:'#5a4a3a',col:'shirt',shorts:1},
VF:{S:.75,c:['#5a4a3a','#463a2e','#2e261e'],hat:'none',hc:'#5a3a22',col:'shirt',apron:1,stache:1,mc:'#5a3a22'},
BE:{S:.75,c:['#3e4652','#30363f','#22262e'],hat:'bald',hc:'#2a2a2a',col:'tie',tie:'#2a3a6a',glasses:1,side:'#3a3a3a'},
PO:{S:.75,c:['#24345a','#1c2a4a','#121c34'],hat:'pickel',hc:'#1c1d28',col:'uni',stache:1,mc:'#3a2a1a'},
WM:{S:.75,c:['#7a6a52','#5e5240','#3e3628'],hat:'bowler',hc:'#2a2a2a',col:'tie',tie:'#7a2a2a',vest:'#5a4a3a',stache:1,mc:'#6a4a2a'},
SW:{S:.7,c:['#7a3a4a','#5e2c3a','#3e1e28'],hat:'bun',hc:'#6a4a3a',col:'shirt',dress:1},
OF:{S:.75,c:['#3a4e7e','#2a3a64','#1c284a'],hat:'schirm',hc:'#2c3a62',col:'uni'},
W1:{S:.75,c:['#5a6a7a','#465462','#2e3842'],hat:'flat',hc:'#3a3a3a',col:'shirt',apron:1},
W2:{S:.75,c:['#7a6a5a','#5e5244','#3e362c'],hat:'none',hc:'#7a5434',col:'shirt',apron:1,stache:1,mc:'#7a5434'},
HA:{S:.75,c:['#8a8a90','#6e6e74','#4a4a50'],hat:'bald',hc:'#5a5a5a',col:'shirt'},
WA:{S:.75,c:['#2a3a2e','#20302a','#141e1a'],hat:'kepi',hc:'#1e2a22',col:'uni',stache:1,mc:'#2a2a2a'}});
// Werkzeuge für die Hände
Object.assign(AP,{hammer:{L:[[330,1200],[450,1180]],R:[[860,880],[800,690]],ir:'hammer'},case:{L:DL,R:DR,ir:'case'},aimR:{L:DL,R:[[904,930],[1044,880]]},crow:{L:DL,R:[[860,900],[930,740]],ir:'crow'}});
(window.ITX=window.ITX||[]).push(item=>({
hammer:item(200,200,40,160,x=>{x.fillStyle='#8a5a30';x.fillRect(-10,-150,20,160);x.lineWidth=8;x.strokeStyle=INK;x.strokeRect(-10,-150,20,160);x.fillStyle='#5a5a66';x.fillRect(-50,-190,100,44);x.strokeRect(-50,-190,100,44)}),
case:item(220,200,110,20,x=>{x.fillStyle='#7a4a2a';x.fillRect(-90,30,180,130);x.lineWidth=10;x.strokeStyle=INK;x.strokeRect(-90,30,180,130);x.strokeRect(-30,0,60,32);x.fillStyle='#d8a840';x.fillRect(-70,80,20,20);x.fillRect(50,80,20,20)}),
crow:item(80,320,40,200,x=>{x.strokeStyle=INK;x.lineWidth=26;x.beginPath();x.moveTo(0,90);x.lineTo(0,-170);x.quadraticCurveTo(0,-200,-26,-196);x.stroke();x.strokeStyle='#6a6a78';x.lineWidth=14;x.stroke()})}));
// Dokumente
function docT(o){return tex(800,1100,(x,w,h)=>{x.fillStyle=o.bg||'#f4ecd6';x.fillRect(0,0,w,h);x.fillStyle='rgba(120,90,50,.08)';for(let i=0;i<40;i++)x.fillRect(rnd()*w,rnd()*h,80,4);x.textAlign='center';x.fillStyle='#1c1c2a';
if(o.eagle!==false)eagleD(x,w/2,105,.85,'#1c1c2a');x.font='bold 36px '+serif;(o.head||[]).forEach((s,i)=>x.fillText(s,w/2,225+i*48));
if(o.big){x.font='bold '+(o.bigS||72)+'px '+serif;x.fillText(o.big,w/2,o.bigY||420)}
x.textAlign='left';x.font='28px '+serif;(o.lines||[]).forEach(([a,b],i)=>{const y=(o.ly||520)+i*86;x.fillStyle='#1c1c2a';x.fillText(a,90,y);x.strokeStyle='#6a6a7a';x.lineWidth=2;x.beginPath();x.moveTo(300,y+6);x.lineTo(720,y+6);x.stroke();x.fillStyle='#1c2050';x.font='38px Pinyon';x.fillText(b,310,y-4);x.font='28px '+serif});
if(o.stamp){x.save();x.translate(o.sx||540,o.sy||950);x.rotate(o.sr||-.2);x.strokeStyle=o.sc||'rgba(190,30,40,.88)';x.lineWidth=10;x.font='bold '+(o.ss||64)+'px '+serif;const tw=x.measureText(o.stamp).width+60;x.strokeRect(-tw/2,-55,tw,110);x.fillStyle=o.sc||'rgba(190,30,40,.88)';x.textAlign='center';x.fillText(o.stamp,0,22);x.restore()}
if(o.fn)o.fn(x,w,h)})}
// Niederschlag: Schnee oder Regen, an die Kamera gehängt
let PRC=null;function precip(){PRC=new THREE.Group();cam.add(PRC);PRC.userData.p=[];for(let i=0;i<260;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.02,.02),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.8,depthWrite:false,fog:false}));PRC.add(m);PRC.userData.p.push(m)}PRC.visible=false}
(window.FXH=window.FXH||[]).push((t,s)=>{const A=LIGHT[s.L];if(!PRC)return;PRC.visible=!!A.pr;if(!A.pr)return;const sn=A.pr==='snow';
PRC.userData.p.forEach((m,i)=>{const sp=sn?.6+hs(i,5)*.5:9,x=(hs(i,1)-.5)*6,z=-1.2-hs(i,2)*6,y=((hs(i,3)*4-t*sp)%4+4)%4-2;m.position.set(x+(sn?.15*Math.sin(t+i):0),y*(-z)*.45,z);m.scale.set(sn?3:.6,sn?3:22,1);m.material.opacity=sn?.85:.35;m.material.color.setHex(sn?0xffffff:0xc8d4e8)})});
// ---------- Sets ----------
(window.SETB=window.SETB||[]).push(()=>{precip();
const oak=M(0xffffff,{map:oakT([1,1],'#5a3220')}),oakL=M(0xffffff,{map:oakT([1,1],'#8a5a30')}),brass=M(0xd8a840),ink=M(INKH),iron=M(0x4a4e5a),dk=M(0x2a2a36);
const grp=k=>{const g=new THREE.Group();g.position.x=OX[k];g.visible=false;S.add(g);G[k]=g;RAYS[k]=[];DUST[k]=[];return g};
const B=g=>(w,h,d,m,x,y,z,ol)=>add(g,new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m),x,y,z,ol);
// ST: Straße mit Mietshäusern, Litfaßsäule, Marktstand, Fabrik
{const g=grp('ST'),bx=B(g);const pv=new THREE.Mesh(new THREE.PlaneGeometry(160,60),M(0xffffff,{map:paveT([50,20])}));pv.rotation.x=-Math.PI/2;pv.receiveShadow=true;g.add(pv);
[-4.2,4.2].forEach(z=>bx(160,.16,.3,M(0xb8aca0),0,.08,z,false));
const cols=['#d8c090','#c8a070','#e0d0b0','#b8583a','#d0b898','#a8b8a0','#d8b0a0','#c0a888'];
for(let i=0;i<9;i++)[-1,1].forEach(sd=>{const x0=-40+i*10,hh=12+((i*3+(sd>0?1:0))%3)*1.5;const m=new THREE.Mesh(new THREE.BoxGeometry(9.8,hh,8),M(0xffffff,{map:facadeT(cols[(i+(sd>0?3:0))%8],'#3a5a7a',1)}));m.position.set(x0,hh/2,sd*11);m.castShadow=m.receiveShadow=true;outline(m,1.004);g.add(m);
const r=new THREE.Mesh(new THREE.BoxGeometry(9.9,3,3),M(0x9a4a3a));r.rotation.x=Math.PI/4;r.scale.set(1,1,1);r.position.set(x0,hh,sd*11);g.add(r)});
const shop=(x0,sd,txt)=>plane(g,4,.6,signT(640,96,txt,{fs:54,bg:'#2a3a2a'}),x0,3.2,sd*6.98,sd>0?Math.PI:0,{alphaTest:0});
shop(-30,-1,'BÄCKEREI');shop(-10,-1,'KOLONIALWAREN');shop(10,1,'BARBIER');shop(-20,1,'DESTILLATION');
plane(g,7,1.1,signT(1120,176,'SCHUHFABRIK · RIXDORF',{fs:84,bg:'#3a2214',sub:''}),20,5.2,-6.98,0,{alphaTest:0});
{const lt=new THREE.Group();const cy=new THREE.Mesh(new THREE.CylinderGeometry(.6,.6,3,20),M(0xffffff,{map:tex(512,256,(x,w,h)=>{x.fillStyle='#e8dcc0';x.fillRect(0,0,w,h);[['#c8342a','THEATER'],['#2a4a8a','CIRCUS'],['#2a6a3a','KONZERT'],['#d8a020','VARIETÉ']].forEach(([c,t],i)=>{x.fillStyle=c;x.fillRect(i*128+6,10,116,236);x.fillStyle='#fff';x.font='bold 22px '+serif;x.textAlign='center';x.fillText(t,i*128+64,60)})})}));cy.position.y=1.7;lt.add(cy);const cp=new THREE.Mesh(new THREE.ConeGeometry(.75,.6,20),M(0x2a4a3a));cp.position.y=3.5;lt.add(cp);const bs=new THREE.Mesh(new THREE.CylinderGeometry(.7,.7,.2,20),M(0x2a4a3a));bs.position.y=.1;lt.add(bs);outline(lt,1.03);lt.traverse(m=>{if(m.isMesh)m.castShadow=true});lt.position.set(3,0,5.6);g.add(lt);FXU.litf=cy}
for(let i=-3;i<=3;i++){const x0=i*10+5;bx(.14,4.2,.14,dk,x0,2.1,5.2,1.08);const l=new THREE.Mesh(new THREE.CylinderGeometry(.3,.18,.6,6),M(0xf6e8b0,{emissive:0x806030}));l.position.set(x0,4.4,5.2);g.add(l);outline(l,1.08)}
{const st=new THREE.Group();const tb=new THREE.Mesh(new THREE.BoxGeometry(2.4,.9,1.1),oakL);tb.position.y=.45;st.add(tb);const aw=new THREE.Mesh(new THREE.BoxGeometry(2.8,.08,1.6),M(0xc8342a));aw.position.set(0,2.3,.1);aw.rotation.x=-.15;st.add(aw);[-1.1,1.1].forEach(a=>{const p=new THREE.Mesh(new THREE.BoxGeometry(.08,2.3,.08),oak);p.position.set(a,1.15,-.4);st.add(p)});
for(let i=0;i<24;i++){const a=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),M([0xc8302a,0x8ab040,0xe8b030][i%3]));a.position.set(-1+(i%8)*.28,.95+Math.floor(i/8)*.05,-.3+Math.floor(i/8)*.25);st.add(a)}outline(st,1.03);st.traverse(m=>{if(m.isMesh)m.castShadow=true});st.position.set(-6,0,5.4);g.add(st)}
const cT=cloudT();for(let i=0;i<6;i++){const c=new THREE.Mesh(new THREE.PlaneGeometry(26,11),new THREE.MeshBasicMaterial({map:cT,transparent:true,depthWrite:false,fog:false}));c.position.set(-60+i*24,40+rnd()*10,-70);g.add(c);(FXU.cl=FXU.cl||[]).push(c)}}
// WS: Schusterwerkstatt
{const {g,bx}=room('WS',{X0:-4,X1:4,Z0:-3,Z1:5,HH:3.2,wall:wpT('#8a6a4a','#7a5a3e','#a8885a'),floor:tex(256,256,(x,w,h)=>{x.fillStyle='#5a4030';x.fillRect(0,0,w,h);for(let i=0;i<8;i++){x.fillStyle=`hsl(25,${25+rnd()*10}%,${22+rnd()*10}%)`;x.fillRect(i*32,0,30,h)}},[6,6]),win:[[-1.8,-.2]],sill:1.0,top:2.5,ray:0xffd8a0});
bx(2.6,.08,1.0,oakL,0,.74,-2.1,1.02);bx(2.5,.7,.9,oak,0,.35,-2.1,1.03);
for(let r=0;r<4;r++){bx(3.4,.05,.35,oak,0,1.3+r*.42,-2.85,1.02);for(let i=0;i<11;i++){const l=new THREE.Mesh(new THREE.SphereGeometry(.09,8,6),oakL);l.scale.set(1,.7,1.7);l.position.set(-1.5+i*.3,1.38+r*.42,-2.85);g.add(l)}}
FXU.shoe=new THREE.Group();{const s1=new THREE.Mesh(new THREE.SphereGeometry(.1,12,8),M(0x3a2216));s1.scale.set(1,.7,2.1);FXU.shoe.add(s1);const sl=new THREE.Mesh(new THREE.BoxGeometry(.16,.03,.42),M(0x8a6a4a));sl.position.y=-.07;FXU.shoe.add(sl);outline(FXU.shoe,1.06)}FXU.shoe.position.set(0,.88,-2.05);FXU.shoe.rotation.y=.4;g.add(FXU.shoe);
FXU.ham=new THREE.Group();{const hd=new THREE.Mesh(new THREE.BoxGeometry(.16,.06,.06),M(0x5a5a66));FXU.ham.add(hd);const hn=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.32,6),oakL);hn.rotation.z=Math.PI/2;hn.position.x=.16;FXU.ham.add(hn);outline(FXU.ham,1.1)}FXU.ham.position.set(.1,1.1,-2.05);g.add(FXU.ham);
[[-.8,0x8a4a2a],[-.55,0x2a2a2a],[.7,0x6a3a1a]].forEach(([x0,c])=>{const s=new THREE.Mesh(new THREE.SphereGeometry(.09,10,6),M(c));s.scale.set(1,.7,2.1);s.position.set(x0,.84,-2.0);g.add(s);outline(s,1.06)});
for(let i=0;i<6;i++){const p=new THREE.Mesh(new THREE.BoxGeometry(.3,.006,.2),M([0x8a5a30,0x5a3a20,0xa87848][i%3]));p.position.set(.4+rnd()*.6,.785,-1.85+rnd()*.3);p.rotation.y=rnd();g.add(p)}
{const sh=new THREE.Mesh(new THREE.CylinderGeometry(.05,.22,.2,14,1,true),M(0x6a5a3a,{side:THREE.DoubleSide}));sh.position.set(0,2.2,-2.0);g.add(sh);outline(sh,1.06);bx(.01,.9,.01,ink,0,2.75,-2.0,false);FXU.WSglow=glowS(0xffc070,.8,.55);FXU.WSglow.position.set(0,2.05,-2.0);g.add(FXU.WSglow)}
plane(g,1.4,.32,signT(560,128,'SCHUHMACHEREI',{fs:56,bg:'#3a2214'}),2.2,2.6,-2.98,0,{alphaTest:0})}
// Z: Gefängnisgang mit Zellentüren
{const {g,bx}=room('Z',{X0:-2.5,X1:2.5,Z0:-22,Z1:4,HH:3.6,wall:tex(256,256,(x,w,h)=>{x.fillStyle='#b8b4a8';x.fillRect(0,0,w,h);x.fillStyle='#8a8880';x.fillRect(0,h*.55,w,h*.45);x.fillStyle='rgba(60,60,70,.15)';for(let i=0;i<30;i++)x.fillRect(rnd()*w,rnd()*h,30,8)},[6,2]),floor:stoneT([3,10],'#8a8880'),win:[[-15,-14],[-8,-7],[-1,0]],sill:2.3,top:3.2,ray:0xd8e8ff,ceil:0xa8a8a0});
FXU.doors=[];for(let i=0;i<7;i++){const z0=-1-i*3;const d=new THREE.Group();const n=14+i;const lf=new THREE.Mesh(new THREE.BoxGeometry(.06,2.2,1.1),M(0xffffff,{map:tex(256,512,(x,w,h)=>{x.fillStyle='#5a5e6a';x.fillRect(0,0,w,h);x.fillStyle='#4a4e58';x.fillRect(16,16,w-32,h-32);x.fillStyle='#8a8e98';for(let a=0;a<6;a++)for(let b=0;b<12;b++){x.beginPath();x.arc(30+a*39,30+b*40,5,0,7);x.fill()}x.fillStyle='#2a2a34';x.fillRect(80,120,96,40);x.fillStyle='#f0e8d0';x.fillRect(70,30,116,70);x.fillStyle=INK;x.font='bold 56px '+serif;x.textAlign='center';x.fillText(String(n),128,86)})}));lf.position.z=-.55;d.add(lf);outline(d,1.03);lf.castShadow=true;d.position.set(2.45,1.1,z0+.55);g.add(d);bx(.1,2.4,.12,iron,2.45,1.2,z0+.58,1.04);bx(.1,2.4,.12,iron,2.45,1.2,z0-.58,1.04);FXU.doors.push(d)}
for(let i=0;i<4;i++){const l=glowS(0xd8e4ff,.5,.4);l.position.set(0,3.4,-2-i*5);g.add(l)}}
// C: Zelle
{const {g,bx}=room('C',{X0:-2,X1:2.2,Z0:-2,Z1:3,HH:3.0,wall:tex(256,256,(x,w,h)=>{x.fillStyle='#a8a498';x.fillRect(0,0,w,h);x.fillStyle='rgba(60,60,70,.15)';for(let i=0;i<40;i++)x.fillRect(rnd()*w,rnd()*h,24,6)},[3,2]),floor:stoneT([2,2],'#7a7870'),win:[[-.9,.1]],sill:2.0,top:2.6,ray:0xd8e8ff,ceil:0x9a9890});
for(let i=0;i<4;i++)bx(.05,.6,.05,iron,-2.0,2.3,-.8+i*.25,1.1);
bx(.9,.4,2.0,oakL,1.6,.3,-.8,1.03);bx(.85,.12,1.9,M(0x8a8a7a),1.6,.55,-.8,1.03);bx(.3,.35,.3,iron,-1.5,.18,2.0,1.06);
FXU.tally=tex(1024,512,(x,w,h)=>{});FXU.tallyN=-1;const tw=new THREE.Mesh(new THREE.PlaneGeometry(4.0,2.0),M(0xffffff,{map:FXU.tally,transparent:true}));tw.position.set(.1,1.6,-1.98);g.add(tw);
FXU.bars=new THREE.Group();for(let i=0;i<14;i++){const b=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,3,6),iron);b.position.set(-1.9+i*.3,1.5,0);FXU.bars.add(b)}[.3,2.7].forEach(y=>{const b=new THREE.Mesh(new THREE.BoxGeometry(4.2,.06,.06),iron);b.position.set(.1,y,0);FXU.bars.add(b)});outline(FXU.bars,1.15);FXU.bars.position.z=2.6;g.add(FXU.bars)}
// R: Tor der Strafanstalt Rawitsch im Schnee
{const g=grp('R'),bx=B(g);const sn=new THREE.Mesh(new THREE.PlaneGeometry(120,80),M(0xeef2fa));sn.rotation.x=-Math.PI/2;sn.position.z=20;sn.receiveShadow=true;g.add(sn);
const bk=M(0xffffff,{map:brickT([10,2],2)});bx(60,7,1.2,bk,0,3.5,-.6,1.004);bx(60.4,.5,1.6,M(0xf0f4f8),0,7.1,-.6,false);
bx(9,10,3,bk,0,5,-1,1.01);bx(9.4,.6,3.4,M(0xf0f4f8),0,10.2,-1,false);
plane(g,7.6,.9,signT(1216,144,'KÖNIGL. STRAFANSTALT RAWITSCH',{fs:72,bg:'#1c1c24',fg:'#e8e0c8',rim:'#e8e0c8'}),0,8.3,.52,0,{alphaTest:0});
bx(5.4,5.2,.4,M(0x1a1a20),0,2.6,.35,false);
FXU.gate=[];[-1,1].forEach(d=>{const p=new THREE.Group();const lf=new THREE.Mesh(new THREE.BoxGeometry(2.5,5,.18),M(0xffffff,{map:oakT([1,2],'#4a3020')}));lf.position.x=-d*1.25;p.add(lf);for(let i=0;i<3;i++){const s=new THREE.Mesh(new THREE.BoxGeometry(2.5,.12,.06),iron);s.position.set(-d*1.25,-1.6+i*1.6,.12);p.add(s)}outline(p,1.02);lf.castShadow=true;p.position.set(d*2.5,2.5,.6);g.add(p);p.userData.d=d;FXU.gate.push(p)});
[-12,12].forEach(x0=>{bx(3,11,3,bk,x0,5.5,-.5,1.01);const r=new THREE.Mesh(new THREE.ConeGeometry(2.6,3,4),M(0x3a3a4a));r.rotation.y=Math.PI/4;r.position.set(x0,12.5,-.5);g.add(r);outline(r,1.02);const s=new THREE.Mesh(new THREE.ConeGeometry(2.62,.6,4),M(0xffffff));s.rotation.y=Math.PI/4;s.position.set(x0,13.6,-.5);g.add(s)});
for(let i=0;i<5;i++){const x0=-24+i*12+(i>1?6:0);bx(.4,4.5,.4,M(0x4a3a30),x0,2.25,14,1.06);for(let k=0;k<5;k++){const b=new THREE.Mesh(new THREE.CylinderGeometry(.04,.06,1.6,4),M(0x4a3a30));b.position.set(x0+(rnd()-.5)*1.2,3.6+rnd()*1.2,14+(rnd()-.5)*.6);b.rotation.z=(rnd()-.5)*1.6;g.add(b)}}
for(let i=0;i<20;i++){const h=new THREE.Mesh(new THREE.SphereGeometry(.8+rnd(),8,6),M(0xf4f6fa));h.scale.y=.3;h.position.set((rnd()-.5)*50,0,3+rnd()*20);g.add(h)}}
// L: Landstraße mit Berliner Silhouette
{const g=grp('L'),bx=B(g);const fl=new THREE.Mesh(new THREE.PlaneGeometry(400,400),M(0xffffff,{map:tex(512,512,(x,w,h)=>{for(let i=0;i<16;i++){x.fillStyle=['#8ab04a','#c8b860','#7aa040','#b8a050'][i%4];x.fillRect(0,i*32,w,32)}},[8,8])}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;g.add(fl);
const rd=new THREE.Mesh(new THREE.PlaneGeometry(4,400),M(0xffffff,{map:tex(128,512,(x,w,h)=>{x.fillStyle='#c8a878';x.fillRect(0,0,w,h);x.fillStyle='rgba(120,90,60,.4)';for(let i=0;i<60;i++)x.fillRect(rnd()*w,rnd()*h,6,10);x.fillStyle='rgba(90,70,50,.5)';x.fillRect(30,0,10,h);x.fillRect(88,0,10,h)},[1,40])}));rd.rotation.x=-Math.PI/2;rd.position.y=.01;g.add(rd);
for(let i=0;i<24;i++)[-1,1].forEach(sd=>{const z0=6-i*9,x0=sd*4.5;bx(.3,3,.3,M(0x6a4a30),x0,1.5,z0,1.06);const m=new THREE.Mesh(new THREE.IcosahedronGeometry(1.5,1),M(0x4a8a3a));m.scale.y=1.4;m.position.set(x0,4.2,z0);m.castShadow=true;outline(m,1.04);g.add(m)});
const sk=new THREE.Mesh(new THREE.PlaneGeometry(300,40),new THREE.MeshBasicMaterial({map:tex(2048,256,(x,w,h)=>{x.fillStyle='rgba(110,100,150,.85)';const sil=[[100,140],[300,120],[520,150],[700,90],[760,40],[800,90],[980,130],[1100,70],[1130,20],[1160,70],[1300,120],[1500,100],[1700,140],[1900,120]];x.beginPath();x.moveTo(0,h);sil.forEach(([a,b])=>{x.lineTo(a,b);x.lineTo(a+80,b)});x.lineTo(w,h);x.fill();for(let i=0;i<8;i++){const a=200+i*220;x.fillRect(a,40+rnd()*60,14,200)}x.beginPath();x.arc(1130,90,60,Math.PI,0);x.fill()}),transparent:true,fog:false,depthWrite:false}));sk.position.set(0,8,-180);g.add(sk)}
// F: Schuhfabrik innen
{const {g,bx}=room('F',{X0:-7,X1:7,Z0:-5,Z1:8,HH:5,wall:tex(256,256,(x,w,h)=>{x.fillStyle='#c8b898';x.fillRect(0,0,w,h);x.fillStyle='rgba(120,90,60,.15)';for(let i=0;i<8;i++)x.fillRect(0,i*32,w,2)},[6,3]),floor:tex(256,256,(x,w,h)=>{x.fillStyle='#7a6450';x.fillRect(0,0,w,h);for(let i=0;i<8;i++){x.fillStyle=`hsl(28,${20+rnd()*10}%,${32+rnd()*10}%)`;x.fillRect(i*32,0,30,h)}},[10,10]),win:[[-4,-2.4],[-1,.6],[2,3.6],[5,6.6]],sill:1.3,top:4.2,ray:0xffe8b0,door:[2,3.4,3]});
for(let r=0;r<3;r++){const z0=-2.6+r*2.4;bx(9,.08,.9,oakL,0,.84,z0,1.02);bx(8.8,.8,.8,oak,0,.4,z0,1.03);for(let i=0;i<14;i++){const sl=new THREE.Mesh(new THREE.BoxGeometry(.2,.06,.32),M([0x8a3a3a,0x3a5a8a,0x6a6a4a,0x8a6a3a][(i+r)%4]));sl.position.set(-4+i*.6+(rnd()-.5)*.1,.9,z0+(rnd()-.5)*.2);g.add(sl)}}
for(let i=0;i<5;i++){for(let k=0;k<7;k++){const sl=new THREE.Mesh(new THREE.BoxGeometry(.26,.08,.38),M([0x8a3a3a,0x3a5a8a,0x6a6a4a][(i+k)%3]));sl.position.set(5.4+(i%2)*.4,.04+k*.085,-4.2+i*.5);sl.castShadow=true;g.add(sl)}}
const sh=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,14,10),M(0x6a6a74));sh.rotation.z=Math.PI/2;sh.position.set(0,4.4,-1);g.add(sh);outline(sh,1.1);
FXU.belts=[];for(let i=0;i<5;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(.08,3.5,.02),M(0x5a3a22));b.position.set(-4+i*2,2.65,-1);g.add(b);FXU.belts.push(b)}
bx(1.6,.08,.9,oak,-5.6,.84,-3.9,1.02);bx(1.5,.8,.8,oak,-5.6,.4,-3.9,1.03);
FXU.cal=tex(300,400,()=>{});plane(g,.6,.8,FXU.cal,-5.2,2.4,-4.98,0,{alphaTest:0});plane(g,2.6,.42,signT(780,126,'WERKMEISTER',{fs:56,bg:'#3a2214'}),-5.4,3.4,-4.98,0,{alphaTest:0})}
// BF: Bahnsteig mit Zug
{const g=grp('BF'),bx=B(g);const gr=new THREE.Mesh(new THREE.PlaneGeometry(200,80),M(0xffffff,{map:stoneT([40,16],'#8a8478')}));gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;g.add(gr);
bx(80,.9,4,M(0xffffff,{map:stoneT([20,1],'#c8bca8')}),0,.45,2,1.004);bx(80,.06,.3,M(0xf0e8d0),0,.93,.15,false);
[-1.6,-.2].forEach(z=>bx(200,.1,.1,M(0x7a7a84),0,.05,z,false));for(let i=0;i<120;i++)bx(.25,.06,2.4,M(0x5a4030),-100+i*1.7,.03,-.9,false);
for(let i=0;i<8;i++){bx(.2,4.4,.2,M(0x3a5a4a),-21+i*6,3.1,3.2,1.06)}bx(46,.25,3.6,M(0x3a5a4a),0,5.35,2.6,1.01);{const r=new THREE.Mesh(new THREE.BoxGeometry(46,.1,3.8),M(0x8a3a2a));r.position.set(0,5.55,2.6);r.rotation.x=.08;g.add(r)}
plane(g,3,.6,signT(600,120,'BERLIN',{fs:84,bg:'#f0e8d0',fg:'#1c2a4a',rim:'#1c2a4a'}),4,4.3,3.05,0,{alphaTest:0});plane(g,3,.6,signT(600,120,'BERLIN',{fs:84,bg:'#f0e8d0',fg:'#1c2a4a',rim:'#1c2a4a'}),4,4.3,3.35,Math.PI,{alphaTest:0});
FXU.bench=new THREE.Group();{const s1=new THREE.Mesh(new THREE.BoxGeometry(2,.08,.5),oakL);s1.position.y=.5;FXU.bench.add(s1);const s2=new THREE.Mesh(new THREE.BoxGeometry(2,.5,.06),oakL);s2.position.set(0,.85,-.25);FXU.bench.add(s2);[-.9,.9].forEach(a=>{const l=new THREE.Mesh(new THREE.BoxGeometry(.08,.5,.45),iron);l.position.set(a,.25,0);FXU.bench.add(l)});outline(FXU.bench,1.04)}FXU.bench.position.set(-6,.9,3.4);FXU.bench.rotation.y=Math.PI;g.add(FXU.bench);
{const ck=tex(256,256,(x,w,h)=>{x.fillStyle='#f6eedc';x.beginPath();x.arc(128,128,110,0,7);x.fill();x.lineWidth=14;x.strokeStyle=INK;x.stroke();x.lineWidth=9;x.beginPath();x.moveTo(128,128);x.lineTo(128,50);x.moveTo(128,128);x.lineTo(176,160);x.stroke()});plane(g,.9,.9,ck,-2,4.5,3.1,0,{alphaTest:.3})}
// Zug: Lok + zwei Wagen, beweglich
FXU.train=new THREE.Group();const blk=M(0x1e1e26),red=M(0xb8302a),grn=M(0x2e5a3e);{const T=FXU.train;const bo=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,6,16),blk);bo.rotation.z=Math.PI/2;bo.position.set(0,2.0,0);T.add(bo);const cab=new THREE.Mesh(new THREE.BoxGeometry(2.2,2.6,2.2),blk);cab.position.set(-3.6,2.4,0);T.add(cab);const rf=new THREE.Mesh(new THREE.BoxGeometry(2.6,.15,2.6),red);rf.position.set(-3.6,3.75,0);T.add(rf);const ch=new THREE.Mesh(new THREE.CylinderGeometry(.3,.45,1.2,10),blk);ch.position.set(2.2,3.3,0);T.add(ch);
for(let i=0;i<4;i++){const w=new THREE.Mesh(new THREE.CylinderGeometry(.6,.6,.2,16),red);w.rotation.x=Math.PI/2;w.position.set(2-i*1.4,.65,1.0);T.add(w);const w2=w.clone();w2.position.z=-1.0;T.add(w2)}
for(let c=0;c<2;c++){const cw=new THREE.Mesh(new THREE.BoxGeometry(8,2.8,2.6),M(0xffffff,{map:tex(512,180,(x,w,h)=>{x.fillStyle='#2e5a3e';x.fillRect(0,0,w,h);x.fillStyle='#d8b860';x.fillRect(0,8,w,6);x.fillRect(0,h-14,w,6);for(let i=0;i<6;i++){x.fillStyle='#f6e8b0';x.fillRect(20+i*82,40,58,70);x.strokeStyle=INK;x.lineWidth=5;x.strokeRect(20+i*82,40,58,70)}})}));cw.position.set(-9.2-c*8.6,2.3,0);T.add(cw);const r2=new THREE.Mesh(new THREE.BoxGeometry(8.2,.2,2.8),M(0x3a3a44));r2.position.set(-9.2-c*8.6,3.8,0);T.add(r2);for(let k=0;k<2;k++){const w=new THREE.Mesh(new THREE.CylinderGeometry(.45,.45,.2,12),blk);w.rotation.x=Math.PI/2;w.position.set(-6.6-c*8.6-k*5,.5,1.05);T.add(w)}}
outline(T,1.02);T.traverse(m=>{if(m.isMesh)m.castShadow=true})}FXU.train.position.set(0,0,-.9);g.add(FXU.train);
FXU.steam=[];for(let i=0;i<14;i++){const p=glowS(0xf4f4f8,1.4,.7);g.add(p);FXU.steam.push(p)}
const cT=cloudT();for(let i=0;i<5;i++){const c=new THREE.Mesh(new THREE.PlaneGeometry(26,11),new THREE.MeshBasicMaterial({map:cT,transparent:true,depthWrite:false,fog:false}));c.position.set(-50+i*24,30+rnd()*8,-60);g.add(c)}}
// Q: langer Amtsflur mit Türen
{const {g,bx}=room('Q',{X0:-2,X1:2,Z0:-32,Z1:4,HH:4.2,wall:wpT('#c8b88a','#b8a878','#8a7a4a'),floor:tex(256,256,(x,w,h)=>{for(let a=0;a<4;a++)for(let b=0;b<4;b++){x.fillStyle=(a+b)%2?'#e8e0d0':'#3a3a48';x.fillRect(a*64,b*64,64,64)}},[2,18]),wain:wainT([18,1]),win:[]});
FXU.qd=[];FXU.qs=[];for(let i=0;i<10;i++)[-1,1].forEach(sd=>{const z0=-2-i*3;const d=new THREE.Group();const lf=new THREE.Mesh(new THREE.BoxGeometry(.06,2.6,1.1),M(0xffffff,{map:oakT([1,2],'#6a4028')}));lf.position.z=-.55;d.add(lf);outline(d,1.03);d.position.set(sd*1.96,1.3,z0+.55);d.userData.sd=sd;d.userData.i=i;g.add(d);FXU.qd.push(d);
bx(.12,2.9,.14,oak,sd*1.95,1.45,z0+.6,1.04);bx(.12,2.9,.14,oak,sd*1.95,1.45,z0-.6,1.04);bx(.12,.16,1.4,oak,sd*1.95,2.9,z0,1.04);
const sg=plane(g,1.0,.24,signT(400,96,'ZIMMER '+(100+i*2+(sd>0?1:0)),{fs:44}),sd*1.94,3.25,z0,-sd*Math.PI/2,{alphaTest:0});FXU.qs.push(sg)});
for(let i=0;i<6;i++){const l=glowS(0xffd8a0,.7,.6);l.position.set(0,3.9,-1-i*5.5);g.add(l)}}
// Nacht in der Stadtkasse: Laterne und Brecheisen am Tresor
{const g=G.K;FXU.lant=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(.2,.3,.2),M(0xf6d890,{emissive:0xa07020}));FXU.lant.add(b);const t=new THREE.Mesh(new THREE.ConeGeometry(.16,.12,4),dk);t.position.y=.2;FXU.lant.add(t);outline(FXU.lant,1.08);FXU.lant.position.set(-3.6,.15,-3.2);g.add(FXU.lant);FXU.lantG=glowS(0xffb860,1.6,.6);FXU.lantG.position.set(-3.6,.3,-3.2);g.add(FXU.lantG);
FXU.crowM=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,.9,6),M(0x6a6a78));FXU.crowM.position.set(-3.9,.45,-3.5);FXU.crowM.rotation.z=.5;g.add(FXU.crowM);outline(FXU.crowM,1.15);[FXU.lant,FXU.lantG,FXU.crowM].forEach(o=>o.visible=false)}
// Dokumente für Kapitel 2
Object.assign(DOCS,{dieb:docT({head:['Königliches Amtsgericht','Strafakte'],big:'DIEBSTAHL',bigY:440,lines:[['Name:','Voigt, F. W.'],['Alter:','14 Jahre'],['Urteil:','Gefängnis']],ly:560,stamp:'VORBESTRAFT',sy:960}),
dieb0:docT({head:['Königliches Amtsgericht','Strafakte'],big:'DIEBSTAHL',bigY:440,lines:[['Name:','Voigt, F. W.'],['Alter:','14 Jahre'],['Urteil:','Gefängnis']],ly:560}),
fael0:docT({head:['Königliches Landgericht','Strafakte'],big:'URKUNDEN-',bigS:64,bigY:410,fn:x=>{x.textAlign='center';x.font='bold 64px '+serif;x.fillText('FÄLSCHUNG',400,480)},lines:[['Name:','Voigt, F. W.'],['Urteil:','Zuchthaus']],ly:600}),
fael:docT({head:['Königliches Landgericht','Strafakte'],big:'URKUNDEN-',bigS:64,bigY:410,fn:x=>{x.textAlign='center';x.font='bold 64px '+serif;x.fillText('FÄLSCHUNG',400,480)},lines:[['Name:','Voigt, F. W.'],['Urteil:','Zuchthaus']],ly:600,stamp:'VORBESTRAFT',sy:950}),
auf:docT({head:['Königliches Polizei-Präsidium','zu Berlin'],big:'AUFENTHALTS-',bigS:56,bigY:400,fn:x=>{x.textAlign='center';x.font='bold 56px '+serif;x.fillText('ERLAUBNIS',400,460)},lines:[['Antragsteller:','Voigt, Wilhelm'],['Beruf:','Schuhmacher'],['Arbeitsstelle:','Rixdorf']],ly:580}),
aus0:docT({head:['Königliches Polizei-Präsidium','Bescheid'],big:'AUSWEISUNG',bigS:66,bigY:420,lines:[['Betrifft:','Voigt, Wilhelm'],['Grund:','vorbestraft'],['Frist:','14 Tage']],ly:560}),
aus:docT({head:['Königliches Polizei-Präsidium','Bescheid'],big:'AUSWEISUNG',bigS:66,bigY:420,lines:[['Betrifft:','Voigt, Wilhelm'],['Grund:','vorbestraft'],['Frist:','14 Tage']],ly:560,stamp:'AUSGEWIESEN',sc:'rgba(200,30,30,.85)',sy:960}),
ant0:docT({head:['Antrag auf','Arbeitsbescheinigung'],lines:[['Name:','Voigt, Wilhelm'],['Stand:','Schuhmacher'],['Vorstrafen:','ja']],ly:420}),
ant:docT({head:['Antrag auf','Arbeitsbescheinigung'],lines:[['Name:','Voigt, Wilhelm'],['Stand:','Schuhmacher'],['Vorstrafen:','ja']],ly:420,stamp:'ABGELEHNT',sy:900,ss:80})});
// Aktenrolle, Papierstapel
{const g=G.I;FXU.scroll=new THREE.Mesh(new THREE.PlaneGeometry(.42,1),M(0xffffff,{map:tex(256,1024,(x,w,h)=>{x.fillStyle='#f4ecd6';x.fillRect(0,0,w,h);x.fillStyle='#1c2050';x.font='20px Pinyon';for(let i=0;i<60;i++){x.fillText(['Diebstahl','Betrug','Haft','Urteil','Fälschung','vorbestraft'][i%6]+' '+(1864+i),20,20+i*17)}},[1,1])}));FXU.scroll.rotation.x=-Math.PI/2;FXU.scroll.visible=false;g.add(FXU.scroll);
FXU.roll=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.44,12),M(0xf0e6cc));FXU.roll.rotation.z=Math.PI/2;FXU.roll.visible=false;g.add(FXU.roll);outline(FXU.roll,1.08);
FXU.stacks=[];for(let i=0;i<14;i++){const a=i/14*Math.PI*2;const st=new THREE.Mesh(new THREE.BoxGeometry(.42,1,.32),M(0xffffff,{map:tex(64,256,(x,w,h)=>{x.fillStyle='#f0e6cc';x.fillRect(0,0,w,h);x.fillStyle='rgba(120,100,70,.5)';for(let y=0;y<h;y+=4)x.fillRect(0,y,w,1)},[1,1])}));st.position.set(-1.2+Math.cos(a)*1.0,0,1.8+Math.sin(a)*1.0);st.rotation.y=-a;st.visible=false;st.castShadow=true;outline(st,1.03);g.add(st);FXU.stacks.push(st)}}
});
// ---------- Effekte Kapitel 2 ----------
FXH.push((t,s)=>{const k=s.k||'';
if(FXU.ham){const ph=(t*2.6)%1;FXU.ham.position.y=.98+.22*Math.max(0,Math.sin(ph*Math.PI*2));FXU.ham.rotation.z=.6*Math.max(0,Math.sin(ph*Math.PI*2))}
if(FXU.doors){FXU.doors.forEach((d,i)=>{const T0=s.slam!==undefined?s.slam+i*(s.slamD||0):1e9;const u=cl01((t-T0)/.18);d.rotation.y=(s.loc==='Z')?(-1.3*(1-u)+(u>=1?.04*Math.exp(-(t-T0-.18)*12)*Math.sin((t-T0)*60):0)):-1.3})}
if(FXU.tally&&s.loc==='C'){const n=Math.floor(s.tal?lerp(s.tal[0],s.tal[1],cl01((t-s.t)/(s.e-s.t))):s.taln||180);if(n!==FXU.tallyN){FXU.tallyN=n;const c=FXU.tally.image,x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);x.strokeStyle='rgba(40,36,50,.85)';x.lineWidth=5;x.lineCap='round';
for(let i=0;i<n;i++){const grp=Math.floor(i/5),j=i%5,gx=30+(grp%26)*38,gy=30+Math.floor(grp/26)*70;x.beginPath();if(j<4){x.moveTo(gx+j*7,gy);x.lineTo(gx+j*7+(hs(i,1)-.5)*3,gy+50)}else{x.moveTo(gx-4,gy+8);x.lineTo(gx+28,gy+42)}x.stroke()}FXU.tally.needsUpdate=true}}
if(FXU.bars&&s.loc==='C')FXU.bars.visible=s.bars!==0;
if(FXU.gate){const u=s.gateT!==undefined?ss((t-s.gateT)/2.2):0;FXU.gate.forEach(p=>p.rotation.y=p.userData.d*u*1.4)}
if(FXU.belts)FXU.belts.forEach((b,i)=>b.material.map=null);
if(FXU.cal&&s.cal&&FXU.calK!==s.cal){FXU.calK=s.cal;const c=FXU.cal.image;c.width=300;c.height=400;const x=c.getContext('2d');x.fillStyle='#f6f0e0';x.fillRect(0,0,300,400);x.fillStyle='#b8302a';x.fillRect(0,0,300,90);x.fillStyle='#fff';x.textAlign='center';x.font='bold 40px '+serif;x.fillText(s.cal[0],150,62);x.fillStyle=INK;x.font='bold 150px '+serif;x.fillText(s.cal[1],150,250);x.font='bold 40px '+serif;x.fillText(s.cal[2],150,340);if(s.cal[3]){x.save();x.translate(150,200);x.rotate(-.25);x.fillStyle='rgba(200,40,40,.85)';x.font='bold 50px '+serif;x.fillText(s.cal[3],0,0);x.restore()}FXU.cal.needsUpdate=true}
if(FXU.train){const tx=s.trainX?lerp(s.trainX[0],s.trainX[1],ss(cl01((t-s.t)/(s.e-s.t)))):(s.trainX0??-60);FXU.train.position.x=tx;FXU.steam.forEach((p,i)=>{const a=((t*.8+i/14)%1);p.position.set(tx+2.2-a*6*(s.trainX?1:0)-a*2,3.8+a*4,-.9+(hs(i,2)-.5)*a*2);p.material.opacity=.7*(1-a);p.scale.setScalar(1+a*3)})}
if(FXU.qd)FXU.qd.forEach((d,i)=>{const sw=s.flap?Math.max(0,Math.sin(t*3+i*1.7))*1.1:0;d.rotation.y=d.userData.sd*sw});
if(FXU.qs&&s.signs){FXU.qs.forEach((p,i)=>{const k2=s.signs[i];if(k2&&p.userData.k!==k2){p.userData.k=k2;p.material.map=signT(400,96,k2,{fs:k2.length>11?34:44});p.material.needsUpdate=true}})}
const nk=s.loc==='K'&&s.L==='NACHT';if(FXU.lant){[FXU.lant,FXU.lantG,FXU.crowM].forEach(o=>o.visible=nk)}
if(FXU.scroll){const on=s.k==='scroll';FXU.scroll.visible=FXU.roll.visible=on;if(on){const L=.3+ss(cl01((t-s.t)/(s.e-s.t-.3)))*6.5;FXU.scroll.scale.y=L;FXU.scroll.material.map.repeat.set(1,L/1.2);FXU.scroll.position.set(.1,.012,-1.7+L/2);FXU.roll.position.set(.1,.07,-1.7+L)}}
if(FXU.stacks){const on=s.k==='stacks';FXU.stacks.forEach((st,i)=>{st.visible=on;if(on){const h=.05+2.1*ss(cl01((t-s.t-i*.06)/(s.e-s.t-.4)));st.scale.y=h;st.position.y=h/2}})}
if(FXU.stamp&&s.hover)FXU.stamp.position.y=1.05+.32+.03*Math.sin(t*3);
if(FXU.formM&&s.doc2&&t>=s.docT)FXU.formM.material.map=DOCS[s.doc2];});
// ---------- Shots Kapitel 2 ----------
(window.CHB=window.CHB||[]).push(()=>{const b=n=>BEAT[n],SHP=(n,c,o)=>SH.push(N(b(n),c,o));
SHP(16,'ST',{k:'tilsit',calm:1,L:'MORGEN',fov:55,h0:b(16),tl:b(17),a:[12,1.7,1],l0:[-10,2.6,-1],b:[7,6.5,0],l:[-25,2,-1],dr:[0,0,0],ch:[['C1',-2,5.5],['SW',4,6]]});
SHP(17,'WS',{k:'work',L:'LAMPE',fov:44,h0:b(17),tl:b(18)-.2,a:[2.4,1.4,1.6],l0:[0,1.25,-2.4],b:[1.4,1.3,.4],l:[.2,1.25,-2.4],dr:[.2,0,0],ch:[['VF',-.2,-2.75],['VJ',1.3,-1.45]]});
SHP(18,'WS',{k:'shoe',L:'LAMPE',fov:38,h0:b(18),tl:b(19),a:[.65,1.15,-1.35],l0:[.05,.9,-2.05],b:[.45,1.05,-1.55],l:[.05,.9,-2.05],orb:.6,dr:[.1,0,0],ch:[]});
SHP(19,'ST',{k:'market',L:'TAG',fov:46,h0:b(19),tl:b(20)-.2,a:[-3.6,1.5,1.0],l0:[-6,1,5.0],b:[-4.8,1.2,2.2],l:[-6.1,.9,4.9],dr:[.2,0,0],ch:[['VJ',-6.3,4.4,[[0,-6.3,4.4],[.5,-6.3,4.4],[1.4,-3.6,4.6]]]]});
SHP(20,'Z',{k:'door14',L:'KALT',fov:46,h0:b(20),tl:b(20)+.9,a:[-.8,1.7,1.5],l0:[2.4,1.4,-1.2],b:[1.0,1.55,-.2],l:[2.45,1.6,-.6],dr:[.2,0,0],slam:b(20)+.35,slamD:0,ch:[]});
SHP(21,'Z',{k:'doors',L:'KALT',fov:52,h0:b(21),tl:b(22),fast:0,a:[-1.6,1.6,2.5],l0:[1,1.5,-3],b:[-1.4,1.6,-4],l:[2.4,1.3,-14],dr:[0,0,0],slam:b(21)+.1,slamD:.22,ch:[]});
SHP(22,'I',{k:'akte1',L:'LAMPE',fov:40,h0:b(22),tl:b(23),a:[.25,1.9,-1.8],l0:[.1,1.0,-2.1],b:[.15,1.6,-1.95],l:[.1,1.0,-2.08],orb:.4,dr:[0,0,0],doc:'dieb0',doc2:'dieb',docT:b(22)+.42,stampT:b(22)+.3,ch:[]});
SHP(23,'I',{k:'akte2',L:'LAMPE',fov:40,h0:b(23),tl:b(24),a:[-.05,1.85,-1.85],l0:[.1,1.0,-2.1],b:[.1,1.58,-1.97],l:[.1,1.0,-2.08],orb:-.4,dr:[0,0,0],doc:'fael0',doc2:'fael',docT:b(23)+.42,stampT:b(23)+.3,ch:[]});
SHP(24,'K',{k:'nightsafe',L:'NACHT',fov:44,h0:b(24),tl:b(25),a:[-2.4,3.0,.4],l0:[-4.3,1.0,-3.6],b:[-2.7,2.75,-.2],l:[-4.1,.9,-3.5],dr:[.1,0,0],ch:[['VC',-3.3,-3.0]]});
SHP(25,'C',{k:'tally',L:'KALT',fov:50,h0:b(25),tl:b(26),a:[-1.3,1.6,1.6],l0:[-1.2,1.6,-2],b:[1.0,1.5,1.4],l:[1.2,1.5,-2],dr:[0,0,0],tal:[40,260],bars:0,ch:[]});
SHP(26,'C',{k:'oldv',L:'KALT',fov:44,h0:b(26),tl:b(27),a:[.25,1.55,4.4],l0:[1.3,1.1,-1.0],b:[.25,1.45,2.9],l:[1.4,1.05,-1.1],dr:[.1,0,0],taln:300,ch:[['VC',1.45,-1.1,0,0,.32]]});
SHP(27,'C',{k:'pull',L:'KALT',fov:44,h0:b(27),tl:b(28),a:[.25,1.45,2.75],l0:[1.3,1.1,-1.0],b:[.25,1.6,5.2],l:[1.0,1.3,-1.0],dr:[0,0,0],taln:300,ch:[['VC',1.45,-1.1,0,0,.32]]});
SHP(28,'R',{k:'gate',L:'WINTER',fov:50,h0:b(28),tl:b(29),a:[0,9,20],l0:[0,8,0],b:[0,1.5,12],l:[0,2.6,0],dr:[0,0,0],gateT:b(28)+2.4,ch:[]});
SHP(29,'R',{k:'out',L:'WINTER',fov:44,h0:b(29),tl:b(30),a:[.8,1.6,9],l0:[0,1.6,0],b:[.6,1.6,7.2],l:[0,1.6,3],dr:[0,0,0],gateT:-10,ch:[['VC',0,.2,[[0,0,.2],[2.6,0,4.2]]]]});
SHP(30,'I',{k:'scroll',L:'LAMPE',fov:56,h0:b(30),tl:b(31),a:[1.6,.45,3.4],l0:[0,.2,-1],b:[1.1,.6,1.6],l:[.1,.1,2],dr:[0,0,0],ch:[]});
SHP(31,'L',{k:'road',L:'MORGEN',fov:44,h0:b(31),tl:b(32),a:[.4,1.4,5.5],l0:[0,1.8,-40],b:[.2,1.6,3.2],l:[0,2.5,-60],dr:[0,0,0],ch:[['VC',0,0,0,-1.1]]});
SHP(32,'ST',{k:'sister',L:'TAG',fov:46,h0:b(32),tl:b(33),a:[-9.6,1.3,0],l0:[-14,4.5,-6.6],b:[-10.8,1.6,-1.6],l:[-14,4.8,-6.6],dr:[.1,0,0],ch:[['SW',-14,-6.45,0,0,3.55],['VC',-12.2,-4.6]]});
SHP(33,'ST',{k:'factory',L:'TAG',fov:50,h0:b(33),tl:b(34),a:[13.5,1.5,2.5],l0:[20,4,-6.9],b:[16.2,2.4,.2],l:[20,5.2,-6.9],dr:[0,0,0],ch:[['W1',17,-5.5],['W2',22,-5.4]]});
SHP(34,'F',{k:'rows',L:'SONNE',fov:50,h0:b(34),tl:b(35),fast:1,a:[-4,1.7,2.6],l0:[-1,1.2,-1],b:[-.2,1.45,1.6],l:[1.5,1.1,-.4],dr:[.2,.1,0],ch:[['W1',-2.2,-3.2],['W2',.6,-3.2],['VC',1.5,-.8],['HA',-1.2,-.8]]});
SHP(35,'F',{k:'cop',L:'SONNE',fov:46,h0:b(35),tl:b(36),a:[.4,1.4,1.2],l0:[2.4,1.6,-4],b:[.9,1.5,.5],l:[2.6,1.7,-4],dr:[.1,0,0],ch:[['VC',1.5,-.8],['PO',2.7,-5.4,[[0,2.7,-5.4],[1.2,2.6,-3.6]]]]});
SHP(36,'I',{k:'meld',L:'LAMPE',fov:44,h0:b(36),tl:b(37),a:[-2.2,1.45,2.0],l0:[.3,1.4,-2.2],b:[-1.5,1.4,.9],l:[.3,1.4,-2.4],dr:[.15,.1,0],orb:.2,ch:[['BE',.1,-3.0],['VC',.85,-.85]]});
SHP(37,'I',{k:'auf',L:'LAMPE',fov:40,h0:b(37),tl:b(38),a:[.25,1.9,-1.8],l0:[.1,1.0,-2.1],b:[.12,1.55,-1.98],l:[.1,1.0,-2.08],orb:.5,dr:[0,0,0],doc:'auf',ch:[]});
SHP(38,'I',{k:'beL',L:'LAMPE',fov:42,h0:b(38),tl:b(38)+.6,fast:1,a:[-.3,1.6,-.2],l0:[.1,1.7,-3],b:[-.1,1.7,-1.0],l:[.1,1.8,-3],dr:[.2,.15,0],ch:[['BE',.1,-3.0]]});
SHP(39,'F',{k:'wmR',L:'SONNE',fov:42,h0:b(39),tl:b(39)+.6,fast:1,a:[-4.8,1.6,-1.2],l0:[-5.6,1.7,-4.4],b:[-5.0,1.7,-2.4],l:[-5.6,1.8,-4.4],dr:[.2,-.15,0],cal:['MÄRZ','1','1906'],ch:[['WM',-5.6,-4.45]]});
SHP(40,'I',{k:'circle',L:'LAMPE',fov:52,h0:b(40),tl:b(41),a:[2.6,3.6,3.6],l0:[0,.8,-.5],b:[1.8,3.2,3.0],l:[0,.8,-.6],orb:.25,dr:[0,0,0],ch:[['BE',.1,-3.0],['VC',1.6,-1.2,[[0,1.6,-1.2],[.6,1.9,.2],[1.2,1.2,1.2],[1.8,-.3,1.3],[2.4,-1.4,.3],[3.0,-1.2,-1.1],[3.8,1.6,-1.2]]]]});
SHP(41,'I',{k:'ausw',L:'LAMPE',fov:40,h0:b(41),tl:b(42),a:[.3,1.9,-1.8],l0:[.1,1.0,-2.1],b:[.12,1.55,-1.98],l:[.1,1.0,-2.08],orb:-.35,dr:[0,0,0],doc:'aus0',doc2:'aus',docT:b(41)+1.12,stampT:b(41)+1.0,ch:[]});
SHP(42,'BF',{k:'rain',L:'REGEN',fov:44,h0:b(42),tl:b(43),fast:1,a:[2.4,1.6,8],l0:[0,1.8,3],b:[1.4,1.7,6.2],l:[-.4,1.8,3],dr:[.2,0,0],ch:[['VC',-.4,3.2,0,0,.9]]});
SHP(43,'Q',{k:'endless',L:'LAMPE',fov:52,h0:b(43),tl:b(44),a:[0,1.6,2.5],l0:[0,1.5,-30],b:[0,1.6,-9],l:[0,1.5,-32],dr:[0,0,0],flap:1,ch:[]});
SHP(44,'I',{k:'hover',L:'LAMPE',fov:40,h0:b(44),tl:b(45),a:[1.0,1.35,-1.55],l0:[.4,1.2,-2.0],b:[.8,1.3,-1.7],l:[.35,1.25,-2.0],orb:.35,dr:[0,0,0],hover:1,doc:'ant0',ch:[]});
SHP(45,'I',{k:'abg',L:'LAMPE',fov:42,h0:b(45),tl:b(46),a:[.55,1.55,-1.5],l0:[.25,1.05,-2.05],b:[.45,1.45,-1.65],l:[.25,1.05,-2.05],dr:[0,0,0],doc:'ant0',doc2:'ant',docT:b(45)+.14,stampT:b(45)+.02,ch:[]});
SHP(46,'Q',{k:'alone',L:'LAMPE',fov:44,h0:b(46),tl:b(47),a:[0,2.4,3],l0:[0,1,-10],b:[0,2.0,1.5],l:[0,1.1,-10],dr:[0,0,0],ch:[['VC',0,-10]]});
SHP(47,'I',{k:'stacks',L:'LAMPE',fov:50,h0:b(47),tl:b(48),a:[1.9,2.6,4.8],l0:[-1.2,1.0,1.8],b:[.4,3.3,3.9],l:[-1.2,.8,1.8],dr:[0,0,0],ch:[['VC',-1.2,1.8]]});
SHP(48,'I',{k:'enter',L:'LAMPE',fov:48,h0:b(48),tl:b(49),a:[-2.5,1.5,3.2],l0:[0,1.5,-1],b:[-2.0,1.45,2.2],l:[.6,1.5,-1],dr:[0,0,0],ch:[['OF',3.6,.6,[[0,3.6,.6],[1.6,1.6,.3]]],['BE',.1,-3.0],['W2',-1.5,-1.6],['VC',-2.4,-.2]]});
SHP(49,'I',{k:'bow',L:'LAMPE',fov:44,h0:b(49),tl:b(50),a:[2.8,1.3,2.0],l0:[0,1.5,-1.5],b:[2.3,1.35,1.2],l:[.2,1.5,-1.6],dr:[.1,0,0],orb:.15,ch:[['OF',1.6,.3],['BE',.1,-3.0],['W2',-1.5,-1.6]]});
const T=b;addT(PT,{VF:[[0,'hammer']],VJ:[[0,'stand'],[b(19),'grab'],[b(19)+.5,'run']],VC:[[b(24),'crow'],[b(25),'stand'],[b(29),'walk'],[b(30),'stand'],[b(31),'walk'],[b(32),'stand'],[b(34),'hold'],[b(35),'stand'],[b(40),'walk'],[b(41),'stand'],[b(42),'case'],[b(43),'stand'],[b(48),'stand']],
BE:[[b(36),'hold'],[b(38),'aimL'],[b(39),'hold'],[b(48)+.7,'trip'],[b(48)+1.3,'wide'],[b(49),'hold']],W2:[[b(34),'hold'],[b(48)+.75,'trip'],[b(48)+1.35,'wide'],[b(49),'hold']],W1:[[b(33),'walk'],[b(34),'hold']],WM:[[b(39),'aimR']],PO:[[b(35),'walk']],OF:[[b(48),'walk'],[b(48)+1.6,'stand']],SW:[[0,'wide']],HA:[[0,'hold']],C1:[[0,'stand']]});
for(let i=0;i<6;i++)PT.VF.push([b(17)+i*.38,'hammer'],[b(17)+i*.38+.19,'hold']);
addT(FT,{VC:[[b(24),'focus'],[b(25),'sad'],[b(29),'tired'],[b(31),'neutral'],[b(32),'happy'],[b(34),'focus'],[b(35),'worried'],[b(36),'neutral'],[b(38),'worried'],[b(40),'tired'],[b(42),'sad'],[b(46),'sad'],[b(48),'shock']],VJ:[[0,'happy'],[b(19),'smug']],VF:[[0,'focus']],BE:[[0,'tired'],[b(38),'angry'],[b(48)+.7,'shock'],[b(49),'happy']],W2:[[0,'focus'],[b(48)+.75,'shock'],[b(49),'happy']],WM:[[0,'angry']],PO:[[0,'angry']],OF:[[0,'proud']],SW:[[0,'happy']],W1:[[0,'focus']],HA:[[0,'tired']],C1:[[0,'neutral']]});
VMT['VC@'+b(29)]='front';VMT['VC@'+b(31)]='back';VMT['OF@'+b(48)]='side';VMT['PO@'+b(35)]='front';VMT['VC@'+b(40)]='side';VMT['W1@'+b(33)]='side';});
Object.assign(SPEC,{C1:{S:.72,c:['#6a5a7a','#54486a','#3a3048'],hat:'bowler',hc:'#2a2a2a',col:'tie',tie:'#aa3a2a'}});
