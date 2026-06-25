'use client'

import Header from '@/components/ui/Header'
import Footer from '@/components/ui/Footer'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import WhyChooseMe from '@/components/sections/WhyChooseMe'
import Skills from '@/components/sections/Skills'
import Experience from '@/components/sections/Experience'
import Education from '@/components/sections/Education'
import Achievements from '@/components/sections/Achievements'
import Workspace from '@/components/sections/Workspace'
import Testimonials from '@/components/sections/Testimonials'
import Transition from '@/components/sections/Transition'
import Contact from '@/components/sections/Contact'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <WhyChooseMe />
        <Skills />
        <Experience />
        <Education />
        <Achievements />
        <Workspace />
        <Testimonials />
        <Transition />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
