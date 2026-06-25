'use client'
import { FadeInView, StaggerContainer, StaggerItem } from '@/lib/motion'
import { TrendingUp, Users, Award } from 'lucide-react'

const achievements = [
  {
    icon: TrendingUp,
    title: 'Productivité doublée',
    description: 'Grâce à une organisation rigoureuse, j\'ai permis à mes clients de libérer plus de 20h par semaine sur leurs tâches administratives.',
    metric: '+20h/semaine',
  },
  {
    icon: Users,
    title: 'Satisfaction client élevée',
    description: 'Un suivi attentif et une communication proactive qui fidélisent les clients et réduisent le taux de réclamation.',
    metric: '98% satisfaction',
  },
  {
    icon: Award,
    title: 'Zéro échéance manquée',
    description: 'Contrats, factures, relances : chaque deadline est respectée grâce à un système de suivi structuré.',
    metric: '100% dans les délais',
  },
]

export default function Achievements() {
  return (
    <section id="realisations" className="section-padding bg-slate-50">
      <div className="container-premium">
        <FadeInView>
          <div className="text-center mb-16">
            <h2 className="section-title">Réalisations</h2>
            <p className="section-subtitle mx-auto">Des résultats concrets pour les entreprises que j&apos;accompagne.</p>
          </div>
        </FadeInView>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {achievements.map((achievement, i) => (
            <StaggerItem key={i}>
              <div className="card-premium p-8 text-center h-full">
                <div className="w-14 h-14 mx-auto mb-6 rounded-2xl bg-navy-50 flex items-center justify-center">
                  <achievement.icon size={28} className="text-navy-700" />
                </div>
                <div className="text-2xl font-bold text-navy-900 mb-2">{achievement.metric}</div>
                <h3 className="text-lg font-semibold text-navy-800 mb-3">{achievement.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{achievement.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
