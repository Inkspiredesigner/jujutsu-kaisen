import * as THREE from 'three';
import {read,hit} from './core/input.js';
import {roster} from './characters/roster.js';
import {placeholder,loadFile} from './characters/loader.js';
import {Fighter} from './characters/Fighter.js';
import {moves,damage,checkHit} from './combat/combat.js';
import {abilities} from './abilities/abilities.js';
import {arenas,buildArena,R} from './arena/arena.js';
import {FightCamera} from './camera/FightCamera.js';
import {FX} from './effects/fx.js';
import {makeAI} from './ai/ai.js';
import {hud} from './ui/hud.js';
const $=id=>document.getElementById(id),ren=new THREE.WebGLRenderer({antialias:true});ren.setPixelRatio(Math.min(devicePixelRatio,1.5));ren.shadowMap.enabled=true;ren.setSize(innerWidth,innerHeight);document.body.prepend(ren.domElement);
for(const i of[0,1])roster.forEach((r,n)=>$('c'+i).add(new Option(r.name,n,false,n===i)));
for(const k in arenas)$('arena').add(new Option(arenas[k].name,k));
let scene,fs,cam,fx,mode,ai,shots,running=false;
addEventListener('resize',()=>{ren.setSize(innerWidth,innerHeight);if(cam){cam.cam.aspect=innerWidth/innerHeight;cam.cam.updateProjectionMatrix()}});
$('go').onclick=async()=>{$('go').disabled=true;$('err').textContent='Carregando…';try{
const assets=await Promise.all([0,1].map(i=>{const f=$('f'+i).files[0];return f?loadFile(f):placeholder(roster[$('c'+i).value].color)}));
scene=new THREE.Scene();buildArena(scene,arenas[$('arena').value]);fx=new FX(scene);cam=new FightCamera();cam.cam.position.set(-12,6,8);mode=$('mode').value;ai=makeAI();shots=[];
fs=assets.map((a,i)=>new Fighter(roster[$('c'+i).value],a,i?5:-5));fs.forEach(f=>scene.add(f.root));
$('menu').hidden=true;$('hud').hidden=false;$('err').textContent='';document.activeElement.blur();running=true}catch(e){$('err').textContent='Não foi possível carregar o modelo: '+e.message}$('go').disabled=false};
function control(f,o,inp,dt){
const fwd=cam.cam.getWorldDirection(new THREE.Vector3()).setY(0).normalize(),right=new THREE.Vector3(-fwd.z,0,fwd.x);
let dir;if(f===fs[1]&&mode!=='vs'){const t=o.pos.clone().sub(f.pos).setY(0).normalize();dir=t.clone().multiplyScalar(inp.z).add(new THREE.Vector3(-t.z,0,t.x).multiplyScalar(inp.x))}else dir=fwd.multiplyScalar(inp.z).add(right.multiplyScalar(inp.x));
if(dir.lengthSq()>1)dir.normalize();const air=f.pos.y>.05;
if(inp.dash&&f.free&&f.energy>=8){f.energy-=8;f.set('dash',.28);f.inv=.2;f.face(o);const d=dir.lengthSq()?dir.clone().normalize():o.pos.clone().sub(f.pos).setY(0).normalize();f.vel.x=d.x*24;f.vel.z=d.z*24;return}
if(inp.light){const chaining=f.state==='attack'&&f.chain<3&&f.t>f.move.hit+.08;if(f.free||chaining){if(!chaining||f.chain>2)f.chain=0;f.face(o);f.set('attack',0,air?moves.air:moves['l'+f.chain]);f.len=f.move.dur;f.chain++;const to=o.pos.clone().sub(f.pos).setY(0);if(to.length()>1.6&&to.length()<5){to.normalize();f.vel.x=to.x*12;f.vel.z=to.z*12}return}}
if(!f.free)return;
const skill=inp.s1?0:inp.s2?1:-1;
if(skill>=0){const s=abilities[f.data.skills[skill]];if(f.cd[skill]<=0&&f.energy>=s.cost){f.energy-=s.cost;f.cd[skill]=s.cd;f.face(o);f.set('cast',s.dur,s);return}}
if(inp.awaken&&f.energy>=100){f.energy=0;f.awake=8;f.inv=1.5;f.set('cast',1.4);cam.cine=1.4;cam.focus=f;fx.burst(f.pos,f.data.color,14,1.4);return}
if(inp.heavy){f.face(o);f.set('attack',moves.heavy.dur,moves.heavy);return}
if(inp.grab){f.face(o);f.set('grab',.55);return}
if(inp.jump&&!air)f.vel.y=10;
if(inp.block&&!air){if(f.state!=='block'){f.set('block');f.blockT=0}f.face(o);return}
const sp=f.data.speed;f.vel.x=dir.x*sp;f.vel.z=dir.z*sp;const s=dir.lengthSq()>.5?'run':dir.lengthSq()?'walk':'idle';if(f.state!==s)f.set(s);f.face(o)}
function step(f,o,dt){f.t+=dt;f.blockT+=dt;f.inv-=dt;f.cd=f.cd.map(c=>Math.max(0,c-dt));if((f.comboT-=dt)<=0)f.combo=0;
if(f.state!=='ko')f.energy=Math.min(100,f.energy+dt*4);
if(f.awake>0){f.awake-=dt;if(o.state!=='ko'&&o.state!=='win'){o.hp=Math.max(1,o.hp-dt*2);o.pos.x-=o.vel.x*dt*.4;o.pos.z-=o.vel.z*dt*.4}}
if(f.state==='attack')checkHit(f,o,fx);
if(f.state==='grab'&&!f.done&&f.t>.2){f.done=true;if(f.pos.distanceTo(o.pos)<1.8)damage(f,o,{dmg:12,kb:14,stun:.8,lift:6},fx,{unblockable:true})}
const s=f.move;if(f.state==='cast'&&s&&!f.done&&f.t>=s.cast){f.done=true;
 if(s.type==='area'){fx.burst(f.pos,f.data.color,s.range,.5);if(f.pos.distanceTo(o.pos)<s.range)damage(f,o,{dmg:s.dmg,kb:14,stun:.8,lift:7},fx,{ranged:true})}
 else{const m=fx.orb(f.data.color,s.radius);m.position.copy(f.pos).y+=1.2;shots.push({m,f,o,s,travel:0,v:o.pos.clone().sub(f.pos).normalize().multiplyScalar(s.speed)})}}
if(f.len&&f.t>=f.len&&f.state!=='ko'&&f.state!=='win'){f.set('idle');f.vel.x=f.vel.z=0}
if(f.state!=='dash'){const k=Math.exp(-(f.state==='attack'||f.state==='stun'?6:1)*dt);f.vel.x*=k;f.vel.z*=k}
f.vel.y-=26*dt;f.pos.addScaledVector(f.vel,dt);if(f.pos.y<=0){f.pos.y=0;f.vel.y=0}
const r=Math.hypot(f.pos.x,f.pos.z);if(r>R){f.pos.x*=R/r;f.pos.z*=R/r}f.animate(dt)}
let last=performance.now();
ren.setAnimationLoop(now=>{const dt=Math.min(.033,(now-last)/1000);last=now;
if(running){const[a,b]=fs;
 if(hit.has('Escape')){running=false;$('menu').hidden=false;$('hud').hidden=true}
 control(a,b,read(0),dt);control(b,a,mode==='vs'?read(1):mode==='cpu'?ai(b,a,dt):{x:0,z:0},dt);
 step(a,b,dt);step(b,a,dt);
 const gap=a.pos.clone().sub(b.pos).setY(0),l=gap.length();if(l<.9&&Math.abs(a.pos.y-b.pos.y)<1.5){gap.setLength((.9-l)/2||.45);a.pos.add(gap);b.pos.sub(gap)}
 shots=shots.filter(p=>{p.m.position.addScaledVector(p.v,dt);p.travel+=p.s.speed*dt;const t=p.o.pos.clone();t.y+=1.2;
  const touch=p.m.position.distanceTo(t)<p.s.radius;if(touch)damage(p.f,p.o,{dmg:p.s.dmg,kb:9,stun:.6},fx,{ranged:true});
  if(touch||p.travel>p.s.range){fx.remove(p.m);return false}return true});
 if(mode==='train'){b.hp=Math.max(b.hp,60);a.energy=100}
 const aw=fs.find(f=>f.awake>0);scene.background.lerpColors(scene.background,aw?new THREE.Color(aw.data.color).multiplyScalar(.15):scene.fog.color,dt*4);
 fx.update(dt);cam.update(dt,a,b,mode==='vs',fx.shake);
 const w=fs.find(f=>f.state==='win');hud(fs,w?(mode==='vs'?`${w.data.name} venceu`:w===a?'Vitória':'Derrota')+' (Esc)':aw?aw.data.awaken:'')}
if(scene)ren.render(scene,cam.cam);hit.clear()});
