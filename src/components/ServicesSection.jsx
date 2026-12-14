import { Check, ArrowUpRight } from 'lucide-react';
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
          <p className="section-lead">{t.services.lead}</p>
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
                  <span className="service-card__sub">{localized.subtitle}</span>
                  <h3 className="service-card__title">{localized.title}</h3>
                  <p className="service-card__desc">{localized.description}</p>

                  <ul className="service-card__list">
                    {localized.deliverables.map((item) => (
                      <li key={item}>
                        <Check size={16} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="service-card__footer">
                    <div className="service-card__tags">
                      {localized.idealFor.slice(0, 2).map((tag) => (
                        <span key={tag} className="mini-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      className="btn btn--soft btn--sm"
                      onClick={() => onSelectService(service.id, localized.title)}
                    >
                      {t.services.requestBtn}
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
