import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Briefcase,
  Code2,
  FolderGit2,
  GraduationCap,
  Headphones,
  Home,
  Mail,
  Menu,
  User,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/profile';

const NAV_ICON_MAP = {
  home: Home,
  user: User,
  education: GraduationCap,
  skills: Code2,
  experience: Briefcase,
  projects: FolderGit2,
  contact: Mail,
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      if (window.scrollY < 80) {
        setActiveSection('hero');
      } else if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveSection('contact');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = PROFILE.navLinks
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0.01 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (event, id) => {
    event.preventDefault();
    setActiveSection(id);
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.header
      className={`navbar-wrapper ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      <div className="container navbar-inner">
        <motion.a
          href="#hero"
          className="nav-brand"
          aria-label={PROFILE.fullName}
          onClick={(e) => scrollToSection(e, 'hero')}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="nav-brand-badge">{PROFILE.brandInitials}</span>
          <span className="nav-brand-text">{PROFILE.fullName}</span>
        </motion.a>

        <nav className="nav-links" aria-label="Primary navigation">
          {PROFILE.navLinks.map((link) => {
            const Icon = NAV_ICON_MAP[link.icon];
            const isActive = activeSection === link.id;
            return (
              <motion.a
                key={link.id}
                href={`#${link.id}`}
                className={`nav-link ${isActive ? 'active' : ''}`}
                onClick={(e) => scrollToSection(e, link.id)}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {Icon && <Icon size={15} className="nav-link-icon" />}
                <span>{link.label}</span>
              </motion.a>
            );
          })}
        </nav>

        <div className="nav-actions">
          <motion.a
            href="#contact"
            className="nav-support-btn"
            aria-label="Contact & Support"
            title="Contact & Support"
            onClick={(e) => scrollToSection(e, 'contact')}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
          >
            <Headphones size={18} />
          </motion.a>

          <motion.button
            type="button"
            className="nav-mobile-toggle"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            whileTap={{ scale: 0.94 }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            className="mobile-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            {PROFILE.navLinks.map((link) => {
              const Icon = NAV_ICON_MAP[link.icon];
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`nav-link ${isActive ? 'active' : ''}`}
                  onClick={(e) => scrollToSection(e, link.id)}
                >
                  {isActive && <span className="nav-active-pill" aria-hidden="true" />}
                  {Icon && <Icon size={16} className="nav-link-icon" />}
                  <span>{link.label}</span>
                </a>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
