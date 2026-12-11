import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Github } from 'lucide-react'
import { ProjectVisual } from '../components/Visuals'

export default function ProjectCard({ project, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="card overflow-hidden flex flex-col group transition-all duration-300 hover:translate-y-[-3px]"
    >
      <div className="relative aspect-video overflow-hidden border-b" style={{ borderColor: 'var(--color-border)' }}>
        <div className="w-full h-full transition-transform duration-500 group-hover:scale-105">
          <ProjectVisual projectId={project.id} />
        </div>

        <div
          className="absolute top-3 left-3 px-2.5 py-1 rounded-lg flex items-center justify-center text-xs font-bold"
          style={{
            background: 'rgba(10,10,15,0.75)',
            color: 'var(--color-primary-light)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          {project.number}
        </div>

        <div
          className="absolute top-3 right-3 px-2.5 py-1 rounded-lg text-xs font-medium"
          style={{
            background: 'rgba(10,10,15,0.75)',
            color: 'var(--color-text-secondary)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          {project.category}
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1 gap-3">
        <h3 className="text-lg font-display font-bold" style={{ color: 'var(--color-text)' }}>
          {project.title}
        </h3>
        <p
          className="text-sm leading-relaxed flex-1"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          {project.shortDescription}
        </p>

        <div className="flex flex-wrap gap-1.5 mt-1">
          {project.technologies.slice(0, 4).map((tech) => (
            <span key={tech} className="tag">
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="tag">+{project.technologies.length - 4}</span>
          )}
        </div>

        <div
          className="flex items-center justify-between pt-3 mt-auto"
          style={{ borderTop: '1px solid var(--color-border)' }}
        >
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} GitHub`}
            className="w-8 h-8 flex items-center justify-center rounded-lg transition-all duration-200 hover:text-white"
            style={{
              border: '1px solid var(--color-border)',
              color: 'var(--color-text-secondary)',
            }}
          >
            <Github size={14} />
          </a>

          <Link
            to={`/projects/${project.id}`}
            className="flex items-center gap-1.5 text-xs font-medium transition-all duration-200 group/link"
            style={{ color: 'var(--color-primary)' }}
          >
            View Case Study
            <ArrowRight
              size={13}
              className="transition-transform duration-200 group-hover/link:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </motion.div>
  )
}
