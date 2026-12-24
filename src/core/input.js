export const down=new Set(), hit=new Set();
addEventListener('keydown',e=>{if(!e.repeat)hit.add(e.code);down.add(e.code);if(e.code==='Space'||e.code.startsWith('Arrow'))e.preventDefault()});
addEventListener('keyup',e=>down.delete(e.code));addEventListener('blur',()=>down.clear());
const maps=[['KeyW','KeyS','KeyA','KeyD','Space','KeyJ','KeyK','KeyL','ShiftLeft','KeyU','KeyI','KeyO','KeyP'],
['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Numpad0','Numpad1','Numpad2','Numpad3','NumpadDecimal','Numpad4','Numpad5','Numpad6','Numpad8']];
export function read(i){const [u,d,l,r,jump,light,heavy,block,dash,grab,s1,s2,awaken]=maps[i];const p=k=>hit.has(k);
return{x:down.has(r)-down.has(l),z:down.has(u)-down.has(d),block:down.has(block),jump:p(jump),light:p(light),heavy:p(heavy),dash:p(dash),grab:p(grab),s1:p(s1),s2:p(s2),awaken:p(awaken)}}
