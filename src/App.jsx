import { useEffect, useMemo, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import DesignGallery from './components/DesignGallery';
import HowItWorks from './components/HowItWorks';
import ProjectRequestForm from './components/ProjectRequestForm';
import ContactFooter from './components/ContactFooter';
import TemplateDemoModal from './components/TemplateDemoModal';
import { WEBSITE_TEMPLATES } from './data/templates';
import { useLanguage } from './i18n/LanguageContext';

const STORAGE_KEY = 'my_web_space_selected_template';

const CATEGORY_TO_INDEX = {
  bakery: '0',
  flowers: '1',
  gifts: '2',
  medical: '3',
  tech: '4',
  market: '5',
  travel: '6',
  photographer: '7',
  gaming: '8',
  fitness: '9',
  events: '10',
  jewelry: '11',
  beauty: '12',
  fashion: '13',
  handmade: '14',
  restaurant: '15',
  candles: '16',
  cars: '17',
  realestate: '18',
  school: '19',
};

export default function App() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [previewTemplate, setPreviewTemplate] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  const [formData, setFormData] = useState(() => {
    let savedTemplateId = 'sucre-creme';
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (
        stored &&
        (stored === 'custom' ||
          stored.startsWith('custom:') ||
          WEBSITE_TEMPLATES.some((tpl) => tpl.id === stored))
      ) {
        savedTemplateId = stored;
      }
    } catch {
      // Ignore storage restrictions
    }

    const initialTemplate = WEBSITE_TEMPLATES.find((tpl) => tpl.id === savedTemplateId);
    return {
      name: '',
      businessName: '',
      contact: '',
      categoryIndex: initialTemplate
        ? CATEGORY_TO_INDEX[initialTemplate.category] || ''
        : '',
      customCategory: '',
      templateId: savedTemplateId,
      serviceId: 'ecommerce',
      colors: {
        background: initialTemplate?.palette[0] || '#FFFFFF',
        primary: initialTemplate?.palette[1] || '#0E110F',
        accent: initialTemplate?.palette[2] || '#7EA888',
      },
      featureIds: ['direct-orders', 'seo-speed'],
      description: '',
    };
  });

  const selectedTemplate = useMemo(
    () => WEBSITE_TEMPLATES.find((tpl) => tpl.id === formData.templateId) || null,
    [formData.templateId]
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, formData.templateId);
    } catch {
      // Ignore storage errors
    }
  }, [formData.templateId]);

  const showToast = (msg) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(''), 4200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const handleSelectTemplate = (template, customAccentOverride = null) => {
    setFormData((prev) => ({
      ...prev,
      templateId: template.id,
      categoryIndex: CATEGORY_TO_INDEX[template.category] ?? prev.categoryIndex,
      colors: {
        background: template.palette[0],
        primary: template.palette[1],
        accent: customAccentOverride || template.palette[2],
      },
    }));

    showToast(t.request.toasts.templateSaved(template.name));

    const requestEl = document.getElementById('request');
    if (requestEl) {
      requestEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleChangeTemplateId = (templateId) => {
    const found = WEBSITE_TEMPLATES.find((tpl) => tpl.id === templateId);
    const customCategoryKey = templateId.startsWith('custom:')
      ? templateId.slice('custom:'.length)
      : null;

    setFormData((prev) => ({
      ...prev,
      templateId,
      categoryIndex: found
        ? CATEGORY_TO_INDEX[found.category] ?? prev.categoryIndex
        : customCategoryKey && CATEGORY_TO_INDEX[customCategoryKey] !== undefined
          ? CATEGORY_TO_INDEX[customCategoryKey]
          : prev.categoryIndex,
      colors: found
        ? {
            background: found.palette[0],
            primary: found.palette[1],
            accent: found.palette[2],
          }
        : prev.colors,
    }));
  };

  const handleSelectService = (serviceId, serviceTitle) => {
    setFormData((prev) => ({ ...prev, serviceId }));
    showToast(t.request.toasts.serviceSelected(serviceTitle));
    const requestEl = document.getElementById('request');
    if (requestEl) {
      requestEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Navbar selectedTemplate={selectedTemplate} />

      <main>
        <Hero
          selectedTemplateId={formData.templateId}
          onPreviewTemplate={setPreviewTemplate}
          onSelectTemplate={handleSelectTemplate}
        />

        <ServicesSection onSelectService={handleSelectService} />

        <DesignGallery
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          selectedTemplateId={formData.templateId}
          onSelectTemplate={handleSelectTemplate}
          onPreviewTemplate={setPreviewTemplate}
        />

        <HowItWorks />

        <AboutSection />

        <ProjectRequestForm
          formData={formData}
          setFormData={setFormData}
          selectedTemplate={selectedTemplate}
          onChangeTemplateId={handleChangeTemplateId}
          onNotify={showToast}
        />
      </main>

      <ContactFooter />

      <TemplateDemoModal
        template={previewTemplate}
        isSelected={previewTemplate?.id === formData.templateId}
        onClose={() => setPreviewTemplate(null)}
        onChooseDesign={handleSelectTemplate}
      />

      {toastMessage && (
        <div className="toast" role="status" aria-live="polite">
          <span className="toast__dot" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </>
  );
}
