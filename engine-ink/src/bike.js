// Fahrrad (3D, eigene einfache Form) für Strichfiguren auf dem Rad (Bike Lanes, 16.12.2026).
// Ursprung = Boden unter dem Tretlager, Fahrtrichtung +x (lokal). Maße: Laufräder r .30, Radstand .98,
// Tretlager (0,.30), Sattel (-.12,.76), Lenker (+.40,.98). Der Fahrer (2D-Billboard) sitzt mit floorY=.30 und x=-.12.
import * as THREE from 'three';
const MC={};
function m(col,rough=.55,metal=.15){return MC[col+rough]||(MC[col+rough]=new THREE.MeshStandardMaterial({color:col,roughness:rough,metalness:metal}))}
function tube(G,a,b,r,mat){const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b);const L=A.distanceTo(B);
  const c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,L,10),mat);c.position.copy(A).add(B).multiplyScalar(.5);
  c.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),B.clone().sub(A).normalize());c.castShadow=true;c.receiveShadow=true;G.add(c);return c}
function wheel(col){const g=new THREE.Group();const tire=new THREE.Mesh(new THREE.TorusGeometry(.29,.028,10,36),m('#24201e',.9,0));tire.castShadow=true;g.add(tire);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(.265,.012,6,36),m('#c9ccd2',.35,.5));g.add(rim);
  for(let k=0;k<8;k++){const s=new THREE.Mesh(new THREE.CylinderGeometry(.004,.004,.52,4),m('#d8dade',.4,.4));s.rotation.z=k/8*Math.PI;g.add(s)}
  const hub=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.08,10),m(col));hub.rotation.x=Math.PI/2;g.add(hub);return g}
export function makeBike(scene,{col='#d9483b'}={}){const G=new THREE.Group();scene.add(G);const body=new THREE.Group();G.add(body);
  const F=m(col,.45,.2),D=m('#2b2624',.6,.2);
  const rear=wheel(col),front=wheel(col);rear.position.set(-.48,.30,0);front.position.set(.50,.30,0);body.add(rear,front);
  const BB=[0,.30,0],ST=[-.10,.72,0],HT=[.36,.80,0],HB=[.40,.66,0];
  tube(body,BB,ST,.022,F);tube(body,ST,HT,.02,F);tube(body,BB,HB,.024,F);tube(body,HT,HB,.026,F);
  for(const z of [-.05,.05]){tube(body,BB,[-.48,.30,z],.012,F);tube(body,ST,[-.48,.30,z],.012,F);tube(body,HB,[.50,.30,z],.014,F)}
  tube(body,ST,[-.12,.78,0],.014,m('#c9ccd2',.35,.5));const seat=new THREE.Mesh(new THREE.BoxGeometry(.22,.05,.12),D);seat.position.set(-.12,.80,0);seat.castShadow=true;body.add(seat);
  tube(body,HT,[.38,.96,0],.015,m('#c9ccd2',.35,.5));tube(body,[.38,.96,-.24],[.38,.96,.24],.016,m('#c9ccd2',.35,.5));
  for(const z of [-.24,.24]){const gr=new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,.09,8),D);gr.rotation.x=Math.PI/2;gr.position.set(.38,.96,z*.92);body.add(gr)}
  const crank=new THREE.Group();crank.position.set(0,.30,0);body.add(crank);const ring=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.015,18),m('#c9ccd2',.35,.5));ring.rotation.x=Math.PI/2;ring.position.z=.05;crank.add(ring);
  for(const sd of [-1,1]){const arm=new THREE.Mesh(new THREE.BoxGeometry(.02,.17,.02),D);arm.position.set(0,sd*.085,sd*.08);crank.add(arm);const ped=new THREE.Mesh(new THREE.BoxGeometry(.09,.02,.07),D);ped.position.set(0,sd*.17,sd*.12);crank.add(ped)}
  body.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
  G.visible=false;
  return {G,body,
    // pos: Welt-Position (Boden unter dem Tretlager), yaw: Fahrtrichtung (0 = +x), dist: gefahrene Strecke (dreht Räder/Kurbel), roll: Kippen (rad, Sturz)
    set(pos,yaw,dist,roll=0,pitch=0){G.visible=true;G.position.copy(pos);G.rotation.set(0,yaw,0);
      body.rotation.set(roll,0,pitch);body.position.y=Math.sin(Math.abs(roll))*.04;
      const a=-dist/.29;rear.rotation.z=a;front.rotation.z=a;crank.rotation.z=-dist/.29*.55}};
}
