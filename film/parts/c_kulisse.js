// ---------- Kulisse für alle Außen-Sets ----------
// Füllt die leere Welt um die Außen-Sets: Boden bis zum Horizont, ferne Häuser, Türme und Schornsteine,
// Baumreihen, Wolken, Rauch, Vögel, Straßendetails und Passanten im Hintergrund.
// Ein Kamera-Wächter entfernt danach jedes neue Objekt, das in irgendeiner Einstellung die Kamera
// berührt oder zwischen Kamera und Blickziel steht; Passanten fliegen aus Einstellungen, in denen sie stören.

Object.assign(SPEC,{
 X1:{S:.72,c:['#6a5a4a','#54483a','#3a3028'],hat:'flat',hc:'#3a3028',col:'shirt'},
 X2:{S:.7,c:['#8a4a5a','#743a4a','#562a38'],hat:'bun',hc:'#5a3a22',dress:1},
 X3:{S:.74,c:['#4a5a6a','#3a4858','#283440'],hat:'bowler',hc:'#1e1e24',col:'tie',tie:'#8a2a2a',stache:1,mc:'#4a3020'},
 X4:{S:.68,c:['#5a7a5a','#486448','#344a34'],hat:'scarf',hc:'#a85a3a',dress:1},
 X5:{S:.73,c:['#7a6a5a','#64564a','#4a3e34'],hat:'tophat',hc:'#1e1e24',col:'tie',tie:'#3a3a5a'},
 X6:{S:.66,c:['#4a4a6a','#3a3a56','#2a2a40'],hat:'cap',hc:'#2a2a40',col:'shirt'},
 X7:{S:.7,c:['#a8784a','#8a6238','#6a4a2a'],hat:'boater',hc:'#e8d8a0',dress:1},
 X8:{S:.75,c:['#5a5a5a','#484848','#343434'],hat:'fedora',hc:'#2a2a2a',col:'tie',tie:'#6a4a2a',stache:1,mc:'#8a8a8a'}});
['X1','X2','X3','X4','X5','X6','X7','X8'].forEach(id=>{PT[id]=[[0,'walk']]});

window.KOUT={A:1,E:1,ST:1,R:1,L:1,BF:1,Y:1,PH:1,SR:1,SP:1,NWA:1,LX:1};
(window.SETB=window.SETB||[]).push(()=>{
['X1','X2','X3','X4','X5','X6','X7','X8'].forEach((id,i)=>{FT[id]=[[0,['neutral','happy','neutral','focus'][i%4]]]});
let sd=987654;const R=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};   // eigener Zufall: Kulisse bleibt bei jedem Lauf gleich
const pick=a=>a[Math.floor(R()*a.length)];
const KUL={},FX={};const reg=(k,o,ng)=>{o.userData.kul=1;if(ng)o.userData.noGuard=1;G[k].add(o);(KUL[k]=KUL[k]||[]).push(o);return o};
const mesh=(geo,mat,x,y,z)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);return m};
const fC={};const fac=(c,night)=>{const k=c+(night?'n':'');return fC[k]=fC[k]||facadeT(c,pick(['#3a5a7a','#4a6a4a','#6a3a2a','#3a4a6a']),1,night)};
const noiseT=(c1,c2,rep)=>{const t=tex(256,256,(x,w,h)=>{x.fillStyle=c1;x.fillRect(0,0,w,h);for(let i=0;i<900;i++){x.fillStyle=i%2?c2:c1;x.globalAlpha=.25+R()*.35;x.fillRect(R()*w,R()*h,3+R()*10,2+R()*6)}x.globalAlpha=1});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);return t};
const cloudTex=cloudT();

// --- Bausteine ---
// Haus: Kasten mit Fassade und Satteldach oder Walmdach, optional Schornstein mit Rauch
function house(k,x,z,w,h,d,o={}){const g=new THREE.Group();const c=o.col||pick(['#d8c090','#c8a070','#e0d0b0','#b8583a','#d0b898','#a8b8a0','#d8b0a0','#c0a888','#e8dcc8','#c89878']);
 const b=mesh(new THREE.BoxGeometry(w,h,d),o.plain?M(o.plain):M(0xffffff,{map:fac(c,o.night)}),0,h/2,0);g.add(b);
 const rc=o.roof||pick([0x9a4a3a,0x8a3a30,0x5a5a6a,0x7a4a3a,0x4a5a62]);
 if(o.gable){const r=new THREE.Mesh(new THREE.BoxGeometry(w*1.02,d*.72,d*.72),M(rc));r.rotation.x=Math.PI/4;r.position.y=h;g.add(r)}
 else{const r=new THREE.Mesh(new THREE.CylinderGeometry(.1,Math.max(w,d)*.72,Math.min(w,d)*.45,4),M(rc));r.rotation.y=Math.PI/4;r.scale.set(w/Math.max(w,d),1,d/Math.max(w,d));r.position.y=h+Math.min(w,d)*.22;g.add(r)}
 if(o.snow){const s=mesh(new THREE.BoxGeometry(w*1.04,.5,d*1.04),M(0xf4f8ff),0,h+.25,0);g.add(s)}
 g.position.set(x,0,z);g.rotation.y=o.ry||0;outline(g,1.01);reg(k,g);
 if(o.chim){const cx=(R()-.5)*w*.5,ch=mesh(new THREE.BoxGeometry(.9,3,.9),M(0x7a4a3a),cx,h+2,0);g.add(ch);outline(ch,1.04);smoke(k,g,cx,h+3.6,0)}
 return g}
