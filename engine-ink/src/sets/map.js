// Set: Karten-Einschub (Idee nach claude-animation-skills "map-route", MIT; komplett eigene Umsetzung in three.js).
// Alte Papier-Weltkarte auf einem Holztisch. Eine rote Route zeichnet sich London -> Bombay -> Perth -> Adelaide,
// ein Spielzeug-Flugzeug fährt an der Spitze, Stecknadeln fallen in die Städte, ein Zettel zählt die Stunden.
// Zustände: route (0..1 Anteil der Gesamtstrecke), hours (0..63 Zähler auf dem Zettel; null = Zettel aus), leg ('air' bis Perth, dann Straße gestrichelt)
import * as THREE from 'three';
import {box,cyl,sph,at,outline,paint,tex,rng,dabs,grime,noAO,planksTex} from '../common.js';
export const MAP={lon0:-22,lon1:158,lat0:62,lat1:-48,W:3.6};MAP.D=MAP.W*(MAP.lat0-MAP.lat1)/(MAP.lon1-MAP.lon0);
export function ll(lon,lat){return [(lon-MAP.lon0)/(MAP.lon1-MAP.lon0)*MAP.W-MAP.W/2,(MAP.lat0-lat)/(MAP.lat0-MAP.lat1)*MAP.D-MAP.D/2]}
export const CITIES={london:[-.1,51.5],bombay:[72.9,19.1],perth:[115.9,-31.9],adelaide:[138.6,-34.9]};
const LANDS={
  eurasia:[[-9,37],[-9,43],[-2,43.5],[-4.5,48],[-1,49.5],[4,51.5],[8,54],[8.5,57],[10.5,57.5],[12,56],[14,55.5],[20,55],[23,59.5],[21,61],[23,65.5],[25.5,65],[24.5,61],[30,60],[28.5,64],[33,66.5],[40,67],[44,68.5],[54,69],[60,69.5],[70,73],[80,73],[95,76],[110,77],[130,72],[145,72],[160,70],[160,60],[156,57],[155,50],[143,49],[141,52],[136,46],[131,43],[129,40],[129,35],[126,35],[125,38],[121,40],[119,37],[122,31],[121,28],[117,24],[110,21],[108,21],[106,18],[109,13],[107,10],[104,9],[101,13],[99,10],[100,6],[103,3],[104,1.5],[101,2.5],[98,8],[98,14],[94,17],[92,22],[88,22],[86,20],[80,15],[80,10],[77,8],[75,12],[73,17],[72.5,21],[70,22.5],[67,24.5],[62,25],[57,26],[56,24],[59,22.5],[57,19],[55,17],[52,16],[45,13],[43,13],[39,21],[35,28],[33,31],[35,33],[36,36],[32,36.5],[27,37],[26,40],[23,40.5],[22,37],[21,39],[19.5,41.5],[16,43],[13.5,45.5],[12.5,44],[16,41],[18.5,40],[16,38],[15.5,40],[11,42.5],[8.5,44],[5,43.3],[3,43],[3.2,41.8],[0,39.5],[-1,37.5],[-5,36],[-9,37]],
  africa:[[-17,21],[-16.5,14],[-12,9],[-8,4.5],[-2,5],[5,6],[9,4],[9.5,1],[13,-6],[12,-13],[12,-17],[15,-27],[18,-33],[20,-35],[25,-34],[28,-33],[32,-28],[35,-24],[35,-19],[40,-15],[40,-10],[39,-5],[42,-1],[48,4],[51,11],[44,11],[43,12.5],[38,18],[37,22],[34,27],[32.5,30],[30,31],[25,32],[20,31],[19,30.5],[15,32],[11,33.5],[10,37],[3,37],[-2,35.5],[-6,35.8],[-10,30],[-13,27.5],[-17,21]],
  britain:[[-5.7,50],[1.3,51],[1.7,52.7],[0,53.5],[-1.5,55],[-2,56],[-1.8,57.6],[-3.5,58.6],[-5,58.6],[-6.2,57],[-5.5,55.8],[-4.8,54.8],[-3,54],[-4.5,53.2],[-4.5,52],[-5.2,51.7]],
  ireland:[[-6,52.2],[-6,54],[-7.5,55.2],[-10,54],[-10,51.7]],
  madagascar:[[44,-25],[47,-25.3],[50.4,-15.5],[49.2,-12],[44,-17]],
  srilanka:[[79.8,8],[81.8,7.5],[81.2,6],[80,6.3]],
  sumatra:[[95.3,5.5],[98,4],[103.5,-1],[106,-5.8],[104.5,-5.9],[101,-3],[97,2]],
  java:[[105,-6],[110,-6.8],[114.5,-7.6],[114,-8.7],[106,-7.4]],
  borneo:[[109,1.5],[111,2.5],[116.5,7],[119,5],[117.5,1],[116,-4],[111,-3],[109.6,-1]],
  sulawesi:[[119.5,-5.5],[120.5,1],[124.8,1.4],[121,-1],[123,-4],[121,-5.5]],
  newguinea:[[131,-1],[134,-1],[141,-2.6],[147.5,-6],[150.8,-10.6],[146,-8.5],[143,-9],[138,-8],[137.5,-5]],
  australia:[[113.5,-22],[114,-26],[115,-30],[115,-33.6],[117.5,-35],[121,-33.8],[124,-33],[126,-32.3],[131,-31.5],[134,-32.7],[135.6,-34.8],[137.5,-33],[137.8,-35.8],[139.5,-35.6],[140.5,-38],[144,-38.3],[146.4,-39.1],[150,-37.5],[151.3,-33.5],[153.3,-29],[153,-25.5],[150.7,-22.5],[146.3,-19],[145.4,-15],[143.5,-14],[142.5,-10.7],[141.6,-12.8],[141.5,-17],[139.5,-17.5],[136.5,-15.5],[136.7,-12.3],[132.6,-11.5],[130,-12.6],[129.5,-15],[126.5,-14],[124,-16.4],[122.2,-18],[121,-19.6],[117,-20.7]],
  tasmania:[[144.6,-40.7],[148.3,-40.9],[148,-43.2],[146.8,-43.6],[145.2,-42.2]],
  japan:[[130,31.5],[131.5,34],[135,34.5],[140,35.5],[141,38.5],[141.5,41.5],[140,40.5],[139.5,38],[136.8,37],[133,35.5],[130.9,33.9]],
  arabiaFix:[[35,28],[36,26],[34.5,27.8]]};

