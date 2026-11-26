import { useEffect, useState } from 'react'
import Icon, { telHref } from './Icon'
import { contact, sujets } from '../data'

const emptyForm = { nom: '', email: '', sujet: sujets[0], message: '' }

export default function Contact() {
  const [form, setForm] = useState(emptyForm)
  const [status, setStatus] = useState(null)
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  // Le choix fait dans l'en-tête (« Soutenir », « Visiter »…) pré-remplit le sujet.
  useEffect(() => {
    const onSujet = (e) => setForm((f) => ({ ...f, sujet: sujets.includes(e.detail) ? e.detail : f.sujet }))
    window.addEventListener('cdej:sujet', onSujet)
    return () => window.removeEventListener('cdej:sujet', onSujet)
  }, [])

  // Pas de serveur : le message s'ouvre dans la messagerie du visiteur.
  const submit = (e) => {
    e.preventDefault()
    if (!contact.email) {
      setStatus({ ok: false, text: "L'adresse e-mail du centre n'est pas encore renseignée." })
      return
    }
    const body = `${form.message}\n\n${form.nom} – ${form.email}`
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`[Site CDEJ TG0905] ${form.sujet}`)}&body=${encodeURIComponent(body)}`
    setStatus({ ok: true, text: "Votre messagerie va s'ouvrir pour envoyer le message." })
  }

  const infos = [
    { icon: 'MapPin', titre: 'Adresse', lignes: [contact.adresse, contact.ville].filter(Boolean) },
    contact.eglise && { icon: 'Church', titre: 'Église partenaire', lignes: [contact.eglise] },
    contact.tel.length > 0 && { icon: 'Phone', titre: 'Téléphone', lignes: contact.tel, href: telHref },
    contact.email && { icon: 'Mail', titre: 'E-mail', lignes: [contact.email], href: (m) => `mailto:${m}` },
    { icon: 'HandHeart', titre: 'Partenaire', lignes: [contact.partenaire] },
  ].filter(Boolean)

  return (
    <section id="contact" className="section">
      <div className="container contact-grid">
        <div className="reveal">
          <h2>Nous contacter</h2>
          <p className="lead">Une question sur le centre, un projet de partenariat, une envie de nous rendre visite ? Écrivez-nous.</p>
          <ul className="contact-info">
            {infos.map((info) => (
              <li key={info.titre}>
                <span><Icon name={info.icon} size={22} /></span>
                <div>
                  <h4>{info.titre}</h4>
                  {info.lignes.map((l) => (
                    <p key={l}>{info.href ? <a href={info.href(l)}>{l}</a> : l}</p>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <form className="contact-form reveal" onSubmit={submit}>
          <div className="field-row">
            <label>
              Nom complet
              <input name="nom" value={form.nom} onChange={update} required />
            </label>
            <label>
              E-mail
              <input type="email" name="email" value={form.email} onChange={update} required />
            </label>
          </div>
          <label>
            Sujet
            <select name="sujet" value={form.sujet} onChange={update}>
              {sujets.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label>
            Message
            <textarea name="message" rows="5" value={form.message} onChange={update} required />
          </label>
          {status && (
            <p className={`form-status ${status.ok ? 'ok' : 'error'}`} role="status">{status.text}</p>
          )}
          <button type="submit" className="btn btn-primary">
            Envoyer <Icon name="Send" size={18} />
          </button>
        </form>
      </div>
    </section>
  )
}
