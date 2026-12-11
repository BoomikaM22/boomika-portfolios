import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { profile, navLinks } from '../data/portfolioData'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-3 border-b' : 'py-5'
        }`}
        style={{
          background: scrolled ? 'rgba(10, 10, 15, 0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderColor: scrolled ? 'var(--color-border)' : 'transparent',
        }}
      >
        <div className="section-container flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2.5 font-display font-bold text-xl tracking-tight"
            style={{ color: 'var(--color-text)' }}
            aria-label="Go to home"
          >
            <span
              className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold"
              style={{
                background: 'rgba(var(--color-primary-rgb), 0.14)',
                border: '1px solid rgba(var(--color-primary-rgb), 0.35)',
                color: 'var(--color-primary-light)',
              }}
            >
              BM
            </span>
            <span>
              {profile.firstName}
              <span style={{ color: 'var(--color-primary)' }}>.</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
            {navLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              id="navbar-cta"
              className="hidden sm:inline-flex btn btn-primary text-sm px-4 py-2.5"
            >
              Let&apos;s Talk
            </Link>
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg"
              style={{ border: '1px solid var(--color-border)' }}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X size={20} style={{ color: 'var(--color-text)' }} />
              ) : (
                <Menu size={20} style={{ color: 'var(--color-text)' }} />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40"
              style={{ background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)' }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 flex flex-col"
              style={{
                background: 'var(--color-surface)',
                borderLeft: '1px solid var(--color-border)',
              }}
            >
              <div
                className="flex items-center justify-between p-5 border-b"
                style={{ borderColor: 'var(--color-border)' }}
              >
                <span className="font-display font-bold text-lg" style={{ color: 'var(--color-text)' }}>
                  {profile.firstName}
                  <span style={{ color: 'var(--color-primary)' }}>.</span>
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="w-9 h-9 flex items-center justify-center rounded-lg"
                  style={{ border: '1px solid var(--color-border)' }}
                  aria-label="Close menu"
                >
                  <X size={18} style={{ color: 'var(--color-text)' }} />
                </button>
              </div>
              <nav className="flex-1 p-5 space-y-1" aria-label="Mobile navigation">
                {navLinks.map((item, idx) => (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                  >
                    <NavLink
                      to={item.path}
                      end={item.path === '/'}
                      className={({ isActive }) =>
                        `block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                          isActive ? 'text-white' : ''
                        }`
                      }
                      style={({ isActive }) => ({
                        background: isActive ? 'rgba(var(--color-primary-rgb), 0.14)' : 'transparent',
                        color: isActive ? 'var(--color-text)' : 'var(--color-text-secondary)',
                      })}
                    >
                      {item.label}
                    </NavLink>
                  </motion.div>
                ))}
              </nav>
              <div className="p-5 border-t" style={{ borderColor: 'var(--color-border)' }}>
                <Link to="/contact" className="btn btn-primary w-full text-sm">
                  Let&apos;s Talk
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
