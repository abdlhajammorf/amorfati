import {site} from '../data/siteConfig'
// File asli; hanya latar hitam berlebih yang dipotong lewat CSS.
export const Wordmark=({className=''})=><div className={'wordmark '+className}><img src={site.wordmark} alt="AMORFATI"/></div>
export const Sun=({className=''})=><span className={'sun '+className} aria-hidden="true"><img src={site.sun} alt=""/></span>
