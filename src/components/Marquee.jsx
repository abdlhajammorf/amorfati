import {Sun} from './Logo'
export default function Marquee(){
  const row=<div className="flex shrink-0 items-center">{[0,1,2].map(i=><span key={i} className="flex items-center gap-8 pr-8">AMORFATI <Sun className="w-10"/> Running collective <Sun className="w-10"/> Makassar <Sun className="w-10"/></span>)}</div>
  return <div className="overflow-hidden border-y border-dark py-4" aria-hidden="true"><div className="marquee flex w-max display text-3xl md:text-4xl whitespace-nowrap">{row}{row}</div></div>
}
