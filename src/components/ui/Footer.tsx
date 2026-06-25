'use client'
import { Mail, Phone, Linkedin, Heart } from 'lucide-react'

const footerNav = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'À propos', href: '#a-propos' },
  { label: 'Compétences', href: '#competences' },
  { label: 'Expériences', href: '#experiences' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          <div>
            <h3 className="text-xl font-bold mb-2">Mia</h3>
            <p className="text-navy-300 text-sm mb-4">Assistante virtuelle &amp; Customer Care</p>
            <p className="text-navy-400 text-sm leading-relaxed">Gestion administrative, suivi client et back-office pour les entreprises francophones.</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-navy-200 uppercase tracking-wider mb-4">Navigation</h4>
            <nav className="space-y-2">
              {footerNav.map((link) => (<a key={link.href} href={link.href} className="block text-sm text-navy-400 hover:text-white transition-colors">{link.label}</a>))}
            </nav>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-navy-200 uppercase tracking-wider mb-4">Contact</h4>
            <div className="space-y-3">
              <a href="mailto:mrasaholiarivelo@gmail.com" className="flex items-center gap-3 text-sm text-navy-400 hover:text-white transition-colors"><Mail size={16} />mrasaholiarivelo@gmail.com</a>
              <a href="tel:+261341450730" className="flex items-center gap-3 text-sm text-navy-400 hover:text-white transition-colors"><Phone size={16} />+261 34 14 507 30</a>
              <a href="https://www.linkedin.com/in/rasaholiarivelo" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-navy-400 hover:text-white transition-colors"><Linkedin size={16} />LinkedIn</a>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-navy-800">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-navy-500">&copy; {new Date().getFullYear()} Mia Rasaholiarivelo. Tous droits réservés.</p>
            <p className="text-sm text-navy-500 flex items-center gap-1">Fait avec <Heart size={14} className="text-red-400" /> depuis Antananarivo</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
