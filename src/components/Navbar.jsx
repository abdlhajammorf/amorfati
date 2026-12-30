import {useState,useEffect} from 'react'
import {Menu,X} from 'lucide-react'
import {site} from '../data/siteConfig'
import {Sun} from './Logo'
export default function Navbar(){
  const [solid,setSolid]=useState(false),[open,setOpen]=useState(false)
  useEffect(()=>{const f=()=>setSolid(scrollY>40);addEventListener('scroll',f,{passive:true});return ()=>removeEventListener('scroll',f)},[])
  useEffect(()=>{
    if(!open)return
    window.lenis?.stop();document.body.style.overflow='hidden'
    const k=e=>e.key==='Escape'&&setOpen(false);addEventListener('keydown',k)
    return ()=>{window.lenis?.start();document.body.style.overflow='';removeEventListener('keydown',k)}
  },[open])
  const links=site.nav.map(([id,l])=><a key={id} href={'#'+id} onClick={()=>{window.lenis?.start();setOpen(false)}} className="link">{l}</a>)
  return <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ${solid||open?'bg-black border-dark':'border-transparent'}`}>
    <nav className="flex justify-between items-center px-5 md:px-10 h-16" aria-label="Utama">
      <a href="#home" aria-label="AMORFATI, ke atas" onClick={()=>setOpen(false)}><Sun className="w-10"/></a>
      <div className="hidden md:flex gap-10">{links}</div>
      <button className="md:hidden p-2" onClick={()=>setOpen(!open)} aria-expanded={open} aria-label={open?'Tutup menu':'Buka menu'}>{open?<X/>:<Menu/>}</button>
    </nav>
    {open&&<div className="md:hidden fixed inset-x-0 top-16 h-[calc(100svh-4rem)] bg-black flex flex-col justify-center gap-4 px-5 display text-6xl">{links}</div>}
  </header>
}
