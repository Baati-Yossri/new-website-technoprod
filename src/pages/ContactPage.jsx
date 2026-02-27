import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const ContactPage = () => {
    const { t } = useTranslation();

    return (
        <div className="contact-page">
            <section className="contact-hero">
                <div className="container">
                    <motion.h1
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="page-title"
                    >
                        {t('nav.contact')}
                    </motion.h1>
                    <p className="subtitle">Inquiry & Collaboration</p>
                </div>
            </section>

            <section className="contact-content container">
                <div className="contact-grid">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="contact-info"
                    >
                        <h2>Get in Touch</h2>
                        <p className="contact-desc">
                            Contact our technical team for product inquiries, custom manufacturing requests,
                            and strategic partnerships.
                        </p>

                        <div className="info-block">
                            <h4>Headquarters</h4>
                            <p>Rue du 2 Mars, 4022 Akouda<br />Sousse, Tunisia</p>
                        </div>

                        <div className="info-block">
                            <h4>Email</h4>
                            <p>contact@technoprod.tn</p>
                        </div>

                        <div className="info-block">
                            <h4>Phone</h4>
                            <p>+216 73 000 000</p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="contact-form-container"
                    >
                        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                            <div className="form-group">
                                <label>Name</label>
                                <input type="text" placeholder="Your Name" required />
                            </div>
                            <div className="form-group">
                                <label>Company</label>
                                <input type="text" placeholder="Company Name" required />
                            </div>
                            <div className="form-group">
                                <label>Email</label>
                                <input type="email" placeholder="email@company.com" required />
                            </div>
                            <div className="form-group">
                                <label>Message</label>
                                <textarea rows="5" placeholder="Your inquiry details..." required></textarea>
                            </div>
                            <button type="submit" className="btn-primary">Send Message</button>
                        </form>
                    </motion.div>
                </div>

                {/* Google Maps Placeholder */}
                <div className="map-placeholder">
                    <div className="map-overlay">
                        <span>Location: Akouda, Sousse, Tunisia</span>
                    </div>
                </div>
            </section>

            <style jsx>{`
        .contact-page { padding-top: 80px; }
        .contact-hero {
          background: var(--color-surface);
          padding: 6rem 0;
          margin-bottom: 4rem;
        }
        .page-title { font-size: 4rem; color: var(--color-primary); }
        .subtitle { font-family: var(--font-accent); font-size: 1.2rem; opacity: 0.6; text-transform: uppercase; letter-spacing: 2px; }
        
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 4rem;
          margin-bottom: 6rem;
        }
        @media (min-width: 1024px) {
          .contact-grid { grid-template-columns: 1fr 1.2fr; }
        }
        
        .contact-info h2 { color: var(--color-primary); margin-bottom: 1.5rem; }
        .contact-desc { color: var(--color-text-dim); margin-bottom: 3rem; font-size: 1.1rem; }
        
        .info-block { margin-bottom: 2rem; }
        .info-block h4 { font-size: 0.8rem; opacity: 0.5; margin-bottom: 0.5rem; }
        .info-block p { font-size: 1.2rem; color: var(--color-text); }
        
        .contact-form {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.05);
          padding: 3rem;
        }
        .form-group { margin-bottom: 1.5rem; }
        .form-group label { display: block; font-size: 0.8rem; text-transform: uppercase; margin-bottom: 0.5rem; color: var(--color-text-dim); }
        .form-group input, .form-group textarea {
          width: 100%;
          background: rgba(0,0,0,0.2);
          border: 1px solid rgba(255,255,255,0.1);
          padding: 1rem;
          color: white;
          outline: none;
          transition: var(--transition);
        }
        .form-group input:focus, .form-group textarea:focus {
          border-color: var(--color-primary);
        }
        .btn-primary {
          width: 100%;
          background: var(--color-primary);
          color: black;
          padding: 1rem;
          font-weight: 700;
          text-transform: uppercase;
        }
        
        .map-placeholder {
          height: 400px;
          background: #0f172a;
          margin-bottom: 8rem;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(255,255,255,0.05);
        }
        .map-overlay {
          background: var(--color-bg);
          padding: 1rem 2rem;
          border: 1px solid var(--color-primary);
          color: var(--color-primary);
          font-family: var(--font-accent);
          text-transform: uppercase;
          letter-spacing: 2px;
        }
      `}</style>
        </div>
    );
};

export default ContactPage;
