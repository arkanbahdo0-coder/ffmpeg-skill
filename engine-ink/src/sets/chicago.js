// Set: Chicago 1861, Lake Street / Dearborn (eigene Gestaltung, Look „Spielzeugwelt“). Mittelpunkt: Tremont House, sechs Stockwerke Ziegel.
// Gegenüber eine Ladenzeile, Häuserzeilen bis zum Horizont, im Osten der Michigansee, Baumreihe am Horizont.
// Zustände (o): rise 0..1 (Hotel hebt sich um RISE), fill 0..1 (Straße wird aufgeschüttet), front 0..1 (Gehweg vor dem Hotel aufgeschüttet),
//   pipes 0..1 (Abwasserrohre auf der Straße, von West nach Ost), mud 0..1 (nasse Straße, Pfützen), works (Graben + Jackscrews + Arbeiter),
//   crank (Zeitpunkte [s, lokal] der Halbdrehungen; Arbeiter ziehen die Stangen), crowd (Schaulustige), cheer, cholera (Aushang)
import * as THREE from 'three';
import {boxUV,skyDome,horizon,brickMat,plankMat,earthMat,stoneMat,flat,rbox,put,cylm,signPlane,lamp,tree,barrel,crate,wagon,pennants,flag,houseRow,window3,crowd} from '../world.js';
import {rng,tex} from '../painted.js';
export const CH={RISE:1.3,FZ:-6.5,HX:10,FLOOR:2.3,FLOORS:6,SILL:.38,STREET:[-4,4],SWALK:-4};

