import {abilities} from '../abilities/abilities.js';
export function makeAI(){let wait=0,hold={},strafe=1;return(me,foe,dt)=>{
const out={x:0,z:0},dist=me.pos.distanceTo(foe.pos);wait-=dt;
if(wait<=0){wait=.18+Math.random()*.2;hold={};const r=Math.random();if(r<.15)strafe*=-1;
 const can=i=>{const s=abilities[me.data.skills[i]];return me.cd[i]<=0&&me.energy>=s.cost&&(s.type==='proj'?dist>5:dist<s.range)};
 if(me.energy>=100&&dist<12)out.awaken=true;
 else if(foe.state==='attack'&&dist<3&&r<.45){if(r<.25)hold.block=true;else{out.dash=true;out.x=strafe}}
 else if(can(0)&&r<.3)out.s1=true;else if(can(1)&&r<.4)out.s2=true;
 else if(dist<2.3){if(foe.state==='block'&&r<.5)out.grab=true;else if(foe.state==='stun'||r<.6)out.light=true;else if(r<.75)out.heavy=true}
 else if(dist>9&&r<.4)out.dash=true;else if(r>.93)out.jump=true}
if(dist>2)out.z=1;out.x=out.x||(dist<7?strafe*.4:0);return{...out,...hold}}}
