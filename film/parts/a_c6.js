// ===== Kapitel 6: The Laughing Empire =====
Object.assign(LIGHT,{
HEUTE:{sky:0x8ec8f8,skyB:0xe8f4ff,fog:0xc8d8e8,n:40,f:220,sun:0xfff4e0,i:2.2,sd:[-.7,.55,.55],hs:0xd0e0ff,hg:0x8a7a6a,h:.75,tn:[200,220,255,.05],sh:40},
TRAUM:{sky:0xf0b8d0,skyB:0xffe8b0,fog:0xf0c8b8,n:30,f:200,sun:0xffd8a0,i:2.0,sd:[-1,.25,.3],hs:0xf0c0e0,hg:0x8a6a8a,h:.8,tn:[255,170,140,.14],sh:40}});
Object.assign(OX,{BH:2500,PR:2600,WK:2700,GE:2800,BN:2900,LX:3000});
Object.assign(PL,{BH:[[0,3,-1,0xffc070,1.6,9],[0,3,3,0xffc070,1.2,9]],PR:[[0,3.2,0,0xffe0b0,1.2,9]],GE:[[0,3.6,-2,0xffe0b0,.8,10]],BN:[[0,4,2,0xfff0c0,2.4,8]]});
Object.assign(SPEC,{
KA:{S:.78,c:['#3a4e7e','#2a3a64','#1c284a'],hat:'pickel',hc:'#1c1d28',col:'uni',stache:1,mc:'#3a2a1a'},
RI:{S:.75,c:['#1c1c24','#16161e','#0e0e14'],hat:'bald',hc:'#d0d0d8',col:'tie',tie:'#f4f0e8',glasses:1,side:'#d0d0d8'},
MX:{S:.75,c:['#5a4a3a','#463a2e','#2e261e'],hat:'flat',hc:'#3a3a3a',col:'shirt',stache:1,mc:'#2a2a2a'},
O2:{S:.75,c:['#3a4e7e','#2a3a64','#1c284a'],hat:'schirm',hc:'#2c3a62',col:'uni',stache:1,mc:'#6a6a6a'},
O3:{S:.75,c:['#3a4e7e','#2a3a64','#1c284a'],hat:'schirm',hc:'#2c3a62',col:'uni',glasses:1},
P2:{S:.75,c:['#24345a','#1c2a4a','#121c34'],hat:'pickel',hc:'#1c1d28',col:'uni'},
T1:{S:.72,c:['#d8584a','#b8483a','#2a3a6a'],hat:'none',hc:'#3a2a1a',col:'shirt'},
T2:{S:.7,c:['#3aa8a0','#2a8a84','#e8d8b0'],hat:'bun',hc:'#c8a040',col:'shirt'},
T3:{S:.72,c:['#f0c040','#d0a030','#3a3a4a'],hat:'none',hc:'#1c1c1c',col:'shirt',glasses:1}});
function newsT(head,sub,cart){return tex(800,1100,(x,w,h)=>{x.fillStyle='#ece4cc';x.fillRect(0,0,w,h);x.fillStyle='#1c1c24';x.textAlign='center';x.font='bold 66px '+serif;x.fillText(head[0],w/2,90);x.fillRect(40,110,w-80,6);x.font='bold 54px '+serif;(head.slice(1)).forEach((s,i)=>x.fillText(s,w/2,190+i*64));x.font='26px '+serif;x.fillText(sub,w/2,190+head.length*64);
if(cart){const cx=w/2,cy=680;x.strokeStyle='#1c1c24';x.lineWidth=8;x.fillStyle='#f4f0e6';x.beginPath();x.arc(cx,cy,120,0,7);x.fill();x.stroke();x.fillStyle='#2c3a62';x.fillRect(cx-130,cy-150,260,60);x.strokeRect(cx-130,cy-150,260,60);x.fillStyle='#c8302a';x.fillRect(cx-130,cy-108,260,18);
x.beginPath();x.moveTo(cx-90,cy+30);x.quadraticCurveTo(cx-40,cy+5,cx,cy+30);x.quadraticCurveTo(cx+40,cy+5,cx+90,cy+30);x.lineWidth=16;x.stroke();x.lineWidth=8;x.beginPath();x.arc(cx-40,cy-30,10,0,7);x.arc(cx+40,cy-30,10,0,7);x.fill();
x.fillStyle='#1c1c24';x.font='italic 30px '+serif;x.fillText('„Im Namen Seiner Majestät — die Stadtkasse, bitte!"',w/2,880)}
x.font='22px '+serif;x.textAlign='left';for(let i=0;i<8;i++){x.fillStyle='rgba(28,28,36,.5)';x.fillRect(50,930+i*20,w-100-(i%3)*60,8)}})}
(window.SETB=window.SETB||[]).push(()=>{
const oak=M(0xffffff,{map:oakT([1,1],'#5a3220')}),oakL=M(0xffffff,{map:oakT([1,1],'#8a5a30')}),brass=M(0xd8a840),dk=M(0x2a2a36);
const grp=k=>{const g=new THREE.Group();g.position.x=OX[k];g.visible=false;S.add(g);G[k]=g;RAYS[k]=[];DUST[k]=[];return g};
const B=g=>(w,h,d,m,x,y,z,ol)=>add(g,new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m),x,y,z,ol);
// ---------- BH: Bierhalle ----------
{const {g,bx}=room('BH',{X0:-6,X1:6,Z0:-4,Z1:8,HH:5,wall:wpT('#8a5a2a','#9a6a36','#c89a4a'),floor:parquetT([5,5]),wain:wainT([5,1]),win:[[-2,0],[2,4]],top:4.2,ceil:0xd8c0a0});
[[-2.2],[2.2]].forEach(([z])=>{bx(8,.1,1.1,oakL,0,.85,z,1.02);[-3.5,3.5].forEach(x=>bx(.12,.85,.9,oak,x,.42,z,false));
for(let i=0;i<7;i++){const mg=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,.22,12),M(0xf0d070));mg.position.set(-3+i*1,1.02,z+(i%2?.25:-.25));g.add(mg);outline(mg,1.1);const fo=new THREE.Mesh(new THREE.CylinderGeometry(.085,.085,.05,12),M(0xfffaf0));fo.position.set(-3+i*1,1.15,z+(i%2?.25:-.25));g.add(fo)}});
for(let i=0;i<4;i++){const f=new THREE.Mesh(new THREE.CylinderGeometry(.6,.6,1.2,16),oak);f.rotation.z=Math.PI/2;f.position.set(-4+i*2.6,4.2,-3.4);g.add(f);outline(f,1.03)}
plane(g,3.6,.6,signT(900,150,'BIERHALLE',{fs:84,bg:'#3a2214'}),0,3.4,-3.88,0,{alphaTest:0});
FXU.bhG=[];for(let i=0;i<4;i++){const l=glowS(0xffd080,1.4,.5);l.position.set(-4.5+i*3,4.3,1);g.add(l);FXU.bhG.push(l)}}
// ---------- PR: Druckerei ----------
{const {g,bx}=room('PR',{X0:-5,X1:5,Z0:-4,Z1:6,HH:4.5,wall:wpT('#5a5a5a','#6a6a6a','#8a8a7a'),floor:stoneT([5,5],'#8a8478'),win:[[-2.5,-.5],[1.5,3.5]],top:3.6});
const ir=M(0x3a3e4a),rd=M(0x8a2a2a);bx(6,1.6,1.8,ir,0,.8,-1.5,1.02);FXU.rolls=[];for(let i=0;i<5;i++){const r=new THREE.Mesh(new THREE.CylinderGeometry(.35,.35,1.9,20),i%2?rd:M(0x9a9aa8));r.rotation.x=Math.PI/2;r.position.set(-2.4+i*1.2,1.9,-1.5);g.add(r);outline(r,1.04);FXU.rolls.push(r)}
const pT=tex(512,128,(x,w,h)=>{x.fillStyle='#ece4cc';x.fillRect(0,0,w,h);x.fillStyle='#1c1c24';for(let i=0;i<6;i++){x.font='bold 28px '+serif;x.fillText('DER HAUPTMANN VON CÖPENICK!',10+(i%2)*40,24+i*20)}});
const web=new THREE.Mesh(new THREE.PlaneGeometry(6.4,1.6),M(0xffffff,{map:pT,side:THREE.DoubleSide}));web.rotation.x=-Math.PI/2;web.position.set(0,2.3,-1.5);g.add(web);FXU.web=pT;pT.wrapS=pT.wrapT=THREE.RepeatWrapping;
FXU.papers=[];const nT=newsT(['DER HAUPTMANN','VON CÖPENICK!'],'Berliner Morgen-Zeitung · 17. Oktober 1906',false);for(let i=0;i<10;i++){const p=new THREE.Mesh(new THREE.PlaneGeometry(.55,.75),M(0xffffff,{map:nT,side:THREE.DoubleSide}));g.add(p);FXU.papers.push(p)}
bx(1.2,.9,1.2,oak,3.4,.45,1.2,1.03);for(let i=0;i<8;i++){const p=new THREE.Mesh(new THREE.BoxGeometry(.55,.04,.75),M(0xffffff,{map:nT}));p.position.set(3.4,.92+i*.04,1.2);p.rotation.y=(rnd()-.5)*.2;g.add(p)}}
// ---------- WK: Kartentisch (Welt / Berlin) ----------
{const g=grp('WK'),bx=B(g);bx(14,.3,9,oak,0,-.15,0,1.01);
const world=tex(2048,1300,(x,w,h)=>{x.fillStyle='#c8dce8';x.fillRect(0,0,w,h);x.fillStyle='#e8dcb0';x.strokeStyle='#5a4a2a';x.lineWidth=6;
[[[300,250],[620,230],[700,420],[560,560],[520,760],[420,640],[300,500]],[[560,780],[700,820],[740,1100],[640,1220],[600,980]],[[980,220],[1220,180],[1300,330],[1180,420],[1060,400],[1000,320]],[[1060,470],[1240,460],[1300,700],[1200,960],[1100,820],[1040,600]],[[1300,180],[1820,220],[1900,520],[1600,600],[1400,520],[1320,380]],[[1640,860],[1860,880],[1880,1020],[1680,1030]]].forEach(P=>{x.beginPath();x.moveTo(...P[0]);P.slice(1).forEach(p=>x.lineTo(...p));x.closePath();x.fill();x.stroke()});
x.fillStyle='#1c1c24';x.font='bold 44px '+serif;[['LONDON',1060,300],['PARIS',1090,370],['BERLIN',1190,290],['NEW YORK',600,380],['WIEN',1220,360]].forEach(([t,a,b])=>{x.beginPath();x.arc(a,b+14,9,0,7);x.fill();x.fillText(t,a+16,b)})});
const local=tex(2048,1300,(x,w,h)=>{x.fillStyle='#e8e0c8';x.fillRect(0,0,w,h);x.strokeStyle='#5a8ac8';x.lineWidth=40;x.beginPath();x.moveTo(0,700);x.bezierCurveTo(600,600,900,900,1400,800);x.bezierCurveTo(1700,740,1850,900,2048,860);x.stroke();
x.strokeStyle='#9a8a6a';x.lineWidth=10;for(let i=0;i<14;i++){x.beginPath();x.moveTo(rnd()*w,rnd()*h);x.lineTo(rnd()*w,rnd()*h);x.stroke()}
x.fillStyle='#c8583a';x.fillRect(1520,700,120,80);x.fillStyle='#3a3a8a';x.fillRect(420,360,120,80);x.fillStyle='#1c1c24';x.font='bold 56px '+serif;x.fillText('CÖPENICK',1440,860);x.fillText('BERLIN',300,330);x.font='bold 40px '+serif;x.fillText('Landratsamt Teltow',330,500);x.fillText('PASSBÜRO',380,550);
x.strokeStyle='#c8302a';x.lineWidth=18;x.setLineDash([40,24]);x.beginPath();x.moveTo(1560,690);x.quadraticCurveTo(1000,300,560,420);x.stroke();x.setLineDash([]);x.fillStyle='#c8302a';x.beginPath();x.moveTo(540,420);x.lineTo(620,380);x.lineTo(610,460);x.fill()});
FXU.wkMap=new THREE.Mesh(new THREE.PlaneGeometry(13,8.25),M(0xffffff,{map:world}));FXU.wkMap.rotation.x=-Math.PI/2;FXU.wkMap.position.y=.01;FXU.wkMap.receiveShadow=true;g.add(FXU.wkMap);FXU.wkW=world;FXU.wkL=local;
FXU.wkP=[];const nT=newsT(['HAUPTMANN','VON CÖPENICK'],'',false);for(let i=0;i<5;i++){const p=new THREE.Mesh(new THREE.PlaneGeometry(.9,1.2),M(0xffffff,{map:nT,side:THREE.DoubleSide}));p.castShadow=true;g.add(p);FXU.wkP.push(p)}
const lamp=new THREE.PointLight(0xffe0b0,.6,20);lamp.position.set(0,6,2);g.add(lamp)}
// ---------- GE: Gerichtssaal ----------
{const {g,bx}=room('GE',{X0:-6,X1:6,Z0:-5,Z1:8,HH:6,wall:wpT('#6a5a48','#7a6a54','#a08a5a'),floor:parquetT([5,5]),wain:wainT([5,1]),win:[[-3,-1],[1,3],[5,7]],top:5,curt:0x6a1e24,ceil:0xe8dcc0});
bx(6,1.4,1.4,oak,0,.7,-3.6,1.02);bx(6.2,.12,1.6,oakL,0,1.46,-3.6,1.02);for(let i=0;i<3;i++)bx(.7,1.6,.4,M(0x5a1e24),-1.6+i*1.6,1.7,-4.75,1.03);
const eg=txtT(256,256,(x,w,h)=>{eagleD(x,w/2,h/2,1.0,'#1c1c24')});plane(g,1.6,1.6,eg,0,4.0,-4.88,0,{alphaTest:.3});
bx(2,.9,.1,oak,3.6,.45,-.4,1.03);bx(.1,.9,1.4,oak,2.6,.45,.3,1.03);// Anklagebank
for(let r=0;r<4;r++){bx(8,.5,.5,oakL,0,.25,3+r*1.2,1.02);bx(8,.6,.08,oakL,0,.75,3.25+r*1.2,1.02)}
FXU.gavel=new THREE.Group();{const h=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.2,10),oak);h.rotation.z=Math.PI/2;FXU.gavel.add(h);const st=new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,.3,8),oakL);st.position.y=-.14;FXU.gavel.add(st);outline(FXU.gavel,1.08);FXU.gavel.position.set(.6,1.66,-3.3);g.add(FXU.gavel)}}
// ---------- BN: Bühne ----------
{const {g,bx}=room('BN',{X0:-6,X1:6,Z0:-4,Z1:8,HH:6,wall:wpT('#3a1a22','#4a222a','#8a6a3a'),floor:parquetT([5,5]),win:[],ceil:0x2a1a1a});
bx(10,1,4,oak,0,.5,-2,1.01);for(let i=0;i<14;i++){const c=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,5,10),M(0x9a1e2a));c.position.set(-5.4+i*.4+(i>6?3.2:0),3.5,-3.8);g.add(c)}
bx(11,1,.4,M(0x9a1e2a),0,5.6,-3.6,1.01);bx(1.2,.9,.6,oakL,.8,1.45,-1.6,1.03);
plane(g,3,.5,signT(900,150,'DER HAUPTMANN VON KÖPENICK · PERSÖNLICH!',{fs:46,bg:'#1c1c24'}),0,5.0,-3.35,0,{alphaTest:0});
const spot=new THREE.SpotLight(0xfff0c0,2.2,20,.35,.5);spot.position.set(0,8,4);spot.target.position.set(0,1,-2);g.add(spot,spot.target);
FXU.photos=[];const pT=tex(256,360,(x,w,h)=>{x.fillStyle='#e8dcc0';x.fillRect(0,0,w,h);x.fillStyle='#6a5a4a';x.fillRect(20,20,w-40,h-110);x.fillStyle='#f4ecd8';x.beginPath();x.arc(w/2,140,60,0,7);x.fill();x.fillStyle='#2c3a62';x.fillRect(w/2-70,70,140,30);x.fillStyle='#1c2050';x.font='34px Pinyon';x.textAlign='center';x.fillText('W. Voigt',w/2,h-40)});
for(let i=0;i<6;i++){const p=new THREE.Mesh(new THREE.PlaneGeometry(.18,.25),M(0xffffff,{map:pT}));p.rotation.x=-Math.PI/2;p.position.set(.55+(i%3)*.2,1.91+i*.002,-1.7+Math.floor(i/3)*.27);p.rotation.z=(rnd()-.5)*.4;g.add(p)}}
// ---------- Zirkuszelt im Schießstand-Gelände ----------
{const g=G.SR;FXU.tent=new THREE.Group();const stT=tex(512,256,(x,w,h)=>{for(let i=0;i<16;i++){x.fillStyle=i%2?'#f4ecd8':'#c8302a';x.fillRect(i*32,0,32,h)}});
const cy=new THREE.Mesh(new THREE.CylinderGeometry(7,7,4,24,1,true),M(0xffffff,{map:stT,side:THREE.DoubleSide}));cy.position.y=2;FXU.tent.add(cy);const cn=new THREE.Mesh(new THREE.ConeGeometry(7.4,4,24),M(0xffffff,{map:stT}));cn.position.y=6;FXU.tent.add(cn);
const fl=new THREE.Mesh(new THREE.PlaneGeometry(1,.6),M(0xf0c040,{side:THREE.DoubleSide}));fl.position.set(.5,8.6,0);FXU.tent.add(fl);const pl=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,1.4,6),dk);pl.position.y=8.3;FXU.tent.add(pl);outline(FXU.tent,1.01);
FXU.tent.position.set(0,0,-30);g.add(FXU.tent);
FXU.poster=plane(g,2.4,3.2,txtT(480,640,(x,w,h)=>{x.fillStyle='#f4d040';x.fillRect(0,0,w,h);x.strokeStyle='#c8302a';x.lineWidth=20;x.strokeRect(10,10,w-20,h-20);x.fillStyle='#c8302a';x.font='bold 64px '+serif;x.fillText('BARNUM',w/2,110);x.fillText('& BAILEY',w/2,180);x.fillStyle='#1c1c24';x.font='bold 36px '+serif;x.fillText('Der echte',w/2,300);x.fillText('HAUPTMANN',w/2,350);x.fillText('VON KÖPENICK',w/2,400);x.font='30px '+serif;x.fillText('täglich · 2 Vorstellungen',w/2,560)}),4,2.0,-21,-.3,{alphaTest:0});
add(g,new THREE.Mesh(new THREE.BoxGeometry(.12,3.6,.12),dk),4,1.6,-21.1,1.1);FXU.tent.visible=FXU.poster.visible=false}
// ---------- A heute: Bronzestatue ----------
{const g=G.A;const bz=M(0x3a3018),bzD=M(0x241c10);const st=new THREE.Group();const ped=new THREE.Mesh(new THREE.BoxGeometry(1.0,1.0,1.0),M(0xb8b0a0));ped.position.y=.5;st.add(ped);
const leg=new THREE.Mesh(new THREE.CylinderGeometry(.22,.26,1.0,12),bzD);leg.position.y=1.5;st.add(leg);const bd=new THREE.Mesh(new THREE.CylinderGeometry(.26,.3,.9,12),bz);bd.position.y=2.35;st.add(bd);const hd=new THREE.Mesh(new THREE.SphereGeometry(.2,14,12),bz);hd.position.y=3.0;st.add(hd);
const cp=new THREE.Mesh(new THREE.CylinderGeometry(.22,.19,.14,14),bzD);cp.position.y=3.18;st.add(cp);const vs=new THREE.Mesh(new THREE.BoxGeometry(.26,.03,.12),bzD);vs.position.set(0,3.12,.16);st.add(vs);[-1,1].forEach(d=>{const a=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,.8,8),bz);a.position.set(d*.36,2.3,0);a.rotation.z=d*.15;st.add(a)});
st.traverse(m=>{if(m.isMesh)m.castShadow=true});outline(st,1.04);st.position.set(3.6,0,3.6);g.add(st);FXU.statue=st;st.visible=false;
FXU.statueP=plane(g,.8,.3,signT(320,120,'W. VOIGT',{fs:48,bg:'#2a2a2a',fg:'#d8c890',rim:'#d8c890'}),3.6,.6,4.11,0,{alphaTest:0});FXU.statueP.visible=false}
// ---------- E: Pressefotografen-Blitze, Schild Landratsamt ----------
{const g=G.E;FXU.flash=[];for(let i=0;i<4;i++){const f=glowS(0xffffff,2.2,0);f.position.set(-3+i*2,2.2,7);g.add(f);FXU.flash.push(f)}
FXU.lra=plane(g,8,1.0,signT(1280,160,'LANDRATSAMT KREIS TELTOW · PASSBÜRO',{fs:62,bg:'#ece4d0',fg:'#2a2a3a',rim:'#2a2a3a'}),0,10.3,2.08,0,{alphaTest:0});FXU.lra.visible=false}
// ---------- Dokumente Kapitel 6 ----------
DOCS.zeit=newsT(['DER HAUPTMANN','VON CÖPENICK'],'Ein Schuster erobert ein Rathaus',true);
DOCS.gesucht=docT({head:['Königliches Polizei-Präsidium'],big:'GESUCHT',bigS:110,bigY:380,lines:[['Name:','unbekannt'],['Alter:','ca. 55 Jahre'],['Kennzeichen:','grauer Schnurrbart'],['Belohnung:','2000 Mark']],ly:560});
DOCS.urteil=docT({head:['Königliches Landgericht II','Berlin, 1. Dezember 1906'],big:'URTEIL',bigS:96,bigY:400,lines:[['Angeklagter:','Voigt, Wilhelm'],['Strafe:','4 Jahre Gefängnis']],ly:560,stamp:'RECHTSKRÄFTIG',sy:900});
DOCS.begn=docT({head:['Wir Wilhelm, von Gottes Gnaden','Deutscher Kaiser, König von Preußen'],big:'BEGNADIGUNG',bigS:74,bigY:420,lines:[['für:','Wilhelm Voigt'],['Datum:','16. August 1908']],ly:560,fn:(x,w,h)=>{x.fillStyle='#b8302a';x.beginPath();x.arc(w/2,900,90,0,7);x.fill();x.strokeStyle='#7a1a1a';x.lineWidth=10;x.stroke();eagleD(x,w/2,900,.6,'#f4d8b0')}});
DOCS.buch=tex(800,1100,(x,w,h)=>{x.fillStyle='#7a1e24';x.fillRect(0,0,w,h);x.strokeStyle='#e8c060';x.lineWidth=14;x.strokeRect(40,40,w-80,h-80);x.fillStyle='#e8c060';x.textAlign='center';x.font='bold 64px '+serif;['Wie ich','Hauptmann','von Köpenick','wurde'].forEach((s,i)=>x.fillText(s,w/2,260+i*90));x.font='36px '+serif;x.fillText('Mein Lebensbild',w/2,680);x.font='bold 44px '+serif;x.fillText('WILHELM VOIGT',w/2,900);eagleD(x,w/2,1000,.4,'#e8c060')});
DOCS.wb=docT({eagle:false,bg:'#f2ead2',head:['Wörterbuch der deutschen Sprache'],big:'Köpenickiade, die',bigS:58,bigY:300,lines:[],fn:(x,w,h)=>{x.textAlign='left';x.fillStyle='#1c1c24';x.font='italic 34px '+serif;['Täuschung, die gelingt, weil','jeder einer Uniform gehorcht.','— nach dem Hauptmann','   von Köpenick (1906)'].forEach((s,i)=>x.fillText(s,90,400+i*52));x.font='26px '+serif;x.fillStyle='rgba(28,28,36,.55)';['Köpenick, Stadtteil von Berlin','Köper, der; Gewebe in Köperbindung','Kopf, der; -[e]s, Köpfe'].forEach((s,i)=>x.fillText(s,90,700+i*60))}});
});
(window.FXH=window.FXH||[]).push((t,s)=>{
if(FXU.rolls&&s.loc==='PR'){FXU.rolls.forEach((r,i)=>r.rotation.y=t*6*(i%2?1:-1));FXU.web.offset.x=-t*.8;FXU.papers.forEach((p,i)=>{const a=((t*1.2+i/10)%1);p.position.set(3+a*1.4,2.4-a*1.6+Math.sin(a*6+i)*.15,-1.5+a*2.6);p.rotation.set(-1.2+a*2+i,a*3,a)})}
if(FXU.wkMap&&s.loc==='WK'){FXU.wkMap.material.map=s.map==='local'?FXU.wkL:FXU.wkW;const tg=[[-1.5,-2.2],[-1.2,-1.6],[-4,-1.8],[-.5,-2.1],[-.8,-1.2]];FXU.wkP.forEach((p,i)=>{const on=s.k==='papers';p.visible=on;if(on){const a=ss(cl01((t-s.t-i*.18)/.6));p.position.set(tg[i][0],.03+(1-a)*4+i*.004,tg[i][1]);p.rotation.set(-Math.PI/2+(1-a)*1.2,0,(1-a)*3+i*.4)}})}
if(FXU.tent){const on=s.k==='circus';FXU.tent.visible=FXU.poster.visible=on}
if(FXU.statue){const on=s.loc==='A'&&s.L==='HEUTE';FXU.statue.visible=FXU.statueP.visible=on}
if(FXU.flash){FXU.flash.forEach((f,i)=>{const on=s.k==='press';f.visible=on;if(on){const ph=((t*2.3+i*.37)%1);f.material.opacity=ph<.08?1:0}})}
if(FXU.lra)FXU.lra.visible=s.k==='lra';
if(FXU.zcalM&&s.loc==='ZI'&&s.zd){const key='OKTOBER|'+s.zd+'|'+['SONNTAG','MONTAG','DIENSTAG','MITTWOCH','DONNERSTAG','FREITAG','SAMSTAG'][s.zd%7];if(FXU.zcalK!==key){FXU.zcalK=key;zcalDraw(key)}}
if(FXU.bhG&&s.loc==='BH')FXU.bhG.forEach((l,i)=>l.material.opacity=.45+.1*Math.sin(t*5+i));
});
// ---------- Shots Kapitel 6 ----------
(window.CHB=window.CHB||[]).push(()=>{const b=n=>BEAT[n],SHP=(n,c,o)=>SH.push(N(b(n),c,o)),d=n=>b(n+1)-b(n);
const DESK=(n,doc,o)=>SHP(n,'I',Object.assign({k:'doc'+n,L:'LAMPE',fov:40,h0:b(n),tl:b(n+1),a:[.25,1.9,-1.8],l0:[.1,1.0,-2.1],b:[.12,1.55,-1.98],l:[.1,1.0,-2.08],orb:.4,dr:[0,0,0],doc:doc,ch:[]},o||{}));
SHP(128,'I',{k:'furious',L:'LAMPE',fov:44,h0:b(128),tl:b(129),a:[1.6,1.6,1.4],l0:[.1,1.6,-3],b:[.7,1.65,-.4],l:[.1,1.7,-3],dr:[0,0,0],ch:[['OF',.1,-3.0]]});
SHP(129,'BH',{k:'laugh',L:'WARM',fov:58,h0:b(129),tl:b(130),a:[-4.5,2.8,6.5],l0:[0,1.2,0],b:[3.5,2.0,5.5],l:[0,1.3,-.5],dr:[0,0,0],ch:[['C1',-2.5,-1.5],['SW',-1,-1.4],['W1',.6,-1.5],['W2',2.2,-1.4],['BU',-1.8,1.4],['TH',0,1.5],['MX',1.8,1.4],['HA',3.4,1.5],['G1',-3.4,1.4]]});
SHP(130,'PR',{k:'press',L:'LAMPE',fov:50,h0:b(130),tl:b(131),fast:1,a:[-4,3.2,3.8],l0:[0,1.8,-1.5],b:[1.5,3.0,3.8],l:[3.4,1.4,0],dr:[0,0,0],ch:[]});
SHP(131,'WK',{k:'papers',L:'TAG',fov:50,h0:b(131),tl:b(132),a:[-1,9,3],l0:[-1.5,0,-1.6],b:[-1.2,7,2],l:[-1.5,0,-1.7],dr:[0,0,0],ch:[]});
DESK(132,'zeit',{orb:.25});
SHP(133,'I',{k:'hide',L:'LAMPE',fov:46,h0:b(133),tl:b(134),a:[2.9,1.5,.4],l0:[0,1.5,-1.5],b:[2.8,1.5,-.4],l:[-.3,1.5,-1.6],dr:[0,0,0],ch:[['OF',1.2,-1.2],['O2',0,-1.6],['O3',-1.2,-1.4]]});
DESK(134,'gesucht',{a:[.4,1.8,-1.6],orb:-.3});
SHP(135,'ST',{k:'nightsearch',L:'NACHT',fov:56,h0:b(135),tl:b(136),a:[-6,7,6],l0:[-2,1,0],b:[0,3,5],l:[2,1.2,0],dr:[0,0,0],ch:[['PO',-6,-2,[[0,-6,-2],[d(135),-1,-2]]],['P2',2,2.5,[[0,2,2.5],[d(135),-3,2.5]]]]});
SHP(136,'I',{k:'snitch',L:'LAMPE',fov:46,h0:b(136),tl:b(137),a:[-1.6,1.9,1.9],l0:[.1,1.5,-2.4],b:[-1.1,1.85,1.2],l:[.1,1.5,-2.4],dr:[0,0,0],ch:[['PO',.1,-3.0],['MX',-.4,-.3]]});
SHP(137,'ZI',{k:'arrest',L:'MORGEN',fov:44,h0:b(137),tl:b(138),a:[1.8,1.6,2.6],l0:[-.6,1.6,-2.6],b:[.6,1.6,1.2],l:[-.8,1.7,-3],dr:[0,0,0],zd:26,dressed:1,ch:[['VC',-.3,-1.9],['PO',1.5,.4],['P2',2.2,1.2]]});
SHP(138,'GE',{k:'trial',L:'LAMPE',fov:65,h0:b(138),tl:b(139),a:[3,2.6,7.5],l0:[0,1.6,-2],b:[2,2.2,6],l:[0,1.8,-2.4],dr:[0,0,0],ch:[['RI',0,-4.38,0,0,.35],['VC',3.6,-.1],['C1',-2,3.2],['SW',-.6,3.2],['BU',1,4.4],['W1',-2.6,4.4]]});
DESK(139,'urteil',{orb:.3});
SHP(140,'K',{k:'sign',L:'WARM',fov:34,h0:b(140),tl:b(141),a:[.5,1.9,-.3],l0:[.2,1.11,-.74],b:[.32,1.6,-.45],l:[.22,1.11,-.72],dr:[0,0,0],signed:1,noArm:1,ch:[]});
SHP(141,'E',{k:'cheer',L:'TAG',fov:58,h0:b(141),tl:b(142),a:[4,1.4,14],l0:[0,2,4],b:[1,5,16],l:[0,1.6,4],dr:[0,0,0],ch:[['C1',-3,5],['SW',-1.6,6],['W1',0,5],['W2',1.6,6],['BU',3,5],['TH',-2.4,7.4],['MX',2.4,7.4],['HA',.8,7.2]]});
SHP(142,'B',{k:'kaiser',L:'WARM',fov:42,h0:b(142),tl:b(143),a:[1.4,1.8,.4],l0:[0,1.75,-3],b:[.6,1.85,-.9],l:[0,1.85,-3],dr:[0,0,0],ch:[['KA',0,-3.0]]});
DESK(143,'begn',{orb:.2,a:[.35,1.95,-1.7]});
SHP(144,'E',{k:'press',L:'TAG',fov:48,h0:b(144),tl:b(145),a:[-3,1.8,13],l0:[0,1.6,2.4],b:[-2,1.7,10.5],l:[0,1.7,2.4],dr:[0,0,0],ch:[['VC',0,2.6],['BU',-2,5],['C1',1.8,5.4],['W1',-3.2,6],['T3',2.8,6.4]]});
DESK(145,'buch',{orb:.35});
SHP(146,'BN',{k:'stage',L:'LAMPE',fov:46,h0:b(146),tl:b(147),a:[2.6,1.9,3],l0:[0,1.7,-2],b:[1.6,1.9,2],l:[.3,1.8,-2],dr:[0,0,0],ch:[['VC',0,-2.2,0,0,1.0],['SW',-1.4,1.2],['BU',1.6,1.4]]});
SHP(147,'SR',{k:'circus',L:'TAG',fov:56,h0:b(147),tl:b(148),a:[6,5.2,-8.5],l0:[4,3,-30],b:[2,7.5,-10.5],l:[0,4,-30],dr:[0,0,0],ch:[]});
DESK(148,'wb',{orb:.3,a:[.3,1.85,-1.7]});
// Montage: Salutieren aus früheren Shots, schnell geschnitten
[[0,85,.95],[.95,53,.95],[1.9,79,.95],[2.85,98,1.0]].forEach(([o,n,l])=>{const src=b(n)+.35;const S0=SH.find(q=>Math.abs(q.t-b(n))<.001);SH.push(N(b(149)+o,S0.loc,{k:'mont',L:S0.L,fov:S0.fov,src:src,a:[0,1,0],b:[0,1,1],l:[0,1,-1],tl:b(149)+o+l,ch:S0.ch}))});
SHP(150,'A',{k:'today',L:'HEUTE',fov:52,h0:b(150),tl:b(151),a:[7,6,12],l0:[3.6,2,3.6],b:[6,2,9],l:[3.6,2.4,3.6],dr:[0,0,0],ch:[['T1',5,7],['T2',6.4,6.6],['T3',4.2,8]]});
SHP(151,'A',{k:'rise',L:'HEUTE',fov:58,h0:b(151),tl:b(152)-.3,a:[5.5,1.8,9],l0:[3.6,2.6,3.6],b:[2,10,24],l:[-12,24,-2],dr:[0,0,0],calm:1,ch:[['T1',5,7],['T2',6.4,6.6],['T3',4.2,8]]});
addT(PT,{OF:[[b(128),'fist'],[b(129),'stand'],[b(133),'temple']],O2:[[b(133),'temple']],O3:[[b(133),'peek']],C1:[[b(129),'wide'],[b(130),'stand'],[b(141),'wide']],SW:[[b(129),'wide'],[b(130),'stand'],[b(141),'wide'],[b(146),'wide']],W1:[[b(129),'drink'],[b(130),'stand'],[b(141),'wide'],[b(144),'camera']],W2:[[b(129),'wide'],[b(130),'stand'],[b(141),'wide']],
BU:[[b(129),'drink'],[b(130),'stand'],[b(141),'wide'],[b(144),'camera']],TH:[[b(129),'wide'],[b(130),'stand'],[b(141),'wide']],MX:[[b(129),'drink'],[b(130),'stand'],[b(136),'peek'],[b(141),'wide']],HA:[[b(129),'wide'],[b(130),'stand'],[b(141),'wide']],G1:[[b(129),'drink'],[b(130),'stand']],
PO:[[b(135),'walk'],[b(136),'hold'],[b(137),'point']],P2:[[b(135),'walk'],[b(136),'stand']],VC:[[b(137),'stand'],[b(138),'stand'],[b(144),'wide'],[b(145),'stand'],[b(146),'hold']],RI:[[0,'hold']],KA:[[b(142),'hold']],
T1:[[b(150),'camera']],T2:[[b(150),'camera']],T3:[[b(144),'camera'],[b(150),'point']]});
addT(FT,{OF:[[b(128),'angry'],[b(133),'sad']],O2:[[b(133),'sad']],O3:[[b(133),'worried']],C1:[[b(129),'laugh'],[b(141),'happy']],SW:[[b(129),'laugh'],[b(141),'happy'],[b(146),'happy']],W1:[[b(129),'laugh'],[b(141),'happy'],[b(144),'focus']],W2:[[b(129),'laugh'],[b(141),'laugh']],BU:[[b(129),'laugh'],[b(141),'happy'],[b(144),'focus'],[b(146),'happy']],TH:[[b(129),'laugh'],[b(141),'laugh']],MX:[[b(129),'laugh'],[b(136),'smug'],[b(141),'laugh']],HA:[[b(129),'laugh'],[b(141),'happy']],G1:[[b(129),'laugh']],
PO:[[b(135),'focus'],[b(136),'focus'],[b(137),'angry']],P2:[[b(135),'focus'],[b(137),'focus']],VC:[[b(137),'shock'],[b(138),'tired'],[b(144),'happy'],[b(146),'happy']],RI:[[0,'angry']],KA:[[b(142),'laugh']],T1:[[0,'happy']],T2:[[0,'happy']],T3:[[0,'happy']]});
VMT['PO@'+b(135)]='side';VMT['P2@'+b(135)]='side';});
