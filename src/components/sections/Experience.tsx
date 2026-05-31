import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { experience } from '../../data/portfolio'
import { SectionWrapper } from '../ui/SectionWrapper'
import { PixelCard } from '../ui/PixelCard'

gsap.registerPlugin(ScrollTrigger)

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!timelineRef.current) return

    const items = timelineRef.current.querySelectorAll('.quest-item')
    items.forEach((item) => {
      gsap.fromTo(
        item,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        },
      )
    })

    return () => ScrollTrigger.getAll().forEach((t) => t.kill())
  }, [])

  return (
    <SectionWrapper id="experience" subtitle="Adventure Log" title="Quests">
      <div ref={timelineRef} className="mx-auto max-w-3xl space-y-6">
        {experience.map((exp, i) => (
          <div key={exp.company} className="quest-item relative flex gap-4">
            {/* Quest marker */}
            <div className="flex flex-col items-center">
              <div className="flex h-12 w-12 items-center justify-center bg-mc-gold font-pixel text-xs text-mc-woodDark shadow-[3px_3px_0_#8B6914]">
                {i + 1}
              </div>
              {i < experience.length - 1 && (
                <div className="mt-2 w-1 flex-1 bg-mc-dirtDark" style={{ minHeight: '40px' }} />
              )}
            </div>

            <PixelCard variant="book" className="flex-1">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span className="bg-mc-emerald px-2 py-0.5 font-pixel text-[8px] text-white sm:text-[10px]">
                  {exp.type}
                </span>
                <span className="font-body text-lg text-mc-dirtDark">{exp.period}</span>
              </div>

              <h3 className="font-pixel text-sm text-mc-woodDark sm:text-base">{exp.role}</h3>
              <p className="font-body text-2xl text-mc-redstone">{exp.company}</p>

              <ul className="mt-4 space-y-2">
                {exp.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 font-body text-xl text-mc-bedrock">
                    <span className="text-mc-gold">▸</span>
                    {h}
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-2">
                {exp.tech.map((t) => (
                  <span
                    key={t}
                    className="border-2 border-mc-stoneDark bg-mc-stone px-2 py-0.5 font-body text-lg text-white"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </PixelCard>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
