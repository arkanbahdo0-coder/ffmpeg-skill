// Set: Schreibtisch-Einschübe für „The Emu War“ (eigene Gestaltung). Holztisch, darauf je Shot eine Karte aus Papier (Canvas-Textur):
// Zustände: card {kind:'map'|'cal'|'count'|'paper'|'report'|'blue', …} (Parameter je Art, siehe cardTex), stamp 0..1 (roter Stempel auf der Karte fällt),
//   lines (report: wie viele Zeilen getippt sind), bullets 0..10 (Patronen fallen nacheinander in eine Reihe, mit Feder daneben),
//   marbles 0..1 (Beutel platzt, Murmeln rollen auseinander), scope (bool: Zielfernrohr-Kreis sucht über den Murmeln).
import * as THREE from 'three';
import {box,cyl,sph,at,outline,paint,tex,rng,grime,noAO,planksTex} from '../common.js';

const AUS=[[113.5,-22],[114,-26],[115,-30],[115,-33.6],[117.5,-35],[121,-33.8],[124,-33],[126,-32.3],[131,-31.5],[134,-32.7],[135.6,-34.8],[137.5,-33],[137.8,-35.8],[139.5,-35.6],[140.5,-38],[144,-38.3],[146.4,-39.1],[150,-37.5],[151.3,-33.5],[153.3,-29],[153,-25.5],[150.7,-22.5],[146.3,-19],[145.4,-15],[143.5,-14],[142.5,-10.7],[141.6,-12.8],[141.5,-17],[139.5,-17.5],[136.5,-15.5],[136.7,-12.3],[132.6,-11.5],[130,-12.6],[129.5,-15],[126.5,-14],[124,-16.4],[122.2,-18],[121,-19.6],[117,-20.7]];
const INKC='#231a17',PAPER='#f6ecd2',RED='#c9342b';
function paperBg(x,w,h,seed,col=PAPER){x.fillStyle=col;x.fillRect(0,0,w,h);grime(x,w,h,500,rng(seed),'#a8865a');x.strokeStyle='rgba(35,26,23,.55)';x.lineWidth=10;x.strokeRect(5,5,w-10,h-10)}
function T(x,s,px,py,font,col=INKC,al='center'){x.fillStyle=col;x.font=font;x.textAlign=al;x.textBaseline='middle';x.fillText(s,px,py)}

