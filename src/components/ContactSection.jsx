import React from "react";
import logo from '../assets/fons_bold_logo.png';
import './ContactSection.css';
import {
  FaEnvelope,
  FaPhone,
  FaXTwitter,
  FaLinkedinIn,
} from 'react-icons/fa6';

function handleSubmit(event) {
  event.preventDefault();

  const formData = new FormData(event.currentTarget);
  const name = formData.get('name');
  const email = formData.get('email');
  const phone = formData.get('phone');
  const message = formData.get('message');

  const subject = encodeURIComponent(`Website enquiry from ${name}`);
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nMessage:\n${message}`,
  );

  window.location.href = `mailto:info@fonslegal.ng?subject=${subject}&body=${body}`;
}

export default function ContactSection() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-desktop">
        <div className="contact-info">
          <h2>Contact us</h2>
          <span className="contact-rule" />

          <a href="mailto:info@fonslegal.ng" className="contact-detail">
            <span aria-hidden="true"><FaEnvelope className="contact-icon" aria-hidden="true" /></span>
            info@fonslegal.ng
          </a>

          <a href="tel:+2348189673803" className="contact-detail">
            <span aria-hidden="true"><FaPhone className="contact-icon" aria-hidden="true" /></span>
            0818 967 3803
          </a>

          <p className="contact-detail">
            <span aria-hidden="true"><FaXTwitter className="contact-icon" aria-hidden="true" /></span>
            @FonsLegal
          </p>

          <p className="contact-detail">
            <span aria-hidden="true"><FaLinkedinIn className="contact-icon" aria-hidden="true" /></span>
            Fons Legal
          </p>
        </div>

        <div className="contact-form-wrap">
          <h2>Send us a message</h2>
          <span className="contact-rule" />

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <input name="name" type="text" placeholder="Full Name" required />
              <input name="email" type="email" placeholder="Email Address" required />
            </div>

            <input name="phone" type="tel" placeholder="Phone Number" />

            <textarea
              name="message"
              placeholder="How can we help?"
              rows="5"
              required
            />

            <button className="contact-submit" type="submit">
              Send message <span aria-hidden="true">→</span>
            </button>
          </form>
        </div>

        <aside className="contact-brand-panel">
          <img src={logo} alt="" />
          <h2>Fons Legal</h2>
          <p>
            Strategic legal counsel for businesses navigating complexity and
            building a better future.
          </p>
          <span className="contact-brand-rule" />
        </aside>
      </div>

      <div className="contact-mobile">
        <p className="contact-mobile-eyebrow"><span /> Let’s talk <span /></p>
        <h2>Let’s talk about what’s next for your business.</h2>
        <p className="contact-mobile-copy">
          Whether you need advice on a specific matter or want to explore how
          we can support your business, our team is ready to talk.
        </p>

        <div className="contact-mobile-actions">
          <a className="contact-mobile-primary" href="mailto:info@fonslegal.ng">
            Get in touch <span aria-hidden="true">→</span>
          </a>
          <a className="contact-mobile-secondary" href="tel:+2348189673803">
            Call 0818 967 3803
          </a>
        </div>
      </div>
    </section>
  );
}