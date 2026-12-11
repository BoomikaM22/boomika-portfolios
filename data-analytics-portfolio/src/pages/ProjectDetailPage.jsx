import { Link, useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, CheckCircle2, Github, Layers } from 'lucide-react'
import { projects } from '../data/portfolioData'
import { ProjectVisual } from '../components/Visuals'

export default function ProjectDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const projectIndex = projects.findIndex((p) => p.id === id)
  const project = projects[projectIndex]

  if (!project) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center gap-4 px-6"
        style={{ background: 'var(--color-bg)' }}
      >
        <h2 className="text-2xl font-display font-bold">Project Not Found</h2>
        <Link to="/projects" className="btn btn-primary text-sm">
          Back to Projects
        </Link>
      </div>
    )
  }

  const nextProject = projects[(projectIndex + 1) % projects.length]

  return (
    <div className="pt-24 pb-20" style={{ background: 'var(--color-bg)' }}>
      <div className="section-container max-w-4xl">
        <button
          type="button"
          onClick={() => navigate('/projects')}
          className="inline-flex items-center gap-2 text-sm mb-8 transition-colors hover:text-white"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          <ArrowLeft size={16} /> Back to Projects
        </button>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="badge">{project.category}</span>
            <span className="text-xs font-mono" style={{ color: 'var(--color-text-muted)' }}>
              PROJECT {project.number}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-3">
            {project.title}
          </h1>
          <p className="text-lg mb-8" style={{ color: 'var(--color-text-secondary)' }}>
            {project.subtitle}
          </p>

          <div className="flex flex-wrap gap-3 mb-8">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary text-sm"
            >
              <Github size={16} /> View GitHub Profile
            </a>
            <Link to="/contact" className="btn btn-outline text-sm">
              Discuss This Project
            </Link>
          </div>

          <div
            className="aspect-video rounded-2xl overflow-hidden mb-10 border"
            style={{ borderColor: 'var(--color-border-hover)' }}
          >
            <ProjectVisual projectId={project.id} />
          </div>

          <div className="flex flex-wrap gap-2 mb-10">
            {project.technologies.map((tech) => (
              <span key={tech} className="tag">
                {tech}
              </span>
            ))}
          </div>

          <div className="space-y-8">
            <div className="card p-6 sm:p-8 space-y-3">
              <h2 className="text-xl font-display font-bold">Overview</h2>
              <p className="text-sm sm:text-base leading-relaxed">{project.overview}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card p-6 space-y-3">
                <h3 className="text-lg font-display font-bold">Problem Statement</h3>
                <p className="text-sm leading-relaxed">{project.problem}</p>
              </div>
              <div className="card p-6 space-y-3">
                <h3 className="text-lg font-display font-bold">Solution</h3>
                <p className="text-sm leading-relaxed">{project.solution}</p>
              </div>
            </div>

            <div className="card p-6 sm:p-8 space-y-4">
              <h3 className="text-xl font-display font-bold">Key Features</h3>
              <ul className="space-y-2.5">
                {project.keyFeatures.map((feat, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm"
                    style={{ color: 'var(--color-text-secondary)' }}
                  >
                    <CheckCircle2
                      size={16}
                      className="flex-shrink-0 mt-0.5"
                      style={{ color: 'var(--color-primary)' }}
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-6 sm:p-8 space-y-3">
              <h3 className="flex items-center gap-2 text-xl font-display font-bold">
                <Layers size={18} style={{ color: 'var(--color-primary)' }} /> Architecture &amp;
                Pipeline
              </h3>
              <p className="text-sm sm:text-base leading-relaxed">{project.architecture}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card p-6 space-y-3">
                <h3 className="text-lg font-display font-bold">Engineering Challenges</h3>
                <ul className="space-y-2">
                  {project.challenges.map((c, idx) => (
                    <li
                      key={idx}
                      className="text-sm flex items-start gap-2.5"
                      style={{ color: 'var(--color-text-secondary)' }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                        style={{ background: 'var(--color-primary)' }}
                      />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card p-6 space-y-3">
                <h3 className="text-lg font-display font-bold">Outcomes</h3>
                <ul className="space-y-2">
                  {project.results.map((r, idx) => (
                    <li
                      key={idx}
                      className="text-sm flex items-start gap-2.5"
                      style={{ color: 'var(--color-text-secondary)' }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                        style={{ background: '#22c55e' }}
                      />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div
            className="mt-12 pt-8 border-t flex items-center justify-between"
            style={{ borderColor: 'var(--color-border)' }}
          >
            <span className="text-xs uppercase tracking-widest" style={{ color: 'var(--color-text-muted)' }}>
              Next Case Study
            </span>
            <Link
              to={`/projects/${nextProject.id}`}
              className="flex items-center gap-2 font-display font-bold text-base transition-colors hover:opacity-80"
              style={{ color: 'var(--color-primary-light)' }}
            >
              {nextProject.title}
              <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
