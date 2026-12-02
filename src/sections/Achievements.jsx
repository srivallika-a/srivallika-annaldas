import { motion } from 'framer-motion';
import { Award, Building2, Calendar, Medal, Sparkles, Trophy } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { ACHIEVEMENTS_DATA } from '../data/achievements';

const ACHIEVEMENT_ICONS = {
  trophy: Trophy,
  medal: Medal,
  award: Award,
  sparkles: Sparkles,
};

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="Recognition & Awards"
          title="Honors and"
          highlight="Achievements"
          subtitle="Hackathon victories and national engineering competition milestones."
        />

        <div className="achievements-grid">
          {ACHIEVEMENTS_DATA.map((item, idx) => {
            const Icon = ACHIEVEMENT_ICONS[item.icon] || Trophy;
            return (
              <motion.article
                key={item.id}
                className={`achievement-card accent-${item.accent}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
              >
                <div className="achievement-card-top">
                  <div className={`achievement-icon-box accent-${item.accent}`}>
                    <Icon size={22} />
                  </div>

                  <div className="achievement-badges">
                    <span className={`achievement-position-badge accent-${item.accent}`}>
                      {item.position}
                    </span>
                    <span className="achievement-date-pill">
                      <Calendar size={13} />
                      <span>{item.date}</span>
                    </span>
                  </div>
                </div>

                <h3 className="achievement-title">{item.awardTitle}</h3>

                <div className="achievement-org">
                  <Building2 size={15} />
                  <span>{item.organization}</span>
                </div>

                <p className="achievement-desc">{item.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
