import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { personalInfo } from '../../data/portfolio'
import { SectionWrapper } from '../ui/SectionWrapper'
import { PixelCard } from '../ui/PixelCard'

interface GitHubStats {
  publicRepos: number
  followers: number
  following: number
}

const mockRepos = [
  { name: 'MindMirror', language: 'Python', stars: 12, desc: 'AI-powered emotion detection journaling' },
  { name: 'TravelAdvisor', language: 'JavaScript', stars: 8, desc: 'Interactive travel recommendation app' },
  { name: 'portfolio', language: 'TypeScript', stars: 5, desc: 'Pixel-crafted developer portfolio' },
]

const langColors: Record<string, string> = {
  Python: '#3572A5',
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
}

export function GitHubDashboard() {
  const [stats, setStats] = useState<GitHubStats>({ publicRepos: 0, followers: 0, following: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`https://api.github.com/users/${personalInfo.githubUsername}`)
      .then((r) => r.json())
      .then((data) => {
        setStats({
          publicRepos: data.public_repos ?? 0,
          followers: data.followers ?? 0,
          following: data.following ?? 0,
        })
      })
      .catch(() => setStats({ publicRepos: 5, followers: 10, following: 15 }))
      .finally(() => setLoading(false))
  }, [])

  const statCards = [
    { label: 'Chests', value: loading ? '...' : stats.publicRepos, icon: '📦' },
    { label: 'Allies', value: loading ? '...' : stats.followers, icon: '👥' },
    { label: 'Following', value: loading ? '...' : stats.following, icon: '🔗' },
  ]

  return (
    <SectionWrapper id="github" subtitle="Command Block" title="GitHub">
      <div className="mx-auto max-w-5xl">
        {/* Command block terminal */}
        <PixelCard variant="panel" className="mb-6 bg-mc-bedrock font-body text-xl text-mc-emerald">
          <p className="font-pixel text-[8px] text-mc-gold sm:text-[10px]">⚡ COMMAND BLOCK ⚡</p>
          <p className="mt-3">
            <span className="text-mc-diamond">/execute</span> as{' '}
            <span className="text-white">{personalInfo.githubUsername}</span>
          </p>
          <p className="mt-1 text-white/80">
            run git status → branch <span className="text-mc-gold">main</span> ✓
          </p>
        </PixelCard>

        {/* Stats */}
        <div className="mb-6 grid grid-cols-3 gap-3">
          {statCards.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="mc-slot flex flex-col items-center p-4 text-center"
            >
              <span className="text-2xl">{stat.icon}</span>
              <p className="mt-1 font-pixel text-sm text-white">{stat.value}</p>
              <p className="font-body text-lg text-white/70">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Repo chest rows */}
        <div className="space-y-3">
          {mockRepos.map((repo, i) => (
            <motion.a
              key={repo.name}
              href={`${personalInfo.github}/${repo.name}`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ x: 4 }}
              className="mc-panel flex items-center gap-4 p-4 no-underline transition-all hover:brightness-105"
            >
              <div className="mc-slot flex h-14 w-14 shrink-0 items-center justify-center text-2xl">
                📜
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-pixel text-[10px] text-mc-diamond sm:text-xs">{repo.name}</span>
                  <span className="font-body text-lg text-mc-gold">★ {repo.stars}</span>
                </div>
                <p className="font-body text-lg text-mc-textDark">{repo.desc}</p>
                <div className="mt-1 flex items-center gap-2">
                  <span
                    className="h-3 w-3"
                    style={{ backgroundColor: langColors[repo.language] ?? '#888' }}
                  />
                  <span className="font-body text-base text-mc-stoneDark">{repo.language}</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mc-btn mc-btn-gold inline-block px-8 py-3 no-underline"
          >
            💎 Open World (GitHub)
          </a>
        </div>
      </div>
    </SectionWrapper>
  )
}
