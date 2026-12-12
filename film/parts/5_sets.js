// ===== Weitere Sets für Kapitel 1 =====
const RAYS={},DUST={},FXU={},DOCS={};
function wpT(base,mot,acc){return tex(256,256,(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);x.fillStyle=mot;
for(let r=0;r<2;r++)for(let c=0;c<2;c++){const cx=c*128+(r%2)*64+32,cy=r*128+64;x.beginPath();x.moveTo(cx,cy-40);x.lineTo(cx+26,cy);x.lineTo(cx,cy+40);x.lineTo(cx-26,cy);x.closePath();x.fill();x.fillStyle=acc||mot;x.beginPath();x.arc(cx,cy,7,0,7);x.fill();x.fillStyle=mot}
x.strokeStyle='rgba(0,0,0,.12)';x.lineWidth=3;for(let i=0;i<w;i+=64){x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke()}},[6,3])}
function brickT(rep,c){return tex(512,512,(x,w,h)=>{x.fillStyle='#e8d8c4';x.fillRect(0,0,w,h);for(let r=0;r<16;r++)for(let i=-1;i<9;i++){const bx=i*64+(r%2)*32,by=r*32;x.fillStyle=`hsl(${(c||10)+rnd()*8},${52+rnd()*14}%,${40+rnd()*12}%)`;x.fillRect(bx+3,by+3,58,26)}
x.fillStyle='rgba(255,230,200,.08)';for(let i=0;i<60;i++)x.fillRect(rnd()*w,rnd()*h,20,6)},rep)}
function stoneT(rep,b){return tex(512,512,(x,w,h)=>{x.fillStyle=b||'#d8ccb4';x.fillRect(0,0,w,h);for(let r=0;r<8;r++)for(let i=-1;i<5;i++){const bx=i*128+(r%2)*64,by=r*64;x.fillStyle=`rgba(${rnd()<.5?255:120},${rnd()<.5?240:100},${rnd()<.5?220:90},.12)`;x.fillRect(bx+3,by+3,122,58);x.strokeStyle='rgba(80,60,70,.35)';x.lineWidth=3;x.strokeRect(bx+2,by+2,124,60)}},rep)}
function gothWinT(night){return tex(256,512,(x,w,h)=>{x.fillStyle='#f2ead8';x.beginPath();x.moveTo(20,h-10);x.lineTo(20,170);x.quadraticCurveTo(20,30,128,14);x.quadraticCurveTo(236,30,236,170);x.lineTo(236,h-10);x.closePath();x.fill();x.lineWidth=10;x.strokeStyle=INK;x.stroke();
const g=x.createLinearGradient(0,40,0,h);g.addColorStop(0,night?'#ffd890':'#9cc8ec');g.addColorStop(.5,night?'#f0b060':'#4a6a9a');g.addColorStop(1,night?'#c07840':'#2a3a62');x.fillStyle=g;
x.beginPath();x.moveTo(44,h-30);x.lineTo(44,175);x.quadraticCurveTo(44,56,128,40);x.quadraticCurveTo(212,56,212,175);x.lineTo(212,h-30);x.closePath();x.fill();
x.fillStyle='#f2ead8';x.fillRect(122,50,12,h-80);x.fillRect(44,260,168,12);x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.moveTo(60,h-60);x.lineTo(100,140);x.lineTo(118,140);x.lineTo(78,h-60);x.fill()})}
function txtT(w,h,fn){return tex(w,h,(x)=>{x.textAlign='center';x.textBaseline='middle';fn(x,w,h)})}
function eagleD(x,cx,cy,s,col){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle=col||'#16161e';
x.beginPath();x.ellipse(0,0,26,46,0,0,7);x.fill();x.beginPath();x.arc(0,-56,17,0,7);x.fill();
for(const d of[-1,1]){x.beginPath();x.moveTo(d*16,-26);for(let i=0;i<6;i++){x.lineTo(d*(40+i*14),-58+i*16);x.lineTo(d*(30+i*12),-40+i*16)}x.lineTo(d*14,20);x.fill();x.beginPath();x.moveTo(d*8,40);x.lineTo(d*30,70);x.lineTo(d*14,70);x.lineTo(d*2,50);x.fill()}
x.beginPath();x.moveTo(-14,40);x.lineTo(0,82);x.lineTo(14,40);x.fill();x.fillStyle='#e8b830';x.beginPath();x.moveTo(12,-58);x.lineTo(30,-52);x.lineTo(14,-46);x.fill();x.restore()}
// Raum mit Fenstern in der linken Wand (Sonne kommt von links wie in der Stadtkasse)
window.ROOMS={};function room(k,o){ROOMS[k]=o;const g=new THREE.Group();g.position.x=OX[k];g.visible=false;S.add(g);G[k]=g;const {X0,X1,Z0,Z1,HH}=o;
const wM=M(0xffffff,{map:o.wall}),fl=new THREE.Mesh(new THREE.PlaneGeometry(X1-X0+8,Z1-Z0),M(0xffffff,{map:o.floor}));fl.rotation.x=-Math.PI/2;fl.position.set((X0+X1)/2+4,0,(Z0+Z1)/2);fl.receiveShadow=true;g.add(fl);
const wall=(w,h,d,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),wM);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;g.add(m);return m};
const D=o.door;if(D){wall(D[0]-X0,HH,.2,(X0+D[0])/2,HH/2,Z0-.1);wall(X1-D[1],HH,.2,(D[1]+X1)/2,HH/2,Z0-.1);wall(D[1]-D[0],HH-D[2],.2,(D[0]+D[1])/2,(HH+D[2])/2,Z0-.1)}else wall(X1-X0,HH,.2,(X0+X1)/2,HH/2,Z0-.1);
wall(.3,HH,Z1-Z0,X1+.15,HH/2,(Z0+Z1)/2);{const fw=new THREE.Mesh(new THREE.PlaneGeometry(X1-X0+.6,HH+.4),wM);fw.rotation.y=Math.PI;fw.position.set((X0+X1)/2,HH/2,Z1);fw.receiveShadow=true;g.add(fw);
if(D){const bd=new THREE.Mesh(new THREE.BoxGeometry(D[1]-D[0]+1.4,HH,3.2),new THREE.MeshLambertMaterial({map:o.wall,color:0x8a8a8a,side:THREE.BackSide}));bd.position.set((D[0]+D[1])/2,HH/2,Z0-1.8);g.add(bd)}}
const ce=new THREE.Mesh(new THREE.BoxGeometry(X1-X0+8,.2,Z1-Z0),M(o.ceil||0xf0e2c8));ce.position.set((X0+X1)/2+4,HH+.1,(Z0+Z1)/2);ce.castShadow=ce.receiveShadow=true;g.add(ce);
const sill=o.sill||1,top=o.top||HH-.8,W=o.win||[];let zc=Z0;const lw=(z0,z1,y0,y1)=>{if(z1-z0>.01&&y1-y0>.01){const m=wall(.3,y1-y0,z1-z0,X0-.15,(y0+y1)/2,(z0+z1)/2)}};
W.forEach(([a,b])=>{lw(zc,a,0,HH);lw(a,b,0,sill);lw(a,b,top,HH);zc=b});lw(zc,Z1,0,HH);
const fr=M(o.frame||0xf4ecd8),bx=(w,h,d,m,x,y,z,ol)=>add(g,new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m),x,y,z,ol);
W.forEach(([a,b])=>{const zm=(a+b)/2,wd=b-a;bx(.12,top-sill+.1,.1,fr,X0+.02,(sill+top)/2,a,1.06);bx(.12,top-sill+.1,.1,fr,X0+.02,(sill+top)/2,b,1.06);bx(.12,.1,wd,fr,X0+.02,top,zm,1.06);bx(.4,.08,wd+.3,fr,X0+.1,sill-.02,zm,1.04);
bx(.07,top-sill,.07,fr,X0+.02,(sill+top)/2,zm,1.08);bx(.07,.07,wd,fr,X0+.02,sill+(top-sill)*.62,zm,1.08);
if(o.curt)[a-.3,b+.3].forEach(cz=>{const c=new THREE.Mesh(new THREE.BoxGeometry(.18,top-sill+.6,.4),M(o.curt));c.position.set(X0+.2,(sill+top)/2+.2,cz);c.castShadow=true;outline(c,1.05);g.add(c)})});
if(o.wain){const wt=o.wain;[[X1-X0,(X0+X1)/2,Z0+.005,0],[Z1-Z0,X1-.005,(Z0+Z1)/2,-Math.PI/2],...((o.sill||1)>=1.15?[[Z1-Z0,X0+.005,(Z0+Z1)/2,Math.PI/2]]:[])].forEach(([L,x,z,ry])=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(L,1.1),M(0xffffff,{map:wt}));p.position.set(ry===0?x:x,.55,z);if(ry===0)p.position.x=x;p.rotation.y=ry;p.receiveShadow=true;g.add(p)});
bx(X1-X0,.08,.08,M(0x5a3a22),(X0+X1)/2,1.12,Z0+.03,1.02)}
const out=new THREE.Mesh(new THREE.PlaneGeometry(30,14),new THREE.MeshBasicMaterial({map:o.out||OUTT,fog:false}));out.rotation.y=Math.PI/2;out.position.set(X0-5,3.4,(Z0+Z1)/2);g.add(out);
// Lichtstrahlen und Staub in jedem Fenster
RAYS[k]=[];W.forEach(([a,b])=>{for(let i=0;i<3;i++){const r=new THREE.Mesh(new THREE.PlaneGeometry(1.0,7.5),new THREE.MeshBasicMaterial({map:props.beamT,color:o.ray||0xffe2a8,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,side:THREE.DoubleSide}));r.userData.base=[X0+.1,sill+.8+i*.9,a+.3+i*(b-a)*.3];g.add(r);RAYS[k].push(r)}});
DUST[k]=[];for(let i=0;i<40;i++){const d=glowS(0xfff0d0,.05+rnd()*.05,.8);g.add(d);DUST[k].push(d)}
return{g,bx,wall}}
let OUTT;
function buildSets(){RAYS.K=props.rays;DUST.K=props.dust;
OUTT=tex(1024,512,(x,w,h)=>{const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#8ec8f4');gr.addColorStop(.6,'#d8ecf8');gr.addColorStop(1,'#fff2d8');x.fillStyle=gr;x.fillRect(0,0,w,h);
[[0,220,'#c8a070'],[280,180,'#b8583a'],[560,240,'#d8c090'],[820,200,'#a85036']].forEach(([a,b,c])=>{x.fillStyle=c;x.fillRect(a,b,260,h-b);for(let r=b+40;r<h-60;r+=90)for(let cc=a+30;cc<a+230;cc+=70){x.fillStyle='#3a4a6a';x.fillRect(cc,r,40,60)}x.strokeStyle=INK;x.lineWidth=5;x.strokeRect(a,b,260,h-b)});
x.fillStyle='#4a7a3a';for(let i=0;i<30;i++){x.beginPath();x.arc(500+rnd()*300,150+rnd()*140,30+rnd()*36,0,7);x.fill()}});
const oak=M(0xffffff,{map:oakT([1,1],'#5a3220')}),oakL=M(0xffffff,{map:oakT([1,1],'#7a4a2a')}),brass=M(0xd8a840),paper=M(0xf6eedc),green=M(0x2e5a3e),ink=M(INKH);
// ---------- B: Amtszimmer des Bürgermeisters ----------
{const {g,bx}=room('B',{X0:-5,X1:5,Z0:-4,Z1:6,HH:4.6,wall:wpT('#7a2e34','#8e3a40','#d8a840'),floor:parquetT([4,4]),wain:wainT([4,1]),win:[[-2.8,-1.2],[.8,2.4]],curt:0x2e4a3a,top:3.8});
bx(2.6,.08,1.2,M(0x2a5a3a),0,.96,-2.5,1.02);bx(2.7,.9,1.25,oak,0,.46,-2.5,1.03);// Schreibtisch mit grüner Lederauflage
plane(g,.95,.24,signT(560,140,'BÜRGERMEISTER',{fs:50,sub:'LANGERHANS',bg:'#1c2440'}),0,1.13,-1.86,0,{alphaTest:0});bx(1,.06,.14,brass,0,1.0,-1.9,false);
{const st=new THREE.Mesh(new THREE.BoxGeometry(.98,.27,.03),brass);st.position.set(0,1.13,-1.88);g.add(st)}
bx(.5,.12,.3,brass,-.8,1.05,-2.6,1.05);[[-.92,.36],[-.7,.36]].forEach(([a])=>bx(.07,.09,.07,ink,a,1.15,-2.6,1.1));
for(let i=0;i<5;i++)bx(.42,.012,.3,paper,.75+rnd()*.06,1.01+i*.013,-2.45+rnd()*.05,false);
{const sh=new THREE.Mesh(new THREE.CylinderGeometry(.06,.24,.22,14,1,true),M(0x2a7a4a,{side:THREE.DoubleSide}));sh.position.set(1.05,1.42,-2.8);g.add(sh);outline(sh,1.06);bx(.03,.4,.03,brass,1.05,1.2,-2.8,1.1);
FXU.Bglow=glowS(0xffc870,.5,.55);FXU.Bglow.position.set(1.05,1.3,-2.75);g.add(FXU.Bglow)}
bx(.9,1.6,.7,M(0x6a1e24),0,.8,-3.5,1.04);bx(.9,.15,.7,oak,0,1.65,-3.5,1.04);// Lehnstuhl
// Bücherschrank rechts, Uhr, Urkunde
bx(.6,3.2,2.6,oak,4.65,1.6,-1.2,1.03);for(let r=0;r<5;r++)for(let i=0;i<9;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(.38,.44+rnd()*.12,.2),M([0x8a2a2a,0x2a4a7a,0x3a6a3a,0x7a5a2a][(i+r)%4]));b.position.set(4.45,.5+r*.6,-2.3+i*.26);g.add(b)}
plane(g,1.3,.95,txtT(520,380,(x,w,h)=>{x.fillStyle='#f4ead0';x.fillRect(0,0,w,h);x.strokeStyle='#b89030';x.lineWidth=18;x.strokeRect(9,9,w-18,h-18);x.fillStyle='#2a1a10';x.font='bold 40px '+serif;x.fillText('URKUNDE',w/2,80);x.font='24px '+serif;['Stadt Cöpenick','Magistrat'].forEach((s,i)=>x.fillText(s,w/2,150+i*50));eagleD(x,w/2,310,.5,'#3a2a20')}),-2.2,2.6,-3.88,0,{alphaTest:0});
{const ck=txtT(256,256,(x,w,h)=>{x.fillStyle='#f6eedc';x.beginPath();x.arc(128,128,120,0,7);x.fill();x.lineWidth=12;x.strokeStyle='#8a6a2a';x.stroke();x.fillStyle=INK;x.font='bold 26px '+serif;['XII','III','VI','IX'].forEach((s,i)=>x.fillText(s,128+88*Math.sin(i*Math.PI/2),128-88*Math.cos(i*Math.PI/2)))});plane(g,.7,.7,ck,2.4,3.0,-3.88,0,{alphaTest:0})}
{const fp=new THREE.Group();const pole=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,2.8,8),brass);pole.position.y=1.4;fp.add(pole);[0x16161e,0xf4f0e8,0xc8342a].forEach((c,i)=>{const f=new THREE.Mesh(new THREE.PlaneGeometry(.8,.25),M(c,{side:THREE.DoubleSide}));f.position.set(.42,2.55-i*.25,0);fp.add(f)});fp.position.set(-3.6,0,-3.4);fp.rotation.y=.4;g.add(fp)}
FXU.zw=new THREE.Group();{const rg=new THREE.TorusGeometry(.035,.006,6,16);[-1,1].forEach(d=>{const r=new THREE.Mesh(rg,ink);r.position.x=d*.045;FXU.zw.add(r)});g.add(FXU.zw);FXU.zw.visible=false}}
// ---------- T: Treppenhaus im Rathaus ----------
{const {g,bx}=room('T',{X0:-3,X1:4,Z0:-6,Z1:6,HH:7,wall:wpT('#c8904e','#b87c40','#8a5a2a'),floor:stoneT([4,4],'#c8b8a0'),wain:wainT([5,1]),win:[[-4.5,-2.5],[-.5,1.5]],sill:2.2,top:5.8,ray:0xffe8b0});
const stM=M(0xffffff,{map:stoneT([1,.3],'#d0c4ac')});for(let i=0;i<20;i++){bx(2.2,.18,.32,stM,-1.8,.09+i*.18,4-i*.32,1.01);bx(2.2,(i+1)*.18,.32,stM,-1.8,(i+1)*.09,4-i*.32,false)}
const rail=M(0x5a3420);for(let i=0;i<20;i+=2){bx(.05,.9,.05,rail,-.68,.18*i+.6,4-i*.32,1.1)}{const hr=new THREE.Mesh(new THREE.BoxGeometry(.09,.09,6.9),rail);hr.position.set(-.68,2.75,.95);hr.rotation.x=Math.atan2(.18,.32);g.add(hr);outline(hr,1.1)}
const rr=new THREE.Mesh(new THREE.PlaneGeometry(1.0,6.6),M(0x9a2a2a));rr.rotation.x=-Math.PI/2+Math.atan2(.18,.32);rr.position.set(-1.8,1.92,.95);g.add(rr)}
// ---------- J: Trödelladen ----------
{const {g,bx}=room('J',{X0:-4,X1:4,Z0:-3.5,Z1:5,HH:3.8,wall:wpT('#6a5a3a','#7a6a46','#a88a4a'),floor:tex(256,256,(x,w,h)=>{x.fillStyle='#6a4a2e';x.fillRect(0,0,w,h);for(let i=0;i<8;i++){x.fillStyle=`hsl(25,${30+rnd()*10}%,${24+rnd()*10}%)`;x.fillRect(i*32,0,30,h)}},[6,6]),win:[[-1.6,.4]],sill:.9,top:3.0,ray:0xffd890});
// Uniformrock am Haken mit Preiszettel
const coat=tex(512,900,(x,w,h)=>{x.lineJoin='round';x.fillStyle='#2e4272';x.beginPath();x.moveTo(170,60);x.lineTo(342,60);x.lineTo(460,140);x.lineTo(470,560);x.lineTo(410,560);x.lineTo(400,300);x.lineTo(410,860);x.lineTo(102,860);x.lineTo(112,300);x.lineTo(102,560);x.lineTo(42,560);x.lineTo(52,140);x.closePath();x.fill();x.lineWidth=12;x.strokeStyle=INK;x.stroke();
x.fillStyle='#c8342a';x.fillRect(180,50,152,40);x.strokeRect(180,50,152,40);x.fillRect(250,90,12,770);[[42,520],[410,520]].forEach(([a,b])=>x.fillRect(a,b,60,40));
x.fillStyle='#e8c060';for(let i=0;i<8;i++){[214,298].forEach(cx=>{x.beginPath();x.arc(cx,130+i*80,13,0,7);x.fill();x.lineWidth=4;x.stroke()})}
[[100,150],[412,150]].forEach(([a,b])=>{x.fillStyle='#d8d8e0';x.fillRect(a-46,b-24,92,40);x.strokeRect(a-46,b-24,92,40)});x.fillStyle='rgba(0,0,0,.18)';x.fillRect(102,600,308,30)});
const cp=plane(g,1.05,1.85,coat,.6,1.95,-3.3,0);cp.castShadow=true;bx(.06,.06,.25,brass,.6,2.92,-3.35,1.1);
plane(g,.36,.24,txtT(300,200,(x,w,h)=>{x.fillStyle='#f4e8c8';x.fillRect(0,0,w,h);x.strokeStyle=INK;x.lineWidth=8;x.strokeRect(4,4,w-8,h-8);x.fillStyle='#b8302a';x.font='bold 38px '+serif;x.fillText('GEBRAUCHT',w/2,70);x.fillStyle=INK;x.font='bold 54px '+serif;x.fillText('billig!',w/2,140)}),.95,1.55,-3.18,-.15,{alphaTest:0});
{const s=new THREE.Mesh(new THREE.CylinderGeometry(.004,.004,.3,4),ink);s.position.set(.85,1.8,-3.2);s.rotation.z=.6;g.add(s)}
// Krempel: Regale, Stiefel, Hüte, Uhren, Säbel, Koffer
bx(.5,2.8,3.6,oak,-3.7,1.4,-1.4,1.03);for(let r=0;r<4;r++)for(let i=0;i<6;i++){const o=new THREE.Mesh(i%3?new THREE.CylinderGeometry(.12,.16,.32,10):new THREE.BoxGeometry(.3,.26,.3),M([0x9a5a2a,0x5a6a8a,0xc8a050,0x6a2a2a,0x3a5a3a][(i+r*2)%5]));o.position.set(-3.55,.7+r*.68,-3+i*.55);o.castShadow=true;outline(o,1.06);g.add(o)}
bx(3.2,.9,.8,oakL,2.4,.45,-2.9,1.03);[[1.4,0x1c1c24],[1.9,0x5a3a22],[2.5,0x2a2a3a]].forEach(([x0,c])=>{const h=new THREE.Mesh(new THREE.CylinderGeometry(.15,.17,.22,14),M(c));h.position.set(x0,1.02,-2.8);g.add(h);outline(h,1.06);const b=new THREE.Mesh(new THREE.CylinderGeometry(.26,.26,.02,16),M(c));b.position.set(x0,.92,-2.8);g.add(b)});
[[3.1,0],[3.35,.1]].forEach(([x0,z0])=>{bx(.14,.5,.18,M(0x1c1c22),x0,.25,-1.6+z0,1.08);bx(.14,.1,.32,M(0x1c1c22),x0,.05,-1.52+z0,1.08)});
{const sb=new THREE.Mesh(new THREE.BoxGeometry(.04,1.1,.06),M(0xd8d8e0));sb.position.set(-.5,2.1,-3.3);sb.rotation.z=.35;g.add(sb);outline(sb,1.15);bx(.16,.05,.1,brass,-.68,1.6,-3.3,1.1)}
{const ck=txtT(256,256,(x,w,h)=>{x.fillStyle='#f6eedc';x.beginPath();x.arc(128,128,110,0,7);x.fill();x.lineWidth=16;x.strokeStyle='#5a3a22';x.stroke();x.lineWidth=8;x.strokeStyle=INK;x.beginPath();x.moveTo(128,128);x.lineTo(128,50);x.moveTo(128,128);x.lineTo(180,150);x.stroke()});plane(g,.45,.45,ck,-1.8,2.6,-3.38,0,{alphaTest:0});plane(g,.35,.35,ck,-1.2,2.2,-3.38,0,{alphaTest:0})}
bx(1.2,.5,.7,M(0x7a4a2a),2.6,.25,.8,1.04);bx(1.1,.4,.6,M(0x4a5a3a),2.6,.7,.8,1.04);
plane(g,1.2,.3,signT(480,120,'TRÖDEL · ANKAUF',{fs:44,bg:'#3a2214'}),-1.6,3.3,-3.38,0,{alphaTest:0});
FXU.Jglow=glowS(0xffc070,.7,.5);FXU.Jglow.position.set(2.2,2.6,-2.4);g.add(FXU.Jglow)}
// ---------- P: Porträt an dunkler Wand ----------
{const g=new THREE.Group();g.position.x=OX.P;g.visible=false;S.add(g);G.P=g;
const w=new THREE.Mesh(new THREE.PlaneGeometry(14,8),M(0xffffff,{map:wpT('#24463a','#2e5446','#8a7a3a')}));w.position.set(0,3,-.05);w.receiveShadow=true;g.add(w);
const fl=new THREE.Mesh(new THREE.PlaneGeometry(14,6),M(0xffffff,{map:parquetT([3,2])}));fl.rotation.x=-Math.PI/2;fl.position.set(0,0,3);g.add(fl);
const c=CM.VO,hd=c.hf.image,fc=FC.smug.image,fe=c.fe?c.fe.material.map.image:null,bd=BT.VO[Object.keys(BT.VO)[0]].image;
const pt=tex(600,760,(x,w,h)=>{x.fillStyle='#e8d6b0';x.fillRect(0,0,w,h);const gr=x.createRadialGradient(300,300,40,300,330,420);gr.addColorStop(0,'rgba(255,240,210,.7)');gr.addColorStop(1,'rgba(110,70,30,.65)');x.fillStyle=gr;x.fillRect(0,0,w,h);
const Wd=470,X=65,Y=70,k=Wd/1024;x.filter='sepia(.85) contrast(1.05)';x.drawImage(bd,X,Y+(862-930)*k,Wd,2*Wd);x.drawImage(hd,X,Y,Wd,Wd);const fs=700*k,fx=X+512*k-fs/2,fy=Y+570*k-fs/2;x.drawImage(fc,fx,fy,fs,fs);if(fe)x.drawImage(fe,fx,fy,fs,fs);x.filter='none';
x.strokeStyle='#c8a040';x.lineWidth=50;x.strokeRect(25,25,w-50,h-50);x.strokeStyle='#8a6420';x.lineWidth=10;x.strokeRect(50,50,w-100,h-100);x.strokeStyle=INK;x.lineWidth=8;x.strokeRect(4,4,w-8,h-8)});
const pm=plane(g,1.5,1.9,pt,0,2.4,0,0,{alphaTest:0});pm.castShadow=true;
plane(g,1.2,.3,txtT(480,120,(x,w,h)=>{x.fillStyle='#c8a040';x.fillRect(0,0,w,h);x.strokeStyle='#7a5a20';x.lineWidth=8;x.strokeRect(4,4,w-8,h-8);x.fillStyle='#2a1a0a';x.font='bold 40px '+serif;x.fillText('WILHELM VOIGT',w/2,44);x.font='bold 32px '+serif;x.fillText('1849 – 1922',w/2,88)}),0,1.15,.01,0,{alphaTest:0});
FXU.Pglow=glowS(0xffe0a0,3.2,.35);FXU.Pglow.position.set(0,2.6,.3);g.add(FXU.Pglow);
RAYS.P=[];DUST.P=[];for(let i=0;i<30;i++){const d=glowS(0xfff0d0,.04+rnd()*.04,.7);g.add(d);DUST.P.push(d)}}
// ---------- A: Rathaus Köpenick mit Platz ----------
{const g=new THREE.Group();g.position.x=OX.A;g.visible=false;S.add(g);G.A=g;const bx=(w,h,d,m,x,y,z,ol)=>add(g,new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m),x,y,z,ol);
const pv=new THREE.Mesh(new THREE.PlaneGeometry(140,90),M(0xffffff,{map:paveT([40,26])}));pv.rotation.x=-Math.PI/2;pv.position.set(0,0,20);pv.receiveShadow=true;g.add(pv);
const bk=M(0xffffff,{map:brickT([8,4])}),bkT=M(0xffffff,{map:brickT([2,8])}),wh=M(0xf2ead8),slate=M(0x3a5a62),dk=M(0x2a2a36);
bx(34,14,10,bk,0,7,-5,1.003);bx(34.4,.5,10.4,wh,0,1.2,-5,false);bx(34.4,.4,10.4,wh,0,14,-5,false);
{const r=new THREE.Mesh(new THREE.BoxGeometry(34.4,7.1,7.1),M(0x4a4e62));r.rotation.x=Math.PI/4;r.position.set(0,14,-5);r.castShadow=true;g.add(r);outline(r,1.01)}
const gw=gothWinT();for(let f=0;f<3;f++)for(let i=0;i<12;i++){const xx=-15+i*2.6;if(Math.abs(xx)<2.2&&f===0)continue;plane(g,1.1,2.3,gw,xx,2.8+f*3.8,.02,0,{alphaTest:.5})}
// Schaugiebel über dem Portal, gestuft
for(let i=0;i<6;i++){const w=10-i*1.6;bx(w,1.5,1.2,bk,0,14.75+i*1.5,-.4,1.01);bx(w+.3,.25,1.4,wh,0,15.5+i*1.5,-.4,false);if(i<5)[-1,1].forEach(d=>{const p=new THREE.Mesh(new THREE.ConeGeometry(.25,1.1,4),wh);p.position.set(d*(w/2-.1),16.1+i*1.5,-.4);g.add(p)})}
for(let i=0;i<3;i++)plane(g,1.0,2.0,txtT(128,256,(x,w,h)=>{x.fillStyle='#f2ead8';x.beginPath();x.moveTo(8,h);x.lineTo(8,70);x.quadraticCurveTo(8,6,64,4);x.quadraticCurveTo(120,6,120,70);x.lineTo(120,h);x.fill();x.strokeStyle=INK;x.lineWidth=6;x.stroke()}),-2.2+i*2.2,16.5,.22,0,{alphaTest:.5});
// Portal mit Spitzbogen und Treppe
bx(4.4,5.6,1.2,M(0xffffff,{map:stoneT([1,1])}),0,2.8,.3,1.01);plane(g,2.6,4.2,txtT(256,420,(x,w,h)=>{x.fillStyle='#4a2a18';x.beginPath();x.moveTo(0,h);x.lineTo(0,120);x.quadraticCurveTo(0,0,128,0);x.quadraticCurveTo(256,0,256,120);x.lineTo(256,h);x.fill();x.strokeStyle='#2a160c';x.lineWidth=8;for(let i=1;i<6;i++){x.beginPath();x.moveTo(i*43,40);x.lineTo(i*43,h);x.stroke()}x.fillStyle='#d8a840';x.beginPath();x.arc(110,260,10,0,7);x.arc(146,260,10,0,7);x.fill()}),0,2.6,.92,0,{alphaTest:.5});
for(let i=0;i<3;i++)bx(6-i*.6,.18,.5,M(0xc8bca8),0,.09+i*.18,1.9-i*.4,1.02);
plane(g,3.6,.6,signT(720,120,'RATHAUS',{fs:76,bg:'#f2ead8',fg:'#7a2a1a',rim:'#7a2a1a'}),0,6.05,.92,0,{alphaTest:0});
// Turm an der Ecke, mit Uhr und Spitzhelm
bx(6,30,6,bkT,-15,15,-2,1.005);for(let i=0;i<4;i++)plane(g,1.0,2.4,gw,-15,18+i*0,1.02+0,0,{alphaTest:.5});bx(6.6,.5,6.6,wh,-15,30,-2,false);
const ck=txtT(256,256,(x,w,h)=>{x.fillStyle='#f6eedc';x.beginPath();x.arc(128,128,120,0,7);x.fill();x.lineWidth=14;x.strokeStyle='#c8a040';x.stroke();x.fillStyle=INK;for(let i=0;i<12;i++){x.save();x.translate(128,128);x.rotate(i*Math.PI/6);x.fillRect(-4,-108,8,20);x.restore()}x.lineWidth=10;x.strokeStyle=INK;x.beginPath();x.moveTo(128,128);x.lineTo(128,48);x.moveTo(128,128);x.lineTo(188,140);x.stroke()});
plane(g,3.2,3.2,ck,-15,25,1.03,0,{alphaTest:.3});
{const sp=new THREE.Mesh(new THREE.ConeGeometry(4.6,14,4),slate);sp.rotation.y=Math.PI/4;sp.position.set(-15,37.2,-2);sp.castShadow=true;g.add(sp);outline(sp,1.01);[[-17.6,.6],[-12.4,.6]].forEach(([x0,z0])=>{const t=new THREE.Mesh(new THREE.ConeGeometry(.7,4,8),slate);t.position.set(x0,32.2,z0);g.add(t);outline(t,1.03)});
const ft=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,2.5,6),M(0xd8a840));ft.position.set(-15,45.4,-2);g.add(ft)}
// Nachbarhäuser, Laternen, Bäume, Wolken
[[-30,0xd8c090,11],[26,0xc8a070,12],[36,0xb8583a,10]].forEach(([x0,c,h])=>{bx(12,h,10,M(0xffffff,{map:facadeT('#'+c.toString(16),'#3a5a7a',1)}),x0,h/2,-4,1.004);const r=new THREE.Mesh(new THREE.CylinderGeometry(.1,6.5,4,4),M(0x9a4a3a));r.rotation.y=Math.PI/4;r.scale.set(1.3,1,1.1);r.position.set(x0,h+2,-4);g.add(r)});
const lamp=(x0,z0)=>{bx(.14,4.2,.14,dk,x0,2.1,z0,1.08);const l=new THREE.Mesh(new THREE.CylinderGeometry(.3,.18,.6,6),M(0xf6e8b0,{emissive:0x806030}));l.position.set(x0,4.4,z0);g.add(l);outline(l,1.08);const c=new THREE.Mesh(new THREE.ConeGeometry(.38,.3,6),dk);c.position.set(x0,4.85,z0);g.add(c)};
[[-7,5],[7,5],[-7,16],[9,16]].forEach(([a,b])=>lamp(a,b));
const tree=(x0,z0,s)=>{bx(.5*s,4*s,.5*s,M(0x6a4a30),x0,2*s,z0,1.06);[[0,5.2,0,2.4],[1.2,4.6,.4,1.7],[-1.1,4.7,-.3,1.8],[.2,6.3,0,1.6]].forEach(([a,b,c,r])=>{const m=new THREE.Mesh(new THREE.IcosahedronGeometry(r*s,1),M([0x4a8a3a,0x5a9a44,0x3a7a34][Math.floor(rnd()*3)]));m.position.set(x0+a*s,b*s,z0+c*s);m.castShadow=true;outline(m,1.04);g.add(m)})};
tree(-22,8,1.1);tree(21,9,1.0);tree(-12,24,.9);
const cT=cloudT();for(let i=0;i<6;i++){const c=new THREE.Mesh(new THREE.PlaneGeometry(26,11),new THREE.MeshBasicMaterial({map:cT,transparent:true,depthWrite:false,fog:false}));c.position.set(-60+i*24,46+rnd()*12,-60-rnd()*20);g.add(c);(FXU.cl=FXU.cl||[]).push(c)}
RAYS.A=[];DUST.A=[]}
// ---------- E: Behördenportal mit Reichsadler ----------
{const g=new THREE.Group();g.position.x=OX.E;g.visible=false;S.add(g);G.E=g;const bx=(w,h,d,m,x,y,z,ol)=>add(g,new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m),x,y,z,ol);
const pv=new THREE.Mesh(new THREE.PlaneGeometry(80,60),M(0xffffff,{map:paveT([24,18])}));pv.rotation.x=-Math.PI/2;pv.position.set(0,0,20);pv.receiveShadow=true;g.add(pv);
const st=M(0xffffff,{map:stoneT([6,4],'#c8a878')}),wh=M(0xe0d0b0);bx(40,18,8,st,0,9,-4,1.003);bx(40.4,.8,8.4,wh,0,17.6,-4,false);
for(let i=0;i<6;i++){const c=new THREE.Mesh(new THREE.CylinderGeometry(.45,.5,9,16),wh);c.position.set(-5+i*2,4.5,1.2);c.castShadow=true;outline(c,1.03);g.add(c)}
bx(12,1.2,2.4,wh,0,9.6,.8,1.01);{const p=new THREE.Mesh(new THREE.CylinderGeometry(.1,6.6,2.6,3),wh);p.rotation.z=Math.PI/2;p.rotation.y=Math.PI/2;p.scale.set(1,1,.4);p.position.set(0,11.5,.8);g.add(p);outline(p,1.02)}
const eg=txtT(512,512,(x,w,h)=>{x.fillStyle='#e8c040';x.beginPath();x.moveTo(80,40);x.lineTo(432,40);x.lineTo(432,260);x.quadraticCurveTo(432,450,256,500);x.quadraticCurveTo(80,450,80,260);x.closePath();x.fill();x.lineWidth=16;x.strokeStyle=INK;x.stroke();eagleD(x,256,270,2.1,'#16161e')});
plane(g,3.0,3.0,eg,0,13.2,1.95,0,{alphaTest:.3});
for(let f=0;f<2;f++)for(let i=0;i<8;i++){const xx=-17+i*4.8;if(Math.abs(xx)<7)continue;plane(g,1.6,2.6,gothWinT(),xx,4+f*6.5,.02,0,{alphaTest:.5})}
plane(g,7,.8,signT(840,96,'KÖNIGLICHES AMT',{fs:60,bg:'#ece4d0',fg:'#2a2a3a',rim:'#2a2a3a'}),0,10.3,2.02,0,{alphaTest:0});
bx(5,4.5,.3,M(0x3a2418),0,2.25,-.05,false);
FXU.fl=[];[-8,8].forEach(x0=>{bx(.12,9,.12,M(0xd8d8e0),x0,4.5,2.8,1.1);const geo=new THREE.PlaneGeometry(3,1.8,12,1);const tx=txtT(300,180,(x,w,h)=>{['#16161e','#f4f0e8','#c8342a'].forEach((c,i)=>{x.fillStyle=c;x.fillRect(0,i*60,w,60)})});const f=new THREE.Mesh(geo,M(0xffffff,{map:tx,side:THREE.DoubleSide}));f.position.set(x0+1.55,7.9,2.8);f.castShadow=true;g.add(f);f.userData.p0=geo.attributes.position.array.slice();FXU.fl.push(f)});
const cT=cloudT();for(let i=0;i<5;i++){const c=new THREE.Mesh(new THREE.PlaneGeometry(26,11),new THREE.MeshBasicMaterial({map:cT,transparent:true,depthWrite:false,fog:false}));c.position.set(-50+i*24,40+rnd()*10,-50);g.add(c)}
RAYS.E=[];DUST.E=[]}
// ---------- I: Amtsstube im Lampenlicht ----------
{const {g,bx}=room('I',{X0:-4,X1:4,Z0:-3.5,Z1:5,HH:4,wall:wpT('#5a6a5a','#66786a','#8a9a7a'),floor:parquetT([3,3]),wain:wainT([3,1]),win:[[-1.4,.4]],sill:1.4,top:3.3,ray:0xd8e0ff,curt:0x3a3a4a});
bx(2.6,.08,1.2,M(0x2a3a2a),0,.96,-2.3,1.02);bx(2.7,.9,1.25,oak,0,.46,-2.3,1.03);
FXU.form=tex(800,1100,(x,w,h)=>{x.fillStyle='#f4ecd6';x.fillRect(0,0,w,h);x.textAlign='center';x.fillStyle='#1c1c2a';eagleD(x,w/2,110,.9,'#1c1c2a');x.font='bold 38px '+serif;x.fillText('Königlich Preußisches',w/2,230);x.fillText('Polizei-Präsidium',w/2,280);x.font='26px '+serif;x.fillText('Abteilung IV · Meldewesen',w/2,330);
x.textAlign='left';x.font='28px '+serif;['Name:','Stand:','Geboren:','Wohnung:','Vorstrafen:'].forEach((s,i)=>{x.fillText(s,90,430+i*90);x.strokeStyle='#6a6a7a';x.lineWidth=2;x.beginPath();x.moveTo(280,436+i*90);x.lineTo(720,436+i*90);x.stroke()});
x.fillStyle='#1c2050';x.font='38px Pinyon';x.fillText('Voigt, Friedrich Wilhelm',300,425);x.fillText('Schuhmacher',300,515);x.fillText('13. Febr. 1849, Tilsit',300,605);x.fillText('—',300,695);x.fillText('ja',300,785);
x.save();x.translate(560,960);x.rotate(-.2);x.strokeStyle='rgba(190,30,40,.85)';x.lineWidth=10;x.strokeRect(-200,-55,400,110);x.fillStyle='rgba(190,30,40,.85)';x.font='bold 64px '+serif;x.textAlign='center';x.fillText('ABGELEHNT',0,22);x.restore()});
DOCS.meld=FXU.form;FXU.formM=new THREE.Mesh(new THREE.PlaneGeometry(.42,.58),M(0xffffff,{map:FXU.form}));FXU.formM.rotation.x=-Math.PI/2;FXU.formM.position.set(.1,1.015,-2.1);FXU.formM.receiveShadow=true;g.add(FXU.formM);
for(let i=0;i<6;i++)bx(.42,.012,.3,paper,-.85+rnd()*.06,1.01+i*.013,-2.3,false);bx(.25,.04,.18,M(0x3a2a6a),.75,1.02,-2.05,false);
// Stempel mit Holzgriff
FXU.stamp=new THREE.Group();{const b=new THREE.Mesh(new THREE.BoxGeometry(.14,.05,.09),M(0x2a2a2a));FXU.stamp.add(b);const n=new THREE.Mesh(new THREE.CylinderGeometry(.025,.03,.12,10),oakL);n.position.y=.08;FXU.stamp.add(n);const k=new THREE.Mesh(new THREE.SphereGeometry(.045,12,8),oakL);k.position.y=.16;FXU.stamp.add(k);outline(FXU.stamp,1.08);FXU.stamp.traverse(m=>{if(m.isMesh)m.castShadow=true})}
FXU.stamp.position.set(.42,1.05,-2.0);g.add(FXU.stamp);
// Gewehr im Vordergrund, an den Tisch gelehnt
FXU.gun=new THREE.Group();{const st=new THREE.Mesh(new THREE.BoxGeometry(.09,.5,.05),M(0x6a3a1e));st.position.y=.25;FXU.gun.add(st);const bl=new THREE.Mesh(new THREE.CylinderGeometry(.018,.02,1.0,8),M(0x2a2a34));bl.position.y=.95;FXU.gun.add(bl);const fs=new THREE.Mesh(new THREE.BoxGeometry(.06,.55,.045),M(0x7a4626));fs.position.y=.72;FXU.gun.add(fs);
const by=new THREE.Mesh(new THREE.ConeGeometry(.012,.3,4),M(0xd8d8e0));by.position.y=1.6;FXU.gun.add(by);const ring=new THREE.Mesh(new THREE.BoxGeometry(.07,.03,.06),brass);ring.position.y=.62;FXU.gun.add(ring);const bo=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.1,6),M(0x9a9aa8));bo.position.set(.05,.52,0);bo.rotation.z=Math.PI/2;FXU.gun.add(bo);const kn=new THREE.Mesh(new THREE.SphereGeometry(.02,8,6),M(0x9a9aa8));kn.position.set(.1,.52,0);FXU.gun.add(kn);const tg=new THREE.Mesh(new THREE.TorusGeometry(.03,.006,6,12,Math.PI),M(0x2a2a34));tg.position.set(-.05,.46,0);tg.rotation.z=Math.PI/2;FXU.gun.add(tg);outline(FXU.gun,1.1);FXU.gun.traverse(m=>{if(m.isMesh)m.castShadow=true})}
FXU.gun.position.set(-.98,1.035,-1.78);FXU.gun.rotation.set(Math.PI/2,0,-Math.PI/2+.08);g.add(FXU.gun);
{const sh=new THREE.Mesh(new THREE.CylinderGeometry(.06,.24,.22,14,1,true),M(0x2a7a4a,{side:THREE.DoubleSide}));sh.position.set(-.3,1.45,-2.6);g.add(sh);outline(sh,1.06);bx(.03,.45,.03,brass,-.3,1.22,-2.6,1.1);FXU.Iglow=glowS(0xffc070,.7,.65);FXU.Iglow.position.set(-.3,1.32,-2.55);g.add(FXU.Iglow)}
plane(g,1.2,.3,signT(480,120,'MELDESTELLE',{fs:52}),0,2.9,-3.38,0,{alphaTest:0});
{const ck=txtT(256,256,(x,w,h)=>{x.fillStyle='#f6eedc';x.beginPath();x.arc(128,128,110,0,7);x.fill();x.lineWidth=14;x.strokeStyle='#5a3a22';x.stroke();x.lineWidth=8;x.strokeStyle=INK;x.beginPath();x.moveTo(128,128);x.lineTo(128,48);x.moveTo(128,128);x.lineTo(60,128);x.stroke()});plane(g,.6,.6,ck,2.4,2.8,-3.38,0,{alphaTest:0})}
bx(.6,2.4,2.2,oak,3.65,1.2,-1.5,1.03);for(let r=0;r<4;r++)for(let i=0;i<7;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(.36,.4,.24),M([0x8a7a5a,0x6a5a3a,0x9a8a6a][(i+r)%3]));b.position.set(3.45,.4+r*.55,-2.4+i*.28);g.add(b)}}
}
