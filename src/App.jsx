import { useLanguage } from './language'
import { ArrowUpRight } from 'lucide-react'
import NavBar from './Components/NavBar/NavBar'
import AboutMe from './Components/AboutMe/AboutMe'
import Footer from './Components/Footer/Footer'
import HeroSection from './Components/HeroSection/HeroSection'
import Socials from './Socials'
import Projects from './Components/Projects/Projects'
import ContactForm from './Components/Contact/Contact'
import './App.css'

const email = 'aimadassami@gmail.com'
export default function App(){
  const { t } = useLanguage()
  return <>
    <a className="skip" href="#content">{t('skip')}</a>
    <NavBar/>
    <main id="content">
      <HeroSection email={email}/>
      <Projects/>
      <section id="Experience" className="wrap block split">
        <h2>{t('Experience')}</h2>
        <div>
          <article><small>{t('skoolDate')}</small>
            <h3>{t('intern')}</h3>
            <p>{t('skoolRank')}</p>
            <p>{t('skoolStack')}</p>
          </article>
          <article><small>2025 · DATAVERSE</small><h3>{t('hackathon')}</h3>
            <p>{t('hackathonDetail')}</p>
          </article>
        </div>
      </section>
      <AboutMe/>
      <section id="Contact" className="wrap block split">
        <h2>{t('contact')}</h2><div>
          <p>{t('availability')}</p>
          <a className="email" href={'mailto:'+email}>{email} <ArrowUpRight/></a>
          <Socials email={email}/><ContactForm/>
        </div>
      </section>
    </main>
    <Footer/>
  </>
}
