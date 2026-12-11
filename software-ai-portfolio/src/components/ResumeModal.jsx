import { AnimatePresence, motion } from 'framer-motion'
import { X, Printer, Mail, Phone, MapPin, Award, GraduationCap, Briefcase, FolderGit2 } from 'lucide-react'
import {
  profile,
  experiences,
  educationList,
  certifications,
  skillGroups,
  projects,
} from '../data/portfolioData'

export default function ResumeModal({ open, onClose }) {
  if (!open) return null

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 no-print"
          style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(6px)' }}
          onClick={onClose}
        />

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border p-6 sm:p-10"
          style={{
            background: 'var(--color-surface)',
            borderColor: 'var(--color-border-hover)',
            boxShadow: '0 25px 80px rgba(0,0,0,0.6)',
          }}
        >
          <div
            className="no-print flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b"
            style={{ borderColor: 'var(--color-border)' }}
          >
            <div>
              <span className="section-label mb-1">Resume Preview</span>
              <h3 className="text-xl font-display font-bold">
                {profile.name} — {profile.title}
              </h3>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                onClick={() => window.print()}
                className="btn btn-primary text-sm px-4 py-2"
              >
                <Printer size={15} />
                Print / Save PDF
              </button>
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{ border: '1px solid var(--color-border)', color: 'var(--color-text-secondary)' }}
                aria-label="Close resume preview"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          <div className="space-y-7 text-sm">
            <div className="pb-5 border-b" style={{ borderColor: 'var(--color-border)' }}>
              <h2 className="text-2xl sm:text-3xl font-display font-bold mb-2">{profile.name}</h2>
              <p className="text-sm font-medium mb-3" style={{ color: 'var(--color-primary-light)' }}>
                {profile.title}
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                <span className="flex items-center gap-1.5">
                  <Mail size={12} style={{ color: 'var(--color-primary)' }} />
                  {profile.email}
                </span>
                <span className="flex items-center gap-1.5">
                  <Phone size={12} style={{ color: 'var(--color-primary)' }} />
                  {profile.phone}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin size={12} style={{ color: 'var(--color-primary)' }} />
                  {profile.location}
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                {profile.resumeSummary}
              </p>
            </div>

            <div>
              <h4 className="flex items-center gap-2 text-xs uppercase tracking-widest font-semibold mb-3" style={{ color: 'var(--color-primary)' }}>
                <Briefcase size={14} /> Experience
              </h4>
              <div className="space-y-4">
                {experiences.map((exp) => (
                  <div key={exp.id} className="p-4 rounded-xl" style={{ background: 'var(--color-bg)', border: '1px solid var(--color-border)' }}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                      <span className="font-semibold text-base" style={{ color: 'var(--color-text)' }}>
                        {exp.role} · <span style={{ color: 'var(--color-primary-light)' }}>{exp.company}</span>
                      </span>
                      <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                        {exp.duration}
                      </span>
                    </div>
                    <ul className="space-y-1 mt-2">
                      {exp.highlights.map((h, i) => (
                        <li key={i} className="text-xs leading-relaxed flex items-start gap-2" style={{ color: 'var(--color-text-secondary)' }}>
                          <span className="w-1 h-1 rounded-full mt-1.5 flex-shrink-0" style={{ background: 'var(--color-primary)' }} />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="flex items-center gap-2 text-xs uppercase tracking-widest font-semibold mb-3" style={{ color: 'var(--color-primary)' }}>
                <FolderGit2 size={14} /> Key Projects
              </h4>
              <div className="space-y-3">
                {projects.map((p) => (
                  <div key={p.id} className="p-4 rounded-xl" style={{ background: 'var(--color-bg)', border: '1px solid var(--color-border)' }}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                      <span className="font-semibold" style={{ color: 'var(--color-text)' }}>{p.title}</span>
                      <span className="text-xs" style={{ color: 'var(--color-primary-light)' }}>{p.category}</span>
                    </div>
                    <p className="text-xs leading-relaxed mb-2" style={{ color: 'var(--color-text-secondary)' }}>
                      {p.shortDescription}
                    </p>
                    <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                      Technologies: {p.technologies.join(', ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <h4 className="flex items-center gap-2 text-xs uppercase tracking-widest font-semibold mb-3" style={{ color: 'var(--color-primary)' }}>
                  <GraduationCap size={14} /> Education
                </h4>
                <div className="space-y-3">
                  {educationList.map((edu) => (
                    <div key={edu.id} className="p-3.5 rounded-xl" style={{ background: 'var(--color-bg)', border: '1px solid var(--color-border)' }}>
                      <p className="font-semibold text-xs sm:text-sm" style={{ color: 'var(--color-text)' }}>
                        {edu.degree} ({edu.shortCode})
                      </p>
                      <p className="text-xs mt-0.5" style={{ color: 'var(--color-primary-light)' }}>
                        {edu.institution}
                      </p>
                      <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                        {edu.duration}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="flex items-center gap-2 text-xs uppercase tracking-widest font-semibold mb-3" style={{ color: 'var(--color-primary)' }}>
                  <Award size={14} /> Certifications
                </h4>
                <div className="space-y-3">
                  {certifications.map((cert) => (
                    <div key={cert.id} className="p-3.5 rounded-xl" style={{ background: 'var(--color-bg)', border: '1px solid var(--color-border)' }}>
                      <p className="font-semibold text-xs sm:text-sm" style={{ color: 'var(--color-text)' }}>
                        {cert.title}
                      </p>
                      <p className="text-xs mt-0.5" style={{ color: 'var(--color-primary-light)' }}>
                        {cert.issuer}
                      </p>
                      {cert.date && (
                        <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                          {cert.date}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-xs uppercase tracking-widest font-semibold mb-3" style={{ color: 'var(--color-primary)' }}>
                Technical Skills
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {skillGroups.map((g) => (
                  <div key={g.category} className="p-3 rounded-xl" style={{ background: 'var(--color-bg)', border: '1px solid var(--color-border)' }}>
                    <span className="text-xs font-semibold block mb-1" style={{ color: 'var(--color-text)' }}>
                      {g.category}
                    </span>
                    <span className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                      {g.skills.map((s) => s.name).join(', ')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
