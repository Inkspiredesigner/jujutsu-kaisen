import {abilities} from '../abilities/abilities.js';
export function hud(fs,msg){fs.forEach((f,i)=>{const d=f.data;document.getElementById('h'+i).innerHTML=
`<span class="face" style="background:#${d.color.toString(16).padStart(6,'0')}">${d.name[0]}</span><b>${d.name}</b>
<div class="bar"><i style="width:${f.hp}%"></i></div><div class="bar en"><i style="width:${f.energy}%"></i></div>
${d.skills.map((s,n)=>abilities[s].name+(f.cd[n]>0?` (${f.cd[n].toFixed(0)}s)`:' ✓')).join(' | ')} | ${f.awake>0?d.awaken:f.energy>=100?'Despertar pronto':'Despertar'}
${f.combo>1?`<h2>${f.combo} golpes</h2>`:''}`});document.getElementById('mid').textContent=msg}
