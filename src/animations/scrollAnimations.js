import {gsap} from './gsapConfig'
export const scrollAnimations=()=>{
  gsap.utils.toArray('[data-reveal]').forEach(el=>{
    const st={trigger:el,start:'top 85%',once:true}
    gsap.fromTo(el,{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0% 0 0 0)',duration:1.1,scrollTrigger:st})
    gsap.from(el.querySelector('img'),{scale:1.2,duration:1.4,scrollTrigger:st})
  })
  gsap.utils.toArray('[data-parallax]').forEach(el=>gsap.to(el,{yPercent:12,ease:'none',scrollTrigger:{trigger:el.parentElement,start:'top top',end:'bottom top',scrub:true}}))
}
