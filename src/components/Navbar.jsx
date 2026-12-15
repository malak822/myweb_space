import { useState } from 'react';
import { Menu, X, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';
import { CONTACT_CONFIG } from '../config/contactConfig';
import { useLanguage } from '../i18n/LanguageContext';

const LANG_OPTIONS = [
  { code: 'fr', label: 'FR', fullLabel: 'Français' },
  { code: 'ar', label: 'AR', fullLabel: 'العربية' },
];

export default function Navbar({ selectedTemplate }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, setLang, isRtl, t } = useLanguage();

  const NAV_ITEMS = [
    { label: t.nav.about, href: '#about' },
    { label: t.nav.services, href: '#services' },
    { label: t.nav.gallery, href: '#gallery' },
    { label: t.nav.process, href: '#process' },
    { label: t.nav.contact, href: '#contact' },
  ];

  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <>
      <header className="navbar">
        <div className="container navbar__inner">
          <div className="navbar__brand-group">
            <button
              type="button"
              className="navbar__toggle"
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <a href="#top" className="brand-mark" aria-label="my.web_space Home" dir="ltr">
              <img
                src="/images/brand-logo.jpg"
                alt="my.web_space logo"
                className="brand-mark__logo"
              />
              <span>
                my.web_<span className="brand-mark__accent">space</span>
              </span>
            </a>
          </div>

          <nav aria-label="Primary navigation">
            <ul className="navbar__links">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a className="navbar__link" href={item.href}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="navbar__actions">
            <div className="lang-switcher" role="group" aria-label="Language selector" dir="ltr">
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  className={`lang-btn ${lang === opt.code ? 'lang-btn--active' : ''}`}
                  aria-pressed={lang === opt.code}
                  title={opt.fullLabel}
                  onClick={() => setLang(opt.code)}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {selectedTemplate && (
              <a
                href="#request"
                className="selected-pill navbar__desktop-cta"
                title={selectedTemplate.name}
              >
                <CheckCircle2 size={15} aria-hidden="true" />
                <span>{selectedTemplate.name}</span>
              </a>
            )}
            <a href="#request" className="btn btn--primary btn--sm navbar__desktop-cta">
              {t.nav.startProject}
              <DirectionalArrow size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <nav className="mobile-menu" aria-label="Mobile navigation">
          <div className="mobile-lang-row">
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                className={`lang-btn lang-btn--mobile ${
                  lang === opt.code ? 'lang-btn--active' : ''
                }`}
                aria-pressed={lang === opt.code}
                onClick={() => setLang(opt.code)}
              >
                {opt.fullLabel}
              </button>
            ))}
          </div>

          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="mobile-menu__link"
              onClick={() => setMobileOpen(false)}
            >
              <span>{item.label}</span>
              <DirectionalArrow size={18} aria-hidden="true" />
            </a>
          ))}
          <a
            href="#request"
            className="btn btn--green"
            style={{ marginTop: '0.5rem' }}
            onClick={() => setMobileOpen(false)}
          >
            {selectedTemplate
              ? t.nav.customizeSelected(selectedTemplate.name)
              : t.nav.startProject}
          </a>
          <p
            style={{
              marginTop: 'auto',
              textAlign: 'center',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              color: 'var(--ink-muted)',
            }}
          >
            {CONTACT_CONFIG.brandName} • {t.tagline}
          </p>
        </nav>
      )}
    </>
  );
}
