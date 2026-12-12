// ===== Kapitel 7: The Reveal =====
Object.assign(LIGHT,{FRUEH:{sky:0x6aaee8,skyB:0xd4e6f6,fog:0x9ec0e0,n:70,f:330,sun:0xfff0d0,i:2.0,sd:[-.8,.5,.5],hs:0xd0dcff,hg:0x6a7a4a,h:.5,tn:[255,200,160,.08],sh:40}});
Object.assign(SPEC,{LU:{S:.72,c:['#3a4a3a','#2e3a2e','#1e281e'],hat:'none',hc:'#8a8a8a',col:'tie',tie:'#c8302a',glasses:1,stache:1,mc:'#8a8a8a'}});
Object.assign(OX,{LX:3000});
(window.SETB=window.SETB||[]).push(()=>{
const grp=k=>{const g=new THREE.Group();g.position.x=OX[k];g.visible=false;S.add(g);G[k]=g;RAYS[k]=[];DUST[k]=[];return g};
const B=g=>(w,h,d,m,x,y,z,ol)=>add(g,new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m),x,y,z,ol);
const grassT=tex(256,256,(x,w,h)=>{x.fillStyle='#7aaa4a';x.fillRect(0,0,w,h);for(let i=0;i<500;i++){x.fillStyle=`hsl(${85+rnd()*20},${40+rnd()*20}%,${34+rnd()*15}%)`;x.fillRect(rnd()*w,rnd()*h,3,8)}},[20,20]);
// ---------- LX: Luxemburg, Schlucht mit Adolphe-Brücke ----------
{const g=grp('LX'),bx=B(g);const rock=M(0xffffff,{map:stoneT([4,3],'#9a8462')});
const vf=new THREE.Mesh(new THREE.PlaneGeometry(200,200),M(0xffffff,{map:grassT}));vf.rotation.x=-Math.PI/2;vf.position.y=-18;vf.receiveShadow=true;g.add(vf);
const rv=new THREE.Mesh(new THREE.PlaneGeometry(200,5),M(0x5a8ab8));rv.rotation.x=-Math.PI/2;rv.position.set(0,-17.9,0);g.add(rv);
[-1,1].forEach(sd=>{bx(200,18,60,rock,0,-9,sd*(30+14),1.002);const top=new THREE.Mesh(new THREE.PlaneGeometry(200,60),M(0xffffff,{map:grassT}));top.rotation.x=-Math.PI/2;top.position.set(0,.02,sd*44);top.receiveShadow=true;g.add(top);
for(let i=0;i<16;i++){const x0=-60+i*8+rnd()*2,z0=sd*(17+rnd()*10),h=4+rnd()*4;bx(5,h,4,M([0xf0e8d8,0xe8dcc0,0xd8c8a8,0xf4f0e6][i%4]),x0,h/2,z0,1.02);const r=new THREE.Mesh(new THREE.BoxGeometry(5.2,2.4,2.4),M(0x5a5a6a));r.rotation.x=Math.PI/4;r.position.set(x0,h,z0);g.add(r)}
for(let i=0;i<12;i++){const t=new THREE.Mesh(new THREE.IcosahedronGeometry(1.4,0),M(i%2?0xf4b8c8:0x8ac85a));t.position.set(-50+i*9,1.8,sd*(15+rnd()*2));t.castShadow=true;outline(t,1.04);g.add(t)}});
// Adolphe-Brücke: großer Bogen über die Schlucht, Fahrbahn oben
const brM=M(0xffffff,{map:stoneT([6,1],'#c4b48e')});bx(4,1.2,30,brM,0,-.6,0,1.01);
const arch=new THREE.Mesh(new THREE.TorusGeometry(15,1.4,8,40,Math.PI),brM);arch.position.set(0,-17,0);arch.rotation.y=Math.PI/2;arch.scale.set(1,1.05,1);g.add(arch);outline(arch,1.01);
for(let i=-6;i<=6;i++){if(i===0)continue;const z0=i*2.2;const yA=-17+Math.sqrt(Math.max(0,225-z0*z0))*1.05;bx(3.6,Math.max(.2,-1.2-yA),.7,brM,0,(yA-1.2)/2,z0,1.02)}
// Festungsturm
bx(5,9,5,rock,-14,4.5,-20,1.01);{const r=new THREE.Mesh(new THREE.ConeGeometry(3.8,4,4),M(0x3a5a6a));r.rotation.y=Math.PI/4;r.position.set(-14,11,-20);g.add(r);outline(r,1.02)}
bx(3,14,3,M(0xe8dcc0),18,7,22,1.01);{const r=new THREE.Mesh(new THREE.ConeGeometry(2.2,5,8),M(0x3a5a6a));r.position.set(18,16.5,22);g.add(r)}
const cT=cloudT();for(let i=0;i<6;i++){const c=new THREE.Mesh(new THREE.PlaneGeometry(26,11),new THREE.MeshBasicMaterial({map:cT,transparent:true,depthWrite:false,fog:false}));c.position.set(-60+i*24,30+rnd()*8,-70);g.add(c)}}
// ---------- I: Wand aus ABGELEHNT-Stempeln ----------
{const g=G.I;const wT=tex(1024,1024,(x,w,h)=>{x.clearRect(0,0,w,h);for(let i=0;i<70;i++){x.save();x.translate(rnd()*w,rnd()*h);x.rotate((rnd()-.5)*.8);x.strokeStyle='rgba(200,30,40,.85)';x.fillStyle='rgba(200,30,40,.85)';x.lineWidth=6;x.font='bold 46px '+serif;x.textAlign='center';const tw=x.measureText('ABGELEHNT').width+30;x.fillStyle='rgba(244,236,214,.95)';x.fillRect(-tw/2-10,-48,tw+20,80);x.strokeRect(-tw/2,-38,tw,60);x.fillStyle='rgba(200,30,40,.9)';x.fillText('ABGELEHNT',0,8);x.restore()}});
FXU.rej=new THREE.Mesh(new THREE.PlaneGeometry(9,4),new THREE.MeshLambertMaterial({map:wT,transparent:true}));FXU.rej.position.set(.5,2.3,-3.45);g.add(FXU.rej);FXU.rej.visible=false}
// ---------- Traum: fliegendes Blatt ----------
FXU.dream=new THREE.Mesh(new THREE.PlaneGeometry(.8,1.1),new THREE.MeshLambertMaterial({map:null,side:THREE.DoubleSide}));G.ST.add(FXU.dream);FXU.dream.visible=false;
// ---------- Dokumente ----------
DOCS.pass0=docT({head:['Königreich Preußen','Antrag auf'],big:'REISEPASS',bigS:84,bigY:420,lines:[['Name:',''],['Beruf:',''],['Reiseziel:',''],['Genehmigt:','']],ly:560});
DOCS.passlux=tex(800,1100,(x,w,h)=>{x.fillStyle='#2a4a3a';x.fillRect(0,0,w,h);x.strokeStyle='#e8c060';x.lineWidth=12;x.strokeRect(36,36,w-72,h-72);x.fillStyle='#e8c060';x.textAlign='center';x.font='bold 52px '+serif;x.fillText('GRAND-DUCHÉ',w/2,200);x.fillText('DE LUXEMBOURG',w/2,270);
x.beginPath();x.arc(w/2,500,120,0,7);x.lineWidth=8;x.stroke();x.font='bold 120px '+serif;x.fillText('♛',w/2,545);x.font='bold 86px '+serif;x.fillText('PASSE-PORT',w/2,780);x.font='34px '+serif;x.fillText('Wilhelm Voigt · 1er mai 1910',w/2,900)});
DOCS.pass1=docT({head:['Königreich Preußen','Antrag auf'],big:'REISEPASS',bigS:84,bigY:420,lines:[['Name:','Voigt, Wilhelm'],['Beruf:','Schuhmacher'],['Reiseziel:','Ausland']],ly:560,stamp:'ABGELEHNT',sy:920});
FXU.dream.material.map=DOCS.pass0;
});
(window.FXH=window.FXH||[]).push((t,s)=>{
if(FXU.rej)FXU.rej.visible=s.loc==='I'&&s.k==='rejwall';
if(FXU.dream){const on=s.k==='dream';FXU.dream.visible=on;if(on){const u=(t-s.t)/(s.e-s.t);FXU.dream.position.set(-6+u*40,8+u*6+Math.sin(u*9)*1.2,-2+Math.sin(u*5)*2);FXU.dream.rotation.set(Math.sin(t*2)*.6,t*1.4,Math.cos(t*1.7)*.4)}}
});
// ---------- Shots Kapitel 7 ----------
(window.CHB=window.CHB||[]).push(()=>{const b=n=>BEAT[n],SHP=(n,c,o)=>SH.push(N(b(n),c,o)),d=n=>b(n+1)-b(n);
const DESK=(n,doc,o)=>SHP(n,'I',Object.assign({k:'doc'+n,L:'LAMPE',fov:40,h0:b(n),tl:b(n+1),a:[.25,1.9,-1.8],l0:[.1,1.0,-2.1],b:[.12,1.55,-1.98],l:[.1,1.0,-2.08],orb:.4,dr:[0,0,0],doc:doc,ch:[]},o||{}));
SHP(152,'K',{k:'pause',L:'WARM',fov:44,h0:b(152),tl:b(153),a:[2.4,1.7,3.0],l0:[-.9,1.6,.15],b:[1.4,1.7,2.2],l:[-.9,1.75,.15],dr:[0,0,0],ch:[['VO',-.9,.15]]});
SHP(153,'GE',{k:'speak',L:'LAMPE',fov:56,h0:b(153),tl:b(154),a:[3.0,.4,1.4],l0:[3.6,1.8,-.1],b:[3.1,.5,.9],l:[3.6,2.0,-.1],dr:[0,0,0],ch:[['VC',3.6,-.1],['RI',0,-4.38,0,0,.35]]});
SHP(154,'K',{k:'aside',L:'WARM',fov:42,src:20.85,a:[0,1,0],b:[0,1,1],l:[0,1,-1],tl:b(155),ch:[['VO',-.9,.15]]});
DESK(155,'pass0',{orb:.3});
SHP(156,'ST',{k:'dream',L:'TRAUM',fov:60,h0:b(156),tl:b(157),a:[-10,10,2],l0:[-6,8,-2],b:[16,15,3],l:[30,13,-2],dr:[0,0,0],calm:1,ch:[]});
SHP(157,'GE',{k:'judge',L:'LAMPE',fov:40,h0:b(157),tl:b(158),a:[.6,2.2,-1.2],l0:[0,2.0,-4.2],b:[.3,2.1,-2.2],l:[0,2.05,-4.2],dr:[0,0,0],ch:[['RI',0,-4.38,0,0,.35]]});
SHP(158,'Q',{k:'check',L:'LAMPE',fov:52,h0:b(158),tl:b(159),a:[0,1.7,2.5],l0:[0,1.5,-12],b:[0,1.7,-5],l:[0,1.5,-14],dr:[0,0,0],calm:1,signs:['STADTKASSE','BÜRGERMEISTER','STANDESAMT','STEUERAMT','BAUAMT','STADTKASSE','ARCHIV','STANDESAMT'],ch:[['VO',0,-5,[[0,0,-5],[d(158),0,-10]]]]});
SHP(159,'Q',{k:'signs',L:'LAMPE',fov:44,h0:b(159),tl:b(160),a:[-.6,2.0,-4],l0:[1.6,2.2,-4.5],b:[-.6,2.0,-9],l:[1.6,2.2,-9.5],dr:[0,0,0],calm:1,signs:['STADTKASSE','BÜRGERMEISTER','STANDESAMT','STEUERAMT','BAUAMT','STADTKASSE','ARCHIV','STANDESAMT'],ch:[]});
SHP(160,'E',{k:'lra',L:'TAG',fov:52,h0:b(160),tl:b(161),a:[1,1.6,18],l0:[0,8,0],b:[.4,4,10],l:[0,10.2,2],dr:[0,0,0],ch:[]});
SHP(161,'WK',{k:'lmap',L:'TAG',fov:50,h0:b(161),tl:b(162),a:[0,9,3.5],l0:[0,0,0],b:[2.2,5,2.2],l:[2.6,.6,.8],dr:[0,0,0],map:'local',ch:[['VC',3.0,.8]]});
SHP(162,'I',{k:'rejwall',L:'LAMPE',fov:56,h0:b(162),tl:b(163),a:[.4,1.0,2.4],l0:[.5,1.4,-3.4],b:[.4,3.0,2.0],l:[.5,3.0,-3.4],dr:[0,0,0],calm:1,ch:[['VC',.4,-1.6]]});
SHP(163,'BF',{k:'travel',L:'MORGEN',fov:46,h0:b(163),tl:b(164),a:[-3,1.9,8],l0:[0,1.8,3],b:[-1.6,1.9,6.6],l:[.4,1.8,3],dr:[0,0,0],trainX0:4,ch:[['VC',-2,3.0,[[0,-2,3.0],[d(163),1.2,3.0]],0,.9]]});
SHP(164,'LX',{k:'lux',L:'FRUEH',fov:62,h0:b(164),tl:b(165),a:[-48,9.5,-3],l0:[0,-5,0],b:[-32,5.5,-1],l:[0,-4,0],dr:[0,0,0],ch:[]});
// Rückblicke: Soldaten und Quittung
SH.push(N(b(165),'ST',{k:'fb1',L:'TAG',fov:72,src:b(88)+.2,a:[0,1,0],b:[0,1,1],l:[0,1,-1],tl:b(166),ch:SH.find(q=>Math.abs(q.t-b(88))<.001).ch}));
SH.push(N(b(166),'K',{k:'sign',L:'WARM',fov:30,src:b(115)+.1,a:[0,1,0],b:[0,1,1],l:[0,1,-1],tl:b(167),signed:1,noArm:1,ch:[]}));
SHP(167,'I',{k:'luxamt',L:'LAMPE',fov:44,h0:b(167),tl:b(168),a:[-2.6,1.7,2.6],l0:[.2,1.3,-1.6],b:[-1.8,1.6,1.4],l:[.3,1.3,-1.8],dr:[0,0,0],doc:'passlux',ch:[['LU',.1,-3.0],['VC',.85,-.9]]});
DESK(168,'passlux',{h0:b(168),tl:END-.8,a:[.12,1.45,-1.98],l0:[.1,1.0,-2.08],b:[-1.4,1.9,1.4],l:[-.4,1.4,-1.0],orb:0,calm:1,ch:[['VC',.85,-.9],['LU',.1,-3.0]]});
addT(PT,{VO:[[b(152),'stand'],[b(158),'walk']],VC:[[b(153),'point'],[b(154),'stand'],[b(161),'temple'],[b(162),'stand'],[b(163),'case'],[b(164),'stand'],[b(167),'grab'],[b(168),'hold']],RI:[[b(157),'hold']],LU:[[b(167),'hold']]});
addT(FT,{VO:[[b(152),'focus'],[b(158),'worried']],VC:[[b(153),'focus'],[b(161),'sad'],[b(162),'tired'],[b(163),'neutral'],[b(167),'shock'],[b(168),'happy'],[b(168)+.8,'laugh']],RI:[[b(153),'angry'],[b(157),'angry']],LU:[[b(167),'happy']]});
VMT['VO@'+b(158)]='back';VMT['VC@'+b(163)]='side';});
