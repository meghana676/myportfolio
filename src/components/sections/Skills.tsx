import { useState } from 'react'
import { motion } from 'framer-motion'
import { skills } from '../../data/portfolio'
import { SectionWrapper } from '../ui/SectionWrapper'

const skillCategories = [
  { key: 'frontend', label: 'Frontend', icon: '🗡', color: 'bg-mc-redstone' },
  { key: 'backend', label: 'Backend', icon: '⛏', color: 'bg-mc-stone' },
  { key: 'databases', label: 'Database', icon: '📦', color: 'bg-mc-dirt' },
  { key: 'mlai', label: 'ML / AI', icon: '✨', color: 'bg-mc-enchant' },
  { key: 'tools', label: 'Tools', icon: '🔧', color: 'bg-mc-wood' },
  { key: 'fundamentals', label: 'CS Core', icon: '📚', color: 'bg-mc-emerald' },
] as const

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>('frontend')
  const activeSkills = skills[activeCategory as keyof typeof skills] ?? []
  const activeMeta = skillCategories.find((c) => c.key === activeCategory)

  return (
    <SectionWrapper id="skills" subtitle="Crafting Table" title="Skills">
      <div className="mx-auto max-w-4xl">
        <div className="mc-panel-dark p-4 sm:p-6">
          <p className="mb-4 text-center font-pixel text-[8px] text-white sm:text-[10px]">
            ⚒ SELECT RECIPE ⚒
          </p>

          {/* Category tabs */}
          <div className="mb-6 flex flex-wrap justify-center gap-2">
            {skillCategories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`flex items-center gap-2 px-3 py-2 font-body text-lg transition-all ${
                  activeCategory === cat.key
                    ? 'mc-btn scale-105'
                    : 'mc-slot text-white hover:brightness-110'
                }`}
              >
                <span>{cat.icon}</span>
                <span className={activeCategory === cat.key ? '' : 'hidden sm:inline'}>{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Crafting grid 3x3 + output */}
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-center">
            <div className="grid grid-cols-3 gap-2">
              {[...Array(9)].map((_, i) => {
                const skill = activeSkills[i]
                return (
                  <div
                    key={i}
                    className={`mc-slot flex h-16 w-16 items-center justify-center sm:h-20 sm:w-20 ${
                      skill ? 'hover:brightness-110' : 'opacity-30'
                    }`}
                  >
                    {skill && (
                      <motion.span
                        key={skill}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="px-1 text-center font-body text-sm text-white sm:text-base"
                      >
                        {skill}
                      </motion.span>
                    )}
                  </div>
                )
              })}
            </div>

            <div className="font-pixel text-2xl text-mc-gold">→</div>

            {/* Output slot */}
            <div className="flex flex-col items-center">
              <div
                className={`mc-slot-active flex h-24 w-24 flex-col items-center justify-center ${activeMeta?.color ?? 'bg-mc-grass'}`}
              >
                <span className="text-3xl">{activeMeta?.icon}</span>
                <span className="mt-1 font-body text-lg text-white">{activeSkills.length} items</span>
              </div>
              <p className="mt-2 font-pixel text-[8px] text-mc-gold sm:text-[10px]">
                {activeMeta?.label} Kit
              </p>
            </div>
          </div>

          {/* All skills list */}
          <div className="mt-8 flex flex-wrap justify-center gap-2 border-t-4 border-mc-guiDarker pt-4">
            {activeSkills.map((skill, i) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="border-2 border-mc-grassDark bg-mc-grass px-3 py-1 font-body text-xl text-white shadow-[2px_2px_0_#3A6018]"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
