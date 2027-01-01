import React from 'react';
import { useEffect, useRef } from 'react';
import './MobileInsights.css';



const articles = [
  {
    number: '01',
    category: 'Regulatory Compliance',
    date: '8 May 2025',
    title: 'Nigeria Data Protection Act 2023: Key Compliance Considerations for Businesses',
    summary:
      'The NDPA sets the compliance baseline for organisations handling personal data. Here are practical steps for your roadmap.',
    theme: 'navy',
  },
  {
    number: '02',
    category: 'Fintech & Digital Assets',
    date: '24 April 2025',
    title: 'SEC Rules on Digital Assets: What Businesses Need to Know',
    summary:
      'We outline what the framework covers and what digital asset operators should prioritise.',
    theme: 'light',
  },
  {
    number: '03',
    category: 'Regulatory Compliance',
    date: '10 April 2025',
    title: 'Navigating Regulatory Compliance in a Dynamic Economy',
    summary:
      'Compliance works best as a continuous discipline, not an annual scramble.',
    theme: 'navy',
  },
];

export default function MobileInsights() {
    const cardListRef = useRef(null);

useEffect(() => {
  if (!window.matchMedia('(max-width: 520px)').matches) return;

  const cardList = cardListRef.current;
  if (!cardList) return;

  const timer = window.setInterval(() => {
    const card = cardList.querySelector('.insights-card');
    if (!card) return;

    const gap = parseFloat(getComputedStyle(cardList).columnGap) || 0;
    const maxScroll = cardList.scrollWidth - cardList.clientWidth;

    if (cardList.scrollLeft >= maxScroll - 8) {
      cardList.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      cardList.scrollBy({
        left: card.getBoundingClientRect().width + gap,
        behavior: 'smooth',
      });
    }
  }, 3000);

  return () => window.clearInterval(timer);
}, []);
  return (
    <section className="mobile-insights" id="insights">
      <div className="mobile-insights-heading">
        <p className="insights-eyebrow"><span /> Insights</p>
        <h2>Thinking ahead for your business.</h2>
        <p className="insights-intro">
          Timely commentary on regulation, technology, energy and the issues
          shaping the commercial landscape.
        </p>
        <a className="insights-view-all" href="#insights">
          View all insights <span aria-hidden="true">→</span>
        </a>
      </div>

      <div className="insights-card-list" ref={cardListRef}>
        {articles.map((article) => (
          <article className="insights-card" key={article.number}>
            <div className={`insights-card-art insights-card-art-${article.theme}`}>
              <span className="insights-card-brand">Fons Legal · Insight</span>
              <span className="insights-card-number">{article.number}</span>
            </div>

            <div className="insights-card-body">
              <p className="insights-card-meta">
                {article.category} <span>·</span> {article.date}
              </p>
              <h3>{article.title}</h3>
              <p className="insights-card-summary">{article.summary}</p>
              <a href="#insights" className="insights-read-link">
                Read insight <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}