// Kirche: Schiff plus Turm mit Spitzhelm
function church(k,x,z,s,o={}){const g=new THREE.Group();const st=M(0xffffff,{map:fac(o.col||'#d8ccb4')});
 g.add(mesh(new THREE.BoxGeometry(8*s,9*s,16*s),st,0,4.5*s,4*s));{const r=new THREE.Mesh(new THREE.BoxGeometry(6*s,6*s,16.4*s),M(0x5a5a6a));r.rotation.z=Math.PI/4;r.position.set(0,9*s,4*s);g.add(r)}
 g.add(mesh(new THREE.BoxGeometry(5*s,22*s,5*s),st,0,11*s,-5*s));
 const sp=mesh(new THREE.ConeGeometry(3.6*s,12*s,o.round?12:4),M(o.helm||0x3a6a62),0,28*s,-5*s);if(!o.round)sp.rotation.y=Math.PI/4;g.add(sp);
 g.add(mesh(new THREE.CylinderGeometry(.08*s,.08*s,2.4*s,6),M(0xd8a840),0,35*s,-5*s));
 g.position.set(x,0,z);g.rotation.y=o.ry||0;outline(g,1.01);reg(k,g);return g}
// Kuppelbau (Berlin): Kasten, Trommel, Kuppel, Laterne
function dome(k,x,z,s){const g=new THREE.Group();const st=M(0xffffff,{map:fac('#d8ccb0')});
 g.add(mesh(new THREE.BoxGeometry(24*s,14*s,20*s),st,0,7*s,0));g.add(mesh(new THREE.CylinderGeometry(6*s,6*s,6*s,16),M(0xd8ccb0),0,17*s,0));
 const d=mesh(new THREE.SphereGeometry(6.4*s,16,10,0,Math.PI*2,0,Math.PI/2),M(0x4a8a7a),0,20*s,0);g.add(d);g.add(mesh(new THREE.CylinderGeometry(1*s,1.2*s,3*s,8),M(0x4a8a7a),0,27.5*s,0));
 [-10,10].forEach(a=>{g.add(mesh(new THREE.CylinderGeometry(1.6*s,1.6*s,5*s,10),M(0xd8ccb0),a*s,16.5*s,-8*s));g.add(mesh(new THREE.SphereGeometry(1.7*s,10,6,0,Math.PI*2,0,Math.PI/2),M(0x4a8a7a),a*s,19*s,-8*s))});
 g.position.set(x,0,z);outline(g,1.01);reg(k,g);return g}
// Fabrikschornstein mit Rauch
function stack(k,x,z,h){const g=new THREE.Group();g.add(mesh(new THREE.CylinderGeometry(.9,1.5,h,10),M(0xffffff,{map:brickT([2,8])}),0,h/2,0));g.add(mesh(new THREE.BoxGeometry(10,7,8),M(0xffffff,{map:brickT([4,2])}),4,3.5,3));
 g.position.set(x,0,z);outline(g,1.02);reg(k,g);smoke(k,g,0,h+.6,0,1.6);return g}
// Baum: Stamm und Kronenkugeln, Herbstfarben oder Schnee möglich
function tree(k,x,z,s,o={}){const g=new THREE.Group();g.add(mesh(new THREE.BoxGeometry(.5*s,4*s,.5*s),M(0x6a4a30),0,2*s,0));
 const pal=o.pal||[0x4a8a3a,0x5a9a44,0x3a7a34,0x6aa04a];[[0,5.2,0,2.4],[1.2,4.6,.4,1.7],[-1.1,4.7,-.3,1.8],[.2,6.3,0,1.6]].forEach(([a,b,c,r])=>{g.add(mesh(new THREE.IcosahedronGeometry(r*s,0),M(pick(pal)),a*s,b*s,c*s))});
 g.position.set(x,0,z);outline(g,1.04);reg(k,g);return g}
