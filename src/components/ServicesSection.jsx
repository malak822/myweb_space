import { useState } from 'react';
import { Check, ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/services';
import { useLanguage } from '../i18n/LanguageContext';

export default function ServicesSection({ onSelectService }) {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);

  const activeService = SERVICES[activeIndex] || SERVICES[0];
  const activeLocalized = t.services.items[activeService.id] || activeService;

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

        <div className="services-showcase">
          {/* Clean Vertical Interactive List (No Heavy Boxes) */}
          <div className="services-list" role="tablist" aria-label={t.services.eyebrow}>
            {SERVICES.map((service, idx) => {
              const localized = t.services.items[service.id] || service;
              const isActive = idx === activeIndex;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`service-tab ${isActive ? 'service-tab--active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                >
                  <span className="service-tab__num">0{idx + 1}</span>
                  <div className="service-tab__text">
                    <strong>{localized.title}</strong>
                    <span>{localized.subtitle}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Giant Crystal-Clear Visual Stage */}
          <div className="service-stage" role="tabpanel">
            <div className="service-stage__media">
              <img src={activeService.image} alt={activeLocalized.title} />
            </div>

            <div className="service-stage__content">
              <div className="service-stage__head">
                <div>
                  <h3 className="service-stage__title">{activeLocalized.title}</h3>
                  <p className="service-stage__desc">{activeLocalized.description}</p>
                </div>
                <button
                  type="button"
                  className="btn btn--primary btn--sm"
                  onClick={() => onSelectService(activeService.id, activeLocalized.title)}
                >
                  {t.services.requestBtn}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </button>
              </div>

              <ul className="service-stage__deliverables">
                {activeLocalized.deliverables.map((item) => (
                  <li key={item}>
                    <Check size={15} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
