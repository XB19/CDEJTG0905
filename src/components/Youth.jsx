import Icon from './Icon'
import { jeunes } from '../data'

export default function Youth() {
  return (
    <section id="jeunes" className="section-sm">
      <div className="container">
        <div className="sponsor-banner reveal">
          <div className="sponsor-rays" aria-hidden="true" />
          <div className="sponsor-content">
            <h2>{jeunes.titre}</h2>
            <p>{jeunes.texte}</p>
            <div className="sponsor-actions">
              <a href="#actions" className="btn btn-primary">
                Voir leurs projets
              </a>
              <a href="#contact" className="link-arrow light">
                Nous rendre visite <Icon name="ArrowRight" size={20} />
              </a>
            </div>
          </div>
        </div>

        <ol className="steps">
          {jeunes.etapes.map((e, i) => (
            <li className="step reveal" key={e.titre} style={{ transitionDelay: `${i * 100}ms` }}>
              <span className="step-num">{i + 1}</span>
              <div>
                <h3>{e.titre}</h3>
                <p>{e.texte}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
