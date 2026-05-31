import { WorldProvider } from './context/WorldContext'
import { ScrollNavProvider } from './context/ScrollNavContext'
import { Background } from './components/layout/Background'
import { Navigation } from './components/layout/Navigation'
import { GameControls } from './components/layout/GameControls'
import { WorldLoader } from './components/effects/WorldLoader'
import { BlockClickHandler } from './components/effects/BlockClickHandler'
import { Hero } from './components/sections/Hero'
import { Projects } from './components/sections/Projects'
import { Skills } from './components/sections/Skills'
import { Experience } from './components/sections/Experience'
import { GitHubDashboard } from './components/sections/GitHubDashboard'
import { Contact } from './components/sections/Contact'
import { Education } from './components/sections/Education'
import { personalInfo } from './data/portfolio'

function App() {
  return (
    <WorldProvider>
      <WorldLoader />
      <BlockClickHandler />
      <ScrollNavProvider>
        <Background />
        <GameControls />
        <Navigation />
        <main>
          <Hero />
          <Projects />
          <Skills />
          <Experience />
          <GitHubDashboard />
          <Education />
          <Contact />
        </main>
        <footer className="border-t-4 border-mc-grassDark bg-grass bg-block px-4 py-6 text-center">
          <p className="font-pixel text-[8px] text-white mc-text sm:text-[10px]">
            © {new Date().getFullYear()} {personalInfo.name}
          </p>
          <p className="mt-2 font-body text-lg text-white/80">
            Built block by block · React + Framer Motion + GSAP
          </p>
        </footer>
      </ScrollNavProvider>
    </WorldProvider>
  )
}

export default App