function mapTex(){const W=2400,H=Math.round(W*MAP.D/MAP.W);return tex(W,H,(x,w,h)=>{const r=rng(5601);
  const P=(lon,lat)=>[(lon-MAP.lon0)/(MAP.lon1-MAP.lon0)*w,(MAP.lat0-lat)/(MAP.lat0-MAP.lat1)*h];
  x.fillStyle='#6fbcc4';x.fillRect(0,0,w,h);dabs(x,0,0,w,h,'#6fbcc4',1500,r,[.03,.07]);
  // Gradnetz
  x.strokeStyle='rgba(47,95,110,.35)';x.lineWidth=2;for(let lon=-20;lon<=160;lon+=20){const [a]=P(lon,0);x.beginPath();x.moveTo(a,0);x.lineTo(a,h);x.stroke()}
  for(let lat=-40;lat<=60;lat+=20){const [,b]=P(0,lat);x.beginPath();x.moveTo(0,b);x.lineTo(w,b);x.stroke()}
  x.setLineDash([18,12]);x.strokeStyle='rgba(201,52,43,.4)';x.lineWidth=3;const [,eq]=P(0,0);x.beginPath();x.moveTo(0,eq);x.lineTo(w,eq);x.stroke();x.setLineDash([]);
  // Länder: Küstenschatten, Füllung, Tinte
  for(const k in LANDS){const pts=LANDS[k].map(p=>P(...p));x.beginPath();pts.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath();
    x.save();x.strokeStyle='rgba(30,70,90,.3)';x.lineWidth=26;x.stroke();x.restore();x.fillStyle=k==='australia'||k==='tasmania'?'#ffc46a':'#f6e6b8';x.fill();
    x.lineWidth=5;x.strokeStyle='#231a17';x.lineJoin='round';x.stroke()}
  // Gebirgs-Strichel, Wüstenpunkte
  x.fillStyle='rgba(140,90,50,.35)';for(let i=0;i<500;i++){const lon=MAP.lon0+r()*(MAP.lon1-MAP.lon0),lat=MAP.lat1+r()*(MAP.lat0-MAP.lat1);const [px,py]=P(lon,lat);
    if(x.isPointInPath(px,py)){}}
  // Beschriftung
  x.fillStyle='rgba(20,50,70,.85)';x.font='italic 700 54px Georgia,serif';x.textAlign='center';x.fillText('INDIAN  OCEAN',...P(80,-20));x.font='italic 700 40px Georgia,serif';x.fillText('ARABIAN SEA',...P(64,13));
  x.fillStyle='rgba(35,26,23,.75)';x.font='900 52px Poppins';x.fillText('EUROPE',...P(20,52));x.fillText('AFRICA',...P(20,8));x.fillText('ASIA',...P(95,48));x.fillText('AUSTRALIA',...P(134,-24));
  // Kompassrose
  const [cx,cy]=P(-8,-32);x.save();x.translate(cx,cy);x.strokeStyle='#231a17';x.lineWidth=4;x.beginPath();x.arc(0,0,110,0,7);x.stroke();x.beginPath();x.arc(0,0,90,0,7);x.stroke();
  for(let i=0;i<8;i++){x.save();x.rotate(i*Math.PI/4);x.fillStyle=i%2?'#efdcae':'#c9342b';x.beginPath();x.moveTo(0,i%2?-70:-130);x.lineTo(16,0);x.lineTo(-16,0);x.closePath();x.fill();x.stroke();x.restore()}
  x.fillStyle='#231a17';x.font='900 48px Poppins';x.fillText('N',0,-140);x.restore();
  // Rand
  x.strokeStyle='#231a17';x.lineWidth=14;x.strokeRect(7,7,w-14,h-14);x.strokeStyle='#8a5a33';x.lineWidth=6;x.strokeRect(26,26,w-52,h-52);
  grime(x,w,h,900,r,'#8a6a40')})}

