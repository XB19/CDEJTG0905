import { useEffect, useState } from 'react'
import Icon from './Icon'
import { contact, nav } from '../data'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      let current = ''
      for (const item of nav) {
        const el = document.getElementById(item.id)
        if (el && el.getBoundingClientRect().top <= 120) current = item.id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#accueil" className="brand" onClick={() => setOpen(false)}>
          <img src="images/logo-cdej.png" alt="" />
          <span>
            <strong>{contact.nom}</strong>
            <em>{contact.surnom}</em>
          </span>
        </a>
        <nav className={`nav ${open ? 'open' : ''}`} aria-label="Navigation principale">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={active === item.id ? 'active' : ''}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a href="#contact" className="btn btn-outline">
            <Icon name="Mail" size={18} /> Nous écrire
          </a>
          <button
            className="burger"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? 'X' : 'Menu'} size={26} />
          </button>
        </div>
      </div>
    </header>
  )
}
