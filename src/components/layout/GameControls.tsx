import { motion } from 'framer-motion'
import { initAudio } from '../../utils/pixelSound'
import { useWorld } from '../../context/WorldContext'

export function GameControls() {
  const { timeOfDay, toggleTimeOfDay, soundEnabled, toggleSound, worldLoaded, playSound } = useWorld()

  if (!worldLoaded) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed right-3 top-3 z-50 flex gap-2 sm:right-5 sm:top-5"
    >
      <button
        onClick={toggleTimeOfDay}
        title={timeOfDay === 'day' ? 'Switch to night' : 'Switch to day'}
        className="mc-slot flex h-11 w-11 items-center justify-center text-xl hover:brightness-110 sm:h-12 sm:w-12"
      >
        {timeOfDay === 'day' ? '🌙' : '☀️'}
      </button>
      <button
        onClick={() => {
          if (soundEnabled) playSound('click')
          else initAudio()
          toggleSound()
        }}
        title={soundEnabled ? 'Mute sounds' : 'Enable sounds'}
        className="mc-slot flex h-11 w-11 items-center justify-center text-xl hover:brightness-110 sm:h-12 sm:w-12"
      >
        {soundEnabled ? '🔊' : '🔇'}
      </button>
    </motion.div>
  )
}
