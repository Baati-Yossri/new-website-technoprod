import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const AboutPage = () => {
    const { t } = useTranslation();

    return (
        <div className="about-page">
            <section className="about-hero">
                <div className="container">
                    <motion.h1
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="page-title"
                    >
                        {t('nav.about')}
                    </motion.h1>
                    <p className="subtitle">Industrial Performance & Technical Excellence</p>
                </div>
            </section>

            <section className="about-content container">
                <div className="about-grid">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="about-text"
                    >
                        <h2>Company Background</h2>
                        <p>
                            Founded in Tunisia, TECHNOPROD has established itself as a premier technical textile manufacturer
                            specializing in high-performance solutions for strategic industrial sectors. We combine years of
                            manufacturing expertise with cutting-edge textile technology to meet the rigorous demands of institutional
                            and industrial clients worldwide.
                        </p>

                        <h2>Technical Expertise</h2>
                        <p>
                            Our manufacturing capabilities extend from complex tactical gear for defense to safety-critical
                            components for aeronautics. We specialize in working with advanced materials including
                            aramid, high-tenacity polymers, and heat-resistant textiles.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="about-image-placeholder"
                    >
                        <div className="image-overlay">
                            <span>Precision Manufacturing</span>
                        </div>
                    </motion.div>
                </div>

                <div className="stats-grid">
                    <div className="stat-item">
                        <span className="stat-number">100%</span>
                        <span className="stat-label">Export Ready</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">ISO</span>
                        <span className="stat-label">Quality Standard</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">4022</span>
                        <span className="stat-label">Akouda, Sousse</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">Global</span>
                        <span className="stat-label">Supply Chain</span>
                    </div>
                </div>
            </section>

            <style jsx>{`
        .about-page { padding-top: 80px; }
        .about-hero {
          background: var(--color-surface);
          padding: 6rem 0;
          margin-bottom: 4rem;
        }
        .page-title { font-size: 4rem; color: var(--color-primary); }
        .subtitle { font-family: var(--font-accent); font-size: 1.2rem; opacity: 0.6; text-transform: uppercase; letter-spacing: 2px; }
        
        .about-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 4rem;
          margin-bottom: 8rem;
          align-items: center;
        }
        @media (min-width: 1024px) {
          .about-grid { grid-template-columns: 1fr 1fr; }
        }
        
        .about-text h2 { color: var(--color-primary); margin: 2rem 0 1rem; font-size: 1.8rem; }
        .about-text p { color: var(--color-text-dim); font-size: 1.1rem; margin-bottom: 1.5rem; line-height: 1.8; }
        
        .about-image-placeholder {
          height: 500px;
          background: linear-gradient(45deg, #0f172a, #1e293b);
          border: 1px solid rgba(255,255,255,0.1);
          display: flex;
          align-items: flex-end;
          padding: 2rem;
          position: relative;
        }
        .image-overlay {
          background: rgba(200, 169, 110, 0.9);
          padding: 1rem 2rem;
          color: black;
          font-weight: 700;
          text-transform: uppercase;
          font-family: var(--font-accent);
        }
        
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
          padding-bottom: 8rem;
        }
        @media (min-width: 768px) {
          .stats-grid { grid-template-columns: repeat(4, 1fr); }
        }
        .stat-item {
          text-align: center;
          padding: 2rem;
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.05);
        }
        .stat-number {
          display: block;
          font-size: 2.5rem;
          font-family: var(--font-accent);
          color: var(--color-primary);
          font-weight: 700;
        }
        .stat-label {
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--color-text-dim);
        }
      `}</style>
        </div>
    );
};

export default AboutPage;
