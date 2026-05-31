import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useWorld } from '../../context/WorldContext'

const LOADING_STEPS = [
  'Generating terrain...',
  'Placing biomes...',
  'Planting trees...',
  'Spawning structures...',
  'Loading chunks...',
  'World ready!',
]

export function WorldLoader() {
  const { worldLoaded, enterWorld } = useWorld()
  const [progress, setProgress] = useState(0)
  const [stepIndex, setStepIndex] = useState(0)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (worldLoaded) return

    const interval = setInterval(() => {
      setProgress((p) => {
        const next = Math.min(p + Math.random() * 12 + 4, 100)
        setStepIndex(Math.min(Math.floor((next / 100) * LOADING_STEPS.length), LOADING_STEPS.length - 1))
        if (next >= 100) {
          clearInterval(interval)
          setTimeout(() => setReady(true), 400)
        }
        return next
      })
    }, 280)

    return () => clearInterval(interval)
  }, [worldLoaded])

  return (
    <AnimatePresence>
      {!worldLoaded && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-mc-bedrock"
        >
          <div className="w-full max-w-md px-6 text-center">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 1.2, repeat: Infinity }}
              className="mb-6 inline-block text-6xl"
            >
              ⛏
            </motion.div>

            <h1 className="mc-title mb-2 text-lg text-mc-gold sm:text-xl">Meghana.craft</h1>
            <p className="mb-8 font-body text-2xl text-white/70">Building your world...</p>

            <div className="mc-xp-bar mb-3">
              <div className="mc-xp-fill transition-all duration-200" style={{ width: `${progress}%` }} />
            </div>

            <p className="mb-8 font-pixel text-[8px] text-mc-emerald sm:text-[10px]">
              {LOADING_STEPS[stepIndex]}
            </p>

            {ready && (
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={enterWorld}
                className="mc-btn px-10 py-4 text-sm"
              >
                ▶ Enter World
              </motion.button>
            )}

            <p className="mt-6 font-body text-lg text-white/40">{Math.floor(progress)}% complete</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
