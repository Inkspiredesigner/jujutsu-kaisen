import * as THREE from 'three';
export class Fighter{
constructor(data,asset,x){this.data=data;this.root=new THREE.Group();this.body=asset.model;this.root.add(this.body);
this.mixer=new THREE.AnimationMixer(this.body);this.clips=asset.clips;this.pos=this.root.position;this.vel=new THREE.Vector3();this.pos.x=x;
Object.assign(this,{hp:100,energy:50,state:'idle',t:0,move:null,chain:0,cd:[0,0],combo:0,comboT:0,awake:0,inv:0,blockT:0,anim:''})}
set(state,t=0,move=null){this.state=state;this.t=0;this.len=t;this.move=move;this.done=false}
get free(){return['idle','walk','run','block'].includes(this.state)}
face(o){this.root.rotation.y=Math.atan2(o.pos.x-this.pos.x,o.pos.z-this.pos.z)}
animate(dt){const s=this.state,key={attack:this.move?.anim,cast:'skill',dash:'dash',grab:'light'}[s]||s,clip=this.clips[key]||this.clips.idle;
if(clip&&this.anim!==s+key){this.mixer.stopAllAction();const a=this.mixer.clipAction(clip);if(['ko','attack','cast'].includes(s)){a.setLoop(THREE.LoopOnce);a.clampWhenFinished=true}a.play();this.anim=s+key}
this.mixer.update(dt);
// movimento procedural para o que não tem clipe
const b=this.body,k=this.len?Math.sin(Math.min(1,this.t/this.len)*Math.PI):0,w=performance.now()/90,l=b.userData.limbs;
b.rotation.x=this.clips[key]?0:s==='ko'?-1.5:s==='stun'?-.3:s==='attack'?k*.3:s==='run'||s==='dash'?.25:0;
if(l){const run=s==='run'||s==='walk'?Math.sin(w)*.8:0;l[0].rotation.x=s==='block'?-1.8:run;l[1].rotation.x=s==='block'?-1.8:-run;l[2].rotation.x=-run;l[3].rotation.x=run;
if(s==='attack'){const i=this.move.anim==='heavy'?3:this.chain%2;l[i].rotation.x=-1.7*k}if(s==='cast'||s==='grab')l[0].rotation.x=l[1].rotation.x=-1.5}
if(s==='win')b.position.y=Math.abs(Math.sin(w/3))*.3}}
