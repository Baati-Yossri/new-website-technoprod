import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

const Footer = () => {
    const { t } = useTranslation();
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container footer-grid">
                <div className="footer-info">
                    <h3 className="footer-logo">TECHNOPROD</h3>
                    <p className="footer-desc">
                        Rue du 2 Mars, 4022 Akouda<br />
                        Sousse, Tunisia
                    </p>
                </div>

                <div className="footer-links">
                    <h4>{t('nav.home')}</h4>
                    <Link to="/about">{t('nav.about')}</Link>
                    <Link to="/sectors">{t('nav.sectors')}</Link>
                    <Link to="/products">{t('nav.products')}</Link>
                </div>

                <div className="footer-links">
                    <h4>{t('nav.contact')}</h4>
                    <p>Email: contact@technoprod.tn</p>
                    <p>Phone: +216 73 000 000</p>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="container">
                    <p>&copy; {currentYear} TECHNOPROD. All rights reserved.</p>
                </div>
            </div>

            <style jsx>{`
        .footer {
          background: #050810;
          padding: 4rem 0 0;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          margin-top: auto;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
          padding-bottom: 4rem;
        }
        @media (min-width: 768px) {
          .footer-grid { grid-template-columns: 2fr 1fr 1.5fr; }
        }
        .footer-logo {
          color: var(--color-primary);
          margin-bottom: 1rem;
        }
        .footer-desc {
          color: var(--color-text-dim);
          font-size: 0.9rem;
        }
        .footer-links {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .footer-links h4 {
          margin-bottom: 1rem;
          font-size: 1rem;
          color: var(--color-text);
        }
        .footer-links a, .footer-links p {
          color: var(--color-text-dim);
          font-size: 0.9rem;
        }
        .footer-links a:hover {
          color: var(--color-primary);
        }
        .footer-bottom {
          padding: 1.5rem 0;
          background: #03050a;
          text-align: center;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
        }
        .footer-bottom p {
          font-size: 0.8rem;
          color: var(--color-text-dim);
        }
      `}</style>
        </footer>
    );
};

export default Footer;
