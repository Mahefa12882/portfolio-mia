import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Mia Rasaholiarivelo — Assistante Virtuelle & Customer Care | Gestion Administrative à Distance',
  description: 'Assistante virtuelle freelance spécialisée en gestion administrative, customer care et suivi client pour PME, agences et organismes de formation francophones. Basée à Madagascar, disponible immédiatement.',
  keywords: 'assistante virtuelle, customer care, gestion administrative à distance, relation client, freelance administratif, assistante virtuelle Madagascar, back-office, suivi client, PME, travail à distance',
  openGraph: {
    title: 'Mia Rasaholiarivelo — Assistante Virtuelle & Customer Care',
    description: 'Assistante virtuelle freelance pour entreprises francophones.',
    type: 'website',
    locale: 'fr_FR',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
