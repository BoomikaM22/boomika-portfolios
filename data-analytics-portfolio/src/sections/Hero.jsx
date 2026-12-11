import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { profile } from '../data/portfolioData'
import { HeroVisual } from '../components/Visuals'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
}

const socials = [
  { icon: Github, href: profile.github, label: 'GitHub' },
  { icon: Linkedin, href: profile.linkedin, label: 'LinkedIn' },
  { icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
]

export default function Hero({ onOpenResume }) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden grid-bg"
      style={{ paddingTop: '4rem' }}
    >
      <div
        className="hero-dot w-[500px] h-[500px] top-[-100px] left-[-150px]"
        style={{ background: 'rgba(var(--color-primary-rgb), 0.09)' }}
      />
      <div
        className="hero-dot w-[400px] h-[400px] bottom-[-50px] right-[-100px]"
        style={{ background: 'rgba(165, 243, 252, 0.05)' }}
      />

      <div className="section-container relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-14 lg:gap-16 py-16 lg:py-24">
          <motion.div
            className="flex-1 max-w-xl"
            variants={container}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={fadeUp} className="mb-7">
              <span className="badge">
                <span className="badge-dot" />
                {profile.availability}
              </span>
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="text-base font-medium mb-2"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              Hi, I&apos;m
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="text-5xl sm:text-6xl md:text-7xl font-display font-bold mb-4"
              style={{ color: 'var(--color-text)' }}
            >
              {profile.firstName}{' '}
              <span className="gradient-text">{profile.lastName}</span>
            </motion.h1>

            <motion.h2
              variants={fadeUp}
              className="text-xl sm:text-2xl font-medium mb-6 leading-snug"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              {profile.title} —{' '}
              <span style={{ color: 'var(--color-text)' }}>{profile.tagline}</span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="text-base leading-relaxed mb-8 max-w-lg"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              {profile.shortBio}
            </motion.p>

            <motion.div variants={fadeUp} className="flex items-center gap-2 mb-8">
              <MapPin size={14} style={{ color: 'var(--color-primary)' }} />
              <span className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                {profile.location}
              </span>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-3 mb-10">
              <Link to="/projects" id="hero-view-work" className="btn btn-primary">
                View My Work
                <ArrowRight size={16} />
              </Link>
              <button
                type="button"
                onClick={onOpenResume}
                id="hero-download-resume"
                className="btn btn-outline"
              >
                <Download size={16} />
                View / Download Resume
              </button>
            </motion.div>

            <motion.div variants={fadeUp} className="flex items-center gap-3">
              <span className="text-xs font-medium mr-1" style={{ color: 'var(--color-text-muted)' }}>
                Find me on
              </span>
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center rounded-lg transition-all duration-200 hover:text-white"
                  style={{
                    border: '1px solid var(--color-border)',
                    color: 'var(--color-text-secondary)',
                  }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className="relative flex-shrink-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div
              className="absolute inset-[-20px] rounded-full border opacity-15 animate-pulse-slow pointer-events-none"
              style={{ borderColor: 'var(--color-primary)' }}
            />

            <div
              className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-[360px] lg:h-[360px] rounded-2xl overflow-hidden"
              style={{ border: '1px solid var(--color-border-hover)' }}
            >
              <HeroVisual />
            </div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:block absolute -left-6 top-8 glass rounded-xl px-4 py-3 shadow-xl"
            >
              <p className="text-xl font-display font-bold" style={{ color: 'var(--color-text)' }}>
                {profile.heroFloatingCards[0].value}
              </p>
              <p className="text-xs font-medium" style={{ color: 'var(--color-text-secondary)' }}>
                {profile.heroFloatingCards[0].label}
              </p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
              className="hidden sm:block absolute -right-6 bottom-12 glass rounded-xl px-4 py-3 shadow-xl"
            >
              <p className="text-xl font-display font-bold" style={{ color: 'var(--color-text)' }}>
                {profile.heroFloatingCards[1].value}
              </p>
              <p className="text-xs font-medium" style={{ color: 'var(--color-text-secondary)' }}>
                {profile.heroFloatingCards[1].label}
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