function pine(k,x,z,s){const g=new THREE.Group();g.add(mesh(new THREE.BoxGeometry(.4*s,2*s,.4*s),M(0x5a3a24),0,1*s,0));[0,1,2].forEach(i=>g.add(mesh(new THREE.ConeGeometry((2.6-i*.7)*s,3.2*s,7),M(pick([0x3a6a44,0x2e5e3c,0x46784a])),0,(2.6+i*1.7)*s,0)));
 g.position.set(x,0,z);outline(g,1.04);reg(k,g);return g}
function mill(k,x,z){const g=new THREE.Group();g.add(mesh(new THREE.CylinderGeometry(1.8,2.6,9,8),M(0xe8dcc8),0,4.5,0));g.add(mesh(new THREE.ConeGeometry(2.4,3,8),M(0x6a4a3a),0,10.5,0));
 const bl=new THREE.Group();for(let i=0;i<4;i++){const b=mesh(new THREE.BoxGeometry(.5,7,.1),M(0xe8e0d0),0,3.5,0);const p=new THREE.Group();p.add(b);p.rotation.z=i*Math.PI/2;bl.add(p)}bl.position.set(0,9,2.7);g.add(bl);(FX.mill=FX.mill||[]).push(bl);
 g.position.set(x,0,z);outline(g,1.03);reg(k,g);return g}
// Rauch: Kette aus Wolken-Sprites, die steigen, wachsen und verblassen
function smoke(k,par,x,y,z,sc){const arr=[];for(let i=0;i<5;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:cloudTex,color:0xb8b8c4,transparent:true,depthWrite:false,opacity:.6}));s.userData.kul=1;s.userData.noGuard=1;s.position.set(x,y,z);par.add(s);arr.push(s)}
 (FX.smoke=FX.smoke||[]).push({arr,x,y,z,sc:sc||1,ph:R()*10,k})}
// Wolken als Sprites rund um das Set, langsam treibend
function clouds(k,n,r0,r1,y0,y1,col){for(let i=0;i<n;i++){const a=R()*Math.PI*2,r=r0+R()*(r1-r0);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:cloudTex,color:col||0xffffff,transparent:true,depthWrite:false,fog:false,opacity:.92}));
 const w=30+R()*30;s.scale.set(w,w*.42,1);s.position.set(Math.cos(a)*r,y0+R()*(y1-y0),Math.sin(a)*r);reg(k,s,1);(FX.cl=FX.cl||[]).push({s,x0:s.position.x,k,v:.6+R()*.8})}}
// Vögel: kleine schlagende V-Formen auf weiten Bögen
function birds(k,n,cx,cz,y,r){const bm=new THREE.MeshBasicMaterial({color:0x2a2a36,side:THREE.DoubleSide});for(let i=0;i<n;i++){const g=new THREE.Group();[-1,1].forEach(sd=>{const w=new THREE.Mesh(new THREE.PlaneGeometry(.55,.12),bm);w.position.x=sd*.26;w.userData.sd=sd;g.add(w)});
 reg(k,g,1);(FX.bird=FX.bird||[]).push({g,cx:cx+(R()-.5)*20,cz,y:y+(R()-.5)*6,r:r*(.7+R()*.6),ph:R()*6.28,v:(.05+R()*.04)*(R()<.5?-1:1),k})}}
// Boden bis zum Horizont unter dem Set
function ground(k,c1,c2,y){const m=new THREE.Mesh(new THREE.CircleGeometry(420,48),M(0xffffff,{map:noiseT(c1,c2,60)}));m.rotation.x=-Math.PI/2;m.position.y=y??-.04;m.receiveShadow=true;reg(k,m,1)}
// Ring aus fernen Häusern um das Set; ex = Rechteck, das frei bleibt (Set selbst, Straße)
function ring(k,o){const ex=o.ex,out=(x,z,pad)=>x<ex[0]-pad||x>ex[1]+pad||z<ex[2]-pad||z>ex[3]+pad;let placed=0,tries=0;
 while(placed<o.n&&tries<o.n*40){tries++;const a=R()*Math.PI*2,r=o.r0+Math.sqrt(R())*(o.r1-o.r0),x=(o.cx||0)+Math.cos(a)*r,z=(o.cz||0)+Math.sin(a)*r;if(!out(x,z,8))continue;
  const w=7+R()*9,d=7+R()*6,h=(o.hmin||7)+R()*((o.hmax||18)-(o.hmin||7));
  house(k,x,z,w,h,d,{ry:Math.round(Math.atan2(-x,-z)/(Math.PI/2))*Math.PI/2+(R()-.5)*.2,gable:R()<.55,chim:R()<(o.chim??.25),snow:o.snow,col:o.cols?pick(o.cols):undefined,roof:o.roof,plain:o.plain?pick(o.plain):undefined});placed++}
 for(let i=0;i<(o.trees||0);i++){const a=R()*Math.PI*2,r=o.r0+R()*(o.r1-o.r0)*.8,x=(o.cx||0)+Math.cos(a)*r,z=(o.cz||0)+Math.sin(a)*r;if(!out(x,z,4))continue;(o.pine?pine:tree)(k,x,z,1+R()*.8,{pal:o.pal})}}
