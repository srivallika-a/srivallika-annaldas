import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, ExternalLink, Mail, MapPin, Send } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import SectionTitle from '../components/SectionTitle';
import { PROFILE } from '../data/profile';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values) {
  const errors = {};
  const trimmedName = values.fullName.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }

  return errors;
}

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [validatedMailto, setValidatedMailto] = useState('');

  const githubLink = PROFILE.socials.find((s) => s.id === 'github')?.url;
  const linkedinLink = PROFILE.socials.find((s) => s.id === 'linkedin')?.url;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (validatedMailto) {
      setValidatedMailto('');
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validateForm(formData);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setValidatedMailto('');
      return;
    }

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${formData.fullName.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.fullName.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    const mailtoHref = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setValidatedMailto(mailtoHref);
    window.location.href = mailtoHref;
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="Get In Touch"
          title="Let's"
          highlight="Connect"
          subtitle="Interested in collaborating on AI systems, full-stack products, or engineering opportunities? Let's start a conversation."
        />

        <div className="contact-grid">
          <motion.div
            className="contact-glass-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="contact-card-heading">Professional Collaboration</h3>
            <p className="contact-card-desc">
              I welcome conversations around AI &amp; ML engineering roles, Agentic AI workflows,
              full-stack web development, and impactful research or hackathon collaborations.
            </p>

            <div className="contact-list">
              <a href={`mailto:${PROFILE.email}`} className="contact-item">
                <span className="contact-item-icon">
                  <Mail size={18} />
                </span>
                <div className="contact-item-meta">
                  <span className="about-info-label">Email</span>
                  <span className="about-info-value">{PROFILE.email}</span>
                </div>
              </a>

              {linkedinLink && (
                <a
                  href={linkedinLink}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-item"
                >
                  <span className="contact-item-icon">
                    <FaLinkedinIn size={17} />
                  </span>
                  <div className="contact-item-meta">
                    <span className="about-info-label">LinkedIn</span>
                    <span className="about-info-value">Connect on LinkedIn</span>
                  </div>
                  <ExternalLink size={15} className="contact-item-arrow" />
                </a>
              )}

              {githubLink && (
                <a
                  href={githubLink}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-item"
                >
                  <span className="contact-item-icon">
                    <FaGithub size={17} />
                  </span>
                  <div className="contact-item-meta">
                    <span className="about-info-label">GitHub</span>
                    <span className="about-info-value">Explore Repositories</span>
                  </div>
                  <ExternalLink size={15} className="contact-item-arrow" />
                </a>
              )}

              <div className="contact-item">
                <span className="contact-item-icon">
                  <MapPin size={18} />
                </span>
                <div className="contact-item-meta">
                  <span className="about-info-label">Location</span>
                  <span className="about-info-value">{PROFILE.location}</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="contact-glass-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-field">
                <label htmlFor="contact-fullName" className="form-label">
                  Full Name
                </label>
                <input
                  id="contact-fullName"
                  name="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  className={`form-input ${errors.fullName ? 'has-error' : ''}`}
                  value={formData.fullName}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                />
                {errors.fullName && (
                  <span id="error-fullName" className="form-error" role="alert">
                    <AlertCircle size={14} />
                    <span>{errors.fullName}</span>
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email" className="form-label">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  className={`form-input ${errors.email ? 'has-error' : ''}`}
                  value={formData.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                />
                {errors.email && (
                  <span id="error-email" className="form-error" role="alert">
                    <AlertCircle size={14} />
                    <span>{errors.email}</span>
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell me about your project, role, or collaboration idea..."
                  className={`form-textarea ${errors.message ? 'has-error' : ''}`}
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                />
                {errors.message && (
                  <span id="error-message" className="form-error" role="alert">
                    <AlertCircle size={14} />
                    <span>{errors.message}</span>
                  </span>
                )}
              </div>

              {validatedMailto && (
                <div className="form-mailto-note" role="status">
                  <span>
                    Validated locally — no backend mail server is attached.{' '}
                    <a href={validatedMailto} className="form-mailto-link">
                      Open in your email app
                    </a>{' '}
                    to send directly.
                  </span>
                </div>
              )}

              <motion.button
                type="submit"
                className="btn btn-hero-primary contact-submit-btn"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Send Message</span>
                <Send size={16} />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
