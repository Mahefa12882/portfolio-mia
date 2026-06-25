'use client'
import { FadeInView, StaggerContainer, StaggerItem } from '@/lib/motion'
import { Monitor, Wifi, Zap } from 'lucide-react'

const equipment = [
  {
    icon: Monitor,
    title: 'Double écran',
    description: 'Setup professionnel avec double écran pour une productivité maximale et un multitâche efficace.',
  },
  {
    icon: Wifi,
    title: 'Connexion Starlink',
    description: 'Internet haut débit fiable grâce à Starlink, assurant une connexion stable pour le travail à distance.',
  },
  {
    icon: Zap,
    title: 'Générateur de secours',
    description: 'Générateur électrique pour garantir une continuité de service même en cas de coupure de courant.',
  },
]

export default function Workspace() {
  return (
    <section className="section-padding bg-navy-900">
      <div className="container-premium">
        <FadeInView>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Mon espace de travail</h2>
            <p className="text-lg text-navy-300 max-w-2xl mx-auto">Équipée pour travailler efficacement et sans interruption, où que soient mes clients.</p>
          </div>
        </FadeInView>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {equipment.map((item, i) => (
            <StaggerItem key={i}>
              <div className="p-8 rounded-2xl bg-navy-800/50 border border-navy-700 text-center backdrop-blur-sm">
                <div className="w-14 h-14 mx-auto mb-6 rounded-2xl bg-navy-700 flex items-center justify-center">
                  <item.icon size={28} className="text-navy-200" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">{item.title}</h3>
                <p className="text-sm text-navy-300 leading-relaxed">{item.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
