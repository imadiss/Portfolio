import { createContext, useContext } from 'react'
import { messages } from './messages'

export const Language = createContext({ language: 'en' })

export function useLanguage(){
  const { language, switchLanguage } = useContext(Language)
  const fr = language === 'fr'
  function t(key){
    const text = messages[key]
    return text ? text[language] : key
  }
  return { fr, t, switchLanguage }
}

export function initialLanguage(){
  if (typeof window === 'undefined') return 'en'
  const requested = new URLSearchParams(window.location.search).get('lang')
  if (requested === 'en' || requested === 'fr') return requested
  try {
    const saved = localStorage.getItem('portfolio-language')
    if (saved === 'en' || saved === 'fr') return saved
  } catch { /* Use English when storage is disabled. */ }
  return 'en'
}
