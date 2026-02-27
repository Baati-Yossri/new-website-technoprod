import Hero from '../components/Hero';
import SectorsOverview from '../components/SectorsOverview';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const HomePage = () => {
    const { t } = useTranslation();

    return (
        <div className="home-page">
            <Hero />

            {/* Brief Intro Section */}
            <section className="intro-section container text-center">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                >
                    <p className="intro-text">
                        TECHNOPROD is a leading Tunisian manufacturer of high-performance technical textiles.
                        We provide mission-critical solutions for global industries, leveraging advanced
                        manufacturing techniques and a strategic Mediterranean location.
                    </p>
                </motion.div>
            </section>

            <SectorsOverview />

            <style jsx>{`
        .intro-section {
          padding: 6rem 1rem;
          max-width: 800px;
          margin: 0 auto;
        }
        .intro-text {
          font-size: 1.4rem;
          font-weight: 300;
          color: var(--color-text);
          line-height: 1.8;
          font-style: italic;
          opacity: 0.9;
        }
        @media (max-width: 768px) {
          .intro-text { font-size: 1.1rem; }
        }
      `}</style>
        </div>
    );
};

export default HomePage;
