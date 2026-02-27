import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const WhyUsPage = () => {
    const { t } = useTranslation();

    const differentiators = [
        { title: "Technical Expertise", desc: "Decades of manufacturing experience in technical textiles and high-performance materials." },
        { title: "Custom Manufacturing", desc: "Bespoke solutions tailored to specific industrial requirements and tactical mission profiles." },
        { title: "Quality Control", desc: "Rigorous industrial-grade quality control processes ensuring durability and safety compliance." },
        { title: "Reliable Production", desc: "State-of-the-art manufacturing facility in Sousse with optimized production cycles." },
        { title: "Strategic Location", desc: "Located in Tunisia (Middle East/North Africa region) with proximity to European markets." },
        { title: "Export Capabilities", desc: "Experienced in international logistics and serving global institutional clients efficiently." }
    ];

    return (
        <div className="why-us-page">
            <section className="why-us-hero">
                <div className="container">
                    <motion.h1
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="page-title"
                    >
                        {t('nav.why_us')}
                    </motion.h1>
                    <p className="subtitle">Your Strategic Manufacturing Partner</p>
                </div>
            </section>

            <section className="why-us-content container">
                <div className="diff-grid">
                    {differentiators.map((diff, idx) => (
                        <motion.div
                            key={idx}
                            className="diff-card"
                            initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className="diff-icon"><CheckCircle size={32} /></div>
                            <div className="diff-text">
                                <h3>{diff.title}</h3>
                                <p>{diff.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            <style jsx>{`
        .why-us-page { padding-top: 80px; }
        .why-us-hero {
          background: var(--color-surface);
          padding: 6rem 0;
          margin-bottom: 4rem;
        }
        .page-title { font-size: 4rem; color: var(--color-primary); }
        .subtitle { font-family: var(--font-accent); font-size: 1.2rem; opacity: 0.6; text-transform: uppercase; letter-spacing: 2px; }
        
        .diff-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
          padding-bottom: 8rem;
        }
        @media (min-width: 1024px) {
          .diff-grid { grid-template-columns: 1fr 1fr; }
        }
        
        .diff-card {
          display: flex;
          gap: 2rem;
          padding: 2.5rem;
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.05);
          transition: var(--transition);
        }
        .diff-card:hover {
          border-color: var(--color-primary);
          background: rgba(255,255,255,0.04);
        }
        .diff-icon { color: var(--color-primary); flex-shrink: 0; }
        .diff-text h3 { margin-bottom: 0.5rem; font-size: 1.5rem; }
        .diff-text p { color: var(--color-text-dim); line-height: 1.6; }
      `}</style>
        </div>
    );
};

export default WhyUsPage;
