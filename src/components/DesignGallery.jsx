import { Eye, Check, Sparkles } from 'lucide-react';
import { TEMPLATE_CATEGORIES, WEBSITE_TEMPLATES } from '../data/templates';
import { useLanguage } from '../i18n/LanguageContext';

export default function DesignGallery({
  activeCategory,
  onCategoryChange,
  selectedTemplateId,
  onSelectTemplate,
  onPreviewTemplate,
}) {
  const { t } = useLanguage();

  const filteredTemplates =
    activeCategory === 'all'
      ? WEBSITE_TEMPLATES
      : WEBSITE_TEMPLATES.filter((tpl) => tpl.category === activeCategory);

  return (
    <section id="gallery" className="section">
      <div className="container">
        <div className="section-header">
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

        <div className="gallery-toolbar">
          <div className="filter-pills" role="group" aria-label={t.gallery.eyebrow}>
            {TEMPLATE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`filter-pill ${
                  activeCategory === cat.id ? 'filter-pill--active' : ''
                }`}
                aria-pressed={activeCategory === cat.id}
                onClick={() => onCategoryChange(cat.id)}
              >
                {t.gallery.categories[cat.id] || cat.label}
              </button>
            ))}
          </div>

          <span className="gallery-count" aria-live="polite">
            {t.gallery.showing(filteredTemplates.length, WEBSITE_TEMPLATES.length)}
          </span>
        </div>

        <div className="gallery-grid">
          {filteredTemplates.map((template) => {
            const isSelected = selectedTemplateId === template.id;
            const localizedCat =
              t.gallery.categories[template.category] || template.categoryLabel;
            const localizedMeta = t.gallery.templates[template.id];

            return (
              <article
                key={template.id}
                className={`template-card ${isSelected ? 'template-card--selected' : ''}`}
              >
                <div className="template-card__preview">
                  <div className="browser-bar" dir="ltr">
                    <div className="browser-dots" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </div>
                    <span className="browser-url">{template.id}.mywebspace.studio</span>
                  </div>

                  <div
                    className="template-card__image-wrap"
                    onClick={() => onPreviewTemplate(template)}
                    role="button"
                    tabIndex={0}
                    aria-label={`${t.gallery.viewDemo}: ${template.name}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onPreviewTemplate(template);
                      }
                    }}
                  >
                    <img
                      src={template.image}
                      alt={`${template.name} — ${localizedCat}`}
                      loading="lazy"
                    />
                    <span className="template-card__badge">{localizedCat}</span>
                    {isSelected && (
                      <span className="template-card__selected-flag">
                        <Check size={13} aria-hidden="true" />
                        {t.gallery.selected}
                      </span>
                    )}
                  </div>
                </div>

                <div className="template-card__body">
                  <div className="template-card__top">
                    <div>
                      <h3 className="template-card__title">{template.name}</h3>
                      <span className="template-card__style">
                        {localizedMeta?.styleTag || template.styleTag}
                      </span>
                    </div>
                    <div
                      className="palette-dots"
                      title={template.palette.join(', ')}
                      aria-label="Template default color palette"
                    >
                      {template.palette.map((color) => (
                        <span key={color} style={{ backgroundColor: color }} />
                      ))}
                    </div>
                  </div>

                  <p className="template-card__desc">
                    {localizedMeta?.description || template.description}
                  </p>

                  <div className="template-card__actions">
                    <button
                      type="button"
                      className="btn btn--outline btn--sm"
                      onClick={() => onPreviewTemplate(template)}
                    >
                      <Eye size={15} aria-hidden="true" />
                      {t.gallery.viewDemo}
                    </button>
                    <button
                      type="button"
                      className={`btn btn--sm ${isSelected ? 'btn--green' : 'btn--primary'}`}
                      onClick={() => onSelectTemplate(template)}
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
                </div>
              </article>
            );
          })}
        </div>

        <div
          style={{
            marginTop: '2rem',
            padding: '1.15rem 1.4rem',
            borderRadius: 'var(--radius-md)',
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border-light)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <span style={{ fontSize: '0.94rem', color: 'var(--ink-secondary)', fontWeight: 500 }}>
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
