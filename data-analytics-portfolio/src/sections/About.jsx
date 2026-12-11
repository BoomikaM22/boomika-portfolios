import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import { AboutVisual } from '../components/Visuals'
import { profile } from '../data/portfolioData'

export default function About({ showMoreButton = true }) {
  return (
    <section id="about" className="section-padding" style={{ background: 'var(--color-surface)' }}>
      <div className="section-container">
        <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-16">
          <motion.div
            className="flex-shrink-0 w-full lg:w-auto"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <div
              className="relative w-full max-w-sm mx-auto lg:mx-0 lg:w-72 xl:w-80 aspect-[4/5] rounded-2xl overflow-hidden"
              style={{ border: '1px solid var(--color-border)' }}
            >
              <AboutVisual />
            </div>
          </motion.div>

          <div className="flex-1">
            <SectionHeader label="About Me" title="Who I Am" />

            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <p className="text-base leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                {profile.longBio}
              </p>

              <blockquote
                className="pl-4 my-6 italic text-base"
                style={{
                  borderLeft: '3px solid var(--color-primary)',
                  color: 'var(--color-text)',
                }}
              >
                &ldquo;{profile.philosophy}&rdquo;
              </blockquote>

              <div className="flex flex-wrap gap-2.5 pt-2">
                {profile.coreHighlights.map((item) => (
                  <span key={item} className="tag">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-10 pt-8"
              style={{ borderTop: '1px solid var(--color-border)' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {profile.stats.map(({ value, label }, idx) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 + 0.2 }}
                  className="text-center lg:text-left"
                >
                  <p className="text-3xl font-display font-bold gradient-text">{value}</p>
                  <p className="text-sm mt-1" style={{ color: 'var(--color-text-muted)' }}>
                    {label}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            {showMoreButton && (
              <motion.div
                className="mt-8"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <Link to="/about" className="btn btn-outline inline-flex">
                  More About Me
                  <ArrowRight size={16} />
                </Link>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
