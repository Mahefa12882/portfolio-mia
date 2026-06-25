'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle } from 'lucide-react'

export default function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(false)
  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 300)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.a href="https://wa.me/261341450730" target="_blank" rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.5 }}
          whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
          className="fixed bottom-6 right-6 z-40 flex items-center justify-center w-14 h-14 bg-green-500 text-white rounded-full shadow-lg hover:bg-green-600 transition-colors hover:shadow-xl"
          aria-label="Contacter via WhatsApp" title="Me contacter sur WhatsApp">
          <MessageCircle size={24} />
          <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-green-300 border-2 border-white rounded-full animate-pulse" />
        </motion.a>
      )}
    </AnimatePresence>
  )
}
