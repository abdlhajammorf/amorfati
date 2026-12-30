import {useEffect,useRef} from 'react'
import {ChevronLeft,ChevronRight,X} from 'lucide-react'
export default function ImageLightbox({items,index,setIndex}){
  const ref=useRef(),go=d=>setIndex(i=>(i+d+items.length)%items.length)
  useEffect(()=>{ref.current.showModal();window.lenis?.stop();document.body.style.overflow='hidden';return ()=>{window.lenis?.start();document.body.style.overflow=''}},[])
  const it=items[index]
  return <dialog ref={ref} className="lightbox" onClose={()=>setIndex(null)} onKeyDown={e=>{if(e.key==='ArrowLeft')go(-1);if(e.key==='ArrowRight')go(1)}} aria-label="Penampil foto">
    <img key={it.src} src={it.src} alt={it.alt} className="fade h-[75svh] w-full object-contain"/>
    <p className="text-center text-grey p-3">{it.alt} ({index+1}/{items.length})</p>
    <div className="flex justify-center gap-4">
      <button className="btn" onClick={()=>go(-1)} aria-label="Sebelumnya"><ChevronLeft/></button>
      <button className="btn" onClick={()=>ref.current.close()} aria-label="Tutup"><X/></button>
      <button className="btn" onClick={()=>go(1)} aria-label="Berikutnya"><ChevronRight/></button>
    </div>
  </dialog>
}
