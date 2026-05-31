import { useCallback, useEffect, useState } from 'react'
import type { SectionId } from '../data/portfolio'

const SECTIONS: SectionId[] = [
  'hero',
  'projects',
  'skills',
  'experience',
  'github',
  'education',
  'contact',
]

export function useScrollNav() {
  const [activeSection, setActiveSection] = useState<SectionId>('hero')

  const navigateToSection = useCallback((section: SectionId) => {
    const element = document.getElementById(section)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    setActiveSection(section)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      for (const id of [...SECTIONS].reverse()) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) {
          setActiveSection(id)
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return { activeSection, navigateToSection }
}
