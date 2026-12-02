import { motion } from 'framer-motion';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { EDUCATION_DATA } from '../data/education';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="Academic Background"
          title="My"
          highlight="Education"
          subtitle="Academic milestones building strong foundations in Computer Science, Artificial Intelligence, and Machine Learning."
        />

        <div className="edu-timeline">
          {EDUCATION_DATA.map((edu, idx) => (
            <motion.div
              key={edu.id}
              className="edu-timeline-item"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.22 }}
              transition={{ duration: 0.5, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.span
                className="edu-timeline-node"
                aria-hidden="true"
                initial={{ scale: 0.5, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.22 }}
                transition={{ duration: 0.4, delay: idx * 0.12 + 0.08 }}
              />

              <motion.article
                className="edu-card"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
              >
                <div className="edu-card-header">
                  <div className="edu-card-titles">
                    <h3 className="edu-institution">{edu.institution}</h3>
                    <p className="edu-degree">{edu.degree}</p>
                  </div>

                  <span className="edu-date">
                    <Calendar size={14} />
                    <span>{edu.period}</span>
                  </span>
                </div>

                <div className="edu-badges">
                  {edu.location && (
                    <span className="edu-badge">
                      <MapPin size={14} className="edu-badge-icon" />
                      <span>{edu.location}</span>
                    </span>
                  )}

                  {edu.scoreLabel && (
                    <span className="edu-badge edu-badge-accent">
                      <GraduationCap size={14} className="edu-badge-icon" />
                      <span>{edu.scoreLabel}</span>
                    </span>
                  )}
                </div>

                {edu.description && <p className="edu-description">{edu.description}</p>}
              </motion.article>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
