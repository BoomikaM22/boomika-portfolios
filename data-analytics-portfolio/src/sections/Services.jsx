import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BarChart3,
  Cpu,
  Database,
  Globe,
  LineChart,
  Server,
  Sparkles,
  Terminal,
} from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import { services } from '../data/portfolioData'

const iconMap = {
  globe: Globe,
  sparkles: Sparkles,
  cpu: Cpu,
  server: Server,
  barChart: BarChart3,
  lineChart: LineChart,
  database: Database,
  terminal: Terminal,
}

export default function Services() {
  return (
    <section id="services" className="section-padding" style={{ background: 'var(--color-surface)' }}>
      <div className="section-container">
        <SectionHeader
          label="Capabilities"
          title="What I Do"
          subtitle="Core technical areas where I contribute from day one."
          align="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((srv, idx) => {
            const Icon = iconMap[srv.icon] || Globe
            const numLabel = srv.number || String(srv.id).padStart(2, '0')
            return (
              <motion.div
                key={srv.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="card p-6 flex flex-col gap-4 group transition-all duration-300 hover:translate-y-[-3px]"
              >
                <div className="flex items-start justify-between">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: 'rgba(var(--color-primary-rgb), 0.1)',
                      border: '1px solid rgba(var(--color-primary-rgb), 0.22)',
                    }}
                  >
                    <Icon size={20} style={{ color: 'var(--color-primary)' }} />
                  </div>
                  <span
                    className="font-display font-bold text-2xl"
                    style={{ color: 'rgba(255,255,255,0.07)' }}
                  >
                    {numLabel}
                  </span>
                </div>

                <h3 className="text-base font-display font-bold" style={{ color: 'var(--color-text)' }}>
                  {srv.title}
                </h3>
                <p className="text-sm leading-relaxed flex-1" style={{ color: 'var(--color-text-secondary)' }}>
                  {srv.description}
                </p>

                <Link
                  to="/projects"
                  className="flex items-center gap-1.5 mt-auto text-xs font-medium"
                  style={{ color: 'var(--color-primary)' }}
                >
                  <span>Explore projects</span>
                  <ArrowRight
                    size={13}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
