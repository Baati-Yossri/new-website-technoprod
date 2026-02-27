import { useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useScroll, useTransform } from 'framer-motion';

const SectorsPage = () => {
    const { t } = useTranslation();
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: targetRef });

    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

    const sectors = [
        {
            id: 'defense',
            title: t('sectors.defense.title'),
            desc: t('sectors.defense.desc'),
            bg: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
            details: "Mission-ready textile equipment including military bags, tactical systems, and specialized infrastructure components."
        },
        {
            id: 'aero',
            title: t('sectors.aero.title'),
            desc: t('sectors.aero.desc'),
            bg: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
            details: "Precision aeronautical components, parachutes, and aircraft protective covers engineered for extreme environments."
        },
        {
            id: 'fire',
            title: t('sectors.fire.title'),
            desc: t('sectors.fire.desc'),
            bg: 'linear-gradient(135deg, #422006 0%, #78350f 100%)',
            details: "High-performance fire blankets and heat-resistant textile solutions for critical safety applications."
        },
        {
            id: 'medical',
            title: t('sectors.medical.title'),
            desc: t('sectors.medical.desc'),
            bg: 'linear-gradient(135deg, #0c4a6e 0%, #075985 100%)',
            details: "Specialized medical textile kits and high-performance fabric solutions for the healthcare sector."
        }
    ];

    return (
        <section ref={targetRef} className="sectors-scroll-container">
            <div className="sticky-wrapper">
                <motion.div style={{ x }} className="horizontal-strip">
                    {sectors.map((sector) => (
                        <div
                            key={sector.id}
                            className="sector-slide"
                            style={{ background: sector.bg }}
                        >
                            <div className="slide-overlay"></div>
                            <div className="container slide-content">
                                <motion.div
                                    initial={{ opacity: 0, y: 50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.8 }}
                                >
                                    <span className="slide-tag">TECHNOPROD Sector</span>
                                    <h2 className="slide-title">{sector.title}</h2>
                                    <p className="slide-desc">{sector.desc}</p>
                                    <p className="slide-details">{sector.details}</p>
                                </motion.div>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>

            <style jsx>{`
        .sectors-scroll-container {
          position: relative;
          height: 400vh;
        }
        .sticky-wrapper {
          position: sticky;
          top: 0;
          height: 100vh;
          overflow: hidden;
        }
        .horizontal-strip {
          display: flex;
          height: 100%;
        }
        .sector-slide {
          flex: 0 0 100vw;
          height: 100vh;
          position: relative;
          display: flex;
          align-items: center;
          overflow: hidden;
        }
        .slide-overlay {
          position: absolute;
          top: 0; left: 0; width: 100%; height: 100%;
          background: url('https://www.transparenttextures.com/patterns/pinstriped-suit.png');
          opacity: 0.1;
        }
        .slide-content {
          position: relative;
          z-index: 2;
          max-width: 800px;
        }
        .slide-tag {
          color: var(--color-primary);
          font-family: var(--font-accent);
          font-weight: 700;
          letter-spacing: 3px;
          text-transform: uppercase;
        }
        .slide-title {
          font-size: 4rem;
          color: white;
          margin: 1rem 0 2rem;
        }
        .slide-desc {
          font-size: 1.5rem;
          color: white;
          opacity: 0.9;
          margin-bottom: 2rem;
          font-style: italic;
        }
        .slide-details {
          color: var(--color-text-dim);
          font-size: 1.1rem;
          line-height: 1.8;
          max-width: 600px;
        }
        @media (max-width: 768px) {
          .slide-title { font-size: 2.5rem; }
          .slide-desc { font-size: 1.1rem; }
        }
      `}</style>
        </section>
    );
};

export default SectorsPage;
