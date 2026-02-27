import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X } from 'lucide-react';
import LanguageToggle from './LanguageToggle';

const Navbar = () => {
    const { t } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: t('nav.home'), path: '/' },
        { name: t('nav.about'), path: '/about' },
        { name: t('nav.sectors'), path: '/sectors' },
        { name: t('nav.products'), path: '/products' },
        { name: t('nav.why_us'), path: '/why-us' },
        { name: t('nav.contact'), path: '/contact' },
    ];

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container nav-content">
                <Link to="/" className="logo">
                    TECHNOPROD
                </Link>

                {/* Desktop Nav */}
                <div className="desktop-links">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <LanguageToggle />
                </div>

                {/* Mobile Toggle */}
                <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <div className={`mobile-menu ${isOpen ? 'open' : ''}`}>
                {navLinks.map((link) => (
                    <Link
                        key={link.path}
                        to={link.path}
                        className="mobile-link"
                        onClick={() => setIsOpen(false)}
                    >
                        {link.name}
                    </Link>
                ))}
                <div className="mobile-lang">
                    <LanguageToggle />
                </div>
            </div>

            <style jsx>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 80px;
          display: flex;
          align-items: center;
          z-index: 1000;
          transition: var(--transition);
          background: transparent;
        }
        .navbar.scrolled {
          background: rgba(10, 15, 30, 0.95);
          backdrop-filter: blur(10px);
          height: 70px;
          border-bottom: 1px solid rgba(200, 169, 110, 0.2);
        }
        .nav-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
        }
        .logo {
          font-family: var(--font-accent);
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--color-text);
          letter-spacing: 2px;
        }
        .desktop-links {
          display: none;
          gap: 2rem;
          align-items: center;
        }
        @media (min-width: 768px) {
          .desktop-links { display: flex; }
        }
        .nav-link {
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--color-text-dim);
          position: relative;
        }
        .nav-link:hover, .nav-link.active {
          color: var(--color-primary);
        }
        .nav-link.active::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 100%;
          height: 2px;
          background: var(--color-primary);
        }
        .mobile-toggle {
          background: none;
          color: var(--color-text);
          display: block;
        }
        @media (min-width: 768px) {
          .mobile-toggle { display: none; }
        }
        .mobile-menu {
          position: fixed;
          top: 0;
          right: -100%;
          width: 80%;
          height: 100vh;
          background: var(--color-bg);
          padding: 100px 2rem;
          display: flex;
          flex-direction: column;
          gap: 2rem;
          transition: 0.4s ease-in-out;
          z-index: 999;
        }
        .mobile-menu.open {
          right: 0;
          border-left: 1px solid var(--color-primary);
        }
        .mobile-link {
          font-size: 1.5rem;
          font-family: var(--font-accent);
          text-transform: uppercase;
          color: var(--color-text);
        }
        .mobile-lang {
          margin-top: auto;
          display: flex;
          justify-content: center;
        }
      `}</style>
        </nav>
    );
};

export default Navbar;
