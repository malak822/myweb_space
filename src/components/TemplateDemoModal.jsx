import { useEffect, useRef, useState } from 'react';
import { Monitor, Tablet, Smartphone, X, Check, Sparkles, ShoppingBag } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const TEST_ACCENTS = [
  { name: 'Template Default', color: null },
  { name: 'Soft Sage', color: '#2F5E41' },
  { name: 'Obsidian Black', color: '#141715' },
  { name: 'Warm Rose', color: '#9D5D63' },
  { name: 'Espresso Gold', color: '#6E5238' },
];

export default function TemplateDemoModal({
  template,
  isSelected,
  onClose,
  onChooseDesign,
}) {
  const { t } = useLanguage();
  const dialogRef = useRef(null);
  const [viewport, setViewport] = useState('desktop');
  const [customAccent, setCustomAccent] = useState(null);
  const [demoNotice, setDemoNotice] = useState('');
  const [nailShape, setNailShape] = useState('Almond');
  const [nailLength, setNailLength] = useState('M');
  const [nailGlue, setNailGlue] = useState('Gel Pads (Stickers réutilisables)');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (template) {
      setViewport('desktop');
      setCustomAccent(null);
      setDemoNotice('');
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [template]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const handleNativeClose = () => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = '';
    }
    onClose();
  };

  const activeButtonColor = customAccent || template?.demo.accentButton || '#0E110F';
  const localizedCat = template
    ? t.gallery.categories[template.category] || template.categoryLabel
    : '';

  return (
    <dialog
      ref={dialogRef}
      className="demo-dialog"
      aria-labelledby="demo-dialog-title"
      closedby="any"
      onClose={handleNativeClose}
    >
      {template && (
        <>
          <div className="demo-modal__bar">
            <div className="demo-modal__title-wrap">
              <h1 id="demo-dialog-title" className="demo-modal__title">
                {template.name}
              </h1>
              <span className="demo-modal__cat">{localizedCat}</span>
            </div>

            <div className="demo-modal__controls">
              <div className="viewport-switcher" role="group" aria-label="Preview screen size">
                <button
                  type="button"
                  className={`viewport-btn ${viewport === 'desktop' ? 'viewport-btn--active' : ''}`}
                  onClick={() => setViewport('desktop')}
                  aria-pressed={viewport === 'desktop'}
                >
                  <Monitor size={14} aria-hidden="true" />
                  <span>{t.demo.desktop}</span>
                </button>
                <button
                  type="button"
                  className={`viewport-btn ${viewport === 'tablet' ? 'viewport-btn--active' : ''}`}
                  onClick={() => setViewport('tablet')}
                  aria-pressed={viewport === 'tablet'}
                >
                  <Tablet size={14} aria-hidden="true" />
                  <span>{t.demo.tablet}</span>
                </button>
                <button
                  type="button"
                  className={`viewport-btn ${viewport === 'mobile' ? 'viewport-btn--active' : ''}`}
                  onClick={() => setViewport('mobile')}
                  aria-pressed={viewport === 'mobile'}
                >
                  <Smartphone size={14} aria-hidden="true" />
                  <span>{t.demo.mobile}</span>
                </button>
              </div>

              <button
                type="button"
                className="demo-modal__close"
                aria-label={t.demo.closeLabel}
                onClick={() => dialogRef.current?.close()}
              >
                <X size={18} />
              </button>
            </div>
          </div>

          <div className="demo-modal__canvas">
            <div
              className={`demo-frame ${
                viewport === 'tablet'
                  ? 'demo-frame--tablet'
                  : viewport === 'mobile'
                  ? 'demo-frame--mobile'
                  : ''
              }`}
              style={{
                backgroundColor: template.demo.accentBg,
                color: template.demo.accentText,
              }}
            >
              <div className="demo-site__nav">
                <span className="demo-site__brand">{template.demo.brand}</span>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    fontSize: '0.84rem',
                  }}
                >
                  {viewport === 'desktop' && (
                    <>
                      <span>{t.demo.navCollection}</span>
                      <span>{t.demo.navAbout}</span>
                      <span>{t.demo.navContact}</span>
                    </>
                  )}
                  <button
                    type="button"
                    className="btn btn--sm"
                    style={{
                      backgroundColor: activeButtonColor,
                      color: '#ffffff',
                      minHeight: '36px',
                    }}
                    onClick={() => setDemoNotice(t.demo.headerNotice(template.demo.cta))}
                  >
                    {template.demo.cta}
                  </button>
                </div>
              </div>

              <img
                src={template.image}
                alt={`${template.name} full visual preview`}
                className="demo-site__hero-img"
              />

              <div className="demo-site__content">
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                  }}
                >
                  <div style={{ maxWidth: '520px' }}>
                    <span
                      style={{
                        display: 'inline-block',
                        fontSize: '0.74rem',
                        fontFamily: 'var(--font-mono)',
                        padding: '0.25rem 0.65rem',
                        borderRadius: '999px',
                        backgroundColor: template.demo.accentSoft,
                        marginBottom: '0.6rem',
                      }}
                    >
                      {template.demo.highlightLabel}
                    </span>
                    <h2
                      style={{
                        margin: '0 0 0.45rem',
                        fontFamily: 'var(--font-serif)',
                        fontSize: 'clamp(1.6rem, 2.8vw, 2.25rem)',
                        lineHeight: 1.12,
                      }}
                    >
                      {template.demo.tagline}
                    </h2>
                    <p style={{ margin: 0, fontSize: '0.94rem', opacity: 0.82 }}>
                      {template.demo.subcopy}
                    </p>
                  </div>

                  <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="btn btn--sm"
                      style={{ backgroundColor: activeButtonColor, color: '#ffffff' }}
                      onClick={() => setDemoNotice(t.demo.ctaNotice(template.demo.cta))}
                    >
                      {template.demo.cta}
                    </button>
                    <button
                      type="button"
                      className="btn btn--outline btn--sm"
                      onClick={() =>
                        setDemoNotice(t.demo.featuresNotice(template.features.join(' • ')))
                      }
                    >
                      {template.demo.secondaryCta}
                    </button>
                  </div>
                </div>

                {template.demo.nailConfigurator && (
                  <div
                    style={{
                      marginTop: '1.25rem',
                      padding: '1rem 1.15rem',
                      borderRadius: '16px',
                      background: '#ffffff',
                      border: `1.5px solid ${template.demo.accentSoft}`,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.85rem',
                    }}
                  >
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
                      <strong style={{ fontSize: '0.82rem', marginInlineEnd: '0.35rem' }}>
                        Forme / الشكل:
                      </strong>
                      {template.demo.nailConfigurator.shapes.map((shape) => (
                        <button
                          key={shape}
                          type="button"
                          className="btn btn--sm"
                          style={{
                            minHeight: '34px',
                            padding: '0.3rem 0.85rem',
                            backgroundColor: nailShape === shape ? activeButtonColor : template.demo.accentSoft,
                            color: nailShape === shape ? '#ffffff' : template.demo.accentText,
                          }}
                          onClick={() => {
                            setNailShape(shape);
                            setDemoNotice(`Sélection : ${shape} (${nailLength}) • ${nailGlue}`);
                          }}
                        >
                          {shape}
                        </button>
                      ))}
                      <strong style={{ fontSize: '0.82rem', marginInlineStart: '0.6rem' }}>
                        Taille:
                      </strong>
                      {template.demo.nailConfigurator.lengths.map((len) => (
                        <button
                          key={len}
                          type="button"
                          className="btn btn--sm"
                          style={{
                            minHeight: '34px',
                            padding: '0.3rem 0.7rem',
                            backgroundColor: nailLength === len ? template.demo.accentText : '#f5f2fa',
                            color: nailLength === len ? '#ffffff' : template.demo.accentText,
                          }}
                          onClick={() => {
                            setNailLength(len);
                            setDemoNotice(`Sélection : ${nailShape} (${len}) • ${nailGlue}`);
                          }}
                        >
                          {len}
                        </button>
                      ))}
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
                      <strong style={{ fontSize: '0.82rem', marginInlineEnd: '0.35rem' }}>
                        Fixation / الغراء:
                      </strong>
                      {template.demo.nailConfigurator.glues.map((glue) => (
                        <button
                          key={glue}
                          type="button"
                          className="btn btn--sm"
                          style={{
                            minHeight: '34px',
                            padding: '0.3rem 0.85rem',
                            backgroundColor: nailGlue === glue ? activeButtonColor : '#f8f5fc',
                            color: nailGlue === glue ? '#ffffff' : template.demo.accentText,
                            border: `1px solid ${activeButtonColor}`,
                          }}
                          onClick={() => {
                            setNailGlue(glue);
                            setDemoNotice(`Sélection : ${nailShape} (${nailLength}) • ${glue}`);
                          }}
                        >
                          {glue}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {demoNotice && (
                  <div
                    role="status"
                    style={{
                      marginTop: '1rem',
                      padding: '0.75rem 1rem',
                      borderRadius: '12px',
                      backgroundColor: '#ffffff',
                      border: `1.5px solid ${activeButtonColor}`,
                      fontSize: '0.86rem',
                      color: '#0E110F',
                    }}
                  >
                    {demoNotice}
                  </div>
                )}

                <div className="demo-site__items">
                  {template.demo.items.map((item) => (
                    <div key={item.name} className="demo-site__item-card">
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'baseline',
                          gap: '0.5rem',
                        }}
                      >
                        <strong style={{ fontSize: '0.96rem' }}>{item.name}</strong>
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontWeight: 600,
                            fontSize: '0.88rem',
                            color: activeButtonColor,
                          }}
                        >
                          {item.price}
                        </span>
                      </div>
                      <span style={{ fontSize: '0.82rem', opacity: 0.72 }}>{item.meta}</span>
                      <button
                        type="button"
                        className="btn btn--sm"
                        style={{
                          marginTop: '0.55rem',
                          backgroundColor: template.demo.accentSoft,
                          color: template.demo.accentText,
                          minHeight: '36px',
                          width: '100%',
                        }}
                        onClick={() => setDemoNotice(t.demo.addedNotice(item.name, item.price))}
                      >
                        <ShoppingBag size={14} aria-hidden="true" />
                        {t.demo.quickAction}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="demo-modal__footer">
            <div className="demo-modal__swatches">
              <span>{t.demo.testAccent}</span>
              {TEST_ACCENTS.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  className={`demo-swatch-btn ${
                    customAccent === item.color ? 'demo-swatch-btn--active' : ''
                  }`}
                  style={{
                    backgroundColor: item.color || template.demo.accentButton,
                  }}
                  title={item.name}
                  aria-label={item.name}
                  onClick={() => setCustomAccent(item.color)}
                />
              ))}
            </div>

            <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn--outline btn--sm"
                onClick={() => dialogRef.current?.close()}
              >
                {t.demo.keepBrowsing}
              </button>
              <button
                type="button"
                className="btn btn--green btn--sm"
                autoFocus
                onClick={() => {
                  onChooseDesign(template, customAccent);
                  dialogRef.current?.close();
                }}
              >
                {isSelected ? (
                  <>
                    <Check size={15} aria-hidden="true" />
                    {t.demo.selectedCustomize}
                  </>
                ) : (
                  <>
                    <Sparkles size={15} aria-hidden="true" />
                    {t.demo.chooseDesign}
                  </>
                )}
              </button>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