// Straßendetails flach am Boden: Pfützen, Gullys, Laub, Papierfetzen, Rinnsteine
function decals(k,x0,x1,z0,z1,n,o={}){for(let i=0;i<n;i++){const x=x0+R()*(x1-x0),z=z0+R()*(z1-z0),ty=R();let m;
  if(ty<.25&&!o.dry){m=new THREE.Mesh(new THREE.CircleGeometry(.35+R()*.5,14),new THREE.MeshLambertMaterial({color:0x6a7e96,transparent:true,opacity:.55}));m.scale.y=.55}
  else if(ty<.5){m=new THREE.Mesh(new THREE.CircleGeometry(.38,12),M(0x3a3a40))}
  else{m=new THREE.Mesh(new THREE.PlaneGeometry(.22,.16),M(pick(o.leaf||[0xc88a3a,0xa8602a,0xd8b048,0xe8e0d0])))}
  m.rotation.x=-Math.PI/2;m.rotation.z=R()*6;m.position.set(x,.012+i*.00002,z);reg(k,m,1)}}
// Straßenmöbel: Fässer, Kisten, Handkarren, Bank, Tauben
function props(k,list){list.forEach(([ty,x,z,ry])=>{const g=new THREE.Group();
  if(ty==='fass'){g.add(mesh(new THREE.CylinderGeometry(.42,.38,1.0,12),M(0x8a5a32),0,.5,0));[.2,.8].forEach(y=>g.add(mesh(new THREE.CylinderGeometry(.44,.44,.06,12),M(0x3a3a40),0,y,0)))}
  if(ty==='kiste'){g.add(mesh(new THREE.BoxGeometry(.9,.7,.7),M(0xb08a5a),0,.35,0));g.add(mesh(new THREE.BoxGeometry(.7,.5,.6),M(0xa07a4a),.15,.95,0))}
  if(ty==='karren'){g.add(mesh(new THREE.BoxGeometry(2.2,.5,1.2),M(0x8a6a3a),0,.9,0));[-1,1].forEach(s=>{const wh=mesh(new THREE.CylinderGeometry(.5,.5,.1,14),M(0x4a3a2a),0,.5,s*.68);wh.rotation.x=Math.PI/2;g.add(wh)});g.add(mesh(new THREE.BoxGeometry(1.6,.08,.08),M(0x6a4a2a),1.8,.95,.4));g.add(mesh(new THREE.BoxGeometry(1.6,.08,.08),M(0x6a4a2a),1.8,.95,-.4));
   for(let i=0;i<6;i++)g.add(mesh(new THREE.SphereGeometry(.18,8,6),M(pick([0xc8302a,0x8ab040,0xe8b030,0xd86a2a])),-.7+i*.28,1.3,(R()-.5)*.6))}
  if(ty==='bank'){g.add(mesh(new THREE.BoxGeometry(2,.1,.5),M(0x7a5a3a),0,.5,0));g.add(mesh(new THREE.BoxGeometry(2,.5,.08),M(0x7a5a3a),0,.85,-.22));[-.85,.85].forEach(a=>g.add(mesh(new THREE.BoxGeometry(.08,.5,.45),M(0x2a2a36),a,.25,0)))}
  if(ty==='taube'){for(let i=0;i<5;i++){const p=new THREE.Group();p.add(mesh(new THREE.SphereGeometry(.13,8,6),M(0x8a8a9a),0,.14,0));p.add(mesh(new THREE.SphereGeometry(.07,8,6),M(0x6a6a7a),.12,.24,0));p.position.set((R()-.5)*2.4,0,(R()-.5)*1.6);p.rotation.y=R()*6;g.add(p);(FX.dove=FX.dove||[]).push({p,ph:R()*6,k})}}
  g.position.set(x,0,z);g.rotation.y=ry||0;outline(g,1.04);g.traverse(m=>{if(m.isMesh&&!m.userData.ol)m.castShadow=true});reg(k,g)})}

