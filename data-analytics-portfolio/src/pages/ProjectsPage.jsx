import { useState, useMemo } from 'react'
import SectionHeader from '../components/SectionHeader'
import ProjectCard from '../sections/ProjectCard'
import { projects } from '../data/portfolioData'

export default function ProjectsPage() {
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((p) => p.category)))],
    []
  )
  const [selected, setSelected] = useState('All')

  const filtered =
    selected === 'All' ? projects : projects.filter((p) => p.category === selected)

  return (
    <div className="pt-24" style={{ background: 'var(--color-bg)' }}>
      <section className="section-padding">
        <div className="section-container">
          <SectionHeader
            label="Portfolio"
            title="All Projects"
            subtitle="Detailed case studies across machine learning, generative AI, analytics, and web development."
          />

          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => {
              const active = selected === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelected(cat)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-200"
                  style={{
                    background: active ? 'var(--color-primary)' : 'var(--color-surface)',
                    color: active ? '#fff' : 'var(--color-text-secondary)',
                    border: active
                      ? '1px solid var(--color-primary)'
                      : '1px solid var(--color-border)',
                  }}
                >
                  {cat}
                </button>
              )
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, idx) => (
              <ProjectCard key={project.id} project={project} index={idx} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
