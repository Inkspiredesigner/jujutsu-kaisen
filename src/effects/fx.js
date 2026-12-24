import * as THREE from 'three';
export class FX{constructor(scene){this.scene=scene;this.list=[];this.shake=0}
burst(pos,color,size,life=.35){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(.5,1),new THREE.MeshBasicMaterial({color,wireframe:true,transparent:true}));m.position.copy(pos);m.position.y+=1.2;this.scene.add(m);this.list.push({m,t:0,life,size})}
orb(color,r){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(r*.6,1),new THREE.MeshBasicMaterial({color}));this.scene.add(m);return m}
remove(m){this.scene.remove(m);m.geometry.dispose();m.material.dispose()}
update(dt){this.shake=Math.max(0,this.shake-dt);this.list=this.list.filter(e=>{e.t+=dt;const k=e.t/e.life;e.m.scale.setScalar(.3+k*e.size*2);e.m.material.opacity=1-k;if(k<1)return true;this.remove(e.m);return false})}}
