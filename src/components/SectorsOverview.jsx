import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Shield, Plane, Flame, BriefcaseMedical } from 'lucide-react';

const SectorsOverview = () => {
    const { t } = useTranslation();

    const sectors = [
        {
            id: 'defense',
            icon: <Shield size={40} />,
            title: t('sectors.defense.title'),
            desc: t('sectors.defense.desc'),
            gradient: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)'
        },
        {
            id: 'aero',
            icon: <Plane size={40} />,
            title: t('sectors.aero.title'),
            desc: t('sectors.aero.desc'),
            gradient: 'linear-gradient(135deg, #334155 0%, #1e293b 100%)'
        },
        {
            id: 'fire',
            icon: <Flame size={40} />,
            title: t('sectors.fire.title'),
            desc: t('sectors.fire.desc'),
            gradient: 'linear-gradient(135deg, #451a03 0%, #7c2d12 100%)'
        },
        {
            id: 'medical',
            icon: <BriefcaseMedical size={40} />,
            title: t('sectors.medical.title'),
            desc: t('sectors.medical.desc'),
            gradient: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)'
        }
    ];

    return (
        <section className="sectors-overview">
            <div className="container">
                <div className="section-header">
                    <span className="section-tag">{t('nav.sectors')}</span>
                    <h2 className="section-title">Strategic Applications</h2>
                </div>

                <div className="sectors-grid">
                    {sectors.map((sector, index) => (
                        <motion.div
                            key={sector.id}
                            className="sector-card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            style={{ background: sector.gradient }}
                        >
                            <div className="sector-icon">{sector.icon}</div>
                            <h3 className="sector-title">{sector.title}</h3>
                            <p className="sector-desc">{sector.desc}</p>
                            <div className="sector-action">
                                <span>View Details</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <style jsx>{`
        .sectors-overview {
          padding: 8rem 0;
          background: var(--color-bg);
        }
        .section-header {
          margin-bottom: 4rem;
          text-align: center;
        }
        .section-tag {
          color: var(--color-primary);
          font-family: var(--font-accent);
          font-weight: 700;
          letter-spacing: 2px;
          font-size: 0.8rem;
          text-transform: uppercase;
        }
        .section-title {
          font-size: 2.5rem;
          margin-top: 0.5rem;
        }
        .sectors-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
        }
        @media (min-width: 768px) {
          .sectors-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (min-width: 1024px) {
          .sectors-grid { grid-template-columns: repeat(4, 1fr); }
        }
        .sector-card {
          padding: 3rem 2rem;
          height: 100%;
          display: flex;
          flex-direction: column;
          border: 1px solid rgba(255,255,255,0.05);
          position: relative;
          overflow: hidden;
          transition: var(--transition);
        }
        .sector-card:hover {
          transform: translateY(-10px);
          border-color: var(--color-primary);
        }
        .sector-icon {
          color: var(--color-primary);
          margin-bottom: 2rem;
        }
        .sector-title {
          font-size: 1.5rem;
          margin-bottom: 1rem;
        }
        .sector-desc {
          font-size: 0.9rem;
          color: var(--color-text-dim);
          flex-grow: 1;
        }
        .sector-action {
          margin-top: 2rem;
          font-size: 0.8rem;
          font-weight: 600;
          text-transform: uppercase;
          color: var(--color-primary);
          letter-spacing: 1px;
          opacity: 0.7;
          transition: var(--transition);
        }
        .sector-card:hover .sector-action {
          opacity: 1;
        }
      `}</style>
        </section>
    );
};

export default SectorsOverview;
