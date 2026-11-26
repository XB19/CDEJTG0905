import { useEffect, useRef, useState } from 'react'
import Icon from './Icon'
import { hero } from '../data'

// La vidéo Vimeo n'apparaît qu'une fois qu'elle joue vraiment ; avant, la photo reste affichée
// (connexion lente, lecture automatique bloquée, mode économie d'énergie…).
// On dialogue avec le lecteur via son API postMessage : événements « play » / « timeupdate »,
// et en secours on demande régulièrement la position de lecture (getCurrentTime > 0 = la vidéo joue).
function useVimeoPlaying(iframeRef) {
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (playing) return
    const ask = () =>
      iframeRef.current?.contentWindow?.postMessage(JSON.stringify({ method: 'getCurrentTime' }), 'https://player.vimeo.com')
    const timer = setInterval(ask, 700)

    const onMessage = (e) => {
      if (!/^https:\/\/player\.vimeo\.com$/.test(e.origin)) return
      if (e.source !== iframeRef.current?.contentWindow) return
      let data = e.data
      if (typeof data === 'string') {
        try {
          data = JSON.parse(data)
        } catch {
          return
        }
      }
      if (data?.event === 'ready') {
        for (const ev of ['play', 'timeupdate']) {
          e.source.postMessage(JSON.stringify({ method: 'addEventListener', value: ev }), e.origin)
        }
      }
      if (data?.event === 'play' || data?.event === 'timeupdate') setPlaying(true)
      if (data?.method === 'getCurrentTime' && data.value > 0) setPlaying(true)
    }
    window.addEventListener('message', onMessage)
    return () => {
      clearInterval(timer)
      window.removeEventListener('message', onMessage)
    }
  }, [iframeRef, playing])

  return playing
}

export default function Hero() {
  const iframeRef = useRef(null)
  const playing = useVimeoPlaying(iframeRef)

  return (
    <section id="accueil" className="hero">
      <div className={`hero-visual ${playing ? 'is-playing' : ''}`} aria-hidden="true">
        {hero.video && (
          <div className="hero-video">
            <iframe
              ref={iframeRef}
              src={hero.video}
              title="Vidéo de présentation"
              allow="autoplay; fullscreen; picture-in-picture"
              tabIndex={-1}
            />
          </div>
        )}
        {/* Au-dessus de la vidéo, la photo (ou le fond du logo) s'efface quand la vidéo joue */}
        <div className="hero-cover">
          {hero.image ? (
            <img className="hero-poster" src={hero.image} alt="" fetchPriority="high" />
          ) : (
            <div className="hero-sun">
              <img src="images/logo-cdej.png" alt="" />
            </div>
          )}
        </div>
      </div>

      <div className="container hero-inner">
        <div className="hero-card">
          <span className="eyebrow">Centre de Développement de l'Enfant et du Jeune</span>
          <h1>{hero.titre}</h1>
          <p>{hero.texte}</p>

          <ul className="hero-facts">
            {hero.reperes.map((r) => (
              <li key={r.texte}>
                <span><Icon name={r.icon} size={20} /></span>
                {r.texte}
              </li>
            ))}
          </ul>

          <a href="#apropos" className="btn btn-primary btn-block">
            Découvrir le centre <Icon name="ArrowRight" size={18} />
          </a>
        </div>
      </div>

      <div className="stripe" aria-hidden="true">
        <span /><span /><span /><span />
      </div>
    </section>
  )
}
