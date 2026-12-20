import { useLanguage } from '../../language'
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import { paths } from '../../terrain'
import Socials from '../../Socials'

function Landscape(){
  return <svg className="landscape" viewBox="0 0 606 414" aria-hidden="true">
    <defs>
      <pattern id="dots" width="17" height="17" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r=".84" fill="#b9b8af"/>
      </pattern>
      <linearGradient id="fade">
        <stop stopColor="white" stopOpacity="0"/>
        <stop offset=".14" stopColor="white"/>
        <stop offset=".88" stopColor="white"/>
        <stop offset="1" stopColor="white" stopOpacity="0"/>
      </linearGradient>
      <mask id="edges"><rect width="606" height="414" fill="url(#fade)"/></mask>
    </defs>
    <rect x="17" y="17" width="566" height="380" fill="url(#dots)" opacity=".7"/>
    <circle className="sun" cx="391" cy="119" r="101" fill="var(--accent)"/>
    <g mask="url(#edges)" stroke="var(--ink)" strokeWidth="1.12" strokeLinejoin="round" fill="var(--paper)">
      {paths.map((d,i)=><path key={i} d={d} />)}
    </g>
    <path d="M12 19h14m-7-7v14M573 19h14m-7-7v14M12 393h14m-7-7v14M573 393h14m-7-7v14" stroke="#797974"/>
  </svg>
}

export default function HeroSection({ email }) {
  const { t } = useLanguage()
  return <section id="Home" className="wrap intro">
    <div className="bio">
      <div className="status">{t('available')}</div>
      <h1>Aimad Assami<span>.</span></h1>
      <p className="role">{t('role')}</p>
      <p className="summary">{t('intro')}</p>
      <div className="actions">
        <a className="btn primary" href="#Projects">{t('seeProjects')} <ArrowDown size={17}/></a>
        <a className="text-link" href="#Contact">{t('contact')} <ArrowUpRight size={18}/></a>
      </div>
      <div className="details"><Socials email={email}/><span><MapPin size={16}/>Bourges, France</span></div>
    </div>
    <Landscape/>
  </section>
}
