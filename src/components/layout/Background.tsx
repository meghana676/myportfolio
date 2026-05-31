import { useWorld } from '../../context/WorldContext'

export function Background() {
  const { timeOfDay, worldLoaded } = useWorld()
  const isNight = timeOfDay === 'night'

  if (!worldLoaded) {
    return <div className="pointer-events-none fixed inset-0 -z-10 bg-mc-bedrock" />
  }

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className={`absolute inset-0 transition-all duration-1000 ${
          isNight
            ? 'bg-gradient-to-b from-[#0a0a2e] via-[#1a1a4e] to-[#2a2a6e]'
            : 'bg-gradient-to-b from-mc-skyLight via-mc-sky to-mc-skyDark'
        }`}
      />

      {isNight ? (
        <div className="absolute right-[15%] top-[10%] h-14 w-14 animate-bob bg-[#E8E8E8] shadow-[4px_4px_0_#888]" />
      ) : (
        <div className="absolute right-[12%] top-[8%] h-16 w-16 animate-bob bg-mc-gold shadow-[4px_4px_0_#C8A020,inset_-4px_-4px_0_#FFD70088]" />
      )}

      {/* Clouds */}
      {[15, 45, 70].map((top, i) => (
        <div
          key={i}
          className="absolute animate-cloud-drift opacity-90"
          style={{ top: `${top}%`, animationDelay: `${i * 12}s`, animationDuration: `${35 + i * 8}s` }}
        >
          <div className="flex gap-0">
            <div className="h-6 w-10 bg-white shadow-[2px_2px_0_#ccc]" />
            <div className="-mt-2 h-8 w-14 bg-white shadow-[2px_2px_0_#ccc]" />
            <div className="h-6 w-8 bg-white shadow-[2px_2px_0_#ccc]" />
          </div>
        </div>
      ))}

      {/* Floating blocks */}
      {[
        { left: '8%', top: '55%', color: 'bg-mc-grass', delay: '0s' },
        { left: '88%', top: '45%', color: 'bg-mc-dirt', delay: '1s' },
        { left: '92%', top: '65%', color: 'bg-mc-stone', delay: '2s' },
        { left: '5%', top: '72%', color: 'bg-mc-wood', delay: '0.5s' },
      ].map((block, i) => (
        <div
          key={i}
          className={`absolute h-8 w-8 animate-float ${block.color}`}
          style={{
            left: block.left,
            top: block.top,
            animationDelay: block.delay,
            boxShadow: 'inset 2px 2px 0 rgba(255,255,255,0.3), inset -2px -2px 0 rgba(0,0,0,0.3)',
          }}
        />
      ))}

      {/* Grass ground */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-grass bg-block" />
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-dirt bg-block opacity-80" style={{ transform: 'translateY(50%)' }} />

      {/* Pixel overlay */}
      <div className="absolute inset-0 pixel-grid opacity-30" />
    </div>
  )
}
