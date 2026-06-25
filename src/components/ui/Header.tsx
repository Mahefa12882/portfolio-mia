'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Mail } from 'lucide-react'

const navLinks = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'À propos', href: '#a-propos' },
  { label: 'Compétences', href: '#competences' },
  { label: 'Expériences', href: '#experiences' },
  { label: 'Réalisations', href: '#realisations' },
  { label: 'Contact', href: '#contact' },
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setIsMobileMenuOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-100' : 'bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#accueil" onClick={(e) => handleNavClick(e, '#accueil')} className="flex items-center gap-2">
            <span className="text-xl md:text-2xl font-bold text-navy-900 tracking-tight">Mia</span>
            <span className="hidden sm:inline text-sm text-slate-500 font-medium">| Assistante Virtuelle</span>
          </a>
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={(e) => handleNavClick(e, link.href)} className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-navy-900 rounded-lg hover:bg-navy-50 transition-all duration-200">{link.label}</a>
            ))}
          </nav>
          <div className="hidden lg:flex items-center">
            <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} className="btn-primary"><Mail size={16} />Me contacter</a>
          </div>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden p-2 rounded-lg text-navy-900 hover:bg-navy-50 transition-colors" aria-label={isMobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }} className="lg:hidden bg-white/95 backdrop-blur-md border-b border-slate-100 overflow-hidden">
            <nav className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} onClick={(e) => handleNavClick(e, link.href)} className="block px-4 py-3 text-base font-medium text-slate-700 hover:text-navy-900 hover:bg-navy-50 rounded-lg transition-colors">{link.label}</a>
              ))}
              <div className="pt-3 border-t border-slate-100">
                <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} className="btn-primary w-full justify-center"><Mail size={16} />Me contacter</a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
