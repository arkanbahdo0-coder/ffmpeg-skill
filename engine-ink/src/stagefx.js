// Effekte aus curse.js für jedes Set (22.12.2026): Nebel, Blitz, Skelettboden. Im Shot, nicht im Set-Zustand:
//   "fx":{"color":"#4dff6a","mist":[{"actor":"dave","at":1,"end":3,"h":1.7,"k":.8}],"arcs":[{"from":[x,y,z]|"id","to":[x,y,z]|"id","at":1}],
//         "skel":[{"x":0,"z":0,"ry":0,"at":1}],"skelFill":[[1,0],[2,.8]],"skelAvoid":[[x,z,r]]}
// Ohne color = Rot wie in Corrupted Blood. skelFill: Zahl 0..1 oder Zeitpunkte [s,Wert]. Das Set "square" hat dieselben Effekte weiterhin über "state".
import * as THREE from 'three';
import {makeCurseFX,makeSkeletons} from './curse.js';
const cl=x=>Math.min(1,Math.max(0,x));
export function makeStageFX(scene){const KITS={};let SK=null;
  const kit=color=>KITS[color||'']??=(()=>{const G=new THREE.Group();scene.add(G);return {G,fx:makeCurseFX(G,color?{tint:color}:{})}})();
  const ramp=(v,lt)=>{if(!Array.isArray(v))return v||0;let r=v[0][1];for(let i=1;i<v.length;i++)r+=(v[i][1]-v[i-1][1])*cl((lt-v[i-1][0])/((v[i][0]-v[i-1][0])||1e-6));return r};
  return {update(s,t,set,cam,where){for(const k in KITS)KITS[k].G.visible=false;if(SK)SK.G.visible=false;const F=s.fx;if(!F)return;const lt=t-s.t0;
    const P=(p,h)=>{if(typeof p!=='string')return p;const q=where(s,p,lt);return [q.x,q.y+h,q.z]};
    if(F.mist||F.arcs){const K=kit(F.color);K.G.visible=true;K.G.position.copy(set.origin);
      K.fx.update({mist:(F.mist||[]).map(m=>{if(!m.actor)return m;const q=P(m.actor,0);return {...m,x:q[0],z:q[2]}}),arcs:(F.arcs||[]).map(a=>({...a,from:P(a.from,1.05),to:P(a.to,1.05)}))},t,lt,cam,set.origin,[0,0,0])}
    if(F.skel||F.skelFill){if(!SK){const G=new THREE.Group();scene.add(G);SK={G,sk:makeSkeletons(G,()=>true)}}SK.G.visible=true;SK.G.position.copy(set.origin);SK.sk.update({...F,skelFill:ramp(F.skelFill,lt)},lt)}}}}