function cityTag(name){return tex(512,160,(x,w,h)=>{x.fillStyle='#fbf4e2';x.beginPath();x.roundRect(8,8,w-16,h-16,26);x.fill();x.lineWidth=10;x.strokeStyle='#231a17';x.stroke();
  x.fillStyle='#231a17';x.font='900 84px Poppins';x.textAlign='center';x.textBaseline='middle';x.fillText(name,w/2,h/2+4)})}
function hoursTex(n){return tex(512,300,(x,w,h)=>{x.fillStyle='#ffd23f';x.beginPath();x.roundRect(10,10,w-20,h-20,30);x.fill();x.lineWidth=12;x.strokeStyle='#231a17';x.stroke();
  x.fillStyle='#231a17';x.textAlign='center';x.textBaseline='middle';x.font='900 170px Poppins';x.fillText(String(n),w/2,h*.43);x.font='900 64px Poppins';x.fillText('HOURS',w/2,h*.8)})}

export function buildMap(scene,origin){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(5600);
  // Tisch
  const desk=new THREE.Mesh(new THREE.PlaneGeometry(9,7),new THREE.MeshStandardMaterial({map:planksTex(9,7,5602,{base:'#8a5a33',pw:.35}),roughness:.8}));desk.rotation.x=-Math.PI/2;desk.receiveShadow=true;G.add(desk);
  const back=new THREE.Mesh(new THREE.PlaneGeometry(14,8),new THREE.MeshStandardMaterial({color:'#3a5a5a',roughness:.95}));back.position.set(0,3,-3.4);G.add(back);
  const map=new THREE.Mesh(new THREE.PlaneGeometry(MAP.W,MAP.D),new THREE.MeshStandardMaterial({map:mapTex(),roughness:.85}));map.rotation.x=-Math.PI/2;map.position.y=.004;map.receiveShadow=true;G.add(noAO(map));
  const shadow=new THREE.Mesh(new THREE.PlaneGeometry(MAP.W+.1,MAP.D+.1),new THREE.MeshBasicMaterial({color:'#000',transparent:true,opacity:.25}));shadow.rotation.x=-Math.PI/2;shadow.position.set(.03,.002,.04);G.add(noAO(shadow));
  // Route
  const way=[CITIES.london,CITIES.bombay,CITIES.perth,CITIES.adelaide].map(c=>ll(...c));
  const pts=[];const legs=[];let total=0;
  for(let i=0;i<3;i++){const a=way[i],b=way[i+1];const d=Math.hypot(b[0]-a[0],b[1]-a[1]);const arc=i<2?d*.18:0;const n=60;
    for(let k=(i?1:0);k<=n;k++){const u=k/n;const px=a[0]+(b[0]-a[0])*u,pz=a[1]+(b[1]-a[1])*u;const nx=-(b[1]-a[1])/d,nz=(b[0]-a[0])/d;const off=Math.sin(u*Math.PI)*arc;
      pts.push(new THREE.Vector3(px+nx*off,.03+Math.sin(u*Math.PI)*(i<2?.05:0),pz+nz*off))}legs.push(d)}
  const cum=[0];for(let i=1;i<pts.length;i++)cum.push(cum[i-1]+pts[i].distanceTo(pts[i-1]));total=cum[cum.length-1];
  const curve=new THREE.CatmullRomCurve3(pts);const TS=600,RS=8;const tube=new THREE.Mesh(new THREE.TubeGeometry(curve,TS,.014,RS,false),new THREE.MeshStandardMaterial({color:'#d6322b',roughness:.5}));tube.castShadow=true;G.add(noAO(tube));
  const tubeShadow=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(p.x+.02,.006,p.z+.02))),TS,.012,4,false),new THREE.MeshBasicMaterial({color:'#000',transparent:true,opacity:.18}));G.add(noAO(tubeShadow));
  // Spielzeugflugzeug
  const toy=new THREE.Group();const tw=paint('#f4efe6',{seed:5610}),tt=paint('#1f8a84',{seed:5611});const fu=cyl(.045,.035,.34,tw,14);fu.rotation.z=Math.PI/2;toy.add(outline(fu,1.06,.85,{boil:false}));
  const wing=box(.1,.012,.42,tw,{bevel:.004});wing.position.x=.01;toy.add(outline(wing,1.04,.85,{boil:false}));const tl=box(.06,.1,.012,tt,{bevel:.004});tl.position.set(-.15,.05,0);toy.add(tl);const st=box(.05,.01,.16,tw,{bevel:.003});st.position.set(-.15,0,0);toy.add(st);
  const band=cyl(.047,.047,.2,tt,14,{open:true});band.rotation.z=Math.PI/2;band.scale.set(1,1,.35);toy.add(band);toy.scale.setScalar(.85);G.add(toy);
  // Nadeln + Namensschilder
  const pinCols={london:'#2f6fd8',bombay:'#ff8a3d',perth:'#2fb5a6',adelaide:'#ff5d8f'};const pins={};
  for(const k in CITIES){const [px,pz]=ll(...CITIES[k]);const g=new THREE.Group();const needle=cyl(.006,.006,.22,paint('#c9ccd6',{seed:5620,metal:.6}),6);needle.position.y=.11;g.add(needle);
    const head=sph(.05,paint(pinCols[k],{seed:5621,rough:.3}));head.position.y=.24;g.add(outline(head,1.08,.85,{boil:false}));
    const tag=new THREE.Mesh(new THREE.PlaneGeometry(.42,.13),new THREE.MeshBasicMaterial({map:cityTag(k.toUpperCase()),transparent:true}));tag.position.set(0,.38,0);g.add(noAO(tag));g.userData.tag=tag;
    const dot=new THREE.Mesh(new THREE.CircleGeometry(.03,16),new THREE.MeshBasicMaterial({color:'#231a17'}));dot.rotation.x=-Math.PI/2;dot.position.y=.006;g.add(noAO(dot));
    g.position.set(px,0,pz);G.add(g);pins[k]=g}
  const cityAt={london:0,bombay:cum[60]/total,perth:cum[120]/total,adelaide:1};
  // Stundenzettel
  const HC={};const hz=new THREE.Mesh(new THREE.PlaneGeometry(.62,.36),new THREE.MeshBasicMaterial({map:hoursTex(0),transparent:true}));G.add(noAO(hz));
  // Deko: Lineal, Bleistift, Kaffeetasse, Lupe
  const ruler=box(1.6,.01,.14,paint('#e8c86a',{seed:5630}),{bevel:.004});at(ruler,-1.1,.01,MAP.D/2+.35,.08);G.add(ruler);
  const pencil=cyl(.014,.014,.6,paint('#ffd23f',{seed:5631}),6);pencil.rotation.z=Math.PI/2;at(pencil,1.6,.016,MAP.D/2+.3,-.4);pencil.rotation.z=Math.PI/2;G.add(pencil);
  const cup=cyl(.14,.12,.2,paint('#c9342b',{seed:5632}),20);at(cup,MAP.W/2+.35,.1,-.6);G.add(outline(cup,1.04,.85,{boil:false}));const cof=cyl(.125,.125,.01,paint('#3a2010',{seed:5633}),20);at(cof,MAP.W/2+.35,.195,-.6);G.add(cof);
  const lens=new THREE.Mesh(new THREE.TorusGeometry(.16,.025,8,28),paint('#231a17',{seed:5634}));lens.rotation.x=-Math.PI/2;at(lens,-MAP.W/2-.3,.03,-.5);lens.rotation.x=-Math.PI/2;G.add(lens);
  return {G,origin,MAP,
    lighting:{'office-lamp':{toLight:[-.5,.8,.6],center:[0,0,0],extent:3.2,keyI:.9,ambI:.45,practicals:[{pos:[-1.2,2.2,.6],color:'#ffd59a',intensity:.6,distance:6}]},
              'day-interior-window':{toLight:[-.5,.8,.6],center:[0,0,0],extent:3.2,keyI:1.0,ambI:.4}},
    apply(o,t,preset,cam){const k=Math.max(0,Math.min(1,o.route??0));const ri=Math.round(k*TS);tube.geometry.setDrawRange(0,ri*RS*6);tubeShadow.geometry.setDrawRange(0,ri*4*6);
      const p=curve.getPointAt(Math.min(.999,Math.max(.001,k))),q=curve.getPointAt(Math.min(1,k+.002));toy.position.copy(p).add(new THREE.Vector3(0,.06,0));toy.rotation.set(0,Math.atan2(-(q.z-p.z),q.x-p.x),0);toy.visible=o.toy!==false&&k<.999;
      for(const c in pins){const a=cityAt[c];const u=Math.max(0,Math.min(1,(k-a)*40+(c==='london'?1:0)));const g=pins[c];g.visible=u>0;const drop=1-Math.pow(1-u,3);g.position.y=(1-drop)*.6;g.userData.tag.scale.setScalar(Math.min(1,u*1.2));g.userData.tag.quaternion.copy(cam.quaternion)}
      const h=o.hours;hz.visible=h!=null;if(h!=null){const n=Math.round(h);if(!HC[n])HC[n]=hoursTex(n);hz.material.map=HC[n];const [px,pz]=ll(...CITIES.perth);hz.position.set(px-.55,.25,pz+.35);hz.quaternion.copy(cam.quaternion)}}};
}
