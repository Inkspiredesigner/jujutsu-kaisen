import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {FBXLoader} from 'three/addons/loaders/FBXLoader.js';
// Place licensed files in assets/characters/<id>/model.glb|gltf|fbx and configure manifest below.
export const manifest={};
export async function loadCharacterModel(id){
 const info=manifest[id];if(!info)return null;
 const ext=info.path.split('.').pop().toLowerCase();
 const loader=ext==='fbx'?new FBXLoader():new GLTFLoader();
 const data=await loader.loadAsync(info.path);const root=ext==='fbx'?data:data.scene;
 root.scale.setScalar(info.scale??1);root.position.y=info.yOffset??0;
 const mixer=new THREE.AnimationMixer(root), actions={};
 for(const clip of (data.animations||[])){const key=Object.entries(info.animations||{}).find(([,name])=>name===clip.name)?.[0]||clip.name.toLowerCase();actions[key]=mixer.clipAction(clip)}
 return {root,mixer,actions};
}
