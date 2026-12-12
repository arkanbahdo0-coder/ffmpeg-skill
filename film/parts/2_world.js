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
// ===== K: Rathaus Cöpenick, Stadtkasse (1906) =====
const serif='"DejaVu Serif",Georgia,serif';
function wallpaperT(){return tex(256,256,(x,w,h)=>{x.fillStyle='#e0b86e';x.fillRect(0,0,w,h);x.fillStyle='#cfa25a';
for(let r=0;r<2;r++)for(let c=0;c<2;c++){const cx=c*128+(r%2)*64+32,cy=r*128+64;x.beginPath();x.moveTo(cx,cy-46);x.quadraticCurveTo(cx+34,cy,cx,cy+46);x.quadraticCurveTo(cx-34,cy,cx,cy-46);x.fill();x.beginPath();x.arc(cx,cy-56,9,0,7);x.fill();x.beginPath();x.arc(cx,cy+56,9,0,7);x.fill()}
x.strokeStyle='rgba(150,100,50,.45)';x.lineWidth=3;for(let i=0;i<w;i+=64){x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke()}
for(let i=0;i<500;i++){x.fillStyle=`rgba(${rnd()<.5?255:120},${rnd()<.5?230:80},${rnd()<.5?170:40},.06)`;x.fillRect(rnd()*w,rnd()*h,4+rnd()*14,2+rnd()*6)}},[6,2])}
function wainT(rep){return tex(512,256,(x,w,h)=>{x.fillStyle='#3f6a52';x.fillRect(0,0,w,h);for(let i=0;i<4;i++){const a=i*128+14;x.fillStyle='#4f7c60';x.fillRect(a,30,100,180);x.strokeStyle='#27473a';x.lineWidth=6;x.strokeRect(a,30,100,180);x.strokeStyle='rgba(255,240,200,.25)';x.lineWidth=3;x.beginPath();x.moveTo(a+3,207);x.lineTo(a+3,33);x.lineTo(a+97,33);x.stroke()}
x.fillStyle='#6a4a2e';x.fillRect(0,0,w,16);x.fillRect(0,h-22,w,22);x.strokeStyle=INK;x.lineWidth=4;x.beginPath();x.moveTo(0,16);x.lineTo(w,16);x.moveTo(0,h-22);x.lineTo(w,h-22);x.stroke()},rep)}
function parquetT(rep){return tex(512,512,(x,w,h)=>{x.fillStyle='#8a5634';x.fillRect(0,0,w,h);const L=96,B=32;
for(let r=-2;r<12;r++)for(let c=-2;c<8;c++){const ox=c*2*B*2+r*B*0,oy=r*L/1.0;[[0,1],[1,0]].forEach(([d])=>{x.save();x.translate(c*128+(d?64:0),r*64+(d?32:0));x.rotate(d?Math.PI/4:-Math.PI/4);x.fillStyle=`hsl(${22+rnd()*10},${42+rnd()*14}%,${30+rnd()*14}%)`;x.fillRect(-L/2,-B/2,L,B);x.strokeStyle='rgba(30,16,20,.7)';x.lineWidth=3;x.strokeRect(-L/2,-B/2,L,B);x.strokeStyle='rgba(255,220,170,.12)';x.lineWidth=2;for(let k=-B/2+6;k<B/2;k+=8){x.beginPath();x.moveTo(-L/2+4,k);x.lineTo(L/2-4,k+rnd()*2);x.stroke()}x.restore()})}},rep)}
function oakT(rep,b){return tex(256,256,(x,w,h)=>{x.fillStyle=b||'#6a3e22';x.fillRect(0,0,w,h);x.strokeStyle='rgba(30,14,10,.35)';x.lineWidth=2;for(let i=0;i<40;i++){x.beginPath();const y=rnd()*h;x.moveTo(0,y);x.bezierCurveTo(w*.3,y+(rnd()-.5)*20,w*.6,y+(rnd()-.5)*20,w,y+(rnd()-.5)*10);x.stroke()}x.strokeStyle='rgba(255,210,150,.12)';for(let i=0;i<20;i++){x.beginPath();const y=rnd()*h;x.moveTo(0,y);x.lineTo(w,y+(rnd()-.5)*8);x.stroke()}},rep)}
function signT(w,h,txt,o){o=o||{};return tex(w,h,(x)=>{x.fillStyle=o.bg||'#1c2a4a';x.fillRect(0,0,w,h);x.strokeStyle=o.rim||'#e8c060';x.lineWidth=o.lw||10;x.strokeRect(o.lw||10,o.lw||10,w-2*(o.lw||10),h-2*(o.lw||10));x.fillStyle=o.fg||'#f0cc66';x.textAlign='center';x.textBaseline='middle';x.font=`bold ${o.fs||h*.5}px ${serif}`;
if(o.sp)x.letterSpacing=o.sp;x.fillText(txt,w/2,h/2+(o.dy||4));if(o.sub){x.font=`bold ${o.sfs||h*.16}px ${serif}`;x.fillText(o.sub,w/2,h*.82)}x.strokeStyle=INK;x.lineWidth=8;x.strokeRect(2,2,w-4,h-4)})}
// Quittung: Formular mit Schreibschrift, Unterschrift wird live geschrieben
function drawReceipt(x,w,h,p){x.clearRect(0,0,w,h);x.fillStyle='#f6eccf';x.fillRect(0,0,w,h);
const g=x.createRadialGradient(w*.5,h*.45,w*.2,w*.5,h*.5,w*.8);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(160,110,50,.28)');x.fillStyle=g;x.fillRect(0,0,w,h);
x.strokeStyle='#7a2a24';x.lineWidth=5;x.strokeRect(26,26,w-52,h-52);x.lineWidth=2;x.strokeRect(36,36,w-72,h-72);
x.fillStyle='#2a2440';x.textAlign='center';x.font=`bold 92px ${serif}`;x.fillText('QUITTUNG',w/2,150);
x.font=`28px ${serif}`;x.fillStyle='#5a4a5a';x.fillText('Magistrat der Stadt Cöpenick  ·  Stadtkasse',w/2,200);
x.strokeStyle='#7a2a24';x.lineWidth=3;x.beginPath();x.moveTo(90,226);x.lineTo(w-90,226);x.stroke();
x.textAlign='left';x.fillStyle='#3a3048';x.font=`32px ${serif}`;
const row=(lab,y,val,fs)=>{x.font=`30px ${serif}`;x.fillStyle='#5a4a5a';x.fillText(lab,90,y);x.strokeStyle='rgba(90,70,90,.5)';x.lineWidth=2;x.beginPath();x.moveTo(90,y+14);x.lineTo(w-90,y+14);x.stroke();if(val){x.font=`${fs||58}px Pinyon`;x.fillStyle='#1c2050';x.fillText(val,330,y+2)}};
row('Über Mark',300,'4002,37',66);row('in Worten',390,'Viertausendzwei Mark 37 Pf.',48);row('aus der',480,'Stadtkasse Cöpenick',50);
x.font=`30px ${serif}`;x.fillStyle='#5a4a5a';x.fillText('richtig erhalten zu haben, bescheinigt',90,570);
row('Cöpenick, den',660,'16. Oktober 1906',50);
x.strokeStyle='#3a3048';x.lineWidth=3;x.beginPath();x.moveTo(330,890);x.lineTo(w-90,890);x.stroke();x.font=`24px ${serif}`;x.fillStyle='#5a4a5a';x.fillText('Unterschrift',330,925);
// Unterschrift, von links nach rechts freigelegt
const sx0=300,sx1=w-40,cx=lerp(sx0,sx1,p);x.save();x.beginPath();x.rect(0,700,cx,h-700);x.clip();x.fillStyle='#14164a';x.font='104px Pinyon';x.save();x.translate(320,872);x.rotate(-.05);x.fillText('v. Malzahn',0,0);x.restore();
x.font='52px Pinyon';x.fillText('H. i. 1. G. R.',470,990);x.restore();
// Tintenklecks
if(p>.98){x.fillStyle='#14164a';x.beginPath();x.arc(w-128,1006,9,0,7);x.fill()}
return cx}
function build(){
olM=new THREE.MeshBasicMaterial({color:INKH,side:THREE.BackSide});
hemi=new THREE.HemisphereLight(0xffffff,0x5a4a7a,.8);S.add(hemi);
sun=new THREE.DirectionalLight(0xffffff,1);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:70});sun.shadow.bias=-.0008;sun.shadow.normalBias=.02;S.add(sun,sun.target);
pls=[0,1].map(()=>{const p=new THREE.PointLight(0xffffff,0,10,1.6);S.add(p);return p});
skyM=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{top:{value:new THREE.Color()},bot:{value:new THREE.Color()}},vertexShader:'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 top,bot;varying float h;void main(){gl_FragColor=vec4(mix(bot,top,smoothstep(-.05,.5,h)),1.);gl_FragColor=linearToOutputTexel(gl_FragColor);}'});
skyD=new THREE.Mesh(new THREE.SphereGeometry(300,24,16),skyM);skyD.renderOrder=-2;S.add(skyD);
const mkLoc=k=>{const g=new THREE.Group();g.position.x=OX[k];g.visible=false;S.add(g);G[k]=g;return g};
const g=mkLoc('K');const X0=-6,X1=6.4,Z0=-4.4,Z1=7,HH=4.8;
const box=(w,h,d,m,x,y,z,o)=>add(g,new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m),x,y,z,o);
const wallM=M(0xffffff,{map:wallpaperT()}),wainM=M(0xffffff,{map:wainT([4,1])}),wainS=M(0xffffff,{map:wainT([3,1])}),ceilM=M(0xf2e4c8),trimM=M(0x6a4a2e),creamM=M(0xf0e2c0);
// Boden
const fl=new THREE.Mesh(new THREE.PlaneGeometry(X1-X0+6,Z1-Z0),M(0xffffff,{map:parquetT([5,4])}));fl.rotation.x=-Math.PI/2;fl.position.set((X0+X1)/2+3,0,(Z0+Z1)/2);fl.receiveShadow=true;g.add(fl);
// Rückwand: Täfelung unten, Tapete oben, Bilderleiste
const DX0=3.4,DX1=5.0,DH=3.3;
const bseg=(x0,x1,y0,y1)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(x1-x0,y1-y0,.2),wallM);m.position.set((x0+x1)/2,(y0+y1)/2,Z0-.1);m.castShadow=m.receiveShadow=true;g.add(m)};
bseg(X0,DX0,0,HH);bseg(DX1,X1,0,HH);bseg(DX0,DX1,DH,HH);
[[X0,DX0],[DX1,X1]].forEach(([a,b])=>{const bw=new THREE.Mesh(new THREE.PlaneGeometry(b-a,1.25),wainM);bw.position.set((a+b)/2,.625,Z0+.005);bw.receiveShadow=true;g.add(bw);
box(b-a,.08,.1,trimM,(a+b)/2,1.27,Z0+.04,1.02)});box(X1-X0,.12,.12,trimM,(X0+X1)/2,3.55,Z0+.05,1.02);box(X1-X0,.25,.3,creamM,(X0+X1)/2,HH-.12,Z0+.1,false);
// Decke mit Balken
const ce=new THREE.Mesh(new THREE.BoxGeometry(X1-X0+6,.2,Z1-Z0),ceilM);ce.position.set((X0+X1)/2+3,HH+.1,(Z0+Z1)/2);ce.castShadow=ce.receiveShadow=true;g.add(ce);
for(let z=Z0+1.6;z<Z1;z+=2.4)box(X1-X0,.28,.28,M(0xb08050),(X0+X1)/2,HH-.14,z,false);
// Linke Wand mit zwei hohen Fenstern (die Sprossen werfen Kreuzschatten)
const WZ=[[-3.1,-1.6],[.1,1.6],[3.3,4.8]],sill=1.0,top=3.95,lw=[];
const lwM=M(0xffffff,{map:wallpaperT()});
const seg=(z0,z1,y0,y1)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.3,y1-y0,z1-z0),lwM);m.position.set(X0-.15,(y0+y1)/2,(z0+z1)/2);m.castShadow=m.receiveShadow=true;g.add(m)};
let zc=Z0;WZ.forEach(([a,b])=>{seg(zc,a,0,HH);seg(a,b,0,sill);seg(a,b,top,HH);zc=b});seg(zc,Z1,0,HH);
const lwain=new THREE.Mesh(new THREE.PlaneGeometry(Z1-Z0,1.0),wainS);lwain.rotation.y=Math.PI/2;lwain.position.set(X0+.005,.5,(Z0+Z1)/2);lwain.receiveShadow=true;g.add(lwain);
const frM=M(0xf4ecd8);
WZ.forEach(([a,b])=>{const zm=(a+b)/2,wd=b-a;
box(.12,top-sill+.1,.1,frM,X0+.02,(sill+top)/2,a,1.06);box(.12,top-sill+.1,.1,frM,X0+.02,(sill+top)/2,b,1.06);box(.12,.1,wd,frM,X0+.02,top,zm,1.06);
box(.4,.08,wd+.3,frM,X0+.1,sill-.02,zm,1.04);// Fensterbank
box(.07,top-sill,.07,frM,X0+.02,(sill+top)/2,zm,1.08);box(.07,.07,wd,frM,X0+.02,sill+(top-sill)*.62,zm,1.08);box(.07,.06,wd,frM,X0+.02,sill+(top-sill)*.3,zm,1.08);
// Vorhang
[a-.32,b+.32].forEach((cz,i)=>{const c=new THREE.Mesh(new THREE.BoxGeometry(.18,3.3,.42),M(0x8a2a30));c.position.set(X0+.2,2.25,cz);c.castShadow=true;outline(c,1.05);g.add(c)})});
// Draußen: Straße mit Backsteinhäusern gegenüber, Baum
const outT=tex(1024,512,(x,w,h)=>{const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#8ec8f4');gr.addColorStop(.6,'#d8ecf8');gr.addColorStop(1,'#fff2d8');x.fillStyle=gr;x.fillRect(0,0,w,h);
[[0,200,'#b8583a'],[300,170,'#c86a44'],[560,230,'#a85036'],[820,190,'#c4744a']].forEach(([a,b,c])=>{x.fillStyle=c;x.fillRect(a,b,250,h-b);x.fillStyle='rgba(60,30,40,.2)';for(let r=b+10;r<h;r+=14)x.fillRect(a,r,250,3);
for(let r=b+40;r<h-60;r+=90)for(let cc=a+30;cc<a+230;cc+=70){x.fillStyle='#3a4a6a';x.fillRect(cc,r,40,60);x.fillStyle='#f2e8d0';x.fillRect(cc-6,r-8,52,8)}x.strokeStyle=INK;x.lineWidth=5;x.strokeRect(a,b,250,h-b)});
x.fillStyle='#4a7a3a';for(let i=0;i<40;i++){x.beginPath();x.arc(120+rnd()*360,140+rnd()*160,30+rnd()*40,0,7);x.fill()}x.fillStyle='rgba(140,200,90,.6)';for(let i=0;i<30;i++){x.beginPath();x.arc(140+rnd()*320,120+rnd()*120,16+rnd()*20,0,7);x.fill()}});
const out=new THREE.Mesh(new THREE.PlaneGeometry(26,13),new THREE.MeshBasicMaterial({map:outT,fog:false}));out.rotation.y=Math.PI/2;out.position.set(X0-5,3.2,0);g.add(out);
// Rechte Wand (geschlossen)
{const m=new THREE.Mesh(new THREE.BoxGeometry(.3,HH,Z1-Z0),lwM);m.position.set(X1+.15,HH/2,(Z0+Z1)/2);m.castShadow=m.receiveShadow=true;g.add(m);
const rw=new THREE.Mesh(new THREE.PlaneGeometry(Z1-Z0,1.25),wainS);rw.rotation.y=-Math.PI/2;rw.position.set(X1-.005,.625,(Z0+Z1)/2);rw.receiveShadow=true;g.add(rw);box(.1,.08,Z1-Z0,trimM,X1-.04,1.27,(Z0+Z1)/2,1.02)}
// Tür zum Flur in der Rückwand (öffnet nach innen)
const dfM=M(0xffffff,{map:oakT([1,1],'#5a3220')});
box(.18,DH+.2,.4,dfM,DX0-.06,(DH+.2)/2,Z0+.02,1.04);box(.18,DH+.2,.4,dfM,DX1+.06,(DH+.2)/2,Z0+.02,1.04);box(DX1-DX0+.5,.22,.4,dfM,(DX0+DX1)/2,DH+.1,Z0+.02,1.04);
plane(g,1.5,.36,signT(450,108,'STADTKASSE',{fs:62}),(DX0+DX1)/2,DH+.48,Z0+.03,0,{alphaTest:0});
{const d=new THREE.Group(),DW=DX1-DX0-.06;const pn=new THREE.Mesh(new THREE.BoxGeometry(DW,DH-.05,.07),dfM);pn.position.set(-DW/2,(DH-.05)/2,0);d.add(pn);
const gl=new THREE.Mesh(new THREE.PlaneGeometry(DW-.4,1.3),new THREE.MeshLambertMaterial({map:tex(400,330,(x,w,h)=>{x.fillStyle='#d8e4e4';x.fillRect(0,0,w,h);x.fillStyle='rgba(255,255,255,.5)';x.fillRect(20,20,120,290);x.strokeStyle=INK;x.lineWidth=12;x.strokeRect(6,6,w-12,h-12)})}));gl.position.set(-DW/2,2.35,.04);d.add(gl);
[[.55,.9],[.55,.4]].forEach(([y0,hh])=>{const pp=new THREE.Mesh(new THREE.BoxGeometry(DW-.4,hh*.8,.02),M(0xffffff,{map:oakT([1,1],'#6a3e26')}));pp.position.set(-DW/2,y0+hh*.4,.045);d.add(pp)});
const kn=new THREE.Mesh(new THREE.SphereGeometry(.06,10,8),M(0xe8c050));kn.position.set(-DW+.12,1.1,.08);d.add(kn);
d.position.set(DX1,0,Z0+.02);d.rotation.y=Math.PI*.6;d.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});outline(d,1.03);g.add(d)}
// Flur dahinter: hell, warmes Licht
{const DXC=(DX0+DX1)/2;const cf=new THREE.Mesh(new THREE.PlaneGeometry(4,DH+1),new THREE.MeshBasicMaterial({map:tex(256,256,(x,w,h)=>{const gr=x.createLinearGradient(0,0,w,0);gr.addColorStop(0,'#fff6dc');gr.addColorStop(1,'#f4d8a0');x.fillStyle=gr;x.fillRect(0,0,w,h);x.fillStyle='#e8c88a';x.fillRect(0,h*.72,w,h*.28);x.fillStyle='#c8e0f0';x.fillRect(w*.55,h*.12,w*.28,h*.45);x.strokeStyle='#c8a060';x.lineWidth=5;x.strokeRect(w*.55,h*.12,w*.28,h*.45);for(let i=0;i<w;i+=50){x.beginPath();x.moveTo(i,h*.72);x.lineTo(i+20,h);x.stroke()}}),fog:false}));cf.position.set(DXC,(DH+1)/2,Z0-2.6);g.add(cf);
[-1,1].forEach(sd=>{const sw=new THREE.Mesh(new THREE.PlaneGeometry(2.6,DH+1),new THREE.MeshBasicMaterial({color:0xf2dcae,fog:false}));sw.position.set(DXC+sd*1.1,(DH+1)/2,Z0-1.3);sw.rotation.y=sd>0?-Math.PI/2:Math.PI/2;g.add(sw)});
const hf=new THREE.Mesh(new THREE.PlaneGeometry(2.4,2.8),new THREE.MeshBasicMaterial({color:0xd8b078,fog:false}));hf.rotation.x=-Math.PI/2;hf.position.set(DXC,.005,Z0-1.4);g.add(hf);
props.hallGlow=glowS(0xfff0c8,4.0,.5);props.hallGlow.position.set(DXC,2.3,Z0-1.8);g.add(props.hallGlow)}
// Tresor (Rückwand links)
{const T=new THREE.Group();const bd=new THREE.Mesh(new THREE.BoxGeometry(1.7,2.3,1.0),M(0x4e6a64));bd.position.y=1.15+.12;T.add(bd);const ft=new THREE.Mesh(new THREE.BoxGeometry(1.8,.14,1.1),M(0x2e3a3a));ft.position.y=.07;T.add(ft);
const dr=new THREE.Mesh(new THREE.BoxGeometry(1.4,1.95,.08),M(0x5e7c74));dr.position.set(0,1.27,.52);T.add(dr);
const pl=new THREE.Mesh(new THREE.PlaneGeometry(1.25,1.8),new THREE.MeshLambertMaterial({map:tex(256,368,(x,w,h)=>{x.fillStyle='#5e7c74';x.fillRect(0,0,w,h);x.strokeStyle='#c8a24a';x.lineWidth=8;x.strokeRect(14,14,w-28,h-28);x.lineWidth=3;x.strokeRect(26,26,w-52,h-52);
x.fillStyle='#c8a24a';x.font=`bold 30px ${serif}`;x.textAlign='center';x.fillText('TRESOR',w/2,72);x.font=`16px ${serif}`;x.fillText('Diebes- u. feuersicher',w/2,96);x.fillStyle='#e8d090';x.beginPath();x.moveTo(w/2,290);x.lineTo(w/2+30,320);x.lineTo(w/2,350);x.lineTo(w/2-30,320);x.fill()})}));pl.position.set(0,1.27,.565);T.add(pl);
const dial=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.08,24),M(0xd8b050));dial.rotation.x=Math.PI/2;dial.position.set(0,1.45,.6);T.add(dial);const dh=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.12,12),M(0x2e3a3a));dh.rotation.x=Math.PI/2;dh.position.set(0,1.45,.66);T.add(dh);
[[-.45,.9],[.45,.9]].forEach(([a,b])=>{const hd=new THREE.Mesh(new THREE.TorusGeometry(.12,.03,6,16),M(0xd8b050));hd.position.set(a,b,.6);T.add(hd)});
[-.55,.55].forEach(a=>[.55,2.0].forEach(b=>{const hg=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.3,8),M(0x2e3a3a));hg.position.set(a===-.55?-.73:.73,b,.5);T.add(hg)}));
T.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});outline(T,1.03);T.position.set(-4.3,0,Z0+.6);g.add(T);props.safe=T}
// Regal mit Kassenbüchern
{const sh=new THREE.Group();const fr=M(0xffffff,{map:oakT([1,2])});[[-1,0],[1,0]].forEach(([s])=>{const p=new THREE.Mesh(new THREE.BoxGeometry(.08,2.8,.5),fr);p.position.set(s*1.1,1.4,0);sh.add(p)});
for(let i=0;i<5;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(2.28,.06,.5),fr);b.position.set(0,.08+i*.66,0);sh.add(b)}
const BC=['#7a2a2a','#2a4a6a','#3a5a3a','#6a4a2a','#4a2a4a','#8a6a2a'];
const spineT=(c,y)=>tex(64,256,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);x.fillStyle='#e8c870';x.fillRect(0,22,w,6);x.fillRect(0,h-30,w,6);x.fillStyle='#f4ecd8';x.fillRect(8,60,w-16,90);x.fillStyle='#2a2440';x.save();x.translate(w/2+6,105);x.rotate(-Math.PI/2);x.font=`bold 20px ${serif}`;x.textAlign='center';x.fillText(y,0,0);x.restore();x.strokeStyle=INK;x.lineWidth=4;x.strokeRect(2,2,w-4,h-4)});
for(let r=0;r<4;r++){let xx=-1.02;while(xx<1.0){const bw2=.08+rnd()*.06,bh=.42+rnd()*.14,c=BC[Math.floor(rnd()*BC.length)];const b=new THREE.Mesh(new THREE.BoxGeometry(bw2,bh,.36),[M(c),M(c),M(c),M(c),M(0xffffff,{map:spineT(c,String(1890+Math.floor(rnd()*16)))}),M(c)]);b.position.set(xx+bw2/2,.11+r*.66+bh/2,.04);b.rotation.z=rnd()<.15?.12:0;sh.add(b);xx+=bw2+.008}}
sh.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});outline(sh,1.02);sh.position.set(-1.2,0,Z0+.3);g.add(sh)}
// Wanduhr, Kaiserbild, Schilder
{const ck=new THREE.Group();const rim=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.1,32),M(0x6a3e22));rim.rotation.x=Math.PI/2;ck.add(rim);
const fc=new THREE.Mesh(new THREE.CircleGeometry(.36,32),new THREE.MeshLambertMaterial({map:tex(256,256,(x,w,h)=>{x.fillStyle='#fbf4e2';x.beginPath();x.arc(128,128,126,0,7);x.fill();x.fillStyle='#2a2440';x.font=`bold 26px ${serif}`;x.textAlign='center';x.textBaseline='middle';['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'].forEach((n,i)=>{const a=i/12*Math.PI*2-Math.PI/2;x.fillText(n,128+Math.cos(a)*96,128+Math.sin(a)*96)});x.strokeStyle=INK;x.lineWidth=5;x.beginPath();x.arc(128,128,120,0,7);x.stroke()})}));fc.position.z=.052;ck.add(fc);
props.hands=[.22,.3].map((L,i)=>{const hd=new THREE.Mesh(new THREE.PlaneGeometry(.025+i*-.008,L).translate(0,L/2-.03,0),new THREE.MeshBasicMaterial({color:0x1b1f3b}));hd.position.z=.06+i*.004;ck.add(hd);return hd});
ck.traverse(m=>{if(m.isMesh)m.castShadow=true});outline(rim,1.06);ck.position.set(.75,2.75,Z0+.07);g.add(ck)}
{const pt=plane(g,1.5,1.12,tex(400,300,(x,w,h)=>{x.fillStyle='#b8862a';x.fillRect(0,0,w,h);x.fillStyle='#f2e6c4';x.fillRect(16,16,w-32,h-32);
x.strokeStyle='#5a9ac8';x.lineWidth=26;x.lineCap='round';x.beginPath();x.moveTo(20,60);x.bezierCurveTo(140,90,190,150,230,280);x.stroke();x.lineWidth=18;x.beginPath();x.moveTo(205,200);x.bezierCurveTo(260,160,330,170,385,120);x.stroke();
x.fillStyle='#c8a878';x.beginPath();x.ellipse(200,175,40,26,.4,0,7);x.fill();x.strokeStyle='#8a6a4a';x.lineWidth=3;for(let i=0;i<9;i++){x.beginPath();x.moveTo(40+i*38,30);x.lineTo(60+i*30,270);x.stroke()}for(let i=0;i<6;i++){x.beginPath();x.moveTo(20,50+i*40);x.lineTo(380,70+i*36);x.stroke()}
x.fillStyle='#b83a3a';x.beginPath();x.arc(250,130,9,0,7);x.fill();x.fillStyle='#2a2440';x.font=`bold 30px ${serif}`;x.textAlign='center';x.fillText('CÖPENICK',w/2,58);x.font=`15px ${serif}`;x.fillText('Spree',100,98);x.fillText('Dahme',320,200);
x.strokeStyle=INK;x.lineWidth=8;x.strokeRect(4,4,w-8,h-8)}),2.15,2.45,Z0+.04,0,{alphaTest:0});outline(pt,1.04)}
plane(g,3.6,.62,signT(720,124,'STADTKASSE',{fs:72,sp:'10px'}),-2.2,4.12,Z0+.06,0,{alphaTest:0});
plane(g,.9,.3,signT(270,90,'Rauchen verboten!',{bg:'#f2ecdc',fg:'#8a2a24',rim:'#8a2a24',fs:30,lw:6}),5.75,1.85,Z0+.05,0,{alphaTest:0});
// Kassentresen mit Messinggitter und Schalterfenster
{const C=new THREE.Group();const L0=-5.4,L1=1.35,CZ=-.78,CD=.62,CH=1.1;const oM=M(0xffffff,{map:oakT([3,1])});
const tp=new THREE.Mesh(new THREE.BoxGeometry(L1-L0+.12,.08,CD+.14),M(0xffffff,{map:oakT([4,1],'#7a4a2a')}));tp.position.set((L0+L1)/2,CH,CZ);C.add(tp);
const fr=new THREE.Mesh(new THREE.BoxGeometry(L1-L0,CH-.06,CD),oM);fr.position.set((L0+L1)/2,(CH-.06)/2,CZ);C.add(fr);
for(let x0=L0+.18;x0<L1-.5;x0+=.82){const p=new THREE.Mesh(new THREE.BoxGeometry(.66,.68,.04),M(0xffffff,{map:oakT([1,1],'#7a4a2c')}));p.position.set(x0+.33,.52,CZ+CD/2+.02);C.add(p)}
const kick=new THREE.Mesh(new THREE.BoxGeometry(L1-L0+.04,.12,CD+.04),M(0x3a2216));kick.position.set((L0+L1)/2,.06,CZ);C.add(kick);
const brass=M(0xd8a848),GZ=CZ-.24,GW=[-2.15,-.95];
[[L0,GW[0]],[GW[1],L1]].forEach(([a,b])=>{for(let x=a;x<=b+.001;x+=.11){const r=new THREE.Mesh(new THREE.CylinderGeometry(.013,.013,1.22,6),brass);r.position.set(x,CH+.65,GZ);C.add(r)}
const rl=new THREE.Mesh(new THREE.BoxGeometry(b-a,.05,.05),brass);rl.position.set((a+b)/2,CH+1.26,GZ);C.add(rl);const rl2=rl.clone();rl2.position.y=CH+.12;C.add(rl2)});
// Bogen über dem Schalterfenster
const arch=new THREE.Mesh(new THREE.TorusGeometry(.6,.04,8,24,Math.PI),brass);arch.position.set((GW[0]+GW[1])/2,CH+.66,GZ);C.add(arch);
const ks=plane(C,.9,.28,signT(300,92,'KASSE',{fs:56}),(GW[0]+GW[1])/2,CH+1.42,GZ+.01,0,{alphaTest:0});
C.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});outline(C,1.02);g.add(C);
// Hinterer Schreibtisch des Kassierers
const dk=new THREE.Mesh(new THREE.BoxGeometry(2.4,.08,1),M(0xffffff,{map:oakT([2,1])}));add(g,dk,-3.6,1.0,-2.7,1.02);[-1,1].forEach(s=>{const lg=new THREE.Mesh(new THREE.BoxGeometry(.7,1,.9),oM);add(g,lg,-3.6+s*.82,.5,-2.7,1.02)});
const lgB=new THREE.Mesh(new THREE.BoxGeometry(.9,.12,.6),M(0x2a3a5a));add(g,lgB,-3.8,1.1,-2.7,1.05);
// Requisiten auf dem Tresen
const bankT=tex(320,180,(x,w,h)=>{x.fillStyle='#c8d4e0';x.fillRect(0,0,w,h);x.fillStyle='#6a7ea8';x.fillRect(10,10,w-20,h-20);x.fillStyle='#e4e8ee';x.fillRect(22,22,w-44,h-44);x.fillStyle='#2a3a6a';x.textAlign='center';x.font=`bold 30px ${serif}`;x.fillText('HUNDERT MARK',w/2,72);x.font=`16px ${serif}`;x.fillText('REICHSBANKNOTE',w/2,100);x.fillStyle='#b83a3a';x.font=`bold 44px ${serif}`;x.fillText('100',54,150);x.fillText('100',w-54,150);x.strokeStyle=INK;x.lineWidth=5;x.strokeRect(2,2,w-4,h-4)});
for(let i=0;i<9;i++){const n=new THREE.Mesh(new THREE.BoxGeometry(.32,.012,.18),[M(0xc8d4e0),M(0xc8d4e0),M(0xffffff,{map:bankT}),M(0xc8d4e0),M(0xc8d4e0),M(0xc8d4e0)]);n.position.set(-1.25+(i%3)*.04,CH+.05+i*.013,CZ+.12);n.rotation.y=.2+(rnd()-.5)*.25;n.castShadow=n.receiveShadow=true;g.add(n)}
const coinM=M(0xe0c060),silM=M(0xd0d4dc);for(let s=0;s<5;s++){const n=3+Math.floor(rnd()*6);for(let k=0;k<n;k++){const c=new THREE.Mesh(new THREE.CylinderGeometry(.024,.024,.007,16),s%2?silM:coinM);c.position.set(-1.12+s*.06+(rnd()-.5)*.005,CH+.044+k*.0075,CZ+.24+(s%2)*.05);c.castShadow=true;g.add(c)}}
const iw=new THREE.Mesh(new THREE.CylinderGeometry(.07,.09,.1,12),new THREE.MeshLambertMaterial({color:0x8ab0c8,transparent:true,opacity:.85}));add(g,iw,.78,CH+.09,-.6,1.08);const ink=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.06,12),M(0x14164a));ink.position.set(.78,CH+.08,-.6);g.add(ink);
const bell=new THREE.Mesh(new THREE.SphereGeometry(.09,14,8,0,Math.PI*2,0,Math.PI/2),M(0xe0c060));add(g,bell,1.12,CH+.05,-.7,1.08);
const st=new THREE.Group();const sh2=new THREE.Mesh(new THREE.CylinderGeometry(.025,.03,.16,8),M(0x6a3e22));sh2.position.y=.12;st.add(sh2);const sk=new THREE.Mesh(new THREE.SphereGeometry(.05,10,8),M(0x6a3e22));sk.position.y=.22;st.add(sk);const sb=new THREE.Mesh(new THREE.BoxGeometry(.14,.05,.09),M(0x2a2e4a));sb.position.y=.03;st.add(sb);add(g,st,-2.9,CH+.04,CZ,1.06);
// Grüne Bankerlampe (Lichtquelle 1)
{const lp=new THREE.Group();const bs=new THREE.Mesh(new THREE.CylinderGeometry(.12,.14,.05,16),brass);lp.add(bs);const st3=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.4,8),brass);st3.position.y=.22;lp.add(st3);
const sd=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,.36,20,1,true,-Math.PI/2,Math.PI),new THREE.MeshLambertMaterial({color:0x2e8a5a,side:THREE.DoubleSide,emissive:0x0a3a20}));sd.rotation.z=Math.PI/2;sd.position.set(0,.44,.05);lp.add(sd);
const bl=new THREE.Mesh(new THREE.SphereGeometry(.05,10,8),new THREE.MeshBasicMaterial({color:0xfff2c0}));bl.position.set(0,.38,.07);lp.add(bl);lp.position.set(-.75,CH+.04,CZ-.18);lp.traverse(m=>{if(m.isMesh)m.castShadow=false});outline(sd,1.06);g.add(lp);
props.lampGlow=glowS(0xffc870,.55,.6);props.lampGlow.position.set(-.75,CH+.4,CZ-.08);g.add(props.lampGlow)}
// Kassenbuch offen
{const lb=tex(512,340,(x,w,h)=>{x.fillStyle='#f4ead0';x.fillRect(0,0,w,h);x.strokeStyle='rgba(120,60,60,.6)';x.lineWidth=2;for(let y=40;y<h;y+=22){x.beginPath();x.moveTo(10,y);x.lineTo(w-10,y);x.stroke()}[70,200,300,440].forEach(a=>{x.strokeStyle='rgba(170,40,40,.6)';x.beginPath();x.moveTo(a,10);x.lineTo(a,h-10);x.stroke()});x.fillStyle='#1c2050';x.font='22px Pinyon';for(let y=58;y<h-20;y+=22)x.fillText(['Einnahme','Gebühr','Steuer','Zins','Miete'][Math.floor(rnd()*5)]+'   '+(10+Math.floor(rnd()*900))+',-',80,y);x.fillStyle=INK;x.fillRect(w/2-2,0,4,h)});
const bk=new THREE.Mesh(new THREE.BoxGeometry(.62,.03,.42),[M(0x3a2216),M(0x3a2216),M(0xffffff,{map:lb}),M(0x3a2216),M(0x3a2216),M(0x3a2216)]);add(g,bk,-1.85,CH+.055,CZ+.06,1.04);bk.rotation.y=-.12}
// Die Quittung (Schlüsselrequisite) und Feder
{const c=document.createElement('canvas');c.width=840;c.height=1120;props.rcC=c;props.rcX=c.getContext('2d');drawReceipt(props.rcX,840,1120,0);props.rcT=new THREE.CanvasTexture(c);props.rcT.encoding=THREE.sRGBEncoding;props.rcT.anisotropy=8;
const rc=new THREE.Mesh(new THREE.PlaneGeometry(.42,.56),new THREE.MeshLambertMaterial({map:props.rcT}));rc.rotation.x=-Math.PI/2;rc.rotation.z=.06;rc.position.set(.2,CH+.047,-.74);rc.receiveShadow=true;g.add(rc);props.rc=rc;
const sh3=new THREE.Mesh(new THREE.PlaneGeometry(.44,.58),new THREE.MeshBasicMaterial({color:0x2a1a30,transparent:true,opacity:.35}));sh3.rotation.x=-Math.PI/2;sh3.rotation.z=.06;sh3.position.set(.21,CH+.043,-.735);
// Arm mit Uniformärmel, Hand, Federhalter
const arm=new THREE.Group();const slv=new THREE.Mesh(new THREE.CylinderGeometry(.045,.055,.9,14),new THREE.MeshBasicMaterial({color:new THREE.Color(0x24345e).convertSRGBToLinear()}));slv.rotation.z=Math.PI/2;slv.position.x=.5;arm.add(slv);const cuff=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.08,14),new THREE.MeshBasicMaterial({color:new THREE.Color(0xb8302a).convertSRGBToLinear()}));cuff.rotation.z=Math.PI/2;cuff.position.x=.07;arm.add(cuff);
const hd=new THREE.Mesh(new THREE.SphereGeometry(.048,14,10),new THREE.MeshBasicMaterial({color:new THREE.Color(0x1b1f3b).convertSRGBToLinear()}));hd.scale.set(1,.8,1.1);arm.add(hd);const pen=new THREE.Mesh(new THREE.CylinderGeometry(.008,.011,.22,8),M(0x14141e));pen.rotation.z=.9;pen.position.set(-.07,-.05,0);arm.add(pen);
const nib=new THREE.Mesh(new THREE.ConeGeometry(.009,.04,6),M(0xd8b050));nib.rotation.z=Math.PI+.9;nib.position.set(-.155,-.115,0);arm.add(nib);
arm.traverse(m=>{if(m.isMesh)m.castShadow=true});outline(arm,1.08);arm.visible=false;g.add(arm);props.arm=arm}}
props.beamT=tex(64,256,(x,w,h)=>{for(let i=0;i<w;i++){const a=Math.pow(Math.sin(i/w*Math.PI),2);const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.25,`rgba(255,255,255,${a})`);gr.addColorStop(.7,`rgba(255,255,255,${a*.6})`);gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(i,0,1,h)}});
{const pm=new THREE.Group();const pot=new THREE.Mesh(new THREE.CylinderGeometry(.32,.24,.55,14),M(0x9a4a2a));pot.position.y=.28;pm.add(pot);const rimP=new THREE.Mesh(new THREE.TorusGeometry(.32,.04,6,16),M(0x7a3a22));rimP.rotation.x=Math.PI/2;rimP.position.y=.55;pm.add(rimP);
const lfT=tex(256,64,(x,w,h)=>{x.fillStyle='#3a7a3a';x.beginPath();x.moveTo(0,h/2);x.quadraticCurveTo(w/2,-4,w,h/2);x.quadraticCurveTo(w/2,h+4,0,h/2);x.fill();x.strokeStyle='#1b3a22';x.lineWidth=4;x.stroke();x.strokeStyle='rgba(200,240,150,.6)';x.lineWidth=2;for(let i=12;i<w-10;i+=10){x.beginPath();x.moveTo(i,h/2);x.lineTo(i+8,6);x.moveTo(i,h/2);x.lineTo(i+8,h-6);x.stroke()}x.strokeStyle='#2a5a2a';x.lineWidth=3;x.beginPath();x.moveTo(0,h/2);x.lineTo(w,h/2);x.stroke()});
for(let i=0;i<11;i++){const a=i/11*Math.PI*2,lf=new THREE.Mesh(new THREE.PlaneGeometry(1.3,.32).translate(.65,0,0),new THREE.MeshLambertMaterial({map:lfT,transparent:true,alphaTest:.3,side:THREE.DoubleSide}));lf.position.y=.9+rnd()*.5;lf.rotation.set(0,a,.35+rnd()*.5);lf.castShadow=true;pm.add(lf)}
const stem=new THREE.Mesh(new THREE.CylinderGeometry(.04,.06,.9,6),M(0x6a5030));stem.position.y=.9;pm.add(stem);outline(pot,1.04);pm.position.set(5.7,0,1.3);g.add(pm);props.palm=pm}

