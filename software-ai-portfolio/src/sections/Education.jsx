import { motion } from 'framer-motion'
import { Award, BookOpen, Calendar, GraduationCap, MapPin } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import { educationList, certifications } from '../data/portfolioData'

export default function Education() {
  return (
    <section id="education" className="section-padding" style={{ background: 'var(--color-bg)' }}>
      <div className="section-container">
        <SectionHeader
          label="Background"
          title="Education &amp; Certifications"
          subtitle="Academic foundation in Computer Applications alongside verified AI and cloud credentials."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          {educationList.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="card p-6 md:p-8 flex flex-col"
            >
              <div className="flex items-start gap-4 mb-5">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: 'rgba(var(--color-primary-rgb), 0.1)',
                    border: '1px solid rgba(var(--color-primary-rgb), 0.22)',
                  }}
                >
                  <GraduationCap size={22} style={{ color: 'var(--color-primary)' }} />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-display font-bold" style={{ color: 'var(--color-text)' }}>
                      {edu.degree}
                    </h3>
                    <span className="tag">{edu.shortCode}</span>
                  </div>
                  <p className="text-sm font-medium mt-0.5" style={{ color: 'var(--color-primary)' }}>
                    {edu.field}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5 text-sm">
                <span className="font-medium" style={{ color: 'var(--color-text)' }}>
                  {edu.institution}
                </span>
                <div className="flex flex-col items-start sm:items-end text-xs gap-1" style={{ color: 'var(--color-text-muted)' }}>
                  <span className="flex items-center gap-1.5">
                    <MapPin size={12} /> {edu.location}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar size={12} /> {edu.duration}
                  </span>
                </div>
              </div>

              <div className="pt-5 mt-auto" style={{ borderTop: '1px solid var(--color-border)' }}>
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen size={14} style={{ color: 'var(--color-primary)' }} />
                  <span
                    className="text-xs font-semibold uppercase tracking-widest"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    Focus Areas
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {edu.coursework.map((cw) => (
                    <span key={cw} className="tag">
                      {cw}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="card p-6 flex items-start gap-4"
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: 'rgba(var(--color-primary-rgb), 0.1)',
                  border: '1px solid rgba(var(--color-primary-rgb), 0.22)',
                }}
              >
                <Award size={20} style={{ color: 'var(--color-primary)' }} />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-primary-light)' }}>
                    {cert.issuer}
                  </span>
                  {cert.date && (
                    <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                      {cert.date}
                    </span>
                  )}
                </div>
                <h4 className="text-base font-display font-bold mb-1" style={{ color: 'var(--color-text)' }}>
                  {cert.title}
                </h4>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                  {cert.focus}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
