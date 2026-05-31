import { motion } from 'framer-motion'
import { education, certifications, activities } from '../../data/portfolio'
import { SectionWrapper } from '../ui/SectionWrapper'
import { PixelCard } from '../ui/PixelCard'

export function Education() {
  return (
    <SectionWrapper id="education" subtitle="Bookshelf" title="Education">
      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          {education.map((edu, i) => (
            <PixelCard key={edu.degree} delay={i * 0.1} variant="book">
              <div className="flex items-start justify-between gap-4">
                <div>
                  {edu.highlight && (
                    <span className="mb-2 inline-block bg-mc-emerald px-2 py-0.5 font-pixel text-[8px] text-white">
                      Current World
                    </span>
                  )}
                  <h3 className="font-pixel text-xs text-mc-woodDark sm:text-sm">{edu.degree}</h3>
                  <p className="font-body text-xl text-mc-dirtDark">{edu.institution}</p>
                  <p className="mt-1 font-body text-lg text-mc-stoneDark">{edu.period}</p>
                </div>
                <div className="mc-slot bg-mc-gold px-3 py-2 text-center">
                  <p className="font-pixel text-[8px] text-mc-woodDark sm:text-[10px]">{edu.score}</p>
                </div>
              </div>
            </PixelCard>
          ))}
        </div>

        <div className="space-y-8">
          <div>
            <h3 className="mb-4 font-pixel text-[10px] text-mc-gold sm:text-xs">🏅 Achievements</h3>
            <div className="space-y-3">
              {certifications.map((cert, i) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="mc-panel flex items-center gap-3 p-3"
                >
                  <div className="mc-slot flex h-10 w-10 items-center justify-center text-lg">🏅</div>
                  <div>
                    <p className="font-body text-xl text-mc-bedrock">{cert.name}</p>
                    <p className="font-body text-lg text-mc-stoneDark">
                      {cert.issuer} · {cert.date}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-pixel text-[10px] text-mc-emerald sm:text-xs">🌍 Side Activities</h3>
            <div className="space-y-3">
              {activities.map((act, i) => (
                <motion.div
                  key={act.title}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 + 0.2 }}
                  className="mc-panel-dark p-4"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{act.icon}</span>
                    <div>
                      <p className="font-pixel text-[10px] text-white">{act.title}</p>
                      <p className="mt-1 font-body text-xl text-white/80">{act.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
