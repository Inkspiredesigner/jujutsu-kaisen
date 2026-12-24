import * as THREE from 'three';
export class FightCamera{constructor(){this.cam=new THREE.PerspectiveCamera(55,innerWidth/innerHeight,.1,200);this.side=new THREE.Vector3(0,0,1);this.look=new THREE.Vector3();this.cine=0;this.time=0}
update(dt,a,b,versus,shake){const mid=a.pos.clone().add(b.pos).multiplyScalar(.5),d=b.pos.clone().sub(a.pos).setY(0),dist=d.length();d.normalize();
const perp=new THREE.Vector3(-d.z,0,d.x);if(perp.dot(this.side)<0)perp.negate();this.side.lerp(perp,dt*2).normalize();
let want,look=mid.clone().setY(mid.y+1.2);
if(this.cine>0){this.cine-=dt;this.time+=dt;const f=this.focus.pos;want=new THREE.Vector3(Math.sin(this.time*2)*4,2,Math.cos(this.time*2)*4).add(f);look=f.clone().setY(f.y+1.4)}
else if(versus)want=mid.clone().addScaledVector(this.side,7+dist*.8).setY(4+dist*.15);
else want=a.pos.clone().addScaledVector(d,-(5.5+dist*.25)).addScaledVector(this.side,2.5).setY(a.pos.y+3.5+dist*.12);
this.cam.position.lerp(want,1-Math.exp(-6*dt));this.look.lerp(look,1-Math.exp(-10*dt));this.cam.lookAt(this.look);
if(shake>0){this.cam.position.x+=(Math.random()-.5)*shake;this.cam.position.y+=(Math.random()-.5)*shake}}}
