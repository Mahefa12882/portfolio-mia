'use client'
import { motion } from 'framer-motion'
import { MapPin, Clock, Download, Mail, MessageCircle, Award, Globe, Wifi, Shield } from 'lucide-react'
import Image from 'next/image'

const badges = [
  { icon: Award, label: '4 ans d\'expérience' },
  { icon: Wifi, label: 'Travail à distance' },
  { icon: Globe, label: 'Clientèle francophone' },
  { icon: Shield, label: 'Fiable & autonome' },
]

export default function Hero() {
  return (
    <section id="accueil" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-navy-50 via-white to-slate-50" />
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(15,23,42) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-navy-100/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent-100/20 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }} className="order-2 lg:order-1">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.5 }} className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-200 rounded-full text-sm text-green-700 font-medium mb-6">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />Disponible dès maintenant
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-navy-900 leading-tight mb-3">
              Tsanta Miarintsoa<span className="block text-3xl md:text-4xl lg:text-5xl font-semibold text-navy-700 mt-1">Rasaholiarivelo</span>
              <span className="block text-xl md:text-2xl font-medium text-slate-500 mt-2">(Mia)</span>
            </h1>
            <p className="text-lg md:text-xl font-medium text-navy-700 mb-2">Assistante virtuelle &amp; Customer Care</p>
            <div className="flex items-center gap-2 text-slate-500 mb-6"><MapPin size={16} /><span className="text-sm">Antananarivo, Madagascar</span></div>

            <div className="mb-8">
              <p className="text-lg md:text-xl text-slate-700 leading-relaxed mb-3 font-medium">Vous n&apos;avez plus le temps de tout gérer ? C&apos;est exactement pour ça que je suis là.</p>
              <p className="text-base text-slate-600 leading-relaxed">J&apos;accompagne les entreprises dans leur gestion administrative et le suivi de leurs clients, pour que vous puissiez vous concentrer sur ce qui compte vraiment.</p>
            </div>

            <div className="flex flex-wrap gap-3 mb-8">
              <a href="#contact" className="btn-primary"><Mail size={16} />Me contacter</a>
              <a href="https://wa.me/261341450730" target="_blank" rel="noopener noreferrer" className="btn-whatsapp"><MessageCircle size={16} />WhatsApp</a>
              <a href="/docs/cv-mia.pdf" download className="btn-secondary"><Download size={16} />Télécharger mon CV</a>
            </div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="flex flex-wrap gap-3">
              {badges.map((badge, i) => (
                <div key={i} className="flex items-center gap-2 px-3 py-2 bg-white/80 border border-slate-200 rounded-lg text-xs font-medium text-slate-600 shadow-sm">
                  <badge.icon size={14} className="text-navy-600" />{badge.label}
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 0.7 }} className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-navy-100 to-accent-100 rounded-full blur-2xl opacity-40" />
              <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-white shadow-2xl">
                <Image src="/images/photo-profil.jpg" alt="Mia Rasaholiarivelo — Assistante virtuelle" fill className="object-cover" priority sizes="(max-width: 768px) 256px, (max-width: 1024px) 320px, 384px" />
              </div>
              <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }} className="absolute -bottom-2 -left-4 bg-white px-4 py-2 rounded-xl shadow-lg border border-slate-100">
                <div className="flex items-center gap-2"><Clock size={16} className="text-navy-600" /><span className="text-sm font-semibold text-navy-900">4 ans d&apos;expérience</span></div>
              </motion.div>
              <motion.div animate={{ y: [0, -4, 0] }} transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }} className="absolute top-4 -right-4 bg-white px-4 py-2 rounded-xl shadow-lg border border-slate-100">
                <div className="flex items-center gap-2"><Globe size={16} className="text-green-600" /><span className="text-sm font-semibold text-navy-900">Francophone</span></div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-6 h-10 rounded-full border-2 border-navy-300 flex items-start justify-center p-1.5">
          <div className="w-1.5 h-2.5 bg-navy-400 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}
