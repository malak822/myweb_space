import { useEffect, useRef, useState } from 'react';
import { Eye, Check, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { TEMPLATE_CATEGORIES, WEBSITE_TEMPLATES } from '../data/templates';
import { useLanguage } from '../i18n/LanguageContext';

function getCircularOffset(index, activeIndex, total) {
  let diff = index - activeIndex;
  const half = Math.floor(total / 2);
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

export default function DesignGallery({
  activeCategory,
  onCategoryChange,
  selectedTemplateId,
  onSelectTemplate,
  onPreviewTemplate,
}) {
  const { isRtl, t } = useLanguage();
  const total = WEBSITE_TEMPLATES.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef(null);

  // When a category filter is triggered (e.g. from pill click), rotate smoothly to that category's template
  useEffect(() => {
    if (activeCategory === 'all') return;
    const matchIdx = WEBSITE_TEMPLATES.findIndex((tpl) => tpl.category === activeCategory);
    if (matchIdx !== -1) {
      setActiveIndex(matchIdx);
    }
  }, [activeCategory]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleCategoryClick = (catId) => {
    onCategoryChange(catId);
    if (catId !== 'all') {
      const idx = WEBSITE_TEMPLATES.findIndex((tpl) => tpl.category === catId);
      if (idx !== -1) setActiveIndex(idx);
    }
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 42) return;
    if (isRtl) {
      if (delta > 0) goNext();
      else goPrev();
    } else {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  const activeTemplate = WEBSITE_TEMPLATES[activeIndex];
  const activeLocalizedCat =
    t.gallery.categories[activeTemplate.category] || activeTemplate.categoryLabel;

  return (
    <section id="gallery" className="section">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            {t.gallery.eyebrow}
          </span>
          <h2 className="section-title">
            {t.gallery.titleStart}
            <em>{t.gallery.titleEm}</em>
            {t.gallery.titleEnd}
          </h2>
          <p className="section-lead">{t.gallery.lead}</p>
        </div>

        {/* Category Quick-Jump Pills */}
        <div
          className="filter-pills filter-pills--center"
          role="group"
          aria-label={t.gallery.eyebrow}
        >
          {TEMPLATE_CATEGORIES.map((cat) => {
            const isCurrent =
              cat.id === 'all'
                ? activeCategory === 'all'
                : activeTemplate.category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                className={`filter-pill ${isCurrent ? 'filter-pill--active' : ''}`}
                aria-pressed={isCurrent}
                onClick={() => handleCategoryClick(cat.id)}
              >
                {t.gallery.categories[cat.id] || cat.label}
              </button>
            );
          })}
        </div>

        {/* 3D Coverflow Stage */}
        <div
          className="coverflow"
          dir="ltr"
          role="region"
          aria-roledescription="carousel"
          aria-label={t.gallery.eyebrow}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') {
              e.preventDefault();
              goPrev();
            } else if (e.key === 'ArrowRight') {
              e.preventDefault();
              goNext();
            }
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Side Prev/Next Floating Arrows */}
          <button
            type="button"
            className="coverflow__arrow coverflow__arrow--prev"
            aria-label="Previous design"
            onClick={goPrev}
          >
            <ChevronLeft size={24} />
          </button>

          <button
            type="button"
            className="coverflow__arrow coverflow__arrow--next"
            aria-label="Next design"
            onClick={goNext}
          >
            <ChevronRight size={24} />
          </button>

          <div className="coverflow__stage">
            {WEBSITE_TEMPLATES.map((template, idx) => {
              const offset = getCircularOffset(idx, activeIndex, total);
              const absOffset = Math.abs(offset);
              const isCenter = offset === 0;
              const isSelected = selectedTemplateId === template.id;
              const localizedCat =
                t.gallery.categories[template.category] || template.categoryLabel;
              const localizedMeta = t.gallery.templates[template.id];

              const posClass =
                offset === 0
                  ? 'coverflow-card--center'
                  : offset === -1
                  ? 'coverflow-card--left-1'
                  : offset === 1
                  ? 'coverflow-card--right-1'
                  : offset === -2
                  ? 'coverflow-card--left-2'
                  : offset === 2
                  ? 'coverflow-card--right-2'
                  : 'coverflow-card--hidden';

              return (
                <article
                  key={template.id}
                  className={`coverflow-card ${posClass} ${
                    isSelected && isCenter ? 'coverflow-card--selected' : ''
                  }`}
                  aria-hidden={absOffset > 2}
                  onClick={() => {
                    if (!isCenter) setActiveIndex(idx);
                  }}
                >
                  <div
                    className="coverflow-card__media"
                    onClick={(e) => {
                      if (isCenter) {
                        e.stopPropagation();
                        onPreviewTemplate(template);
                      }
                    }}
                  >
                    <img
                      src={template.image}
                      alt={`${template.name} — ${localizedCat}`}
                      loading={absOffset <= 1 ? 'eager' : 'lazy'}
                    />

                    {isCenter && isSelected && (
                      <span className="template-card__selected-flag">
                        <Check size={13} aria-hidden="true" />
                        {t.gallery.selected}
                      </span>
                    )}
                  </div>

                  {/* Card Footer Info (Full details on center, compact title on side peeks) */}
                  <div className="coverflow-card__body" dir={isRtl ? 'rtl' : 'ltr'}>
                    <div className="coverflow-card__meta-row">
                      <span className="template-card__cat-inline">{localizedCat}</span>
                      <span className="coverflow-card__counter" dir="ltr">
                        {idx + 1} / {total}
                      </span>
                    </div>

                    <div className="coverflow-card__title-row">
                      <div>
                        <h3 className="coverflow-card__title">{template.name}</h3>
                        <span className="coverflow-card__style">
                          {localizedMeta?.styleTag || template.styleTag}
                        </span>
                      </div>
                      <div className="palette-dots" aria-label="Template color palette">
                        {template.palette.map((color) => (
                          <span key={color} style={{ backgroundColor: color }} />
                        ))}
                      </div>
                    </div>

                    {isCenter && (
                      <>
                        <p className="coverflow-card__desc">
                          {localizedMeta?.description || template.description}
                        </p>

                        <div className="coverflow-card__actions">
                          <button
                            type="button"
                            className="btn btn--outline btn--sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              onPreviewTemplate(template);
                            }}
                          >
                            <Eye size={15} aria-hidden="true" />
                            {t.gallery.viewDemo}
                          </button>
                          <button
                            type="button"
                            className={`btn btn--sm ${isSelected ? 'btn--green' : 'btn--primary'}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectTemplate(template);
                            }}
                          >
                            {isSelected ? (
                              <>
                                <Check size={15} aria-hidden="true" />
                                {t.gallery.selected}
                              </>
                            ) : (
                              <>
                                <Sparkles size={14} aria-hidden="true" />
                                {t.gallery.chooseDesign}
                              </>
                            )}
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Floating Bottom Control Pill Dock (Inspired by Reference!) */}
          <div className="coverflow__dock">
            <button
              type="button"
              className="coverflow__dock-btn"
              aria-label="Previous design"
              onClick={goPrev}
            >
              <ChevronLeft size={18} />
            </button>

            <div className="coverflow__dock-info" dir={isRtl ? 'rtl' : 'ltr'}>
              <img
                src={activeTemplate.image}
                alt=""
                aria-hidden="true"
                className="coverflow__dock-thumb"
              />
              <div className="coverflow__dock-text">
                <strong>{activeTemplate.name}</strong>
                <span>{activeLocalizedCat}</span>
              </div>
            </div>

            <button
              type="button"
              className="coverflow__dock-btn"
              aria-label="Next design"
              onClick={goNext}
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Indicator Dots */}
          <div className="coverflow__dots" role="tablist" aria-label="Choose slide">
            {WEBSITE_TEMPLATES.map((tpl, idx) => (
              <button
                key={tpl.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={tpl.name}
                className={`coverflow__dot ${
                  idx === activeIndex ? 'coverflow__dot--active' : ''
                }`}
                onClick={() => setActiveIndex(idx)}
              />
            ))}
          </div>
        </div>

        {/* Custom Niche Strip */}
        <div
          style={{
            marginTop: '1.75rem',
            padding: '1rem 1.35rem',
            borderRadius: 'var(--radius-md)',
            background: 'var(--bg-subtle)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <span style={{ fontSize: '0.92rem', color: 'var(--ink-secondary)', fontWeight: 500 }}>
            {t.gallery.customCta}
          </span>
          <a href="#request" className="btn btn--soft btn--sm">
            {t.nav.startProject}
          </a>
        </div>
      </div>
    </section>
  );
}