// --- Die Sets ---
// ST: Straße (Tilsit, Rixdorf, Berlin): Häuserzeilen bis zum Horizont, Stadt dahinter, Fabrikschlote
{const k='ST';ground(k,'#8a8278','#7a7268');
 [-1,1].forEach(s=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(130,8.4),M(0xffffff,{map:paveT([40,3])}));p.rotation.x=-Math.PI/2;p.position.set(s*145,.0,0);reg(k,p,1)});
 for(let i=0;i<10;i++)[-1,1].forEach(sx=>[-1,1].forEach(sz=>{const x=sx*(52+i*10),h=11+R()*5;house(k,x,sz*11,9.8,h,8,{gable:1,chim:R()<.4})}));
 ring(k,{ex:[-150,150,-17,17],r0:30,r1:175,n:95,hmin:9,hmax:22,trees:14,chim:.3});
 church(k,-38,-62,1.3);church(k,70,58,1.1,{helm:0x2a4a5a});stack(k,30,-48,30);stack(k,-90,-45,26);stack(k,115,40,28);
 props(k,[['fass',14,-5.9],['fass',14.8,-6.0],['kiste',-16,-6.1],['karren',26,-3.4,.1],['bank',-24,5.9,Math.PI],['taube',-12,-2.6],['fass',-33,6.0],['kiste',33,5.9]]);
 decals(k,-60,60,-4,4,45);clouds(k,14,120,220,40,80);birds(k,7,0,-40,30,40)}
// PH: Holländisches Viertel Potsdam, Herbst
{const k='PH';ground(k,'#8a7a68','#7a6a58');ring(k,{ex:[-90,90,-17,17],r0:35,r1:170,n:80,hmin:8,hmax:15,trees:30,pal:[0xc88a3a,0xb8602a,0xd8a848,0x8a9a3a],cols:['#b8583a','#a84a30','#c86a48','#9a4a32','#d8c090'],chim:.35});
 church(k,-30,-55,1.2,{helm:0x3a5a5a});church(k,60,-70,1.0,{round:1,helm:0x4a8a7a});
 decals(k,-50,50,-4,4,60,{dry:1});clouds(k,12,120,220,40,75);birds(k,6,0,-40,28,40)}
// A: Rathaus Köpenick: Platz mit Bürgerhäusern ringsum, Kleinstadt, Laurentiuskirche, Spree-Bäume
{const k='A';ground(k,'#7a8a5a','#6a7a4a');
 for(let i=0;i<6;i++)[-1,1].forEach(s=>house(k,s*46,8+i*10,8,10+R()*4,9.6,{ry:s>0?-Math.PI/2:Math.PI/2,gable:1,chim:R()<.4}));
 for(let i=0;i<9;i++)house(k,-40+i*10,72,9.6,10+R()*4,8,{ry:Math.PI,gable:1,chim:R()<.4});
 for(let i=0;i<4;i++)[-1,1].forEach(s=>house(k,s*(48+i*10),-6,9.6,10+R()*5,9,{gable:1,chim:R()<.4}));
 ring(k,{ex:[-52,52,-14,78],r0:40,r1:170,n:70,hmin:8,hmax:15,trees:40,chim:.3});
 church(k,34,-44,1.25,{helm:0x3a6a62});stack(k,-70,-60,24);
 props(k,[['karren',-18,16,.3],['fass',-24,6],['fass',-23.3,6.6],['kiste',22,6],['bank',-14,30,Math.PI/2],['bank',16,30,-Math.PI/2],['taube',4,12],['taube',-8,22]]);
 decals(k,-30,30,6,50,60,{dry:1});clouds(k,14,130,220,45,85);birds(k,8,0,-30,34,45)}
// E: Behördenportal: Stadtzeile links und rechts, Stadtsilhouette mit Kuppel dahinter
{const k='E';ground(k,'#8a8278','#7a7268');for(let i=0;i<5;i++)[-1,1].forEach(s=>house(k,s*(26+i*11),-4,10.6,15+R()*4,10,{gable:1,chim:R()<.3}));
 ring(k,{ex:[-82,82,-12,62],r0:30,r1:160,n:70,hmin:12,hmax:24,trees:12});dome(k,-30,-70,1.1);church(k,55,-60,1.3);
 props(k,[['bank',-12,6,0],['bank',12,6,0],['taube',5,8]]);decals(k,-20,20,4,30,40,{dry:1});clouds(k,12,120,210,45,80);birds(k,6,0,-30,34,40)}
// R: Strafanstalt Rawitsch im Winter: verschneite Dächer, kahle Bäume
{const k='R';ground(k,'#e8eef6','#d8e0ea',-.06);ring(k,{ex:[-64,64,-24,64],r0:30,r1:160,n:45,hmin:6,hmax:12,trees:30,snow:1,roof:0x5a5a6a,pal:[0x8a7a6a,0x7a6a5a,0xe8eef6],chim:.5});church(k,-40,-60,1.1,{helm:0x4a5a6a});
 clouds(k,10,120,200,35,70,0xe0e4ec);birds(k,5,0,-30,26,30)}
