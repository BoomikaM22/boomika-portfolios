import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import ProjectCard from './ProjectCard'
import { projects } from '../data/portfolioData'

export default function Projects({ limit = 3 }) {
  const displayed = limit ? projects.slice(0, limit) : projects

  return (
    <section id="projects" className="section-padding" style={{ background: 'var(--color-bg)' }}>
      <div className="section-container">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12">
          <SectionHeader
            label="Work"
            title="Featured Projects"
            subtitle="Selected software, machine learning, and analytics solutions built end-to-end."
            className="mb-0"
          />
          <Link
            to="/projects"
            className="flex items-center gap-2 text-sm font-medium flex-shrink-0 transition-all duration-200 group"
            style={{ color: 'var(--color-primary)' }}
          >
            All Projects
            <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayed.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  )
}