// Karten-Texturen (W×H in Pixeln, Seitenverhältnis bestimmt die Plane)
const CARDS={
  map:()=>[1400,1200,(x,w,h)=>{x.fillStyle='#7cc3c9';x.fillRect(0,0,w,h);grime(x,w,h,400,rng(3201),'#4f9aa2');
    const P=(lon,lat)=>[(lon-110)/46*w,(-7-lat)/36*h];
    x.beginPath();AUS.forEach((p,i)=>{const q=P(...p);i?x.lineTo(...q):x.moveTo(...q)});x.closePath();x.fillStyle='#f6e6b8';x.fill();
    x.save();x.clip();x.fillStyle='#ffc46a';x.fillRect(0,0,P(129,0)[0],h);
    // Weizengürtel: grün-goldene Schraffur östlich von Perth
    x.beginPath();[[115.8,-29],[118.8,-28.6],[120.5,-31.5],[119.5,-34],[116.6,-34.2]].forEach((p,i)=>{const q=P(...p);i?x.lineTo(...q):x.moveTo(...q)});x.closePath();x.fillStyle='#d8c24a';x.fill();
    x.strokeStyle='rgba(110,120,40,.7)';x.lineWidth=5;for(let k=-20;k<40;k++){x.beginPath();x.moveTo(k*30,0);x.lineTo(k*30+h,h);x.stroke()}x.restore();
    x.beginPath();AUS.forEach((p,i)=>{const q=P(...p);i?x.lineTo(...q):x.moveTo(...q)});x.closePath();x.lineWidth=8;x.strokeStyle=INKC;x.lineJoin='round';x.stroke();
    x.setLineDash([26,16]);x.lineWidth=6;x.beginPath();x.moveTo(...P(129,-14.9));x.lineTo(...P(129,-31.6));x.stroke();x.setLineDash([]);
    T(x,'WESTERN',...P(121,-24),'900 64px Poppins');T(x,'AUSTRALIA',...P(121,-26.2),'900 64px Poppins');
    T(x,'WHEATBELT',...P(118,-35.6),'900 44px Poppins','#5a4a10');
    const pc=P(115.9,-31.9);x.fillStyle=RED;x.beginPath();x.arc(pc[0],pc[1],14,0,7);x.fill();T(x,'Perth',pc[0]-70,pc[1],'700 40px Poppins',INKC);
    x.strokeStyle=INKC;x.lineWidth=14;x.strokeRect(7,7,w-14,h-14)}],
  // Kalender: große Zahl = Einsatztag (day), Datum klein in der Kopfzeile (m d) – sonst widersprechen sich „4“ und „DAY 3“
  cal:({m='NOV',d=2,day=1})=>[800,1000,(x,w,h)=>{paperBg(x,w,h,3210,'#fbf6ea');x.fillStyle=RED;x.fillRect(10,10,w-20,230);
    for(let k=0;k<6;k++){x.fillStyle='#3a3030';x.beginPath();x.arc(110+k*116,40,16,0,7);x.fill()}
    T(x,m+' '+d+', 1932',w/2,150,'900 96px Poppins','#fbf6ea');T(x,'DAY',w/2,330,'900 120px Poppins',RED);T(x,String(day),w/2,640,'900 430px Poppins')}],
  count:({big='2,500',small='BULLETS',top=''})=>[1100,800,(x,w,h)=>{paperBg(x,w,h,3220,'#e9dcb8');
    if(top)T(x,top,w/2,140,'900 90px Poppins',RED);T(x,big,w/2,top?400:360,'900 300px Poppins');T(x,small,w/2,top?640:600,'900 120px Poppins')}],
  tally:({n=12})=>[1100,800,(x,w,h)=>{paperBg(x,w,h,3225,'#e9dcb8');x.strokeStyle=INKC;x.lineWidth=22;x.lineCap='round';
    for(let i=0;i<n;i++){const g=Math.floor(i/5),k=i%5,x0=150+g*300;
      if(k<4){x.beginPath();x.moveTo(x0+k*55,220);x.lineTo(x0+k*55+8,520);x.stroke()}else{x.beginPath();x.moveTo(x0-30,470);x.lineTo(x0+200,270);x.stroke()}}
    T(x,String(n),w/2,670,'900 150px Poppins',RED)}],
  paper:()=>[1000,1300,(x,w,h)=>{paperBg(x,w,h,3230,'#efe6d0');T(x,'THE DAILY DISPATCH',w/2,110,'italic 900 74px Georgia,serif');
    x.fillStyle=INKC;x.fillRect(50,170,w-100,8);x.fillRect(50,186,w-100,3);T(x,'NOVEMBER 1932',w/2,230,'700 36px Georgia,serif');
    T(x,'EMU WAR',w/2,420,'900 210px Poppins');T(x,'MPs ask: will the',w/2,600,'italic 700 70px Georgia,serif');T(x,'emus get medals?',w/2,690,'italic 700 70px Georgia,serif');
    x.fillStyle='#cdbf9e';x.fillRect(60,780,w*.42,420);x.strokeStyle=INKC;x.lineWidth=5;x.strokeRect(60,780,w*.42,420);
    x.fillStyle='rgba(35,26,23,.5)';for(let k=0;k<11;k++){x.fillRect(w*.5,790+k*38,w*.44-(k%4)*30,14)}}],
  report:({lines=2})=>[1000,1300,(x,w,h)=>{paperBg(x,w,h,3240,'#f8f3e4');T(x,'REPORT',w/2,130,'900 96px "Courier New",monospace');
    x.fillStyle=INKC;x.fillRect(80,190,w-160,6);T(x,'Maj. G.P.W. Meredith',w/2,260,'700 52px "Courier New",monospace');
    const L=[['BIRDS:','986'],['ROUNDS:','9,860'],['PER BIRD:','10']];
    L.slice(0,lines).forEach(([a,b],i)=>{T(x,a,110,470+i*230,'900 92px "Courier New",monospace',INKC,'left');T(x,b,w-110,470+i*230,'900 120px "Courier New",monospace',i===2?RED:INKC,'right')})}],
  blue:()=>[1000,1300,(x,w,h)=>{x.fillStyle='#1f4f8a';x.fillRect(0,0,w,h);x.strokeStyle='rgba(220,235,255,.18)';x.lineWidth=2;
    for(let k=0;k<w;k+=50){x.beginPath();x.moveTo(k,0);x.lineTo(k,h);x.stroke()}for(let k=0;k<h;k+=50){x.beginPath();x.moveTo(0,k);x.lineTo(w,k);x.stroke()}
    x.strokeStyle='#e9f2ff';x.lineWidth=9;x.lineJoin='round';x.lineCap='round';
    x.beginPath();x.ellipse(470,720,250,170,-.12,0,7);x.stroke();                                    // Körper
    x.beginPath();x.moveTo(640,600);x.bezierCurveTo(700,500,690,380,700,260);x.stroke();               // Hals
    x.beginPath();x.ellipse(735,235,55,42,0,0,7);x.stroke();x.beginPath();x.moveTo(785,245);x.lineTo(850,262);x.lineTo(785,268);x.stroke(); // Kopf, Schnabel
    x.beginPath();x.arc(748,226,9,0,7);x.fillStyle='#e9f2ff';x.fill();
    for(const lx of [410,520]){x.beginPath();x.moveTo(lx,870);x.lineTo(lx-15,1050);x.lineTo(lx+30,1130);x.moveTo(lx-15,1130);x.lineTo(lx+70,1130);x.stroke()}
    x.setLineDash([22,14]);x.lineWidth=6;for(let k=0;k<5;k++){x.beginPath();x.moveTo(260+k*95,600+k*8);x.lineTo(260+k*95,860-k*6);x.stroke()}x.setLineDash([]);  // Panzerplatten
    T(x,'EMU  Mk I',w/2,110,'900 100px Poppins','#e9f2ff');
    x.lineWidth=4;x.beginPath();x.moveTo(300,620);x.lineTo(160,450);x.stroke();T(x,'ARMOUR:',170,395,'900 48px Poppins','#ffd23f');T(x,'FEATHERS',170,450,'900 48px Poppins','#ffd23f');
    x.strokeRect(14,14,w-28,h-28)}]};
