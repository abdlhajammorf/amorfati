import {photos} from '../data/gallery'
import {Sun} from '../components/Logo'
export default function About(){
  return <section id="about" className="px-5 md:px-10 py-28 md:py-44 grid md:grid-cols-12 gap-8">
    <h2 data-split className="glitch display md:col-span-12 relative z-10 text-[clamp(3rem,9vw,9rem)]">More than<br/><span className="md:ml-[18vw]">just running.</span></h2>
    <div className="md:col-span-4 self-end text-base md:text-lg space-y-5">
      <Sun className="w-24 spin"/>
      <p>AMORFATI lahir di jalanan Makassar. Kami bergerak bareng, saling tunggu, saling dorong.</p>
      <p>Datang dengan gayamu sendiri. Di sini lari itu soal kebersamaan, kebebasan berekspresi, dan solidaritas.</p>
      <p className="display text-3xl">Living together.</p>
    </div>
    <figure data-reveal className="md:col-span-6 md:col-start-7 md:-mt-16 overflow-hidden aspect-[4/5]"><img src={photos.unity} alt="Berlari bersama, tampak belakang" loading="lazy" className="h-full w-full object-cover chroma"/></figure>
  </section>
}
