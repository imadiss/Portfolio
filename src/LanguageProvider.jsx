import { useState, useEffect } from 'react'
import { Language, initialLanguage } from './language'

export default function LanguageProvider({ children }){
  const [language, setLanguage] = useState(initialLanguage)
  useEffect(() => {
    const fr = language === 'fr'
    document.documentElement.lang = language
    document.title = fr ? 'Aimad Assami | IA et ingénierie des données' : 'Aimad Assami | AI & Data Engineering'
    document.querySelector('meta[name="description"]').content = fr
      ? 'Aimad Assami, élève-ingénieur à Bourges. Découvrez mes projets en intelligence artificielle, data science et ingénierie des données.'
      : 'Aimad Assami, engineering student in Bourges, France. Explore my projects in AI, data science and data engineering.'
  }, [language])

  function switchLanguage(){
    const next = language === 'fr' ? 'en' : 'fr'
    setLanguage(next)
    const url = new URL(window.location.href)
    url.searchParams.set('lang', next)
    window.history.replaceState(window.history.state, '', url)
    try { localStorage.setItem('portfolio-language', next) } catch { /* The URL still records the selection. */ }
  }
  return <Language.Provider value={{language, switchLanguage}}>{children}</Language.Provider>
}