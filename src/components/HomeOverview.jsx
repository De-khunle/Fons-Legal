import React from 'react';
import './HomeOverview.css';
import logo from '../assets/fons_bold_logo.png';

const insights = [
  {
    title: 'Nigeria Data Protection Act 2023: Key Compliance Considerations for Businesses',
    date: '8 May 2025',
  },
  {
    title: 'SEC Rules on Digital Assets: What Businesses Need to Know',
    date: '24 April 2025',
  },
  {
    title: 'Navigating Regulatory Compliance in a Dynamic Economy',
    date: '10 April 2025',
  },
];

const firmValues = [
  {
    title: 'Partner-led service',
    text: 'Senior lawyers stay closely involved in every matter, from first instructions to final outcome.',
  },
  {
    title: 'Commercially pragmatic advice',
    text: 'We focus on the outcome you need — clear options, real risks and a recommended path.',
  },
  {
    title: 'One integrated team',
    text: 'Nine practice areas work together, so advice across your business stays joined-up.',
  },
];

export default function HomeOverview() {
  return (
    <section className="home-overview" id="about">
      <div className="overview-desktop">
        <article className="overview-column">
          <h2>About Fons Legal</h2>
          <span className="overview-rule" />
          <p>
            We combine deep legal expertise with commercial insight to deliver
            practical, innovative and effective solutions. Our clients trust us
            to navigate complexity, manage risk and unlock opportunities across
            industries.
          </p>
          <a className="overview-link" href="#about">
            Learn more about us <span aria-hidden="true">→</span>
          </a>
        </article>

        <article className="overview-column">
          <h2>Our People</h2>
          <span className="overview-rule" />
          <p>
            Our lawyers have experience across our practice areas, enabling us
            to provide integrated, forward-thinking advice. We are committed to
            excellence, integrity and delivering exceptional outcomes for our
            clients.
          </p>
          <a className="overview-link" href="#people">
            Meet the team <span aria-hidden="true">→</span>
          </a>
        </article>

        <article className="overview-column overview-insights">
          <h2>Insights</h2>
          <span className="overview-rule" />
          {insights.map((insight) => (
            <a className="overview-insight" href="#insights" key={insight.title}>
              <strong>{insight.title}</strong>
              <span>{insight.date}</span>
            </a>
          ))}
          <a className="overview-link" href="#insights">
            View all insights <span aria-hidden="true">→</span>
          </a>
        </article>
      </div>

    {/* <div> */}
        

      <div className="overview-mobile">
      <h2 className="overview-section-heading">About Fons Legal</h2>
        <div className="overview-photo-frame">
        <div className="overview-photo" role="img" aria-label="Modern office interior">
            <span className="overview-photo-caption">
                <img className="overview-caption-logo" src={logo} alt="" />
                <span>FONS LEGAL</span>
                {/* <span>
                    Boutique by design.<br />
                    Commercial by nature.
                </span> */}
            </span>
        </div>
        </div>

        <div className="overview-mobile-content">
          <p className="overview-eyebrow"><span /> Who we are</p>
          <h2>A boutique firm, built around your business.</h2>
          <p className="overview-mobile-intro">
            We combine deep legal expertise with commercial insight to deliver
            practical, innovative and effective solutions.
          </p>

          <div className="overview-values">
            {firmValues.map((value) => (
              <article className="overview-value" key={value.title}>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>

          <a className="overview-link" href="#about">
            More about us <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    {/* </div> */}
    </section>
  );
}