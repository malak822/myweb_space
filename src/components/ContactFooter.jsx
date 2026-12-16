import { Send, Mail, Clock, ArrowUpRight, Instagram } from 'lucide-react';
import { CONTACT_CONFIG } from '../config/contactConfig';
import { useLanguage } from '../i18n/LanguageContext';

export default function ContactFooter() {
  const { isRtl, t } = useLanguage();

  const defaultHello = `Hello ${CONTACT_CONFIG.brandName}! I would like to discuss creating a website for my business.`;
  const defaultSubject = `Website Inquiry — ${CONTACT_CONFIG.brandName}`;

  const telegramChannelHref = `tg://resolve?domain=${CONTACT_CONFIG.telegramUsername}`;

  const gmailComposeHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    CONTACT_CONFIG.email
  )}&su=${encodeURIComponent(defaultSubject)}&body=${encodeURIComponent(defaultHello)}`;
  const emailAppHref = `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(
    defaultSubject
  )}&body=${encodeURIComponent(defaultHello)}`;

  return (
    <>
      <section id="contact" className="section section--subtle">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              {t.contact.eyebrow}
            </span>
            <h2 className="section-title">
              {t.contact.titleStart}
              <em>{t.contact.titleEm}</em>
              {t.contact.titleEnd}
            </h2>
            <p className="section-lead">{t.contact.lead}</p>
          </div>

          <div className="contact-cards">
            <article className="contact-card">
              <div className="contact-card__icon" aria-hidden="true">
                <Instagram size={20} />
              </div>
              <h3>{t.contact.instagramTitle}</h3>
              <p>{t.contact.instagramDesc}</p>
              <a
                href={CONTACT_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                style={{ width: 'fit-content' }}
              >
                {CONTACT_CONFIG.instagramHandle}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </article>

            <article className="contact-card">
              <div className="contact-card__icon" aria-hidden="true">
                <Mail size={20} />
              </div>
              <h3>{t.contact.emailTitle}</h3>
              <p>{t.contact.emailDesc}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem', alignItems: 'center' }}>
                <a href={gmailComposeHref} target="_blank" rel="noopener noreferrer" dir="ltr">
                  {CONTACT_CONFIG.email}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <a href={emailAppHref} style={{ fontSize: '0.8rem', opacity: 0.8 }}>
                  {t.contact.mailApp}
                </a>
              </div>
            </article>

            <article className="contact-card">
              <div className="contact-card__icon" aria-hidden="true">
                <Send size={20} />
              </div>
              <h3>{t.contact.telegramTitle}</h3>
              <p>{t.contact.telegramDesc}</p>
              <a href={telegramChannelHref} dir="ltr" style={{ width: 'fit-content' }}>
                @{CONTACT_CONFIG.telegramUsername}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </article>

            <article className="contact-card">
              <div className="contact-card__icon" aria-hidden="true">
                <Clock size={20} />
              </div>
              <h3>{t.contact.availabilityTitle}</h3>
              <p>{t.contact.availabilityDesc}</p>
              <span
                style={{
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  color: 'var(--green-deep)',
                }}
              >
                {t.contact.responseTime}
              </span>
            </article>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer__top">
            <div>
              <a href="#top" className="brand-mark footer__brand" dir="ltr">
                <img
                  src="/images/brand-logo.jpg"
                  alt="my.web_space logo"
                  className="brand-mark__logo"
                />
                <span>
                  my.web_<span style={{ color: 'var(--green-neon)' }}>space</span>
                </span>
              </a>
              <p
                style={{
                  margin: '0.65rem 0 0',
                  fontSize: '0.9rem',
                  color: 'var(--ink-on-dark-muted)',
                }}
              >
                {t.slogan} — {t.tagline}
              </p>
            </div>

            <nav className="footer__links" aria-label="Footer navigation">
              <a href="#about">{t.nav.about}</a>
              <a href="#services">{t.nav.services}</a>
              <a href="#gallery">{t.nav.gallery}</a>
              <a href="#process">{t.nav.process}</a>
              <a href="#request">{t.nav.startProject}</a>
              <a href="#contact">{t.nav.contact}</a>
              <a
                href={CONTACT_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: 'var(--green-neon)' }}
              >
                <Instagram size={15} aria-hidden="true" />
                {CONTACT_CONFIG.instagramHandle}
              </a>
              <a
                href={telegramChannelHref}
                dir="ltr"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: 'var(--green-soft)' }}
              >
                <Send size={14} aria-hidden="true" />
                @{CONTACT_CONFIG.telegramUsername}
              </a>
            </nav>
          </div>

          <div className="footer__bottom">
            <span>
              {isRtl ? (
                <>
                  جميع الحقوق محفوظة{' '}
                  <bdi dir="ltr">
                    © {new Date().getFullYear()} {CONTACT_CONFIG.brandName}
                  </bdi>{' '}
                  • {t.slogan}
                </>
              ) : (
                <>
                  © {new Date().getFullYear()} <bdi dir="ltr">{CONTACT_CONFIG.brandName}</bdi> —{' '}
                  {t.contact.footerRights}
                </>
              )}
            </span>
            <span style={{ fontSize: '0.82rem' }}>{t.tagline}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
