import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Folder,
  Lightbulb,
  Sparkles,
  Workflow,
  X,
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import SectionTitle from '../components/SectionTitle';
import { PROJECTS_DATA } from '../data/projects';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="Portfolio Showcase"
          title="My Featured"
          highlight="Projects"
          subtitle="AI-powered applications, agentic automation pipelines, and privacy-first systems engineered end to end."
        />

        <div className="projects-grid">
          {PROJECTS_DATA.map((project, idx) => (
            <motion.article
              key={project.id}
              className="project-glass-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className="project-card-top">
                <div className="project-banner">
                  <div className="project-folder-wrap">
                    <div className="project-folder-box">
                      <Folder size={20} />
                    </div>
                    <span className="project-featured-badge">
                      <Sparkles size={12} />
                      <span>{project.badge}</span>
                    </span>
                  </div>

                  <div className="project-links">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="project-icon-link"
                      >
                        <FaGithub size={16} />
                      </a>
                    ) : (
                      <span
                        className="project-icon-link disabled"
                        title="GitHub link not published yet"
                        aria-label="GitHub link coming soon"
                      >
                        <FaGithub size={16} />
                      </span>
                    )}

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} live demo`}
                        className="project-icon-link"
                      >
                        <ExternalLink size={16} />
                      </a>
                    ) : (
                      <span
                        className="project-icon-link disabled"
                        title="Live demo link not published yet"
                        aria-label="Live demo coming soon"
                      >
                        <ExternalLink size={16} />
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-subtitle">{project.subtitle}</p>

                <ul className="project-features-list">
                  {project.features.map((feature) => (
                    <li key={feature}>
                      <CheckCircle2 size={16} className="project-check-icon" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="project-card-bottom">
                <div className="pill-list">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="tag-pill">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-actions-row">
                  <div className="project-action-links">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project-secondary-btn"
                      >
                        <FaGithub size={15} />
                        <span>GitHub</span>
                      </a>
                    ) : (
                      <span className="project-secondary-btn disabled" aria-disabled="true">
                        <FaGithub size={15} />
                        <span>GitHub</span>
                      </span>
                    )}

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project-secondary-btn"
                      >
                        <ExternalLink size={15} />
                        <span>Live Demo</span>
                      </a>
                    ) : (
                      <span className="project-secondary-btn disabled" aria-disabled="true">
                        <ExternalLink size={15} />
                        <span>Live Demo</span>
                      </span>
                    )}
                  </div>

                  <motion.button
                    type="button"
                    className="project-story-btn"
                    onClick={() => setSelectedProject(project)}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <BookOpen size={15} />
                    <span>Read Story</span>
                  </motion.button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="story-modal-backdrop"
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="story-modal-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="story-modal-title"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="story-modal-header">
                <div>
                  <span className="story-modal-badge">
                    <Sparkles size={13} />
                    <span>{selectedProject.story.badge}</span>
                  </span>
                  <h3 id="story-modal-title" className="story-modal-title">
                    {selectedProject.title}
                  </h3>
                  <p className="story-modal-subtitle">{selectedProject.subtitle}</p>
                </div>

                <button
                  type="button"
                  className="story-modal-close"
                  aria-label="Close project walkthrough modal"
                  onClick={() => setSelectedProject(null)}
                >
                  <X size={20} />
                </button>
              </div>

              <div className="story-modal-body">
                {selectedProject.media && selectedProject.media.length > 0 && (
                  <div className="story-media-grid">
                    {selectedProject.media.map((item, mediaIdx) => (
                      <figure key={mediaIdx} className="story-media-item">
                        {item.type === 'video' ? (
                          <video controls className="story-media-el" src={item.src} />
                        ) : (
                          <img
                            src={item.src}
                            alt={item.alt || selectedProject.title}
                            className="story-media-el"
                          />
                        )}
                      </figure>
                    ))}
                  </div>
                )}

                <div className="story-section">
                  <h4 className="story-section-heading">Detailed Explanation</h4>
                  <p className="story-explanation">{selectedProject.story.explanation}</p>
                </div>

                <div className="story-section">
                  <h4 className="story-section-heading">
                    <Workflow size={16} />
                    <span>Workflow Execution Pipeline</span>
                  </h4>

                  <div className="story-pipeline-grid">
                    {selectedProject.story.pipeline.map((node, index) => (
                      <div key={node.step} className="story-pipeline-step">
                        <div className="story-pipeline-top">
                          <span className="story-step-num">{node.step}</span>
                          {index < selectedProject.story.pipeline.length - 1 && (
                            <ArrowRight size={14} className="story-step-arrow" />
                          )}
                        </div>
                        <h5 className="story-step-title">{node.title}</h5>
                        <p className="story-step-detail">{node.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="story-section">
                  <h4 className="story-section-heading">Key Capabilities</h4>
                  <ul className="story-capabilities-list">
                    {selectedProject.story.capabilities.map((cap) => (
                      <li key={cap}>
                        <CheckCircle2 size={16} className="project-check-icon" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="story-learned-box">
                  <div className="story-learned-head">
                    <Lightbulb size={17} />
                    <span>What I Learned</span>
                  </div>
                  <p className="story-learned-text">{selectedProject.story.learned}</p>
                </div>

                <div className="story-hashtags">
                  {selectedProject.story.hashtags.map((tag) => (
                    <span key={tag} className="story-hashtag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
