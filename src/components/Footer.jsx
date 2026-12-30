import {site} from '../data/siteConfig'
import {Sun,Wordmark} from './Logo'
export default function Footer(){
  return <footer className="px-5 md:px-10 pt-24 pb-8 border-t border-dark">
    <p data-split className="display text-[clamp(3rem,10vw,10rem)]">See you on<br/>the road.</p>
    <Wordmark className="w-full max-w-3xl my-10"/>
    <div className="flex flex-wrap gap-6 justify-between items-center text-grey"><Sun className="w-14"/><a className="link" href={site.instagram} target="_blank" rel="noreferrer">Instagram {site.handle}</a><span>{site.city}</span><span>© {new Date().getFullYear()} AMORFATI</span></div>
  </footer>
}
