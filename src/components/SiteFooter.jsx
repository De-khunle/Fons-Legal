import React from 'react';
import { useEffect, useState } from 'react';
import logo from '../assets/fons_bold_logo.png';
import { FaArrowUp, FaXTwitter, FaLinkedinIn } from 'react-icons/fa6';
import './SiteFooter.css';

const practiceAreas = [
  'Company Secretarial',
  'Energy & Natural Resources',
  'Corporate & Commercial',
  'Dispute Resolution',
  'Regulatory Compliance',
];

export default function SiteFooter() {
  const year = new Date().getFullYear();
const [showBackToTop, setShowBackToTop] = useState(false);

    useEffect(() => {
    function handleScroll() {
        setShowBackToTop(window.scrollY > 300);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
    }, []);

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            <img src={logo} alt="" />
            <span>Fons Legal</span>
          </a>

          <p>
            Strategic legal counsel for businesses navigating complexity and
            building a better future.
          </p>

          <div className="footer-socials">
            <a href="#contact" aria-label="Fons Legal on X">
              <FaXTwitter aria-hidden="true" />
            </a>
            <a href="#contact" aria-label="Fons Legal on LinkedIn">
              <FaLinkedinIn aria-hidden="true" />
            </a>
          </div>
        </div>

        <nav className="footer-column" aria-label="Explore">
          <h2>Explore</h2>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#practice-areas">Practice Areas</a>
          {/* <a href="#people">Our People</a> */}
          <a href="#insights">Insights</a>
          <a href="#contact">Contact</a>
        </nav>

        <nav className="footer-column" aria-label="Practice areas">
          <h2>Practice Areas</h2>
          {practiceAreas.map((area) => (
            <a href="#practice-areas" key={area}>{area}</a>
          ))}
          <a href="#practice-areas">View all practice areas →</a>
        </nav>

        <div className="footer-column footer-contact">
          <h2>Contact</h2>
          <a href="mailto:info@fonslegal.ng">info@fonslegal.ng</a>
          <a href="tel:+2348189673803">0818 967 3803</a>
          <span>Abuja, Nigeria</span>
          <span>Mon – Fri, 9:00 – 17:00 WAT</span>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {year} Fons Legal. All rights reserved.</p>
        <div>
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Use</a>
        </div>
      </div>

        {showBackToTop && (
        <button
            className="back-to-top"
            type="button"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
            <FaArrowUp aria-hidden="true" />
        </button>
        )}
    </footer>
  );
}