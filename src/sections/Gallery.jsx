import {useState} from 'react'
import {gallery} from '../data/gallery'
import ImageLightbox from '../components/ImageLightbox'
export default function Gallery(){
  const [index,setIndex]=useState(null)
  return <section id="gallery" className="px-5 md:px-10 py-28">
    <h2 data-split className="display text-[clamp(3rem,11vw,11rem)] mb-12">Archive</h2>
    <div className="grid md:grid-cols-12 gap-4 md:gap-8 items-center">{gallery.map((g,i)=><button key={g.src} data-reveal onClick={()=>setIndex(i)} aria-label={'Perbesar: '+g.alt} className={'group overflow-hidden '+g.cls}>
      <img src={g.src} alt={g.alt} loading="lazy" className="h-full w-full object-cover transition-[scale] duration-700 group-hover:scale-105 group-active:scale-100"/></button>)}</div>
    {index!==null&&<ImageLightbox items={gallery} index={index} setIndex={setIndex}/>}
  </section>
}
