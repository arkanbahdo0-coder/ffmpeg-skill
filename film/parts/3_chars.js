// ---------- Figuren (flache 2D-Karten wie in der Onoda-Vorlage) ----------
const SPEC={
VO:{S:.75,c:['#3a4e7e','#2a3a64','#1c284a'],hat:'schirm',hc:'#2c3a62',col:'uni',stache:1,mc:'#c4c4cc',side:'#bcbcc6'},
LA:{S:.75,c:['#4a4450','#38323e','#26222c'],hat:'bald',hc:'#d8d8de',col:'tie',tie:'#2a2a40',vest:'#7a6a8a',glasses:1,stache:1,mc:'#d8d8de',side:'#d0d0d8'},
G1:{S:.75,c:['#3a4e7e','#2a3a64','#1c284a'],hat:'pickel',hc:'#1c1d28',col:'uni',stache:1,mc:'#6a4a2a'},
G2:{S:.75,c:['#3a4e7e','#2a3a64','#1c284a'],hat:'pickel',hc:'#1c1d28',col:'uni'},
G3:{S:.75,c:['#3a4e7e','#2a3a64','#1c284a'],hat:'pickel',hc:'#1c1d28',col:'uni',stache:1,mc:'#3a2a1a'},
KS:{S:.75,c:['#5a5e70','#44485a','#2e3040'],hat:'bald',hc:'#7a5434',col:'tie',tie:'#b8302a',vest:'#c89a3a'}};
function base(o,pose,part){const S=o.S||1,HD=part==='head';return tex(1024*S,(HD?1024:2048)*S,(x)=>{x.scale(S,S);x.lineCap=x.lineJoin='round';const O=INK;
const kn=!HD&&(pose==='kneel'||pose==='scrub'),dy=kn?420:0,SD=pose==='side',BK=pose==='back';
const ln=(w,p)=>{x.lineWidth=w;x.strokeStyle=O;x.beginPath();x.moveTo(...p[0]);p.slice(1).forEach(q=>x.lineTo(...q));x.stroke()};
const hand=(a,b)=>{x.beginPath();x.arc(a,b,32,0,7);x.fillStyle=O;x.fill()};
const rr=(a,b,w,h,r)=>{x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()};const body=()=>{x.beginPath();if(o.dress){if(SD){x.moveTo(422,890);x.lineTo(612,890);x.lineTo(682,1560);x.lineTo(352,1560);x.closePath()}else{x.moveTo(372,890+dy);x.lineTo(652,890+dy);x.lineTo(752,1560+dy*.4);x.lineTo(272,1560+dy*.4);x.closePath()}}else if(SD)rr(347,890,330,470,140);else rr(292,890+dy,440,470,150)};
// Beine
if(!HD){if(kn){x.fillStyle=O;ln(22,[[440,1750],[400,1945],[250,1960]]);ln(22,[[584,1750],[790,1700],[810,1945]]);x.beginPath();x.arc(400,1945,30,0,7);x.fill();x.beginPath();x.arc(790,1700,26,0,7);x.fill();[[230,1962],[840,1968]].forEach(p=>{x.beginPath();x.ellipse(p[0],p[1],58,24,0,0,7);x.fill()});x.beginPath();x.ellipse(512,1940,240,30,0,0,7);x.fillStyle='rgba(27,31,59,.25)';x.fill()}
else if(pose==='run'){ln(22,[[450,1330],[360,1600],[260,1880]]);ln(22,[[574,1330],[650,1600],[780,1800]]);x.fillStyle=O;[[240,1900],[800,1820]].forEach(p=>{x.beginPath();x.ellipse(p[0],p[1],58,24,0,0,7);x.fill()})}
else if(pose==='nolegs'||SD||BK){if(o.shorts){x.fillStyle=o.c[2];if(SD)x.fillRect(437,1320,160,200);else x.fillRect(400,1320,224,200)}}else if(pose==='walk'){ln(22,[[450,1330],[410,1640],[380,1945]]);ln(22,[[574,1330],[624,1640],[660,1945]]);x.fillStyle=O;[[360,1968],[680,1968]].forEach(p=>{x.beginPath();x.ellipse(p[0],p[1],58,24,0,0,7);x.fill()})}
else{if(o.shorts){x.fillStyle=o.c[2];x.fillRect(400,1320,224,200)}ln(22,[[450,1330],[428,1560],[412,1800],[440,1945]]);ln(22,[[574,1330],[596,1560],[612,1800],[584,1945]]);x.fillStyle=O;[[398,1968],[626,1968]].forEach(p=>{x.beginPath();x.ellipse(p[0],p[1],58,24,0,0,7);x.fill()})}
// Körper
const bg2=x.createLinearGradient(320,900+dy,720,1660+dy);bg2.addColorStop(0,o.c[0]);bg2.addColorStop(.55,o.c[1]);bg2.addColorStop(1,o.c[2]);body();x.fillStyle=bg2;x.fill();
x.save();body();x.clip();
if(SD){x.fillStyle='rgba(20,20,50,.16)';x.fillRect(340,880,70,500);if(o.col==='tie'||o.col==='shirt'){x.fillStyle='#f4efe2';x.beginPath();x.moveTo(575,890);x.lineTo(640,1030);x.lineTo(680,890);x.closePath();x.fill();x.lineWidth=10;x.strokeStyle=O;x.stroke()}if(o.col==='tie'){x.fillStyle=o.tie;x.beginPath();x.moveTo(622,930);x.lineTo(646,930);x.lineTo(656,1095);x.lineTo(640,1125);x.lineTo(624,1095);x.closePath();x.fill();x.lineWidth=8;x.stroke()}if(o.col==='clergy'){x.fillStyle='#ffffff';x.fillRect(590,895,90,38);x.lineWidth=8;x.strokeStyle=O;x.strokeRect(590,895,90,38)}if(!o.dress)[1060,1150,1240].forEach(y=>{x.fillStyle=O;x.beginPath();x.arc(652,y,11,0,7);x.fill()})}
else if(BK){x.fillStyle=o.col==='clergy'?'#ffffff':'#f4efe2';x.beginPath();x.ellipse(512,893,120,30,0,0,7);x.fill();x.lineWidth=8;x.strokeStyle=O;x.stroke();x.strokeStyle='rgba(27,31,59,.55)';x.lineWidth=7;x.beginPath();x.moveTo(512,940);x.lineTo(512,1285);x.stroke();x.fillStyle='rgba(20,20,50,.12)';x.fillRect(290,880,440,500)}
else{if(o.col==='tie'||o.col==='shirt'){x.fillStyle='#f4efe2';x.beginPath();x.moveTo(430,890+dy);x.lineTo(512,1080+dy);x.lineTo(594,890+dy);x.closePath();x.fill();x.lineWidth=10;x.strokeStyle=O;x.stroke()}
if(o.col==='tie'){x.fillStyle=o.tie;x.beginPath();x.moveTo(492,930+dy);x.lineTo(532,930+dy);x.lineTo(548,1100+dy);x.lineTo(512,1140+dy);x.lineTo(476,1100+dy);x.closePath();x.fill();x.lineWidth=8;x.stroke();ln(10,[[440,1000+dy],[512,1180+dy],[584,1000+dy]])}
if(o.col==='clergy'){x.fillStyle='#ffffff';x.fillRect(452,895+dy,120,38);x.lineWidth=8;x.strokeStyle=O;x.strokeRect(452,895+dy,120,38)}
if(!o.dress)[1060,1150,1240].forEach(y=>{x.fillStyle=O;x.beginPath();x.arc(512,y+dy,12,0,7);x.fill()})}
if(o.col==='post'&&!BK){const cx=SD?600:512;x.fillStyle='#c8342a';x.fillRect(cx-10,890+dy,20,400);x.fillStyle='#f0d070';[1000,1090,1180,1270].forEach(y=>{x.beginPath();x.arc(cx+(SD?0:36),y+dy,13,0,7);x.fill();x.lineWidth=5;x.strokeStyle=O;x.stroke()});x.fillStyle='#c8342a';x.fillRect(SD?347:292,1335+dy,SD?330:440,18)}
if(o.col==='uni'&&!BK){const g='#f0c860';x.fillStyle='#c8342a';if(SD){x.fillRect(560,890,110,46)}else{x.fillRect(372,890+dy,280,46)}x.lineWidth=7;x.strokeStyle=O;if(!SD)x.strokeRect(372,890+dy,280,46);
(SD?[620]:[452,572]).forEach(bx=>[985,1065,1145,1225].forEach(y=>{x.fillStyle=g;x.beginPath();x.arc(bx,y+dy,15,0,7);x.fill();x.lineWidth=6;x.strokeStyle=O;x.stroke()}));
if(!SD){x.fillStyle='#c8342a';x.fillRect(505,940+dy,14,360)}x.fillStyle='#c8ccd8';x.fillRect(SD?347:292,1278+dy,SD?330:440,34);x.lineWidth=7;x.strokeStyle=O;x.strokeRect(SD?347:292,1278+dy,SD?330:440,34);x.fillStyle=g;x.fillRect(SD?600:490,1280+dy,44,30)}
if(o.vest&&!BK&&!SD){x.fillStyle=o.vest;x.beginPath();x.moveTo(420,960+dy);x.lineTo(512,1130+dy);x.lineTo(604,960+dy);x.lineTo(640,1300+dy);x.lineTo(384,1300+dy);x.closePath();x.fill();x.lineWidth=9;x.strokeStyle=O;x.stroke();[1170,1230].forEach(y=>{x.fillStyle=O;x.beginPath();x.arc(512,y+dy,11,0,7);x.fill()})}
if(o.apron&&!BK){x.fillStyle='#fbfbf6';x.beginPath();x.moveTo(SD?470:380,1000+dy);x.lineTo(SD?640:644,1000+dy);x.lineTo(SD?680:700,1380+dy);x.lineTo(SD?440:324,1380+dy);x.closePath();x.fill();x.lineWidth=9;x.strokeStyle=O;x.stroke();x.fillStyle='rgba(210,200,180,.7)';x.fillRect(SD?500:430,1120+dy,SD?90:164,70)}
if(o.sash&&!BK&&!SD){[['#2a4a9a',-30],['#f4f0e8',0],['#c8342a',30]].forEach(([c,o2])=>{x.strokeStyle=c;x.lineWidth=32;x.beginPath();x.moveTo(330+o2,900+dy);x.lineTo(720+o2,1330+dy);x.stroke()})}
if(o.pack&&!BK){x.strokeStyle=o.pack;x.lineWidth=34;[[400,0],[624,0]].forEach(([a])=>{x.beginPath();x.moveTo(SD?560:a,890+dy);x.lineTo(SD?560:a,1200+dy);x.stroke()})}
if(o.pack&&BK){x.fillStyle=o.pack;rr(352,930,320,380,70);x.fill();x.lineWidth=12;x.strokeStyle=O;x.stroke();x.fillStyle='rgba(255,255,255,.2)';x.fillRect(392,1150,240,40)}
x.fillStyle='rgba(0,0,0,.18)';x.beginPath();x.ellipse(512,895+dy,260,60,0,0,7);x.fill();x.fillStyle='rgba(255,255,230,.18)';x.beginPath();x.ellipse(420,1180+dy,40,200,.15,0,7);x.fill();
if(o.dress){x.fillStyle='rgba(255,255,255,.75)';x.fillRect(380,1220+dy*.4,264,180)}
x.restore();body();x.lineWidth=24;x.strokeStyle=O;x.stroke();
if(o.col==='uni'&&!BK&&!SD){[[312,912],[712,912]].forEach(([ex,ey])=>{x.fillStyle='#dfe2ea';x.beginPath();x.ellipse(ex,ey+dy,92,34,0,0,7);x.fill();x.lineWidth=10;x.strokeStyle=O;x.stroke();x.strokeStyle='rgba(27,31,59,.35)';x.lineWidth=5;for(let i=-60;i<=60;i+=20){x.beginPath();x.moveTo(ex+i,ey-20+dy);x.lineTo(ex+i,ey+20+dy);x.stroke()}})}
if(!o.dress&&o.col!=='post'){if(SD)ln(14,[[352,1290],[672,1290]]);else ln(14,[[318,1290+dy],[706,1290+dy]])}
if(o.bulge&&!BK){const P=SD?[[640,1240]]:[[318,1235+dy],[706,1235+dy]];P.forEach(([px,py])=>{x.fillStyle=o.c[1];x.beginPath();x.ellipse(px,py,92,82,0,0,7);x.fill();x.lineWidth=14;x.strokeStyle=O;x.stroke();[[-30,-30,26],[22,-36,22],[-4,6,30],[34,14,20]].forEach(([a,b,r])=>{x.fillStyle='#c8b498';x.beginPath();x.ellipse(px+a,py+b-38,r,r*.8,0,0,7);x.fill();x.lineWidth=7;x.stroke()});x.fillStyle=o.c[0];x.fillRect(px-80,py-46,160,30);ln(9,[[px-84,py-30],[px+84,py-30]])})}
if(o.satchel&&!BK){if(SD){ln(20,[[520,905],[470,1240]]);x.fillStyle='#8a5a2a';rr(380,1200,170,150,30);x.fill();x.lineWidth=12;x.strokeStyle=O;x.stroke()}else{x.strokeStyle='#6a4220';x.lineWidth=26;x.beginPath();x.moveTo(380,900+dy);x.lineTo(650,1250+dy);x.stroke();x.fillStyle='#8a5a2a';rr(560,1190+dy,200,170,34);x.fill();x.lineWidth=12;x.strokeStyle=O;x.stroke();ln(9,[[570,1250+dy],[750,1250+dy]])}}
}// Arme jetzt als bewegliche Teile (armsOf)
if(false){
const L=()=>{ln(18,[[310,985+dy],[262,1250+dy],[270,1340+dy]]);hand(270,1365+dy)},Rd=()=>{ln(18,[[714,985+dy],[762,1250+dy],[754,1340+dy]]);hand(754,1365+dy)};
const bottle=(a,b,r)=>{x.save();x.translate(a,b);x.rotate(r||0);x.fillStyle='#2a8a4a';x.beginPath();rr(-30,-20,60,150,20);x.fill();x.fillRect(-12,-70,24,60);x.lineWidth=10;x.strokeStyle=O;x.beginPath();rr(-30,-20,60,150,20);x.stroke();x.strokeRect(-12,-70,24,52);x.restore()};
if(pose==='point'){L();ln(18,[[714,985],[870,1180],[940,1420]]);hand(950,1445)}
else if(pose==='fist'){L();ln(18,[[714,985],[910,800],[965,520]]);x.beginPath();x.arc(968,492,50,0,7);x.fillStyle=O;x.fill()}
else if(pose==='wide'){ln(18,[[310,985],[150,820],[90,600]]);hand(88,575);ln(18,[[714,985],[874,820],[934,600]]);hand(936,575)}
else if(pose==='pocket'){ln(18,[[310,985],[300,1200],[360,1300]]);ln(18,[[714,985],[724,1200],[664,1300]])}
else if(pose==='hold'||pose==='reach'||pose==='write'){ln(18,[[310,985+dy],[330,1200+dy],[440,1180+dy]]);hand(450,1180+dy);ln(18,[[714,985+dy],[694,1200+dy],[584,1180+dy]]);hand(574,1180+dy)}
else if(pose==='drink'){L();ln(18,[[714,985],[840,1080],[700,800]]);hand(690,790);bottle(690,800,-.5)}
else if(pose==='grab'){L();ln(18,[[310,985],[150,1000],[60,920]]);hand(58,900)}
else if(pose==='run'){ln(18,[[310,985],[170,1100],[120,1300]]);hand(118,1320);ln(18,[[714,985],[860,900],[930,760]]);hand(935,740);x.save();x.translate(935,700);x.fillStyle='#d8a050';x.beginPath();x.ellipse(0,0,110,55,.3,0,7);x.fill();x.lineWidth=10;x.strokeStyle=O;x.stroke();x.restore()}
else if(kn){L();ln(18,[[714,985+dy],[860,1450],[900,1880]]);hand(905,1905);if(pose==='scrub'){x.fillStyle='#c8a050';x.fillRect(840,1860,140,60);x.strokeStyle=O;x.lineWidth=10;x.strokeRect(840,1860,140,60)}else{x.save();x.translate(905,1905);x.rotate(.6);x.fillStyle='#ffe25a';x.fillRect(-8,-60,22,70);x.restore()}}
else{L();Rd()}
if(o.bot&&pose==='drink'){}else if(o.bot)bottle(760,1330);
if(o.basket){}}
// Kopf
if(HD){const hy=570+dy;const g=x.createRadialGradient(470,hy-70,60,512,hy,360);g.addColorStop(0,'#ffffff');g.addColorStop(.7,'#fbf7ee');g.addColorStop(1,'#e6dac4');x.beginPath();x.arc(512,hy,350,0,7);x.fillStyle=g;x.fill();
x.save();x.beginPath();x.arc(512,hy,350,0,7);x.clip();if(pose==='back'){x.fillStyle=(o.hat==='none'||o.hat==='bun'||o.hat==='scarf')?o.hc:'#5a4632';x.beginPath();x.ellipse(512,hy-70,390,320,0,0,7);x.fill();x.strokeStyle='rgba(0,0,0,.18)';x.lineWidth=8;for(let k=-3;k<=3;k++){x.beginPath();x.moveTo(512+k*70,hy-200);x.quadraticCurveTo(512+k*80,hy+40,512+k*64,hy+200);x.stroke()}}x.fillStyle=o.hc;
if(o.hat==='none'||o.hat==='bun'||o.hat==='visor')x.fillRect(100,hy-420,824,o.hat==='bun'?200:180);
if(o.hat==='scarf'){x.beginPath();x.ellipse(512,hy-150,420,330,0,Math.PI,0);x.lineTo(924,hy+260);x.lineTo(820,hy+260);x.quadraticCurveTo(800,hy-110,512,hy-110);x.quadraticCurveTo(224,hy-110,204,hy+260);x.lineTo(100,hy+260);x.closePath();x.fill();x.fillStyle='rgba(255,255,255,.85)';[[300,hy-260],[520,hy-330],[720,hy-240],[420,hy-180],[640,hy-170],[160,hy+60],[870,hy+90]].forEach(([a,b])=>{x.beginPath();x.arc(a,b,20,0,7);x.fill()})}
if(o.hat==='cap'||o.hat==='beret'||o.hat==='boater'||o.hat==='tophat'||o.hat==='kepi'){x.fillStyle=o.hat==='kepi'?'#3a2a1a':'#4a3420';x.fillRect(100,hy-420,824,150)}
if(o.hat==='bald'){x.fillRect(130,hy-60,90,200);x.fillRect(804,hy-60,90,200)}
if(o.side){x.fillStyle=o.side;x.fillRect(150,hy-80,70,160);x.fillRect(804,hy-80,70,160)}
x.restore();x.beginPath();x.arc(512,hy,350,0,7);x.lineWidth=26;x.strokeStyle=O;x.stroke();if(pose==='back'){[160,864].forEach(ex=>{x.beginPath();x.ellipse(ex,hy+40,42,66,0,0,7);x.fillStyle='#f1e8d6';x.fill();x.lineWidth=16;x.strokeStyle=O;x.stroke()})}
if(o.brows&&!HD){ln(40,[[330,hy-95],[470,hy-60]]);ln(40,[[694,hy-95],[554,hy-60]])}
if(o.glasses&&!HD){x.lineWidth=16;x.strokeStyle=O;[410,614].forEach(e=>{x.beginPath();x.arc(e,hy+30,78,0,7);x.stroke()});ln(14,[[488,hy+30],[536,hy+30]])}
if(o.mou&&!HD){x.fillStyle=o.side||'#5a4030';x.lineWidth=10;x.strokeStyle=O;[[452,-.25],[572,.25]].forEach(([mx,r])=>{x.beginPath();x.ellipse(mx,hy+112,82,36,r,0,7);x.fill();x.stroke()});x.fillStyle=o.side;[[400,-.2],[624,.2]].forEach(([bx,r])=>{x.beginPath();x.ellipse(bx,hy-150,52,15,r,0,7);x.fill();x.stroke()})}
if(o.hat==='fedora'){x.fillStyle=o.hc;x.beginPath();x.moveTo(250,hy-210);x.lineTo(310,hy-470);x.quadraticCurveTo(512,hy-540,714,hy-470);x.lineTo(774,hy-210);x.closePath();x.fill();x.lineWidth=22;x.strokeStyle=O;x.stroke();
x.fillStyle='#3a3e52';x.fillRect(262,hy-300,500,72);x.strokeRect(262,hy-300,500,72);x.beginPath();x.moveTo(470,hy-500);x.quadraticCurveTo(512,hy-440,554,hy-500);x.lineWidth=14;x.stroke();
x.fillStyle=o.hc;x.beginPath();x.ellipse(512,hy-205,460,66,0,0,7);x.fill();x.lineWidth=22;x.strokeStyle=O;x.stroke()}
if(o.hat==='kepi'){x.fillStyle=o.hc;x.beginPath();x.moveTo(250,hy-200);x.lineTo(300,hy-520);x.quadraticCurveTo(512,hy-560,724,hy-520);x.lineTo(774,hy-200);x.closePath();x.fill();x.lineWidth=22;x.strokeStyle=O;x.stroke();x.fillStyle='#c8342a';x.fillRect(254,hy-300,516,80);x.lineWidth=14;x.strokeRect(254,hy-300,516,80);x.fillStyle='#f0d070';x.beginPath();x.arc(512,hy-400,34,0,7);x.fill();x.lineWidth=8;x.stroke();
if(pose!=='back'){x.fillStyle='#1b1f3b';x.beginPath();x.ellipse(512,hy-205,300,62,0,0,Math.PI);x.fill()}}
if(o.hat==='beret'){x.fillStyle=o.hc;x.beginPath();x.ellipse(540,hy-260,400,160,-.08,0,7);x.fill();x.lineWidth=22;x.strokeStyle=O;x.stroke();x.beginPath();x.moveTo(560,hy-420);x.lineTo(580,hy-480);x.lineWidth=18;x.stroke()}
if(o.hat==='tophat'){x.fillStyle=o.hc;x.fillRect(330,hy-760,364,540);x.lineWidth=22;x.strokeStyle=O;x.strokeRect(330,hy-760,364,540);x.fillStyle='#5a2a3a';x.fillRect(330,hy-320,364,60);x.fillStyle=o.hc;x.beginPath();x.ellipse(512,hy-215,440,58,0,0,7);x.fill();x.stroke()}
if(o.hat==='boater'){x.fillStyle=o.hc;x.fillRect(320,hy-400,384,170);x.lineWidth=20;x.strokeStyle=O;x.strokeRect(320,hy-400,384,170);x.fillStyle='#2a4a8a';x.fillRect(320,hy-300,384,50);x.fillStyle=o.hc;x.beginPath();x.ellipse(512,hy-225,450,60,0,0,7);x.fill();x.stroke()}
if(o.hat==='cap'){x.fillStyle=o.hc;x.beginPath();x.ellipse(512,hy-220,350,230,0,Math.PI,0);x.closePath();x.fill();x.lineWidth=22;x.strokeStyle=O;x.stroke();if(pose!=='back'){x.beginPath();x.ellipse(512,hy-215,330,70,0,0,Math.PI);x.fill();x.stroke()}}
if(o.hat==='flat'){x.fillStyle=o.hc;x.beginPath();x.ellipse(512,hy-250,360,140,0,Math.PI,0);x.closePath();x.fill();x.lineWidth=22;x.strokeStyle=O;x.stroke();x.beginPath();x.ellipse(600,hy-240,300,50,0,0,Math.PI);x.fill();x.stroke()}
if(o.hat==='bowler'){x.fillStyle=o.hc;x.beginPath();x.arc(512,hy-240,260,Math.PI,0);x.closePath();x.fill();x.lineWidth=22;x.strokeStyle=O;x.stroke();x.beginPath();x.ellipse(512,hy-235,380,50,0,0,7);x.fill();x.stroke()}
if(o.hat==='scarf'){x.fillStyle=o.hc;x.beginPath();x.ellipse(870,hy-260,70,50,.6,0,7);x.fill();x.lineWidth=14;x.strokeStyle=O;x.stroke();[[930,hy-170,.3],[960,hy-250,.9]].forEach(([a,b,r])=>{x.beginPath();x.ellipse(a,b,34,80,r,0,7);x.fill();x.stroke()})}
if(o.hat==='bun'){x.beginPath();x.arc(512,hy-380,95,0,7);x.fillStyle=o.hc;x.fill();x.lineWidth=22;x.strokeStyle=O;x.stroke()}
if(o.hat==='pickel'){x.lineWidth=22;x.strokeStyle=O;x.fillStyle='#1c1d28';x.beginPath();x.ellipse(512,hy-215,330,250,0,Math.PI,0);x.closePath();x.fill();x.stroke();
x.fillStyle='#c9a13a';x.beginPath();x.moveTo(470,hy-455);x.lineTo(512,hy-640);x.lineTo(554,hy-455);x.closePath();x.fill();x.lineWidth=14;x.stroke();x.beginPath();x.ellipse(512,hy-452,78,30,0,0,7);x.fill();x.stroke();
x.beginPath();x.moveTo(512,hy-400);x.bezierCurveTo(640,hy-390,640,hy-250,560,hy-215);x.lineTo(464,hy-215);x.bezierCurveTo(384,hy-250,384,hy-390,512,hy-400);x.fill();x.lineWidth=12;x.stroke();
x.fillStyle='#f0d070';x.beginPath();x.arc(512,hy-320,26,0,7);x.fill();x.fillStyle='rgba(255,255,255,.22)';x.beginPath();x.ellipse(380,hy-330,50,110,-.5,0,7);x.fill();
if(pose!=='back'){x.fillStyle='#0e0f18';x.beginPath();x.ellipse(512,hy-205,320,60,0,0,Math.PI);x.fill()}}
if(o.hat==='schirm'){x.lineWidth=22;x.strokeStyle=O;x.fillStyle=o.hc;x.beginPath();x.moveTo(296,hy-200);x.lineTo(190,hy-345);x.lineTo(834,hy-345);x.lineTo(728,hy-200);x.closePath();x.fill();x.stroke();
x.beginPath();x.ellipse(512,hy-350,330,92,0,0,7);x.fill();x.stroke();x.fillStyle='#c8342a';x.beginPath();x.moveTo(280,hy-292);x.lineTo(744,hy-292);x.lineTo(728,hy-200);x.lineTo(296,hy-200);x.closePath();x.fill();x.lineWidth=12;x.stroke();
[[512,hy-246,34,['#1b1f3b','#f4f0e8','#1b1f3b']],[512,hy-338,26,['#1b1f3b','#f4f0e8','#c8342a']]].forEach(([cx,cy,r,cc])=>cc.forEach((c,i)=>{x.beginPath();x.arc(cx,cy,r*(1-i*.3),0,7);x.fillStyle=c;x.fill()}));
if(pose!=='back'){x.fillStyle='#14162a';x.beginPath();x.ellipse(512,hy-200,300,74,0,0,Math.PI);x.fill();x.fillStyle='rgba(255,255,255,.25)';x.beginPath();x.ellipse(440,hy-185,120,14,0,0,Math.PI);x.fill()}}
if(o.hat==='visor'){x.fillStyle='rgba(60,170,110,.85)';x.beginPath();x.ellipse(512,hy-200,380,70,0,0,Math.PI);x.fill();x.lineWidth=16;x.strokeStyle=O;x.stroke();ln(16,[[180,hy-200],[844,hy-200]])}
}})}
function face(n){const PF=n[0]==='p'&&n.length===2;return tex(512,512,(x)=>{const k=512/(PF?800:700);x.setTransform(k,0,0,k,(PF?-112:-162)*k,(PF?-170:-220)*k);x.lineCap=x.lineJoin='round';const O=INK;
const ln=(w,p)=>{x.lineWidth=w;x.strokeStyle=O;x.beginPath();x.moveTo(...p[0]);p.slice(1).forEach(q=>x.lineTo(...q));x.stroke()};
const dot=(a,b,r)=>{x.beginPath();x.arc(a,b,r,0,7);x.fillStyle=O;x.fill()};const arc=(a,b,r,s,e)=>{x.lineWidth=18;x.strokeStyle=O;x.beginPath();x.arc(a,b,r,s,e);x.stroke()};
const ring=(a,b,r)=>{x.beginPath();x.arc(a,b,r,0,7);x.fillStyle='#fff';x.fill();x.lineWidth=16;x.strokeStyle=O;x.stroke();dot(a,b,14)};
const sweat=(a,b)=>{x.beginPath();x.moveTo(a,b-40);x.quadraticCurveTo(a+34,b+10,a,b+30);x.quadraticCurveTo(a-34,b+10,a,b-40);x.fillStyle='#8fd3ff';x.fill();x.lineWidth=10;x.strokeStyle=O;x.stroke()};
const E=[410,614];
if(PF){const sk='#fbf7ee',m=n[1];
x.beginPath();x.ellipse(452,668,24,36,.15,0,7);x.fillStyle='#f3e6d0';x.fill();x.lineWidth=9;x.strokeStyle=O;x.beginPath();x.arc(452,668,24,-1.9,1.9,true);x.stroke();x.lineWidth=6;x.beginPath();x.arc(456,668,11,-1.6,1.6,true);x.stroke();
x.beginPath();x.moveTo(832,640);x.quadraticCurveTo(912,684,900,722);x.quadraticCurveTo(888,750,806,752);x.closePath();x.fillStyle=sk;x.fill();x.lineWidth=16;x.strokeStyle=O;x.beginPath();x.moveTo(836,642);x.quadraticCurveTo(912,684,900,722);x.quadraticCurveTo(888,750,812,752);x.stroke();
x.fillStyle='rgba(232,120,130,.35)';x.beginPath();x.ellipse(700,720,42,26,0,0,7);x.fill();
if(m==='N'){dot(745,610,18);ln(15,[[705,548],[772,552]]);ln(15,[[718,800],[772,796]])}
if(m==='H'){arc(745,632,34,Math.PI*1.1,Math.PI*1.9);ln(15,[[705,548],[772,548]]);x.lineWidth=15;x.strokeStyle=O;x.beginPath();x.moveTo(700,772);x.quadraticCurveTo(742,822,784,770);x.stroke()}
if(m==='S'){dot(745,618,18);ln(15,[[705,560],[772,542]]);x.lineWidth=15;x.strokeStyle=O;x.beginPath();x.moveTo(712,810);x.quadraticCurveTo(744,782,778,800);x.stroke()}
if(m==='W'){x.beginPath();x.arc(742,604,38,0,7);x.fillStyle='#fff';x.fill();x.lineWidth=14;x.strokeStyle=O;x.stroke();dot(756,606,14);ln(15,[[702,530],[776,520]]);x.beginPath();x.ellipse(752,796,20,26,0,0,7);x.fillStyle=O;x.fill();sweat(590,470)}}
if(n==='smug'){E.forEach(e=>{ln(20,[[e-58,595],[e+58,595]]);dot(e,622,16)});x.lineWidth=16;x.strokeStyle=O;x.beginPath();x.moveTo(440,750);x.quadraticCurveTo(520,790,590,735);x.stroke()}
if(n==='angry'){E.forEach(e=>dot(e,610,20));ln(22,[[340,535],[460,585]]);ln(22,[[684,535],[564,585]]);x.beginPath();x.arc(512,725,88,.1,Math.PI-.1);x.closePath();x.fillStyle='#fff';x.fill();x.lineWidth=16;x.strokeStyle=O;x.stroke();[484,512,540].forEach(a=>ln(8,[[a,745],[a,805]]))}
if(n==='tired'){E.forEach(e=>{ln(20,[[e-58,605],[e+58,605]]);dot(e,632,14);ln(10,[[e-40,665],[e+40,665]])});ln(16,[[450,770],[580,770]]);sweat(700,470)}
if(n==='worried'){E.forEach(e=>ring(e,600,44));ln(18,[[350,545],[460,520]]);ln(18,[[674,545],[564,520]]);x.lineWidth=16;x.strokeStyle=O;x.beginPath();x.moveTo(440,775);x.quadraticCurveTo(480,745,512,775);x.quadraticCurveTo(544,805,585,775);x.stroke();sweat(710,430)}
if(n==='sad'){E.forEach(e=>dot(e,615,18));ln(18,[[350,560],[460,590]]);ln(18,[[674,560],[564,590]]);arc(512,830,85,Math.PI*1.2,Math.PI*1.8)}
if(n==='neutral'){E.forEach(e=>dot(e,605,17));ln(16,[[450,770],[574,770]])}
if(n==='proud'){E.forEach(e=>arc(e,625,42,Math.PI*1.1,Math.PI*1.9));arc(512,690,105,.25,Math.PI-.25)}
if(n==='happy'){E.forEach(e=>arc(e,625,42,Math.PI*1.1,Math.PI*1.9));x.beginPath();x.arc(512,700,100,0,Math.PI);x.closePath();x.fillStyle='#fff';x.fill();x.lineWidth=16;x.strokeStyle=O;x.stroke();ln(8,[[512,705],[512,790]])}
if(n==='focus'){[[410,-1],[614,1]].forEach(([e,sg])=>{x.beginPath();x.arc(e,600,66,0,7);x.fillStyle='#fff';x.fill();x.lineWidth=16;x.strokeStyle=O;x.stroke();dot(e+8*sg,628,15)});ln(24,[[330,505],[470,548]]);ln(24,[[694,505],[554,548]]);
x.lineWidth=16;x.strokeStyle=O;x.beginPath();x.moveTo(445,770);x.quadraticCurveTo(512,750,585,768);x.stroke();x.beginPath();x.ellipse(560,792,30,40,.4,0,7);x.fillStyle='#e06a7a';x.fill();x.lineWidth=12;x.stroke();ln(8,[[556,770],[566,812]]);sweat(728,440);sweat(300,470)}
if(n==='scream'||n==='screamR'){const pr=n==='screamR';E.forEach(e=>{x.beginPath();x.arc(e,575,78,0,7);x.fillStyle='#fff';x.fill();x.lineWidth=16;x.strokeStyle=O;x.stroke();dot(pr?e+40:e,pr?590:575,20)});ln(22,[[338,450],[470,470]]);ln(22,[[686,450],[554,470]]);
x.beginPath();x.ellipse(512,790,82,118,0,0,7);x.fillStyle='#3a1424';x.fill();x.save();x.beginPath();x.ellipse(512,790,82,118,0,0,7);x.clip();x.fillStyle='#fbfbf6';x.beginPath();x.moveTo(420,660);x.lineTo(604,660);x.lineTo(604,712);x.quadraticCurveTo(512,728,420,712);x.closePath();x.fill();x.strokeStyle='rgba(27,31,59,.35)';x.lineWidth=4;[478,512,546].forEach(a=>{x.beginPath();x.moveTo(a,672);x.lineTo(a,716);x.stroke()});x.beginPath();x.ellipse(512,878,58,30,0,0,7);x.fillStyle='#e06a7a';x.fill();x.restore();x.beginPath();x.ellipse(512,790,82,118,0,0,7);x.lineWidth=18;x.strokeStyle=O;x.stroke();sweat(735,430);sweat(290,455);sweat(760,560)}
if(n==='shout'){E.forEach(e=>dot(e,612,20));ln(24,[[335,530],[462,585]]);ln(24,[[689,530],[562,585]]);x.beginPath();x.ellipse(512,765,78,70,0,0,7);x.fillStyle='#5a1e2e';x.fill();x.lineWidth=16;x.strokeStyle=O;x.stroke();x.fillStyle='#fff';x.fillRect(462,702,100,22);x.beginPath();x.ellipse(512,805,40,18,0,0,7);x.fillStyle='#e06a7a';x.fill()}
if(n==='laugh'){E.forEach(e=>arc(e,612,44,Math.PI*1.1,Math.PI*1.9));x.beginPath();x.moveTo(400,700);x.quadraticCurveTo(512,690,624,700);x.quadraticCurveTo(600,870,512,875);x.quadraticCurveTo(424,870,400,700);x.closePath();x.fillStyle='#3a1424';x.fill();x.save();x.clip();x.fillStyle='#fbfbf6';x.fillRect(400,690,224,34);x.fillStyle='#e06a7a';x.beginPath();x.ellipse(512,860,70,36,0,0,7);x.fill();x.restore();x.beginPath();x.moveTo(400,700);x.quadraticCurveTo(512,690,624,700);x.quadraticCurveTo(600,870,512,875);x.quadraticCurveTo(424,870,400,700);x.lineWidth=16;x.strokeStyle=O;x.stroke();[[300,560],[724,560]].forEach(([a,b])=>{x.fillStyle='#8fd3ff';x.beginPath();x.ellipse(a,b,14,22,0,0,7);x.fill()})}
if(n==='dream'){E.forEach(e=>arc(e,590,40,.2,Math.PI-.2));ln(14,[[350,540],[460,548]]);ln(14,[[674,540],[564,548]]);arc(512,700,80,.35,Math.PI-.35);x.fillStyle='rgba(232,120,130,.35)';[[330,680],[694,680]].forEach(([a,b])=>{x.beginPath();x.ellipse(a,b,40,24,0,0,7);x.fill()})}
if(n==='shock'){E.forEach(e=>ring(e,600,52));x.beginPath();x.ellipse(512,785,42,58,0,0,7);x.fillStyle=O;x.fill();sweat(730,440)}})}
const FH=2.6,HS=FH*700/2048;
function buildChars(){['laugh','dream','smug','angry','tired','worried','sad','neutral','proud','happy','shock','shout','focus','scream','screamR','pN','pH','pS','pW'].forEach(n=>FC[n]=face(n));
['angry','worried','sad','neutral','shock','happy','proud','shout'].forEach(n=>{const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');g.drawImage(FC[n].image,0,0);const k=512/700;[410,614].forEach(e=>{const cx=(e-162)*k;g.fillStyle='#fbf7ee';g.fillRect(cx-60*k,(560-220)*k,120*k,105*k);g.strokeStyle=INK;g.lineWidth=16*k;g.lineCap='round';g.beginPath();g.moveTo(cx-42*k,(618-220)*k);g.lineTo(cx+42*k,(618-220)*k);g.stroke()});const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;FB[n]=t});
const U=FH/2048,inkM=new THREE.MeshBasicMaterial({color:new THREE.Color(0x1b1f3b).convertSRGBToLinear()});
const segG=new THREE.PlaneGeometry(1,26*U).translate(.5,0,0),jG=new THREE.CircleGeometry(13*U,12),hG=new THREE.CircleGeometry(32*U,16),fG=new THREE.CircleGeometry(50*U,18);
const pgC=new THREE.PlaneGeometry(FH/2,FH).translate(0,FH/2,0),hgC=new THREE.PlaneGeometry(FH/2,FH/2).translate(0,(920-512)*U,0),fgC=new THREE.PlaneGeometry(HS,HS),bmC=new THREE.MeshBasicMaterial({color:0x1b1f3b,transparent:true,opacity:.3,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
// Gegenstände in der Hand: Leinwand w x h, Griffpunkt ax/ay
const item=(w,h,ax,ay,draw)=>{const t=tex(w,h,(x)=>{x.lineCap=x.lineJoin='round';x.translate(ax,ay);draw(x)});const g=new THREE.PlaneGeometry(w*U,h*U).translate((w/2-ax)*U,(ay-h/2)*U,0);return()=>new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:t,transparent:true,alphaTest:.05}))};
const rrp=(x,a,b,w,h,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()};
const stoneD=(x,r,c)=>{x.fillStyle=c||'#c8b498';x.beginPath();x.moveTo(-r,0);x.quadraticCurveTo(-r*1.1,-r*.9,-r*.2,-r*.95);x.quadraticCurveTo(r*.9,-r*1.1,r*1.05,-r*.1);x.quadraticCurveTo(r*1.1,r*.8,r*.1,r*.85);x.quadraticCurveTo(-r*.9,r*.9,-r,0);x.fill();x.lineWidth=10;x.strokeStyle=INK;x.stroke();x.fillStyle='rgba(255,250,230,.45)';x.beginPath();x.ellipse(-r*.3,-r*.4,r*.35,r*.18,-.4,0,7);x.fill()};
const IT={sack:item(200,240,100,20,x=>{x.fillStyle='#b89a6a';x.beginPath();x.moveTo(-30,0);x.lineTo(30,0);x.bezierCurveTo(90,40,95,200,40,215);x.lineTo(-40,215);x.bezierCurveTo(-95,200,-90,40,-30,0);x.fill();x.lineWidth=10;x.strokeStyle=INK;x.stroke();x.fillStyle='#8a6a3a';x.fillRect(-34,8,68,16);x.strokeRect(-34,8,68,16);x.fillStyle='#5a3a1a';x.font='bold 60px serif';x.textAlign='center';x.fillText('M',0,140)}),stone:item(120,120,60,60,x=>stoneD(x,38)),
bigstone:item(240,200,170,100,x=>{x.translate(-72,0);x.fillStyle='#cdb48e';x.beginPath();x.moveTo(-70,10);x.bezierCurveTo(-90,-60,-30,-70,-10,-40);x.bezierCurveTo(10,-90,70,-60,60,-20);x.bezierCurveTo(95,0,70,60,20,50);x.bezierCurveTo(0,80,-60,60,-70,10);x.fill();x.lineWidth=11;x.strokeStyle=INK;x.stroke();x.fillStyle='rgba(60,46,70,.55)';[[-30,-10,9],[25,10,7],[5,-35,6],[-45,25,5]].forEach(([a,b,r])=>{x.beginPath();x.arc(a,b,r,0,7);x.fill()});x.fillStyle='rgba(255,250,230,.45)';x.beginPath();x.ellipse(-20,-40,22,9,-.4,0,7);x.fill()}),
letter:item(150,110,30,70,x=>{x.rotate(-.2);x.fillStyle='#f6f0e0';x.fillRect(-10,-60,120,80);x.lineWidth=8;x.strokeStyle=INK;x.strokeRect(-10,-60,120,80);x.beginPath();x.moveTo(-10,-60);x.lineTo(50,-20);x.lineTo(110,-60);x.lineWidth=6;x.stroke();x.fillStyle='#c8342a';x.fillRect(80,-54,22,22)}),
trowel:item(170,150,40,110,x=>{x.rotate(-.5);x.fillStyle='#7a5030';x.fillRect(-12,-20,24,60);x.lineWidth=7;x.strokeStyle=INK;x.strokeRect(-12,-20,24,60);x.fillStyle='#b8bcc8';x.beginPath();x.moveTo(0,-20);x.lineTo(-40,-110);x.lineTo(40,-110);x.closePath();x.fill();x.lineWidth=8;x.stroke()}),
stamp:item(130,190,65,120,x=>{x.fillStyle='#7a5030';x.beginPath();x.arc(0,-70,28,0,7);x.fill();x.lineWidth=8;x.strokeStyle=INK;x.stroke();x.fillRect(-12,-50,24,60);x.strokeRect(-12,-50,24,60);x.fillStyle='#3a3e52';x.fillRect(-44,10,88,30);x.strokeRect(-44,10,88,30);x.fillStyle='#d0242a';x.fillRect(-40,40,80,10)}),
cane:item(110,560,30,40,x=>{x.strokeStyle='#6a4428';x.lineWidth=22;x.beginPath();x.arc(30,0,30,Math.PI,0);x.moveTo(60,0);x.lineTo(60,500);x.stroke();x.strokeStyle=INK;x.lineWidth=5;x.beginPath();x.arc(30,0,41,Math.PI,0);x.stroke()}),
parasol:item(420,520,210,470,x=>{x.strokeStyle=INK;x.lineWidth=12;x.beginPath();x.moveTo(0,0);x.lineTo(0,-360);x.stroke();x.fillStyle='#f8d0e0';x.beginPath();x.moveTo(-190,-330);x.quadraticCurveTo(0,-520,190,-330);x.quadraticCurveTo(95,-360,0,-330);x.quadraticCurveTo(-95,-360,-190,-330);x.fill();x.lineWidth=11;x.stroke();x.fillStyle='#fff';[-120,0,120].forEach(a=>{x.beginPath();x.arc(a,-340,10,0,7);x.fill()})}),
boxcam:item(220,200,170,110,x=>{x.translate(-62,0);x.fillStyle='#3a2a1e';x.fillRect(-80,-70,160,120);x.lineWidth=10;x.strokeStyle=INK;x.strokeRect(-80,-70,160,120);x.fillStyle='#8a9ab8';x.beginPath();x.arc(0,-10,34,0,7);x.fill();x.stroke();x.fillStyle='#c8a050';x.fillRect(-60,-90,40,20)}),
phone:item(90,150,45,110,x=>{x.fillStyle='#22243a';x.beginPath();x.moveTo(-30,-130);x.lineTo(30,-130);x.lineTo(30,-10);x.lineTo(-30,-10);x.closePath();x.fill();x.lineWidth=7;x.strokeStyle=INK;x.stroke();x.fillStyle='#8ad0ff';x.fillRect(-22,-120,44,95)})};(window.ITX||[]).forEach(f=>Object.assign(IT,f(item)));
const hotteT=tex(420,560,(x)=>{x.lineCap=x.lineJoin='round';x.fillStyle='#b8864a';x.beginPath();x.moveTo(40,120);x.lineTo(380,120);x.lineTo(330,540);x.lineTo(90,540);x.closePath();x.fill();x.strokeStyle='rgba(90,56,30,.6)';x.lineWidth=7;for(let y=150;y<540;y+=34){x.beginPath();x.moveTo(50,y);x.lineTo(370,y);x.stroke()}x.lineWidth=14;x.strokeStyle=INK;x.beginPath();x.moveTo(40,120);x.lineTo(380,120);x.lineTo(330,540);x.lineTo(90,540);x.closePath();x.stroke();[[110,110,44],[190,80,50],[280,100,46],[340,120,36],[230,40,38]].forEach(([a,b,r])=>{x.save();x.translate(a,b);stoneD(x,r,['#c8b498','#a8987e','#d8c8a8'][a%3]);x.restore()})});
Object.keys(SPEC).forEach((id,ci)=>{const o=SPEC[id],legs=[...new Set((PT[id]=PT[id]||[[0,'stand']]).map(p=>texKey(p[1])))];BT[id]={};legs.forEach(p=>BT[id][p]=base(o,p,'body'));const WK=PT[id].some(p=>p[1]==='walk'||p[1]==='walkc'||p[1]==='run'||p[1]==='push');if(WK){BT[id].side=base(o,'side','body');BT[id].back=base(o,'back','body')}
const m=new THREE.Group(),b=new THREE.Mesh(pgC,new THREE.MeshBasicMaterial({map:BT[id][legs[0]],transparent:true,alphaTest:.05}));m.add(b);
const h=new THREE.Mesh(hgC,new THREE.MeshBasicMaterial({map:base(o,'stand','head'),transparent:true,alphaTest:.05}));h.position.z=.008;m.add(h);
const f=new THREE.Mesh(fgC,new THREE.MeshBasicMaterial({map:FC.neutral,transparent:true,alphaTest:.05}));f.position.set(0,350*U,.004);h.add(f);const ft=feat(o);let fe=null;if(ft){fe=new THREE.Mesh(fgC,new THREE.MeshBasicMaterial({map:ft,transparent:true,alphaTest:.05}));fe.position.z=.002;f.add(fe)}
const ftG=new THREE.CircleGeometry(1,18);const leg=()=>{const G={u:new THREE.Mesh(segG,inkM),l:new THREE.Mesh(segG,inkM),j0:new THREE.Mesh(jG,inkM),j1:new THREE.Mesh(jG,inkM),j2:new THREE.Mesh(jG,inkM),ft:new THREE.Mesh(ftG,inkM)};Object.values(G).forEach(q=>{q.position.z=.002;q.visible=false;m.add(q)});return G};const arm=()=>{const A={u:new THREE.Mesh(segG,inkM),l:new THREE.Mesh(segG,inkM),j0:new THREE.Mesh(jG,inkM),j1:new THREE.Mesh(jG,inkM),j2:new THREE.Mesh(jG,inkM),hd:new THREE.Mesh(hG,inkM),fs:new THREE.Mesh(fG,inkM),it:{}};
[A.u,A.l,A.j0,A.j1,A.j2,A.hd,A.fs].forEach(q=>{q.position.z=.004;m.add(q)});Object.keys(IT).forEach(k=>{const q=IT[k]();q.position.z=.005;q.visible=false;m.add(q);A.it[k]=q});return A};
const bl=new THREE.Mesh(new THREE.CircleGeometry(.5,20),bmC);bl.rotation.x=-Math.PI/2;bl.scale.set(1.3,1,.6);bl.position.set(0,.02,0);m.add(bl);m.visible=false;S.add(m);
let pf=null;if(o.stache){pf=new THREE.Mesh(fgC,new THREE.MeshBasicMaterial({map:stacheP(o),transparent:true,alphaTest:.05}));pf.position.z=.002;pf.visible=false;f.add(pf)}
let ho=null;if(id==='CH'){ho=new THREE.Mesh(new THREE.PlaneGeometry(1.05,1.4),new THREE.MeshBasicMaterial({map:hotteT,transparent:true,alphaTest:.05}));ho.position.set(-.5,1.45,-.004);ho.visible=false;b.add(ho)}
CM[id]={m,b,h,f,fe,pf,ho,L:arm(),R:arm(),LL:leg(),LR:leg(),ph:ci*1.7,U,hf:h.material.map,hb:WK?base(o,'back','head'):null}});
}
function stacheP(o){return tex(512,512,(x)=>{const k=512/800;x.setTransform(k,0,0,k,-112*k,-170*k);x.lineCap=x.lineJoin='round';
x.fillStyle=o.mc;x.beginPath();x.moveTo(760,760);x.quadraticCurveTo(820,730,880,752);x.quadraticCurveTo(940,770,960,730);x.quadraticCurveTo(975,790,900,808);x.quadraticCurveTo(820,820,760,800);x.closePath();x.fill();x.lineWidth=12;x.strokeStyle=INK;x.stroke();x.strokeStyle='rgba(27,31,59,.35)';x.lineWidth=5;[790,830,870].forEach(a=>{x.beginPath();x.moveTo(a,770);x.lineTo(a+10,800);x.stroke()})})}
function feat(o){if(!(o.brows||o.glasses||o.mou||o.stache))return null;return tex(512,512,(x)=>{const k=512/700;x.setTransform(k,0,0,k,-162*k,-220*k);x.lineCap=x.lineJoin='round';const O=INK,hy=570;
const ln=(w,p)=>{x.lineWidth=w;x.strokeStyle=O;x.beginPath();x.moveTo(...p[0]);p.slice(1).forEach(q=>x.lineTo(...q));x.stroke()};
if(o.brows){ln(40,[[330,hy-95],[470,hy-60]]);ln(40,[[694,hy-95],[554,hy-60]])}
if(o.glasses){x.lineWidth=16;x.strokeStyle=O;[410,614].forEach(e=>{x.beginPath();x.arc(e,hy+30,78,0,7);x.stroke()});ln(14,[[488,hy+30],[536,hy+30]])}
if(o.stache){x.fillStyle=o.mc;[-1,1].forEach(sd=>{x.beginPath();x.moveTo(512,hy+105);x.quadraticCurveTo(512+sd*80,hy+70,512+sd*170,hy+110);x.quadraticCurveTo(512+sd*250,hy+140,512+sd*275,hy+70);x.quadraticCurveTo(512+sd*300,hy+190,512+sd*170,hy+185);x.quadraticCurveTo(512+sd*80,hy+180,512,hy+160);x.closePath();x.fill();x.lineWidth=12;x.strokeStyle=INK;x.stroke()});x.strokeStyle='rgba(27,31,59,.35)';x.lineWidth=5;[-1,1].forEach(sd=>[60,110,160].forEach(a=>{x.beginPath();x.moveTo(512+sd*a,hy+120);x.lineTo(512+sd*(a+14),hy+160);x.stroke()}))}
if(o.mou){x.fillStyle=o.side||'#5a4030';x.lineWidth=10;x.strokeStyle=O;[[452,-.25],[572,.25]].forEach(([mx,r])=>{x.beginPath();x.ellipse(mx,hy+112,82,36,r,0,7);x.fill();x.stroke()});x.fillStyle=o.side;[[400,-.2],[624,.2]].forEach(([bx,r])=>{x.beginPath();x.ellipse(bx,hy-150,52,15,r,0,7);x.fill();x.stroke()})}})}
function legKey(p){return p==='kneel'||p==='scrub'?'kneel':p==='walk'||p==='run'?'nolegs':'stand'}
function texKey(p){return legKey(p)==='kneel'?'kneel':'nolegs'}
function blinking(id,t){let h=0;for(const ch of id)h=h*31+ch.charCodeAt(0);const per=2.8+(h%17)/10,tb=(t+(h%23)/7)%per;return tb<.15}
const at=(T,t)=>{let v=T[0][1],ti=T[0][0];for(const q of T)if(t>=q[0]){v=q[1];ti=q[0]}return[v,ti]};
const prevAt=(T,t)=>{let pv=null,v=T[0][1];for(const q of T)if(t>=q[0]){pv=v;v=q[1]}return pv};
// Armhaltungen je Pose in Bildpunkten der Figur (Ellbogen, Hand); Schulter L 310/985, R 714/985
const DL=[[262,1250],[270,1365]],DR=[[762,1250],[754,1365]];
const AP={stand:{L:DL,R:DR},walk:{L:DL,R:DR},point:{L:DL,R:[[870,1180],[950,1445]]},fist:{L:DL,R:[[900,800],[968,500]],fr:1},wide:{L:[[150,820],[88,575]],R:[[874,820],[936,575]]},peek:{L:[[300,880],[400,740]],R:[[800,1180],[790,1330]]},
pocket:{L:[[300,1200],[360,1300]],R:[[724,1200],[664,1300]],nh:1},hold:{L:[[330,1200],[450,1180]],R:[[694,1200],[574,1180]]},drink:{L:DL,R:[[840,1080],[690,790]],ir:'bottle'},
grab:{L:[[150,1000],[58,900]],R:DR},run:{L:[[170,1100],[118,1320]],R:[[860,900],[935,740]],ir:'bread'},kneel:{L:DL,R:[[860,1450],[905,1905]],ir:'chalk',kn:1},scrub:{L:DL,R:[[860,1450],[905,1905]],ir:'brush',kn:1}};
AP.reach=AP.hold;AP.aimL={L:[[120,930],[-20,880]],R:DR};AP.walkc={L:DL,R:DR,ir:'sack'};AP.write=AP.hold;
Object.assign(AP,{stuff:{L:[[262,1180],[330,1305]],R:[[800,1150],[700,1300]]},post:{L:DL,R:[[880,1010],[1010,950]],ir:'letter'},push:{L:DL,R:DR},
build:{L:[[230,1150],[200,1290]],il:'stone',R:[[860,1120],[930,1260]],ir:'trowel'},examine:{L:[[300,1180],[440,1040]],R:[[724,1180],[584,1040]],ir:'bigstone'},
temple:{L:DL,R:[[900,830],[850,560]]},belly:{L:[[290,1180],[430,1240]],R:[[734,1180],[594,1240]]},stamp:{L:[[262,1200],[380,1240]],R:[[860,760],[800,520]],ir:'stamp'},
cane:{L:[[300,1200],[600,1260]],R:[[780,1200],[740,1300]],ir:'cane'},touch:{L:DL,R:[[880,900],[1010,790]]},parasol:{L:DL,R:[[820,1150],[760,1000]],ir:'parasol'},
camera:{L:[[310,1150],[450,1050]],R:[[714,1150],[574,1050]],ir:'boxcam'},phone:{L:DL,R:[[800,1100],[700,900]],ir:'phone'},trip:{L:[[150,820],[88,575]],R:[[874,820],[936,575]]}});
const SHL={L:[310,985],R:[714,985]};
function armRel(pose,side){const a=AP[pose]||AP.stand,dy=a.kn?420:0,S=SHL[side],pts=a[side],ld=side==='L'?dy:0;return[[pts[0][0]-S[0],pts[0][1]+ld-S[1]-dy],[pts[1][0]-S[0],pts[1][1]+ld-S[1]-dy]]}
// Ansicht beim Gehen: quer durchs Bild im Profil, auf die Kamera zu von vorn, weg von hinten
const VMT={'CH@3.55':'side','CH@5.15':'front','CH@6.95':'side','CH@10.05':'side','CH@10.95':'side','CH@15.7':'back','CH@17.7':'side','CW@43.9':'front','T1@52.95':'back','T2@52.95':'back','T3@52.95':'back','T4@52.95':'back','T5@52.95':'back','T6@52.95':'back'};
const PMAP={happy:'pH',proud:'pH',dream:'pH',laugh:'pH',sad:'pS',tired:'pS',worried:'pW',shock:'pW',scream:'pW',screamR:'pW',focus:'pN'};
const tri=x=>2/Math.PI*Math.asin(Math.sin(x));
const eob=k=>{const c=1.70158;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
function chars(t,s,ox){Object.values(CM).forEach(c=>c.m.visible=false);
const vis=[];(s.ch||[]).forEach(e=>{if(CM[e[0]])vis.push(e[0])});const POS={};
const camR=new THREE.Vector3();cam.getWorldDirection(camR);camR.cross(cam.up).normalize();
(s.ch||[]).forEach(e=>{const id=e[0],c=CM[id];if(!c)return;const [pose,tp]=at(PT[id],t),d=t-s.t;let [fn,tf]=at(FT[id],t);let [px,pz]=wpos(id,e,s,t);
POS[id]=[ox+px,pz]});
(s.ch||[]).forEach(e=>{const id=e[0],c=CM[id];if(!c)return;const U=c.U,ph=c.ph;const [pose,tp]=at(PT[id],t);let [fn,tf]=at(FT[id],t);
const a=AP[pose]||AP.stand,kn=!!a.kn,dy=kn?420:0,mv=pose==='walk'||pose==='walkc'||pose==='run'||pose==='push',fq=pose==='run'?14:9;
const dtp=t-tp,dtf=t-tf;const br=Math.sin(6.283*t/3.1+ph);
const RN=pose==='run',Lt=RN?300:310,Ls=RN?300:310,Ah=RN?.62:.36,Ak=RN?1.45:.85;
let VM='front',dist=0,d3=0,vlat=0,dir=1,P0=0,P0f=0;
if(mv){VM=VMT[id+'@'+s.t]||'side';if(!BT[id].side)VM='front';const N=24;let q0=wpos(id,e,s,s.t),dl=0,dt3=0;for(let k=1;k<=N;k++){const q1=wpos(id,e,s,s.t+(t-s.t)*k/N);dl+=Math.abs((q1[0]-q0[0])*camR.x+(q1[1]-q0[1])*camR.z);dt3+=Math.hypot(q1[0]-q0[0],q1[1]-q0[1]);q0=q1}dist=dl;d3=dt3;
const qa=wpos(id,e,s,t-.05),qb=wpos(id,e,s,t+.05);vlat=((qb[0]-qa[0])*camR.x+(qb[1]-qa[1])*camR.z)/.1;dir=Math.abs(vlat)>.02?Math.sign(vlat):((e[3]||0)<0?-1:1);
let wsx=1;for(let o=c.m;o;o=o.parent)wsx*=o.scale.x;const stride=Math.max(.05,2*(Lt+Ls)*Math.sin(Ah)*U*wsx);P0=Math.PI*dist/stride;P0f=Math.PI*d3/stride}
const gp=VM==='side'?P0:P0f,SDV=VM==='side',BKV=VM==='back';
// Körper: Atmen, Gewichtsverlagerung, Stauchen beim Posenwechsel
const sq=1-.07*Math.exp(-10*dtp)*Math.cos(dtp*20);const sy=(1+.022*br)*sq;c.b.scale.set((1-.012*br)*(SDV?dir:1),sy,1);
const [wx,wz]=POS[id];const bob=mv?(VM==='side'?0:Math.pow(Math.abs(Math.sin(gp)),1.4)*(pose==='run'?.09:.04)):.012*(.5+.5*Math.sin(6.283*t/3.1+ph+1));
c.m.visible=true;c.m.position.set(wx,bob+(e[5]||0)+(e[6]||0)*(t-s.t),wz);c.b.material.map=(SDV?BT[id].side:BKV?BT[id].back:null)||BT[id][texKey(pose)]||BT[id][Object.keys(BT[id])[0]];
c.h.scale.x=SDV?dir:1;c.h.material.map=BKV&&c.hb?c.hb:c.hf;c.f.visible=!BKV;if(c.fe)c.fe.visible=!SDV&&!BKV;if(c.pf)c.pf.visible=SDV;if(c.ho)c.ho.visible=s.k==='basket';
if(pose==='trip'){const k=cl01((t-tp)/.55);c.m.position.y+=.32*Math.sin(Math.PI*k)}if(pose==='belly')c.m.position.y+=.03*Math.abs(Math.sin(t*15+ph));
c.m.rotation.y=Math.atan2(cam.position.x-wx,cam.position.z-wz);
const kk=Math.exp(-6*Math.min(dtp,dtf));c.m.rotation.z=.05*kk*Math.sin(Math.min(dtp,dtf)*16)+.028*Math.sin(t*1.25+ph)+(mv?.03*Math.sin(gp):0);
const X=v=>(v-512)*U,Y=v=>(2048-v)*U*sy;
// Beine mit Hüfte, Knie, Fuß. Gehen/Rennen: Phase folgt dem zurückgelegten Weg (Standfuß rutscht nicht), Hüfte als Dreieckswelle, Knie beugt sich in der Schwungphase.
// Stehen: Gewicht verlagert sich langsam, Knie federn leicht, Füße bleiben stehen.
{const lw=mv,st=legKey(pose)==='stand';let DROP=0;if(lw&&SDV){const L=Lt+Ls;[0,Math.PI].forEach(po=>{const p=P0+po;if(Math.sin(p)>=0){const hx=L*Math.sin(Ah*1.05*Math.cos(p))*.93;DROP=Math.max(DROP,Math.hypot(hx,615)-(L-2))}})}c.LL.__D=c.LR.__D=DROP;
const w=Math.sin(t*1.25+ph),fl=.5+.5*Math.sin(6.283*t/3.1+ph);
[['LL',SDV?500:450,0,-1],['LR',SDV?524:574,Math.PI,1]].forEach(([k,hx,po,sd])=>{const G=c[k];const on=lw||st;Object.values(G).forEach(q=>q.visible=on);if(!on)return;
const hp=[hx,1330];let kp,fp,fx;
if(lw&&!SDV){const p=P0f+po,sw=Math.max(0,Math.sin(p)),lf=Math.pow(sw,.85),stc=Math.max(0,-Math.sin(p)),ld=Math.max(0,Math.sin(2*p+Math.PI))*(Math.sin(p)<0?1:0);fp=[(sd<0?436:588)-sd*10*lf,1945-(BKV?125:105)*lf];kp=[(hp[0]+fp[0])/2+sd*(12+30*lf+8*ld),1640-(BKV?40:118)*lf+10*ld];fx=sd*22}
else if(lw){const p=P0+po,sp=Math.sin(p),L=Lt+Ls,hx=L*Math.sin(Ah*1.05*Math.cos(p))*.93*dir,swg=Math.max(0,-sp),lh=(RN?250:150)*Math.pow(swg,1.3);
const DD=G.__D||0;let ft=[hp[0]+hx-(RN?40:25)*swg*dir,1945-DD-lh];let dx=ft[0]-hp[0],dy=ft[1]-hp[1],d=Math.hypot(dx,dy);const dm=L-2;if(d>dm){dx*=dm/d;dy*=dm/d;d=dm;ft=[hp[0]+dx,hp[1]+dy]}
const a=(Lt*Lt-Ls*Ls+d*d)/(2*d),hh=Math.sqrt(Math.max(0,Lt*Lt-a*a));let nx=-dy/d,ny=dx/d;if(nx*dir<0){nx=-nx;ny=-ny}kp=[hp[0]+a*dx/d+hh*nx,hp[1]+a*dy/d+hh*ny];fp=ft;fx=22*dir}
else{fp=[sd<0?420:604,1945];kp=[(hp[0]+fp[0])/2+sd*12+7*w,1640+5*fl];fx=sd*22}
const lift=lw&&!SDV?Math.max(0,fp[1]-1945):0;const P=q=>[X(q[0]),Y(q[1]-lift)];const a0=P(hp),a1=P(kp),a2=P(fp);
const sg=(m,u,v)=>{m.position.set(u[0],u[1],SDV&&k==='LL'?-.0028:-.002);m.rotation.z=Math.atan2(v[1]-u[1],v[0]-u[0]);m.scale.x=Math.hypot(v[0]-u[0],v[1]-u[1])};
sg(G.u,a0,a1);sg(G.l,a1,a2);const zl=SDV&&k==='LL'?-.0028:-.002;G.j0.position.set(a0[0],a0[1],zl);G.j1.position.set(a1[0],a1[1],zl);G.j2.position.set(a2[0],a2[1],zl);
G.ft.position.set(a2[0]+fx*U,a2[1]-23*U,zl+.001);G.ft.scale.set(58*U,(BKV&&a2[1]>Y(1940)?16:24)*U,1);G.ft.rotation.z=0});if(DROP>0)c.m.position.y-=DROP*U*sy*c.m.scale.y}
// Kopf: Neigen, Nicken bei Gesichtswechsel, Wippen
const hyp=920+dy;c.h.position.set(SPEC[id].peek&&pose==='peek'?120*U:0,Y(hyp)+5*U*br+(mv?8*U*Math.pow(Math.abs(Math.sin(gp)),1.4):0),.008);
c.h.rotation.z=.05*Math.sin(t*.85+ph*1.3)+.11*Math.exp(-5*dtf)*Math.sin(dtf*11)+(SPEC[id].peek&&pose==='peek'?-.1:0)+(pose==='belly'?.08*Math.sin(t*15):0);
// Blick: zur Hauptfigur der Szene, sonst zur nächsten Figur, beim Knien nach unten zur Hand
let tgt=null;{let best=1e9;vis.forEach(o=>{if(o===id)return;const q=POS[o],dd=Math.hypot(q[0]-wx,q[1]-wz);if(dd<best){best=dd;tgt=o}})}
let lx=.22*Math.sin(t*.47+ph*2.1),ly=0;if(tgt){const q=POS[tgt];lx=Math.max(-1,Math.min(1,((q[0]-wx)*camR.x+(q[1]-wz)*camR.z)/1.0))*.9}
if(kn){lx=.55;ly=.75}if(pose==='drink'){lx=.35;ly=-.4}if(SPEC[id].peek&&pose==='peek'){const k=ss(cl01((t-.32)/.2));lx=lerp(0,1,k);ly=lerp(0,.3,k)}if(pose==='examine'||pose==='build'||pose==='stuff'){lx=.25;ly=.45}if(pose==='stamp'){ly=.5}if(pose==='touch'){lx=.6;ly=-.1}if(pose==='phone'){lx=.4;ly=-.2}
c.f.position.set(26*U*lx,350*U-24*U*ly,.004);c.f.scale.set(1-.07*Math.abs(lx),1,1);
c.f.material.map=(FB[fn]&&blinking(id,t))?FB[fn]:FC[fn];if(SDV){c.f.position.set(0,350*U,.004);c.f.scale.set(8/7,8/7,1);c.f.material.map=FC[PMAP[fn]||'pN']}
// Arme: weicher Übergang zwischen Posen (mit Überschwingen) plus laufende Bewegung
const pp=prevAt(PT[id],t),kb=pp&&dtp<.32?eob(cl01(dtp/.32)):1;
['L','R'].forEach((sd,si)=>{const A=c[sd],r1=armRel(pose,sd),r0=pp?armRel(pp,sd):r1;let E=[lerp(r0[0][0],r1[0][0],kb),lerp(r0[0][1],r1[0][1],kb)],H=[lerp(r0[1][0],r1[1][0],kb),lerp(r0[1][1],r1[1][1],kb)];
let Sx=SHL[sd][0],Sy=SHL[sd][1]+dy-7*br;const sg=si?1:-1;
H[0]+=7*Math.sin(t*1.1+ph+si);H[1]+=5*br;
if(pose==='walk'&&!SDV){const w=Math.sin(gp)*(si?-1:1);E[0]+=4*w;H[0]+=10*w;H[1]-=34*Math.max(0,w)}
if(pose==='run'&&!SDV){const w=Math.sin(gp)*(si?-1:1);H[1]+=55*w;E[1]+=25*w}
if(SDV){const A0=RN?.95:.5,ang=(si?1:-1)*A0*tri(gp),ang2=ang+(RN?1.45:.35);Sx=512+dir*(si?6:-6);Sy=985-7*br;E[0]=dir*255*Math.sin(ang);E[1]=255*Math.cos(ang);H[0]=E[0]+dir*160*Math.sin(ang2);H[1]=E[1]+160*Math.cos(ang2)}
if(SDV&&pose==='push'){E=[dir*170,160];H=[dir*320,250]}
if(kn&&sd==='R'&&pose==='kneel'){H[0]+=17*Math.sin(t*12+ph);H[1]+=10*Math.sin(t*19);E[0]+=8*Math.sin(t*12+ph)}
if(pose==='scrub'&&sd==='R'){const w=Math.sin(t*15);H[0]+=70*w;E[0]+=35*w}
if(pose==='fist'&&sd==='R'){const w=Math.abs(Math.sin(t*8));H[1]-=26*w;E[1]-=12*w}
if(pose==='wide'){const w=Math.pow(Math.sin(t*4.5+si),2);H[1]-=34*w;E[1]-=14*w}
if(pose==='point'&&sd==='R'){H[0]+=14*Math.sin(t*6+ph)}
if((pose==='hold'||pose==='reach'||pose==='write')){H[1]+=9*Math.sin(t*(pose==='write'?14:3)+si*1.5);if(pose==='write')H[0]+=12*Math.sin(t*9)}
if(pose==='stuff'&&sd==='R'){const w=.5+.5*Math.sin(t*5.2+ph);H[0]=lerp(-14,146,w);H[1]=lerp(315,-40,w);E[0]=lerp(86,170,w);E[1]=lerp(165,90,w);c.stoneUp=w>.55}
if(pose==='build'&&sd==='R'){const w=Math.abs(Math.sin(t*5+ph));H[1]-=70*w;E[1]-=30*w;H[0]-=20*w}
if(pose==='temple'&&sd==='R'){H[0]+=14*Math.sin(t*13)}
if(pose==='belly'){H[1]+=16*Math.sin(t*15+si)}
if(pose==='stamp'&&sd==='R'){const k=s.k==='no'?cl01((t-42.92)/.1):0,u2=s.k==='no'?ss(cl01((t-42.6)/.3)):1;E[1]=lerp(E[1],120,k)+40*(1-u2);H[1]=lerp(H[1],250,k)+60*(1-u2);H[0]=lerp(H[0],40,k)}
if(pose==='touch'&&sd==='R'){H[1]+=6*Math.sin(t*2)}
if(pose==='examine'){H[1]+=8*Math.sin(t*2.2);H[0]+=(si?-1:1)*4*Math.sin(t*3.1)}
if(pose==='wide'||pose==='trip'){const w=Math.pow(Math.sin(t*(pose==='trip'?11:4.5)+si),2);H[1]-=34*w;E[1]-=14*w}
let sip=0;if(pose==='drink'&&sd==='R'){sip=.5+.5*Math.sin(t*1.5+ph);H[1]+=70*(1-sip);E[1]+=35*(1-sip)}
const s0=[X(Sx),Y(Sy)],e0=[X(Sx+E[0]),Y(Sy+E[1])],h0=[X(Sx+H[0]),Y(Sy+H[1])];
const seg=(m,p,q)=>{m.position.set(p[0],p[1],.004);m.rotation.z=Math.atan2(q[1]-p[1],q[0]-p[0]);m.scale.x=Math.hypot(q[0]-p[0],q[1]-p[1])};
seg(A.u,s0,e0);seg(A.l,e0,h0);A.j0.position.set(s0[0],s0[1],.004);A.j1.position.set(e0[0],e0[1],.004);A.j2.position.set(h0[0],h0[1],.004);
const fist=a.fr&&sd==='R';A.hd.visible=!a.nh&&!fist;A.fs.visible=fist;A.hd.position.set(h0[0],h0[1],.0045);const GP=SPEC[id].peek&&pose==='peek'&&sd==='L';if(GP){A.hd.visible=false;if(!c.grip){const gt=tex(160,240,(x)=>{x.lineWidth=12;x.strokeStyle='#1b1f3b';x.fillStyle='#f4f2ea';for(let k=0;k<4;k++){const y=34+k*50;x.beginPath();x.ellipse(96,y,52,24,0,0,7);x.fill();x.stroke()}});c.grip=new THREE.Mesh(new THREE.PlaneGeometry(1,1.5),new THREE.MeshBasicMaterial({map:gt,transparent:true}));}if(c.grip.parent!==G.B)G.B.add(c.grip);c.m.updateMatrixWorld(true);const hw=c.m.localToWorld(new THREE.Vector3(h0[0],h0[1],0));c.grip.scale.setScalar(110*U);c.grip.position.set(-.6,hw.y,3.24);c.grip.visible=true}else if(c.grip&&sd==='L')c.grip.visible=false;A.fs.position.set(h0[0],h0[1],.0045);A.j2.visible=!a.nh&&!GP;if(SDV&&!si)[A.u,A.l,A.j0,A.j1,A.j2,A.hd,A.fs].forEach(q=>q.position.z=-.003);
let ik=null;if(sd==='R'){ik=a.ir||null;if(pose==='stuff'&&c.stoneUp)ik='stone';if(SPEC[id].cane&&(pose==='walk'||pose==='stand'))ik='cane'}if(sd==='L')ik=a.il||null;if(s.k==='first'&&sd==='L'&&t>28.1)ik=null;
Object.keys(A.it).forEach(k=>{const q=A.it[k];q.visible=k===ik;if(q.visible){q.position.set(h0[0],h0[1],.005);q.rotation.z=k==='bottle'?(pose==='drink'?.5+.6*sip:0):0}})});
})}
