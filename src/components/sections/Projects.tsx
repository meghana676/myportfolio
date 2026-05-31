import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { projects } from '../../data/portfolio'
import { SectionWrapper } from '../ui/SectionWrapper'
import { PixelCard } from '../ui/PixelCard'

const blockStyles = {
  diamond: 'border-mc-diamond bg-[#4AEDD922] shadow-[0_0_12px_#4AEDD944]',
  emerald: 'border-mc-emerald bg-[#17DD6222] shadow-[0_0_12px_#17DD6244]',
}

export function Projects() {
  const [activeProject, setActiveProject] = useState(projects[0]?.id ?? '')
  const selected = projects.find((p) => p.id === activeProject) ?? projects[0]

  return (
    <SectionWrapper id="projects" subtitle="Treasure Chest" title="Projects">
      <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-2">
        {/* Chest slots */}
        <div className="mc-panel-dark p-4">
          <p className="mb-3 font-pixel text-[8px] text-white sm:text-[10px]">📦 INVENTORY</p>
          <div className="grid grid-cols-2 gap-3">
            {projects.map((project, i) => (
              <motion.button
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setActiveProject(project.id)}
                className={`mc-slot flex flex-col items-center p-4 text-center transition-all hover:brightness-110 ${
                  activeProject === project.id ? 'ring-2 ring-mc-gold brightness-110' : ''
                } ${blockStyles[project.block]}`}
              >
                <span className="text-3xl">{project.icon}</span>
                <p className="mt-2 font-pixel text-[8px] text-white sm:text-[10px]">{project.title}</p>
                {project.featured && (
                  <span className="mt-1 font-body text-sm text-mc-gold">★ Rare</span>
                )}
              </motion.button>
            ))}
            {/* Empty slots for chest feel */}
            {[...Array(2)].map((_, i) => (
              <div key={`empty-${i}`} className="mc-slot h-24 opacity-40" />
            ))}
          </div>
        </div>

        {/* Item description book */}
        <div className="min-h-[320px]">
          <AnimatePresence mode="wait">
            {selected && (
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <PixelCard variant="book" className="h-full">
                  <div className="mb-4 flex items-center gap-3 border-b-2 border-mc-woodDark pb-3">
                    <span className="text-4xl">{selected.icon}</span>
                    <div>
                      <h3 className="font-pixel text-sm text-mc-woodDark sm:text-base">{selected.title}</h3>
                      <p className="font-body text-xl text-mc-dirtDark">{selected.subtitle}</p>
                    </div>
                  </div>

                  <p className="mb-5 font-body text-xl leading-relaxed text-mc-bedrock">{selected.description}</p>

                  <div className="mb-4 grid grid-cols-3 gap-2">
                    {selected.metrics.map((m) => (
                      <div key={m} className="mc-slot bg-mc-guiDark p-2 text-center">
                        <p className="font-body text-base text-white">{m}</p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {selected.tech.map((t) => (
                      <span
                        key={t}
                        className="border-2 border-mc-stoneDark bg-mc-stone px-2 py-1 font-body text-lg text-white"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </PixelCard>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </SectionWrapper>
  )
}
