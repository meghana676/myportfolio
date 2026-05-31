import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface PixelCardProps {
  children: ReactNode
  className?: string
  delay?: number
  variant?: 'panel' | 'book' | 'sign'
}

export function PixelCard({ children, className = '', delay = 0, variant = 'panel' }: PixelCardProps) {
  const variantClass = {
    panel: 'mc-panel text-mc-textDark',
    book: 'mc-book text-mc-textDark',
    sign: 'mc-sign text-white',
  }[variant]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -2 }}
      className={`p-4 sm:p-5 ${variantClass} ${className}`}
    >
      {children}
    </motion.div>
  )
}
