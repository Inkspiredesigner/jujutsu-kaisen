import * as THREE from 'three';
export const moves={
l0:{anim:'light',dur:.32,hit:.12,dmg:4,range:1.9,kb:2,stun:.35},
l1:{anim:'light',dur:.32,hit:.12,dmg:4,range:1.9,kb:2,stun:.35},
l2:{anim:'light',dur:.5,hit:.18,dmg:7,range:2.1,kb:10,stun:.55},
heavy:{anim:'heavy',dur:.7,hit:.32,dmg:11,range:2.3,kb:13,stun:.65,lift:7},
air:{anim:'light',dur:.3,hit:.1,dmg:4,range:2,kb:1,stun:.4,lift:3}};
export function damage(a,d,m,fx,opt={}){
if(d.inv>0||d.state==='ko')return false;
const dir=d.pos.clone().sub(a.pos).setY(0).normalize(),front=Math.cos(d.root.rotation.y)*-dir.z+Math.sin(d.root.rotation.y)*-dir.x>0;
if(d.state==='block'&&front&&!opt.unblockable){
 if(d.blockT<.18&&!opt.ranged){a.set('stun',.8);d.energy=Math.min(100,d.energy+15);fx.burst(d.pos,0xffffff,2);return false}
 d.hp-=m.dmg*.12;d.vel.addScaledVector(dir,3);fx.burst(d.pos,0x99aacc,1)}
else{d.hp-=m.dmg*a.data.power*(a.awake>0?1.3:1);d.set('stun',m.stun);d.vel.copy(dir).multiplyScalar(m.kb);if(m.lift||d.pos.y>.1)d.vel.y=m.lift||3;
 a.combo++;a.comboT=1.2;a.energy=Math.min(100,a.energy+5);fx.burst(d.pos,a.data.color,1.4);fx.shake=.18}
if(d.hp<=0){d.hp=0;d.set('ko');a.set('win')}return true}
export function checkHit(a,d,fx){const m=a.move;if(a.done||a.t<m.hit||a.t>m.hit+.12)return;
// esfera de golpe contra cápsula do alvo
const c=new THREE.Vector3(Math.sin(a.root.rotation.y),0,Math.cos(a.root.rotation.y)).multiplyScalar(m.range*.55).add(a.pos);
if(Math.hypot(c.x-d.pos.x,c.z-d.pos.z)<m.range*.55+.4&&Math.abs(a.pos.y-d.pos.y)<1.8){a.done=true;damage(a,d,m,fx)}}