{const bn=new THREE.Group();const st=new THREE.Mesh(new THREE.BoxGeometry(.5,.08,2.2),M(0xffffff,{map:oakT([1,2])}));st.position.y=.48;bn.add(st);const bk=new THREE.Mesh(new THREE.BoxGeometry(.08,.6,2.2),M(0xffffff,{map:oakT([1,2])}));bk.position.set(.22,.85,0);bn.add(bk);[-1,1].forEach(s2=>{const lg=new THREE.Mesh(new THREE.BoxGeometry(.45,.46,.08),M(0x4a2a1a));lg.position.set(0,.23,s2*1.0);bn.add(lg)});
bn.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true});outline(bn,1.03);bn.position.set(6.05,0,-1.2);g.add(bn)}
// Lichtstrahlen aus den Fenstern
props.rays=[];WZ.forEach(([a,b],wi)=>{for(let k=0;k<3;k++){const r=new THREE.Mesh(new THREE.PlaneGeometry(1.1,7.5),new THREE.MeshBasicMaterial({map:props.beamT,color:0xffe2a8,transparent:true,opacity:.0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,side:THREE.DoubleSide}));r.userData.base=[X0+.1,sill+.8+k*.9,a+.35+k*.45];g.add(r);props.rays.push(r)}});
// Staub im Licht
props.dust=[];for(let i=0;i<60;i++){const d=glowS(0xfff0d0,.05+rnd()*.05,.8);g.add(d);props.dust.push(d)}
ov=$('fade').getContext('2d');buildChars()}
