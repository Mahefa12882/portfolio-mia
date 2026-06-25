'use client'
import { FadeInView, StaggerContainer, StaggerItem } from '@/lib/motion'
import { FileText, Users, Wrench, Star } from 'lucide-react'

const skillCategories = [
  {
    icon: FileText,
    title: 'Gestion administrative',
    skills: ['Rédaction et mise en forme de documents', 'Gestion des contrats et factures', 'Suivi des relances et échéances', 'Organisation et classement de dossiers', 'Saisie et traitement de données'],
  },
  {
    icon: Users,
    title: 'Relation client & Customer Care',
    skills: ['Accueil et prise en charge des demandes', 'Suivi des réclamations et tickets', 'Relances clients et fidélisation', 'Gestion des emails et messageries', 'Coordination entre équipes'],
  },
]

const tools = [
  'Google Workspace', 'Microsoft Office', 'Notion', 'Trello', 'Slack',
  'Zoom', 'CRM (HubSpot, Salesforce)', 'Canva', 'WhatsApp Business',
]

const qualities = [
  { label: 'Organisation', level: 95 },
  { label: 'Communication', level: 90 },
  { label: 'Autonomie', level: 92 },
  { label: 'Réactivité', level: 88 },
]

export default function Skills() {
  return (
    <section id="competences" className="section-padding bg-white">
      <div className="container-premium">
        <FadeInView>
          <div className="text-center mb-16">
            <h2 className="section-title">Compétences</h2>
            <p className="section-subtitle mx-auto">Ce que je maîtrise et les outils que j&apos;utilise au quotidien.</p>
          </div>
        </FadeInView>

        <StaggerContainer className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {skillCategories.map((category, i) => (
            <StaggerItem key={i}>
              <div className="card-premium p-6 h-full">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-navy-50 flex items-center justify-center">
                    <category.icon size={20} className="text-navy-700" />
                  </div>
                  <h3 className="text-lg font-semibold text-navy-900">{category.title}</h3>
                </div>
                <ul className="space-y-3">
                  {category.skills.map((skill, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-slate-600">
                      <span className="w-1.5 h-1.5 mt-2 rounded-full bg-navy-400 flex-shrink-0" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <FadeInView>
            <div className="card-premium p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-navy-50 flex items-center justify-center">
                  <Wrench size={20} className="text-navy-700" />
                </div>
                <h3 className="text-lg font-semibold text-navy-900">Outils maîtrisés</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {tools.map((tool, i) => (
                  <span key={i} className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-700">{tool}</span>
                ))}
              </div>
            </div>
          </FadeInView>

          <FadeInView delay={0.2}>
            <div className="card-premium p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-navy-50 flex items-center justify-center">
                  <Star size={20} className="text-navy-700" />
                </div>
                <h3 className="text-lg font-semibold text-navy-900">Qualités professionnelles</h3>
              </div>
              <div className="space-y-4">
                {qualities.map((quality, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium text-slate-700">{quality.label}</span>
                      <span className="text-xs text-slate-500">{quality.level}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-navy-600 rounded-full transition-all duration-1000" style={{ width: `${quality.level}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  )
}
