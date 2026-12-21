// Haustier-Drache als flache 2D-Figur im Dave-Stil (Corrupted Blood, 22.12.2026). Eigenes Design.
// Weiche Form: jede Ebene wird als Maske gemalt, weichgezeichnet und per Schwelle geschärft. Dadurch verschmelzen Kopf, Rumpf,
// Beine und Schwanz zu einer durchgehenden Kurve; die Tuschekontur ist die verdickte Maske (gleiche Breite wie Dave).
// Schatten: weiche Sichel auf der lichtabgewandten Seite (Prinzip aus cartoon-shorts-kit, Code eigen).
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
function eye(x,cx,cy,rx,ry,{lid=.2,look=[0,0],skin,pr=.52,tilt=0}){const e=new Path2D();e.ellipse(cx,cy,rx,ry,0,0,7);x.fillStyle='#fff';x.fill(e);x.save();x.clip(e);const px=cx+look[0]*rx*.35,py=cy+ry*.12+look[1]*ry*.35;
  x.fillStyle=INK;x.beginPath();x.ellipse(px,py,rx*pr,ry*pr*1.08,0,0,7);x.fill();x.fillStyle='#fff';el(x,px-rx*.17,py-ry*.22,rx*.17,ry*.17);el(x,px+rx*.17,py+ry*.2,rx*.08,ry*.08);
  const ly=cy-ry+2*ry*lid;x.fillStyle=skin;x.beginPath();x.moveTo(cx-rx-9,ly+tilt);x.quadraticCurveTo(cx,ly-ry*.2,cx+rx+9,ly-tilt);x.lineTo(cx+rx+9,cy-ry*1.4);x.lineTo(cx-rx-9,cy-ry*1.4);x.closePath();x.fill();x.restore();
  x.strokeStyle=INK;x.lineWidth=OL;x.stroke(e);x.save();x.beginPath();x.ellipse(cx,cy,rx+7,ry+7,0,0,7);x.clip();line(x,13,q=>{q.moveTo(cx-rx-2,ly+tilt);q.quadraticCurveTo(cx,ly-ry*.2,cx+rx+2,ly-tilt)});x.restore()}
const tooth=(x,cx,cy,w,h)=>{const p=new Path2D();p.moveTo(cx-w,cy);p.quadraticCurveTo(cx-w*.7,cy+h*.9,cx,cy+h);p.quadraticCurveTo(cx+w*.7,cy+h*.9,cx+w,cy);p.closePath();x.fillStyle='#fff';x.fill(p);x.strokeStyle=INK;x.lineWidth=7;x.lineJoin='round';x.stroke(p)};
const spot=(x,c,...L)=>{x.fillStyle=c;for(const [a,b,r,s=.8,rot=0] of L)el(x,a,b,r,r*s,rot)};
const toes=(x,cx,y=-6)=>{for(const k of [-1,1])line(x,8,q=>{q.moveTo(cx+k*15,y-4);q.quadraticCurveTo(cx+k*15+3,y-16,cx+k*14,y-25)})};

const C={a:{g:'#4ecb71',d:'#2b9a63',far:'#36ad62',spot:'#2fae68',belly:'#f7eeb0',horn:'#ffd27a',hs:'#d9953f',wing:'#8be08f',ws:'#3fae6d'},
  b:{g:'#58c96a',d:'#2c8f66',far:'#3da75f',spot:'#2f9f6e',belly:'#fbe9b8',horn:'#fff0cf',hs:'#cfae7a',wing:'#ffb45c',ws:'#d97f34'},
  c:{g:'#7bd05a',d:'#3f9a4c',far:'#58b04c',spot:'#48ab54',belly:'#fdf2c4',horn:'#f6a96b',hs:'#c9713c',wing:'#4fb98f',ws:'#2f8a72'}};

