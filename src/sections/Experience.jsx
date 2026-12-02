import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import {
  Award,
  Bot,
  Briefcase,
  Calendar,
  CheckCircle2,
  Handshake,
  Users,
} from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import {
  INTERNSHIP_DATA,
  LEADERSHIP_FEATURED,
  LEADERSHIP_STATS,
} from '../data/experience';

const STAT_ICONS = {
  calendar: Calendar,
  users: Users,
  bot: Bot,
  handshake: Handshake,
};

function AnimatedCounter({ value, suffix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView || prefersReducedMotion) return undefined;

    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });

    return () => controls.stop();
  }, [isInView, prefersReducedMotion, value]);

  const shownValue = prefersReducedMotion ? value : displayValue;

  return (
    <span ref={ref}>
      {shownValue}
      {suffix}
    </span>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="Experience"
          title="Leadership &"
          highlight="Experience"
          subtitle="Driving large-scale AI developer events and building full-stack software in industry internships."
        />

        <div className="exp-featured-layout">
          <motion.article
            className="exp-featured-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="exp-featured-badge">
              <Award size={14} />
              <span>{LEADERSHIP_FEATURED.badge}</span>
            </div>

            <h3 className="exp-featured-role">{LEADERSHIP_FEATURED.role}</h3>
            <p className="exp-featured-org">{LEADERSHIP_FEATURED.organization}</p>
            <p className="exp-featured-desc">{LEADERSHIP_FEATURED.description}</p>

            <div className="exp-card-divider" />

            <ul className="exp-responsibilities">
              {LEADERSHIP_FEATURED.responsibilities.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={16} className="exp-check-icon" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.article>

          <div className="exp-stats-grid">
            {LEADERSHIP_STATS.map((stat, idx) => {
              const Icon = STAT_ICONS[stat.icon] || Award;
              return (
                <motion.div
                  key={stat.id}
                  className="exp-stat-card"
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -4 }}
                >
                  <div className="exp-stat-icon-box">
                    <Icon size={20} />
                  </div>

                  <div className="exp-stat-value">
                    {typeof stat.numericValue === 'number' ? (
                      <AnimatedCounter value={stat.numericValue} suffix={stat.suffix} />
                    ) : (
                      stat.textValue
                    )}
                  </div>

                  <div className="exp-stat-label">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="exp-internship-block">
          {INTERNSHIP_DATA.map((intern, idx) => (
            <motion.article
              key={intern.id}
              className="exp-intern-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -3 }}
            >
              <div className="exp-intern-header">
                <div>
                  <div className="exp-intern-type">
                    <Briefcase size={14} />
                    <span>{intern.type}</span>
                  </div>
                  <h3 className="exp-intern-role">
                    {intern.role} – <span className="exp-intern-company">{intern.company}</span>
                  </h3>
                </div>

                <span className="edu-date">
                  <Calendar size={14} />
                  <span>{intern.period}</span>
                </span>
              </div>

              <ul className="timeline-bullets">
                {intern.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="pill-list">
                {intern.techStack.map((tech) => (
                  <span key={tech} className="tag-pill">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
