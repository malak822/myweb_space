import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/services';
import { useLanguage } from '../i18n/LanguageContext';

export default function ServicesSection({ onSelectService }) {
  const { t } = useLanguage();

  return (
    <section id="services" className="section section--subtle">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            {t.services.eyebrow}
          </span>
          <h2 className="section-title">
            {t.services.titleStart}
            <em>{t.services.titleEm}</em>
            {t.services.titleEnd}
          </h2>
        </div>

        <div className="services-grid">
          {SERVICES.map((service) => {
            const localized = t.services.items[service.id] || service;
            return (
              <article key={service.id} className="service-card">
                <div className="service-card__media">
                  <img src={service.image} alt={localized.title} loading="lazy" />
                </div>

                <div className="service-card__body">
                  <h3 className="service-card__title">{localized.title}</h3>
                  <p className="service-card__desc">{localized.subtitle}</p>
                  <button
                    type="button"
                    className="service-card__link"
                    onClick={() => onSelectService(service.id, localized.title)}
                  >
                    {t.services.requestBtn}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
