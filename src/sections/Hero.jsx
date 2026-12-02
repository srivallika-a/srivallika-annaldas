import { motion } from 'framer-motion';
import { ArrowRight, Mail, Sparkles } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { PROFILE } from '../data/profile';

const SOCIAL_ICONS = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  email: Mail,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  const { hero, socials } = PROFILE;
  const heroSocials = socials.filter((item) => hero.socialIds.includes(item.id));

  const handleScrollTo = (event, id) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="hero" className="section hero-section">
      <div className="container hero-stage">
        <div className="hero-floating-layer" aria-hidden="true">
          {hero.floatingTechs.map((tech) => (
            <motion.span
              key={tech.label}
              className={`hero-floating-badge ${tech.position}`}
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, -10, 0, 8, 0],
              }}
              transition={{
                opacity: { duration: 0.6, delay: tech.delay + 0.3 },
                scale: { duration: 0.6, delay: tech.delay + 0.3 },
                y: {
                  duration: tech.duration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: tech.delay,
                },
              }}
            >
              <span className="hero-floating-dot" />
              {tech.label}
            </motion.span>
          ))}
        </div>

        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="hero-badge">
            <Sparkles size={14} className="hero-badge-icon" />
            <span>{hero.badge}</span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="hero-heading">
            {hero.headingPrefix}{' '}
            <span className="hero-name-gradient">{hero.highlightName}</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="hero-subtitle">
            {hero.subtitle}
          </motion.p>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 14 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.65, ease: 'easeOut' },
              },
            }}
            className="hero-description"
          >
            {hero.description}
          </motion.p>

          <motion.div variants={itemVariants} className="hero-cta-group">
            <motion.a
              href="#projects"
              className="btn btn-hero-primary"
              onClick={(e) => handleScrollTo(e, 'projects')}
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <span>View Projects</span>
              <ArrowRight size={18} />
            </motion.a>

            <motion.a
              href="#contact"
              className="btn btn-hero-secondary"
              onClick={(e) => handleScrollTo(e, 'contact')}
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <span>Contact Me</span>
            </motion.a>
          </motion.div>

          <motion.div variants={itemVariants} className="hero-socials">
            {heroSocials.map((social) => {
              const Icon = SOCIAL_ICONS[social.id];
              const isMail = social.id === 'email';
              return (
                <motion.a
                  key={social.id}
                  href={social.url}
                  target={isMail ? undefined : '_blank'}
                  rel={isMail ? undefined : 'noreferrer'}
                  aria-label={social.label}
                  className="hero-social-btn"
                  whileHover={{ y: -3, scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {Icon && <Icon size={19} />}
                </motion.a>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
