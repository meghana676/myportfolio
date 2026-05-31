import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { personalInfo } from '../../data/portfolio'
import { SectionWrapper } from '../ui/SectionWrapper'
import { PixelCard } from '../ui/PixelCard'

export function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`)
    const body = encodeURIComponent(`From: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)
    window.open(`mailto:${personalInfo.email}?subject=${subject}&body=${body}`, '_blank')
  }

  const links = [
    { label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}`, icon: '📧' },
    { label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}`, icon: '📱' },
    { label: 'LinkedIn', value: 'Connect', href: personalInfo.linkedin, icon: '💼' },
    { label: 'GitHub', value: `@${personalInfo.githubUsername}`, href: personalInfo.github, icon: '💎' },
  ]

  return (
    <SectionWrapper id="contact" subtitle="Sign Post" title="Contact">
      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-2">
        <div>
          <PixelCard variant="sign" className="mb-6">
            <p className="font-body text-2xl leading-relaxed mc-text">
              Ready to team up on AI-powered builds, full-stack worlds, or research quests?
              Place a sign and let's craft something epic.
            </p>
          </PixelCard>

          <div className="space-y-3">
            {links.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.label === 'Email' || link.label === 'Phone' ? undefined : '_blank'}
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ x: 6 }}
                className="mc-panel flex items-center gap-4 p-3 no-underline transition-all hover:brightness-105"
              >
                <div className="mc-slot flex h-12 w-12 items-center justify-center text-xl">
                  {link.icon}
                </div>
                <div>
                  <p className="font-pixel text-[8px] text-mc-stoneDark">{link.label}</p>
                  <p className="font-body text-xl text-mc-bedrock">{link.value}</p>
                </div>
              </motion.a>
            ))}
          </div>

          <div className="mt-4 mc-slot px-4 py-3 text-center">
            <p className="font-body text-xl text-white">📍 {personalInfo.location}</p>
          </div>
        </div>

        <PixelCard variant="panel">
          {submitted ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center py-10 text-center"
            >
              <span className="mb-4 text-5xl">🎆</span>
              <h3 className="font-pixel text-sm text-mc-emerald">Message Sent!</h3>
              <p className="mt-2 font-body text-xl text-mc-textDark">Check your email client.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="font-pixel text-[8px] text-mc-stoneDark sm:text-[10px]">✎ WRITE ON SIGN</p>
              {(['name', 'email'] as const).map((field) => (
                <div key={field}>
                  <label className="mb-1 block font-body text-lg capitalize text-mc-bedrock">{field}</label>
                  <input
                    type={field === 'email' ? 'email' : 'text'}
                    required
                    value={form[field]}
                    onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                    className="w-full border-4 border-mc-guiDarker bg-mc-gui px-3 py-2 font-body text-xl text-mc-bedrock outline-none focus:border-mc-grass"
                    placeholder={field === 'name' ? 'Steve' : 'you@craft.net'}
                  />
                </div>
              ))}
              <div>
                <label className="mb-1 block font-body text-lg text-mc-bedrock">Message</label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full resize-none border-4 border-mc-guiDarker bg-mc-gui px-3 py-2 font-body text-xl text-mc-bedrock outline-none focus:border-mc-grass"
                  placeholder="Let's build together..."
                />
              </div>
              <button type="submit" className="mc-btn w-full py-3">
                Send Pigeon 📫
              </button>
            </form>
          )}
        </PixelCard>
      </div>
    </SectionWrapper>
  )
}
