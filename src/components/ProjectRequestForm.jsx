import { useRef, useState } from 'react';
import {
  Send,
  Mail,
  Download,
  Copy,
  Check,
  ImagePlus,
  Trash2,
  AlertCircle,
  Sparkles,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';
import { WEBSITE_TEMPLATES } from '../data/templates';
import { SERVICES } from '../data/services';
import { CONTACT_CONFIG, isTelegramBotConfigured } from '../config/contactConfig';
import {
  generateOrderSummaryCardBlob,
  buildFormattedOrderMessage,
} from '../utils/orderCardGenerator';
import { useLanguage } from '../i18n/LanguageContext';

export default function ProjectRequestForm({
  formData,
  setFormData,
  selectedTemplate,
  onChangeTemplateId,
  onNotify,
}) {
  const { t } = useLanguage();
  const formRef = useRef(null);
  const fileInputRef = useRef(null);

  const [touched, setTouched] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [referenceFile, setReferenceFile] = useState(null);
  const [referencePreviewUrl, setReferencePreviewUrl] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const [copied, setCopied] = useState(false);

  const r = t.request;

  const localizedServiceTitle =
    t.services.items[formData.serviceId]?.title || formData.serviceId;

  const localizedSelectedFeatureLabels = formData.featureIds
    .map((id) => r.featuresList.find((f) => f.id === id)?.label)
    .filter(Boolean);

  const localizedCategoryLabel =
    formData.categoryIndex !== '' && r.businessCategories[Number(formData.categoryIndex)]
      ? r.businessCategories[Number(formData.categoryIndex)]
      : '';

  const buildOrderPayloadData = () => ({
    ...formData,
    category: localizedCategoryLabel,
    serviceType: localizedServiceTitle,
    features: localizedSelectedFeatureLabels,
  });

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const updateColor = (key, value) => {
    setFormData((prev) => ({
      ...prev,
      colors: { ...prev.colors, [key]: value },
    }));
  };

  const applyColorPreset = (preset) => {
    setFormData((prev) => ({
      ...prev,
      colors: {
        background: preset.colors[0],
        primary: preset.colors[1],
        accent: preset.colors[2],
      },
    }));
  };

  const toggleFeature = (featureId) => {
    setFormData((prev) => {
      const exists = prev.featureIds.includes(featureId);
      return {
        ...prev,
        featureIds: exists
          ? prev.featureIds.filter((f) => f !== featureId)
          : [...prev.featureIds, featureId],
      };
    });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setStatusMessage({ type: 'error', text: r.errors.invalidImage });
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setStatusMessage({ type: 'error', text: r.errors.largeImage });
      return;
    }

    if (referencePreviewUrl) {
      URL.revokeObjectURL(referencePreviewUrl);
    }
    setReferenceFile(file);
    setReferencePreviewUrl(URL.createObjectURL(file));
    setStatusMessage(null);
  };

  const removeReferenceImage = () => {
    if (referencePreviewUrl) {
      URL.revokeObjectURL(referencePreviewUrl);
    }
    setReferenceFile(null);
    setReferencePreviewUrl('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const getErrors = () => {
    const errs = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errs.name = r.errors.name;
    }
    if (!formData.businessName.trim()) {
      errs.businessName = r.errors.businessName;
    }
    if (!formData.contact.trim() || formData.contact.trim().length < 4) {
      errs.contact = r.errors.contact;
    }
    if (formData.categoryIndex === '') {
      errs.categoryIndex = r.errors.category;
    }
    return errs;
  };

  const errors = getErrors();
  const showError = (field) => Boolean((touched[field] || submitAttempted) && errors[field]);

  const validateAndFocus = () => {
    setSubmitAttempted(true);
    const currentErrors = getErrors();
    const firstKey = Object.keys(currentErrors)[0];
    if (firstKey) {
      const el = formRef.current?.querySelector(`[name="${firstKey}"]`);
      el?.focus();
      setStatusMessage({ type: 'error', text: r.errors.formSummary });
      return false;
    }
    setStatusMessage(null);
    return true;
  };

  const downloadVisualOrderCard = async (silent = false) => {
    try {
      const blob = await generateOrderSummaryCardBlob({
        formData: buildOrderPayloadData(),
        selectedTemplate,
        referenceImageUrl: referencePreviewUrl,
      });
      if (!blob) return null;

      const safeBiz = (formData.businessName || 'my-project')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      const fileName = `my-web-space-request-${safeBiz || 'card'}.png`;

      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);

      if (!silent) {
        onNotify(r.toasts.cardDownloaded);
      }
      return blob;
    } catch {
      return null;
    }
  };

  const handleSendTelegram = () => {
    if (!validateAndFocus()) return;
    setStatusMessage(null);

    const payloadData = buildOrderPayloadData();
    const formattedText = buildFormattedOrderMessage({
      formData: payloadData,
      selectedTemplate,
      hasReferenceImage: Boolean(referencePreviewUrl),
    });

    if (isTelegramBotConfigured()) {
      setIsSending(true);
      (async () => {
        try {
          const cardBlob = await generateOrderSummaryCardBlob({
            formData: payloadData,
            selectedTemplate,
            referenceImageUrl: referencePreviewUrl,
          });

          const payload = new FormData();
          payload.append('chat_id', CONTACT_CONFIG.telegramChatId);
          payload.append('caption', formattedText.slice(0, 1020));
          if (cardBlob) {
            payload.append('photo', cardBlob, 'my-web-space-order-card.png');
          }

          const endpoint = cardBlob
            ? `https://api.telegram.org/bot${CONTACT_CONFIG.telegramBotToken}/sendPhoto`
            : `https://api.telegram.org/bot${CONTACT_CONFIG.telegramBotToken}/sendMessage`;

          if (!cardBlob) {
            payload.delete('caption');
            payload.append('text', formattedText);
          }

          const res = await fetch(endpoint, { method: 'POST', body: payload });
          if (!res.ok) throw new Error('Telegram API rejected the request');

          if (referenceFile) {
            const refPayload = new FormData();
            refPayload.append('chat_id', CONTACT_CONFIG.telegramChatId);
            refPayload.append('photo', referenceFile, referenceFile.name);
            refPayload.append(
              'caption',
              `Inspiration image from ${formData.name} (${formData.businessName})`
            );
            await fetch(
              `https://api.telegram.org/bot${CONTACT_CONFIG.telegramBotToken}/sendPhoto`,
              { method: 'POST', body: refPayload }
            );
          }

          setStatusMessage({
            type: 'success',
            text: r.toasts.telegramOpened(CONTACT_CONFIG.telegramUsername),
          });
          onNotify(r.toasts.cardDownloaded);
        } catch {
          const fallbackUrl = `tg://resolve?domain=${
            CONTACT_CONFIG.telegramUsername
          }&text=${encodeURIComponent(formattedText)}`;
          window.location.href = fallbackUrl;
        } finally {
          setIsSending(false);
        }
      })();
      return;
    }

    // Open Telegram App SYNCHRONOUSLY inside the user click gesture (prevents Chrome blocking)
    const telegramAppUrl = `tg://resolve?domain=${
      CONTACT_CONFIG.telegramUsername
    }&text=${encodeURIComponent(formattedText)}`;

    // Copy text to clipboard in parallel as a handy backup
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(formattedText).catch(() => {});
    }

    window.location.href = telegramAppUrl;

    // Generate & download visual PNG card slightly after launching Telegram protocol
    setTimeout(() => {
      downloadVisualOrderCard(true);
    }, 350);

    setStatusMessage({
      type: 'success',
      text: r.toasts.telegramOpened(CONTACT_CONFIG.telegramUsername),
      actionUrl: telegramAppUrl,
      actionLabel: `@${CONTACT_CONFIG.telegramUsername}`,
      external: false,
    });
    onNotify(r.toasts.cardDownloaded);
  };

  const handleSendEmail = () => {
    if (!validateAndFocus()) return;
    setStatusMessage(null);

    const payloadData = buildOrderPayloadData();
    const templateLabel = selectedTemplate ? selectedTemplate.name : r.customBannerTitle;
    const subject = `New Website Request: ${formData.businessName} (${templateLabel})`;
    const body = buildFormattedOrderMessage({
      formData: payloadData,
      selectedTemplate,
      hasReferenceImage: Boolean(referencePreviewUrl),
    });

    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    const mailtoHref = `mailto:${encodeURIComponent(
      CONTACT_CONFIG.email
    )}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      CONTACT_CONFIG.email
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    // Open Email compose SYNCHRONOUSLY inside the click handler so popup blockers never block it
    if (isMobile) {
      window.location.href = mailtoHref;
    } else {
      window.open(gmailComposeUrl, '_blank', 'noopener,noreferrer');
    }

    // Download the Visual Order Card PNG right after opening compose
    downloadVisualOrderCard(true);

    setStatusMessage({
      type: 'success',
      text: r.toasts.emailOpened(CONTACT_CONFIG.email),
      actionUrl: isMobile ? mailtoHref : gmailComposeUrl,
      actionLabel: CONTACT_CONFIG.email,
      external: !isMobile,
    });
    onNotify(r.toasts.cardDownloaded);
  };

  const handleCopyBrief = async () => {
    const message = buildFormattedOrderMessage({
      formData: buildOrderPayloadData(),
      selectedTemplate,
      hasReferenceImage: Boolean(referencePreviewUrl),
    });
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      onNotify(r.toasts.copied);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setStatusMessage({ type: 'error', text: r.errors.formSummary });
    }
  };

  const selectedTemplateCategoryLabel = selectedTemplate
    ? t.gallery.categories[selectedTemplate.category] || selectedTemplate.categoryLabel
    : '';

  return (
    <section id="request" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            {r.eyebrow}
          </span>
          <h2 className="section-title">
            {r.titleStart}
            <em>{r.titleEm}</em>
            {r.titleEnd}
          </h2>
          <p className="section-lead">{r.lead}</p>
        </div>

        <div className="request-layout">
          <form
            ref={formRef}
            className="form-panel"
            aria-labelledby="request-form-heading"
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              handleSendTelegram();
            }}
          >
            <h3 id="request-form-heading" className="visually-hidden">
              {r.eyebrow}
            </h3>

            {/* Live Selected Template Banner */}
            <div className="selected-template-banner">
              {selectedTemplate ? (
                <img
                  src={selectedTemplate.image}
                  alt={selectedTemplate.name}
                  className="selected-template-banner__thumb"
                />
              ) : (
                <div
                  className="selected-template-banner__thumb"
                  style={{
                    display: 'grid',
                    placeItems: 'center',
                    background: '#ffffff',
                    color: 'var(--green-deep)',
                  }}
                >
                  <Sparkles size={26} aria-hidden="true" />
                </div>
              )}

              <div className="selected-template-banner__meta">
                <span className="selected-template-banner__eyebrow">
                  {selectedTemplate ? r.selectedBannerEyebrow : r.customBannerEyebrow}
                </span>
                <p className="selected-template-banner__title">
                  {selectedTemplate
                    ? `${selectedTemplate.name} — ${selectedTemplateCategoryLabel}`
                    : r.customBannerTitle}
                </p>
                <p className="selected-template-banner__sub">
                  {selectedTemplate ? r.selectedBannerSub : r.customBannerSub}
                </p>
              </div>

              <a href="#gallery" className="btn btn--outline btn--sm">
                {r.changeBtn}
              </a>
            </div>

            <div className="form-grid-2">
              <div className="field">
                <label htmlFor="req-name">
                  {r.nameLabel} <span aria-hidden="true">*</span>
                </label>
                <input
                  id="req-name"
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  autoComplete="name"
                  enterKeyHint="next"
                  placeholder={r.namePlaceholder}
                  value={formData.name}
                  className={showError('name') ? 'is-invalid' : ''}
                  aria-invalid={showError('name') ? 'true' : 'false'}
                  aria-describedby={showError('name') ? 'err-name' : undefined}
                  onChange={(e) => updateField('name', e.target.value)}
                  onBlur={() => setTouched((prev) => ({ ...prev, name: true }))}
                />
                {showError('name') && (
                  <span id="err-name" className="field-error">
                    <AlertCircle size={14} aria-hidden="true" />
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="field">
                <label htmlFor="req-business">
                  {r.businessLabel} <span aria-hidden="true">*</span>
                </label>
                <input
                  id="req-business"
                  name="businessName"
                  type="text"
                  required
                  autoComplete="organization"
                  enterKeyHint="next"
                  placeholder={r.businessPlaceholder}
                  value={formData.businessName}
                  className={showError('businessName') ? 'is-invalid' : ''}
                  aria-invalid={showError('businessName') ? 'true' : 'false'}
                  aria-describedby={showError('businessName') ? 'err-business' : undefined}
                  onChange={(e) => updateField('businessName', e.target.value)}
                  onBlur={() => setTouched((prev) => ({ ...prev, businessName: true }))}
                />
                {showError('businessName') && (
                  <span id="err-business" className="field-error">
                    <AlertCircle size={14} aria-hidden="true" />
                    {errors.businessName}
                  </span>
                )}
              </div>
            </div>

            <div className="form-grid-2">
              <div className="field">
                <label htmlFor="req-contact">
                  {r.contactLabel} <span aria-hidden="true">*</span>
                </label>
                <input
                  id="req-contact"
                  name="contact"
                  type="text"
                  required
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  placeholder={r.contactPlaceholder}
                  value={formData.contact}
                  className={showError('contact') ? 'is-invalid' : ''}
                  aria-invalid={showError('contact') ? 'true' : 'false'}
                  aria-describedby={showError('contact') ? 'err-contact' : 'hint-contact'}
                  onChange={(e) => updateField('contact', e.target.value)}
                  onBlur={() => setTouched((prev) => ({ ...prev, contact: true }))}
                />
                <span id="hint-contact" className="field-hint">
                  {r.contactHint}
                </span>
                {showError('contact') && (
                  <span id="err-contact" className="field-error">
                    <AlertCircle size={14} aria-hidden="true" />
                    {errors.contact}
                  </span>
                )}
              </div>

              <div className="field">
                <label htmlFor="req-category">
                  {r.categoryLabel} <span aria-hidden="true">*</span>
                </label>
                <select
                  id="req-category"
                  name="categoryIndex"
                  required
                  value={formData.categoryIndex}
                  className={showError('categoryIndex') ? 'is-invalid' : ''}
                  aria-invalid={showError('categoryIndex') ? 'true' : 'false'}
                  aria-describedby={showError('categoryIndex') ? 'err-category' : undefined}
                  onChange={(e) => updateField('categoryIndex', e.target.value)}
                  onBlur={() => setTouched((prev) => ({ ...prev, categoryIndex: true }))}
                >
                  <option value="">{r.categoryPlaceholder}</option>
                  {r.businessCategories.map((cat, index) => (
                    <option key={index} value={String(index)}>
                      {cat}
                    </option>
                  ))}
                </select>
                {showError('categoryIndex') && (
                  <span id="err-category" className="field-error">
                    <AlertCircle size={14} aria-hidden="true" />
                    {errors.categoryIndex}
                  </span>
                )}
              </div>
            </div>

            <div className="form-grid-2">
              <div className="field">
                <label htmlFor="req-template">{r.templateLabel}</label>
                <select
                  id="req-template"
                  name="templateId"
                  value={formData.templateId}
                  onChange={(e) => onChangeTemplateId(e.target.value)}
                >
                  <option value="custom">{r.templateCustomOpt}</option>
                  {WEBSITE_TEMPLATES.map((tpl) => (
                    <option key={tpl.id} value={tpl.id}>
                      {tpl.name} ({t.gallery.categories[tpl.category] || tpl.categoryLabel})
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="req-service">{r.serviceLabel}</label>
                <select
                  id="req-service"
                  name="serviceId"
                  value={formData.serviceId}
                  onChange={(e) => updateField('serviceId', e.target.value)}
                >
                  {SERVICES.map((svc) => (
                    <option key={svc.id} value={svc.id}>
                      {t.services.items[svc.id]?.title || svc.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <fieldset className="form-fieldset">
              <legend>{r.colorsLegend}</legend>
              <div className="preset-list" role="group" aria-label={r.colorsLegend}>
                {r.colorPresets.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    className="preset-chip"
                    onClick={() => applyColorPreset(preset)}
                  >
                    <span className="preset-chip__dots" aria-hidden="true">
                      {preset.colors.map((c) => (
                        <span key={c} style={{ backgroundColor: c }} />
                      ))}
                    </span>
                    <span>{preset.name}</span>
                  </button>
                ))}
              </div>

              <div className="color-pickers-row">
                <label className="color-picker-card">
                  <input
                    type="color"
                    name="colorBackground"
                    value={formData.colors.background}
                    onChange={(e) => updateColor('background', e.target.value)}
                  />
                  <div>
                    <span>{r.colorBg}</span>
                    <code dir="ltr">{formData.colors.background.toUpperCase()}</code>
                  </div>
                </label>

                <label className="color-picker-card">
                  <input
                    type="color"
                    name="colorPrimary"
                    value={formData.colors.primary}
                    onChange={(e) => updateColor('primary', e.target.value)}
                  />
                  <div>
                    <span>{r.colorPrimary}</span>
                    <code dir="ltr">{formData.colors.primary.toUpperCase()}</code>
                  </div>
                </label>

                <label className="color-picker-card">
                  <input
                    type="color"
                    name="colorAccent"
                    value={formData.colors.accent}
                    onChange={(e) => updateColor('accent', e.target.value)}
                  />
                  <div>
                    <span>{r.colorAccent}</span>
                    <code dir="ltr">{formData.colors.accent.toUpperCase()}</code>
                  </div>
                </label>
              </div>
            </fieldset>

            <fieldset className="form-fieldset">
              <legend>{r.featuresLegend}</legend>
              <div className="features-grid">
                {r.featuresList.map((feat) => {
                  const checked = formData.featureIds.includes(feat.id);
                  return (
                    <label key={feat.id} className="feature-check">
                      <input
                        type="checkbox"
                        name="features"
                        value={feat.id}
                        checked={checked}
                        onChange={() => toggleFeature(feat.id)}
                      />
                      <span>{feat.label}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="field">
              <label htmlFor="req-image">{r.uploadLabel}</label>
              <span className="field-hint">{r.uploadHint}</span>

              <div className="upload-zone">
                <div className="upload-zone__trigger">
                  <input
                    ref={fileInputRef}
                    id="req-image"
                    type="file"
                    accept="image/*"
                    className="visually-hidden"
                    onChange={handleImageUpload}
                  />
                  <button
                    type="button"
                    className="btn btn--outline btn--sm"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <ImagePlus size={16} aria-hidden="true" />
                    {referencePreviewUrl ? r.changeImageBtn : r.uploadBtn}
                  </button>
                  <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                    {r.uploadSpecs}
                  </span>
                </div>

                {referencePreviewUrl && (
                  <div className="upload-preview">
                    <img src={referencePreviewUrl} alt="Uploaded inspiration preview" />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <strong
                        style={{
                          display: 'block',
                          fontSize: '0.86rem',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {referenceFile?.name || 'Image'}
                      </strong>
                      <span style={{ fontSize: '0.78rem', color: 'var(--green-deep)' }}>
                        {r.uploadReady}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="btn btn--outline btn--sm"
                      aria-label="Remove uploaded image"
                      onClick={removeReferenceImage}
                    >
                      <Trash2 size={15} aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="field" style={{ marginBottom: 0 }}>
              <label htmlFor="req-description">{r.descLabel}</label>
              <span className="field-hint">{r.descHint}</span>
              <textarea
                id="req-description"
                name="description"
                rows={4}
                placeholder={r.descPlaceholder}
                value={formData.description}
                onChange={(e) => updateField('description', e.target.value)}
              />
            </div>
          </form>

          {/* Live Order Summary & Send Actions */}
          <aside className="summary-panel" aria-label={r.summaryEyebrow}>
            <div className="summary-panel__header">
              <span className="summary-panel__eyebrow">{r.summaryEyebrow}</span>
              <span
                dir="ltr"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  color: 'var(--ink-muted)',
                }}
              >
                {CONTACT_CONFIG.brandName}
              </span>
            </div>

            <div className="summary-panel__preview">
              {selectedTemplate ? (
                <img src={selectedTemplate.image} alt={selectedTemplate.name} />
              ) : (
                <div
                  style={{
                    aspectRatio: '16 / 9',
                    display: 'grid',
                    placeItems: 'center',
                    padding: '1.5rem',
                    textAlign: 'center',
                    color: '#a6b2a9',
                  }}
                >
                  <div>
                    <Sparkles size={26} style={{ color: 'var(--green-soft)', marginBottom: 8 }} />
                    <div style={{ fontWeight: 600, color: '#ffffff' }}>
                      {r.customBannerTitle}
                    </div>
                  </div>
                </div>
              )}

              <div className="summary-panel__preview-caption">
                <span>{selectedTemplate ? selectedTemplate.name : r.customBannerTitle}</span>
                <div className="palette-dots" aria-label="Selected colors">
                  <span style={{ backgroundColor: formData.colors.background }} />
                  <span style={{ backgroundColor: formData.colors.primary }} />
                  <span style={{ backgroundColor: formData.colors.accent }} />
                </div>
              </div>
            </div>

            <div className="summary-list">
              <div className="summary-row">
                <span>{r.summaryBusiness}</span>
                <strong>{formData.businessName.trim() || r.summaryBusinessFallback}</strong>
              </div>
              <div className="summary-row">
                <span>{r.summaryCategory}</span>
                <strong>{localizedCategoryLabel || r.summaryCategoryFallback}</strong>
              </div>
              <div className="summary-row">
                <span>{r.summaryService}</span>
                <strong>{localizedServiceTitle}</strong>
              </div>
              <div className="summary-row">
                <span>{r.summaryFeatures}</span>
                <strong>
                  {formData.featureIds.length > 0
                    ? r.summaryFeaturesCount(formData.featureIds.length)
                    : r.summaryFeaturesFallback}
                </strong>
              </div>
              <div className="summary-row">
                <span>{r.summaryImageCard}</span>
                <strong style={{ color: 'var(--green-deep)' }}>
                  {referencePreviewUrl ? r.summaryImageBoth : r.summaryImageTemplate}
                </strong>
              </div>
            </div>

            <div className="summary-payment-note">
              <div className="summary-payment-note__title">
                <ShieldCheck size={15} aria-hidden="true" />
                <span>{t.process.paymentBanner.title}</span>
              </div>
              <div className="summary-payment-note__pills">
                {t.process.paymentBanner.methods.map((method) => (
                  <span key={method}>{method}</span>
                ))}
              </div>
            </div>

            <div className="summary-actions">
              <button
                type="button"
                className="btn btn--green"
                disabled={isSending}
                onClick={handleSendTelegram}
              >
                <Send size={16} aria-hidden="true" />
                {isSending ? r.sendingTelegram : r.sendTelegram}
              </button>

              <button
                type="button"
                className="btn btn--primary"
                onClick={handleSendEmail}
              >
                <Mail size={16} aria-hidden="true" />
                {r.sendEmail}
              </button>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.55rem' }}>
                <button
                  type="button"
                  className="btn btn--outline btn--sm"
                  onClick={() => downloadVisualOrderCard(false)}
                >
                  <Download size={14} aria-hidden="true" />
                  {r.saveCardPng}
                </button>
                <button
                  type="button"
                  className="btn btn--outline btn--sm"
                  onClick={handleCopyBrief}
                >
                  {copied ? (
                    <>
                      <Check size={14} aria-hidden="true" />
                      {r.copied}
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      {r.copyText}
                    </>
                  )}
                </button>
              </div>
            </div>

            {statusMessage && (
              <div
                role="status"
                aria-live="polite"
                className={`status-banner ${
                  statusMessage.type === 'error'
                    ? 'status-banner--error'
                    : 'status-banner--success'
                }`}
              >
                <div>{statusMessage.text}</div>
                {statusMessage.actionUrl && (
                  <a
                    href={statusMessage.actionUrl}
                    target={statusMessage.external ? '_blank' : undefined}
                    rel={statusMessage.external ? 'noopener noreferrer' : undefined}
                    className="btn btn--soft btn--sm"
                    style={{ marginTop: '0.65rem', width: '100%' }}
                    dir="ltr"
                  >
                    {statusMessage.actionLabel}
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            )}

            <p className="summary-note">
              {r.summaryNote}{' '}
              <a
                href={`https://t.me/${CONTACT_CONFIG.telegramUsername}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--green-deep)', textDecoration: 'underline', marginInlineEnd: '0.6rem' }}
              >
                {r.telegramWeb} <ExternalLink size={11} style={{ display: 'inline' }} />
              </a>
              <a
                href={`mailto:${CONTACT_CONFIG.email}`}
                style={{ color: 'var(--green-deep)', textDecoration: 'underline' }}
              >
                {r.defaultMailApp}
              </a>
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