// L: Fahrt durch die Felder: Dörfer, Windmühlen, Waldkanten am Horizont
{const k='L';ring(k,{ex:[-200,200,-60,60],r0:120,r1:195,n:18,hmin:4,hmax:6,trees:90,chim:.5,cols:['#e8dcc8','#d8c8a8'],roof:0x9a4a3a});
 for(let i=0;i<14;i++){const x=-180+i*26+R()*8,z=(i%2?1:-1)*(70+R()*40);pine(k,x,z,1.4+R())}
 mill(k,-60,-120);mill(k,90,130);church(k,30,-150,1.1);church(k,-120,140,.9);clouds(k,16,140,230,40,90);birds(k,8,0,-60,30,50)}
// BF: Bahnhof: Stadt hinter den Gleisen, Wasserturm, Schlote
{const k='BF';ground(k,'#8a8478','#7a7468');ring(k,{ex:[-104,104,-44,44],r0:50,r1:190,n:70,hmin:10,hmax:22,trees:16,chim:.35});
 stack(k,-60,-70,30);stack(k,80,-60,26);{const g=new THREE.Group();g.add(mesh(new THREE.CylinderGeometry(1.6,2,16,10),M(0xffffff,{map:brickT([2,6])}),0,8,0));g.add(mesh(new THREE.CylinderGeometry(4,3.4,5,14),M(0x7a5a4a),0,18.5,0));g.add(mesh(new THREE.ConeGeometry(4.4,3,14),M(0x4a5a62),0,22.5,0));g.position.set(40,0,-58);outline(g,1.02);reg(k,g)}
 church(k,-20,70,1.2);clouds(k,14,130,220,40,80);birds(k,7,0,-40,30,40)}
// Y: Gefängnishof: Zellenblöcke, Wachturm und Schornstein über der Mauer
{const k='Y';ground(k,'#8a8478','#7a7468');[[-30,0,0],[30,0,0],[0,-30,1],[0,30,1]].forEach(([x,z,r])=>house(k,x,z,r?40:12,16,r?12:40,{plain:[0x9a9690],roof:0x5a5a62,gable:1,chim:1}));
 {const g=new THREE.Group();g.add(mesh(new THREE.BoxGeometry(4,22,4),M(0x8a8680),0,11,0));g.add(mesh(new THREE.BoxGeometry(6,3,6),M(0x6a5a4a),0,23.5,0));g.add(mesh(new THREE.ConeGeometry(4.6,3,4),M(0x4a4a52),0,26.5,0));g.position.set(-24,0,-24);outline(g,1.02);reg(k,g)}
 stack(k,26,-26,26);clouds(k,10,90,180,35,70,0xd8dce4);birds(k,5,0,0,28,25)}
// SR: Schießstand: Waldkante, Kasernen, Hügel
{const k='SR';ground(k,'#6a9a4a','#5a8a3e');for(let i=0;i<90;i++){const a=R()*Math.PI*2,r=80+R()*80,x=Math.cos(a)*r,z=Math.sin(a)*r-10;(R()<.6?pine:tree)(k,x,z,1.3+R()*.9)}
 for(let i=0;i<4;i++)house(k,-60+i*16,-80,14,7,9,{plain:[0xd8ccb0],roof:0x8a3a30,gable:1,chim:R()<.5});
 for(let i=0;i<5;i++){const h=mesh(new THREE.SphereGeometry(40+R()*30,16,8,0,Math.PI*2,0,Math.PI/2),M(pick([0x6a8a52,0x5a7a4a,0x7a9a5a])),(R()-.5)*300,-8,-190-R()*30);h.scale.y=.35;reg(k,h,1)}
 clouds(k,14,120,220,40,80);birds(k,7,0,-40,30,40)}
// SP: Köpenick aus der Luft: Ufer, Dächer, Wälder rund um das Wasser
{const k='SP';for(let i=0;i<26;i++){const a=i/26*Math.PI*2,r=120+R()*40,x=Math.cos(a)*r,z=Math.sin(a)*r;const l=mesh(new THREE.BoxGeometry(70,.6,70),M(pick([0x6a9a4a,0x7aa652,0x5a8a42])),x*1.25,.2,z*1.25);l.rotation.y=a;reg(k,l,1)}
 ring(k,{ex:[-110,110,-110,110],r0:118,r1:190,n:50,hmin:5,hmax:10,trees:80,chim:.3});church(k,140,-60,1.2);church(k,-130,90,1.0);clouds(k,14,150,250,50,90);birds(k,6,20,0,26,40)}
