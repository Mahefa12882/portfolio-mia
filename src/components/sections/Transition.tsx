'use client'
import { FadeInView } from '@/lib/motion'
import { ArrowRight } from 'lucide-react'

export default function Transition() {
  return (
    <section className="section-padding bg-gradient-to-br from-navy-50 to-slate-50">
      <div className="container-premium">
        <FadeInView>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-navy-900 mb-6">
              Prêt à déléguer votre administratif ?
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              Que vous ayez besoin d&apos;un coup de main ponctuel ou d&apos;un accompagnement régulier, je m&apos;adapte à vos besoins. Parlons de votre projet et voyons comment je peux vous simplifier la vie.
            </p>
            <a href="#contact" className="btn-primary inline-flex">
              Discutons ensemble <ArrowRight size={16} />
            </a>
          </div>
        </FadeInView>
      </div>
    </section>
  )
}
