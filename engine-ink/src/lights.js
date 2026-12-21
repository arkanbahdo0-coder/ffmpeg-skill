// Licht-Presets nach SPEC 5. Jedes Preset baut seine Lichter in eine Gruppe am Set-Ursprung und liefert
// Parameter für Belichtung, Bloom, Grade, Figuren-Tönung und Randlicht.
import * as THREE from 'three';
const V=(a)=>new THREE.Vector3(...a);
export const PRESETS={
  'day-interior-window':{exposure:1.38,bloom:.5,bg:0x202028,grade:{lift:[.012,.008,.03],gain:[1.04,1.03,1.02],sat:1.08,warm:[1.07,1,.9],cool:[.93,.96,1.08],vig:.3},tint:[1.16,1.12,1.07],rim:'rgba(255,214,150,0.95)'},
  'night-lamp':{exposure:1.55,bloom:.7,bg:0x070912,grade:{lift:[.01,.012,.05],gain:[1.02,1.02,1.06],sat:1.0,warm:[1.08,.98,.86],cool:[.84,.92,1.16],vig:.38},tint:[.86,.9,1.12],rim:'rgba(255,190,110,0.95)'},
  'stage-spot':{exposure:1.42,bloom:.6,bg:0x0b0c12,grade:{lift:[.01,.008,.03],gain:[1.06,1.03,1.0],sat:1.02,warm:[1.06,1.0,.9],cool:[.88,.92,1.1],vig:.42},tint:[1.12,1.06,.98],rim:'rgba(255,220,160,0.95)'},
  'night-street':{exposure:1.6,bloom:.8,bg:0x05070f,grade:{lift:[.012,.015,.06],gain:[1.02,1.02,1.06],sat:1.04,warm:[1.1,.98,.84],cool:[.82,.9,1.18],vig:.36},tint:[.82,.88,1.15],rim:'rgba(255,196,120,0.95)'},
  'exterior-sunny':{exposure:1.2,bloom:.42,bg:0x8fb8ff,grade:{lift:[.01,.008,.025],gain:[1.05,1.03,1.0],sat:1.06,warm:[1.07,1.0,.9],cool:[.9,.96,1.1],vig:.28},tint:[1.12,1.08,1.02],rim:'rgba(255,226,170,0.95)',blobTint:.66},
  'golden-hour':{exposure:1.28,bloom:.6,bg:0xf2a35e,grade:{lift:[.02,.01,.035],gain:[1.08,1.0,.92],sat:1.08,warm:[1.12,.98,.82],cool:[.86,.92,1.14],vig:.34},tint:[1.18,1.0,.86],rim:'rgba(255,170,90,0.95)',blobTint:.66},
  'office-lamp':{exposure:1.45,bloom:.6,bg:0x14100c,grade:{lift:[.012,.008,.03],gain:[1.06,1.02,.98],sat:1.06,warm:[1.1,1.0,.86],cool:[.86,.92,1.12],vig:.4},tint:[1.12,1.04,.94],rim:'rgba(255,200,130,0.95)',blobTint:.6},
  'blue-hour':{exposure:1.5,bloom:.75,bg:0x1a2050,grade:{lift:[.01,.012,.04],gain:[1.05,1.02,1.04],sat:1.1,warm:[1.12,.98,.84],cool:[.86,.94,1.14],vig:.34},tint:[1.04,1.02,1.12],rim:'rgba(255,196,120,0.95)',blobTint:.66},
  'fog-day':{exposure:1.3,bloom:.45,bg:0xc8d0da,grade:{lift:[.02,.02,.035],gain:[1.03,1.03,1.04],sat:1.12,warm:[1.04,1.0,.94],cool:[.92,.96,1.08],vig:.3},tint:[1.08,1.08,1.1],rim:'rgba(255,240,220,0.9)',blobTint:.64},
  'hot-noon':{exposure:1.22,bloom:.5,bg:0xffd89a,grade:{lift:[.02,.012,.0],gain:[1.08,1.03,.94],sat:1.1,warm:[1.14,1.0,.84],cool:[.9,.95,1.08],vig:.3},tint:[1.16,1.08,.96],rim:'rgba(255,236,170,0.95)',blobTint:.64},
  'toy-day':{exposure:1.0,bloom:.28,bg:0xa8d0f5,grade:{lift:[0,.002,.012],gain:[1.0,1.0,1.0],sat:1.1,warm:[1.03,1.0,.96],cool:[.95,.98,1.05],vig:.16},tint:[1.06,1.04,1.0],rim:'rgba(255,236,200,0.9)',blobTint:.7},
  'toy-interior':{exposure:1.12,bloom:.32,bg:0x403028,grade:{lift:[.004,.002,.01],gain:[1.0,1.0,1.0],sat:1.1,warm:[1.04,1.0,.95],cool:[.95,.98,1.04],vig:.18},tint:[1.08,1.04,.98],rim:'rgba(255,220,170,0.9)',blobTint:.68},
  'control-room-blue':{exposure:1.55,bloom:.85,bg:0x04060e,grade:{lift:[.01,.015,.06],gain:[1.0,1.03,1.08],sat:1.06,warm:[1.06,1,.9],cool:[.82,.94,1.2],vig:.4},tint:[.84,.95,1.2],rim:'rgba(110,230,255,0.95)'}
};
// opts: {origin:Vector3, toLight:[x,y,z] (Richtung zur Hauptlichtquelle), center:[x,y,z], extent, practicals:[{pos,color,intensity,distance}], spot:{pos,target,angle}}
export function makeLighting(scene,preset,opts={}){preset=preset.split('@')[0];// 'toy-day@b' = gleiches Preset, andere Lichtrichtung je Set (Vernal: zweite Straßenseite)
  const P=PRESETS[preset];const G=new THREE.Group();const o=opts.origin||new THREE.Vector3();scene.add(G);
  const toL=V(opts.toLight||[1,.74,-.35]).normalize();const ctr=V(opts.center||[0,0,0]).add(o);const ext=opts.extent||4;
  let key;
  if(preset==='stage-spot'){const s=opts.spot||{pos:[0,5,1],target:[0,0,0],angle:.42};key=new THREE.SpotLight(0xffe6b8,opts.keyI||90,14,s.angle,.45,1.2);
    key.position.copy(V(s.pos).add(o));key.target.position.copy(V(s.target).add(o));key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.0004;key.shadow.radius=3;key.shadow.camera.near=.5;key.shadow.camera.far=14;
    G.add(key,key.target);G.add(new THREE.HemisphereLight(0x3a4058,0x1a1410,opts.ambI??.45));toL.copy(V(s.pos).sub(V(s.target))).normalize()}
  else{const col={'exterior-sunny':0xfff0d6,'golden-hour':0xffb46a,'office-lamp':0xffe2b8,'day-interior-window':0xfff1dc,'night-lamp':0x8ea2ff,'night-street':0x7f95ff,'blue-hour':0xb4bfff,'fog-day':0xf0f2f8,'hot-noon':0xfff0c8,'control-room-blue':0x6a7cff,'toy-day':0xfff0d6,'toy-interior':0xffe8c8}[preset];
    const I={'exterior-sunny':3.4,'golden-hour':3.0,'office-lamp':1.6,'day-interior-window':3.2,'night-lamp':1.1,'night-street':1.5,'blue-hour':2.1,'fog-day':1.9,'hot-noon':4.0,'control-room-blue':.55,'toy-day':2.9,'toy-interior':2.4}[preset];
    key=new THREE.DirectionalLight(col,opts.keyI??I);key.position.copy(ctr).addScaledVector(toL,opts.dist||10);key.target.position.copy(ctr);key.castShadow=true;key.shadow.mapSize.set(2048,2048);
    Object.assign(key.shadow.camera,{left:-ext,right:ext,top:ext,bottom:-ext,near:1,far:opts.far||24});if(opts.mapSize)key.shadow.mapSize.set(opts.mapSize,opts.mapSize);key.shadow.bias=-.0004;key.shadow.radius=3;key.shadow.normalBias=.02;G.add(key,key.target);
    const hemi={'exterior-sunny':[0xbcd6ff,0x8a5a3a,1.1],'golden-hour':[0x9a8ac8,0x6a3a2a,.85],'office-lamp':[0xffe2c0,0x3a2a20,.6],'day-interior-window':[0xffe9cc,0x6a4a3a,.95],'night-lamp':[0x2a3670,0x140e1c,.55],'night-street':[0x24306a,0x0e0c16,.6],'blue-hour':[0x7080d0,0x30243a,1.05],'fog-day':[0xdfe6f0,0x8a8478,1.35],'hot-noon':[0xffe8c0,0xa06a3a,1.15],'control-room-blue':[0x1a2a6a,0x0a0a14,.7],'toy-day':[0xa9cdf5,0xc8a27a,1.35],'toy-interior':[0xffecd6,0x9a7a5a,1.25]}[preset];
    G.add(new THREE.HemisphereLight(hemi[0],hemi[1],opts.ambI??hemi[2]));
    if(preset==='toy-day'&&!opts.mapSize){key.shadow.radius=4;key.shadow.mapSize.set(4096,4096)}
    if(preset==='day-interior-window'||preset==='toy-interior'){const f=new THREE.PointLight(0xffe2bf,opts.fillI??1.6,opts.fillD??7,1.4);f.position.copy(o).add(V(opts.fillPos||[-1.2,2.6,1.6]));G.add(f)}}
  for(const p of opts.practicals||[]){const l=new THREE.PointLight(new THREE.Color(p.color),p.intensity,p.distance||4,p.decay??1.6);l.position.copy(V(p.pos).add(o));G.add(l)}
  G.visible=false;
  return {G,key,toLight:toL,P,preset,set visible(v){G.visible=v;key.castShadow=v}};
}
