import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { personalInfo } from '../../data/portfolio'
import { useScrollNavContext } from '../../context/ScrollNavContext'
import { useWorld } from '../../context/WorldContext'

export function Hero() {
  const { navigateToSection } = useScrollNavContext()
  const { playSound, worldLoaded } = useWorld()
  const nameRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (!nameRef.current || !worldLoaded) return
    gsap.fromTo(
      nameRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'back.out(1.4)', delay: 0.2 },
    )
  }, [worldLoaded])

  const nameParts = personalInfo.name.split(' ')

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-center px-4 pb-32 pt-16 sm:px-8 lg:px-16"
    >
      <div className="mx-auto w-full max-w-4xl">
        {/* Player HUD badge */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6 inline-flex items-center gap-3 mc-panel-dark px-4 py-2"
        >
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="mc-heart" />
            ))}
          </div>
          <span className="font-body text-lg text-white mc-text">
            Lvl. 21 · Final Year B.Tech IT
          </span>
        </motion.div>

        <p className="mb-3 font-pixel text-[10px] text-mc-gold sm:text-xs">
          &gt; WORLD LOADED: meghana.craft
        </p>

        <h1 ref={nameRef} className="mb-4">
          <span className="mc-title block text-2xl text-white sm:text-3xl lg:text-4xl">
            {nameParts[0]}
          </span>
          <span className="mc-title mt-2 block text-3xl text-mc-gold sm:text-4xl lg:text-5xl">
            {nameParts.slice(1).join(' ')}
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mb-6 max-w-2xl"
        >
          <p className="font-body text-2xl text-white mc-text sm:text-3xl">{personalInfo.title}</p>
          <p className="mt-3 font-body text-xl leading-relaxed text-white/90 sm:text-2xl">
            {personalInfo.summary}
          </p>
        </motion.div>

        {/* XP bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mb-8 max-w-md"
        >
          <p className="mb-1 font-pixel text-[8px] text-mc-emerald sm:text-[10px]">XP — Full Stack</p>
          <div className="mc-xp-bar">
            <div className="mc-xp-fill" style={{ width: '78%' }} />
          </div>
        </motion.div>

        {/* Stats inventory row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mb-10 grid grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {personalInfo.highlights.map((stat) => (
            <div key={stat.label} className="mc-slot flex flex-col items-center p-3 text-center">
              <span className="text-2xl">{stat.icon}</span>
              <p className="mt-1 font-pixel text-xs text-white">{stat.value}</p>
              <p className="font-body text-base text-white/70">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          className="flex flex-wrap gap-3"
        >
          <button
            onClick={() => {
              playSound('click')
              navigateToSection('projects')
            }}
            className="mc-btn px-6 py-3"
          >
            Open Chest
          </button>
          <button
            onClick={() => {
              playSound('click')
              navigateToSection('contact')
            }}
            className="mc-btn mc-btn-stone px-6 py-3"
          >
            Place Sign
          </button>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mc-btn mc-btn-gold flex items-center gap-2 px-5 py-3 no-underline"
          >
            💎 GitHub
          </a>
        </motion.div>
      </div>

      {/* Scroll prompt */}
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-28 left-1/2 -translate-x-1/2 text-center sm:bottom-32"
      >
        <p className="font-pixel text-[8px] text-white mc-text">▼ Dig Down ▼</p>
      </motion.div>
    </section>
  )
}
