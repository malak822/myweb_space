import { useLanguage } from '../i18n/LanguageContext';

const GALLERY_CATEGORIES = new Set(['all', 'bakery', 'medical', 'tech', 'fashion', 'beauty', 'gifts']);

export default function AudienceStrip({ onSelectCategory }) {
  const { t } = useLanguage();

  const handlePick = (category) => {
    if (GALLERY_CATEGORIES.has(category)) {
      onSelectCategory(category);
      const galleryEl = document.getElementById('gallery');
      galleryEl?.scrollIntoView({ behavior: 'smooth' });
    } else {
      onSelectCategory('all');
      const reqEl = document.getElementById('request');
      reqEl?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="audience-strip" aria-label={t.audience.label}>
      <div className="container audience-strip__inner">
        <p className="audience-strip__label">{t.audience.label}</p>
        <div className="audience-pills">
          {t.audience.items.map((biz) => (
            <button
              key={biz.label}
              type="button"
              className="audience-pill"
              onClick={() => handlePick(biz.category)}
            >
              <span>{biz.label}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
