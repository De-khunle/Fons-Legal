import React from 'react';
import './PracticeAreas.css';

const practiceAreas = [
  {
    title: 'Corporate & Commercial',
    description: 'Practical counsel across the lifecycle of your business.',
    icon: 'M4 20V5h16v15M8 20V9h8v11M7 8h2m2 0h2m2 0h2M10 12h4',
  },
  {
    title: 'Company Secretarial',
    description: 'Statutory compliance and governance, handled with precision.',
    icon: 'M4 5h7a4 4 0 0 1 4 4v11a4 4 0 0 0-4-4H4zM20 5h-1a4 4 0 0 0-4 4v11a4 4 0 0 1 4-4h1z',
  },
  {
    title: 'Energy & Natural Resources',
    description: 'Supporting the transition, projects and deals that power growth.',
    icon: 'M13 2 5 13h6l-1 9 9-12h-6z',
  },
  {
    title: 'Intellectual Property',
    description: 'Protecting the ideas, brands and innovations that set you apart.',
    icon: 'M9 18h6M10 21h4M8 14a7 7 0 1 1 8 0c-1 .8-1 2-1 2H9s0-1.2-1-2z',
  },
  {
    title: 'Technology, Media & Telecoms',
    description: 'Advising the businesses shaping the digital economy.',
    icon: 'M12 3v5m0 8v5M3 12h5m8 0h5M5.6 5.6l3.5 3.5m5.8 5.8 3.5 3.5m0-12.8-3.5 3.5m-5.8 5.8-3.5 3.5M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
  },
  {
    title: 'Dispute Resolution',
    description: 'Resolving disputes with strategy, discretion and resolve.',
    icon: 'M12 3v17M5 6h14M7 6l-4 8h8zM17 6l-4 8h8zM8 21h8',
  },
  {
    title: 'Regulatory Compliance',
    description: 'Helping you stay ahead of a changing rulebook.',
    icon: 'M6 3h9l4 4v14H6zM15 3v5h4M9 12h6m-6 4h3m2 2 2 2 4-5',
  },
  {
    title: 'Fintech & Digital Assets',
    description: 'Confident counsel for financial innovation.',
    icon: 'M3 5h18v14H3zM3 9h18M7 15h4',
  },
  {
    title: 'Real Estate',
    description: 'Clear advice on property, development and investment.',
    icon: 'M3 20h18M5 20V10l7-6 7 6v10M9 20v-6h6v6M8 11h.01M16 11h.01',
  },
];

function PracticeIcon({ path }) {
  return (
    <svg
      className="practice-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}

export default function PracticeAreas() {
  return (
    <section className="practice-section" id="practice-areas">
      <p className="practice-desktop-title">Our practice areas</p>

      <div className="practice-mobile-heading">
        <p className="practice-eyebrow"><span /> What we do</p>
        <h2>Our practice areas</h2>
        <p className="practice-intro">
          Nine integrated practice areas, one point of contact. Practical,
          commercial legal advice for every stage of your business.
        </p>
        <a className="practice-view-all" href="#practice-areas">
          View all practice areas <span aria-hidden="true">→</span>
        </a>
      </div>

      <div className="practice-grid">
        {practiceAreas.map((area, index) => (
          <article className="practice-card" key={area.title}>
            <div className="practice-card-top">
              <PracticeIcon path={area.icon} />
              <span className="practice-number">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>

            <h3>{area.title}</h3>
            <p className="practice-description">{area.description}</p>

            <a className="practice-learn-more" href="#contact">
              Learn more <span aria-hidden="true">→</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}