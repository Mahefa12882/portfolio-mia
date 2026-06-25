'use client'
import { FadeInView, StaggerContainer, StaggerItem } from '@/lib/motion'
import { GraduationCap, Calendar } from 'lucide-react'

const formations = [
  {
    title: 'Formation en assistanat virtuel',
    institution: 'Formation en ligne certifiante',
    period: '2022',
    description: 'Apprentissage des fondamentaux de l\'assistanat virtuel : gestion administrative, outils numériques, organisation et relation client à distance.',
  },
  {
    title: 'Formation en télévente & relation client',
    institution: 'Intelcia Academy',
    period: '2020',
    description: 'Techniques de vente par téléphone, gestion de la relation client, traitement des objections et fidélisation.',
  },
]

export default function Education() {
  return (
    <section className="section-padding bg-white">
      <div className="container-premium">
        <FadeInView>
          <div className="text-center mb-16">
            <h2 className="section-title">Formation</h2>
            <p className="section-subtitle mx-auto">Mon parcours de formation et certifications.</p>
          </div>
        </FadeInView>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {formations.map((formation, i) => (
            <StaggerItem key={i}>
              <div className="card-premium p-6 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-navy-50 flex items-center justify-center">
                    <GraduationCap size={20} className="text-navy-700" />
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Calendar size={12} />
                    <span>{formation.period}</span>
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-navy-900 mb-1">{formation.title}</h3>
                <p className="text-sm font-medium text-navy-600 mb-3">{formation.institution}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{formation.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
