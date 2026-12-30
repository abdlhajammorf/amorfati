import {useEffect,useRef} from 'react'
export default function CustomCursor(){
  const ref=useRef()
  useEffect(()=>{
    if(!matchMedia('(pointer: fine)').matches)return
    const move=e=>{const c=ref.current;c.style.opacity=1;c.style.translate=`${e.clientX}px ${e.clientY}px`;c.classList.toggle('big',!!e.target.closest('a,button'))}
    addEventListener('pointermove',move);return ()=>removeEventListener('pointermove',move)
  },[])
  return <div ref={ref} className="cursor" aria-hidden="true"/>
}
