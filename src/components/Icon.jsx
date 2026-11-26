import {
  ArrowLeft, ArrowRight, ArrowUp, Baby, BookOpen, ChevronLeft, ChevronRight, Church, Circle, CircleCheck,
  GraduationCap, HandHeart, Heart, HeartPulse, House, Mail, MapPin, Menu, Phone, Recycle, Send,
  ShieldCheck, Smile, Sparkles, UserRound, Users, X,
} from 'lucide-react'

const icons = {
  ArrowLeft, ArrowRight, ArrowUp, Baby, BookOpen, ChevronLeft, ChevronRight, Church, CircleCheck,
  GraduationCap, HandHeart, Heart, HeartPulse, House, Mail, MapPin, Menu, Phone, Recycle, Send,
  ShieldCheck, Smile, Sparkles, UserRound, Users, X,
}

export default function Icon({ name, size = 24, ...props }) {
  const Cmp = icons[name] || Circle
  return <Cmp size={size} strokeWidth={1.8} aria-hidden="true" {...props} />
}

// "+228 90 00 00 00" -> "tel:+22890000000"
export const telHref = (tel) => `tel:${tel.replace(/[^\d+]/g, '').replace(/^00/, '+')}`

// Visuel aux couleurs du logo (rayons de soleil + icône) quand il n'y a pas de photo.
export function Illustration({ icon, couleur = 'indigo', className = '' }) {
  return (
    <div className={`illus illus-${couleur} ${className}`} aria-hidden="true">
      <span className="illus-icon"><Icon name={icon} size={56} /></span>
    </div>
  )
}

// Pré-remplit le sujet du formulaire de contact puis y fait défiler la page.
export function goToContact(sujet) {
  window.dispatchEvent(new CustomEvent('cdej:sujet', { detail: sujet }))
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
}
