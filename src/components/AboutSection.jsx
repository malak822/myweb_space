import { Code2, Palette, Smartphone, MessageCircle } from 'lucide-react';
import { CONTACT_CONFIG } from '../config/contactConfig';
import { useLanguage } from '../i18n/LanguageContext';

const PILLAR_ICONS = [Palette, Code2, Smartphone, MessageCircle];

export default function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <div className="about-visual">
          <div className="about-visual__frame">
            <img
              src="/images/studio-hero-craft.jpg"
              alt="my.web_space minimalist developer desk showing clean web layout design"
              loading="lazy"
            />
          </div>
          <div className="about-visual__caption">
            <code dir="ltr">{CONTACT_CONFIG.brandName}</code>
            <span>{t.about.studioTag}</span>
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
          <p style={{ color: 'var(--ink-secondary)', marginTop: '0.9rem' }}>{t.about.body}</p>

          <div className="about-pillars">
            {t.about.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx] || Code2;
              return (
                <article key={pillar.title} className="pillar-card">
                  <div className="pillar-card__icon" aria-hidden="true">
                    <Icon size={18} />
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.desc}</p>
                </article>
              );
            })}
          </div>

          <a href="#gallery" className="btn btn--primary">
            {t.about.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
