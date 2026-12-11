import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, CheckCircle2, Copy, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import { profile } from '../data/portfolioData'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', topic: '', message: '' })
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [copied, setCopied] = useState(false)

  const contactMethods = [
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s+/g, '')}` },
    { icon: MapPin, label: 'Location', value: profile.location, href: null },
  ]

  const socialLinks = [
    { icon: Github, href: profile.github, label: 'GitHub' },
    { icon: Linkedin, href: profile.linkedin, label: 'LinkedIn' },
    { icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
  ]

  const topics = [
    'Internship Opportunity',
    'Full-Time Entry-Level Role',
    'Project Collaboration',
    'General Inquiry',
  ]

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(profile.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    await new Promise((r) => setTimeout(r, 600))
    setSending(false)
    setSent(true)
  }

  const inputStyle = {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid var(--color-border)',
    borderRadius: '10px',
    color: 'var(--color-text)',
    outline: 'none',
    transition: 'all 0.2s',
    width: '100%',
    padding: '0.75rem 1rem',
    fontSize: '0.9375rem',
    fontFamily: 'Inter, sans-serif',
  }

  const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry${form.topic ? ` - ${form.topic}` : ''}`
  )}&body=${encodeURIComponent(
    `Hi Boomika,\n\nName: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
  )}`

  return (
    <section id="contact" className="section-padding" style={{ background: 'var(--color-bg)' }}>
      <div className="section-container">
        <SectionHeader
          label="Get In Touch"
          title="Let's Connect"
          subtitle="Looking for internships, entry-level opportunities, or collaborative projects? Reach out anytime."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-4">
              {contactMethods.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{
                      background: 'rgba(var(--color-primary-rgb), 0.1)',
                      border: '1px solid rgba(var(--color-primary-rgb), 0.22)',
                    }}
                  >
                    <Icon size={18} style={{ color: 'var(--color-primary)' }} />
                  </div>
                  <div className="flex-1">
                    <p
                      className="text-xs font-medium uppercase tracking-widest mb-0.5"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      {label}
                    </p>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      {href ? (
                        <a
                          href={href}
                          className="text-sm font-medium transition-colors duration-200 hover:opacity-80"
                          style={{ color: 'var(--color-text)' }}
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium" style={{ color: 'var(--color-text)' }}>
                          {value}
                        </p>
                      )}
                      {label === 'Email' && (
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-md transition-colors"
                          style={{
                            background: 'rgba(var(--color-primary-rgb), 0.1)',
                            color: 'var(--color-primary-light)',
                            border: '1px solid rgba(var(--color-primary-rgb), 0.2)',
                          }}
                        >
                          {copied ? <Check size={11} /> : <Copy size={11} />}
                          {copied ? 'Copied' : 'Copy'}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <p
                className="text-xs font-semibold uppercase tracking-widest mb-4"
                style={{ color: 'var(--color-text-muted)' }}
              >
                Connect with me
              </p>
              <div className="flex items-center gap-3">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 flex items-center justify-center rounded-xl transition-all duration-200 hover:text-white"
                    style={{
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-text-secondary)',
                    }}
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            <div
              className="p-5 rounded-2xl"
              style={{
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
              }}
            >
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                &ldquo;{profile.quote}&rdquo;
              </p>
              <p className="text-sm font-semibold mt-3" style={{ color: 'var(--color-primary)' }}>
                — {profile.name}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
          >
            <div
              className="p-6 md:p-8 rounded-2xl"
              style={{
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
              }}
            >
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-12 gap-4"
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center"
                    style={{
                      background: 'rgba(34,197,94,0.1)',
                      border: '1px solid rgba(34,197,94,0.2)',
                    }}
                  >
                    <CheckCircle2 size={32} style={{ color: '#22c55e' }} />
                  </div>
                  <h3 className="text-xl font-display font-bold" style={{ color: 'var(--color-text)' }}>
                    Ready to Send!
                  </h3>
                  <p className="text-sm max-w-sm" style={{ color: 'var(--color-text-secondary)' }}>
                    Thanks, {form.name || 'there'}. Click below to send this directly via your email app, or copy{' '}
                    {profile.email}.
                  </p>
                  <div className="flex flex-wrap gap-3 mt-2 justify-center">
                    <a href={mailtoUrl} className="btn btn-primary text-sm">
                      <Mail size={15} />
                      Open Email App
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false)
                        setForm({ name: '', email: '', topic: '', message: '' })
                      }}
                      className="btn btn-outline text-sm"
                    >
                      Write Another
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--color-text-secondary)' }}>
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Recruiter or collaborator name"
                      style={inputStyle}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--color-text-secondary)' }}>
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@company.com"
                      style={inputStyle}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--color-text-secondary)' }}>
                      Inquiry Type
                    </label>
                    <select
                      name="topic"
                      value={form.topic}
                      onChange={(e) => setForm({ ...form, topic: e.target.value })}
                      style={{ ...inputStyle, background: '#111118' }}
                    >
                      <option value="">Select a topic</option>
                      {topics.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--color-text-secondary)' }}>
                      Message
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell me about the role, team, or project..."
                      style={inputStyle}
                    />
                  </div>

                  <button type="submit" disabled={sending} className="btn btn-primary w-full">
                    <Send size={16} />
                    {sending ? 'Preparing...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
