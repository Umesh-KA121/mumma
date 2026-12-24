import React from 'react';
import { birthdayConfig } from '../config/birthdayConfig';
import { FloatingDecorations } from '../components/Decorations';

export default function Page5Reasons() {
  const { reasonsSection } = birthdayConfig;

  return (
    <section className="page-stage bg-textured-cream" aria-label="Six Reasons Why You Are the Best Mumma">
      <FloatingDecorations variant="light" />

      <div className="page-container">
        <h2 className="reasons-heading">
          <span className="reason-tag-box">{reasonsSection.highlightTag}</span>
          <span>{reasonsSection.headingRest}</span>
        </h2>

        <div className="reasons-grid">
          {reasonsSection.reasons.map((reason, idx) => (
            <article
              key={reason.id}
              className="reason-card"
              style={{ animationDelay: `${idx * 80}ms` }}
            >
              <div className="reason-thumb">
                <img src={reason.image} alt={reason.title} />
              </div>
              <h3 className="reason-title">{reason.title}</h3>
              <p className="reason-desc">{reason.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
