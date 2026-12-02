import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';
import { PROFILE } from '../data/profile';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function About() {
  const { portraitUrl, heading, paragraphs, stats, coreInterests } = PROFILE.about;
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="About Me"
          title="Get to"
          highlight="Know Me"
          subtitle="Combining academic AI & Machine Learning foundations with hands-on software engineering."
        />

        <div className="about-grid">
          <motion.div
            className="about-portrait-col"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={0.05}
          >
            <div className="about-portrait-glow">
              <div className="about-portrait-frame">
                {!imgError ? (
                  <img
                    src={portraitUrl}
                    alt={`${PROFILE.fullName} portrait`}
                    className="about-portrait-img"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="about-portrait-fallback" aria-label={PROFILE.fullName}>
                    <span className="about-fallback-initials">{PROFILE.brandInitials}</span>
                    <span className="about-fallback-note">public/images/profile.jpg</span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="about-details-col"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={0.14}
          >
            <h3 className="about-heading">{heading}</h3>

            <div className="about-paragraphs">
              {paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <div className="about-stats-grid">
              {stats.map((stat, idx) => (
                <motion.div
                  key={stat.id}
                  className="about-stat-card"
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.25 }}
                  custom={0.16 + idx * 0.08}
                  whileHover={{ y: -4 }}
                >
                  <div className="about-stat-value">{stat.value}</div>
                  <div className="about-stat-label">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="about-interests-block">
          <motion.div
            className="about-interests-header"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            custom={0.05}
          >
            <span className="about-interests-eyebrow">CORE AREAS OF INTEREST</span>
          </motion.div>

          <div className="about-interests-grid">
            {coreInterests.map((item, idx) => (
              <motion.div
                key={item.id}
                className="interest-card"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                custom={0.08 * idx}
                whileHover={{ y: -4 }}
              >
                <div className="interest-card-head">
                  <span className="interest-glow-dot" aria-hidden="true" />
                  <h4 className="interest-card-title">{item.title}</h4>
                </div>
                <p className="interest-card-desc">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
