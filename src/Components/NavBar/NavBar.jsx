import { useLanguage } from '../../language'
import { useEffect, useRef, useState } from 'react'
import { Download, Menu, X, BrainCircuit, ChartNoAxesCombined, ScatterChart, Moon, Sun } from 'lucide-react'

const links = ['Home', 'Projects', 'Experience', 'About', 'Contact']
const resumes = [
  { role: 'AI Engineering', icon: BrainCircuit, file: 'Aimad-Assami-AI-Engineering' },
  { role: 'Data Science', icon: ScatterChart, file: 'Aimad-Assami-Data-Science' },
  { role: 'Data Analysis', icon: ChartNoAxesCombined, file: 'Aimad-Assami-Data-Analysis' }
]
const languages = [
  {code:'en', name:'English', suffix:'-EN'},
  {code:'fr', name:'Français', suffix:''}
]

function ThemeButton(){
  const { t } = useLanguage()
  const [dark, setDark] = useState(() =>
    typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark')
  function toggle(){
    const theme = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]').content = dark ? '#faf9f5' : '#171916'
    setDark(!dark)
    try { localStorage.setItem('portfolio-theme', theme) } catch { /* Storage may be disabled. */ }
  }
  return <button className="theme-switch" aria-label={t('dark')} aria-pressed={dark}
    title={t(dark ? 'Switch to light theme' : 'Switch to dark theme')} onClick={toggle}>
    {dark ? <Sun size={19}/> : <Moon size={19}/>}
  </button>
}

export default function NavBar(){
  const { t, fr, switchLanguage } = useLanguage()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('Home')
  const menu = useRef(null)
  const chooser = useRef(null)

  useEffect(() => {
    const sections = links.map(id => document.getElementById(id))
    function update(){
      const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2
      const current = sections.filter(section => section.getBoundingClientRect().top <= 135).at(-1)
      setActive(bottom ? 'Contact' : current?.id || 'Home')
    }
    update()
    window.addEventListener('scroll', update)
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  function dismiss(event){
    if (open && event.key === 'Escape') {
      setOpen(false)
      menu.current.focus()
    }
  }

  return <>
  <header onKeyDown={dismiss} onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
  }}>
    <div className="wrap bar" onClick={event => {
      if (event.target.closest('a')) setOpen(false)
    }}>
      <a className="brand" href="#Home">
        <img src="/mark.svg" alt="" width="36"/>Aimad Assami
      </a>
      <button ref={menu} className="menu" aria-label={t('menu')} aria-controls="links"
        aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X/> : <Menu/>}
      </button>
      <nav className={open ? 'open' : ''} id="links" aria-label={t('main')}>
        {links.map(id => <a key={id} href={'#'+id} aria-current={active === id ? 'location' : undefined}>
          {t(id)}
        </a>)}
      </nav>
      <div className="nav-actions">
        <ThemeButton/>
        <button className="lang-switch" lang={fr ? 'en' : 'fr'}
          aria-label={fr ? 'Switch to English' : 'Passer en français'}
          title={fr ? 'Switch to English' : 'Passer en français'} onClick={switchLanguage}>
          {fr ? 'EN' : 'FR'}
        </button>
        <button className="btn resume" aria-label={t('download')} aria-haspopup="dialog" aria-controls="cv-options"
          onClick={() => { setOpen(false); chooser.current.showModal() }}>
          <Download size={16}/><span className="cv-label">{t('download')}</span><span className="cv-short">CV</span>
        </button>
      </div>
    </div>
  </header>
  <dialog ref={chooser} id="cv-options" aria-labelledby="cv-title"
    onClick={event => { if (event.target === event.currentTarget) chooser.current.close() }}>
    <article>
      <button className="cv-close" aria-label={t('closeCV')} onClick={()=>chooser.current.close()}><X size={20}/></button>
      <h2 id="cv-title">{t('download')}</h2>
      <p>{t('chooseCV')}</p>
      {resumes.map(resume =>
        <div className="cv-role" key={resume.file}>
          <h3><resume.icon size={20}/>{t(resume.role)}</h3>
          {languages.map(lang =>
            <a key={lang.code} href={'./' + resume.file + lang.suffix + '.pdf'} download
              hrefLang={lang.code} aria-label={t(resume.role) + ' CV · ' + lang.name}
              onClick={()=>chooser.current.close()}>
              <span lang={lang.code}>{lang.name}</span><Download size={15}/>
            </a>
          )}
        </div>
      )}
    </article>
  </dialog>
  </>
}
