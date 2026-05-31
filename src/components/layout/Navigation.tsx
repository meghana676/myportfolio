import { motion } from 'framer-motion'
import { navItems } from '../../data/portfolio'
import { useScrollNavContext } from '../../context/ScrollNavContext'
import { useWorld } from '../../context/WorldContext'

export function Navigation() {
  const { navigateToSection, activeSection } = useScrollNavContext()
  const { playSound, worldLoaded } = useWorld()

  if (!worldLoaded) return null

  return (
    <motion.nav
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3, type: 'spring', stiffness: 120 }}
      className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 sm:bottom-6"
    >
      <div className="mc-panel-dark flex items-center gap-1 px-2 py-2 sm:gap-2 sm:px-3">
        {navItems.map((item) => {
          const isActive = activeSection === item.id
          return (
            <button
              key={item.id}
              onClick={() => {
                playSound('navigate')
                navigateToSection(item.id)
              }}
              title={item.label}
              className={`group relative flex h-12 w-12 flex-col items-center justify-center transition-all sm:h-14 sm:w-14 ${
                isActive ? 'mc-slot-active scale-110' : 'mc-slot hover:brightness-110'
              }`}
            >
              <span className="text-lg sm:text-xl">{item.icon}</span>
              <span className="mt-0.5 hidden font-pixel text-[6px] text-mc-textDark sm:block">
                {item.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="hotbar-select"
                  className="absolute -inset-1 border-2 border-mc-gold"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          )
        })}
      </div>
    </motion.nav>
  )
}