export function buildChicago(scene,origin,opts={}){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(1861);
  skyDome(G,{seed:61,clouds:16});
  horizon(G,{R:125,seed:9,hills:false,skip:a=>Math.sin(a)>.55});    // im Osten (+x) liegt der See, dort keine Bäume
  // See im Osten
  const lake=new THREE.Mesh(new THREE.PlaneGeometry(400,400),new THREE.MeshStandardMaterial({color:'#4f9fd0',roughness:.25,metalness:.05}));lake.rotation.x=-Math.PI/2;lake.position.set(262,-.25,0);lake.receiveShadow=true;G.add(lake);
  // Boden: Präriegras außen, Erde in der Stadt
  const grass=new THREE.Mesh(boxUV(new THREE.PlaneGeometry(260,260).rotateX(-Math.PI/2)),earthMat({base:'#8fae62',wet:'#7d9c55',seed:3,tile:10}));grass.position.set(-68,-.06,0);grass.receiveShadow=true;G.add(grass);
  const town=new THREE.Mesh(boxUV(new THREE.PlaneGeometry(126,60).rotateX(-Math.PI/2)),earthMat({base:'#b89a74',wet:'#a08460',seed:4,tile:8}));town.position.set(0,-.03,0);town.receiveShadow=true;G.add(town);
  // Straße (Schlamm, Spurrinnen) – trocken und nass
  const W=CH.STREET[1]-CH.STREET[0];
  const roadDry=earthMat({base:'#ad8e66',wet:'#987a58',seed:5,tile:6,ruts:true});const roadWet=earthMat({base:'#7c5e40',wet:'#5e452e',seed:6,tile:6,ruts:true,puddles:.55});
  const road=new THREE.Mesh(boxUV(new THREE.PlaneGeometry(126,W).rotateX(-Math.PI/2)),roadDry);road.position.set(0,.005,0);road.receiveShadow=true;G.add(road);
  // Aufschüttung (Kasten, wächst nach oben), Oberfläche frische Erde, Seiten mit Holzbohlen
  const fillTop=earthMat({base:'#b08a5e',wet:'#9a7650',seed:7,tile:6});const fillSide=plankMat({base:'#8f6a46',seed:8,planks:6,tile:1.5});
  const fillG=new THREE.Group();G.add(fillG);const fillBox=new THREE.Mesh(boxUV(new THREE.BoxGeometry(126,1,W)),[fillSide,fillSide,fillTop,fillTop,fillSide,fillSide]);fillBox.receiveShadow=true;fillBox.castShadow=true;fillG.add(fillBox);
  // Gehwege: Holzbohlen auf beiden Seiten (Hotelseite in Stücken, damit der Graben frei liegen kann)
  const walkM=plankMat({base:'#b08456',seed:10,planks:10,tile:2.5});
  const walkN=[];for(const [a,b] of [[-63,-CH.HX-.5],[CH.HX+.5,63]]){const m=rbox(b-a,.12,2.5,walkM,.01);put(G,m,(a+b)/2,.06,-5.25);walkN.push(m)}
  const walkH=rbox(2*CH.HX+1,.12,2.5,walkM,.01);put(G,walkH,0,.06,-5.25);
  const walkS=rbox(126,.12,2.5,walkM,.01);put(G,walkS,0,.06,5.25);
  // Gehweg vor dem Hotel nach der Aufschüttung (front)
  const frontG=new THREE.Group();G.add(frontG);const frontBox=new THREE.Mesh(boxUV(new THREE.BoxGeometry(2*CH.HX+1,1,2.5)),[fillSide,fillSide,walkM,walkM,fillSide,fillSide]);frontBox.receiveShadow=true;frontBox.castShadow=true;frontG.add(frontBox);
  // ---- Tremont House ----
  const H=new THREE.Group();G.add(H);const HW=2*CH.HX,HH=CH.FLOOR*CH.FLOORS+.6,HD=16;
  const brick=brickMat({base:'#b9583e',mortar:'#d39a7e',seed:12,tile:1.6,cols:8,rows:24});
  put(H,rbox(HW,HH,HD,brick,.02),0,HH/2,CH.FZ-HD/2);
  const stone=stoneMat({base:'#e2d6bf',seed:13,tile:1.5,cols:3,rows:2});const cream=flat('#efe6d3',{rough:.8});
  put(H,rbox(HW+.1,.5,.3,stone,.02),0,.25,CH.FZ+.1);                      // Sockel
  for(let f=1;f<CH.FLOORS;f++)put(H,rbox(HW+.12,.14,.22,cream,.02),0,f*CH.FLOOR+.1,CH.FZ+.08);   // Gesimse
  put(H,rbox(HW+.5,.45,.7,cream,.03),0,HH-.1,CH.FZ+.1);put(H,rbox(HW+.3,.2,.5,flat('#c9bda6'),.02),0,HH-.45,CH.FZ+.1);
  for(const sd of [-1,1])put(H,rbox(.5,HH,.2,stone,.02),sd*(CH.HX-.25),HH/2,CH.FZ+.08);   // Ecklisenen
  // Fenster: 9 Achsen, Erdgeschoss mit hohen Fenstern und Tür in der Mitte
  const NX=9;for(let f=0;f<CH.FLOORS;f++)for(let i=0;i<NX;i++){const x=-CH.HX+(i+.5)*HW/NX;if(f===0&&i===4)continue;
    const y=f===0?CH.SILL+1.2:f*CH.FLOOR+1.15;window3(H,x,y,CH.FZ+.02,{w:f===0?1.05:.85,h:f===0?1.55:1.25,seed:f*31+i,lit:f===0?.05:0})}
  // Eingang: Portal, Tür, Säulen, Vordach
  const door=new THREE.Group();door.position.set(0,0,CH.FZ);H.add(door);
  put(door,rbox(1.5,2.3,.12,flat('#5b2f22',{rough:.6}),.02),0,CH.SILL+1.15,.04);put(door,rbox(.08,2.2,.04,flat('#d9b54a',{rough:.4,metal:.5}),.01),0,CH.SILL+1.15,.11);
  for(const sd of [-1,1])put(door,cylm(.12,.14,2.8,cream,14),sd*1.05,CH.SILL+1.4,.25);put(door,rbox(2.7,.25,.8,cream,.03),0,CH.SILL+2.9,.3);
  const sign=signPlane([['TREMONT HOUSE',.62,.55]],{w:8,h:.85,bg:'#22344d',fg:'#f6e7c8',border:'#d9b54a'});sign.position.set(0,CH.FLOOR+.02-.0,CH.FZ+.16);sign.position.y=CH.FLOOR-.3+.0;H.add(sign);
  sign.position.y=CH.FLOOR*1+.0-.15;
  const roofFlags=[flag(H,-6,HH+.2,CH.FZ-.5,{col:'#3f8fd2',col2:'#f4efe6'}),flag(H,0,HH+.2,CH.FZ-.5,{col:'#e2574c',col2:'#f4efe6',h:2.2}),flag(H,6,HH+.2,CH.FZ-.5,{col:'#3f8fd2',col2:'#f4efe6'})];
  pennants(H,[-CH.HX,CH.FLOOR*2+.3,CH.FZ+.2],[CH.HX,CH.FLOOR*2+.3,CH.FZ+.2],{n:26,sag:.6});
  // Messlatte an der Ecke (fest im Boden) + Zeiger am Hotel
  const gauge=new THREE.Group();gauge.position.set(CH.HX+.55,0,CH.FZ+.3);G.add(gauge);
  const gT=tex(128,1024,(x,W,Hh)=>{x.fillStyle='#f4efe6';x.fillRect(0,0,W,Hh);for(let i=0;i<=40;i++){const y=Hh-i*Hh/40;x.fillStyle=i%5?'#2b1d16':'#c0392b';x.fillRect(0,y-3,i%5?W*.45:W*.8,6)}
    x.fillStyle='#2b1d16';x.font='800 44px Poppins';x.textAlign='right';for(let i=0;i<=8;i++)x.fillText(String(i),W-6,Hh-i*Hh/8-8)});
  put(gauge,new THREE.Mesh(new THREE.BoxGeometry(.22,2.6,.06),[flat('#e0d6c4'),flat('#e0d6c4'),flat('#e0d6c4'),flat('#e0d6c4'),new THREE.MeshStandardMaterial({map:gT,roughness:.7}),flat('#e0d6c4')]),0,1.3,0).castShadow=true;
  const pointer=new THREE.Mesh(new THREE.ConeGeometry(.09,.3,3),flat('#e2574c',{rough:.5}));pointer.rotation.z=Math.PI/2;pointer.position.set(CH.HX+.3,.8,CH.FZ+.3);H.add(pointer);
  // Treppe (dynamisch): bis zu 16 Stufen
  const stepM=stoneMat({base:'#d8cbb2',seed:14,tile:1.2,cols:2,rows:1});const STEPS=[];for(let i=0;i<16;i++){const s=rbox(2.4,.2,.34,stepM,.02);s.visible=false;G.add(s);STEPS.push(s)}
  // ---- Graben, Jackscrews, Holzstapel, Arbeiter (works) ----
  const WK=new THREE.Group();G.add(WK);
  const trenchM=earthMat({base:'#8a6c4c',wet:'#76593c',seed:16,tile:4});
  const screwT=tex(64,256,(x,w,h)=>{x.fillStyle='#8a8f96';x.fillRect(0,0,w,h);x.strokeStyle='#5d6168';x.lineWidth=6;for(let y=0;y<h;y+=18){x.beginPath();x.moveTo(0,y);x.lineTo(w,y+9);x.stroke()}},{repeat:[2,4]});
  const JACKS=[];const screwM=new THREE.MeshStandardMaterial({map:screwT,roughness:.45,metalness:.5});const jackBase=flat('#6d727b',{rough:.5,metal:.3});const timber=plankMat({base:'#a07a50',seed:18,planks:4,tile:.8});
  for(let i=0;i<34;i++){const x=-CH.HX+.3+i*(HW-.6)/33;if(Math.abs(x)<1.5)continue;const g=new THREE.Group();g.position.set(x,.12-.5,CH.FZ+.3);WK.add(g);
    put(g,cylm(.11,.14,.5,jackBase,12),0,.25,0);const sc=cylm(.055,.055,1,screwM,12);g.add(sc);const head=cylm(.1,.1,.08,jackBase,10);g.add(head);
    const bar=cylm(.018,.018,.7,flat('#6b6f78',{rough:.4,metal:.5}),6);bar.rotation.z=Math.PI/2;bar.position.x=.3;const barG=new THREE.Group();barG.add(bar);g.add(barG);
    JACKS.push({g,sc,head,barG,ph:r()*Math.PI*2})}
  // Holzstapel (Krippen) unter dem Hotel, wachsen mit
  const CRIBS=[];for(let i=0;i<9;i++){const x=-CH.HX+1.1+i*(HW-2.2)/8;const g=new THREE.Group();g.position.set(x,-.05,CH.FZ-1.2);WK.add(g);const lay=[];for(let k=0;k<12;k++){const b=rbox(1.1,.11,.18,timber,.01);b.rotation.y=k%2?Math.PI/2:0;b.position.set(0,k*.12+.06,k%2?0:(k%4?-.3:.3));g.add(b);lay.push(b)}CRIBS.push(lay)}
  const darkGap=new THREE.Mesh(new THREE.BoxGeometry(HW-.1,1,HD-.5),flat('#7a5a40',{rough:1}));darkGap.position.set(0,.5,CH.FZ-HD/2);darkGap.receiveShadow=true;WK.add(darkGap);
  // Arbeiter im Graben (Köpfe auf Straßenhöhe), schauen zum Hotel
  const workerSpots=[];for(let i=0;i<17;i++){const x=-CH.HX+.6+i*(HW-1.2)/16;if(Math.abs(x)<1.6)continue;workerSpots.push([x,CH.FZ+.95+(i%2)*.25,Math.PI,{y:.12,col:['#8a7a66','#7f8a96','#9a8064','#6f7f6a'][i%4],amp:.6}])}
  const WORK=crowd(WK,workerSpots,{seed:44,hats:.8,scale:1.05,flat:true,zoff:.45,kind:'workers'});
  // Planken-Brücke über den Graben zur Treppe
  // ---- Gegenüber: Ladenzeile, weitere Häuser ----
  houseRow(G,{x0:-60,x1:60,z:6.5,face:-1,seed:23,minF:2,maxF:4,signs:['DRY GOODS','BAKERY','HARDWARE','PRINTER','BOOTS','GROCER','TAILOR','HATS','LUMBER','FEED STORE','DRUGS','BOOKS','COFFEE','SADDLERY','TIN SHOP','BANK','CLOCKS','SEEDS','POST','SOAP','CANDLES','LAMPS','FURS','CHINA']});
  houseRow(G,{x0:-60,x1:-CH.HX-.6,z:-6.5,face:1,seed:24,minF:2,maxF:4,signs:['CIGARS','LAW OFFICE','NEWS','PIANOS','BARBER','GLOVES','MAPS','TEA','SHOES','RIBBONS','PAINT','WAGONS']});
  houseRow(G,{x0:CH.HX+.9,x1:60,z:-6.5,face:1,seed:25,minF:3,maxF:4,signs:['MARBLE BANK','STATIONERY','GUNSMITH','TOYS','CLOTH','FISH','BUTTER','ROPE']});
  // hintere Häuserreihen als Dächer bis zum Horizont
  for(const [z,sd] of [[22,1],[-30,-1],[32,1],[-42,-1]]){const rr=rng(z+99);for(let x=-58;x<58;x+=3+rr()*4){const h=3+rr()*6;const m=rbox(3+rr()*2,h,5,brickMat({base:['#a65a44','#b87a5a','#8f6a5a','#c8a37a'][Math.floor(rr()*4)],seed:Math.floor(rr()*50)}),.02);put(G,m,x,h/2,z+(rr()-.5)*3)}}
  // Querstraße mit Bäumen, Laternen, Fässer, Kisten, Wagen
  for(let x=-56;x<=56;x+=7){if(Math.abs(x)>3)lamp(G,x,-3.75);lamp(G,x+3.5,3.75)}
  for(const x of [-30,-18,22,34,46])tree(G,x,8.2,{seed:x+100,s:1.1});
  barrel(G,-12.3,-4.6);barrel(G,-12.8,-4.3,{ry:1});crate(G,-13.4,-4.6,{s:.5});crate(G,13.2,4.6,{s:.55,ry:.4});barrel(G,14.1,4.5);barrel(G,-20,4.6);crate(G,-21,4.4);
  const WAG=[wagon(G,-16,1.6,{ry:.08,load:null}),wagon(G,19,-1.8,{ry:Math.PI-.05,load:'dirt'})];
  const pipeWag=wagon(G,-24,-1.4,{ry:.03,load:'pipes'});
  // Abwasserrohre in der Straßenmitte (von West nach Ost gelegt)
  const PIPES=[];const pipeM=flat('#b57a55',{rough:.75});const ringM=flat('#9a6446',{rough:.8});
  for(let i=0;i<40;i++){const x=-60+i*3;const p=cylm(.42,.42,2.9,pipeM,20);p.rotation.z=Math.PI/2;p.position.set(x+1.5,.42,0);const rg=cylm(.47,.47,.25,ringM,20);rg.rotation.z=Math.PI/2;rg.position.set(x+.1,.42,0);G.add(p,rg);PIPES.push([p,rg])}
  // Cholera-Aushang
  const notice=signPlane([['CHOLERA',.17,.3,'#8b1e1e'],['BOIL ALL WATER',.085,.6],['- BOARD OF HEALTH -',.055,.82]],{w:.9,h:1.1,bg:'#f2e8d0',fg:'#2b1d16',border:'#8b1e1e'});notice.position.set(-17.0,1.45,5.92);notice.rotation.y=Math.PI;G.add(notice);const nb=rbox(1.1,1.35,.06,plankMat({base:'#8a5a36',seed:41,planks:4,tile:1}),.02);put(G,nb,-17.0,1.45,5.99);const nposts=[-1,1].map(sd=>put(G,cylm(.04,.04,1.6,flat('#6e4428')),-17.0+sd*.5,.8,6.0));
  // Schaulustige gegenüber (Blick zum Hotel = -z), einige am Rand, Kinder kleiner
  const spots=[];const cr=rng(77);for(let i=0;i<20;i++){const x=-9+i*.95+(cr()-.5)*.4;const z=1.6+(i%3)*.55+cr()*.25,r=Math.PI+(cr()-.5)*.5;if(Math.abs(x+1.8)<1.4)continue;spots.push([x,z,r,{s:i%7===3?.75:1}])}
  for(let i=0;i<6;i++)spots.push([-18+i*1.4,-3.2+(i%2)*.3,null,{}]);
  const CROWD=crowd(G,spots,{seed:91,hats:.45,face:.15,flat:true});
  const crowdG=new THREE.Group();G.add(crowdG);CROWD.list.forEach(e=>{crowdG.attach(e.g)});
  G.traverse(o=>{if(o.isMesh&&!o.material.userData?.sky&&o.castShadow===undefined)o.castShadow=true});

  const lights={'toy-day':{toLight:[-.45,.85,.62],center:[0,2,-3],extent:22}};
  let lastT=-1;
  return {G,origin,outdoor:true,hotel:H,
    fog:{'toy-day':[0xd2e6f6,45,190],day:[0xd2e6f6,45,190]},
    lighting:lights,
    apply(o,t,preset,cam,lt){const R=CH.RISE;const rise=o.rise??0,fill=o.fill??0,front=o.front??0;const yH=rise*R;
      H.position.y=yH;road.material=(o.mud??0)>.5?roadWet:roadDry;
      fillG.visible=fill>.001;fillBox.scale.y=Math.max(.001,fill*R);fillBox.position.y=fill*R/2;
      frontG.visible=front>.001;frontBox.scale.y=Math.max(.001,front*R);frontBox.position.set(0,front*R/2+.06,-5.25);walkH.visible=front<.001;
      // Treppe von Gehweghöhe bis zur Türschwelle
      const g0=Math.max(front*R,0)+.12,top=yH+CH.SILL;const hgt=top-g0;const n=Math.max(0,Math.min(16,Math.round(Math.abs(hgt)/.17)));const sh=n?hgt/n:0;
      STEPS.forEach((s,i)=>{s.visible=i<n&&hgt>.05;if(!s.visible)return;const yy=g0+sh*(i+1)-.1;s.position.set(0,yy,CH.FZ+.18+(n-1-i)*.34+.17);s.scale.y=1});
      // Graben + Jacks
      WK.visible=!!o.works;if(o.works){const gap=yH;darkGap.scale.y=Math.max(.001,gap);darkGap.position.y=gap/2-.02;darkGap.visible=gap>.02;
        CRIBS.forEach(lay=>lay.forEach((b,k)=>{b.visible=(k*.12+.12)<=gap+.02}));
        // Halbdrehungen: Stange schwingt 0 -> 180° in 0.45 s nach jedem Signal, leicht versetzt je Mann
        const cr=o.crank||[];JACKS.forEach((J,i)=>{const L=gap+.02;J.sc.scale.y=L;J.sc.position.y=.5+L/2-.02;J.head.position.y=.5+L-.04;J.barG.position.y=.5+L-.12;
          let ang=rise*40;for(const c of cr){const k=Math.min(1,Math.max(0,((lt??0)-c-(i%5)*.03)/.45));ang+=k*Math.PI}J.barG.rotation.y=ang+J.ph*.0});
        WORK.update(t);
        WORK.list.forEach((e,i)=>{let push=0;for(const c of cr){const k=((lt??0)-c-(i%5)*.03)/.45;if(k>0&&k<1)push=Math.sin(k*Math.PI)}e.body.rotation.x=-.25*push+Math.sin(t*1.3+e.ph)*.03;e.body.position.z=push*.08})}
      // Rohre
      const pp=o.pipes??0;PIPES.forEach(([p,rg],i)=>{const v=i<pp*PIPES.length;p.visible=rg.visible=v});pipeWag.visible=pp>0&&pp<1;
      crowdG.visible=o.crowd!==false;crowdG.position.y=fill*R;WAG.forEach(w=>w.position.y=fill*R);pipeWag.position.y=fill*R;CROWD.update(t,{cheer:o.cheer?1:0});notice.visible=nb.visible=!!o.cholera;nposts.forEach(p=>p.visible=!!o.cholera);
      roofFlags.forEach(f=>f.userData.wave(t));
    }};
}
