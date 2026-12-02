import { motion } from 'framer-motion';

export default function GlassCard({
  children,
  className = '',
  interactive = true,
  delay = 0,
}) {
  return (
    <motion.div
      className={`glass-card ${interactive ? 'interactive' : ''} ${className}`.trim()}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.42, delay, ease: 'easeOut' }}
      whileHover={interactive ? { y: -4 } : undefined}
    >
      {children}
    </motion.div>
  );
}
