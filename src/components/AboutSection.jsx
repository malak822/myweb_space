import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <div className="about-visual">
          <div className="about-visual__frame">
            <img
              src="/images/studio-hero-craft.jpg"
              alt="my.web_space minimalist developer desk"
              loading="lazy"
            />
          </div>
        </div>

        <div>
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            {t.about.eyebrow}
          </span>
          <h2 className="section-title">
            {t.about.titleStart}
            <em>{t.about.titleEm}</em>
            {t.about.titleEnd}
          </h2>
          <p className="section-lead">{t.about.lead}</p>

          <ul className="about-checklist">
            {t.about.pillars.map((pillar) => (
              <li key={pillar.title}>
                <CheckCircle2 size={17} aria-hidden="true" />
                <span>{pillar.title}</span>
              </li>
            ))}
          </ul>

          <a href="#request" className="btn btn--primary btn--sm">
            {t.nav.startProject}
          </a>
        </div>
      </div>
    </section>
  );
}
