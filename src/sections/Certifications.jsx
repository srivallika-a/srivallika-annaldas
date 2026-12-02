import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, BadgeCheck, Calendar, ExternalLink, Eye, Hash, ShieldCheck, X } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { CERTIFICATIONS_DATA } from '../data/certifications';

export default function Certifications() {
  const [previewCert, setPreviewCert] = useState(null);

  useEffect(() => {
    if (!previewCert) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setPreviewCert(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [previewCert]);

  return (
    <section id="certifications" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="Verified Credentials"
          title="My"
          highlight="Certifications"
          subtitle="Industry-recognized certifications in Agentic AI, cloud foundations, and professional communication."
        />

        <div className="certs-grid">
          {CERTIFICATIONS_DATA.map((cert, idx) => (
            <motion.article
              key={cert.id}
              className={`cert-card theme-${cert.theme}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className={`cert-preview-banner theme-${cert.theme}`}>
                {cert.certificateImage ? (
                  <img
                    src={cert.certificateImage}
                    alt={`${cert.title} certificate preview`}
                    className="cert-preview-img"
                  />
                ) : (
                  <div className="cert-preview-artwork">
                    <div className="cert-preview-top-row">
                      <span className="cert-issuer-chip">{cert.shortIssuer}</span>
                      <span className="cert-verified-tag">
                        <ShieldCheck size={13} />
                        <span>Verified</span>
                      </span>
                    </div>

                    <div className="cert-preview-center">
                      <Award size={28} className="cert-preview-emblem" />
                      <span className="cert-preview-label">CERTIFICATE OF ACHIEVEMENT</span>
                      <span className="cert-preview-name">{cert.title}</span>
                    </div>

                    <div className="cert-preview-lines" aria-hidden="true">
                      <span />
                      <span />
                    </div>
                  </div>
                )}
              </div>

              <div className="cert-card-body">
                <p className="cert-issuer-name">{cert.issuer}</p>
                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-summary">{cert.summary}</p>

                {(cert.issueDate || cert.credentialId) && (
                  <div className="cert-details-meta">
                    {cert.issueDate && (
                      <span className="cert-meta-pill">
                        <Calendar size={13} />
                        <span>Issued: {cert.issueDate}</span>
                      </span>
                    )}
                    {cert.credentialId && (
                      <span className="cert-meta-pill">
                        <Hash size={13} />
                        <span>ID: {cert.credentialId}</span>
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div className="cert-card-actions">
                <motion.button
                  type="button"
                  className={`cert-view-btn theme-${cert.theme}`}
                  onClick={() => setPreviewCert(cert)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Eye size={15} />
                  <span>View Certificate</span>
                </motion.button>

                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="cert-verify-btn"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {previewCert && (
          <motion.div
            className="story-modal-backdrop"
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setPreviewCert(null)}
          >
            <motion.div
              className="cert-modal-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-modal-title"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="story-modal-header">
                <div>
                  <span className="story-modal-badge">
                    <BadgeCheck size={14} />
                    <span>{previewCert.issuer}</span>
                  </span>
                  <h3 id="cert-modal-title" className="story-modal-title">
                    {previewCert.title}
                  </h3>
                </div>

                <button
                  type="button"
                  className="story-modal-close"
                  aria-label="Close certificate preview"
                  onClick={() => setPreviewCert(null)}
                >
                  <X size={20} />
                </button>
              </div>

              <div className="story-modal-body">
                <div className={`cert-modal-canvas theme-${previewCert.theme}`}>
                  {previewCert.certificateImage ? (
                    <img
                      src={previewCert.certificateImage}
                      alt={previewCert.title}
                      className="cert-modal-img"
                    />
                  ) : (
                    <div className="cert-modal-sheet">
                      <Award size={40} className="cert-preview-emblem" />
                      <span className="cert-preview-label">OFFICIAL CREDENTIAL</span>
                      <h4 className="cert-modal-sheet-title">{previewCert.title}</h4>
                      <p className="cert-modal-sheet-issuer">Issued by {previewCert.issuer}</p>
                      <p className="cert-modal-sheet-desc">{previewCert.summary}</p>
                    </div>
                  )}
                </div>

                {(previewCert.issueDate || previewCert.credentialId || previewCert.verifyUrl) && (
                  <div className="cert-modal-footer">
                    <div className="cert-details-meta">
                      {previewCert.issueDate && (
                        <span className="cert-meta-pill">
                          <Calendar size={13} />
                          <span>Issued: {previewCert.issueDate}</span>
                        </span>
                      )}
                      {previewCert.credentialId && (
                        <span className="cert-meta-pill">
                          <Hash size={13} />
                          <span>ID: {previewCert.credentialId}</span>
                        </span>
                      )}
                    </div>

                    {previewCert.verifyUrl && (
                      <a
                        href={previewCert.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="cert-verify-btn"
                      >
                        <span>Verify Credential</span>
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
