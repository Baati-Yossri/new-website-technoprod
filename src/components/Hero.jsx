import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const Hero = () => {
    const { t } = useTranslation();

    return (
        <section className="hero">
            <div className="hero-overlay"></div>
            <div className="container hero-content">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="hero-tagline">{t('hero.title1')}</span>
                    <h1 className="hero-title">
                        {t('hero.title2')} <br />
                        <span className="text-accent">{t('hero.title3')}</span>
                    </h1>
                    <p className="hero-subtitle">
                        {t('hero.subtitle')}
                    </p>
                    <div className="hero-actions">
                        <button className="btn-primary">{t('hero.cta')}</button>
                    </div>
                </motion.div>
            </div>

            <div className="scroll-indicator">
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="scroll-dot"
                />
            </div>

            <style jsx>{`
        .hero {
          height: 100vh;
          width: 100%;
          position: relative;
          background: linear-gradient(135deg, #0A0F1E 0%, #1A2035 100%);
          display: flex;
          align-items: center;
          overflow: hidden;
        }
        .hero-overlay {
          position: absolute;
          top: 0; left: 0; width: 100%; height: 100%;
          background: url('https://www.transparenttextures.com/patterns/carbon-fibre.png');
          opacity: 0.1;
          pointer-events: none;
        }
        .hero-content {
          position: relative;
          z-index: 2;
        }
        .hero-tagline {
          color: var(--color-primary);
          font-family: var(--font-accent);
          font-weight: 700;
          letter-spacing: 4px;
          text-transform: uppercase;
          font-size: 0.9rem;
          margin-bottom: 1rem;
          display: block;
        }
        .hero-title {
          font-size: 3.5rem;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          color: white;
        }
        @media (min-width: 768px) {
          .hero-title { font-size: 5rem; }
        }
        .text-accent {
          color: var(--color-primary);
          opacity: 0.9;
        }
        .hero-subtitle {
          font-size: 1.1rem;
          color: var(--color-text-dim);
          max-width: 600px;
          margin-bottom: 2.5rem;
        }
        .btn-primary {
          background: var(--color-primary);
          color: #000;
          padding: 1rem 2.5rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          font-size: 0.9rem;
          border-radius: 2px;
        }
        .btn-primary:hover {
          filter: brightness(1.2);
          transform: translateY(-2px);
        }
        .scroll-indicator {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
          width: 24px;
          height: 40px;
          border: 2px solid rgba(255,255,255,0.2);
          border-radius: 12px;
          display: flex;
          justify-content: center;
          padding-top: 6px;
        }
        .scroll-dot {
          width: 4px;
          height: 8px;
          background: var(--color-primary);
          border-radius: 2px;
        }
      `}</style>
        </section>
    );
};

export default Hero;
