'use client'
import { FadeInView, StaggerContainer, StaggerItem } from '@/lib/motion'
import { Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Sophie M.',
    role: 'Directrice — Mon Plan Immo',
    content: 'Mia est d\'une efficacité remarquable. Depuis qu\'elle gère notre administratif, je peux enfin me concentrer sur le développement de mon activité.',
  },
  {
    name: 'Marc D.',
    role: 'Fondateur — Startup SaaS',
    content: 'Fiable, réactive et toujours de bonne humeur. Mia est exactement l\'assistante dont tout entrepreneur a besoin pour ne plus se noyer dans la paperasse.',
  },
  {
    name: 'Claire L.',
    role: 'Consultante indépendante',
    content: 'Je recommande Mia les yeux fermés. Elle a su s\'adapter à mes process rapidement et gère tout de manière autonome. Un vrai gain de temps.',
  },
]

export default function Testimonials() {
  return (
    <section className="section-padding bg-white">
      <div className="container-premium">
        <FadeInView>
          <div className="text-center mb-16">
            <h2 className="section-title">Témoignages</h2>
            <p className="section-subtitle mx-auto">Ce que mes clients disent de notre collaboration.</p>
          </div>
        </FadeInView>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <StaggerItem key={i}>
              <div className="card-premium p-6 h-full flex flex-col">
                <Quote size={24} className="text-navy-200 mb-4" />
                <p className="text-sm text-slate-600 leading-relaxed flex-grow mb-6">&ldquo;{testimonial.content}&rdquo;</p>
                <div className="pt-4 border-t border-slate-100">
                  <p className="text-sm font-semibold text-navy-900">{testimonial.name}</p>
                  <p className="text-xs text-slate-500">{testimonial.role}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