// NWA: Unter den Linden: Prachtbauten gegenüber, Kuppel und Türme dahinter
{const k='NWA';ground(k,'#8a8278','#7a7268');
 for(let i=0;i<8;i++){const x=-80+i*21;if(Math.abs(x)<16)continue;house(k,x,-24,20,18+R()*4,12,{col:pick(['#e0d6c2','#d8ccb4','#e8dcc8']),roof:0x4a5a62,chim:R()<.3})}
 for(let i=0;i<8;i++)house(k,-80+i*21,40,20,17+R()*4,10,{ry:Math.PI,col:pick(['#e0d6c2','#d8ccb4','#e8dcc8','#d8c090']),roof:0x4a5a62,chim:R()<.3});
 ring(k,{ex:[-90,90,-34,48],r0:40,r1:175,n:70,hmin:14,hmax:26,trees:10});dome(k,40,-70,1.3);church(k,-60,-75,1.4,{helm:0x3a6a62});
 props(k,[['bank',-20,10,Math.PI],['bank',18,10,Math.PI],['taube',-12,6],['karren',-34,16,.2]]);decals(k,-40,40,4,30,40,{dry:1});clouds(k,12,130,220,45,80);birds(k,7,0,-40,32,40)}
// LX: Luxemburg: dichte Stadt auf beiden Felsplateaus, Kathedralen-Spitzen, Grün im Tal
{const k='LX';
 [-1,1].forEach(s=>{for(let i=0;i<40;i++){const x=-95+R()*190,z=s*(26+R()*44);if(Math.abs(x)<8&&Math.abs(z)<40)continue;house(k,x,z,5+R()*4,5+R()*7,4+R()*3,{col:pick(['#f0e8d8','#e8dcc0','#d8c8a8','#f4f0e6','#e0c8a8']),roof:pick([0x4a5a6a,0x5a5a6a,0x3a4a5a]),gable:R()<.6,chim:R()<.2})}});
 {const g=church(k,-30,-36,1.1,{col:'#e0d4b8',helm:0x3a4a52});[-3.4,3.4].forEach(a=>{const t=mesh(new THREE.CylinderGeometry(.9,.9,18,8),M(0xe0d4b8),a,9,-5);const c=mesh(new THREE.ConeGeometry(1.2,7,8),M(0x3a4a52),a,21.5,-5);g.add(t);g.add(c)})}
 for(let i=0;i<46;i++){const x=-95+R()*190,z=(R()<.5?-1:1)*(4+R()*9);if(Math.abs(x)<4)continue;const t=tree(k,x,z,.9+R()*.6);t.position.y=-18}
 for(let i=0;i<24;i++){const x=-95+R()*190,z=(R()<.5?-1:1)*(15+R()*4);tree(k,x,z,.8+R()*.4,{pal:[0x4a8a3a,0x5a9a44,0xf4b8c8]})}
 clouds(k,14,120,220,35,70);birds(k,8,0,0,12,30)}

// --- Bewegung pro Frame: Rauch steigt, Wolken treiben, Vögel kreisen, Windmühlen drehen, Tauben picken ---
(window.PREH=window.PREH||[]).push((t,s,ox)=>{const k=s.loc;if(!KUL[k])return;guard();
 (FX.smoke||[]).forEach(q=>{if(q.k!==k)return;q.arr.forEach((sp,i)=>{const u=((t*.22+q.ph+i/q.arr.length)%1);sp.position.set(q.x+u*2.5*q.sc+Math.sin(t+i)*.3,q.y+u*7*q.sc,q.z+u*.8);const w=(1.2+u*4)*q.sc;sp.scale.set(w,w*.8,1);sp.material.opacity=.55*(1-u)*Math.min(1,u*6)})});
 (FX.cl||[]).forEach(q=>{if(q.k===k)q.s.position.x=q.x0+t*q.v});
 (FX.bird||[]).forEach(q=>{if(q.k!==k)return;const a=q.ph+t*q.v*6;q.g.position.set(q.cx+Math.cos(a)*q.r,q.y+Math.sin(t*.7+q.ph)*2,q.cz+Math.sin(a)*q.r*.5);q.g.rotation.y=-a+(q.v>0?Math.PI:0);const f=Math.sin(t*14+q.ph*3)*.6;q.g.children.forEach(w=>{w.rotation.z=w.userData.sd*f})});
 (FX.mill||[]).forEach(b=>{b.rotation.z=t*.8});(FX.dove||[]).forEach(q=>{if(q.k===k)q.p.position.y=Math.max(0,Math.sin(t*5+q.ph))*.05});
 // Tilsit 1849: Litfaßsäulen gab es erst ab 1855, in dieser Einstellung bleibt sie weg
 if(FXU.litf)FXU.litf.parent.visible=!(k==='ST'&&s.L==='MORGEN'&&t<38)});

