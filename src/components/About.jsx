import Icon from './Icon'
import { apropos, domaines } from '../data'

export default function About() {
  return (
    <section id="apropos" className="section tinted">
      <div className="container">
        <div className="section-head reveal">
          <div className="section-head-text">
            <h2>{apropos.titre}</h2>
            {apropos.paragraphes.map((p) => (
              <p key={p} className="lead">{p}</p>
            ))}
          </div>
          <a href="#actions" className="link-arrow">
            Voir nos actions <Icon name="ArrowRight" size={20} />
          </a>
        </div>

        <div id="programme" className="domain-grid">
          {domaines.map((d, i) => (
            <article className={`domain-card reveal accent-${d.couleur}`} key={d.titre} style={{ transitionDelay: `${i * 80}ms` }}>
              <span className="domain-icon"><Icon name={d.icon} size={28} /></span>
              <span className="domain-kicker">Développement</span>
              <h3>{d.titre}</h3>
              <p>{d.texte}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
