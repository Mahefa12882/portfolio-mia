'use client'
import { useState } from 'react'
import { FadeInView } from '@/lib/motion'
import { Mail, Phone, MapPin, Linkedin, MessageCircle, Send, CheckCircle } from 'lucide-react'

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'mrasaholiarivelo@gmail.com', href: 'mailto:mrasaholiarivelo@gmail.com' },
  { icon: Phone, label: 'Téléphone', value: '+261 34 14 507 30', href: 'tel:+261341450730' },
  { icon: MapPin, label: 'Localisation', value: 'Antananarivo, Madagascar', href: null },
  { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/rasaholiarivelo', href: 'https://www.linkedin.com/in/rasaholiarivelo' },
  { icon: MessageCircle, label: 'WhatsApp', value: '+261 34 14 507 30', href: 'https://wa.me/261341450730' },
]

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSubmitted(true)
    setFormData({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setIsSubmitted(false), 5000)
  }

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="container-premium">
        <FadeInView>
          <div className="text-center mb-16">
            <h2 className="section-title">Contact</h2>
            <p className="section-subtitle mx-auto">Envie de travailler ensemble ? Contactez-moi et parlons de votre projet.</p>
          </div>
        </FadeInView>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          <FadeInView className="lg:col-span-2">
            <div className="card-premium p-6">
              <h3 className="text-lg font-semibold text-navy-900 mb-6">Mes coordonnées</h3>
              <div className="space-y-4">
                {contactInfo.map((info, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-navy-50 flex items-center justify-center flex-shrink-0">
                      <info.icon size={18} className="text-navy-700" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">{info.label}</p>
                      {info.href ? (
                        <a href={info.href} target={info.href.startsWith('http') ? '_blank' : undefined} rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined} className="text-sm font-medium text-navy-800 hover:text-navy-600 transition-colors">{info.value}</a>
                      ) : (
                        <p className="text-sm font-medium text-navy-800">{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-xl">
                <p className="text-sm text-green-800 font-medium">Disponible du lundi au vendredi</p>
                <p className="text-xs text-green-600 mt-1">Fuseau horaire : GMT+3 (Antananarivo)</p>
              </div>
            </div>
          </FadeInView>

          <FadeInView className="lg:col-span-3" delay={0.2}>
            <div className="card-premium p-6">
              <h3 className="text-lg font-semibold text-navy-900 mb-6">Envoyez-moi un message</h3>
              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <CheckCircle size={48} className="text-green-500 mb-4" />
                  <h4 className="text-lg font-semibold text-navy-900 mb-2">Message envoyé !</h4>
                  <p className="text-sm text-slate-600">Merci pour votre message. Je vous répondrai dans les plus brefs délais.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Nom complet</label>
                      <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all" placeholder="Votre nom" />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                      <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all" placeholder="votre@email.com" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-1">Sujet</label>
                    <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} required className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all" placeholder="Objet de votre message" />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                    <textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows={5} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-transparent transition-all resize-none" placeholder="Décrivez votre besoin..." />
                  </div>
                  <button type="submit" disabled={isSubmitting} className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed">
                    {isSubmitting ? (
                      <><span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />Envoi en cours...</>
                    ) : (
                      <><Send size={16} />Envoyer le message</>
                    )}
                  </button>
                </form>
              )}
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  )
}