// --- Kamera-Wächter: entfernt Kulisse, die eine Kamera berührt oder das Blickziel verdeckt; Passanten nur, wo sie nicht stören ---
let done=false;function guard(){if(done||!SH.length)return;done=true;const bb=new THREE.Box3(),ray=new THREE.Ray(),hit=new THREE.Vector3(),P=new THREE.Vector3(),L=new THREE.Vector3();
 const OUT=Object.keys(KUL);const boxes={},small={};OUT.forEach(k=>{G[k].updateMatrixWorld(true);boxes[k]=KUL[k].filter(o=>!o.userData.noGuard).map(o=>({o,b:new THREE.Box3().setFromObject(o).expandByScalar(.7)}));
  // kleine Original-Objekte des Sets (Bäume, Laternen, Stände): nur die Regel "Kamera steckt darin"
  small[k]=G[k].children.filter(o=>!o.userData.kul&&!o.userData.ol).map(o=>({o,b:new THREE.Box3().setFromObject(o)})).filter(q=>{const v=q.b.getSize(new THREE.Vector3());return v.x*v.y*v.z<400&&v.y>.5}).map(q=>({o:q.o,b:q.b.expandByScalar(.35)}))});
 const kill=new Set(),killS=new Set();window.__kulSmall=[];
 SH.forEach((s,si)=>{const loc=s.srcI!==undefined?SH[s.srcI].loc:s.loc;if(!boxes[loc])return;const t1=si+1<SH.length?SH[si+1].t:s.t+4;
  for(let t=s.t;t<t1+.05;t+=.08){const C=s.src!==undefined?camAt(s.src+(t-s.t),s.srcI):camAt(t,si);P.set(...C.p);L.set(...C.l);const dist=P.distanceTo(L);ray.set(P,L.clone().sub(P).normalize());
   boxes[loc].forEach(q=>{if(kill.has(q.o))return;if(q.b.containsPoint(P)||(ray.intersectBox(q.b,hit)&&hit.distanceTo(P)<dist*.92))kill.add(q.o)});
   small[loc].forEach(q=>{if(!killS.has(q.o)&&q.b.containsPoint(P)){killS.add(q.o);window.__kulSmall.push([loc,+t.toFixed(2)])}})}});
 kill.forEach(o=>o.parent.remove(o));killS.forEach(o=>o.parent.remove(o));window.__kulKilled=kill.size;
 // Passanten: Wege entlang der Straße, Abstand zu Kamera, Blicklinie und Hauptfiguren wird geprüft
 const LANES={ST:[[-5.7,1.1],[-5.5,-1.0],[3.2,-1.2],[-3.0,1.3]],PH:[[-5.6,1.0],[5.6,-1.1],[-3,1.2]],A:[[12,1.0],[20,-1.1],[28,1.2],[36,-.9]],NWA:[[6,1.1],[9,-1.0],[16,1.2]],E:[[5,1.0],[8,-1.1],[13,1.2]]};
 const IDS=['X1','X2','X3','X4','X5','X6','X7','X8'];let added=0;
 SH.forEach((s,si)=>{if(s.src!==undefined||!LANES[s.loc]||s.L==='TRAUM'||s.L==='NACHT')return;const t1=si+1<SH.length?SH[si+1].t:s.t+4;const ox=OX[s.loc];
  const C0=camAt((s.t+t1)/2,si);const lx=C0.l[0]-ox;const used=new Set((s.ch||[]).map(e=>e[0]));const ch=s.ch=s.ch||[];let n=0;
  LANES[s.loc].forEach(([z,v],li)=>[-1,1].forEach(side=>{if(n>=5)return;const id=IDS[(si*3+li*2+(side>0?1:0))%8];if(used.has(id))return;
   const e=[id,lx+side*(10+((si*7+li*5)%9))-v*(t1-s.t)/2,z+((si+li)%3)*.3,v,0];let ok=true;
   for(let t=s.t;t<t1&&ok;t+=.1){const C=camAt(t,si);P.set(...C.p);L.set(...C.l);const [px,pz]=wpos(id,e,s,t);const Q=new THREE.Vector3(px+ox,1,pz);
    if(Q.distanceTo(P)<4)ok=false;const d=L.clone().sub(P),u=Math.max(0,Math.min(1,Q.clone().sub(P).dot(d)/d.lengthSq()));if(u<.97&&Q.distanceTo(P.clone().addScaledVector(d,u))<1.6)ok=false;
    if(Q.distanceTo(P)>60)ok=false;ch.filter(f=>!f[0].startsWith('X')).forEach(f=>{const [fx,fz]=wpos(f[0],f,s,t);if(Math.hypot(fx-px,fz-pz)<2.2)ok=false})}
   if(ok){ch.push(e);used.add(id);n++;added++}}))});
 window.__kulExtras=added}
});
