import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { initAudio, playPixelSound } from '../utils/pixelSound'

type TimeOfDay = 'day' | 'night'

interface WorldContextValue {
  timeOfDay: TimeOfDay
  toggleTimeOfDay: () => void
  soundEnabled: boolean
  toggleSound: () => void
  worldLoaded: boolean
  enterWorld: () => void
  playSound: (id: Parameters<typeof playPixelSound>[0]) => void
  spawnParticles: (x: number, y: number, color?: string) => void
}

const WorldContext = createContext<WorldContextValue | null>(null)

export function WorldProvider({ children }: { children: ReactNode }) {
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>('day')
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [worldLoaded, setWorldLoaded] = useState(false)
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; color: string }[]>([])

  const playSound = useCallback(
    (id: Parameters<typeof playPixelSound>[0]) => {
      if (!soundEnabled || !worldLoaded) return
      playPixelSound(id)
    },
    [soundEnabled, worldLoaded],
  )

  const spawnParticles = useCallback((x: number, y: number, color = '#7CBD3A') => {
    const id = Date.now() + Math.random()
    setParticles((p) => [...p.slice(-20), { id, x, y, color }])
    setTimeout(() => setParticles((p) => p.filter((part) => part.id !== id)), 700)
  }, [])

  const toggleTimeOfDay = useCallback(() => {
    setTimeOfDay((t) => (t === 'day' ? 'night' : 'day'))
    playSound('toggle')
  }, [playSound])

  const toggleSound = useCallback(() => setSoundEnabled((s) => !s), [])

  const enterWorld = useCallback(() => {
    initAudio()
    setWorldLoaded(true)
    playPixelSound('enter')
  }, [])

  const value = useMemo(
    () => ({
      timeOfDay,
      toggleTimeOfDay,
      soundEnabled,
      toggleSound,
      worldLoaded,
      enterWorld,
      playSound,
      spawnParticles,
    }),
    [timeOfDay, toggleTimeOfDay, soundEnabled, toggleSound, worldLoaded, enterWorld, playSound, spawnParticles],
  )

  return (
    <WorldContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed inset-0 z-[100] overflow-hidden">
        {particles.map((p) => (
          <span
            key={p.id}
            className="particle-block absolute h-2 w-2"
            style={{
              left: p.x,
              top: p.y,
              backgroundColor: p.color,
              animation: 'block-break 0.65s steps(4) forwards',
              ['--dx' as string]: `${(Math.random() - 0.5) * 60}px`,
              ['--dy' as string]: `${-20 - Math.random() * 40}px`,
            }}
          />
        ))}
      </div>
    </WorldContext.Provider>
  )
}

export function useWorld() {
  const ctx = useContext(WorldContext)
  if (!ctx) throw new Error('useWorld must be used within WorldProvider')
  return ctx
}
