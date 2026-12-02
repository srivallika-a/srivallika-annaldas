import { motion } from 'framer-motion';

export default function SectionTitle({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = 'left',
}) {
  return (
    <motion.div
      className={`section-header ${align === 'center' ? 'center' : ''}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2 className="section-title">
        {title}{' '}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
      <div className="section-divider" />
    </motion.div>
  );
}
