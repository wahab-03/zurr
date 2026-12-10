import React from 'react';

export default function LegalPageLayout({ title, sections }) {
  return (
    <main>
      <section className="legal-page-section section-pad">
        <article className="legal-card">
          <span className="eyebrow">LEGAL INFORMATION</span>
          <h1>{title}</h1>
          <p className="legal-updated">Last updated: 3 December 2026</p>
          <div className="legal-copy">
            {sections.map(([heading, paragraph], index) => (
              <section key={heading}><h2>{index + 1}. {heading}</h2><p>{paragraph}</p></section>
            ))}
          </div>
        </article>
      </section>
    </main>
  );
}
