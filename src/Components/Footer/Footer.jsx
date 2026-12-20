import { useLanguage } from '../../language'
import { ArrowUp } from 'lucide-react'

export default function Footer() {
  const { t } = useLanguage()
  return <footer className="wrap">© {new Date().getFullYear()} Aimad Assami<a href="#Home">{t('top')} <ArrowUp size={16}/></a></footer>
}
