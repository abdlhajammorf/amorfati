import {useRef,useLayoutEffect} from 'react'
import {gsap,reduced} from '../animations/gsapConfig'
import {Sun,Wordmark} from './Logo'
export default function Preloader({done}){
  const ref=useRef()
  useLayoutEffect(()=>{
    if(reduced()){done();return}
    const ctx=gsap.context(()=>gsap.timeline({onComplete:done})
      .from('.sun',{scale:0,rotate:-180,duration:.8})
      .from('.wordmark',{opacity:0,duration:.5},'-=.2')
      .to(ref.current,{opacity:0,duration:.4},'+=.25'),ref)
    return ()=>ctx.revert()
  },[])
  return <div ref={ref} className="fixed inset-0 z-[90] bg-black grid place-content-center justify-items-center gap-6"><Sun className="w-28"/><Wordmark className="w-72"/></div>
}
