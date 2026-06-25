'use client'
import { FadeInView, StaggerContainer, StaggerItem } from '@/lib/motion'
import { Clock, Globe, Wifi, Briefcase } from 'lucide-react'

const highlights = [
  { icon: Clock, label: '4 ans d\'expérience', description: 'En administratif et relation client' },
  { icon: Globe, label: 'Français courant', description: 'Communication fluide et professionnelle' },
  { icon: Wifi, label: 'Travail à distance', description: 'Équipée et habituée au remote' },
  { icon: Briefcase, label: 'Freelance flexible', description: 'Mission ponctuelle ou long terme' },
]

export default function About() {
  return (
    <section id="a-propos" className="section-padding bg-white">
      <div className="container-premium">
        <FadeInView><div className="text-center mb-16"><h2 className="section-title">À propos</h2><p className="section-subtitle mx-auto">Découvrez qui je suis et comment je peux vous accompagner au quotidien.</p></div></FadeInView>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-start">
          <FadeInView className="lg:col-span-3">
            <div className="space-y-6">
              <p className="text-lg text-slate-700 leading-relaxed">Quand une activité se développe, l&apos;administratif finit souvent par déborder. Les contrats, les factures, les relances, les mails, les demandes clients… tout s&apos;accumule, et on n&apos;a plus le temps de s&apos;occuper du reste.</p>
              <p className="text-lg text-navy-800 font-medium leading-relaxed">C&apos;est là que j&apos;interviens.</p>
              <p className="text-base text-slate-600 leading-relaxed">Assistante virtuelle et Customer Care, j&apos;accompagne les entreprises dans leur gestion administrative et le suivi de leurs clients. J&apos;ai commencé dans la relation client, puis je me suis tournée vers le recrutement et le suivi opérationnel.</p>
              <p className="text-base text-slate-600 leading-relaxed">Aujourd&apos;hui, je gère les contrats, la facturation, les relances, le suivi des demandes et la coordination des tâches administratives. En clair : tout ce qui permet à une activité de tourner correctement, pendant que vous vous concentrez sur l&apos;essentiel.</p>
            </div>
            <div className="mt-8 p-5 bg-slate-50 rounded-2xl border border-slate-100">
              <h3 className="text-sm font-semibold text-navy-800 uppercase tracking-wider mb-3">Langues</h3>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2"><span className="w-2 h-2 bg-navy-600 rounded-full" /><span className="text-sm text-slate-700">Français — <strong>Courant</strong></span></div>
                <div className="flex items-center gap-2"><span className="w-2 h-2 bg-navy-400 rounded-full" /><span className="text-sm text-slate-700">Anglais — Intermédiaire</span></div>
                <div className="flex items-center gap-2"><span className="w-2 h-2 bg-navy-300 rounded-full" /><span className="text-sm text-slate-700">Malgache — Langue maternelle</span></div>
              </div>
            </div>
          </FadeInView>
          <StaggerContainer className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {highlights.map((item, i) => (
              <StaggerItem key={i}>
                <div className="card-premium flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-navy-50 flex items-center justify-center"><item.icon size={20} className="text-navy-700" /></div>
                  <div><h4 className="text-sm font-semibold text-navy-900 mb-0.5">{item.label}</h4><p className="text-xs text-slate-500">{item.description}</p></div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  )
}
