import {ArrowDown} from 'lucide-react'
import {site} from '../data/siteConfig'
import {photos} from '../data/gallery'
import {Wordmark} from '../components/Logo'
export default function Hero(){
  return <section id="home" className="relative h-svh min-h-[36rem] overflow-hidden">
    <div data-parallax className="absolute inset-0 grid md:grid-cols-[5fr_7fr] opacity-70">
      <img src={photos.bw} alt="Pelari AMORFATI di jalan" className="h-full w-full object-cover grayscale min-h-0"/>
      <img src={photos.color} alt="" className="hidden md:block h-full w-full object-cover min-h-0"/>
    </div>
    <div className="absolute inset-0 bg-black/30"/>
    <div className="absolute inset-x-0 bottom-0 px-5 md:px-10 pb-6">
      <h1 data-split className="display text-[clamp(3.5rem,10vw,10rem)] ml-[4vw]">Run hard.<br/>Stay raw.</h1>
      <Wordmark className="w-[112%] -ml-[6%] -my-[2vw] mix-blend-screen"/>
      <div className="flex flex-wrap justify-between gap-3 text-sm pt-3">
        <p>Running collective / {site.city}</p><p className="glitch-font">{site.slogan}</p>
        <a className="link" href={site.instagram} target="_blank" rel="noreferrer">{site.handle}</a>
        <a className="link flex gap-1" href="#about">Scroll <ArrowDown size={18}/></a>
      </div>
    </div>
  </section>
}
