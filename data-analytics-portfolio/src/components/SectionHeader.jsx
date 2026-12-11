import { motion } from 'framer-motion'

const headerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function SectionHeader({ label, title, subtitle, align = 'left', className = '' }) {
  const isCentered = align === 'center'

  return (
    <motion.div
      variants={headerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      className={`mb-12 ${isCentered ? 'text-center mx-auto max-w-2xl' : ''} ${className}`}
    >
      {label && <span className="section-label">{label}</span>}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-4">
        {title}
      </h2>
      <div className={`divider mb-4 ${isCentered ? 'mx-auto' : ''}`} />
      {subtitle && (
        <p className="text-base sm:text-lg leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
