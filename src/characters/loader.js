import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {FBXLoader} from 'three/addons/loaders/FBXLoader.js';
import {DRACOLoader} from 'three/addons/loaders/DRACOLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
const keys={idle:/idle/i,walk:/walk/i,run:/run/i,light:/attack|punch/i,heavy:/heavy|kick/i,block:/block|guard|defen/i,dash:/dodge|dash|roll/i,skill:/skill|cast|special/i,win:/win|victory/i,ko:/death|die|defeat|lose/i};
export function placeholder(color){const g=new THREE.Group(),m=new THREE.MeshStandardMaterial({color}),dk=new THREE.MeshStandardMaterial({color:0x222b3a});
const add=(geo,mat,x,y,p=g)=>{const o=new THREE.Mesh(geo,mat);o.position.set(x,y,0);o.castShadow=true;p.add(o);return o};
add(new THREE.CapsuleGeometry(.32,.55,4,8),m,0,1.25);add(new THREE.IcosahedronGeometry(.24,1),m,0,1.98);
const limb=(x,y,len,mat)=>{const p=new THREE.Group();p.position.set(x,y,0);g.add(p);add(new THREE.CapsuleGeometry(.12,len,3,6),mat,0,-len/2-.08,p);return p};
g.userData.limbs=[limb(-.45,1.55,.6,m),limb(.45,1.55,.6,m),limb(-.18,.85,.65,dk),limb(.18,.85,.65,dk)];return{model:g,clips:{}}}
export async function loadFile(file){const url=URL.createObjectURL(file);try{
let model,anims;if(/\.fbx$/i.test(file.name)){model=await new FBXLoader().loadAsync(url);anims=model.animations}
else{const l=new GLTFLoader().setDRACOLoader(new DRACOLoader().setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/libs/draco/')).setMeshoptDecoder(MeshoptDecoder);const r=await l.loadAsync(url);model=r.scene;anims=r.animations}
const box=new THREE.Box3().setFromObject(model),s=2.2/(box.max.y-box.min.y||1),c=box.getCenter(new THREE.Vector3());
model.scale.multiplyScalar(s);model.position.set(-c.x*s,-box.min.y*s,-c.z*s);model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.frustumCulled=false}});
const wrap=new THREE.Group();wrap.add(model);const clips={};for(const k in keys){const a=anims.find(a=>keys[k].test(a.name));if(a)clips[k]=a}
if(!clips.idle&&anims[0])clips.idle=anims[0];return{model:wrap,clips}}finally{URL.revokeObjectURL(url)}}
