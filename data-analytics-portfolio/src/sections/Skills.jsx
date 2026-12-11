import { motion } from 'framer-motion'
import SectionHeader from '../components/SectionHeader'
import { skillGroups } from '../data/portfolioData'

export default function Skills() {
  return (
    <section id="skills" className="section-padding" style={{ background: 'var(--color-surface)' }}>
      <div className="section-container">
        <SectionHeader
          label="Stack"
          title="Skills &amp; Technologies"
          subtitle="Languages, frameworks, ML libraries, and tools I work with to build and analyze."
          align="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group, gIdx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: gIdx * 0.06 }}
              className="card p-5 transition-all duration-300 hover:translate-y-[-2px]"
            >
              <div className="flex items-center gap-2 mb-4">
                <span
                  className="inline-block px-2.5 py-1 rounded-md text-xs font-semibold"
                  style={{
                    background: group.accentBg,
                    color: group.accentColor,
                    border: `1px solid ${group.accentBorder}`,
                  }}
                >
                  {group.category}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, sIdx) => (
                  <motion.span
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.92 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: gIdx * 0.04 + sIdx * 0.025 }}
                    className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 cursor-default"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-text-secondary)',
                    }}
                  >
                    {skill.name}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
