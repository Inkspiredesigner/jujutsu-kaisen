import * as THREE from 'three';
export const R=22;
export const arenas={cais:{name:'Cais ao anoitecer',sky:0x2a3f66,floor:0x5b4a42,post:0xe8b04a},salinas:{name:'Salinas',sky:0xd9a5a0,floor:0xd8d4cc,post:0x4a6d7c}};
export function buildArena(scene,a){const g=new THREE.Group(),sky=new THREE.Color(a.sky);scene.background=sky;scene.fog=new THREE.Fog(sky,30,80);
const floor=new THREE.Mesh(new THREE.CylinderGeometry(R+1,R+1,1,48),new THREE.MeshStandardMaterial({color:a.floor}));floor.position.y=-.5;floor.receiveShadow=true;g.add(floor);
for(let i=0;i<18;i++){const h=2+(i*7%5),p=new THREE.Mesh(new THREE.BoxGeometry(.7,h,.7),new THREE.MeshStandardMaterial({color:a.post})),n=i/18*Math.PI*2;p.position.set(Math.cos(n)*(R+1),h/2,Math.sin(n)*(R+1));g.add(p)}
const sun=new THREE.DirectionalLight(0xffffff,2);sun.position.set(8,18,6);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-25,right:25,top:25,bottom:-25});g.add(sun,new THREE.HemisphereLight(0xcfe0ff,0x443322,1.2));scene.add(g);return g}