export const DESIGNS={
  // A „Bohne“: runder breiter Kopf, kurze Hörnchen, Tropfenspitze am Schwanz, steht schräg nach rechts
  a(x,L){const c=C.a;
    layer(x,{light:L,color:c.far,shade:c.d,flatFoot:true,shape:q=>{tube(q,[[78,-170],[98,-90],[104,-34]],[62,50,46]);el(q,116,-24,58,30);tube(q,[[-120,-170],[-104,-90],[-100,-34]],[70,48,44]);el(q,-84,-24,56,30)}});
    layer(x,{light:L,color:c.g,shade:c.d,blur:13,flatFoot:true,shape:q=>{el(q,-34,-190,170,138);tube(q,[[-120,-150],[-250,-88],[-362,-104],[-416,-196]],[106,58,38,20]);path(q,p=>{p.moveTo(-410,-164);p.bezierCurveTo(-500,-206,-512,-290,-446,-392);p.bezierCurveTo(-366,-316,-342,-226,-410,-164)});tube(q,[[24,-170],[36,-90],[38,-36]],[74,56,52]);el(q,54,-26,66,32);tube(q,[[-158,-170],[-176,-90],[-176,-36]],[88,58,52]);el(q,-160,-26,66,32)},
      inner:q=>{q.fillStyle=c.belly;q.beginPath();q.ellipse(84,-176,94,122,.25,0,7);q.fill();spot(q,c.spot,[-196,-200,30],[-232,-140,17],[-150,-262,22],[-330,-104,16],[-434,-250,16,1.5])}});
    layer(x,{light:L,color:c.wing,shade:c.ws,blur:9,sh:14,shape:q=>path(q,p=>{p.moveTo(-92,-232);p.bezierCurveTo(-120,-330,-206,-416,-316,-428);p.bezierCurveTo(-300,-396,-312,-366,-338,-346);p.bezierCurveTo(-296,-340,-282,-316,-288,-284);p.bezierCurveTo(-246,-292,-222,-276,-218,-248);p.bezierCurveTo(-180,-262,-130,-250,-92,-232)})});
    line(x,8,p=>{p.moveTo(-122,-262);p.bezierCurveTo(-170,-320,-226,-350,-268,-362);p.moveTo(-132,-256);p.bezierCurveTo(-170,-282,-204,-296,-240,-302)},c.ws);
    toes(x,72);toes(x,-142);
    layer(x,{light:L,color:c.horn,shade:c.hs,blur:9,sh:12,shape:q=>{tube(q,[[-104,-584],[-134,-642],[-122,-684]],[38,29,16]);tube(q,[[142,-592],[178,-646],[170,-690]],[36,27,15])}});
    layer(x,{light:L,color:c.g,shade:c.d,blur:24,sh:32,shape:q=>{el(q,18,-472,232,164);el(q,44,-410,226,130);el(q,110,-380,150,92)},
      inner:q=>{spot(q,c.spot,[-46,-612,44,.6],[30,-622,22,.6],[-160,-530,30,1.1],[-186,-456,16,1.1]);spot(q,'rgba(255,166,150,.85)',[-108,-388,34,.6],[236,-396,22,.9])}});
    eye(x,-32,-470,76,86,{skin:c.g,lid:.05,look:[.3,.05],pr:.6});eye(x,152,-474,68,84,{skin:c.g,lid:.05,look:[.15,.05],pr:.6});
    line(x,9,p=>{p.moveTo(76,-384);p.lineTo(80,-378);p.moveTo(114,-386);p.lineTo(112,-380)});
    tooth(x,46,-332,13,23);line(x,11,p=>{p.moveTo(4,-350);p.quadraticCurveTo(44,-316,96,-334);p.quadraticCurveTo(146,-318,176,-354)})},

  // B „Tropfen“: hoher Kopf, nach hinten geschwungene Hörner, großer Flügel, sitzt; Pfeilspitze am Schwanz
  b(x,L){const c=C.b;
    layer(x,{light:L,color:c.wing,shade:c.ws,blur:9,sh:14,shape:q=>path(q,p=>{p.moveTo(-40,-220);p.bezierCurveTo(-60,-360,-200,-470,-344,-462);p.bezierCurveTo(-322,-428,-330,-396,-362,-370);p.bezierCurveTo(-314,-362,-296,-336,-306,-300);p.bezierCurveTo(-256,-306,-232,-282,-232,-244);p.bezierCurveTo(-180,-256,-110,-240,-40,-220)})});
    line(x,8,p=>{p.moveTo(-150,-330);p.bezierCurveTo(-200,-372,-250,-390,-298,-400);p.moveTo(-150,-300);p.bezierCurveTo(-190,-320,-226,-330,-262,-332)},c.ws);
    layer(x,{light:L,color:c.far,shade:c.d,flatFoot:true,shape:q=>{tube(q,[[92,-220],[108,-120],[110,-36]],[52,44,42]);el(q,126,-24,56,30)}});
    layer(x,{light:L,color:c.g,shade:c.d,blur:13,flatFoot:true,shape:q=>{el(q,-26,-230,124,140,.1);el(q,-76,-118,160,120);tube(q,[[-180,-90],[-300,-50],[-390,-84],[-418,-170]],[88,46,30,18]);path(q,p=>{p.moveTo(-428,-352);p.bezierCurveTo(-456,-296,-506,-256,-552,-206);p.bezierCurveTo(-506,-214,-466,-204,-428,-158);p.bezierCurveTo(-394,-204,-356,-218,-306,-216);p.bezierCurveTo(-346,-262,-394,-298,-428,-352)});tube(q,[[30,-240],[34,-130],[34,-36]],[62,48,46]);el(q,50,-26,60,32);el(q,-76,-30,92,36)},
      inner:q=>{q.fillStyle=c.belly;q.beginPath();q.ellipse(64,-226,70,124,.08,0,7);q.fill();spot(q,c.spot,[-142,-256,26],[-196,-184,30],[-120,-206,15],[-286,-58,17],[-360,-72,13])}});
    line(x,10,p=>{p.moveTo(-186,-92);p.bezierCurveTo(-176,-168,-68,-186,-28,-100)});toes(x,68);toes(x,-30);
    layer(x,{light:L,color:c.horn,shade:c.hs,blur:9,sh:12,shape:q=>{tube(q,[[-70,-688],[-112,-740],[-172,-746]],[38,29,14]);tube(q,[[104,-704],[92,-762],[46,-796]],[34,26,13])}});
    layer(x,{light:L,color:c.g,shade:c.d,blur:24,sh:32,shape:q=>{el(q,20,-552,190,182);el(q,26,-462,204,122);el(q,110,-440,128,90)},
      inner:q=>{spot(q,c.spot,[-22,-716,36,.65],[-88,-656,28],[-132,-584,17],[44,-722,18,.7]);spot(q,'rgba(255,166,150,.85)',[-84,-442,34,.6],[212,-448,20,.9])}});
    eye(x,4,-548,78,94,{skin:c.g,lid:.05,look:[.3,.08],pr:.6});eye(x,170,-552,60,90,{skin:c.g,lid:.05,look:[.15,.08],pr:.6});
    line(x,9,p=>{p.moveTo(112,-440);p.lineTo(116,-434);p.moveTo(150,-442);p.lineTo(148,-436)});
    tooth(x,152,-383,13,23);line(x,11,p=>{p.moveTo(24,-410);p.bezierCurveTo(60,-366,150,-372,204,-412)})},

  // C „Birne“: Kopf und Rumpf eine Form ohne Hals, Flügel am Rücken, Unterbiss-Zahn, rundes Pik am Schwanz
  c(x,L){const c=C.c;
    layer(x,{light:L,color:c.far,shade:c.d,flatFoot:true,shape:q=>{tube(q,[[90,-150],[96,-80],[98,-34]],[60,46,44]);el(q,114,-24,56,30);tube(q,[[-104,-150],[-92,-80],[-88,-34]],[60,46,44]);el(q,-72,-24,56,30)}});
    layer(x,{light:L,color:c.horn,shade:c.hs,blur:9,sh:12,shape:q=>{tube(q,[[-46,-548],[-70,-604],[-54,-646]],[36,28,17]);tube(q,[[150,-556],[184,-608],[176,-650]],[34,26,16])}});
    layer(x,{light:L,color:c.g,shade:c.d,blur:13,sh:34,flatFoot:true,shape:q=>{path(q,p=>{p.moveTo(40,-586);p.bezierCurveTo(190,-592,278,-500,272,-396);p.bezierCurveTo(268,-300,190,-256,166,-200);p.bezierCurveTo(150,-90,60,-62,-60,-66);p.bezierCurveTo(-190,-70,-240,-150,-226,-262);p.bezierCurveTo(-216,-420,-130,-586,40,-586)});
      tube(q,[[-180,-140],[-296,-84],[-396,-104],[-438,-190]],[86,52,36,20]);path(q,p=>{p.moveTo(-452,-388);p.bezierCurveTo(-470,-322,-544,-306,-540,-240);p.bezierCurveTo(-536,-190,-470,-186,-448,-214);p.lineTo(-448,-160);p.lineTo(-424,-160);p.lineTo(-428,-214);p.bezierCurveTo(-394,-184,-338,-200,-344,-250);p.bezierCurveTo(-350,-308,-426,-324,-452,-388)});tube(q,[[24,-150],[32,-80],[34,-36]],[74,54,50]);el(q,50,-26,64,32);tube(q,[[-160,-160],[-174,-86],[-174,-36]],[86,58,52]);el(q,-158,-26,66,32)},
      inner:q=>{q.fillStyle=c.belly;q.beginPath();q.moveTo(20,-296);q.bezierCurveTo(90,-246,190,-266,250,-296);q.bezierCurveTo(230,-190,190,-90,90,-78);q.bezierCurveTo(0,-90,-20,-216,20,-296);q.fill();spot(q,c.spot,[6,-574,46,.6],[78,-582,22,.6],[-98,-496,30,1],[-150,-420,20,1],[-196,-160,28,.9],[-262,-104,16],[-344,-96,14]);spot(q,'rgba(255,170,140,.9)',[-52,-352,34,.6],[254,-366,18,1])}});
    layer(x,{light:L,color:c.wing,shade:c.ws,blur:9,sh:14,shape:q=>path(q,p=>{p.moveTo(-84,-226);p.bezierCurveTo(-112,-330,-206,-420,-322,-432);p.bezierCurveTo(-304,-400,-314,-368,-342,-348);p.bezierCurveTo(-298,-340,-282,-314,-290,-282);p.bezierCurveTo(-246,-290,-222,-272,-218,-242);p.bezierCurveTo(-176,-256,-126,-246,-84,-226)})});
    line(x,8,p=>{p.moveTo(-118,-258);p.bezierCurveTo(-168,-318,-226,-350,-270,-364);p.moveTo(-128,-250);p.bezierCurveTo(-168,-278,-204,-292,-240,-298)},c.ws);
    toes(x,68);toes(x,-140);
    eye(x,30,-446,74,84,{skin:c.g,lid:.05,look:[.3,.08],pr:.6});eye(x,194,-448,60,80,{skin:c.g,lid:.05,look:[.12,.08],pr:.6});
    line(x,9,p=>{p.moveTo(110,-362);p.lineTo(114,-356);p.moveTo(146,-364);p.lineTo(144,-358)});
    line(x,11,p=>{p.moveTo(24,-326);p.quadraticCurveTo(80,-286,140,-296);p.quadraticCurveTo(200,-288,230,-326)});p0(x)}
};
// kleiner Zahn von unten (Unterbiss), nur Entwurf C
function p0(x){const p=new Path2D();p.moveTo(56,-303);p.quadraticCurveTo(60,-330,72,-334);p.quadraticCurveTo(84,-326,86,-297);p.closePath();x.fillStyle='#fff';x.fill(p);x.strokeStyle=INK;x.lineWidth=7;x.stroke(p)}
export function drawDragon(x,design='a',{light=[-.6,-.8]}={}){init();DESIGNS[design](x,light)}
