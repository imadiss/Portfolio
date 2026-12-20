import { useLanguage } from '../../language'
import Skills from '../Skills/Skills'
import photo from '../../../cv-photo.png'

export default function AboutMe() {
  const { t } = useLanguage()
  return <section id="About" className="wrap block split">
    <div className="about-heading">
      <h2 id="AboutMe">{t('aboutMe')}</h2>
      <img className="portrait" loading="lazy" src={photo} alt="Aimad Assami"/>
    </div>
    <div>
      <p>{t('education')}</p>
      <p>{t('aboutWork')}</p>
      <Skills/>
    </div>
  </section>
}