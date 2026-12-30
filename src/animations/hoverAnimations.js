import {gsap} from './gsapConfig'
export function magnetic(){
  if(!matchMedia('(pointer: fine)').matches)return ()=>{}
  const offs=[...document.querySelectorAll('[data-magnetic]')].map(el=>{
    const move=e=>{const r=el.getBoundingClientRect();gsap.to(el,{x:(e.clientX-r.x-r.width/2)*.25,y:(e.clientY-r.y-r.height/2)*.35,duration:.4})}
    const out=()=>gsap.to(el,{x:0,y:0,duration:.6})
    el.addEventListener('pointermove',move);el.addEventListener('pointerleave',out)
    return ()=>{el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',out)}
  })
  return ()=>offs.forEach(f=>f())
}
