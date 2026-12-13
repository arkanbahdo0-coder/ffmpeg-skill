// Feature-Tuschelinien nach inkworks-skill (MIT, exploraX): EdgesGeometry mit Knickwinkel-Schwelle
// zeichnet Linien an allen harten Kanten eines Objekts, nicht nur an der Silhouette.
import * as THREE from 'three';
import {INK} from './common.js';
const CACHE=new Map();
export function featureEdges(root,{angle=30,op=.5,maxTris=12000,width=0,ML=null,merge=null,res=null}={}){
  const mat=new THREE.LineBasicMaterial({color:INK,transparent:true,opacity:op,depthWrite:false});
  const list=[];
  root.traverse(o=>{
    if(!o.isMesh||o.isSkinnedMesh||o.userData.noEdges)return;
    const m=o.material;if(!m||Array.isArray(m)||m.isShaderMaterial||m.isMeshBasicMaterial||m.side===THREE.BackSide||(m.transparent&&m.opacity<.9))return;
    const g=o.geometry;if(!g||!g.attributes.position)return;
    if((g.index?g.index.count:g.attributes.position.count)/3>maxTris)return;
    list.push(o)});
  // dicke Striche mit pmndrs/meshline (MIT): jedes Kantensegment ein MeshLine-Streifen, pro Objekt zusammengefuehrt
  const mlm=width&&ML?new ML.MeshLineMaterial({color:new THREE.Color(INK),lineWidth:width,resolution:res,sizeAttenuation:0,transparent:true,opacity:op,depthWrite:false}):null;
  for(const o of list){let e=CACHE.get(o.geometry.uuid+'|'+angle);if(!e){e=new THREE.EdgesGeometry(o.geometry,angle);CACHE.set(o.geometry.uuid+'|'+angle,e)}
    if(mlm){const p=e.attributes.position.array,parts=[];for(let i=0;i<p.length;i+=6){const g=new ML.MeshLineGeometry();g.setPoints([p[i],p[i+1],p[i+2],p[i+3],p[i+4],p[i+5]]);parts.push(g)}
      if(!parts.length)continue;const m=new THREE.Mesh(parts.length>1?merge(parts):parts[0],mlm);m.raycast=()=>{};m.renderOrder=1;m.frustumCulled=false;o.add(m);continue}
    const l=new THREE.LineSegments(e,mat);l.raycast=()=>{};l.renderOrder=1;o.add(l)}
  return list.length}
