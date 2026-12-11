let G={},hemi,sun,pls,skyM,skyD,cm,clouds,sunSp,moonSp,olM,ov,CM={},BT={},FC={},FB={},props={},PAL=[],TOMB=[];
function M(c,o){return new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}))}
function outline(o,s){o.traverse(c=>{if(c.isMesh&&!c.userData.ol&&!c.userData.noOl){const h=new THREE.Mesh(c.geometry,olM);h.userData.ol=1;h.scale.setScalar(s||1.04);c.add(h)}})}
function add(g,m,x,y,z,o){m.position.set(x,y,z);if(o!==false){m.castShadow=true;m.receiveShadow=true;outline(m,o)}g.add(m);return m}
function plane(g,w,h,t,x,y,z,ry,opt){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial(Object.assign({map:t,transparent:true,alphaTest:.05,side:THREE.DoubleSide},opt||{})));m.position.set(x,y,z);m.rotation.y=ry||0;g.add(m);return m}
const glowT=tex(128,128,(x)=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.3,'rgba(255,255,255,.45)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128)});
props.glowT=glowT;
const glowS=(col,sc,op)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:col,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity:op||.8}));s.scale.set(sc,sc,1);return s};
// ---------- Texturen ----------
// Konkretionsstein des Palais Idéal: sandig-grau, Kiesel, Löcher, organische Wülste
function concT(base,rep,sd){return tex(512,512,(x,w,h)=>{const s0=seed;seed=sd||11;x.fillStyle=base;x.fillRect(0,0,w,h);
for(let i=0;i<70;i++){const cx=rnd()*w,cy=rnd()*h,r=18+rnd()*40;const g=x.createRadialGradient(cx-r*.3,cy-r*.3,r*.1,cx,cy,r);g.addColorStop(0,'rgba(255,248,225,.35)');g.addColorStop(.7,'rgba(120,96,80,.10)');g.addColorStop(1,'rgba(60,48,60,0)');x.fillStyle=g;x.beginPath();x.arc(cx,cy,r,0,7);x.fill()}
for(let i=0;i<420;i++){const cx=rnd()*w,cy=rnd()*h,r=2+rnd()*7;x.fillStyle=`hsl(${25+rnd()*25},${12+rnd()*18}%,${48+rnd()*30}%)`;x.beginPath();x.ellipse(cx,cy,r,r*(.6+rnd()*.4),rnd()*3,0,7);x.fill();x.strokeStyle='rgba(40,34,60,.35)';x.lineWidth=1.5;x.stroke()}
for(let i=0;i<60;i++){const cx=rnd()*w,cy=rnd()*h,r=3+rnd()*8;x.fillStyle='rgba(50,40,70,.55)';x.beginPath();x.ellipse(cx,cy,r,r*.7,rnd()*3,0,7);x.fill()}
x.strokeStyle='rgba(60,46,60,.22)';x.lineWidth=3;for(let i=0;i<14;i++){x.beginPath();let px=rnd()*w,py=rnd()*h;x.moveTo(px,py);for(let k=0;k<5;k++){px+=(rnd()-.5)*90;py+=(rnd()-.5)*90;x.lineTo(px,py)}x.stroke()}seed=s0},rep)}
function rubbleT(c1,rep){return tex(512,512,(x,w,h)=>{x.fillStyle='#8a7a6a';x.fillRect(0,0,w,h);for(let r=0;r<12;r++)for(let i=-1;i<9;i++){const sw=52+rnd()*22,sh=34+rnd()*10,cx=i*64+(r%2)*32+(rnd()-.5)*10,cy=r*43+20;x.fillStyle=`hsl(${28+rnd()*14},${18+rnd()*16}%,${58+rnd()*16}%)`;x.beginPath();x.ellipse(cx,cy,sw/2,sh/2,(rnd()-.5)*.3,0,7);x.fill();x.strokeStyle='rgba(40,34,60,.4)';x.lineWidth=3;x.stroke();x.fillStyle='rgba(255,250,230,.25)';x.beginPath();x.ellipse(cx-6,cy-6,sw/3,sh/5,0,0,7);x.fill()}},rep)}
function roofT(rep){return tex(256,256,(x,w,h)=>{x.fillStyle='#b8583a';x.fillRect(0,0,w,h);for(let r=0;r<8;r++){for(let i=0;i<9;i++){const cx=i*32+(r%2)*16,cy=r*32+16;const g=x.createLinearGradient(cx-14,0,cx+14,0);g.addColorStop(0,'#8e3e2a');g.addColorStop(.5,`hsl(${12+rnd()*10},${50+rnd()*15}%,${50+rnd()*10}%)`);g.addColorStop(1,'#7a3424');x.fillStyle=g;x.fillRect(cx-14,cy-16,28,32)}x.fillStyle='rgba(40,20,30,.45)';x.fillRect(0,r*32+28,w,4)}},rep)}
function grassT(c1,c2,rep,fl){return tex(512,512,(x,w,h)=>{x.fillStyle=c1;x.fillRect(0,0,w,h);for(let i=0;i<1600;i++){x.fillStyle=rnd()<.5?c2:'rgba(255,255,220,.18)';x.globalAlpha=.25+rnd()*.35;x.fillRect(rnd()*w,rnd()*h,2+rnd()*5,4+rnd()*9)}x.globalAlpha=1;if(fl)for(let i=0;i<70;i++){x.fillStyle=['#ffe25a','#ffffff','#d88ae0','#ff8a6a'][i%4];x.beginPath();x.arc(rnd()*w,rnd()*h,3+rnd()*2,0,7);x.fill()}},rep)}
function dirtT(rep){return tex(512,512,(x,w,h)=>{x.fillStyle='#c8a77a';x.fillRect(0,0,w,h);for(let i=0;i<900;i++){x.fillStyle=`hsla(${25+rnd()*15},${20+rnd()*20}%,${45+rnd()*35}%,.5)`;x.beginPath();x.ellipse(rnd()*w,rnd()*h,2+rnd()*6,2+rnd()*4,rnd()*3,0,7);x.fill()}x.fillStyle='rgba(120,90,70,.25)';x.fillRect(0,150,w,22);x.fillRect(0,340,w,22)},rep)}
function paveT(rep){return tex(512,512,(x,w,h)=>{x.fillStyle='#8a7c70';x.fillRect(0,0,w,h);for(let r=0;r<8;r++)for(let i=-1;i<9;i++){const cx=i*64+(r%2)*32,cy=r*64+32;x.fillStyle=`hsl(${30+rnd()*12},${12+rnd()*10}%,${62+rnd()*14}%)`;x.fillRect(cx-29,cy-29,58,58);x.strokeStyle='rgba(40,34,60,.3)';x.lineWidth=3;x.strokeRect(cx-29,cy-29,58,58)}},rep)}
function facadeT(base,shut,k,night){return tex(512,768,(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);
for(let i=0;i<300;i++){x.fillStyle=`rgba(${rnd()<.5?255:110},${rnd()<.5?240:90},${rnd()<.5?210:80},.07)`;x.fillRect(rnd()*w,rnd()*h,6+rnd()*26,4+rnd()*10)}
// abgeplatzter Putz mit Bruchstein darunter
for(let i=0;i<3;i++){const cx=60+rnd()*390,cy=100+rnd()*560;x.fillStyle='rgba(150,120,95,.55)';x.beginPath();x.ellipse(cx,cy,40+rnd()*40,26+rnd()*20,0,0,7);x.fill();for(let j=0;j<6;j++){x.strokeStyle='rgba(60,46,60,.4)';x.lineWidth=2;x.beginPath();x.ellipse(cx+(rnd()-.5)*60,cy+(rnd()-.5)*30,10,7,0,0,7);x.stroke()}}
const win=(a,b,ww,hh)=>{x.fillStyle=night?'#2a2848':'#3a4a6a';x.fillRect(a,b,ww,hh);x.fillStyle='rgba(255,255,255,.15)';x.fillRect(a+6,b+6,ww*.4,hh-12);x.strokeStyle=INK;x.lineWidth=7;x.strokeRect(a,b,ww,hh);x.beginPath();x.moveTo(a+ww/2,b);x.lineTo(a+ww/2,b+hh);x.stroke();
[[a-ww*.52,1],[a+ww+2,-1]].forEach(([sx])=>{x.fillStyle=shut;x.fillRect(sx,b-4,ww*.5,hh+8);x.strokeStyle=INK;x.lineWidth=6;x.strokeRect(sx,b-4,ww*.5,hh+8);x.strokeStyle='rgba(27,31,59,.35)';x.lineWidth=3;for(let y=b+10;y<b+hh;y+=14){x.beginPath();x.moveTo(sx+4,y);x.lineTo(sx+ww*.5-4,y);x.stroke()}});x.fillStyle='#e8dcc4';x.fillRect(a-8,b+hh,ww+16,10)};
win(300,110,90,150);win(110,110,90,150);win(300,420,90,150);if(k%2)win(110,420,90,150);
if(k%2===0){x.fillStyle=['#5a3a2a','#2f5a7a','#4a6a3a'][k%3];x.fillRect(100,520,120,248);x.strokeStyle=INK;x.lineWidth=8;x.strokeRect(100,520,120,248);x.fillStyle='#e8dcc4';x.fillRect(88,506,144,16)}
// Génoise unter dem Dach
x.fillStyle='#d8c4a4';x.fillRect(0,0,w,34);x.strokeStyle='rgba(60,46,60,.4)';x.lineWidth=3;for(let i=0;i<w;i+=24){x.beginPath();x.arc(i+12,34,10,0,Math.PI);x.stroke()}
x.strokeStyle=INK;x.lineWidth=10;x.strokeRect(0,0,w,h)})}
function cloudT(){return tex(256,128,(x)=>{for(let i=0;i<16;i++){const cx=40+rnd()*176,cy=50+rnd()*30,r=22+rnd()*26,g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,'rgba(255,255,255,.85)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,256,128)}})}
// ---------- Bau aller Orte ----------
function build(){
olM=new THREE.MeshBasicMaterial({color:INKH,side:THREE.BackSide});
hemi=new THREE.HemisphereLight(0xffffff,0x5a4a7a,.8);S.add(hemi);
sun=new THREE.DirectionalLight(0xffffff,1);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);Object.assign(sun.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:140});sun.shadow.bias=-.0006;S.add(sun,sun.target);
pls=[0,1].map(()=>{const p=new THREE.PointLight(0xffffff,0,10,1.6);S.add(p);return p});
skyM=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{top:{value:new THREE.Color()},bot:{value:new THREE.Color()}},vertexShader:'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 top,bot;varying float h;void main(){gl_FragColor=vec4(mix(bot,top,smoothstep(-.05,.5,h)),1.);gl_FragColor=linearToOutputTexel(gl_FragColor);}'});
skyD=new THREE.Mesh(new THREE.SphereGeometry(300,24,16),skyM);skyD.renderOrder=-2;S.add(skyD);
cm=new THREE.SpriteMaterial({map:cloudT(),fog:false,depthWrite:false,transparent:true,opacity:.8});
clouds=[...Array(8)].map((_,i)=>{const c=new THREE.Sprite(cm);c.scale.set(80,40,1);c.userData.x=i*40-160;c.userData.y=30+rnd()*50;c.renderOrder=-1;S.add(c);return c});
sunSp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex(256,256,(x)=>{const g=x.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,230,170,.7)');g.addColorStop(1,'rgba(255,200,120,0)');x.fillStyle=g;x.fillRect(0,0,256,256)}),blending:THREE.AdditiveBlending,depthWrite:false,fog:false,transparent:true}));sunSp.scale.set(50,50,1);S.add(sunSp);
moonSp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex(256,256,(x)=>{const g=x.createRadialGradient(128,128,20,128,128,128);g.addColorStop(0,'rgba(235,240,255,1)');g.addColorStop(.18,'rgba(220,228,255,.95)');g.addColorStop(.22,'rgba(160,170,255,.35)');g.addColorStop(1,'rgba(120,130,255,0)');x.fillStyle=g;x.fillRect(0,0,256,256);x.fillStyle='rgba(150,160,210,.5)';[[112,118,7],[140,132,5],[124,146,4]].forEach(([a,b,r])=>{x.beginPath();x.arc(a,b,r,0,7);x.fill()})}),depthWrite:false,fog:false,transparent:true}));moonSp.scale.set(40,40,1);moonSp.visible=false;S.add(moonSp);
const mkLoc=k=>{const g=new THREE.Group();g.position.x=OX[k];g.visible=false;S.add(g);G[k]=g;return g};
const ground=(g,w,d,t,y)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),M(0xffffff,{map:t}));m.rotation.x=-Math.PI/2;m.position.y=y||0;m.receiveShadow=true;g.add(m);return m};
// Hügel der Drôme: weiche Kuppen in Schichten, je weiter desto blauer (Dunst)
const hills=(g,z0,cx)=>{const cols=[[0x8aa860,0x9ab070,0xb0a868],[0x6a8aa0,0x7a96a8,0x8aa0b0],[0x8a9ac8,0x9aa6d0,0xa8b0d8]];
cols.forEach((cc,L)=>{for(let i=0;i<7;i++){const r=26+rnd()*30+L*12,hm=new THREE.Mesh(new THREE.SphereGeometry(1,24,12,0,Math.PI*2,0,Math.PI/2),M(cc[i%3]));hm.scale.set(r*(1.4+rnd()),r*(.22+rnd()*.16),r);hm.position.set((cx||0)-150+i*52+rnd()*20,-.5,z0-L*60-rnd()*20);hm.receiveShadow=true;g.add(hm)}})};
const poplar=(g,x,z,h)=>{const p=new THREE.Group();const tr=new THREE.Mesh(new THREE.CylinderGeometry(.09,.14,1.6,6),M(0x6a5040));tr.position.y=.8;p.add(tr);const cr=new THREE.Mesh(new THREE.SphereGeometry(1,10,10),M([0x3f6a3a,0x4a7a40,0x557f46][(Math.abs(x*7+z*3)|0)%3]));cr.scale.set(.85,(h||7)/2,.85);cr.position.y=1.2+(h||7)/2;p.add(cr);add(g,p,x,0,z,1.06);return p};
const walnut=(g,x,z,s)=>{const p=new THREE.Group();const tr=new THREE.Mesh(new THREE.CylinderGeometry(.18,.28,2.4,7),M(0x6a5444));tr.position.y=1.2;p.add(tr);[[0,3.4,0,2.0],[1.2,3.0,.4,1.4],[-1.1,3.1,-.2,1.5],[.2,4.2,-.3,1.3]].forEach(q=>{const c=new THREE.Mesh(new THREE.SphereGeometry(q[3],10,8),M(0x5a8a48));c.position.set(q[0],q[1],q[2]);p.add(c)});p.scale.setScalar(s||1);add(g,p,x,0,z,1.05);return p};
const cypress=(g,x,z,h)=>{const p=new THREE.Group();const cr=new THREE.Mesh(new THREE.ConeGeometry(.75,h||6,9),M(0x2f5034));cr.position.y=(h||6)/2+.3;p.add(cr);const b=new THREE.Mesh(new THREE.SphereGeometry(.75,9,6),M(0x2f5034));b.position.y=.9;p.add(b);add(g,p,x,0,z,1.06);return p};
const dryWall=(g,x0,x1,z,hh,alongZ)=>{const L=Math.abs(x1-x0);const m=new THREE.Mesh(new THREE.BoxGeometry(alongZ?.6:L,hh,alongZ?L:.6),M(0xffffff,{map:rubbleT('#b8a080',[L/2,hh/1.2])}));add(g,m,alongZ?x0:(x0+x1)/2,hh/2,alongZ?z+L/2*Math.sign(x1-x0):z,1.03);const cap=new THREE.Mesh(new THREE.BoxGeometry(alongZ?.7:L,.12,alongZ?L:.7),M(0xb8a890));add(g,cap,m.position.x,hh+.06,m.position.z,1.03);return m};
const pebbles=(g,n,x0,x1,z0,z1)=>{for(let i=0;i<n;i++){const p=new THREE.Mesh(new THREE.DodecahedronGeometry(.07+rnd()*.08,0),M([0xc8b8a0,0xa89880,0xd8c8b0][i%3]));p.scale.y=.6;add(g,p,x0+rnd()*(x1-x0),.03,z0+rnd()*(z1-z0),1.12)}};
// ===== A: Landstraßen in den Hügeln =====
{const g=mkLoc('A');ground(g,500,500,grassT('#9aaa5a','#7a8a40',[60,60],1));
const rd=new THREE.Mesh(new THREE.PlaneGeometry(90,2.4),M(0xffffff,{map:dirtT([18,.6])}));rd.rotation.x=-Math.PI/2;rd.position.set(0,.01,0);rd.receiveShadow=true;g.add(rd);
const rd2=new THREE.Mesh(new THREE.PlaneGeometry(2.6,120),M(0xffffff,{map:dirtT([.6,24])}));rd2.rotation.x=-Math.PI/2;rd2.position.set(60,.01,-40);rd2.receiveShadow=true;g.add(rd2);
dryWall(g,-30,-6,-1.9,.75);dryWall(g,-4,24,-1.9,.75);dryWall(g,58.1,58.1,-70,.7,1);dryWall(g,61.9,61.9,-70,.7,1);
for(let x=-30;x<=30;x+=6.5)poplar(g,x+1.5,-3.6,7+((x*13)%3));for(let z=-70;z<=8;z+=6)[56.6,63.4].forEach(x=>poplar(g,x,z,7.5));
walnut(g,-9,-8,1.2);walnut(g,14,-12,1.4);walnut(g,52,-6,1.1);walnut(g,70,-20,1.3);
// Lavendelfelder hinter der Mauer
const lav=tex(256,256,(x,w,h)=>{x.fillStyle='#8a9a5a';x.fillRect(0,0,w,h);for(let i=0;i<8;i++){x.fillStyle='#8a6ac8';x.fillRect(0,i*32+4,w,20);x.fillStyle='rgba(200,170,255,.45)';for(let j=0;j<30;j++)x.fillRect(rnd()*w,i*32+4+rnd()*16,4,4)}},[6,10]);
[[-14,-16,26,16],[18,-20,22,18],[44,-30,18,30]].forEach(q=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(q[2],q[3]),M(0xffffff,{map:lav}));m.rotation.x=-Math.PI/2;m.position.set(q[0],.02,q[1]);m.receiveShadow=true;g.add(m)});
hills(g,-60,0);hills(g,-60,160);
const ms=new THREE.Mesh(new THREE.CylinderGeometry(.22,.26,.7,10,1,false,0,Math.PI),M(0xe8dcc8));ms.rotation.y=Math.PI/2;add(g,ms,6,.35,-1.4,1.05);
const msTop=new THREE.Mesh(new THREE.SphereGeometry(.22,10,6,0,Math.PI,0,Math.PI/2),M(0xc83a2a));msTop.rotation.y=Math.PI/2;add(g,msTop,6,.7,-1.4,1.05);
pebbles(g,60,-12,12,-1,1);pebbles(g,50,58.8,61.2,-30,8);
// der seltsame Stein (Stolperstein)
props.trip=new THREE.Mesh(new THREE.DodecahedronGeometry(.16,1),M(0xb8a088));props.trip.scale.set(1.3,.7,1);add(g,props.trip,-2.15,.08,.05,1.1);
props.letters=[...Array(7)].map((_,i)=>{const l=new THREE.Mesh(new THREE.PlaneGeometry(.32,.22),new THREE.MeshLambertMaterial({map:tex(128,90,(x,w,h)=>{x.fillStyle='#f6f0e0';x.fillRect(0,0,w,h);x.strokeStyle=INK;x.lineWidth=8;x.strokeRect(4,4,w-8,h-8);x.beginPath();x.moveTo(4,4);x.lineTo(w/2,h/2);x.lineTo(w-4,4);x.lineWidth=5;x.stroke();x.fillStyle='#c83a2a';x.fillRect(w-30,10,18,18)}),side:THREE.DoubleSide}));l.visible=false;g.add(l);return l});
props.leafA=[];for(let i=0;i<5;i++){const l=new THREE.Mesh(new THREE.PlaneGeometry(1.4,.6),new THREE.MeshBasicMaterial({map:tex(256,110,(x,w,h)=>{x.fillStyle='#3a5a30';x.beginPath();x.ellipse(w/2,h/2,w/2-6,h/2-8,0,0,7);x.fill();x.strokeStyle=INK;x.lineWidth=6;x.stroke();x.beginPath();x.moveTo(10,h/2);x.lineTo(w-10,h/2);x.stroke()}),transparent:true,alphaTest:.1,side:THREE.DoubleSide,fog:false}));l.visible=false;props.leafA.push(l);g.add(l)}
// Kiepe und Schubkarre
props.barrow=new THREE.Group();{const tray=new THREE.Mesh(new THREE.BoxGeometry(1.3,.42,.8),M(0x8a6a44));tray.position.set(.1,.62,0);props.barrow.add(tray);const wh=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,.12,14),M(0x5a4030));wh.rotation.x=Math.PI/2;wh.position.set(.85,.3,0);props.barrow.add(wh);props.barrowWheel=wh;
[-.28,.28].forEach(z=>{const hd=new THREE.Mesh(new THREE.BoxGeometry(1.1,.07,.07),M(0x6a5038));hd.position.set(-.85,.78,z);hd.rotation.z=-.18;props.barrow.add(hd);const lg=new THREE.Mesh(new THREE.BoxGeometry(.07,.45,.07),M(0x6a5038));lg.position.set(-.4,.25,z);props.barrow.add(lg)});
for(let i=0;i<9;i++){const st=new THREE.Mesh(new THREE.DodecahedronGeometry(.17+rnd()*.07,0),M([0xc8b498,0xa8987e,0xd8c8a8][i%3]));st.position.set(-.35+(i%3)*.32,.9+Math.floor(i/3)*.17,-.2+((i*7)%3)*.2);props.barrow.add(st)}}
add(g,props.barrow,0,0,0,1.04);props.barrow.visible=false}
// ===== B: Dorf (Hauterives), kleiner Platz mit Brunnen =====
{const g=mkLoc('B');ground(g,200,200,paveT([40,40]));
const FAC=[['#e8d2a8','#4a7a5a'],['#dcb890','#4a6a9a'],['#e8c8a0','#7a4a3a'],['#d8c0a0','#5a8aa0'],['#ecd8b8','#6a7a4a'],['#d4ae84','#3a5a7a']];
props.facD=FAC.map((f,k)=>facadeT(f[0],f[1],k,0));
const roofM=M(0xffffff,{map:roofT([3,2])}),sideM=M(0xd8c0a0,{map:rubbleT('#c8b090',[2,3])});
const house=(x,z,w,h,d,k,ry)=>{const hg=new THREE.Group();const fm=M(0xffffff,{map:props.facD[k%6]});const box=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),[sideM,sideM,roofM,roofM,fm,sideM]);box.position.y=h/2;hg.add(box);
const rf=new THREE.Mesh(new THREE.CylinderGeometry(.01,1,1,4,1),roofM);rf.rotation.y=Math.PI/4;rf.scale.set(w*.78,1.3,d*.78);rf.position.y=h+.65;hg.add(rf);
const ch=new THREE.Mesh(new THREE.BoxGeometry(.5,1.1,.5),M(0xc8a888));ch.position.set(w*.25,h+1.1,-d*.2);hg.add(ch);hg.rotation.y=ry||0;add(g,hg,x,0,z,1.02);return hg};
let k=0;for(let x=-15;x<16;x+=5.4)house(x,-4.8,5.2,6.4+((k*5)%3)*.9,5,k++);
for(let z=-1;z<14;z+=5.4){house(-10.2,z,5.2,6.6+((k*3)%3)*.8,5,k++,Math.PI/2);house(10.2,z,5.2,6.2+((k*7)%3)*.9,5,k++,-Math.PI/2)}
for(let r=0;r<3;r++)for(let x=-24;x<26;x+=6.2)house(x+(r%2)*3,-14-r*8,5.6,6+((k*5)%4)*.8,5.2,k++);
// Eckhaus links vorn: hinter dieser Ecke späht Madame Rousset hervor
props.corner=house(-3.25,1.0,5.2,6.6,4.4,3);
// Kirchturm mit schmiedeeisernem Glockenstuhl
{const ct=new THREE.Group();const tw=new THREE.Mesh(new THREE.BoxGeometry(3.4,13,3.4),M(0xffffff,{map:rubbleT('#d0b890',[2,6])}));tw.position.y=6.5;ct.add(tw);const rf=new THREE.Mesh(new THREE.ConeGeometry(2.6,2.2,4),roofM);rf.rotation.y=Math.PI/4;rf.position.y=14.1;ct.add(rf);
for(let i=0;i<4;i++){const b=new THREE.Mesh(new THREE.TorusGeometry(.9,.06,6,16,Math.PI),M(0x2a2e4a));b.position.y=15.3;b.rotation.y=i*Math.PI/4;ct.add(b)}const bl=new THREE.Mesh(new THREE.SphereGeometry(.45,10,8,0,Math.PI*2,0,Math.PI*.6),M(0x8a7a4a));bl.position.y=15.2;ct.add(bl);
const ck=new THREE.Mesh(new THREE.CircleGeometry(.8,20),M(0xf4ecd8));ck.position.set(0,10.5,1.71);ct.add(ck);add(g,ct,5,0,-30,1.02)}
// Brunnen mit Becken
{const f=new THREE.Group();const bs=new THREE.Mesh(new THREE.CylinderGeometry(1.25,1.35,.7,20,1,true),M(0xd8c8a8,{side:THREE.DoubleSide}));bs.position.y=.35;f.add(bs);const rim=new THREE.Mesh(new THREE.TorusGeometry(1.3,.12,6,24),M(0xe0d4b8));rim.rotation.x=Math.PI/2;rim.position.y=.7;f.add(rim);
const wt=new THREE.Mesh(new THREE.CircleGeometry(1.22,24),M(0x6aaad8));wt.rotation.x=-Math.PI/2;wt.position.y=.55;wt.userData.noOl=1;f.add(wt);const pl=new THREE.Mesh(new THREE.CylinderGeometry(.22,.3,1.8,10),M(0xd8c8a8));pl.position.y=.9;f.add(pl);const tp=new THREE.Mesh(new THREE.SphereGeometry(.32,10,8),M(0xd8c8a8));tp.position.y=1.9;f.add(tp);
props.spout=new THREE.Mesh(new THREE.CylinderGeometry(.035,.05,.7,6),new THREE.MeshBasicMaterial({color:0xbfe6ff,transparent:true,opacity:.8}));props.spout.position.set(.3,1.2,0);props.spout.rotation.z=.9;f.add(props.spout);add(g,f,2.8,0,.9,1.04)}
// Platane
{const p=new THREE.Group();const tr=new THREE.Mesh(new THREE.CylinderGeometry(.35,.5,5,9),M(0xb8b090,{map:tex(128,128,(x,w,h)=>{x.fillStyle='#c8c0a0';x.fillRect(0,0,w,h);for(let i=0;i<40;i++){x.fillStyle=['#8a8a6a','#e8e0c8','#a8a088'][i%3];x.beginPath();x.ellipse(rnd()*w,rnd()*h,8+rnd()*14,6+rnd()*10,rnd()*3,0,7);x.fill()}})}));tr.position.y=2.5;p.add(tr);
[[0,6,0,2.8],[1.8,5.4,.6,2.0],[-1.9,5.6,-.3,2.1],[.4,7.2,-.4,2.0]].forEach(q=>{const c=new THREE.Mesh(new THREE.SphereGeometry(q[3],12,9),M(0x5a8a44));c.position.set(q[0],q[1],q[2]);p.add(c)});add(g,p,6.4,0,-1.6,1.04)}
// Gartenmäuerchen, an dem Cheval Steine sammelt, Briefkasten, Bank
dryWall(g,-.4,3.4,-1.7,.8);pebbles(g,40,-1,4,-1.2,.6);
props.mailbox=new THREE.Group();{const mb=new THREE.Mesh(new THREE.BoxGeometry(.55,.7,.3),M(0x2f5aa0));props.mailbox.add(mb);const sl=new THREE.Mesh(new THREE.BoxGeometry(.36,.05,.02),M(0x1b1f3b));sl.position.set(0,.18,.16);props.mailbox.add(sl);const tp=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,.56,10,1,false,0,Math.PI),M(0x2f5aa0));tp.rotation.z=Math.PI/2;tp.position.y=.35;props.mailbox.add(tp)}
add(g,props.mailbox,4.45,1.55,-2.15,1.05);
const bench=new THREE.Mesh(new THREE.BoxGeometry(2,.12,.5),M(0x7a5a3a));add(g,bench,-6.5,.5,-1.6,1.05);
// Nacht: das einzige Licht – Chevals Öllampe in der Ferne
props.farLamp=glowS(0xffb860,5,.95);props.farLamp.position.set(-3,1.6,-44);g.add(props.farLamp);props.farLamp2=glowS(0xffd080,1.5,1);props.farLamp2.position.copy(props.farLamp.position);g.add(props.farLamp2);
hills(g,-80,0);
props.dropStone=new THREE.Mesh(new THREE.DodecahedronGeometry(.13,0),M(0xc0ac90));add(g,props.dropStone,0,-5,0,1.1)}
// ===== D/F: Garten und Palais Idéal (eine Bühne, zwei Epochen) =====
{const g=mkLoc('D');G.F=g;ground(g,400,400,grassT('#9aae60','#7a8a44',[50,50],1));
const grav=new THREE.Mesh(new THREE.PlaneGeometry(46,12),M(0xffffff,{map:dirtT([8,2])}));grav.rotation.x=-Math.PI/2;grav.position.set(0,.012,3.5);grav.receiveShadow=true;g.add(grav);
hills(g,-90,0);for(let x=-40;x<=40;x+=9)poplar(g,x,-34,8);walnut(g,22,-10,1.3);walnut(g,-26,4,1.2);
// Chevals Haus
{const hs=new THREE.Group();const bx=new THREE.Mesh(new THREE.BoxGeometry(8,6,6),[M(0xd8c0a0,{map:rubbleT('#c8b090',[3,3])}),M(0xd8c0a0,{map:rubbleT('#c8b090',[3,3])}),M(0xffffff,{map:roofT([3,2])}),M(0xffffff,{map:roofT([3,2])}),M(0xffffff,{map:facadeT('#e4cca4','#4a7a5a',2,0)}),M(0xd8c0a0)]);bx.position.y=3;hs.add(bx);const rf=new THREE.Mesh(new THREE.CylinderGeometry(.01,1,1,4,1),M(0xffffff,{map:roofT([3,2])}));rf.rotation.y=Math.PI/4;rf.scale.set(6.4,1.4,4.8);rf.position.y=6.7;hs.add(rf);add(g,hs,27,0,-4,1.02)}
// Gartentor (zwei Pfeiler, Gitter)
props.gate=new THREE.Group();[-1.6,1.6].forEach(x=>{const p=new THREE.Mesh(new THREE.BoxGeometry(.6,2.4,.6),M(0xffffff,{map:concT('#cdb48e',[1,2],5)}));p.position.set(x,1.2,0);props.gate.add(p);const b=new THREE.Mesh(new THREE.SphereGeometry(.38,10,8),M(0xcdb48e));b.position.set(x,2.6,0);props.gate.add(b)});
for(let i=0;i<9;i++){const r=new THREE.Mesh(new THREE.BoxGeometry(.05,1.8,.05),M(0x2a2e4a));r.position.set(-1.15+i*.29,.95,0);props.gate.add(r)}const rb=new THREE.Mesh(new THREE.BoxGeometry(2.6,.06,.06),M(0x2a2e4a));rb.position.y=1.7;props.gate.add(rb);
add(g,props.gate,10.7,0,8.4,1.04);dryWall(g,-24,8.8,8.4,1.0);dryWall(g,12.6,26,8.4,1.0);
buildPalace(g);
// Baustelle (nur Epoche D): Kalkkübel, Steinhaufen, Öllampe, Schubkarre
props.siteD=new THREE.Group();g.add(props.siteD);
{const bk=new THREE.Mesh(new THREE.CylinderGeometry(.3,.25,.5,12),M(0x8a8a9a));add(props.siteD,bk,-10.1,.25,1.3,1.05);const lm=new THREE.Mesh(new THREE.CircleGeometry(.27,12),M(0xf4f0e8));lm.rotation.x=-Math.PI/2;lm.position.set(-10.1,.49,1.3);props.siteD.add(lm);
for(let p=0;p<3;p++)for(let i=0;i<14;i++){const st=new THREE.Mesh(new THREE.DodecahedronGeometry(.16+rnd()*.1,0),M([0xc8b498,0xa8987e,0xd8c8a8][i%3]));add(props.siteD,st,[-14.5,-7.6,4][p]+(rnd()-.5)*1.4,.12+(i%4)*.12,1.8+(rnd()-.5)*1.0,1.1)}
const bw=props.barrow.clone(true);bw.visible=true;bw.rotation.y=.5;add(props.siteD,bw,-6.8,0,2.4,false);
props.lamp=new THREE.Group();const lb=new THREE.Mesh(new THREE.CylinderGeometry(.12,.15,.08,10),M(0x8a6a3a));props.lamp.add(lb);const gl=new THREE.Mesh(new THREE.SphereGeometry(.13,10,8),new THREE.MeshBasicMaterial({color:0xffe0a0,transparent:true,opacity:.85}));gl.position.y=.16;props.lamp.add(gl);const ch2=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.14,6),M(0x2a2e4a));ch2.position.y=.32;props.lamp.add(ch2);
props.lampGlow=glowS(0xffb860,3.2,.85);props.lampGlow.position.y=.17;props.lamp.add(props.lampGlow);add(props.siteD,props.lamp,-10.6,.62,.9,1.08);
const lst=new THREE.Mesh(new THREE.BoxGeometry(.6,.6,.6),M(0xb8a890));add(props.siteD,lst,-10.6,.3,.9,1.05)}
// Heute (Epoche F): Absperrseile, Infotafel, Palmen im Kübel
props.siteF=new THREE.Group();g.add(props.siteF);
{for(let i=0;i<8;i++){const p=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.9,8),M(0x8a7a5a));add(props.siteF,p,-14+i*4,.45,1.2,1.08);if(i<7){const rp=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,4,4),M(0xb83a3a));rp.rotation.z=Math.PI/2;rp.position.set(-12+i*4,.82,1.2);props.siteF.add(rp)}}
const sg=plane(props.siteF,1.6,1.0,tex(320,200,(x,w,h)=>{x.fillStyle='#2a4a6a';x.fillRect(0,0,w,h);x.strokeStyle='#f4ecd8';x.lineWidth=10;x.strokeRect(8,8,w-16,h-16);x.fillStyle='#f4ecd8';x.fillRect(30,40,w-60,14);for(let i=0;i<5;i++)x.fillRect(30,80+i*20,w-60-(i*23)%60,8)}),7,1.4,6,-.3);
const sp=new THREE.Mesh(new THREE.BoxGeometry(.1,1.0,.1),M(0x5a4a3a));add(props.siteF,sp,7,.5,5.98,1.05);
[[-18.5,3],[18.5,3]].forEach(([x,z])=>{const pm=new THREE.Group();const tr=new THREE.Mesh(new THREE.CylinderGeometry(.18,.28,5,8),M(0x8a6a4a));tr.position.y=2.5;pm.add(tr);for(let i=0;i<7;i++){const lf=new THREE.Mesh(new THREE.ConeGeometry(.35,3,4),M(0x4a8a44));lf.position.y=5;lf.rotation.z=1.2;lf.rotation.y=i*.9;lf.position.x=Math.cos(i*.9)*.8;lf.position.z=-Math.sin(i*.9)*.8;pm.add(lf)}add(props.siteF,pm,x,0,z,1.05)})}
// Traumpalast-Kopie: goldene Silhouette (für den leeren Garten und die Traumwolke)
props.ghost=mkGhost(.55);props.ghost.scale.setScalar(.9);props.ghost.position.set(0,7,-12);g.add(props.ghost)}
// ===== E: Traum =====
{const g=mkLoc('E');props.dreamClouds=[];const ct=cloudT();for(let i=0;i<26;i++){const c=new THREE.Sprite(new THREE.SpriteMaterial({map:ct,color:[0xffe8f4,0xffd8c0,0xfff4e0][i%3],transparent:true,opacity:.9,depthWrite:false,fog:false}));const z=-4-rnd()*60;c.scale.set(14+rnd()*16,7+rnd()*7,1);c.position.set((rnd()-.5)*(30+(-z)),-2+rnd()*14,z);c.userData.p=c.position.clone();g.add(c);props.dreamClouds.push(c)}
props.dreamPal=mkGhost(1);props.dreamPal.scale.setScalar(.7);props.dreamPal.position.set(2,2.5,-55);g.add(props.dreamPal);
props.dreamRays=[];for(let i=0;i<6;i++){const r=new THREE.Mesh(new THREE.PlaneGeometry(3,70),new THREE.MeshBasicMaterial({map:glowT,color:0xffe0a0,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));r.position.set(2+(i-2.5)*4,10,-50);r.rotation.z=(i-2.5)*.18;g.add(r);props.dreamRays.push(r)}}
// ===== G: Rathaus, Amtsstube =====
{const g=mkLoc('G');const wallM=M(0xffffff,{map:tex(256,256,(x,w,h)=>{x.fillStyle='#d8c8a0';x.fillRect(0,0,w,h);x.fillStyle='#c8b890';for(let i=0;i<w;i+=32)x.fillRect(i,0,14,h);x.fillStyle='#8a6a4a';x.fillRect(0,h-40,w,40)},[6,2])});
const back=new THREE.Mesh(new THREE.PlaneGeometry(14,6),wallM);back.position.set(0,3,-3.2);g.add(back);[-1,1].forEach(sd=>{const w=new THREE.Mesh(new THREE.PlaneGeometry(10,6),wallM);w.position.set(sd*6,3,1.5);w.rotation.y=-sd*Math.PI/2;g.add(w)});
const fl=new THREE.Mesh(new THREE.PlaneGeometry(14,10),M(0xffffff,{map:tex(256,256,(x,w,h)=>{x.fillStyle='#8a5a3a';x.fillRect(0,0,w,h);for(let i=0;i<8;i++){x.fillStyle=i%2?'#7a4a30':'#9a6a44';x.fillRect(0,i*32,w,30)}},[4,4])}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;g.add(fl);
// Fenster mit Tageslicht, Trikolore, Porträt, Schrank
plane(g,1.6,2.2,tex(160,220,(x,w,h)=>{x.fillStyle='#bfe0ff';x.fillRect(0,0,w,h);x.fillStyle='#e8f4ff';x.fillRect(10,10,60,90);x.strokeStyle=INK;x.lineWidth=10;x.strokeRect(5,5,w-10,h-10);x.beginPath();x.moveTo(w/2,0);x.lineTo(w/2,h);x.moveTo(0,h/2);x.lineTo(w,h/2);x.stroke()}),-3.4,2.6,-3.15,0,{alphaTest:0});
const pole=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,3.2,8),M(0x8a6a3a));pole.rotation.z=-.35;add(g,pole,2.9,2.4,-2.9,1.06);
props.flag=plane(g,1.3,.9,tex(240,160,(x,w,h)=>{['#2a4a9a','#f4f0e8','#c8342a'].forEach((c,i)=>{x.fillStyle=c;x.fillRect(i*w/3,0,w/3,h)});x.strokeStyle=INK;x.lineWidth=8;x.strokeRect(4,4,w-8,h-8)}),3.65,3.55,-2.85,0);
plane(g,1.1,1.4,tex(160,200,(x,w,h)=>{x.fillStyle='#c8a050';x.fillRect(0,0,w,h);x.fillStyle='#4a5a7a';x.fillRect(16,16,w-32,h-32);x.fillStyle='#f4e8d0';x.beginPath();x.arc(w/2,80,32,0,7);x.fill();x.fillStyle='#2a2e4a';x.fillRect(w/2-40,120,80,64);x.strokeStyle=INK;x.lineWidth=8;x.strokeRect(4,4,w-8,h-8)}),0,3.9,-3.15,0,{alphaTest:0});
const cab=new THREE.Mesh(new THREE.BoxGeometry(1.6,2.6,.6),M(0x7a5030));add(g,cab,-5.2,1.3,-2.8,1.03);
const desk=new THREE.Group();const top=new THREE.Mesh(new THREE.BoxGeometry(3.4,.14,1.3),M(0x6a4028));top.position.y=1.0;desk.add(top);const fr=new THREE.Mesh(new THREE.BoxGeometry(3.3,.9,.1),M(0x7a4a30));fr.position.set(0,.5,.6);desk.add(fr);add(g,desk,0,0,-.8,1.03);
props.paper=new THREE.Mesh(new THREE.PlaneGeometry(.7,.5),M(0xffffff,{map:tex(280,200,(x,w,h)=>{x.fillStyle='#f6f0e0';x.fillRect(0,0,w,h);x.fillStyle='#8a8aa0';for(let i=0;i<7;i++)x.fillRect(20,24+i*20,w-40-(i*37)%80,6)})}));props.paper.rotation.x=-Math.PI/2;props.paper.position.set(.35,1.08,-.55);g.add(props.paper);
props.xMark=new THREE.Mesh(new THREE.PlaneGeometry(.5,.4),new THREE.MeshBasicMaterial({map:tex(200,160,(x,w,h)=>{x.strokeStyle='#d0242a';x.lineWidth=26;x.lineCap='round';x.beginPath();x.moveTo(30,24);x.lineTo(w-30,h-24);x.moveTo(w-30,24);x.lineTo(30,h-24);x.stroke()}),transparent:true,depthWrite:false}));props.xMark.rotation.x=-Math.PI/2;props.xMark.position.set(.35,1.085,-.55);g.add(props.xMark);
const ink=new THREE.Mesh(new THREE.CylinderGeometry(.1,.12,.12,10),M(0x2a2e4a));add(g,ink,-.9,1.13,-.6,1.06);
props.dust=[];for(let i=0;i<10;i++){const d=glowS(0xffe8c0,.25,.6);g.add(d);props.dust.push(d)}}
// ===== H: Friedhof von Hauterives =====
{const g=mkLoc('H');ground(g,300,300,grassT('#8a9a6a','#6a7a50',[40,40]));const gv=new THREE.Mesh(new THREE.PlaneGeometry(3,30),M(0xffffff,{map:dirtT([.6,8])}));gv.rotation.x=-Math.PI/2;gv.position.set(0,.012,-4);gv.receiveShadow=true;g.add(gv);
dryWall(g,-16,-1.6,-4.6,1.6);dryWall(g,1.6,16,-4.6,1.6);dryWall(g,-16,16,-26,1.6);
[-1.35,1.35].forEach(x=>{const p=new THREE.Mesh(new THREE.BoxGeometry(.6,2.6,.7),M(0xffffff,{map:rubbleT('#c8b090',[1,2])}));add(g,p,x,1.3,-4.6,1.04);const c=new THREE.Mesh(new THREE.ConeGeometry(.45,.6,4),M(0xb8a890));c.rotation.y=Math.PI/4;add(g,c,x,2.9,-4.6,1.04)});
props.cgate=[-1,1].map(sd=>{const gt=new THREE.Group();for(let i=0;i<6;i++){const r=new THREE.Mesh(new THREE.BoxGeometry(.04,1.9,.04),M(0x2a2e4a));r.position.set(sd*(.12+i*.19),.95,0);gt.add(r)}const rb=new THREE.Mesh(new THREE.BoxGeometry(1.1,.05,.05),M(0x2a2e4a));rb.position.set(sd*.6,1.8,0);gt.add(rb);gt.position.set(sd*-1.05,0,-4.6);gt.rotation.y=sd*1.2;g.add(gt);return gt});
for(let i=0;i<14;i++){const x=(i%2?1:-1)*(3+((i*5)%9)),z=-1-(i*3)%10;if(Math.abs(x-5.5)<2.2&&z>-4)continue;const cr=new THREE.Group();const v=new THREE.Mesh(new THREE.BoxGeometry(.14,1.2,.14),M(0xd8d0c0));v.position.y=.6;cr.add(v);const hz=new THREE.Mesh(new THREE.BoxGeometry(.6,.14,.14),M(0xd8d0c0));hz.position.y=.85;cr.add(hz);const sl=new THREE.Mesh(new THREE.BoxGeometry(.9,.15,1.6),M(0xb8b0a0));sl.position.set(0,.08,.9);cr.add(sl);add(g,cr,x,0,z,1.05)}
for(let z=-6;z>-26;z-=6)[-9,9].forEach(x=>cypress(g,x+(z%4),z,6.5));cypress(g,-4,-1,5.5);cypress(g,9.5,-2.4,6.2);
hills(g,-70,0);
{const ct=new THREE.Group();const tw=new THREE.Mesh(new THREE.BoxGeometry(3,11,3),M(0xffffff,{map:rubbleT('#d0b890',[2,5])}));tw.position.y=5.5;ct.add(tw);const rf=new THREE.Mesh(new THREE.ConeGeometry(2.3,2,4),M(0xffffff,{map:roofT([2,1])}));rf.rotation.y=Math.PI/4;rf.position.y=12;ct.add(rf);add(g,ct,-10,0,-46,1.02)}
buildTomb(g,5.5,-2.0);
props.kepi=mkKepi();props.kepi.position.set(5.5,.5,-1.1);props.kepi.rotation.y=-.3;g.add(props.kepi);
props.leafH=[];for(let i=0;i<4;i++){const l=props.leafA[i].clone();l.material=props.leafA[i].material.clone();l.visible=false;g.add(l);props.leafH.push(l)}
props.candle=glowS(0xffc070,.9,.9);props.candle.position.set(4.5,.55,-.55);g.add(props.candle);const cd=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.25,8),M(0xf4ecd8));add(g,cd,4.5,.13,-.55,1.1)}
ov=$('fade').getContext('2d');buildChars()}
// ---------- Palais Idéal ----------
// Stilisiert nach der Ostfassade: drei Riesen in der Mitte, Wasserfall links, Tempel rechts, ägyptische Grabnische,
// Barbarie-Turm links mit Treppe außen, Dachterrasse mit Zinnen und Knäufen. Jedes Teil hat eine Bau-Reihenfolge (ord 0..1).
function buildPalace(g){const P=new THREE.Group();g.add(P);props.pal=P;
const cM=M(0xffffff,{map:concT('#cdb48e',[2,2],11)}),cM2=M(0xffffff,{map:concT('#d8c4a0',[1,1],23)}),cMd=M(0xffffff,{map:concT('#b49a78',[1,2],37)});
const darkM=new THREE.MeshBasicMaterial({color:0x2a2440});
const put=(m,x,y,z,ord,o)=>{m.userData.ord=ord;add(P,m,x,y,z,o===undefined?1.03:o);PAL.push(m);return m};
const W=34,X0=-17,H=9.5,FZ=-2;
// Mauerwerk in Blöcken: von links nach rechts, unten nach oben (wie gebaut)
for(let c=0;c<17;c++)for(let r=0;r<4;r++){const b=new THREE.Mesh(new THREE.BoxGeometry(2.02,H/4+.01,13),cM);put(b,X0+1+c*2,r*H/4+H/8,FZ-6.5,(c/17)*.82+r*.035,false)}
const ordX=(x,y)=>((x-X0)/W)*.82+(y/H)*.14+.012;
// Säulen mit Palmkapitell vor der Fassade
for(let i=0;i<16;i++){const x=X0+1.6+i*2.07;if(x>-6.4&&x<2.8)continue;const h=3.4+((i*3)%2)*1.9;const cl=new THREE.Mesh(new THREE.CylinderGeometry(.26,.34,h,9),cM2);put(cl,x,h/2,FZ+.25,ordX(x,h/2));
const cap=new THREE.Mesh(new THREE.SphereGeometry(.46,9,7),cM2);cap.scale.y=.7;put(cap,x,h+.2,FZ+.25,ordX(x,h)+.01);for(let k=0;k<4;k++){const lf=new THREE.Mesh(new THREE.ConeGeometry(.16,.9,5),cM2);lf.rotation.z=(k-1.5)*.7;put(lf,x+(k-1.5)*.22,h+.65,FZ+.3,ordX(x,h)+.012,1.06)}}
// Bogennischen unten und oben (dunkle Öffnungen mit Wulstrahmen)
const arch=(x,y,w,h,ord)=>{const sh=new THREE.Shape();sh.moveTo(-w/2,0);sh.lineTo(-w/2,h-w/2);sh.absarc(0,h-w/2,w/2,Math.PI,0,true);sh.lineTo(w/2,0);sh.lineTo(-w/2,0);const m=new THREE.Mesh(new THREE.ShapeGeometry(sh,10),darkM);m.userData.noOl=1;put(m,x,y,FZ+.03,ord,false);
const rim=new THREE.Mesh(new THREE.TorusGeometry(w/2+.1,.14,6,12,Math.PI),cMd);put(rim,x,y+h-w/2,FZ+.08,ord+.004,1.05)};
[-15.2,-13.1,4.5,6.6,8.7,10.8,14.9].forEach(x=>arch(x,.0,1.2,2.3,ordX(x,1)));[-15.2,-12.1,5.5,8.0,10.5,14.9].forEach(x=>arch(x,5.3,.9,1.6,ordX(x,6)));
// Die drei Riesen (Caesar, Vercingetorix, Archimedes) – groß, kantig, mit Augenhöhlen
[-4.6,-1.7,1.2].forEach((x,i)=>{const ord=ordX(x,4)+.02;const bd=new THREE.Mesh(new THREE.CylinderGeometry(.85,1.05,5.6,10),cM2);put(bd,x,3.6,FZ+.9,ord);const hd=new THREE.Mesh(new THREE.SphereGeometry(.8,12,10),cM2);hd.scale.set(.9,1.15,.9);put(hd,x,7.15,FZ+.9,ord+.01);
const ped=new THREE.Mesh(new THREE.BoxGeometry(2.3,.8,1.6),cMd);put(ped,x,.4,FZ+.8,ord-.01);[-1,1].forEach(sd=>{const ar=new THREE.Mesh(new THREE.CylinderGeometry(.26,.3,3.4,8),cM2);ar.rotation.z=sd*.12;put(ar,x+sd*1.05,4.6,FZ+.95,ord+.005)});
[-.28,.28].forEach(ex=>{const e=new THREE.Mesh(new THREE.CircleGeometry(.13,10),darkM);e.userData.noOl=1;put(e,x+ex,7.3,FZ+1.62,ord+.012,false)});const bdM=new THREE.Mesh(new THREE.ConeGeometry(.45,1.0,8),cMd);bdM.rotation.x=Math.PI;put(bdM,x,6.35,FZ+1.45,ord+.012);
const hat=[new THREE.ConeGeometry(.7,1.1,8),new THREE.CylinderGeometry(.75,.8,.5,10),new THREE.SphereGeometry(.65,10,6,0,Math.PI*2,0,Math.PI/2)][i];const ht=new THREE.Mesh(hat,cMd);put(ht,x,8.2,FZ+.9,ord+.014)});
// Wasserfall links (Quelle der Weisheit) mit Becken
props.fall=new THREE.Mesh(new THREE.PlaneGeometry(1.4,5.6),new THREE.MeshBasicMaterial({map:tex(64,256,(x,w,h)=>{for(let i=0;i<16;i++){x.fillStyle=i%2?'#8fd0ff':'#d8f0ff';x.fillRect((i*4)%w,0,4,h)}},[1,2]),transparent:true,opacity:.9}));props.fall.userData.ord=.36;props.fall.position.set(-9.6,3.2,FZ+.35);P.add(props.fall);PAL.push(props.fall);
const pool=new THREE.Mesh(new THREE.BoxGeometry(3,.5,1.4),cMd);put(pool,-9.6,.25,FZ+.8,.35);const pw=new THREE.Mesh(new THREE.PlaneGeometry(2.6,1.1),new THREE.MeshBasicMaterial({color:0x7ac0f0}));pw.rotation.x=-Math.PI/2;pw.userData.noOl=1;put(pw,-9.6,.51,FZ+.8,.36,false);
const grot=new THREE.Mesh(new THREE.SphereGeometry(1.6,12,8,0,Math.PI*2,0,Math.PI/2),cM2);grot.scale.set(1.3,.8,.5);put(grot,-9.6,5.9,FZ+.3,.37);
// Tempel rechts: gestufte Etagen, Kuppeln, Minarette
[[9.8,1.2,13.6,2.4],[9.8,3.6,11.4,2.2],[9.8,5.8,8.6,2.0]].forEach((q,i)=>{const t=new THREE.Mesh(new THREE.BoxGeometry(q[2],.4,1.2),cMd);put(t,q[0],q[1]+q[3]*.5,FZ+.6,ordX(q[0],q[1])+.02)});
[[7,9.9],[9.8,10.4],[12.6,9.9]].forEach(([x,y])=>{const d=new THREE.Mesh(new THREE.SphereGeometry(.9,12,8,0,Math.PI*2,0,Math.PI/2),cM2);put(d,x,y-.1,FZ-.6,ordX(x,y)+.02);const sp=new THREE.Mesh(new THREE.ConeGeometry(.16,1.1,6),cMd);put(sp,x,y+1.2,FZ-.6,ordX(x,y)+.025)});
[4.0,15.8].forEach(x=>{const mn=new THREE.Mesh(new THREE.CylinderGeometry(.3,.38,3.2,8),cM2);put(mn,x,H+1.6,FZ-.6,ordX(x,H)+.03);const bl=new THREE.Mesh(new THREE.SphereGeometry(.42,10,8),cM2);put(bl,x,H+3.4,FZ-.6,ordX(x,H)+.035)});
// Ägyptische Grabnische: Trapez-Tür, Pfeiler, Gesims
{const x=12.2,ord=ordX(x,1)+.01;const sh=new THREE.Shape();sh.moveTo(-.75,0);sh.lineTo(-.55,2.3);sh.lineTo(.55,2.3);sh.lineTo(.75,0);sh.lineTo(-.75,0);const d=new THREE.Mesh(new THREE.ShapeGeometry(sh),darkM);d.userData.noOl=1;put(d,x,0,FZ+.05,ord,false);
[-1,1].forEach(sd=>{const p=new THREE.Mesh(new THREE.BoxGeometry(.45,2.6,.5),cM2);p.rotation.z=-sd*.06;put(p,x+sd*1.0,1.3,FZ+.25,ord)});const cr=new THREE.Mesh(new THREE.BoxGeometry(2.8,.45,.7),cMd);put(cr,x,2.75,FZ+.3,ord+.004);
const sun=new THREE.Mesh(new THREE.CircleGeometry(.28,14),M(0xe8c878));put(sun,x,2.75,FZ+.67,ord+.006,1.1);props.niche=new THREE.Vector3(x,1.6,FZ)}
// Dachkante: unregelmäßige Knäufe, Zinnen, Pflanzenkübel
for(let i=0;i<30;i++){const x=X0+.6+i*1.13;if(x>-14&&x<-11.5)continue;const ty=i%3;const m=ty===0?new THREE.Mesh(new THREE.SphereGeometry(.34,8,6),cM2):ty===1?new THREE.Mesh(new THREE.ConeGeometry(.3,.9,6),cM2):new THREE.Mesh(new THREE.BoxGeometry(.55,.6,.55),cMd);put(m,x,H+.35+(ty===1?.15:0),FZ-.15,ordX(x,H)+.02,1.06)}
// Rankende Wülste und Tiere auf der Fassade (Konkretionen)
for(let i=0;i<46;i++){const x=X0+1+rnd()*32,y=.6+rnd()*8.4;if(x>-6.4&&x<2.8&&y<8.6)continue;const r=.18+rnd()*.3;const k=new THREE.Mesh(new THREE.SphereGeometry(r,8,6),cM2);k.scale.z=.6;put(k,x,y,FZ+.12,ordX(x,y)+.005,1.08)}
[[-13.8,3.2],[6.2,4.6],[14,6.6],[-7.5,7.6]].forEach(([x,y],i)=>{const an=new THREE.Group();const bd=new THREE.Mesh(new THREE.SphereGeometry(.55,10,8),cM2);bd.scale.set(1.5,.8,.6);an.add(bd);const hd=new THREE.Mesh(new THREE.SphereGeometry(.32,8,6),cM2);hd.position.set(.85,.25,0);an.add(hd);[-.4,.4].forEach(lx=>{const lg=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.5,6),cM2);lg.position.set(lx,-.45,0);an.add(lg)});an.scale.x=i%2?-1:1;put(an,x,y,FZ+.45,ordX(x,y)+.01)});
// Barbarie-Turm (links hinten) und Außentreppe zur Terrasse
{const tx=-14.6,tz=-6.2;const tw=new THREE.Mesh(new THREE.BoxGeometry(4.2,14,4.2),cM);put(tw,tx,7,tz,.1);for(let i=0;i<8;i++){const a=i/8*Math.PI*2,cr=new THREE.Mesh(new THREE.BoxGeometry(.6,.7,.6),cMd);put(cr,tx+Math.cos(a)*1.85,14.35,tz+Math.sin(a)*1.85,.12)}
[[0,11.5],[1,8.5],[-1,5]].forEach(([dx,y])=>{const wd=new THREE.Mesh(new THREE.PlaneGeometry(.5,.9),darkM);wd.userData.noOl=1;put(wd,tx+dx,y,tz+2.12,.11,false)});
props.stairC=[-14.4,-1.0];const N=44,R=1.7;props.stairN=N;props.stairR=R;for(let i=0;i<N;i++){const a=i/N*Math.PI*2*1.6+.6,y=(i+1)*H/N;const st=new THREE.Mesh(new THREE.BoxGeometry(1.15,.2,.55),cM2);st.rotation.y=-a;put(st,props.stairC[0]+Math.cos(a)*R,y-.1,props.stairC[1]+Math.sin(a)*R,.12+i*.002,1.04)}
const col=new THREE.Mesh(new THREE.CylinderGeometry(.55,.65,H+1,10),cM);put(col,props.stairC[0],(H+1)/2,props.stairC[1],.1);
// Terrasse: Brüstung und Ehrenplatz mit dem ersten Stein
const bal=new THREE.Mesh(new THREE.BoxGeometry(30,.6,.3),cMd);put(bal,1.5,H+.3,FZ+.1,.95);
const ped=new THREE.Mesh(new THREE.CylinderGeometry(.32,.4,.9,10),cM2);put(ped,-13.9,H+.45,-3.2,.97);const pc=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.08,12),cMd);put(pc,-13.9,H+.94,-3.2,.97);
const nar=new THREE.Mesh(new THREE.TorusGeometry(.75,.16,6,14,Math.PI),cMd);put(nar,-13.9,H+1.1,-3.65,.97);const nbk=new THREE.Mesh(new THREE.CircleGeometry(.75,16,0,Math.PI),darkM);nbk.userData.noOl=1;put(nbk,-13.9,H+1.1,-4.8,.97,false);const nwl=new THREE.Mesh(new THREE.BoxGeometry(1.8,1.2,.2),darkM);nwl.userData.noOl=1;put(nwl,-13.9,H+.55,-4.8,.97,false);
props.firstStone=new THREE.Mesh(new THREE.DodecahedronGeometry(.17,1),M(0xc8b090,{map:concT('#c8b090',[1,1],51)}));props.firstStone.scale.set(1.3,.7,1);put(props.firstStone,-13.9,H+1.06,-3.2,.98,1.1);
props.terrace=new THREE.Vector3(-13.9,H+1.06,-3.2)}}
function mkGhost(op){const g=props.pal.clone(true);const gm=new THREE.MeshBasicMaterial({color:0xffd27a,transparent:true,opacity:op,depthWrite:false,fog:false});const rm=[];g.traverse(o=>{if(o.isMesh){if(o.userData.ol)rm.push(o);else o.material=gm}});rm.forEach(o=>o.parent.remove(o));g.userData.gm=gm;return g}
// ---------- Grabmal "Tombeau du silence et du repos sans fin" (stilisiert) ----------
function buildTomb(g,tx,tz){const T=new THREE.Group();T.position.set(tx,0,tz);g.add(T);const cM=M(0xffffff,{map:concT('#d8ccb8',[1,1],61)}),cMd=M(0xffffff,{map:concT('#bcae98',[1,1],67)}),dk=new THREE.MeshBasicMaterial({color:0x2a2440});
const put=(m,x,y,z,ord,o)=>{m.userData.ord=ord;add(T,m,x,y,z,o===undefined?1.04:o);TOMB.push(m);return m};
put(new THREE.Mesh(new THREE.BoxGeometry(4.4,.5,2.2),cMd),0,.25,0,0);
[-1,1].forEach(sd=>{for(let r=0;r<3;r++)put(new THREE.Mesh(new THREE.BoxGeometry(.9,.95,1.6),cM),sd*1.55,.5+r*.95+.47,0,.08+r*.12+(sd>0?.04:0))});
const sh=new THREE.Shape();sh.moveTo(-.85,0);sh.lineTo(-.85,1.5);sh.absarc(0,1.5,.85,Math.PI,0,true);sh.lineTo(.85,0);const dr=new THREE.Mesh(new THREE.ShapeGeometry(sh,10),dk);dr.userData.noOl=1;put(dr,0,.5,.82,.2,false);
put(new THREE.Mesh(new THREE.BoxGeometry(2.2,.9,1.4),cM),0,2.75+.25,-.1,.45);put(new THREE.Mesh(new THREE.TorusGeometry(1.0,.18,6,14,Math.PI),cMd),0,2.0,.82,.42);
put(new THREE.Mesh(new THREE.BoxGeometry(4.0,.4,1.9),cMd),0,3.55,0,.55);
[-1.4,1.4].forEach(x=>{put(new THREE.Mesh(new THREE.SphereGeometry(.38,10,8),cM),x,4.05,0,.62);put(new THREE.Mesh(new THREE.ConeGeometry(.22,.7,6),cM),x,4.6,0,.66)});
put(new THREE.Mesh(new THREE.CylinderGeometry(.55,.8,1.1,10),cM),0,4.3,0,.72);const tp=new THREE.Mesh(new THREE.SphereGeometry(.5,12,9),cM);tp.scale.y=1.3;put(tp,0,5.2,0,.82);put(new THREE.Mesh(new THREE.ConeGeometry(.16,.8,6),cMd),0,6.0,0,.9);
for(let i=0;i<14;i++){const a=rnd()*Math.PI,x=(rnd()-.5)*3.6,y=.7+rnd()*2.8;const k=new THREE.Mesh(new THREE.SphereGeometry(.12+rnd()*.12,7,5),cM);k.scale.z=.6;put(k,x,y,.83,.1+y/4*.6,1.08)}
props.tombCenter=new THREE.Vector3(tx,0,tz)}
function mkKepi(){const k=new THREE.Group();const cy=new THREE.Mesh(new THREE.CylinderGeometry(.19,.21,.22,14),M(0x2a3a6a));k.add(cy);const bd=new THREE.Mesh(new THREE.CylinderGeometry(.215,.215,.06,14),M(0xc8342a));bd.position.y=-.06;k.add(bd);const vs=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.02,14,1,false,-Math.PI/2,Math.PI),M(0x1b1f3b));vs.scale.z=1.4;vs.position.set(0,-.11,.05);k.add(vs);outline(k,1.08);return k}
