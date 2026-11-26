import { useEffect, useRef, useState } from 'react'
import Icon, { Illustration, goToContact } from './Icon'
import { actions } from '../data'

export default function Actions() {
  const track = useRef(null)
  const [edges, setEdges] = useState({ start: true, end: false })

  const update = () => {
    const el = track.current
    if (!el) return
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 })
  }

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const scroll = (dir) => {
    const el = track.current
    const card = el.querySelector('.story-card')
    el.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: 'smooth' })
  }

  return (
    <section id="actions" className="section">
      <div className="container">
        <div className="section-head reveal">
          <h2>Le CDEJ en action</h2>
          <button type="button" className="link-arrow" onClick={() => goToContact('Visite du centre')}>
            Visiter le centre <Icon name="ArrowRight" size={20} />
          </button>
        </div>

        <div className="carousel reveal" ref={track} onScroll={update}>
          {actions.map((a) => (
            <article className="story-card" key={a.titre}>
              <div className="story-media">
                {a.image ? <img src={a.image} alt={a.titre} loading="lazy" /> : <Illustration icon={a.icon} couleur={a.couleur} />}
              </div>
              <span className="story-tag">{a.categorie}</span>
              <h3>{a.titre}</h3>
              <p>{a.texte}</p>
            </article>
          ))}
        </div>

        <div className="carousel-nav">
          <button type="button" aria-label="Précédent" disabled={edges.start} onClick={() => scroll(-1)}>
            <Icon name="ChevronLeft" size={22} />
          </button>
          <button type="button" aria-label="Suivant" disabled={edges.end} onClick={() => scroll(1)}>
            <Icon name="ChevronRight" size={22} />
          </button>
        </div>
      </div>
    </section>
  )
}
