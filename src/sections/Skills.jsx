import { motion } from 'framer-motion';
import {
  Bot,
  Cloud,
  Code2,
  Database,
  Layout,
  Network,
  Server,
  Terminal,
  Webhook,
  Workflow,
} from 'lucide-react';
import {
  FaAws,
  FaCss3Alt,
  FaDocker,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaJava,
  FaNodeJs,
  FaPython,
  FaReact,
  FaSalesforce,
} from 'react-icons/fa';
import { SiC, SiExpress, SiMongodb, SiPostgresql, SiSpringboot, SiTailwindcss } from 'react-icons/si';
import SectionTitle from '../components/SectionTitle';
import { SKILL_CATEGORIES } from '../data/skills';

const CATEGORY_ICONS = {
  terminal: Terminal,
  layout: Layout,
  server: Server,
  database: Database,
  bot: Bot,
  cloud: Cloud,
};

const SKILL_ICONS = {
  python: FaPython,
  java: FaJava,
  c: SiC,
  react: FaReact,
  tailwind: SiTailwindcss,
  html5: FaHtml5,
  css3: FaCss3Alt,
  node: FaNodeJs,
  rest: Webhook,
  springboot: SiSpringboot,
  express: SiExpress,
  mongodb: SiMongodb,
  sql: SiPostgresql,
  salesforce: FaSalesforce,
  n8n: Workflow,
  crewai: Bot,
  multiagent: Network,
  git: FaGitAlt,
  github: FaGithub,
  docker: FaDocker,
  aws: FaAws,
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="Technical Stack"
          title="Technical"
          highlight="Skills"
          subtitle="Core languages, frameworks, databases, agentic AI tooling, and cloud technologies I build with."
        />

        <div className="skills-cards-grid">
          {SKILL_CATEGORIES.map((category, idx) => {
            const CategoryIcon = CATEGORY_ICONS[category.icon] || Code2;
            return (
              <motion.article
                key={category.id}
                className="skill-glass-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
              >
                <div className="skill-card-header">
                  <div className="skill-cat-icon-box">
                    <CategoryIcon size={20} />
                  </div>
                  <h3 className="skill-cat-title">{category.title}</h3>
                </div>

                <div className="skill-card-divider" />

                <div className="skill-tags-wrap">
                  {category.skills.map((skill) => {
                    const SkillIcon = SKILL_ICONS[skill.iconKey] || Code2;
                    return (
                      <span key={skill.name} className="skill-tech-tag">
                        <SkillIcon
                          size={16}
                          className="skill-tech-icon"
                          style={{ color: skill.color }}
                        />
                        <span>{skill.name}</span>
                      </span>
                    );
                  })}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
