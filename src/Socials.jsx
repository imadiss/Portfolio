import { useLanguage } from './language'
import { Github, Linkedin, Mail } from 'lucide-react'
export default function Socials({ email }){
  const { t } = useLanguage()
  return <div className="social">
    <a href="https://github.com/imadiss" aria-label="GitHub"><Github/></a>
    <a href="https://www.linkedin.com/in/aimad-assami" aria-label="LinkedIn"><Linkedin/></a>
    <a href={'mailto:'+email} aria-label={t('emailAimad')}><Mail/></a>
  </div>
}
