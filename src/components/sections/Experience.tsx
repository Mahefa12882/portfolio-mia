'use client'
import { FadeInView, StaggerContainer, StaggerItem } from '@/lib/motion'
import { Briefcase, Calendar, MapPin } from 'lucide-react'

const experiences = [
  {
    company: 'Mon Plan Immo',
    role: 'Assistante administrative & Suivi client',
    period: '2023 — Présent',
    location: 'Remote (France)',
    description: 'Gestion des contrats, facturation, relances clients, suivi des dossiers et coordination administrative au quotidien.',
    tasks: ['Rédaction et envoi des contrats', 'Suivi de la facturation et relances', 'Gestion des demandes clients', 'Coordination avec les équipes internes'],
  },
  {
    company: 'Acumen',
    role: 'Chargée de recrutement & Suivi opérationnel',
    period: '2022 — 2023',
    location: 'Antananarivo, Madagascar',
    description: 'Recrutement de profils francophones, gestion des candidatures et suivi des intégrations.',
    tasks: ['Sourcing et présélection de candidats', 'Gestion des entretiens et plannings', 'Suivi des intégrations', 'Reporting et mise à jour des bases'],
  },
  {
    company: 'Eufonie Care',
    role: 'Customer Care Specialist',
    period: '2021 — 2022',
    location: 'Antananarivo, Madagascar',
    description: 'Prise en charge des demandes clients par téléphone et email, résolution de problèmes et suivi qualité.',
    tasks: ['Gestion des appels entrants et emails', 'Résolution de réclamations', 'Suivi de la satisfaction client', 'Mise à jour CRM'],
  },
  {
    company: 'Intelcia',
    role: 'Conseillère clientèle',
    period: '2020 — 2021',
    location: 'Antananarivo, Madagascar',
    description: 'Relation client pour des comptes francophones, gestion des demandes et fidélisation.',
    tasks: ['Accueil téléphonique', 'Traitement des demandes et réclamations', 'Ventes additionnelles', 'Suivi des indicateurs qualité'],
  },
]

export default function Experience() {
  return (
    <section id="experiences" className="section-padding bg-slate-50">
      <div className="container-premium">
        <FadeInView>
          <div className="text-center mb-16">
            <h2 className="section-title">Expériences</h2>
            <p className="section-subtitle mx-auto">Mon parcours professionnel en assistanat et relation client.</p>
          </div>
        </FadeInView>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-navy-100 md:-translate-x-0.5" />

          <StaggerContainer className="space-y-12">
            {experiences.map((exp, i) => (
              <StaggerItem key={i}>
                <div className={`relative flex flex-col md:flex-row gap-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-navy-600 rounded-full border-4 border-white shadow-sm -translate-x-1/2 mt-6 z-10" />
                  <div className={`ml-10 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                    <div className="card-premium p-6">
                      <div className="flex items-center gap-2 mb-1">
                        <Briefcase size={16} className="text-navy-600" />
                        <h3 className="text-lg font-semibold text-navy-900">{exp.company}</h3>
                      </div>
                      <p className="text-sm font-medium text-navy-700 mb-2">{exp.role}</p>
                      <div className="flex flex-wrap gap-3 text-xs text-slate-500 mb-3">
                        <span className="flex items-center gap-1"><Calendar size={12} />{exp.period}</span>
                        <span className="flex items-center gap-1"><MapPin size={12} />{exp.location}</span>
                      </div>
                      <p className="text-sm text-slate-600 mb-3">{exp.description}</p>
                      <ul className="space-y-1.5">
                        {exp.tasks.map((task, j) => (
                          <li key={j} className="flex items-start gap-2 text-xs text-slate-500">
                            <span className="w-1 h-1 mt-1.5 rounded-full bg-navy-400 flex-shrink-0" />
                            {task}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  )
}
