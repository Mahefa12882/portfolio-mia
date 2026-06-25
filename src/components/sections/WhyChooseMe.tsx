'use client'
import { FadeInView, StaggerContainer, StaggerItem } from '@/lib/motion'
import { Clock, Shield, Heart } from 'lucide-react'

const benefits = [
  {
    icon: Clock,
    title: 'Vous gagnez du temps',
    description: 'Je prends en charge les tâches administratives et répétitives pour que vous puissiez vous concentrer sur votre cœur de métier.',
  },
  {
    icon: Shield,
    title: 'Esprit tranquille',
    description: 'Vos dossiers sont suivis, vos clients sont relancés, et rien ne passe entre les mailles du filet.',
  },
  {
    icon: Heart,
    title: 'Fiable',
    description: 'Rigoureuse, organisée et proactive, je m\'engage à livrer un travail de qualité dans les délais convenus.',
  },
]

export default function WhyChooseMe() {
  return (
    <section className="section-padding bg-slate-50">
      <div className="container-premium">
        <FadeInView>
          <div className="text-center mb-16">
            <h2 className="section-title">Pourquoi travailler avec moi ?</h2>
            <p className="section-subtitle mx-auto">Trois raisons concrètes de me confier votre administratif.</p>
          </div>
        </FadeInView>
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, i) => (
            <StaggerItem key={i}>
              <div className="card-premium text-center p-8">
                <div className="w-14 h-14 mx-auto mb-6 rounded-2xl bg-navy-50 flex items-center justify-center">
                  <benefit.icon size={28} className="text-navy-700" />
                </div>
                <h3 className="text-lg font-semibold text-navy-900 mb-3">{benefit.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{benefit.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
