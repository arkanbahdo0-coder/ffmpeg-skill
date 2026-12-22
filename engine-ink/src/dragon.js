// Haustier-Drache als flache 2D-Figur im Dave-Stil (Corrupted Blood, 22.12.2026). Eigenes Design.
// Weiche Form: jede Ebene wird als Maske gemalt, weichgezeichnet und per Schwelle geschärft. Dadurch verschmelzen Kopf, Rumpf,
// Beine und Schwanz zu einer durchgehenden Kurve; die Tuschekontur ist die verdickte Maske (gleiche Breite wie Dave).
// Schatten: weiche Sichel auf der lichtabgewandten Seite (Prinzip aus cartoon-shorts-kit, Code eigen).
// Gewählter Entwurf: B „Tropfen“ (A und C: Commit 51a417a6). Ansichten front, q (schräg vorne), side; Posen sit, stand; vier Gesichter.
// Koordinaten: x nach rechts, y nach oben negativ, Boden y=0, Maßstab wie Dave (820 px/m).
const INK='#1c1614',OL=12,S=1300,OX=700,OY=1120;
const cv=()=>{const c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d',{willReadFrequently:true});return {c,x}};
let A,B,M,O;const init=()=>{if(!A){A=cv();B=cv();M=cv();O=cv()}};
const clr=q=>{q.x.setTransform(1,0,0,1,0,0);q.x.globalCompositeOperation='source-over';q.x.globalAlpha=1;q.x.filter='none';q.x.clearRect(0,0,S,S)};
// Malhilfen für Masken (Füllfarbe egal)
export const el=(x,cx,cy,rx,ry,rot=0)=>{x.beginPath();x.ellipse(cx,cy,rx,ry,rot,0,7);x.fill()};
export const tube=(x,p,r)=>{const n=90,c=(a,b,d,e,t)=>.5*(2*b+(d-a)*t+(2*a-5*b+4*d-e)*t*t+(3*b-a-3*d+e)*t*t*t),k=p.length-1,g=i=>Math.max(0,Math.min(k,i));
  for(let i=0;i<=n;i++){const u=i/n*k,j=Math.min(k-1,Math.floor(u)),t=u-j,f=q=>c(q[g(j-1)],q[j],q[j+1],q[g(j+2)],t);const px=f(p.map(v=>v[0])),py=f(p.map(v=>v[1])),q=f(r);x.beginPath();x.arc(px,py,Math.max(.5,q),0,7);x.fill()}};
const path=(x,f)=>{x.beginPath();f(x);x.closePath();x.fill()};

// Eine Ebene: shape(x) malt die Maske, inner(x) malt Flecken/Bauch (auf die Form beschnitten). light = Richtung zum Licht im Bild.
function layer(out,{shape,inner,color,shade,blur=16,light=[-.6,-.8],sh=26,ol=OL,flatFoot=false}){
  clr(A);A.x.translate(OX,OY);A.x.fillStyle='#fff';shape(A.x);
  clr(M);M.x.filter=`blur(${blur}px)`;M.x.drawImage(A.c,0,0);M.x.filter='none';
  const d=M.x.getImageData(0,0,S,S),a=d.data,k=blur*.55;for(let i=3;i<a.length;i+=4){const v=((a[i]/255)-.5)*k+.5;a[i]=v<=0?0:v>=1?255:v*255;a[i-1]=a[i-2]=a[i-3]=255}
  if(flatFoot){const y=OY*S*4;a.fill(0,y)}M.x.putImageData(d,0,0);
  // Kontur = Maske rundum verschoben
  clr(O);for(let i=0;i<28;i++){const w=i/28*6.2832;O.x.drawImage(M.c,Math.cos(w)*ol,Math.sin(w)*ol)}O.x.globalCompositeOperation='source-in';O.x.fillStyle=INK;O.x.fillRect(0,0,S,S);
  out.drawImage(O.c,-OX,-OY);
  // Farbe, Schattensichel, Lichtkante, Innenzeichnung
  clr(B);B.x.drawImage(M.c,0,0);B.x.globalCompositeOperation='source-in';B.x.fillStyle=color;B.x.fillRect(0,0,S,S);B.x.globalCompositeOperation='source-atop';
  if(inner){B.x.save();B.x.translate(OX,OY);inner(B.x);B.x.restore()}
  if(shade){clr(A);A.x.filter='blur(7px)';A.x.drawImage(M.c,light[0]*sh,light[1]*sh);A.x.filter='none';A.x.globalCompositeOperation='source-out';A.x.fillStyle=shade;A.x.fillRect(0,0,S,S);B.x.globalAlpha=.5;B.x.drawImage(A.c,0,0);
    clr(A);A.x.filter='blur(3px)';A.x.drawImage(M.c,-light[0]*9,-light[1]*9);A.x.filter='none';A.x.globalCompositeOperation='source-out';A.x.fillStyle='#d8ffc8';A.x.fillRect(0,0,S,S);B.x.globalAlpha=.55;B.x.drawImage(A.c,0,0);B.x.globalAlpha=1}
  out.drawImage(B.c,-OX,-OY)}

const line=(x,w,f,c=INK)=>{x.strokeStyle=c;x.lineWidth=w;x.lineCap='round';x.lineJoin='round';x.beginPath();f(x);x.stroke()};
// Auge wie bei Dave: großes Weiß, dicke Kontur, schweres Lid in Hautfarbe; größere Pupille für „süß“
function eye(x,cx,cy,rx,ry,{lid=.2,look=[0,0],skin,pr=.52,tilt=0,red=0}){const e=new Path2D();e.ellipse(cx,cy,rx,ry,0,0,7);x.fillStyle='#fff';x.fill(e);x.save();x.clip(e);const px=cx+look[0]*rx*.35,py=cy+ry*.12+look[1]*ry*.35;
  x.fillStyle=INK;x.beginPath();x.ellipse(px,py,rx*pr,ry*pr*1.08,0,0,7);x.fill();if(red>0){x.save();x.globalAlpha=red;x.shadowColor='#ff2010';x.shadowBlur=26;line(x,rx*.17,q=>q.ellipse(px,py,rx*pr*.78,ry*pr*.84,0,0,7),'#ff2a18');line(x,rx*.06,q=>q.ellipse(px,py,rx*pr*.78,ry*pr*.84,0,0,7),'#ffc0a0');x.restore()}
  x.fillStyle=red>.5?'#ffd8c8':'#fff';el(x,px-rx*.17,py-ry*.22,rx*.17,ry*.17);el(x,px+rx*.17,py+ry*.2,rx*.08,ry*.08);
  const ly=cy-ry+2*ry*lid;x.fillStyle=skin;x.beginPath();x.moveTo(cx-rx-9,ly+tilt);x.quadraticCurveTo(cx,ly-ry*.2,cx+rx+9,ly-tilt);x.lineTo(cx+rx+9,cy-ry*1.4);x.lineTo(cx-rx-9,cy-ry*1.4);x.closePath();x.fill();x.restore();
  x.strokeStyle=INK;x.lineWidth=OL;x.stroke(e);x.save();x.beginPath();x.ellipse(cx,cy,rx+7,ry+7,0,0,7);x.clip();line(x,13,q=>{q.moveTo(cx-rx-2,ly+tilt);q.quadraticCurveTo(cx,ly-ry*.2,cx+rx+2,ly-tilt)});x.restore()}
const tooth=(x,cx,cy,w,h)=>{const p=new Path2D();p.moveTo(cx-w,cy);p.quadraticCurveTo(cx-w*.7,cy+h*.9,cx,cy+h);p.quadraticCurveTo(cx+w*.7,cy+h*.9,cx+w,cy);p.closePath();x.fillStyle='#fff';x.fill(p);x.strokeStyle=INK;x.lineWidth=7;x.lineJoin='round';x.stroke(p)};
const spot=(x,c,...L)=>{x.fillStyle=c;for(const [a,b,r,s=.8,rot=0] of L)el(x,a,b,r,r*s,rot)};
const toes=(x,cx,y=-6)=>{for(const k of [-1,1])line(x,8,q=>{q.moveTo(cx+k*15,y-4);q.quadraticCurveTo(cx+k*15+3,y-16,cx+k*14,y-25)})};

const C={g:'#58c96a',d:'#2c8f66',far:'#3da75f',spot:'#2f9f6e',belly:'#fbe9b8',horn:'#fff0cf',hs:'#cfae7a',wing:'#ffb45c',ws:'#d97f34'};
export const FACES={innocent:{lid:.05,pr:.62,mouth:'smile',look:[.1,-.12]},happy:{lid:.05,pr:.6,mouth:'open',look:[.1,.05]},shock:{lid:0,pr:.3,mouth:'o',look:[0,0]},cursed:{lid:.3,pr:.55,mouth:'grin',tilt:-15,look:[.1,.1]}};
// Glühende Adern: verästelte Linien, auf Kopf und Rumpf beschnitten
function veins(x,L,k){if(k<=0)return;x.save();x.shadowColor='#ff1808';x.shadowBlur=22;for(const [w,c,a] of [[17,'#b00c10',.75],[9,'#ff2a14',1],[3.5,'#ffd0a0',1]]){x.globalAlpha=a*k;for(const p of L)line(x,w*(p.w||1),q=>{q.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length-1;i++)q.quadraticCurveTo(p[i][0],p[i][1],(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2);q.lineTo(...p[p.length-1])},c)}x.restore()}
const th=(a,w)=>Object.assign(a,{w});
// Zustand st: view 'front'|'q'|'side', pose 'sit'|'stand', face, lid, look, headRot, walk (px Laufweg), flap, tail, curse 0..1, t
export function drawDragon(x,st={}){init();const {view='q',pose='sit',face='innocent',t=0}=st;let L=st.light||[-.6,-.8];const F={...FACES[face]};const cu=st.curse||0,c=C;const pulse=cu*(.78+.22*Math.sin(t*8));
  const ly=(o)=>layer(x,{light:L,...o});const blink=((t+1.3)%2.9)<.09&&face!=='shock';const lid=st.lid??(blink?1:F.lid);const look=st.look||F.look;
  const sway=(Math.sin(t*4.4)*24+Math.sin(t*1.7)*10)*(st.tail??1),flap=st.flap??Math.sin(t*3)*.08,br=Math.sin(t*2.4)*3;const W=st.walk;const bob=W!=null?-Math.abs(Math.sin(W/150*Math.PI))*14:0;
  // Füße: im Stand fest; beim Gehen steht der Fuß in der Standphase auf dem Boden (Versatz = -Laufweg), dann schwingt er vor
  const foot=(ph)=>{if(W==null)return [0,0];const A=view==='side'?80:24,u=((W/(4*A)+ph)%1+1)%1;if(view!=='side'){return u<.5?[0,0]:[0,-Math.sin((u-.5)*2*Math.PI)*46]}return u<.5?[A-4*A*u,0]:[-A+4*A*(u-.5),-Math.sin((u-.5)*2*Math.PI)*60]};
  const leg=(q,hx,hy,fx,ph,r=[64,50,46],toe=16)=>{const [dx,dy]=foot(ph);tube(q,[[hx,hy+bob],[(hx+fx+dx)/2+(dy?14:4),(hy-40)/2+dy*.7+bob*.5],[fx+dx,-36+dy]],r);el(q,fx+dx+toe,-26+dy,r[2]+14,31)};
  const toe=(fx,ph,o=16)=>{const [dx,dy]=foot(ph);toes(x,fx+dx+o+4,-6+dy)};
  const tail=q=>{const b=[-418+sway*.7,-170];tube(q,[[-150,-100+bob],[-290,-52],[-388+sway*.3,-84],b],[88,46,30,18]);path(q,p=>{const a=(X,Y)=>[X+sway,Y];p.moveTo(...a(-428,-352));p.bezierCurveTo(...a(-456,-296),...a(-506,-256),...a(-552,-206));p.bezierCurveTo(...a(-506,-214),...a(-466,-204),...a(-428,-158));p.bezierCurveTo(...a(-394,-204),...a(-356,-218),...a(-306,-216));p.bezierCurveTo(...a(-346,-262),...a(-394,-298),...a(-428,-352))})};
  const wingShape=(q,rx,ry,m=1,rot=0)=>{q.save();q.translate(rx,ry+bob);q.rotate(m*(flap+rot));q.scale(m,1);path(q,p=>{p.moveTo(0,0);p.bezierCurveTo(-20,-140,-160,-250,-304,-242);p.bezierCurveTo(-282,-208,-290,-176,-322,-150);p.bezierCurveTo(-274,-142,-256,-116,-266,-80);p.bezierCurveTo(-216,-86,-192,-62,-192,-24);p.bezierCurveTo(-140,-36,-70,-20,0,0)});q.restore()};
  const wing=(rx,ry,m=1,rot=0)=>{ly({color:c.wing,shade:c.ws,blur:9,sh:14,shape:q=>wingShape(q,rx,ry,m,rot)});x.save();x.translate(rx,ry+bob);x.rotate(m*(flap+rot));x.scale(m,1);line(x,8,p=>{p.moveTo(-110,-110);p.bezierCurveTo(-160,-152,-210,-170,-258,-180);p.moveTo(-110,-80);p.bezierCurveTo(-150,-100,-186,-110,-222,-112)},c.ws);x.restore()};
  // ---- Rumpf je Ansicht ----
  if(view==='front'){
    wing(-60,-230,1);wing(60,-230,-1);
    ly({color:c.far,shade:c.d,blur:13,shape:q=>{tube(q,[[90,-90],[230,-60],[318,-120],[322+sway*.5,-200]],[70,40,26,16]);path(q,p=>{const a=(X,Y)=>[X+sway*.6,Y];p.moveTo(...a(330,-350));p.bezierCurveTo(...a(300,-296),...a(256,-262),...a(214,-220));p.bezierCurveTo(...a(258,-226),...a(292,-214),...a(324,-176));p.bezierCurveTo(...a(356,-214),...a(392,-226),...a(436,-222));p.bezierCurveTo(...a(396,-262),...a(358,-300),...a(330,-350))})}});
    ly({color:c.g,shade:c.d,blur:16,flatFoot:true,shape:q=>{el(q,0,-226+bob,132,150+br);el(q,0,-122+bob,166,112);leg(q,-118,-110,-134,.5,[62,54,48],-8);leg(q,118,-110,134,0,[62,54,48],8);leg(q,-56,-170,-58,0,[56,48,46],0);leg(q,56,-170,58,.5,[56,48,46],0)},
      inner:q=>{q.fillStyle=c.belly;q.beginPath();q.ellipse(0,-220+bob,82,128,0,0,7);q.fill();spot(q,c.spot,[-126,-226,20],[132,-190,24],[-140,-120,18]);veins(q,[[[-120,-150],[-84,-190],[-60,-250],[-20,-280]],th([[-84,-190],[-36,-196],[-8,-230]],.7),[[118,-130],[86,-180],[70,-240],[30,-262]],th([[86,-180],[40,-172],[20,-140]],.7)],pulse)}});
    toe(-134,.5,-12);toe(134,0,4);toe(-58,0,-4);toe(58,.5,-4)
  }else if(pose==='sit'&&view==='q'){wing(-40,-220);
    ly({color:c.far,shade:c.d,flatFoot:true,shape:q=>{tube(q,[[92,-220],[108,-120],[110,-36]],[52,44,42]);el(q,126,-24,56,30)}});
    ly({color:c.g,shade:c.d,blur:13,flatFoot:true,shape:q=>{el(q,-26,-230,124,140+br,.1);el(q,-76,-118,160,120);tail(q);tube(q,[[30,-240],[34,-130],[34,-36]],[62,48,46]);el(q,50,-26,60,32);el(q,-76,-30,92,36)},
      inner:q=>{q.fillStyle=c.belly;q.beginPath();q.ellipse(64,-226,70,124,.08,0,7);q.fill();spot(q,c.spot,[-142,-256,26],[-196,-184,30],[-120,-206,15],[-286,-58,17],[-360,-72,13]);
        veins(q,[[[-300,-60],[-236,-96],[-190,-160],[-140,-196],[-96,-270],[-40,-300]],th([[-190,-160],[-150,-130],[-100,-150]],.7),th([[-140,-196],[-80,-210],[-46,-250]],.7),[[36,-60],[28,-120],[52,-176],[40,-240],[72,-290]],th([[52,-176],[92,-196],[104,-240]],.7),th([[-420,-200],[-404,-130],[-340,-80],[-300,-60]],.8)],pulse)}});
    toes(x,68);ly({color:c.g,shade:c.d,blur:13,flatFoot:true,shape:q=>{el(q,-112,-116,92,88,-.25);tube(q,[[-120,-70],[-96,-44],[-50,-34]],[60,42,34]);el(q,-34,-30,66,34)},inner:q=>{spot(q,c.spot,[-150,-150,24],[-96,-176,14]);veins(q,[[[-190,-120],[-140,-130],[-100,-96],[-50,-60]],th([[-140,-130],[-110,-164]],.7)],pulse)}});toes(x,-6);toes(x,-34)
  }else{const sd=view==='side',up=sd&&W!=null?-62:0,rx=up?-14:0,ry=up?-24:0;   // Gang von der Seite: Rumpf höher, damit die Beine frei laufen
    if(sd)wing(-40,-270,1,.06);else wing(-60,-250,1,.04);
    ly({color:c.far,shade:c.d,blur:13,flatFoot:true,shape:q=>{leg(q,sd?84:104,-190,sd?92:122,.5,[58,46,43]);leg(q,-130,-170,sd?-104:-86,0,[66,48,43])}});
    ly({color:c.g,shade:c.d,blur:15,flatFoot:true,shape:q=>{el(q,-60,-196+bob+up,168,118+br+ry);el(q,20,-250+bob+up*.4,118+rx,130+ry,.2);q.save();q.translate(0,up+bob);tail(q);q.restore();leg(q,34,-190,sd?34:44,0,[70,52,47]);leg(q,-150,-160,sd?-164:-162,.5,[84,55,48])},
      inner:q=>{q.translate(0,up*.8);q.fillStyle=c.belly;q.beginPath();if(sd)q.ellipse(104,-220+bob,50,up?96:120,.25,0,7);else q.ellipse(74,-226+bob,72,118,.15,0,7);q.fill();spot(q,c.spot,[-140,-280,28],[-196,-214,24],[-96,-236,15],[-270,-68,17],[-350,-70,13]);
        veins(q,[[[-300,-60],[-230,-110],[-180,-190],[-110,-210],[-60,-280]],th([[-180,-190],[-160,-120],[-172,-70]],.8),th([[-110,-210],[-70,-160],[-20,-170]],.7),[[36,-60],[30,-130],[56,-190],[40,-260]],th([[56,-190],[96,-206],[106,-250]],.7),th([[-420,-200],[-404,-130],[-340,-80],[-300,-60]],.8)],pulse)}});
    toe(sd?34:44,0);toe(sd?-164:-162,.5)}
  // ---- Kopf (dreht um den Hals) ----
  const hr=(st.headRot||0)+Math.sin(t*1.5)*.05,hy=(st.headDY||0)+bob*1.3+br;const H=(q,f)=>{q.save();q.translate(0,-400+hy);q.rotate(hr);q.translate(0,400);f(q);q.restore()};
  const fr=view==='front',sd=view==='side';
  ly({color:c.horn,shade:c.hs,blur:9,sh:12,shape:q=>H(q,q=>{if(fr){for(const m of [-1,1])tube(q,[[m*84,-690],[m*112,-748],[m*168,-770]],[37,28,14])}else{tube(q,[[-70,-688],[-112,-740],[-172,-746]],[38,29,14]);tube(q,sd?[[30,-712],[10,-768],[-42,-790]]:[[104,-704],[92,-762],[46,-796]],[34,26,13])}})});
  ly({color:c.g,shade:c.d,blur:24,sh:32,shape:q=>H(q,q=>{if(fr){el(q,0,-552,192,182);el(q,0,-462,208,122);el(q,0,-430,140,86)}else if(sd){el(q,4,-552,186,182);el(q,40,-466,186,118);el(q,160,-444,112,80)}else{el(q,20,-552,190,182);el(q,26,-462,204,122);el(q,110,-440,128,90)}}),
    inner:q=>H(q,q=>{spot(q,c.spot,...(fr?[[-60,-716,36,.65],[4,-728,18,.7],[-138,-650,26],[142,-640,20]]:[[-22,-716,36,.65],[-88,-656,28],[-132,-584,17],[44,-722,18,.7]]));
      spot(q,'rgba(255,166,150,.85)',...(fr?[[-140,-446,32,.6],[140,-446,32,.6]]:sd?[[24,-440,34,.6]]:[[-84,-442,34,.6],[212,-448,20,.9]]));
      veins(q,fr?[[[-190,-560],[-168,-620],[-120,-664],[-60,-676]],th([[-120,-664],[-104,-710]],.7),[[190,-540],[172,-620],[116,-672]],th([[172,-620],[180,-660]],.7),[[-190,-440],[-120,-400],[-80,-360]],[[190,-440],[130,-396],[96,-352]]]
        :[[[-160,-520],[-128,-600],[-74,-640],[-50,-700]],th([[-128,-600],[-150,-650]],.7),th([[-74,-640],[-20,-664],[30,-700]],.8),[[-170,-470],[-110,-440],[-60,-390],[0,-370]],th([[-110,-440],[-90,-480]],.7),...(sd?[]:[[[204,-620],[160,-664],[100,-680]]])],pulse)})});
  H(x,x=>{const E=(cx,cy,rx,ry,m,lk=look)=>eye(x,cx,cy,rx,ry,{skin:c.g,lid,look:lk,pr:F.pr,tilt:(F.tilt||4)*m,red:pulse});
    if(fr){E(-82,-548,76,92,1);E(82,-548,76,92,-1)}else if(sd){E(98,-556,62,92,-.6,[look[0]+.35,look[1]])}else{E(4,-548,78,94,1,[look[0]+.15,look[1]]);E(170,-552,60,90,-1)}
    const nx=fr?0:sd?222:131,ny=fr?-436:-440;line(x,9,p=>{if(sd){p.moveTo(nx,-470);p.quadraticCurveTo(nx+10,-478,nx+16,-468)}else{p.moveTo(nx-19,ny);p.lineTo(nx-15,ny+6);p.moveTo(nx+19,ny-1);p.lineTo(nx+17,ny+5)}});
    const x0=fr?-88:sd?104:24,x1=fr?88:sd?250:204,my=-410,mx=(x0+x1)/2,mw=x1-x0,m=st.mouth||F.mouth;
    if(m==='smile'){tooth(x,x1-52,my+27,13,23);line(x,11,p=>{p.moveTo(x0,my);p.bezierCurveTo(x0+mw*.2,my+44,x1-mw*.3,my+38,x1,my-2)})}
    else if(m==='o'){x.fillStyle='#5a1420';x.beginPath();x.ellipse(mx,my+16,mw*.16,34,0,0,7);x.fill();line(x,11,p=>p.ellipse(mx,my+16,mw*.16,34,0,0,7))}
    else{const p=new Path2D();p.moveTo(x0,my-4);p.quadraticCurveTo(mx,my+(m==='open'?16:22),x1,my-6);p.bezierCurveTo(x1-mw*.1,my+(m==='open'?82:56),x0+mw*.16,my+(m==='open'?86:62),x0,my-4);p.closePath();x.fillStyle='#5a1420';x.fill(p);x.save();x.clip(p);x.fillStyle='#ff7f7a';el(x,mx,my+74,mw*.3,30);x.restore();
      if(m==='open')tooth(x,x1-50,my+4,13,24);else{tooth(x,x1-44,my+4,14,30);tooth(x,x0+44,my+4,14,30)}x.strokeStyle=INK;x.lineWidth=11;x.lineJoin='round';x.stroke(p)}})}

// ---- Figur in der 3D-Welt: Tafel zur Kamera, echter Schlagschatten (wie makeCharacter), Kontaktschatten setzt das Set ----
export function makeDragon(THREE,parent){const P=820,c=document.createElement('canvas');c.width=1300;c.height=1160;const x=c.getContext('2d');const map=new THREE.CanvasTexture(c);map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=8;
  const geo=new THREE.PlaneGeometry(1300/P,1160/P);geo.translate(0,(1160/2-40)/P,0);const G=new THREE.Group();parent.add(G);
  const mat=new THREE.MeshBasicMaterial({map,alphaTest:.5});mat.userData.blobToneMap=true;const m=new THREE.Mesh(geo,mat);m.userData.noAO=true;G.add(m);
  const sh=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map,alphaTest:.5,colorWrite:false,depthWrite:false,shadowSide:THREE.DoubleSide}));sh.castShadow=true;sh.userData.noAO=true;sh.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map,alphaTest:.5});G.add(sh);
  const mk=new THREE.Mesh(geo,new THREE.ShaderMaterial({uniforms:{map:{value:map}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D map;varying vec2 vUv;void main(){if(texture2D(map,vUv).a<.5)discard;gl_FragColor=vec4(1.);}'}));mk.layers.set(2);mk.userData.noAO=true;m.add(mk);
  return {G,mat,update(st,{pos,scale,cam,origin,toLight}){G.visible=scale>.01;if(!G.visible)return;G.position.set(...pos);G.scale.setScalar(scale);const wx=cam.position.x-origin.x-pos[0],wz=cam.position.z-origin.z-pos[2];m.rotation.y=Math.atan2(wx,wz);sh.rotation.y=Math.atan2(toLight[0],toLight[2]);
    const rx=Math.cos(m.rotation.y)*toLight[0]-Math.sin(m.rotation.y)*toLight[2];const f=st.flip?-1:1,l=Math.hypot(rx,toLight[1]);
    x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,1300,1160);x.translate(st.flip?560:740,1120);x.scale(f,1);drawDragon(x,{...st,light:[rx/l*f,-toLight[1]/l]});map.needsUpdate=true}}}
