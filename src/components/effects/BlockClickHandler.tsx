import { useEffect } from 'react'
import { useWorld } from '../../context/WorldContext'

const BLOCK_COLORS = ['#7CBD3A', '#866043', '#7F7F7F', '#A06020', '#4AEDD9', '#FFD700']

export function BlockClickHandler() {
  const { worldLoaded, spawnParticles } = useWorld()

  useEffect(() => {
    if (!worldLoaded) return

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (!target.closest('button, a, .mc-slot, .mc-btn, input, textarea')) return
      const color = BLOCK_COLORS[Math.floor(Math.random() * BLOCK_COLORS.length)]!
      spawnParticles(e.clientX, e.clientY, color)
    }

    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [worldLoaded, spawnParticles])

  return null
}
