import { useLanguage } from '../../language'
import { useState } from 'react'
import './Contact.css'

export default function ContactForm(){
  const { t } = useLanguage()
  const [status,setStatus] = useState('')
  async function send(event){
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    data.append('access_key','714e3035-e21a-4558-ab1a-d8ba7f3a5f06')
    setStatus('Sending…')
    try {
      const response = await fetch('https://api.web3forms.com/submit',{
        method:'POST', body:data, signal:AbortSignal.timeout(15000)
      })
      if(!response.ok || !(await response.json()).success) throw new Error()
      form.reset()
      setStatus('Thanks, your message was sent.')
    } catch {
      setStatus('Couldn’t confirm delivery. Please email me directly.')
    }
  }
  return <form onSubmit={send}>
    <label>{t('name')}<input name="name" autoComplete="name" required/></label>
    <label>{t('email')}<input type="email" name="email" autoComplete="email" required/></label>
    <label>Message<textarea rows={4} name="message" required/></label>
    <button className="btn primary" disabled={status==='Sending…'}>{t('send')}</button>
    <p role="status">{t(status)}</p>
  </form>
}