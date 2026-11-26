import Icon, { goToContact } from './Icon'
import { contact, footerLiens } from '../data'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <h2>Restez proches des enfants du CDEJ</h2>
            <p>Priez pour eux, visitez le centre ou soutenez nos projets : chaque geste compte.</p>
          </div>
          <button type="button" className="btn btn-primary" onClick={() => goToContact('Demande générale')}>
            Nous écrire <Icon name="Send" size={18} />
          </button>
        </div>

        <div className="footer-cols">
          {footerLiens.map((col) => (
            <div key={col.titre}>
              <h4>{col.titre}</h4>
              <ul>
                {col.liens.map(([label, id]) => (
                  <li key={label}><a href={`#${id}`}>{label}</a></li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h4>Contact</h4>
            <ul>
              <li>{contact.adresse || contact.ville}</li>
              {contact.tel.map((t) => <li key={t}>{t}</li>)}
              {contact.email && <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>}
              <li>Partenaire de {contact.partenaire}</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <img src="images/logo-cdej.png" alt="Logo du CDEJ TG0905" />
          <p>
            © {new Date().getFullYear()} {contact.nom} « {contact.surnom} » – {contact.nomComplet}.<br />
            {contact.slogan}
          </p>
        </div>
      </div>
    </footer>
  )
}
