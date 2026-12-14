import { useState } from 'react';
import { ArrowRight, ArrowLeft, Eye, Sparkles, Check } from 'lucide-react';
import { CONTACT_CONFIG } from '../config/contactConfig';
import { WEBSITE_TEMPLATES } from '../data/templates';
import { useLanguage } from '../i18n/LanguageContext';

const FEATURED_HERO_IDS = ['sucre-creme', 'cabinet-sante', 'pulse-mobile', 'nacre-studio'];

export default function Hero({ onPreviewTemplate, onSelectTemplate, selectedTemplateId }) {
  const { isRtl, t } = useLanguage();
  const featuredTemplates = WEBSITE_TEMPLATES.filter((tpl) =>
    FEATURED_HERO_IDS.includes(tpl.id)
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const activeTemplate = featuredTemplates[activeIndex] || featuredTemplates[0];
  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  const activeCategoryLabel =
    t.gallery.categories[activeTemplate.category] || activeTemplate.categoryLabel;
  const activeStyleTag =
    t.gallery.templates[activeTemplate.id]?.styleTag || activeTemplate.styleTag;

  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <div>
          <div className="hero__tagline-row">
            <span className="eyebrow" style={{ marginBottom: 0 }}>
              <span className="eyebrow-dot" aria-hidden="true" />
              {t.tagline}
            </span>
            <span className="hero__mono-tag" dir="ltr">
              {CONTACT_CONFIG.brandName}
            </span>
          </div>

          <h1 className="hero__title">
            {t.hero.titleLine1}
            <br />
            {t.hero.titleLine2Prefix}
            <span className="hero__title-accent">{t.hero.titleAccent}</span>
          </h1>

          <p className="hero__subtitle">{t.hero.subtitle}</p>

          <div className="hero__actions">
            <a href="#gallery" className="btn btn--primary">
              {t.hero.ctaExplore}
              <DirectionalArrow size={17} aria-hidden="true" />
            </a>
            <a href="#gallery" className="btn btn--soft">
              <Sparkles size={16} aria-hidden="true" />
              {t.hero.ctaChoose}
            </a>
            <a href="#request" className="btn btn--outline">
              {t.hero.ctaStart}
            </a>
          </div>

          <div className="hero__highlights">
            {t.hero.highlights.map((item) => (
              <div key={item.title} className="hero__highlight-item">
                <span className="hero__highlight-title">{item.title}</span>
                <span className="hero__highlight-desc">{item.desc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Mini-Showcase of Real Templates */}
        <div className="hero-showcase" aria-label="Featured website design previews">
          <div className="hero-showcase__browser">
            <div className="browser-bar" dir="ltr">
              <div className="browser-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <div className="browser-url">{activeTemplate.id}.mywebspace.studio</div>
              <span
                style={{
                  fontFamily: isRtl ? 'Cairo, sans-serif' : 'var(--font-mono)',
                  fontSize: '0.7rem',
                  color: 'var(--green-deep)',
                  fontWeight: 700,
                }}
              >
                {t.hero.livePreview}
              </span>
            </div>

            <div className="hero-showcase__stage">
              <img
                src={activeTemplate.image}
                alt={`${activeTemplate.name} — ${activeCategoryLabel}`}
                fetchPriority="high"
              />
            </div>

            <div className="hero-showcase__footer">
              <div className="hero-showcase__info">
                <strong>{activeTemplate.name}</strong>
                <span>
                  {activeCategoryLabel} • {activeStyleTag}
                </span>
              </div>
              <div style={{ display: 'flex', gap: '0.45rem' }}>
                <button
                  type="button"
                  className="btn btn--outline btn--sm"
                  onClick={() => onPreviewTemplate(activeTemplate)}
                >
                  <Eye size={14} aria-hidden="true" />
                  {t.hero.demoBtn}
                </button>
                <button
                  type="button"
                  className="btn btn--green btn--sm"
                  onClick={() => onSelectTemplate(activeTemplate)}
                >
                  {selectedTemplateId === activeTemplate.id ? (
                    <>
                      <Check size={14} aria-hidden="true" />
                      {t.hero.selectedBtn}
                    </>
                  ) : (
                    t.hero.chooseBtn
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="hero-showcase__tabs" role="tablist" aria-label="Switch featured preview">
            {featuredTemplates.map((tpl, idx) => (
              <button
                key={tpl.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                className={`hero-showcase__tab ${
                  idx === activeIndex ? 'hero-showcase__tab--active' : ''
                }`}
                onClick={() => setActiveIndex(idx)}
              >
                <span className="hero-showcase__tab-cat">
                  {(t.gallery.categories[tpl.category] || tpl.categoryLabel).split(' ')[0]}
                </span>
                <span className="hero-showcase__tab-name">{tpl.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
