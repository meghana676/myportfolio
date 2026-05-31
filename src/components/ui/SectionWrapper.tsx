import { type ReactNode } from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

interface SectionWrapperProps {
  id: string
  children: ReactNode
  className?: string
  title?: string
  subtitle?: string
}

export function SectionWrapper({ id, children, className = '', title, subtitle }: SectionWrapperProps) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      id={id}
      className={`relative px-4 py-20 pb-28 sm:px-8 lg:px-16 ${className}`}
    >
      {(title || subtitle) && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          {subtitle && (
            <p className="mb-2 font-pixel text-[10px] uppercase tracking-wider text-mc-gold sm:text-xs">
              {subtitle}
            </p>
          )}
          {title && (
            <h2 className="mc-title text-xl text-white sm:text-2xl lg:text-3xl">{title}</h2>
          )}
          <div className="mt-4 flex gap-1">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-2 w-2 bg-mc-grass shadow-[1px_1px_0_#3A6018]" />
            ))}
          </div>
        </motion.div>
      )}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        {children}
      </motion.div>
    </section>
  )
}
