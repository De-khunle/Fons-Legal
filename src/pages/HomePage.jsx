import PracticeAreas from '../components/PracticeAreas.jsx';
import React, { useEffect, useState } from 'react';
import logo from '../assets/fons_bold_logo.png';
import './HomePage.css';
import HomeOverview from '../components/HomeOverview.jsx';
import MobileInsights from '../components/MobileInsights.jsx';
import ContactSection from '../components/ContactSection.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import { FaBars, FaXmark } from 'react-icons/fa6';

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Practice Areas', href: '#practice-areas' },
  // { label: 'Our People', href: '#people' },
  { label: 'Insights', href: '#insights' },
  { label: 'Contact', href: '#contact' },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    document.body.style.overflow = menuOpen ? 'hidden' : '';

    return () => {
      document.body.classList.remove('menu-open');
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <a className="brand" href="#home" onClick={closeMenu} aria-label="Fons Legal home">
        <img className="brand-logo" src={logo} alt="" />
        <span className="brand-name">Fons Legal</span>
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? (
          <FaXmark aria-hidden="true" />
        ) : (
          <FaBars aria-hidden="true" />
        )}
      </button>

      <nav className={`main-nav${menuOpen ? ' main-nav-open' : ''}`} aria-label="Main navigation">
        {navigation.map((item) => (
          <a
            key={item.label}
            href={item.href}
            onClick={closeMenu}
            className={item.label === 'Home' ? 'nav-link active' : 'nav-link'}
          >
            {item.label}
          </a>
        ))}

        <a className="header-cta" href="#contact" onClick={closeMenu}>
          Get in touch <span aria-hidden="true">→</span>
        </a>
      </nav>
    </header>
  );
}

export default function HomePage() {
  return (
    <>
      <Header />

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <h1>
              Strategic legal counsel
              <br className="desktop-break" /> for a changing world<span>.</span>
            </h1>

            <div className="gold-rule" />

            <p>
              Fons Legal is a modern, boutique law firm providing
              commercial legal solutions to businesses operating
              in today’s dynamic and technology-driven economy.
            </p>

            <a className="hero-cta" href="#practice-areas">
              Our practice areas <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="hero-image" role="img" aria-label="Modern office building" />
        </section>

        <PracticeAreas />
        <HomeOverview />
        <MobileInsights />
        <ContactSection />
        <SiteFooter />
      </main>
    </>
  );
}