function cardTex(c){const [w,h,draw]=CARDS[c.kind](c);return {t:tex(w,h,draw),aspect:h/w}}
function stampTex(s){return tex(700,320,(x,w,h)=>{x.strokeStyle=RED;x.lineWidth=22;x.beginPath();x.roundRect(14,14,w-28,h-28,30);x.stroke();T(x,s,w/2,h/2+8,'900 210px Poppins',RED)})}
function featherTex(){return tex(256,768,(x,w,h)=>{x.clearRect(0,0,w,h);x.strokeStyle='#4a3a2e';x.lineWidth=8;x.beginPath();x.moveTo(w/2,h-10);x.quadraticCurveTo(w/2+20,h/2,w/2-10,20);x.stroke();
  x.strokeStyle='#6b5a4a';x.lineWidth=5;for(let k=0;k<26;k++){const y=60+k*24,s=k%2?1:-1;x.beginPath();x.moveTo(w/2+k*.4,y);x.quadraticCurveTo(w/2+s*70,y-10,w/2+s*(90-k),y+40);x.stroke()}})}

export function buildEmuDesk(scene,origin){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(3200);
  const desk=new THREE.Mesh(new THREE.PlaneGeometry(10,8),new THREE.MeshStandardMaterial({map:planksTex(10,8,3202,{base:'#b98552',pw:.35}),roughness:.8}));desk.rotation.x=-Math.PI/2;desk.receiveShadow=true;G.add(desk);
  const back=new THREE.Mesh(new THREE.PlaneGeometry(16,9),new THREE.MeshStandardMaterial({color:'#4a5a3a',roughness:.95}));back.position.set(0,3,-3.8);G.add(back);
  // Karte (eine Plane, Textur je Zustand aus dem Cache)
  const CW=2.4;const card=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshStandardMaterial({roughness:.85}));card.rotation.x=-Math.PI/2;card.position.y=.006;card.receiveShadow=true;G.add(noAO(card));
  const csh=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({color:'#000',transparent:true,opacity:.25}));csh.rotation.x=-Math.PI/2;csh.position.set(.04,.003,.05);G.add(noAO(csh));
  const CC={};
  const stamp=new THREE.Mesh(new THREE.PlaneGeometry(.9,.41),new THREE.MeshBasicMaterial({transparent:true,depthWrite:false}));stamp.rotation.x=-Math.PI/2;G.add(noAO(stamp));const SC={};
  // Patronen-Reihe + Feder
  const brass=paint('#e8b850',{seed:3250,metal:.25,rough:.35}),lead=paint('#8a6a50',{seed:3251,metal:.3});const BUL=[];
  for(let k=0;k<10;k++){const g=new THREE.Group();const c=outline(cyl(.05,.05,.32,brass,14),1.08,.85,{boil:false});c.position.y=.16;g.add(c);const tip=sph(.05,lead);tip.scale.y=1.6;tip.position.y=.32;g.add(tip);
    g.rotation.x=Math.PI/2;g.position.set(-.6+k*.13,.045,.95);G.add(g);BUL.push(g)}
  const feather=new THREE.Mesh(new THREE.PlaneGeometry(.35,1.05),new THREE.MeshStandardMaterial({map:featherTex(),transparent:true,alphaTest:.3,side:THREE.DoubleSide}));feather.rotation.set(-Math.PI/2,0,-.5);feather.position.set(.82,.01,.95);G.add(noAO(feather));
  // Murmelbeutel + Murmeln + Zielfernrohr-Kreis
  const bag=sph(.32,paint('#8a6a44',{seed:3260,rough:.95}));bag.scale.set(1,.7,1);bag.position.set(0,.2,0);G.add(bag);
  const MC=['#2f8fd8','#ff5d5d','#ffd23f','#3fc98a','#b06ad8','#ff9a3d'];const MB=[];
  for(let k=0;k<34;k++){const m=sph(.07,new THREE.MeshStandardMaterial({color:MC[k%6],roughness:.08,metalness:.1}));G.add(m);MB.push({m,a:r()*Math.PI*2,d:.6+r()*1.9,b:r()})}
  const ring=new THREE.Group();const rr=new THREE.Mesh(new THREE.TorusGeometry(.42,.03,8,40),new THREE.MeshBasicMaterial({color:'#1a1a1a'}));ring.add(rr);
  for(const a of [0,1,2,3]){const l=new THREE.Mesh(new THREE.BoxGeometry(.26,.02,.02),new THREE.MeshBasicMaterial({color:'#1a1a1a'}));l.position.set(Math.cos(a*Math.PI/2)*.3,Math.sin(a*Math.PI/2)*.3,0);l.rotation.z=a*Math.PI/2;ring.add(l)}
  ring.rotation.x=-Math.PI/2;G.add(noAO(ring));
  const lamp={pos:[-1.6,2.4,.8],color:'#ffd59a',intensity:.6,distance:7};
  return {G,origin,
    lighting:{'office-lamp':{toLight:[-.5,.8,.6],center:[0,0,0],extent:3.4,keyI:1.5,ambI:1.0,practicals:[lamp]},
              'day-interior-window':{toLight:[-.5,.8,.6],center:[0,0,0],extent:3.4,keyI:1.0,ambI:.4},
              'night-lamp':{toLight:[-.4,.9,.5],center:[0,0,0],extent:3.4,keyI:.55,ambI:.25,practicals:[{...lamp,intensity:1.1}]}},
    apply(o,t,preset,cam,lt){
      const c=o.card;card.visible=csh.visible=!!c;
      if(c){const key=JSON.stringify(c);if(!CC[key])CC[key]=cardTex(c);const C=CC[key];card.material.map=C.t;card.material.needsUpdate=true;
        const s=c.size||CW;card.scale.set(s,s*C.aspect,1);csh.scale.set(s+.08,s*C.aspect+.08,1);card.rotation.z=csh.rotation.z=c.rot||0}
      const st=o.stamp;stamp.visible=st!=null&&st>0;if(stamp.visible){const s=o.stampText||'1932';if(!SC[s])SC[s]=stampTex(s);stamp.material.map=SC[s];
        const u=Math.min(1,st);const drop=1-Math.pow(1-u,3);stamp.scale.setScalar(1+(1-drop)*1.2);stamp.material.opacity=Math.min(1,u*2);const sp=o.stampAt||[.6,.55];stamp.position.set(sp[0],.012+(1-drop)*.5,sp[1]);stamp.rotation.z=-.18}
      const nb=o.bullets??-1;BUL.forEach((g,k)=>{const u=Math.max(0,Math.min(1,nb-k));g.visible=nb>=0&&u>0;g.position.y=.045+(1-u)*.5});feather.visible=nb>=0;
      const mk=o.marbles;bag.visible=mk!=null;MB.forEach(b=>{b.m.visible=mk!=null&&mk>0;if(b.m.visible){const e=1-Math.pow(1-Math.min(1,mk),2.4);const d=b.d*e;
        b.m.position.set(Math.cos(b.a)*d,.07+Math.abs(Math.sin(e*Math.PI*(2+b.b*2)))*.12*(1-e),Math.sin(b.a)*d*.75)}});
      if(mk!=null){bag.scale.set(1+Math.min(1,mk)*.2,.7-Math.min(1,mk)*.45,1+Math.min(1,mk)*.2)}
      ring.visible=!!o.scope;if(ring.visible){ring.position.set(Math.sin(lt*2.3)*.14,.6,.15+Math.cos(lt*1.7)*.18);ring.scale.setScalar(.75)}}};
}
