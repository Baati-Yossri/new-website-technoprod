import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const ProductsPage = () => {
    const { t } = useTranslation();

    const productCategories = [
        {
            sector: 'Defense & Military',
            items: ['Tactical Backpacks', 'Modular pouches', 'Specialized covers', 'Equipment Bags']
        },
        {
            sector: 'Aeronautics',
            items: ['Protective aircraft covers', 'Technical textile components', 'Parachute systems', 'Industrial safety textiles']
        },
        {
            sector: 'Fire Protection',
            items: ['Fire blankets', 'Heat-shield fabrics', 'Thermal protective solutions', 'Safety textile kits']
        },
        {
            sector: 'Medical',
            items: ['Medical textile kits', 'Sterilization fabrics', 'Specialized health kits', 'Protective medical gear']
        }
    ];

    return (
        <div className="products-page">
            <section className="products-hero">
                <div className="container">
                    <motion.h1
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="page-title"
                    >
                        {t('nav.products')}
                    </motion.h1>
                    <p className="subtitle">High-performance technical textile categories</p>
                </div>
            </section>

            <section className="products-list container">
                <div className="products-grid">
                    {productCategories.map((cat, idx) => (
                        <motion.div
                            key={cat.sector}
                            className="product-category"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                        >
                            <h3>{cat.sector}</h3>
                            <ul>
                                {cat.items.map((item, i) => (
                                    <li key={i}>{item}</li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </section>

            <style jsx>{`
        .products-page { padding-top: 80px; }
        .products-hero {
          background: var(--color-surface);
          padding: 6rem 0;
          margin-bottom: 4rem;
        }
        .page-title { font-size: 4rem; color: var(--color-primary); }
        .subtitle { font-family: var(--font-accent); font-size: 1.2rem; opacity: 0.6; text-transform: uppercase; letter-spacing: 2px; }
        
        .products-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
          padding-bottom: 8rem;
        }
        @media (min-width: 768px) {
          .products-grid { grid-template-columns: 1fr 1fr; }
        }
        
        .product-category {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.05);
          padding: 3rem;
          transition: var(--transition);
        }
        .product-category:hover {
          border-color: var(--color-primary);
          background: rgba(255,255,255,0.04);
        }
        .product-category h3 {
          margin-bottom: 2rem;
          color: var(--color-primary);
          font-size: 1.5rem;
          border-bottom: 1px solid rgba(200, 169, 110, 0.2);
          padding-bottom: 1rem;
        }
        .product-category ul {
          list-style: none;
        }
        .product-category li {
          margin-bottom: 1rem;
          color: var(--color-text-dim);
          position: relative;
          padding-left: 1.5rem;
        }
        .product-category li::before {
          content: '→';
          position: absolute;
          left: 0;
          color: var(--color-primary);
        }
      `}</style>
        </div>
    );
};

export default ProductsPage;
