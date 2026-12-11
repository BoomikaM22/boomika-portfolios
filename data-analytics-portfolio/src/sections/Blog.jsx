import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Calendar, Clock, X } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import { articles } from '../data/portfolioData'

export default function Blog({ limit = 3 }) {
  const [activeArticle, setActiveArticle] = useState(null)
  const items = limit ? articles.slice(0, limit) : articles

  return (
    <section id="blog" className="section-padding" style={{ background: 'var(--color-surface)' }}>
      <div className="section-container">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12">
          <SectionHeader
            label="Engineering Notes"
            title="Technical Highlights"
            subtitle="Deep dives into architecture choices, modeling pipelines, and analytical workflows."
            className="mb-0"
          />
          <Link
            to="/blog"
            className="flex items-center gap-2 text-sm font-medium flex-shrink-0 transition-all duration-200 group"
            style={{ color: 'var(--color-primary)' }}
          >
            All Notes
            <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((art, idx) => (
            <motion.article
              key={art.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              onClick={() => setActiveArticle(art)}
              className="card p-5 flex flex-col gap-3 group cursor-pointer transition-all duration-300 hover:translate-y-[-2px]"
            >
              <div className="flex items-center justify-between">
                <span
                  className="inline-block px-2.5 py-0.5 rounded-md text-xs font-semibold"
                  style={{
                    background: 'rgba(var(--color-primary-rgb), 0.1)',
                    color: 'var(--color-primary-light)',
                    border: '1px solid rgba(var(--color-primary-rgb), 0.2)',
                  }}
                >
                  {art.category}
                </span>
                <span className="flex items-center gap-1 text-xs" style={{ color: 'var(--color-text-muted)' }}>
                  <Clock size={11} />
                  {art.readTime}
                </span>
              </div>

              <h3 className="text-base font-display font-bold leading-snug" style={{ color: 'var(--color-text)' }}>
                {art.title}
              </h3>
              <p className="text-sm leading-relaxed flex-1" style={{ color: 'var(--color-text-secondary)' }}>
                {art.description}
              </p>

              <div
                className="flex items-center justify-between pt-3"
                style={{ borderTop: '1px solid var(--color-border)' }}
              >
                <span className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--color-text-muted)' }}>
                  <Calendar size={11} />
                  {art.date}
                </span>
                <span
                  className="flex items-center gap-1 text-xs font-medium group/link"
                  style={{ color: 'var(--color-primary)' }}
                >
                  Read note
                  <ArrowRight
                    size={12}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeArticle && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0"
              style={{ background: 'rgba(0,0,0,0.72)', backdropFilter: 'blur(6px)' }}
              onClick={() => setActiveArticle(null)}
            />
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              className="relative z-10 w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border p-6 sm:p-8"
              style={{
                background: 'var(--color-surface)',
                borderColor: 'var(--color-border-hover)',
              }}
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <span className="tag mb-2">{activeArticle.category}</span>
                  <h3 className="text-xl sm:text-2xl font-display font-bold">{activeArticle.title}</h3>
                  <p className="text-xs mt-1.5" style={{ color: 'var(--color-text-muted)' }}>
                    {activeArticle.readTime} · {activeArticle.date}
                  </p>
                </div>
                <button
                  onClick={() => setActiveArticle(null)}
                  className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ border: '1px solid var(--color-border)' }}
                  aria-label="Close article"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-4">
                {activeArticle.content.map((para, i) => (
                  <p key={i} className="text-sm sm:text-base leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 mt-6 pt-5 border-t" style={{ borderColor: 'var(--color-border)' }}>
                {activeArticle.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
