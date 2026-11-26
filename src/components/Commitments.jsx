import Icon from './Icon'
import { engagements } from '../data'

export default function Commitments() {
  return (
    <section id="engagements" className="section tinted">
      <div className="container commit-grid">
        <div className="reveal">
          <h2>{engagements.titre}</h2>
          <ul className="commit-list">
            {engagements.objectifs.map((o) => (
              <li key={o}><Icon name="CircleCheck" size={22} /> <span>{o}</span></li>
            ))}
          </ul>
        </div>
        <aside className="audience-card reveal">
          <h3>Ceux que nous accompagnons</h3>
          <ul className="audience">
            {engagements.publics.map((p) => (
              <li key={p.label}>
                <span><Icon name={p.icon} size={24} /></span>
                {p.label}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}
