import { motion } from 'framer-motion';
import { ArrowUp, Mail } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { PROFILE } from '../data/profile';

const SOCIAL_ICON_MAP = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  email: Mail,
};

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand-block">
          <div className="footer-brand-row">
            <span className="footer-va-badge" aria-hidden="true">
              VA
            </span>
            <div>
              <p className="footer-brand-name">{PROFILE.fullName}</p>
              <p className="footer-brand-role">{PROFILE.role}</p>
            </div>
          </div>
          <p className="footer-copy">
            © {CURRENT_YEAR} {PROFILE.fullName}. All rights reserved.
          </p>
        </div>

        <div className="footer-actions">
          <div className="footer-links">
            {PROFILE.socials
              .filter((item) => SOCIAL_ICON_MAP[item.id])
              .map((item) => {
                const Icon = SOCIAL_ICON_MAP[item.id];
                const isMail = item.id === 'email';
                return (
                  <motion.a
                    key={item.id}
                    href={item.url}
                    target={isMail ? undefined : '_blank'}
                    rel={isMail ? undefined : 'noreferrer'}
                    aria-label={item.label}
                    className="footer-social-btn"
                    whileHover={{ y: -2, scale: 1.06 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon size={16} />
                  </motion.a>
                );
              })}
          </div>

          <motion.button
            type="button"
            onClick={scrollToTop}
            className="footer-back-top"
            aria-label="Back to top"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
          >
            <span>Back to Top</span>
            <ArrowUp size={15} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
