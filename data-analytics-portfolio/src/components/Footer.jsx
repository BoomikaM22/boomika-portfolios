import { Link } from 'react-router-dom'
import { Github, Linkedin, Mail } from 'lucide-react'
import { profile, navLinks } from '../data/portfolioData'

const socialItems = [
  { icon: Github, href: profile.github, label: 'GitHub' },
  { icon: Linkedin, href: profile.linkedin, label: 'LinkedIn' },
  { icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
]

export default function Footer() {
  return (
    <footer
      className="border-t py-4"
      style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
    >
      <div className="section-container py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
          <div className="space-y-2.5 max-w-xs">
            <Link
              to="/"
              className="flex items-center gap-2.5 font-display font-bold text-xl tracking-tight"
              style={{ color: 'var(--color-text)' }}
            >
              <span
                className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold"
                style={{
                  background: 'rgba(var(--color-primary-rgb), 0.14)',
                  border: '1px solid rgba(var(--color-primary-rgb), 0.35)',
                  color: 'var(--color-primary-light)',
                }}
              >
                BM
              </span>
              <span>
                {profile.name}
                <span style={{ color: 'var(--color-primary)' }}>.</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
              {profile.title}
            </p>
            <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
              {profile.location}
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer navigation">
            {navLinks.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="text-sm transition-colors duration-200 hover:text-white"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {socialItems.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 flex items-center justify-center rounded-lg transition-all duration-200 hover:text-white"
                style={{
                  border: '1px solid var(--color-border)',
                  color: 'var(--color-text-secondary)',
                }}
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div
          className="mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 border-t"
          style={{ borderColor: 'var(--color-border)' }}
        >
          <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
            Crafted for{' '}
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--color-primary)' }}
            >
              {profile.name}
            </a>{' '}
            · {profile.portfolioEdition}
          </p>
        </div>
      </div>
    </footer>
  )
}
