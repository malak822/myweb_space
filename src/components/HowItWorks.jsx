import { ArrowRight, ArrowLeft, ShieldCheck, CreditCard } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function HowItWorks() {
  const { isRtl, t } = useLanguage();
  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;
  const payment = t.process.paymentBanner;

  return (
    <section id="process" className="section section--dark">
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '1.5rem',
            marginBottom: 'clamp(2.25rem, 4vw, 3.25rem)',
          }}
        >
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span
              className="eyebrow"
              style={{
                background: 'rgba(130, 173, 140, 0.14)',
                borderColor: 'rgba(130, 173, 140, 0.35)',
                color: '#b7dec0',
              }}
            >
              <span className="eyebrow-dot" aria-hidden="true" />
              {t.process.eyebrow}
            </span>
            <h2 className="section-title">
              {t.process.titleStart}
              <em>{t.process.titleEm}</em>
              {t.process.titleEnd}
            </h2>
            <p className="section-lead">{t.process.lead}</p>
          </div>

          <a href="#request" className="btn btn--ghost-dark">
            {t.process.cta}
            <DirectionalArrow size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="process-grid">
          {t.process.steps.map((step) => (
            <article key={step.number} className="process-card">
              <span className="process-card__num">
                {isRtl ? `${t.process.stepTag} ${step.number}` : `${step.number} / ${t.process.stepTag}`}
              </span>
              <h3 className="process-card__title">{step.title}</h3>
              <p className="process-card__desc">{step.description}</p>
            </article>
          ))}
        </div>

        {/* Transparent Deposit & Payment Methods Banner */}
        <div className="payment-banner">
          <div className="payment-banner__main">
            <div className="payment-banner__icon" aria-hidden="true">
              <ShieldCheck size={22} />
            </div>
            <div>
              <span className="payment-banner__badge">{payment.badge}</span>
              <h3 className="payment-banner__title">{payment.title}</h3>
              <p className="payment-banner__desc">{payment.desc}</p>
            </div>
          </div>

          <div className="payment-banner__methods">
            <span className="payment-banner__methods-label">
              <CreditCard size={14} aria-hidden="true" />
              {payment.methodsLabel}
            </span>
            <div className="payment-pills">
              {payment.methods.map((method) => (
                <span key={method} className="payment-pill">
                  {method}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
