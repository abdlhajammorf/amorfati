import {site} from '../data/siteConfig'
import {Sun} from '../components/Logo'
export default function JoinUs(){
  return <section id="join" className="relative overflow-hidden bg-char px-5 md:px-10 py-36">
    <Sun className="absolute -right-24 -top-10 w-[28rem] mix-blend-screen opacity-20 spin"/>
    <h2 data-split className="relative display text-[clamp(4rem,16vw,16rem)]">Run<br/>with us.</h2>
    <div className="relative flex flex-col md:flex-row gap-8 md:items-center justify-between mt-10">
      <p className="text-lg max-w-md">Pelan atau kencang, datang saja. Sapa kami di Instagram untuk tahu jadwal lari berikutnya.</p>
      <a data-magnetic className="btn display text-2xl text-center" href={site.instagram} target="_blank" rel="noreferrer">Join lewat Instagram</a>
    </div>
  </section>
}
