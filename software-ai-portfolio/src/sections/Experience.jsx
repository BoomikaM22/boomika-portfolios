import { motion } from 'framer-motion'
import { Calendar, MapPin } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import { experiences } from '../data/portfolioData'

export default function Experience() {
  return (
    <section id="experience" className="section-padding" style={{ background: 'var(--color-bg)' }}>
      <div className="section-container">
        <SectionHeader
          label="Career"
          title="Experience"
          subtitle="Hands-on internship experience building real-world software, analytics, and web interfaces."
        />

        <div className="relative max-w-3xl mx-auto">
          <div
            className="absolute left-3 md:left-5 top-0 bottom-0 w-px"
            style={{
              background:
                'linear-gradient(to bottom, transparent, var(--color-border) 10%, var(--color-border) 90%, transparent)',
            }}
          />

          <div className="space-y-10">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative pl-12 md:pl-16"
              >
                <div
                  className="absolute left-0.5 md:left-2.5 top-1.5 w-5 h-5 rounded-full border-2 flex items-center justify-center"
                  style={{
                    background: exp.current ? 'var(--color-primary)' : 'var(--color-surface)',
                    borderColor: exp.current ? 'var(--color-primary)' : 'var(--color-border)',
                    boxShadow: exp.current ? '0 0 16px rgba(var(--color-primary-rgb), 0.5)' : 'none',
                  }}
                >
                  {exp.current && <div className="w-2 h-2 rounded-full bg-white" />}
                </div>

                <div
                  className="card p-6 md:p-8 transition-all duration-300"
                  style={{
                    borderColor: exp.current
                      ? 'rgba(var(--color-primary-rgb), 0.28)'
                      : 'var(--color-border)',
                  }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="text-lg font-display font-bold" style={{ color: 'var(--color-text)' }}>
                          {exp.role}
                        </h3>
                        {exp.current && (
                          <span className="badge text-[10px] py-0.5 px-2.5">Latest</span>
                        )}
                      </div>
                      <p className="font-semibold text-base" style={{ color: 'var(--color-primary)' }}>
                        {exp.company}
                      </p>
                    </div>

                    <div
                      className="flex flex-col sm:items-end gap-1 text-xs"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      <span className="flex items-center gap-1.5">
                        <Calendar size={12} />
                        {exp.duration}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin size={12} />
                        {exp.location}
                      </span>
                      <span
                        className="px-2 py-0.5 rounded-md text-xs w-fit"
                        style={{
                          background: 'rgba(var(--color-primary-rgb), 0.1)',
                          color: 'var(--color-primary-light)',
                          border: '1px solid rgba(var(--color-primary-rgb), 0.2)',
                        }}
                      >
                        {exp.type}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--color-text-secondary)' }}>
                    {exp.description}
                  </p>

                  <ul className="space-y-2 mb-5">
                    {exp.highlights.map((h, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm"
                        style={{ color: 'var(--color-text-secondary)' }}
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-2"
                          style={{ background: 'var(--color-primary)' }}
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
