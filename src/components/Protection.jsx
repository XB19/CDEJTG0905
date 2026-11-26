import Icon from './Icon'
import { protection } from '../data'

export default function Protection() {
  return (
    <section className="section-sm">
      <div className="container">
        <div className="protection reveal">
          <div className="protection-text">
            <span className="protection-icon"><Icon name="ShieldCheck" size={30} /></span>
            <h2>{protection.titre}</h2>
          </div>
          <a href="#engagements" className="link-arrow light">
            {protection.lien} <Icon name="ArrowRight" size={20} />
          </a>
        </div>
      </div>
    </section>
  )
}
