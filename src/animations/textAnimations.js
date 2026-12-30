import {gsap,SplitText} from './gsapConfig'
export const textAnimations=()=>gsap.utils.toArray('[data-split]').forEach(el=>{
  const s=SplitText.create(el,{type:'words,chars',mask:'words'})
  gsap.from(s.chars,{yPercent:110,stagger:.02,scrollTrigger:{trigger:el,start:'top 90%',once:true}})
})
