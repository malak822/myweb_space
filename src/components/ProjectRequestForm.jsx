import { useEffect, useRef, useState } from 'react';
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
  SlidersHorizontal,
  ChevronDown,
  ZoomIn,
  X,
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
  const lightboxRef = useRef(null);
  const lightboxDownOnBackdrop = useRef(false);

  const [touched, setTouched] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [referenceFile, setReferenceFile] = useState(null);
  const [referencePreviewUrl, setReferencePreviewUrl] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const [copied, setCopied] = useState(false);

  const r = t.request;

  const selectedCustomNiche =
    !selectedTemplate && formData.templateId?.startsWith('custom:')
      ? r.customNiches?.find((n) => n.id === formData.templateId) || null
      : null;

  useEffect(() => {
    const dialog = lightboxRef.current;
    if (!dialog) return;
    if (lightboxOpen && selectedTemplate) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [lightboxOpen, selectedTemplate]);

  const localizedServiceTitle =
    t.services.items[formData.serviceId]?.title || formData.serviceId;

  const localizedSelectedFeatureLabels = formData.featureIds
    .map((id) => r.featuresList.find((f) => f.id === id)?.label)
    .filter(Boolean);

  const isOtherCategorySelected =
    formData.categoryIndex !== '' &&
    Number(formData.categoryIndex) === r.businessCategories.length - 1;

  const localizedCategoryLabel = isOtherCategorySelected
    ? formData.customCategory?.trim() || r.businessCategories[Number(formData.categoryIndex)] || ''
    : formData.categoryIndex !== '' && r.businessCategories[Number(formData.categoryIndex)]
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
    if (isOtherCategorySelected && !(formData.customCategory || '').trim()) {
      errs.customCategory = r.customCategoryError;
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

    // Open Telegram App SYNCHRONOUSLY inside user click gesture
    const telegramAppUrl = `tg://resolve?domain=${
      CONTACT_CONFIG.telegramUsername
    }&text=${encodeURIComponent(formattedText)}`;

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(formattedText).catch(() => {});
    }

    window.location.href = telegramAppUrl;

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
    const templateLabel = selectedTemplate
      ? selectedTemplate.name
      : selectedCustomNiche?.label || r.customBannerTitle;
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

    // Open Email compose SYNCHRONOUSLY inside click gesture
    if (isMobile) {
      window.location.href = mailtoHref;
    } else {
      window.open(gmailComposeUrl, '_blank', 'noopener,noreferrer');
    }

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
    <section id="request" className="section section--tinted">
      <div className="container">
        <div className="section-header section-header--center">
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

        <form
          ref={formRef}
          className="request-card"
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

          {/* 1. Selected Design Strip + Clickable Image Preview + Expanded Switcher */}
          <div className="request-selected-bar">
            <div className="request-selected-bar__info">
              {selectedTemplate ? (
                <button
                  type="button"
                  className="request-selected-bar__thumb-btn"
                  aria-label={r.viewImageLabel}
                  title={r.viewImageLabel}
                  onClick={() => setLightboxOpen(true)}
                >
                  <img
                    src={selectedTemplate.image}
                    alt={selectedTemplate.name}
                    className="request-selected-bar__thumb"
                  />
                  <span className="request-selected-bar__zoom" aria-hidden="true">
                    <ZoomIn size={15} />
                  </span>
                </button>
              ) : (
                <div className="request-selected-bar__thumb request-selected-bar__thumb--custom">
                  <Sparkles size={22} aria-hidden="true" />
                </div>
              )}

              <div className="request-selected-bar__meta">
                <span className="request-selected-bar__eyebrow">
                  {selectedTemplate ? r.selectedBannerEyebrow : r.customBannerEyebrow}
                </span>
                <p className="request-selected-bar__title">
                  {selectedTemplate
                    ? selectedTemplate.name
                    : selectedCustomNiche?.label || r.customBannerTitle}
                </p>
                {selectedTemplate && (
                  <span className="request-selected-bar__cat">
                    {selectedTemplateCategoryLabel}
                  </span>
                )}
              </div>
            </div>

            <div className="request-selected-bar__picker">
              <label htmlFor="req-template" className="visually-hidden">
                {r.templateLabel}
              </label>
              <select
                id="req-template"
                name="templateId"
                className="request-template-select"
                value={formData.templateId}
                onChange={(e) => onChangeTemplateId(e.target.value)}
              >
                <optgroup label={r.galleryGroupLabel}>
                  {WEBSITE_TEMPLATES.map((tpl) => (
                    <option key={tpl.id} value={tpl.id}>
                      {tpl.name} — {t.gallery.categories[tpl.category] || tpl.categoryLabel}
                    </option>
                  ))}
                </optgroup>
                <optgroup label={r.customGroupLabel}>
                  {(r.customNiches || []).map((niche) => (
                    <option key={niche.id} value={niche.id}>
                      {niche.label}
                    </option>
                  ))}
                  <option value="custom">{r.templateCustomOpt}</option>
                </optgroup>
              </select>
            </div>
          </div>

          {/* 2. Only 4 Quick Essential Fields */}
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
                aria-describedby={showError('contact') ? 'err-contact' : undefined}
                onChange={(e) => updateField('contact', e.target.value)}
                onBlur={() => setTouched((prev) => ({ ...prev, contact: true }))}
              />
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

          {isOtherCategorySelected && (
            <div className="field custom-category-highlight">
              <label htmlFor="req-custom-category" className="custom-category-highlight__label">
                <Sparkles size={15} aria-hidden="true" />
                <span>
                  {r.customCategoryLabel} <span aria-hidden="true">*</span>
                </span>
              </label>
              <input
                id="req-custom-category"
                name="customCategory"
                type="text"
                required
                autoFocus
                placeholder={r.customCategoryPlaceholder}
                value={formData.customCategory || ''}
                className={showError('customCategory') ? 'is-invalid' : ''}
                aria-invalid={showError('customCategory') ? 'true' : 'false'}
                aria-describedby={showError('customCategory') ? 'err-custom-category' : undefined}
                onChange={(e) => updateField('customCategory', e.target.value)}
                onBlur={() => setTouched((prev) => ({ ...prev, customCategory: true }))}
              />
              {showError('customCategory') && (
                <span id="err-custom-category" className="field-error">
                  <AlertCircle size={14} aria-hidden="true" />
                  {errors.customCategory}
                </span>
              )}
            </div>
          )}

          {/* 3. Short Optional Note */}
          <div className="field request-note-field">
            <label htmlFor="req-description">
              {r.descLabel}{' '}
              <span className="field-optional-tag">({r.optionalTag})</span>
            </label>
            <textarea
              id="req-description"
              name="description"
              rows={2}
              placeholder={r.descPlaceholder}
              value={formData.description}
              onChange={(e) => updateField('description', e.target.value)}
            />
          </div>

          {/* 4. Optional Collapsible Customization Drawer (Closed by default for simplicity!) */}
          <div className="request-advanced">
            <button
              type="button"
              className={`request-advanced__toggle ${
                showAdvanced ? 'request-advanced__toggle--open' : ''
              }`}
              aria-expanded={showAdvanced}
              onClick={() => setShowAdvanced((prev) => !prev)}
            >
              <span className="request-advanced__toggle-left">
                <SlidersHorizontal size={16} aria-hidden="true" />
                <span>{showAdvanced ? r.lessOptionsBtn : r.moreOptionsBtn}</span>
              </span>
              <span className="request-advanced__toggle-right">
                <span className="palette-dots" aria-hidden="true" style={{ paddingTop: 0 }}>
                  <span style={{ backgroundColor: formData.colors.background }} />
                  <span style={{ backgroundColor: formData.colors.primary }} />
                  <span style={{ backgroundColor: formData.colors.accent }} />
                </span>
                <ChevronDown
                  size={17}
                  aria-hidden="true"
                  className="request-advanced__chevron"
                />
              </span>
            </button>

            {showAdvanced && (
              <div className="request-advanced__body">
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

                <div className="field" style={{ marginBottom: 0 }}>
                  <label htmlFor="req-image">{r.uploadLabel}</label>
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
              </div>
            )}
          </div>

          {/* 5. Compact Gold Payment Policy Bar */}
          <div className="request-payment-strip">
            <div className="request-payment-strip__title">
              <ShieldCheck size={17} aria-hidden="true" />
              <span>{t.process.paymentBanner.title}</span>
            </div>
            <div className="summary-payment-note__pills">
              {t.process.paymentBanner.methods.map((method) => (
                <span key={method}>{method}</span>
              ))}
            </div>
          </div>

          {/* 6. Two Bold Side-by-Side Action Buttons */}
          <div className="request-cta-row">
            <button
              type="button"
              className="btn btn--green btn--lg"
              disabled={isSending}
              onClick={handleSendTelegram}
            >
              <Send size={17} aria-hidden="true" />
              {isSending ? r.sendingTelegram : r.sendTelegram}
            </button>

            <button
              type="button"
              className="btn btn--primary btn--lg"
              onClick={handleSendEmail}
            >
              <Mail size={17} aria-hidden="true" />
              {r.sendEmail}
            </button>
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
              style={{ marginTop: '1rem' }}
            >
              <div>{statusMessage.text}</div>
              {statusMessage.actionUrl && (
                <a
                  href={statusMessage.actionUrl}
                  target={statusMessage.external ? '_blank' : undefined}
                  rel={statusMessage.external ? 'noopener noreferrer' : undefined}
                  className="btn btn--soft btn--sm"
                  style={{ marginTop: '0.65rem' }}
                  dir="ltr"
                >
                  {statusMessage.actionLabel}
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              )}
            </div>
          )}

          {/* 7. Subtle Secondary Utility Links */}
          <div className="request-utils-row">
            <button
              type="button"
              className="request-util-link"
              onClick={() => downloadVisualOrderCard(false)}
            >
              <Download size={14} aria-hidden="true" />
              {r.saveCardPng}
            </button>

            <span className="request-util-sep" aria-hidden="true">•</span>

            <button
              type="button"
              className="request-util-link"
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

            <span className="request-util-sep" aria-hidden="true">•</span>

            <a
              href={`mailto:${CONTACT_CONFIG.email}`}
              className="request-util-link"
            >
              {r.defaultMailApp}
            </a>
          </div>
        </form>
      </div>

      {/* Pure Image-Only Lightbox Dialog */}
      <dialog
        ref={lightboxRef}
        className="image-lightbox"
        closedby="any"
        aria-label={selectedTemplate?.name || r.selectedBannerEyebrow}
        onClose={() => setLightboxOpen(false)}
        onPointerDown={(e) => {
          lightboxDownOnBackdrop.current = e.target === lightboxRef.current;
        }}
        onPointerUp={(e) => {
          if (lightboxDownOnBackdrop.current && e.target === lightboxRef.current) {
            setLightboxOpen(false);
          }
          lightboxDownOnBackdrop.current = false;
        }}
      >
        {selectedTemplate && (
          <div className="image-lightbox__inner">
            <button
              type="button"
              className="image-lightbox__close"
              aria-label={t.demo.closeLabel}
              onClick={() => setLightboxOpen(false)}
            >
              <X size={20} aria-hidden="true" />
            </button>
            <img
              src={selectedTemplate.image}
              alt={selectedTemplate.name}
              className="image-lightbox__img"
            />
          </div>
        )}
      </dialog>
    </section>
  );
}
