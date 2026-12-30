import {useState,useEffect,useLayoutEffect} from 'react'
import Lenis from 'lenis'
import {gsap,ScrollTrigger,reduced} from './animations/gsapConfig'
import {scrollAnimations} from './animations/scrollAnimations'
import {textAnimations} from './animations/textAnimations'
import {magnetic} from './animations/hoverAnimations'
import Navbar from './components/Navbar';import Footer from './components/Footer';import Preloader from './components/Preloader';import CustomCursor from './components/CustomCursor';import Marquee from './components/Marquee'
import Hero from './sections/Hero';import About from './sections/About';import Philosophy from './sections/Philosophy';import Gallery from './sections/Gallery';import JoinUs from './sections/JoinUs'
export default function App(){
  const [ready,setReady]=useState(false)
  useEffect(()=>{
    document.body.style.overflow=ready?'':'hidden'
    if(!ready||reduced())return
    const lenis=new Lenis({anchors:true}),raf=t=>lenis.raf(t*1000)
    lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(raf);gsap.ticker.lagSmoothing(0)
    window.lenis=lenis
    return ()=>{gsap.ticker.remove(raf);lenis.destroy();window.lenis=null}
  },[ready])
  useLayoutEffect(()=>{
    if(!ready||reduced())return
    const ctx=gsap.context(()=>{textAnimations();scrollAnimations()}),off=magnetic()
    document.fonts.ready.then(()=>ScrollTrigger.refresh())
    return ()=>{ctx.revert();off()}
  },[ready])
  return <>
    {!ready&&<Preloader done={()=>setReady(true)}/>}
    <svg width="0" height="0" aria-hidden="true" className="absolute"><filter id="chroma" colorInterpolationFilters="sRGB">
      <feColorMatrix values="1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" result="r"/><feOffset in="r" dx="2" result="ro"/>
      <feColorMatrix in="SourceGraphic" values="0 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0"/><feBlend in2="ro" mode="screen"/></filter></svg>
    <div className="grain" aria-hidden="true"/><CustomCursor/><Navbar/>
    <main><Hero/><Marquee/><About/><Philosophy/><Gallery/><JoinUs/></main><Footer/>
  </>
}
