export const TRANSLATIONS = {
  en: {
    dir: 'ltr',
    langName: 'EN',
    slogan: 'Your Idea, My Code.',
    tagline: 'Code • Create • Innovate',
    nav: {
      about: 'About',
      services: 'Services',
      gallery: 'Design Gallery',
      process: 'How It Works',
      contact: 'Contact',
      startProject: 'Start Your Project',
      customizeSelected: (name) => `Customize "${name}"`,
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      titleLine1: 'Your Idea,',
      titleLine2Prefix: 'My ',
      titleAccent: 'Code.',
      subtitle:
        'I design and build clean, modern, and custom-coded websites that help small businesses and growing brands shine online—from homemade bakeries, flower shops, and gift studios to beauty salons, fashion stores, and cafés.',
      ctaExplore: 'Explore Designs',
      ctaChoose: 'Choose Your Design',
      ctaStart: 'Start Your Project',
      highlights: [
        { title: 'Visual First', desc: 'Preview real small-business designs before you order.' },
        { title: 'Tailored to You', desc: 'Your brand colors, photos, products, and custom features.' },
        { title: 'Direct 1-on-1', desc: 'Send your brief straight to me via Telegram or Email.' },
      ],
      livePreview: 'LIVE PREVIEW',
      demoBtn: 'Demo',
      chooseBtn: 'Choose',
      selectedBtn: 'Selected',
    },
    audience: {
      label: 'Built for small businesses & growing brands — click your niche to explore designs:',
      items: [
        { label: 'Homemade Cakes & Desserts', category: 'bakery' },
        { label: 'Flower Shops & Florists', category: 'flowers' },
        { label: 'Printed Chocolate Favors & Cards', category: 'gifts' },
        { label: 'Doctors & Medical Clinics', category: 'medical' },
        { label: 'Phone & Tech Stores', category: 'tech' },
        { label: 'Superettes & Mini-Markets', category: 'market' },
        { label: 'Travel & Tourism Agencies', category: 'travel' },
        { label: 'Trampoline & Play Parks (Tri Park)', category: 'gaming' },
        { label: 'Gyms & Fitness Clubs', category: 'fitness' },
        { label: 'Wedding & Event Halls', category: 'events' },
        { label: 'Gold, Jewelry & Fashion', category: 'fashion' },
        { label: 'Beauty & Nail Salons', category: 'beauty' },
        { label: 'Restaurants & Cafés', category: 'restaurant' },
      ],
    },
    about: {
      eyebrow: 'About Me',
      titleStart: 'A personal web studio built for businesses with ',
      titleEm: 'real craft',
      titleEnd: '.',
      lead:
        'Welcome to my.web_space. I’m an independent web developer and designer passionate about helping small business owners, makers, and growing brands turn their ideas into elegant, working websites.',
      body:
        'Whether you bake homemade cakes, arrange fresh flowers, wrap custom party favors, run a nail salon, or manage an established store—you shouldn’t have to guess what your website will look like. Explore the visual gallery, pick a direction you love, and I’ll customize and code it around your business.',
      studioTag: 'Personal Creative Web Studio',
      cta: 'Browse Visual Templates',
      pillars: [
        {
          title: 'Crafted Around Your Brand',
          desc: 'Every bakery, florist, salon, or store has its own atmosphere. Your website reflects your colors, style, and story.',
        },
        {
          title: 'Clean, Hand-Written Code',
          desc: 'Built with modern web standards so your site loads quickly, feels smooth, and stays easy to grow over time.',
        },
        {
          title: 'Designed for Mobile Customers',
          desc: 'Most customers discover small businesses from Instagram or links on their phone—every page looks effortless on any screen.',
        },
        {
          title: 'Personal Collaboration',
          desc: 'You speak directly with the developer building your site—no middlemen, confusing agency jargon, or impersonal handoffs.',
        },
      ],
    },
    services: {
      eyebrow: 'Services',
      titleStart: 'Websites crafted to match how your business ',
      titleEm: 'actually',
      titleEnd: ' works.',
      lead:
        'From charming small-business storefronts to bespoke personal brands, every service is designed for clarity, speed, and effortless customer inquiries.',
      requestBtn: 'Request',
      items: {
        ecommerce: {
          title: 'E-Commerce Websites',
          subtitle: 'Sell online with effortless elegance',
          description:
            'Complete online stores designed for bakeries, flower shops, gift boutiques, fashion labels, and handmade brands—featuring clean product catalogs, smart baskets, and direct checkout or Telegram/WhatsApp ordering.',
          idealFor: ['Online Boutiques', 'Bakeries & Florists'],
          deliverables: ['Product & variant catalog', 'Mobile-first cart & order flow', 'Fast loading & easy updates'],
        },
        business: {
          title: 'Business Websites',
          subtitle: 'Turn visitors into loyal clients',
          description:
            'Polished, trustworthy websites for beauty salons, cafés, restaurants, event decorators, and local businesses—built to showcase your menu, services, location, and let customers book or inquire in seconds.',
          idealFor: ['Beauty & Nail Salons', 'Restaurants & Cafés'],
          deliverables: ['Service menus & galleries', 'Booking & inquiry forms', 'Google-ready SEO structure'],
        },
        portfolio: {
          title: 'Portfolio Websites',
          subtitle: 'Let your craft speak for itself',
          description:
            'Editorial, distraction-free portfolios for nail artists, cake designers, stylists, creatives, and personal brands who want their visual work presented with refined typography and smooth transitions.',
          idealFor: ['Personal Brands', 'Creative Artists'],
          deliverables: ['Curated project galleries', 'Personal brand storytelling', 'Direct client contact links'],
        },
        landing: {
          title: 'Landing Pages',
          subtitle: 'Focused pages that convert',
          description:
            'High-impact single-page websites for product launches, seasonal gift collections, special events, or Instagram bio links—designed around one clear goal and lightning-fast mobile performance.',
          idealFor: ['Product Launches', 'Seasonal Offers'],
          deliverables: ['Conversion-focused layout', 'Clear call-to-action flow', 'Instant Telegram / Email capture'],
        },
        custom: {
          title: 'Custom Design & Development',
          subtitle: 'Your exact idea, coded from scratch',
          description:
            'Have something unique in mind? I design and hand-code bespoke websites tailored to your brand colors, visual style, and custom interactive features—no bloated builders or cookie-cutter layouts.',
          idealFor: ['Growing Businesses', 'Unique Concepts'],
          deliverables: ['100% custom UI & clean code', 'Interactive features & animations', 'Dedicated 1-on-1 collaboration'],
        },
      },
    },
    gallery: {
      eyebrow: 'Visual Design Gallery',
      titleStart: 'Choose a website design you can ',
      titleEm: 'picture',
      titleEnd: ' for your brand.',
      lead:
        'Every design below is fully customizable—your logo, photos, colors, and language. Click View Demo to preview it interactively, or Choose This Design to load it straight into your project request.',
      showing: (count, total) => `Showing ${count} of ${total} designs`,
      viewDemo: 'View Demo',
      chooseDesign: 'Choose This Design',
      selected: 'Selected',
      categories: {
        all: 'All Designs',
        bakery: 'Homemade Sweets',
        medical: 'Doctors & Clinics',
        tech: 'Computers & Tech',
        fashion: 'Fashion & Clothing',
        beauty: 'Nails & Beauty',
        gifts: 'Chocolates & Gifts',
        restaurant: 'Restaurant & Dining',
        travel: 'Travel & Tourism',
        photographer: 'Photographer & Studio',
        candles: 'Floral Candles & Favors',
      },
      customCta: 'Have another business (car sales & rental, flowers, gold, superette, gym, wedding hall, play park)? I build custom designs for any niche →',
      templates: {
        'sucre-creme': {
          styleTag: 'Artisan Patisserie',
          description:
            'Warm editorial bakery design crafted for custom cake makers, home bakers, and dessert studios with flavor menus and direct custom cake ordering.',
        },
        'fleurie-studio': {
          styleTag: 'Botanical Florist',
          description:
            'Airy Parisian floral shop layout featuring lush bouquet photography, occasion filters, gift note options, and smooth same-day delivery ordering.',
        },
        'atelier-coffret': {
          styleTag: 'Printed Chocolates & Event Paper',
          description:
            'Tailored for personalized printed chocolate favors, custom event paper wraps, wedding & baby cards, and keepsake gift boxes.',
        },
        'terra-loom': {
          styleTag: 'Handmade Crafts',
          description:
            'Warm, tactile shop design for handmade ceramics, hand-poured soy candles, macramé, and small-batch craft makers.',
        },
        'nacre-studio': {
          styleTag: 'Press-On Nails & Custom Kits',
          description:
            'Custom Press-On Nails shop: choose shape & length (Almond, Stiletto, Coffin, Square — S/M/L) and pick your glue option (Solid Tip Gel or reusable Gel Pads stickers) with full box kit.',
        },
        'maison-ligne': {
          styleTag: 'Minimal Fashion Store',
          description:
            'Contemporary monochrome clothing boutique built for fashion labels and curated stores with clean lookbooks, size selectors, and smooth shopping.',
        },
        'aurelia-fine': {
          styleTag: 'Gold & Fine Jewelry',
          description:
            'Luminous e-commerce template for gold shops, fine jewelry, rings, necklaces, and luxury accessories brands.',
        },
        'maison-olive': {
          styleTag: 'Modern Café & Bistro',
          description:
            'Inviting restaurant and specialty café website with categorized interactive menus, dish highlights, opening hours, and direct table reservations.',
        },
        'le-four-tacos': {
          styleTag: 'Digital QR Menu (No Paper Menu)',
          description:
            'Skip printed paper menus—customers just scan a QR code at the table to view all your dishes with real photos, ingredients, and clear prices (Pizza Viande Hachée 750 DA, Pizza Thon 650 DA, Tacos Poulet 550 DA).',
        },
        'cabinet-sante': {
          styleTag: 'Doctor & Medical Clinic',
          description:
            'Clean, reassuring website for doctors, dentists, and clinics with online appointment slots, specialties, hours, and GPS location.',
        },
        'pulse-mobile': {
          styleTag: 'Smartphones, PC & Audio (Kitman)',
          description:
            'Bright, crisp e-commerce design for phones, laptops, and wireless earbuds/kitman—showing each product with its brand, specs, price, and order button.',
        },
        'fresh-market': {
          styleTag: 'Superette & Grocery Delivery',
          description:
            'Fresh online superette and mini-market store with organized aisles, daily promotions, family bundles, and fast local delivery.',
        },
        'horizon-voyages': {
          styleTag: 'Travel & Tourism Agency',
          description:
            'Inspiring travel agency website for organized trips, hotels, flights, Omra & visa services with instant quote requests.',
        },
        'lumiere-studio': {
          styleTag: 'Photographer & Video Studio',
          description:
            'Editorial portfolio for photographers & videographers showcasing weddings, studio portraits, product shoots, clear packages, and online date booking.',
        },
        'cire-fleurs': {
          styleTag: 'Floral Candles & Event Favors',
          description:
            'Boutique design for handcrafted floral wax bouquets, shaped scented candles, and wedding, baby shower & BAC candle favors with custom scent and color choices.',
        },
        'trijump-park': {
          styleTag: 'Trampoline & Kids Play Park',
          description:
            'Fun, family-friendly website for indoor trampoline parks & play centers (like Tri Park / Tri Jump) with tickets, kids zones, and birthday party booking.',
        },
        'apex-fit-club': {
          styleTag: 'Gym & Fitness Club',
          description:
            'Modern website for gyms and fitness clubs featuring membership plans, class schedules, women-only hours, and free trial booking.',
        },
        'palais-des-roses': {
          styleTag: 'Wedding & Events Hall',
          description:
            'Elegant showcase for wedding halls and event venues with hall photos, guest capacity, wedding packages, and date reservation requests.',
        },
      },
    },
    demo: {
      desktop: 'Desktop',
      tablet: 'Tablet',
      mobile: 'Mobile',
      closeLabel: 'Close live preview',
      testAccent: 'Test accent color:',
      keepBrowsing: 'Keep Browsing',
      chooseDesign: 'Choose This Design',
      selectedCustomize: 'Selected — Customize Below',
      quickAction: 'Quick Preview Action',
      navCollection: 'Collection',
      navAbout: 'About',
      navContact: 'Contact',
      addedNotice: (name, price) => `Added "${name}" (${price}) to sample preview cart!`,
      headerNotice: (cta) => `Interactive preview: Customers can click "${cta}" right from your header!`,
      ctaNotice: (cta) => `In your live site, "${cta}" connects directly to your order or booking form.`,
      featuresNotice: (list) => `Included features: ${list}`,
    },
    process: {
      eyebrow: 'How It Works',
      titleStart: 'From your idea to a live website in four ',
      titleEm: 'clear steps',
      titleEnd: '.',
      lead:
        'No complicated process or endless back-and-forth—just pick a visual starting point, share your preferences, and watch your website come to life.',
      cta: 'Start Your Project',
      stepTag: 'STEP',
      paymentBanner: {
        badge: 'Simple & Transparent Payment',
        title: 'Deposit to Start, Balance on Completion',
        desc: 'To confirm your project and begin designing & coding your website, an initial deposit is required upfront—the remaining balance is paid once your website is completed. Once you send your request and we confirm the details, I will send you my CCP / BaridiMob RIP details directly via Instagram or Email.',
        methodsLabel: 'Accepted payment methods:',
        methods: ['BaridiMob (RIP)', 'CCP'],
      },
      steps: [
        {
          number: '01',
          title: 'Explore & Choose',
          description:
            'Browse the visual design gallery, preview live interactive demos, and pick a style that fits your business—or start fresh with a custom idea.',
        },
        {
          number: '02',
          title: 'Customize & Send Request',
          description:
            'Pick your favorite colors, check the features you need, optionally attach an inspiration image, and send your brief directly via Instagram or Email.',
        },
        {
          number: '03',
          title: 'Design & Hand-Coded Build',
          description:
            'I craft your responsive website with clean code, smooth animations, and your real photos, products, and brand identity—sharing previews as we go.',
        },
        {
          number: '04',
          title: 'Review & Launch',
          description:
            'Once every detail feels right on mobile, tablet, and desktop, we launch your website so customers can discover your business and order effortlessly.',
        },
      ],
    },
    request: {
      eyebrow: 'Start Your Project',
      titleStart: 'Order your website in ',
      titleEm: '30 seconds',
      titleEnd: '.',
      lead:
        'Your chosen design is ready below — fill 4 quick fields and send your request directly via Instagram or Email.',
      moreOptionsBtn: 'Customize colors, options & logo (optional)',
      lessOptionsBtn: 'Hide extra options',
      optionalTag: 'Optional',
      viewImageLabel: 'Click to view full image',
      galleryGroupLabel: 'Gallery Designs',
      customGroupLabel: 'More Custom Websites',
      customNiches: [
        { id: 'custom:cars', label: 'Car Sales & Rental' },
        { id: 'custom:flowers', label: 'Flower Shop & Bouquets' },
        { id: 'custom:jewelry', label: 'Gold & Jewelry Shop' },
        { id: 'custom:market', label: 'Superette & Mini-Market' },
        { id: 'custom:fitness', label: 'Gym & Fitness Club' },
        { id: 'custom:events', label: 'Wedding & Events Hall' },
        { id: 'custom:gaming', label: 'Play Park (Tri Park / Tri Jump)' },
        { id: 'custom:realestate', label: 'Real Estate Agency' },
        { id: 'custom:school', label: 'School / Training Center' },
      ],
      selectedBannerEyebrow: 'Selected Website Template',
      customBannerEyebrow: 'Custom Concept Mode',
      customBannerTitle: 'Custom Website From Scratch',
      selectedBannerSub: 'Saved automatically from the gallery. You can switch templates anytime below.',
      customBannerSub: 'Pick any template from the gallery above or choose one from the list below.',
      changeBtn: 'Change',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. Sarah Benali',
      businessLabel: 'Business / Brand Name',
      businessPlaceholder: 'e.g. Maison Douce Cakes',
      contactLabel: 'Email, Instagram, or Phone',
      contactPlaceholder: 'you@example.com or @instagram',
      contactHint: 'Where I should send your mockup and reply.',
      categoryLabel: 'Business Category',
      categoryPlaceholder: 'Select your business type...',
      customCategoryLabel: 'Specify your business / project',
      customCategoryPlaceholder: 'e.g. Perfume shop, Law firm, Interior design...',
      customCategoryError: 'Please write your business or project type.',
      templateLabel: 'Preferred Website Template',
      templateCustomOpt: 'Custom Design From Scratch',
      serviceLabel: 'Website Type / Service',
      colorsLegend: 'Favorite Brand Colors',
      colorBg: 'Background',
      colorPrimary: 'Main / Text',
      colorAccent: 'Accent',
      featuresLegend: 'Features You Need',
      uploadLabel: 'Attach an Inspiration Image or Brand Logo (Optional)',
      uploadHint:
        'Add a photo of your products, logo, or a style you love—it gets included inside your visual project card image when you send your request.',
      uploadBtn: 'Upload Inspiration Photo',
      changeImageBtn: 'Change Image',
      uploadSpecs: 'PNG, JPG or WEBP • Max 8 MB',
      uploadReady: 'Ready to include with your visual order card',
      descLabel: 'Project Details & Requested Modifications',
      descHint:
        'Tell me about your business, any changes you want to the selected template, languages needed, or special ideas.',
      descPlaceholder:
        "Example: I run a homemade cake & macaron shop. I love the Sucre & Crème layout, and I'd like soft sage & ivory colors, an order button linked to my Telegram, and Arabic + French menu text...",
      summaryEyebrow: 'Live Visual Brief',
      summaryBusiness: 'Business',
      summaryBusinessFallback: 'Your Business',
      summaryCategory: 'Category',
      summaryCategoryFallback: 'Not selected yet',
      summaryService: 'Service',
      summaryFeatures: 'Features',
      summaryFeaturesCount: (n) => `${n} selected`,
      summaryFeaturesFallback: 'Standard setup',
      summaryImageCard: 'Visual Image Card',
      summaryImageBoth: 'Template + Your Photo',
      summaryImageTemplate: 'Template Preview PNG',
      sendInstagram: 'Send via Instagram (Copy & DM)',
      sendTelegram: 'Send via Telegram (With Image)',
      sendingTelegram: 'Sending to Telegram...',
      sendEmail: 'Send via Email',
      saveCardPng: 'Save Card PNG',
      copyText: 'Copy Text',
      copied: 'Copied',
      summaryNote:
        'Clicking Telegram opens the Telegram app directly and downloads your visual design card PNG; clicking Email opens Gmail compose ready to send.',
      telegramWeb: 'Telegram Web',
      defaultMailApp: 'Default Mail App',
      errors: {
        name: 'Please enter your name (at least 2 characters).',
        businessName: 'Please enter your business or brand name.',
        contact: 'Please enter your email, Telegram handle, or phone number.',
        category: 'Please choose your business category.',
        formSummary: 'Please fill in the highlighted required fields before sending your request.',
        invalidImage: 'Please upload a valid image file (PNG, JPG, or WEBP).',
        largeImage: 'Image is larger than 8 MB. Please choose a smaller image.',
      },
      businessCategories: [
        'Homemade Cakes & Desserts',
        'Flower Shop / Floral Studio',
        'Printed Chocolate Favors & Event Paper',
        'Doctor / Medical or Dental Clinic',
        'Phone & Electronics Store',
        'Superette / Mini-Market',
        'Travel & Tourism Agency',
        'Photographer / Photo & Video Studio',
        'Trampoline & Kids Play Park (Tri Park / Tri Jump)',
        'Gym / Fitness Club',
        'Wedding & Events Hall',
        'Gold, Jewelry & Accessories Shop',
        'Beauty Salon / Nail Artist',
        'Clothing & Fashion Store',
        'Handmade Products & Crafts',
        'Restaurant / Café',
        'Floral Scented Candles & Event Favors',
        'Car Sales & Rental',
        'Real Estate Agency',
        'School / Training Center',
        '✦ Other Business (Write my project)',
      ],
      featuresList: [
        { id: 'ecommerce', label: 'Online Store & Cart' },
        { id: 'direct-orders', label: 'Telegram / WhatsApp Ordering' },
        { id: 'booking', label: 'Appointment / Table Booking' },
        { id: 'gallery', label: 'Photo / Lookbook Gallery' },
        { id: 'menu-catalog', label: 'Product / Price Menu' },
        { id: 'contact-map', label: 'Contact Form & Location Map' },
        { id: 'multilingual', label: 'Multi-language (EN / FR / AR)' },
        { id: 'animations', label: 'Smooth Animations' },
        { id: 'seo-speed', label: 'SEO & Mobile Optimization' },
      ],
      colorPresets: [
        { id: 'sage-minimal', name: 'Signature Sage & Ink', colors: ['#FFFFFF', '#0E110F', '#7EA888'] },
        { id: 'warm-cream', name: 'Warm Cream & Espresso', colors: ['#FAF6F0', '#2C221E', '#D8A79E'] },
        { id: 'blush-linen', name: 'Soft Blush & Charcoal', colors: ['#FDF8F7', '#222222', '#C99696'] },
        { id: 'champagne-olive', name: 'Champagne & Olive', colors: ['#FAF8F4', '#1F241F', '#8E9E82'] },
        { id: 'pure-monochrome', name: 'Pure Monochrome', colors: ['#FFFFFF', '#111111', '#6E7370'] },
      ],
      toasts: {
        templateSaved: (name) => `"${name}" saved to your project request form!`,
        serviceSelected: (name) => `Selected "${name}" — customize your brief below.`,
        cardDownloaded: 'Visual Order Card (PNG) downloaded — ready to drop into Telegram or Email!',
        copied: 'Project brief copied to clipboard.',
        instagramOpened: (handle) =>
          `Your full project brief was copied & your Visual Order Card (PNG) downloaded! Paste your brief and attach the card in Instagram DM (${handle}).`,
        telegramOpened: (handle) =>
          `Opening Telegram app for @${handle} with your full brief! Your Visual Order Card (PNG) was also downloaded so you can attach the design image right in the chat.`,
        emailOpened: (email) =>
          `Email compose opened addressed to ${email} with your full brief ready to send! Your Visual Order Card (PNG) was also downloaded so you can attach it with one click.`,
      },
    },
    contact: {
      eyebrow: 'Direct Contact',
      titleStart: 'Have a quick question? Reach out ',
      titleEm: 'directly',
      titleEnd: '.',
      lead:
        'Prefer chatting first before filling out a brief? Message me on Instagram, send an email, or explore our Telegram channel for designs and updates.',
      telegramTitle: 'Telegram Channel',
      telegramDesc: 'Browse our latest website designs, small-business tips, and updates inside our Telegram channel.',
      instagramTitle: 'Instagram (Direct Orders)',
      instagramDesc: 'Fastest way to send your website request, share ideas, or DM me anytime.',
      emailTitle: 'Email',
      emailDesc: 'Ideal for sending brand logos, product catalogs, or detailed project briefs.',
      mailApp: 'Mail App',
      availabilityTitle: 'Availability',
      availabilityDesc: 'Working Worldwide • Remote — collaborating with small & growing businesses.',
      responseTime: 'Usually replies within a few hours',
      footerRights: 'All rights reserved • Your Idea, My Code.',
    },
  },

  fr: {
    dir: 'ltr',
    langName: 'FR',
    slogan: 'Votre Idée, Mon Code.',
    tagline: 'Code • Création • Innovation',
    nav: {
      about: 'À propos',
      services: 'Services',
      gallery: 'Galerie Designs',
      process: 'Étapes',
      contact: 'Contact',
      startProject: 'Lancer votre projet',
      customizeSelected: (name) => `Personnaliser « ${name} »`,
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
    },
    hero: {
      titleLine1: 'Votre Idée,',
      titleLine2Prefix: 'Mon ',
      titleAccent: 'Code.',
      subtitle:
        'Je conçois et développe des sites web modernes, élégants et codés sur mesure pour les petites entreprises et marques en croissance — pâtisseries maison, fleuristes, boutiques cadeaux, salons de beauté, mode et cafés.',
      ctaExplore: 'Explorer les designs',
      ctaChoose: 'Choisir votre design',
      ctaStart: 'Démarrer un projet',
      highlights: [
        { title: 'Visuel avant tout', desc: 'Visualisez de vrais modèles avant de commander.' },
        { title: 'Sur mesure', desc: 'Vos couleurs, vos photos, vos produits et fonctionnalités.' },
        { title: 'Contact direct', desc: 'Envoyez votre demande directement par Telegram ou Email.' },
      ],
      livePreview: 'APERÇU DIRECT',
      demoBtn: 'Démo',
      chooseBtn: 'Choisir',
      selectedBtn: 'Sélectionné',
    },
    audience: {
      label: 'Pensé pour les commerces, cabinets et marques — cliquez sur votre domaine :',
      items: [
        { label: 'Gâteaux & Pâtisseries', category: 'bakery' },
        { label: 'Fleuristes & Bouquets', category: 'flowers' },
        { label: 'Chocolats Personnalisés & Papeterie', category: 'gifts' },
        { label: 'Médecins & Cabinets Médicaux', category: 'medical' },
        { label: 'Boutiques Téléphones & Tech', category: 'tech' },
        { label: 'Supérettes & Alimentation', category: 'market' },
        { label: 'Agences de Tourisme & Voyages', category: 'travel' },
        { label: 'Parcs de Jeux & Trampoline (Tri Park)', category: 'gaming' },
        { label: 'Salles de Sport & Fitness', category: 'fitness' },
        { label: 'Salles des Fêtes & Mariages', category: 'events' },
        { label: 'Or, Bijoux & Prêt-à-porter', category: 'fashion' },
        { label: 'Salons de Beauté & Onglerie', category: 'beauty' },
        { label: 'Restaurants & Cafés', category: 'restaurant' },
      ],
    },
    about: {
      eyebrow: 'À propos de moi',
      titleStart: 'Un studio web personnel pensé pour les marques qui ont du ',
      titleEm: 'savoir-faire',
      titleEnd: '.',
      lead:
        'Bienvenue sur my.web_space. Je suis développeur et designer web indépendant, passionné par la création de sites modernes et fonctionnels pour les artisans, commerces locaux et marques ambitieuses.',
      body:
        'Que vous prépariez des gâteaux maison, des bouquets de fleurs, des coffrets cadeaux ou que vous gériez un salon de beauté ou une boutique — explorez la galerie visuelle, choisissez un style qui vous inspire et je le personnalise entièrement pour vous.',
      studioTag: 'Studio Web Créatif Personnel',
      cta: 'Parcourir les modèles',
      pillars: [
        {
          title: 'Adapté à votre identité',
          desc: 'Chaque pâtisserie, fleuriste ou boutique a son univers. Votre site reflète vos couleurs et votre style.',
        },
        {
          title: 'Code propre et rapide',
          desc: 'Développé avec les standards modernes pour un chargement rapide et une expérience fluide.',
        },
        {
          title: 'Pensé pour le mobile',
          desc: 'Vos clients viennent souvent d’Instagram sur téléphone : chaque page est parfaite sur mobile et tablette.',
        },
        {
          title: 'Collaboration directe',
          desc: 'Vous échangez directement avec la personne qui conçoit et code votre site, sans intermédiaires.',
        },
      ],
    },
    services: {
      eyebrow: 'Services',
      titleStart: 'Des sites pensés pour la façon dont votre activité ',
      titleEm: 'fonctionne',
      titleEnd: '.',
      lead:
        'Des boutiques en ligne raffinées aux sites vitrines sur mesure, chaque service est conçu pour inspirer confiance et faciliter les commandes.',
      requestBtn: 'Demander',
      items: {
        ecommerce: {
          title: 'Sites E-Commerce',
          subtitle: 'Vendez en ligne avec élégance',
          description:
            'Boutiques en ligne complètes pour pâtisseries, fleuristes, boutiques cadeaux, mode et artisanat : catalogue clair, panier fluide et commande directe via Telegram ou WhatsApp.',
          idealFor: ['Boutiques en ligne', 'Pâtisseries & Fleuristes'],
          deliverables: ['Catalogue produits & variantes', 'Panier fluide mobile-first', 'Rapide et facile à mettre à jour'],
        },
        business: {
          title: 'Sites Vitrine & Entreprise',
          subtitle: 'Transformez vos visiteurs en clients',
          description:
            'Sites professionnels et rassurants pour salons de beauté, cafés, restaurants et prestataires locaux pour présenter vos services, tarifs et prises de rendez-vous.',
          idealFor: ['Salons & Onglerie', 'Restaurants & Cafés'],
          deliverables: ['Menus, tarifs & galeries', 'Formulaire de réservation', 'Structure optimisée Google'],
        },
        portfolio: {
          title: 'Sites Portfolio',
          subtitle: 'Mettez votre talent en lumière',
          description:
            'Portfolios élégants et épurés pour artistes, nail artists, cake designers et marques personnelles souhaitant présenter leurs créations avec raffinement.',
          idealFor: ['Marques personnelles', 'Créateurs & Artistes'],
          deliverables: ['Galeries visuelles soignées', 'Présentation de votre histoire', 'Liens directs de contact'],
        },
        landing: {
          title: 'Landing Pages',
          subtitle: 'Des pages ciblées qui convertissent',
          description:
            'Pages uniques à fort impact pour un lancement de produit, une collection saisonnière, un événement spécial ou votre lien bio Instagram.',
          idealFor: ['Lancements produits', 'Offres saisonnières'],
          deliverables: ['Design orienté conversion', 'Appel à l’action clair', 'Contact instantané Telegram / Email'],
        },
        custom: {
          title: 'Design & Développement Sur Mesure',
          subtitle: 'Votre idée exacte, codée de A à Z',
          description:
            'Un concept unique en tête ? Je crée et code votre site sur mesure selon vos couleurs, vos besoins spécifiques et des animations fluides.',
          idealFor: ['Projets uniques', 'Marques en croissance'],
          deliverables: ['Interface 100% personnalisée', 'Fonctionnalités interactives', 'Suivi dédié 1-à-1'],
        },
      },
    },
    gallery: {
      eyebrow: 'Galerie Visuelle de Designs',
      titleStart: 'Choisissez un modèle que vous pouvez ',
      titleEm: 'imaginer',
      titleEnd: ' pour votre marque.',
      lead:
        'Chaque modèle est entièrement personnalisable (logo, photos, couleurs, langue). Cliquez sur Voir la démo pour le tester ou Choisir ce design pour l’enregistrer dans le formulaire.',
      showing: (count, total) => `${count} sur ${total} designs affichés`,
      viewDemo: 'Voir la démo',
      chooseDesign: 'Choisir ce design',
      selected: 'Sélectionné',
      categories: {
        all: 'Tous les designs',
        bakery: 'Pâtisserie Maison',
        medical: 'Médecins & Cliniques',
        tech: 'Informatique & PC',
        fashion: 'Mode & Vêtements',
        beauty: 'Onglerie & Beauté',
        gifts: 'Chocolats & Cadeaux',
        restaurant: 'Restaurant & Fast-Food',
        travel: 'Tourisme & Voyages',
        photographer: 'Photographe & Studio',
        candles: 'Bougies Fleurs & Dragées',
      },
      customCta: 'Un autre domaine (vente & location de voitures, fleurs, bijouterie or, supérette, salle de sport, salle des fêtes, parc de jeux) ? Je crée votre site sur mesure →',
      templates: {
        'sucre-creme': {
          styleTag: 'Pâtisserie Artisanale',
          description:
            'Design chaleureux pour cake designers et pâtisseries maison avec menu des saveurs et commande directe de gâteaux personnalisés.',
        },
        'fleurie-studio': {
          styleTag: 'Studio Floral',
          description:
            'Design aérien pour fleuristes mettant en valeur vos bouquets, filtres par occasion, mot personnalisé et livraison le jour même.',
        },
        'atelier-coffret': {
          styleTag: 'Chocolats Imprimés & Papeterie',
          description:
            'Pensé pour les chocolats personnalisés avec papiers imprimés, faire-part, dragées de mariage/naissance et coffrets cadeaux.',
        },
        'terra-loom': {
          styleTag: 'Créations Faites Main',
          description:
            'Vitrine chaleureuse pour céramiques artisanales, bougies parfumées, macramé et créations faites à la main en petite série.',
        },
        'nacre-studio': {
          styleTag: 'Press-On Nails • Formes & Colle',
          description:
            'Boutique Press-On Nails sur mesure : choix de la forme et longueur (Almond, Stiletto, Coffin, Square — S / M / L) et option fixation au choix (Colle Solid Gel en boîte ou Stickers Gel Pads réutilisables).',
        },
        'maison-ligne': {
          styleTag: 'Boutique Mode & Vêtements',
          description:
            'Boutique de vêtements contemporaine avec lookbook épuré, sélection des tailles et expérience d’achat fluide.',
        },
        'aurelia-fine': {
          styleTag: 'Bijouterie Or & Accessoires',
          description:
            'Modèle lumineux pour bijouteries or 18k, bagues, colliers et accessoires de luxe avec présentation soignée de chaque pièce.',
        },
        'maison-olive': {
          styleTag: 'Café & Bistro Moderne',
          description:
            'Site accueillant pour restaurants et cafés de spécialité avec menu interactif, plats signatures, horaires et réservation de table.',
        },
        'le-four-tacos': {
          styleTag: 'Menu QR Digital (Sans Menu Papier)',
          description:
            'Plus besoin de menu papier ! Il suffit de scanner un QR Code à table pour afficher tous vos plats en vraies photos, ingrédients et prix (Pizza Viande Hachée 750 DA, Pizza Thon 650 DA, Tacos Poulet 550 DA).',
        },
        'cabinet-sante': {
          styleTag: 'Médecin & Cabinet Médical',
          description:
            'Site clair et rassurant pour médecins, dentistes et cliniques avec prise de rendez-vous en ligne, spécialités, horaires et carte GPS.',
        },
        'pulse-mobile': {
          styleTag: 'Smartphones, PC & Kitman',
          description:
            'Boutique claire et moderne pour téléphones, PC portables et kitman/écouteurs — chaque produit affiché avec sa marque, fiche technique et prix.',
        },
        'fresh-market': {
          styleTag: 'Supérette & Livraison Courses',
          description:
            'Site de supérette et alimentation générale avec rayons organisés, promotions du jour, paniers famille et livraison express.',
        },
        'horizon-voyages': {
          styleTag: 'Agence de Tourisme & Voyages',
          description:
            'Site inspirant pour agences de voyages : séjours organisés, hôtels, vols, Omra et visa avec demande de réservation directe.',
        },
        'lumiere-studio': {
          styleTag: 'Photographe & Vidéaste Studio',
          description:
            'Portfolio élégant pour photographes et vidéastes : mariages, portraits studio, shooting produits, tarifs clairs et réservation de date en ligne.',
        },
        'cire-fleurs': {
          styleTag: 'Bougies Fleurs & Dragées Parfumées',
          description:
            'Boutique raffinée pour bouquets de bougies en forme de fleurs, bougies sculptées et dragées (mariage, naissance, BAC) avec choix de couleurs, parfums et rubans.',
        },
        'trijump-park': {
          styleTag: 'Parc de Jeux & Trampoline',
          description:
            'Site dynamique et familial pour parcs de jeux couverts et trampoline (style Tri Park / Tri Jump) : billets, espace enfants et packs anniversaires.',
        },
        'apex-fit-club': {
          styleTag: 'Salle de Sport & Fitness',
          description:
            'Site dynamique pour salles de sport : tarifs d’abonnements, planning des cours, espace femmes et réservation de séance d’essai.',
        },
        'palais-des-roses': {
          styleTag: 'Salle des Fêtes & Mariages',
          description:
            'Site élégant pour salles des fêtes et mariages : galerie photos, capacité d’invités, forfaits clé en main et vérification de date.',
        },
      },
    },
    demo: {
      desktop: 'Bureau',
      tablet: 'Tablette',
      mobile: 'Mobile',
      closeLabel: 'Fermer l’aperçu',
      testAccent: 'Tester une couleur :',
      keepBrowsing: 'Continuer à explorer',
      chooseDesign: 'Choisir ce design',
      selectedCustomize: 'Sélectionné — Personnaliser',
      quickAction: 'Action rapide (aperçu)',
      navCollection: 'Collection',
      navAbout: 'À propos',
      navContact: 'Contact',
      addedNotice: (name, price) => `« ${name} » (${price}) ajouté au panier de démonstration !`,
      headerNotice: (cta) => `Aperçu interactif : vos clients peuvent cliquer sur « ${cta} » dès l’en-tête !`,
      ctaNotice: (cta) => `Sur votre vrai site, « ${cta} » mène directement à votre commande ou réservation.`,
      featuresNotice: (list) => `Fonctionnalités incluses : ${list}`,
    },
    process: {
      eyebrow: 'Comment ça marche',
      titleStart: 'De votre idée à votre site en ligne en ',
      titleEm: '4 étapes simples',
      titleEnd: '.',
      lead:
        'Un parcours clair et sans stress : choisissez votre inspiration visuelle, personnalisez vos envies et recevez un site prêt à accueillir vos clients.',
      cta: 'Lancer votre projet',
      stepTag: 'ÉTAPE',
      paymentBanner: {
        badge: 'Paiement clair et sécurisé',
        title: 'Acompte au démarrage, solde à la livraison',
        desc: 'Pour confirmer la commande et démarrer la création de votre site, un acompte initial est requis, et le solde est réglé à la livraison. Dès réception de votre demande et validation des détails, je vous envoie directement mes coordonnées CCP / RIP BaridiMob par Instagram ou Email.',
        methodsLabel: 'Moyens de paiement acceptés :',
        methods: ['BaridiMob (RIP)', 'CCP'],
      },
      steps: [
        {
          number: '01',
          title: 'Explorer & Choisir',
          description:
            'Parcourez la galerie visuelle, testez les démos interactives et choisissez le style qui correspond à votre activité.',
        },
        {
          number: '02',
          title: 'Personnaliser & Envoyer',
          description:
            'Choisissez vos couleurs, cochez les options souhaitées, ajoutez une photo d’inspiration si vous voulez et envoyez via Instagram ou Email.',
        },
        {
          number: '03',
          title: 'Design & Développement',
          description:
            'Je réalise votre site responsive avec un code propre, vos vraies photos, votre identité et des aperçus en cours de création.',
        },
        {
          number: '04',
          title: 'Validation & Mise en ligne',
          description:
            'Une fois chaque détail validé sur mobile, tablette et ordinateur, nous mettons votre site en ligne pour vos clients.',
        },
      ],
    },
    request: {
      eyebrow: 'Démarrer votre projet',
      titleStart: 'Commandez votre site en ',
      titleEm: 'quelques clics',
      titleEnd: '.',
      lead:
        'Votre design est prêt ci-dessous — complétez 4 infos rapides et envoyez votre demande sur Instagram ou Email.',
      moreOptionsBtn: 'Personnaliser couleurs, options & image (facultatif)',
      lessOptionsBtn: 'Masquer les options supplémentaires',
      optionalTag: 'Facultatif',
      viewImageLabel: 'Cliquer pour agrandir l’image',
      galleryGroupLabel: 'Modèles de la Galerie',
      customGroupLabel: 'Autres Projets Sur Mesure',
      customNiches: [
        { id: 'custom:cars', label: 'Vente & Location de Voitures' },
        { id: 'custom:flowers', label: 'Fleuriste & Bouquets' },
        { id: 'custom:jewelry', label: 'Bijouterie Or & Accessoires' },
        { id: 'custom:market', label: 'Supérette & Alimentation' },
        { id: 'custom:fitness', label: 'Salle de Sport & Fitness' },
        { id: 'custom:events', label: 'Salle des Fêtes & Mariages' },
        { id: 'custom:gaming', label: 'Parc de Jeux (Tri Park / Tri Jump)' },
        { id: 'custom:realestate', label: 'Agence Immobilière' },
        { id: 'custom:school', label: 'École / Centre de Formation' },
      ],
      selectedBannerEyebrow: 'Modèle sélectionné',
      customBannerEyebrow: 'Mode sur mesure',
      customBannerTitle: 'Site web 100% sur mesure',
      selectedBannerSub: 'Enregistré automatiquement depuis la galerie. Modifiable ci-dessous.',
      customBannerSub: 'Sélectionnez un modèle dans la galerie ou dans la liste ci-dessous.',
      changeBtn: 'Changer',
      nameLabel: 'Votre nom',
      namePlaceholder: 'ex. Sarah Benali',
      businessLabel: 'Nom de votre entreprise / marque',
      businessPlaceholder: 'ex. Maison Douce Gâteaux',
      contactLabel: 'Email, Instagram ou Téléphone',
      contactPlaceholder: 'vous@exemple.com ou @instagram',
      contactHint: 'Pour vous répondre et vous envoyer vos aperçus.',
      categoryLabel: 'Catégorie d’activité',
      categoryPlaceholder: 'Choisissez votre activité...',
      customCategoryLabel: 'Précisez votre projet / activité',
      customCategoryPlaceholder: 'ex. Parfumerie, Avocat, Décoration, Pièces auto...',
      customCategoryError: 'Veuillez préciser le domaine de votre projet.',
      templateLabel: 'Modèle de site préféré',
      templateCustomOpt: 'Création sur mesure de zéro',
      serviceLabel: 'Type de site / Service',
      colorsLegend: 'Couleurs préférées de votre marque',
      colorBg: 'Fond',
      colorPrimary: 'Principal',
      colorAccent: 'Accent',
      featuresLegend: 'Fonctionnalités souhaitées',
      uploadLabel: 'Ajouter une image d’inspiration ou votre logo (Optionnel)',
      uploadHint:
        'Ajoutez une photo de vos produits, votre logo ou un exemple aimé — elle sera intégrée dans la carte visuelle de votre demande.',
      uploadBtn: 'Ajouter une image',
      changeImageBtn: 'Changer l’image',
      uploadSpecs: 'PNG, JPG ou WEBP • Max 8 Mo',
      uploadReady: 'Prête à être incluse dans votre carte visuelle',
      descLabel: 'Détails du projet & modifications souhaitées',
      descHint:
        'Parlez-moi de votre activité, des ajustements souhaités sur le modèle, des langues voulues ou de vos idées spéciales.',
      descPlaceholder:
        'Exemple : Je fais des gâteaux maison et macarons. J’aime le modèle Sucre & Crème, j’aimerais des couleurs vert sauge et ivoire avec un bouton de commande Telegram...',
      summaryEyebrow: 'Résumé Visuel en Direct',
      summaryBusiness: 'Entreprise',
      summaryBusinessFallback: 'Votre marque',
      summaryCategory: 'Catégorie',
      summaryCategoryFallback: 'Non sélectionnée',
      summaryService: 'Service',
      summaryFeatures: 'Options',
      summaryFeaturesCount: (n) => `${n} choisie(s)`,
      summaryFeaturesFallback: 'Configuration standard',
      summaryImageCard: 'Carte Visuelle PNG',
      summaryImageBoth: 'Modèle + Votre photo',
      summaryImageTemplate: 'Aperçu du modèle PNG',
      sendInstagram: 'Envoyer sur Instagram',
      sendTelegram: 'Envoyer par Telegram (Avec Image)',
      sendingTelegram: 'Envoi vers Telegram...',
      sendEmail: 'Envoyer par Email',
      saveCardPng: 'Enregistrer PNG',
      copyText: 'Copier le texte',
      copied: 'Copié',
      summaryNote:
        'Telegram ouvre directement l’application et télécharge votre carte visuelle PNG ; Email ouvre Gmail prêt à envoyer.',
      telegramWeb: 'Telegram Web',
      defaultMailApp: 'App Mail par défaut',
      errors: {
        name: 'Veuillez entrer votre nom (au moins 2 caractères).',
        businessName: 'Veuillez entrer le nom de votre activité ou marque.',
        contact: 'Veuillez entrer votre email, Telegram ou numéro.',
        category: 'Veuillez choisir votre catégorie d’activité.',
        formSummary: 'Veuillez remplir les champs obligatoires signalés avant d’envoyer.',
        invalidImage: 'Veuillez choisir une image valide (PNG, JPG ou WEBP).',
        largeImage: 'L’image dépasse 8 Mo. Veuillez choisir un fichier plus léger.',
      },
      businessCategories: [
        'Gâteaux & Pâtisseries Maison',
        'Fleuriste / Studio Floral',
        'Chocolats Personnalisés & Papeterie d’Événements',
        'Médecin / Cabinet Médical ou Dentaire',
        'Boutique Téléphones & Accessoires',
        'Supérette / Alimentation Générale',
        'Agence de Tourisme & Voyages',
        'Photographe / Studio Photo & Vidéo',
        'Parc de Jeux & Trampoline (Tri Park / Tri Jump)',
        'Salle de Sport / Club de Fitness',
        'Salle des Fêtes / Mariages',
        'Bijouterie Or & Accessoires',
        'Salon de Beauté / Onglerie',
        'Boutique Mode & Vêtements',
        'Produits Faits Main & Artisanat',
        'Restaurant / Café',
        'Bougies Fleurs, Formes & Dragées Parfumées',
        'Vente & Location de Voitures',
        'Agence Immobilière',
        'École / Centre de Formation',
        '✦ Autre activité (écrire mon projet)',
      ],
      featuresList: [
        { id: 'ecommerce', label: 'Boutique en ligne & Panier' },
        { id: 'direct-orders', label: 'Commande Telegram / WhatsApp' },
        { id: 'booking', label: 'Prise de rendez-vous / Table' },
        { id: 'gallery', label: 'Galerie Photos / Lookbook' },
        { id: 'menu-catalog', label: 'Catalogue / Menu & Tarifs' },
        { id: 'contact-map', label: 'Formulaire & Localisation' },
        { id: 'multilingual', label: 'Multilingue (AR / FR / EN)' },
        { id: 'animations', label: 'Animations fluides' },
        { id: 'seo-speed', label: 'SEO & Optimisation Mobile' },
      ],
      colorPresets: [
        { id: 'sage-minimal', name: 'Sauge & Noir Signature', colors: ['#FFFFFF', '#0E110F', '#7EA888'] },
        { id: 'warm-cream', name: 'Crème & Expresso', colors: ['#FAF6F0', '#2C221E', '#D8A79E'] },
        { id: 'blush-linen', name: 'Rose Poudré & Anthracite', colors: ['#FDF8F7', '#222222', '#C99696'] },
        { id: 'champagne-olive', name: 'Champagne & Olive', colors: ['#FAF8F4', '#1F241F', '#8E9E82'] },
        { id: 'pure-monochrome', name: 'Monochrome Pur', colors: ['#FFFFFF', '#111111', '#6E7370'] },
      ],
      toasts: {
        templateSaved: (name) => `« ${name} » enregistré dans votre formulaire !`,
        serviceSelected: (name) => `Service « ${name} » sélectionné — complétez ci-dessous.`,
        cardDownloaded: 'Carte visuelle PNG téléchargée — prête à joindre sur Telegram ou Email !',
        copied: 'Résumé du projet copié dans le presse-papiers.',
        instagramOpened: (handle) =>
          `Votre demande complète a été copiée automatiquement et la carte visuelle PNG téléchargée ! Collez le message et joignez l’image sur Instagram (${handle}).`,
        telegramOpened: (handle) =>
          `Ouverture de l’application Telegram (@${handle}) avec votre demande ! Votre carte visuelle PNG a aussi été téléchargée pour la joindre facilement.`,
        emailOpened: (email) =>
          `Fenêtre Gmail ouverte vers ${email} avec votre demande prête à envoyer ! Votre carte visuelle PNG a aussi été téléchargée.`,
      },
    },
    contact: {
      eyebrow: 'Contact Direct',
      titleStart: 'Une question rapide ? Contactez-moi ',
      titleEm: 'directement',
      titleEnd: '.',
      lead:
        'Envoyez-moi un message sur Instagram ou par Email, et rejoignez notre chaîne Telegram pour découvrir nos modèles, idées et actualités.',
      telegramTitle: 'Chaîne Telegram',
      telegramDesc: 'Découvrez dans notre chaîne tous nos designs, conseils pour votre activité et nouveautés.',
      instagramTitle: 'Instagram (Messages & Commandes)',
      instagramDesc: 'Le plus rapide pour discuter de votre projet, partager vos idées ou commander en DM.',
      emailTitle: 'Email',
      emailDesc: 'Idéal pour envoyer votre logo, catalogue produits ou détails du projet.',
      mailApp: 'App Mail',
      availabilityTitle: 'Disponibilité',
      availabilityDesc: 'À distance partout — collaboration avec petites et grandes entreprises.',
      responseTime: 'Réponse rapide en quelques heures',
      footerRights: 'Tous droits réservés • Votre Idée, Mon Code.',
    },
  },

  ar: {
    dir: 'rtl',
    langName: 'العربية',
    slogan: 'فكرتك، برمجتي.',
    tagline: 'برمجة • إبداع • ابتكار',
    nav: {
      about: 'من أنا',
      services: 'الخدمات',
      gallery: 'معرض التصاميم',
      process: 'كيف نعمل',
      contact: 'تواصل معي',
      startProject: 'ابدأ مشروعك',
      customizeSelected: (name) => `تخصيص «${name}»`,
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
    },
    hero: {
      titleLine1: 'فكرتك،',
      titleLine2Prefix: 'بلمسة ',
      titleAccent: 'برمجتي.',
      subtitle:
        'أصمّم وأطوّر مواقع إلكترونية حديثة، أنيقة ومخصّصة بالكامل تساعد المشاريع الصغيرة والمتاجر والعلامات التجارية على التميّز — من مشاريع الحلويات والكيك المنزلي، محلات الزهور والهدايا، صالونات التجميل والأظافر، إلى متاجر الأزياء والمطاعم والمقاهي.',
      ctaExplore: 'تصفح التصاميم',
      ctaChoose: 'اختر تصميمك',
      ctaStart: 'ابدأ مشروعك الآن',
      highlights: [
        { title: 'معاينة حقيقية', desc: 'شاهد تصاميم جاهزة لمشاريع مشابهة قبل الطلب.' },
        { title: 'مخصّص لعلامتك', desc: 'بألوانك، صورك، منتجاتك وكل المميزات التي تحتاجها.' },
        { title: 'تواصل مباشر', desc: 'أرسل طلبك مباشرة عبر تيليغرام أو الإيميل.' },
      ],
      livePreview: 'معاينة مباشرة',
      demoBtn: 'معاينة',
      chooseBtn: 'اختيار',
      selectedBtn: 'تم الاختيار',
    },
    audience: {
      label: 'مواقع مصمّمة خصيصاً للمتاجر، العيادات، الوكالات والمشاريع — اضغط على مجالك:',
      items: [
        { label: 'الكيك والحلويات المنزلية', category: 'bakery' },
        { label: 'محلات الزهور والورود', category: 'flowers' },
        { label: 'توزيعات شوكولاتة وأوراق المناسبات', category: 'gifts' },
        { label: 'أطباء وعيادات طبية', category: 'medical' },
        { label: 'محلات الهواتف والإكسسوارات', category: 'tech' },
        { label: 'سوبيرات ومواد غذائية', category: 'market' },
        { label: 'وكالات السياحة والأسفار', category: 'travel' },
        { label: 'حدائق الألعاب والترامبولين (Tri Park)', category: 'gaming' },
        { label: 'صالات الرياضة واللياقة', category: 'fitness' },
        { label: 'قاعات الأعراس والحفلات', category: 'events' },
        { label: 'ذهب، مجوهرات وملابس', category: 'fashion' },
        { label: 'صالونات التجميل والأظافر', category: 'beauty' },
        { label: 'المطاعم والمقاهي', category: 'restaurant' },
      ],
    },
    about: {
      eyebrow: 'من أنا',
      titleStart: 'استوديو تطوير مواقع شخصي صُمّم لمشاريع تحمل ',
      titleEm: 'شغفاً حقيقياً',
      titleEnd: '.',
      lead:
        'أهلاً بك في my.web_space. أنا مطوّر ومصمّم مواقع مستقل، أساعد أصحاب المشاريع الصغيرة والحرفيين والعلامات التجارية على تحويل أفكارهم إلى مواقع أنيقة، سريعة وسهلة الاستخدام.',
      body:
        'سواء كنتِ تصنعين كيك وحلويات منزلية، تنسّقين باقات زهور، تجهّزين هدايا وتوزيعات حفلات، تديرين صالون أظافر وتجميل، أو تمتلك متجراً ومطعماً — لست مضطراً لتخيّل شكل موقعك من الصفر. تصفّح المعرض، اختر التصميم الذي يناسبك، وسأقوم بتخصيصه وبرمجته ليعكس هويتك بالكامل.',
      studioTag: 'استوديو إبداعي شخصي لتطوير المواقع',
      cta: 'استعرض نماذج المواقع',
      pillars: [
        {
          title: 'مصمّم على مقاس علامتك',
          desc: 'كل مشروع له روحه الخاصة؛ موقعك يعكس ألوانك، أسلوبك وصور منتجاتك بأرقى شكل.',
        },
        {
          title: 'برمجة نظيفة وسريعة',
          desc: 'مبني بأحدث تقنيات الويب ليفتح بسرعة وسلاسة ويكون قابلاً للتطوير مستقبلاً.',
        },
        {
          title: 'مثالي لزبائن الهاتف',
          desc: 'أغلب الزبائن يأتون من إنستغرام عبر الهاتف؛ لذلك يظهر موقعك بأناقة كاملة على كل الشاشات.',
        },
        {
          title: 'تعامل شخصي ومباشر',
          desc: 'تتواصل مباشرة مع المطوّر الذي يصمم ويبني موقعك خطوة بخطوة بدون وسطاء.',
        },
      ],
    },
    services: {
      eyebrow: 'الخدمات',
      titleStart: 'مواقع مصمّمة لتناسب طريقة عمل ',
      titleEm: 'مشروعك',
      titleEnd: '.',
      lead:
        'من المتاجر الإلكترونية الجذابة إلى المواقع التعريفية وصفحات الهبوط، كل خدمة مصمّمة لزيادة ثقة زبائنك وتسهيل الطلب.',
      requestBtn: 'اطلب الخدمة',
      items: {
        ecommerce: {
          title: 'مواقع المتاجر الإلكترونية',
          subtitle: 'بِع منتجاتك أونلاين بأناقة وسهولة',
          description:
            'متاجر إلكترونية متكاملة لمشاريع الحلويات، الزهور، الهدايا، الأزياء والأشغال اليدوية — مع عرض أنيق للمنتجات، سلة مشتريات وطلب مباشر عبر تيليغرام أو واتساب.',
          idealFor: ['المتاجر الإلكترونية', 'الحلويات والزهور'],
          deliverables: ['كتالوج منتجات وخيارات واضحة', 'سلة طلب سهلة على الهاتف', 'سرعة عالية وسهولة في التحديث'],
        },
        business: {
          title: 'مواقع الأعمال والشركات',
          subtitle: 'حوّل الزوار إلى زبائن دائمين',
          description:
            'مواقع احترافية وموثوقة لصالونات التجميل، المقاهي، المطاعم، منظمي الحفلات والمحلات المحلية لعرض الخدمات، الأسعار، الموقع الجغرافي والحجز السريع.',
          idealFor: ['صالونات التجميل', 'المطاعم والمقاهي'],
          deliverables: ['قائمة خدمات ومعرض صور', 'نموذج حجز أو استفسار مباشر', 'تهيئة لمحركات البحث Google'],
        },
        portfolio: {
          title: 'مواقع المعارض الشخصية (Portfolio)',
          subtitle: 'دع أعمالك تتحدث عن إبداعك',
          description:
            'مواقع أنيقة وراقية لخبراء الأظافر، مصممي الكيك، المصورين وأصحاب العلامات الشخصية لعرض أعمالهم بأسلوب بصري جذاب ومرتب.',
          idealFor: ['العلامات الشخصية', 'المبدعون والفنانون'],
          deliverables: ['معرض أعمال احترافي', 'تعريف بقصتك وخدماتك', 'روابط تواصل مباشرة'],
        },
        landing: {
          title: 'صفحات الهبوط (Landing Pages)',
          subtitle: 'صفحة مركّزة تحقق نتائج سريعة',
          description:
            'صفحة واحدة قوية لإطلاق منتج جديد، تشكيلة موسمية للهدايا، مناسبة خاصة أو كرابط احترافي في بايو إنستغرام بهدف واضح وسرعة فائقة.',
          idealFor: ['إطلاق المنتجات', 'العروض الموسمية'],
          deliverables: ['تصميم موجّه للطلب السريع', 'أزرار طلب واضحة ومباشرة', 'ربط فوري بتيليغرام والإيميل'],
        },
        custom: {
          title: 'تصميم وبرمجة مخصّصة بالكامل',
          subtitle: 'فكرتك الخاصة مبرمجة من الصفر',
          description:
            'لديك فكرة مميزة ومختلفة؟ أصمّم وأبرمج موقعك من الصفر حسب ألوان هويتك ومميزاتك التفاعلية الخاصة بدون قوالب مكررة.',
          idealFor: ['الأفكار الخاصة', 'المشاريع المتوسعة'],
          deliverables: ['تصميم فريد 100% وكود نظيف', 'مميزات وحركات تفاعلية ناعمة', 'متابعة شخصية خطوة بخطوة'],
        },
      },
    },
    gallery: {
      eyebrow: 'معرض تصاميم المواقع',
      titleStart: 'اختر تصميماً تستطيع أن ',
      titleEm: 'تتخيّل',
      titleEnd: ' مشروعك فيه.',
      lead:
        'كل تصميم أدناه قابل للتخصيص بالكامل بشعارك، صورك، ألوانك ولغتك. اضغط على «معاينة» لتجربته، أو «اختر هذا التصميم» ليتم حفظه تلقائياً في نموذج الطلب.',
      showing: (count, total) => `عرض ${count} من أصل ${total} تصاميم`,
      viewDemo: 'معاينة التصميم',
      chooseDesign: 'اختر هذا التصميم',
      selected: 'تم اختياره',
      categories: {
        all: 'كل التصاميم',
        bakery: 'حلويات ومشاريع منزلية',
        medical: 'أطباء وعيادات',
        tech: 'حواسيب وهواتف',
        fashion: 'متاجر ملابس',
        beauty: 'أظافر وتجميل',
        gifts: 'توزيعات شوكولاتة وهدايا',
        restaurant: 'مطعم ومأكولات',
        travel: 'سياحة وأسفار',
        photographer: 'مصور فوتوغرافي وستوديو',
        candles: 'شموع الورد وتوزيعات',
      },
      customCta: 'لديك مجال آخر (بيع وكراء السيارات، زهور، ذهب، سوبيرات، صالة رياضة، قاعة أعراس، حديقة ألعاب)؟ اطلب تصميماً خاصاً لمشروعك ←',
      templates: {
        'sucre-creme': {
          styleTag: 'حلويات وكيك منزلي',
          description:
            'تصميم دافئ وأنيق لصانعي الكيك والحلويات المنزلية مع قائمة النكهات وطلب كيك المناسبات مباشرة.',
        },
        'fleurie-studio': {
          styleTag: 'متجر زهور وباقات',
          description:
            'تصميم ناعم وراقٍ لمحلات الورد يبرز الباقات، خيارات المناسبات، بطاقة إهداء وطلب التوصيل السريع.',
        },
        'atelier-coffret': {
          styleTag: 'توزيعات شوكولاتة مطبوعة وأوراق مناسبات',
          description:
            'مصمّم خصيصاً لتوزيعات الشوكولاتة بأوراق مطبوعة بالأسماء، بطاقات الأعراس والمواليد وبوكسات الهدايا المخصّصة.',
        },
        'terra-loom': {
          styleTag: 'منتجات وأشغال يدوية',
          description:
            'متجر دافئ للشموع المعطّرة، الفخار اليدوي، المكرمية والمنتجات الحرفية المصنوعة بحب.',
        },
        'nacre-studio': {
          styleTag: 'أظافر تركيب (Press-On) بالمقاس والغراء',
          description:
            'متجر أظافر تركيب مخصّصة: تختار الزبونة الشكل والطول (Almond، Stiletto، Coffin، Square — S / M / L) وتختار التثبيت بين علبة غراء Solid Gel أو لصقات Gel Pads سهلة الاستعمال مع العلبة والمبرد.',
        },
        'maison-ligne': {
          styleTag: 'متجر ملابس وأزياء',
          description:
            'متجر أزياء عصري وبسيط لعرض التشكيلات، اختيار المقاسات وتجربة تسوق مريحة على الهاتف.',
        },
        'aurelia-fine': {
          styleTag: 'ذهب ومجوهرات فاخرة',
          description:
            'تصميم متجر راقٍ لمحلات الذهب والمجوهرات، الخواتم والأطقم مع إبراز العيار والصور القريبة والطلب المباشر.',
        },
        'maison-olive': {
          styleTag: 'مقهى ومطعم عصري',
          description:
            'موقع جذاب للمطاعم والمقاهي المختصة مع قائمة طعام تفاعلية، أشهر الأطباق، أوقات العمل وحجز الطاولات.',
        },
        'le-four-tacos': {
          styleTag: 'قائمة QR ذكية (بدون ورقة Menu)',
          description:
            'بدون استعمال ورقة Menu في المطعم! أسهل وأرقى: يمسح الزبون كود QR على الطاولة فتظهر له فوراً كل الأطباق بالصور الحقيقية، المكونات والأسعار (بيتزا لحم مفروم 750 دج، بيتزا تونة 650 دج، طاكوس دجاج 550 دج).',
        },
        'cabinet-sante': {
          styleTag: 'طبيب وعيادة طبية',
          description:
            'موقع أنيق وموثوق للأطباء وعيادات الأسنان مع حجز المواعيد أونلاين، التخصصات، أوقات العمل وخريطة العيادة.',
        },
        'pulse-mobile': {
          styleTag: 'هواتف، حواسيب وكيتمان',
          description:
            'متجر أبيض عصري لعرض الهواتف، الحواسيب المحمولة والكيتمان (سماعات) بوضوح — كل منتج بصورته، الماركة، المواصفات، السعر وزر الطلب.',
        },
        'fresh-market': {
          styleTag: 'سوبيرات ومواد غذائية',
          description:
            'متجر سوبيرات إلكتروني بأقسام واضحة، عروض يومية، سلات عائلية وطلب توصيل سريع للحي والمنزل.',
        },
        'horizon-voyages': {
          styleTag: 'وكالة سياحة وأسفار',
          description:
            'موقع مميز لوكالات السياحة والأسفار لعرض الرحلات المنظمة، الفنادق، العمرة والتأشيرات مع طلب حجز فوري.',
        },
        'lumiere-studio': {
          styleTag: 'مصور فوتوغرافي وستوديو فيديو',
          description:
            'موقع معرض أعمال راقٍ للمصورين وستوديوهات التصوير: حفلات الأعراس، جلسات البورتريه، تصوير المنتجات، باقات الأسعار وحجز التواريخ مباشرة.',
        },
        'cire-fleurs': {
          styleTag: 'توزيعات شموع الورد والأشكال المعطّرة',
          description:
            'متجر أنيق لبوكيهات شموع الورد، الشموع المعطّرة بأشكال متنوعة وتوزيعات الأعراس والمواليد والنجاح (BAC) مع اختيار الألوان والعطر والشريط حسب الطلب.',
        },
        'trijump-park': {
          styleTag: 'حديقة ألعاب وترامبولين (مثل Tri Park)',
          description:
            'موقع ممتع وعائلي لحدائق الألعاب المغلقة والترامبولين (مثل Tri Park / Tri Jump) يعرض التذاكر، فضاء الأطفال وباقات أعياد الميلاد مع حجز فوري.',
        },
        'apex-fit-club': {
          styleTag: 'صالة رياضة ولياقة بدنية',
          description:
            'موقع عصري وحماسي لصالات الرياضة يعرض الاشتراكات، جدول الحصص، أوقات النساء والرجال وحجز حصة تجريبية.',
        },
        'palais-des-roses': {
          styleTag: 'قاعة أعراس وحفلات',
          description:
            'موقع فاخر لقاعات الأعراس والحفلات يعرض صور القاعة، سعة الضيوف، باقات التنظيم الكاملة وحجز التواريخ المتاحة.',
        },
      },
    },
    demo: {
      desktop: 'حاسوب',
      tablet: 'تابلت',
      mobile: 'هاتف',
      closeLabel: 'إغلاق المعاينة',
      testAccent: 'جرّب لوناً مختلفاً:',
      keepBrowsing: 'متابعة التصفح',
      chooseDesign: 'اختر هذا التصميم',
      selectedCustomize: 'تم الاختيار — خصّص أدناه',
      quickAction: 'تجربة زر الطلب',
      navCollection: 'المنتجات',
      navAbout: 'من نحن',
      navContact: 'تواصل',
      addedNotice: (name, price) => `تمت إضافة «${name}» (${price}) إلى سلة المعاينة التجريبية!`,
      headerNotice: (cta) => `معاينة تفاعلية: يمكن لزبائنك الضغط على «${cta}» مباشرة من الأعلى!`,
      ctaNotice: (cta) => `في موقعك الحقيقي، يرتبط زر «${cta}» مباشرة بنموذج الطلب أو الحجز.`,
      featuresNotice: (list) => `المميزات المتوفرة: ${list}`,
    },
    process: {
      eyebrow: 'كيف نعمل',
      titleStart: 'من فكرتك إلى موقع حقيقي في ',
      titleEm: '4 خطوات واضحة',
      titleEnd: '.',
      lead:
        'بلا تعقيد ولا خطوات طويلة — اختر التصميم الأقرب لذوقك، أرسل تفاصيل مشروعك، وشاهد موقعك يتحول إلى واقع.',
      cta: 'ابدأ مشروعك',
      stepTag: 'الخطوة',
      paymentBanner: {
        badge: 'طريقة دفع واضحة ومضمونة',
        title: 'دفعة أولى للبدء، والباقي عند إتمام الموقع',
        desc: 'لتأكيد الطلب والبدء في تصميم وبرمجة موقعك، يتطلب دفع دفعة أولى مسبقة والباقي عند إتمام الموقع. بعد إرسال طلبك والاتفاق على التفاصيل، سأرسل لك مباشرة بيانات الدفع (رقم CCP و RIP بريدي موب) عبر إنستغرام أو الإيميل.',
        methodsLabel: 'طرق الدفع المتاحة:',
        methods: ['BaridiMob (RIP)', 'CCP'],
      },
      steps: [
        {
          number: '01',
          title: 'تصفح واختر التصميم',
          description:
            'شاهد معرض التصاميم، جرّب المعاينة المباشرة، واختر النمط الأنسب لنشاطك أو اطلب فكرة خاصة من الصفر.',
        },
        {
          number: '02',
          title: 'خصّص وأرسل طلبك',
          description:
            'اختر ألوانك المفضلة، حدّد المميزات التي تحتاجها، أرفق صورة إلهام إن أحببت، وأرسل طلبك عبر إنستغرام أو الإيميل.',
        },
        {
          number: '03',
          title: 'التصميم والبرمجة',
          description:
            'أقوم بتصميم وبرمجة موقعك المتجاوب بصورك ومنتجاتك وهويتك الحقيقية مع مشاركتك المعاينات أثناء العمل.',
        },
        {
          number: '04',
          title: 'المراجعة والإطلاق',
          description:
            'بعد التأكد من كل تفصيل على الهاتف والتابلت والحاسوب، نطلق موقعك ليبدأ زبائنك بالتصفح والطلب بسهولة.',
        },
      ],
    },
    request: {
      eyebrow: 'ابدأ مشروعك الآن',
      titleStart: 'اطلب موقعك في ',
      titleEm: 'ثوانٍ بسيطة',
      titleEnd: '.',
      lead:
        'التصميم المختار جاهز أدناه — املأ 4 خانات سريعة فقط وأرسل طلبك مباشرة عبر إنستغرام أو الإيميل.',
      moreOptionsBtn: 'تخصيص الألوان، المميزات وإرفاق صورة (اختياري)',
      lessOptionsBtn: 'إخفاء الخيارات الإضافية',
      optionalTag: 'اختياري',
      viewImageLabel: 'اضغط لفتح الصورة بالحجم الكامل',
      galleryGroupLabel: 'تصاميم المعرض الجاهزة',
      customGroupLabel: 'مشاريع أخرى حسب الطلب',
      customNiches: [
        { id: 'custom:cars', label: 'بيع وكراء السيارات' },
        { id: 'custom:flowers', label: 'محل زهور وباقات' },
        { id: 'custom:jewelry', label: 'محل ذهب ومجوهرات' },
        { id: 'custom:market', label: 'سوبيرات ومواد غذائية' },
        { id: 'custom:fitness', label: 'صالة رياضة ولياقة بدنية' },
        { id: 'custom:events', label: 'قاعة أعراس وحفلات' },
        { id: 'custom:gaming', label: 'حديقة ألعاب (Tri Park / Tri Jump)' },
        { id: 'custom:realestate', label: 'وكالة عقارية' },
        { id: 'custom:school', label: 'مدرسة / مركز تدريب' },
      ],
      selectedBannerEyebrow: 'التصميم المختار',
      customBannerEyebrow: 'تصميم مخصّص',
      customBannerTitle: 'تصميم موقع من الصفر',
      selectedBannerSub: 'تم حفظه تلقائياً من المعرض. يمكنك تغييره في أي وقت من القائمة أدناه.',
      customBannerSub: 'اختر أي تصميم من المعرض بالأعلى أو من القائمة أدناه.',
      changeBtn: 'تغيير',
      nameLabel: 'الاسم الكامل',
      namePlaceholder: 'مثال: سارة بن علي',
      businessLabel: 'اسم المشروع أو العلامة التجارية',
      businessPlaceholder: 'مثال: حلويات سارة المنزلية',
      contactLabel: 'الإيميل، حساب إنستغرام أو رقم الهاتف',
      contactPlaceholder: 'you@example.com أو @instagram',
      contactHint: 'الوسيلة التي سأتواصل معك عبرها لإرسال المعاينة والرد.',
      categoryLabel: 'مجال المشروع',
      categoryPlaceholder: 'اختر مجال مشروعك...',
      customCategoryLabel: 'اكتب مجال مشروعك',
      customCategoryPlaceholder: 'مثال: محل عطور، محامي، قطع غيار، ديكور منزلي...',
      customCategoryError: 'يرجى كتابة مجال مشروعك.',
      templateLabel: 'تصميم الموقع المفضّل',
      templateCustomOpt: 'تصميم خاص من الصفر',
      serviceLabel: 'نوع الموقع / الخدمة',
      colorsLegend: 'الألوان المفضّلة لموقعك',
      colorBg: 'الخلفية',
      colorPrimary: 'اللون الأساسي',
      colorAccent: 'اللون الثانوي',
      featuresLegend: 'المميزات التي تحتاجها',
      uploadLabel: 'إرفاق صورة إلهام أو شعار المشروع (اختياري)',
      uploadHint:
        'أضف صورة لمنتجاتك، شعارك أو ستايل تحبه — سيتم دمجها تلقائياً داخل بطاقة الطلب المصوّرة عند الإرسال.',
      uploadBtn: 'رفع صورة إلهام / شعار',
      changeImageBtn: 'تغيير الصورة',
      uploadSpecs: 'PNG أو JPG أو WEBP • بحد أقصى 8 ميغا',
      uploadReady: 'جاهزة للإرفاق داخل بطاقة الطلب المصوّرة',
      descLabel: 'وصف المشروع والتعديلات المطلوبة',
      descHint:
        'أخبرني عن مشروعك، التعديلات التي تريدها على التصميم المختار، اللغات المطلوبة أو أي أفكار إضافية.',
      descPlaceholder:
        'مثال: لدي مشروع كيك وماكارون منزلي، أعجبني تصميم Sucre & Crème وأريد ألوان أخضر ناعم وأبيض، مع زر طلب عبر تيليغرام وباللغة العربية والفرنسية...',
      summaryEyebrow: 'ملخص الطلب المباشر',
      summaryBusiness: 'المشروع',
      summaryBusinessFallback: 'اسم مشروعك',
      summaryCategory: 'المجال',
      summaryCategoryFallback: 'لم يُختر بعد',
      summaryService: 'الخدمة',
      summaryFeatures: 'المميزات',
      summaryFeaturesCount: (n) => `${n} مميزات مختارة`,
      summaryFeaturesFallback: 'إعداد أساسي',
      summaryImageCard: 'بطاقة الطلب المصوّرة',
      summaryImageBoth: 'صورة التصميم + صورتك',
      summaryImageTemplate: 'صورة التصميم المختار PNG',
      sendInstagram: 'إرسال عبر إنستغرام',
      sendTelegram: 'إرسال عبر تيليغرام (مع الصورة)',
      sendingTelegram: 'جارٍ الإرسال إلى تيليغرام...',
      sendEmail: 'إرسال عبر الإيميل',
      saveCardPng: 'حفظ البطاقة PNG',
      copyText: 'نسخ النص',
      copied: 'تم النسخ',
      summaryNote:
        'عند الضغط على تيليغرام يفتح التطبيق مباشرة وتُحمّل بطاقة التصميم المصوّرة PNG لإرفاقها بسهولة؛ وعند الضغط على الإيميل تفتح رسالة Gmail جاهزة للإرسال.',
      telegramWeb: 'تيليغرام ويب',
      defaultMailApp: 'تطبيق البريد الافتراضي',
      errors: {
        name: 'يرجى إدخال اسمك (حرفان على الأقل).',
        businessName: 'يرجى إدخال اسم مشروعك أو علامتك التجارية.',
        contact: 'يرجى إدخال بريدك الإلكتروني أو حساب تيليغرام أو رقم هاتفك.',
        category: 'يرجى اختيار مجال مشروعك.',
        formSummary: 'يرجى تعبئة الحقول المطلوبة المحدّدة قبل إرسال الطلب.',
        invalidImage: 'يرجى اختيار ملف صورة صالح (PNG أو JPG أو WEBP).',
        largeImage: 'حجم الصورة أكبر من 8 ميغا، يرجى اختيار صورة أصغر.',
      },
      businessCategories: [
        'كيك وحلويات منزلية',
        'محل زهور وباقات',
        'توزيعات شوكولاتة وأوراق المناسبات',
        'طبيب / عيادة طبية أو أسنان',
        'محل هواتف وإكسسوارات',
        'سوبيرات / مواد غذائية',
        'وكالة سياحة وأسفار',
        'مصور فوتوغرافي / ستوديو تصوير وفيديو',
        'حديقة ألعاب وترامبولين (مثل Tri Park / Tri Jump)',
        'صالة رياضة / نادي لياقة بدنية',
        'قاعة أعراس وحفلات',
        'محل ذهب ومجوهرات',
        'صالون تجميل وأظافر',
        'متجر ملابس وأزياء',
        'منتجات وأشغال يدوية',
        'مطعم أو مقهى',
        'توزيعات شموع الورد والأشكال المعطّرة',
        'بيع وكراء السيارات',
        'وكالة عقارية',
        'مدرسة / مركز تدريب',
        '✦ مشروع آخر (اكتب مجال مشروعك)',
      ],
      featuresList: [
        { id: 'ecommerce', label: 'متجر إلكتروني وسلة شراء' },
        { id: 'direct-orders', label: 'طلب مباشر عبر تيليغرام / واتساب' },
        { id: 'booking', label: 'حجز مواعيد أو طاولات' },
        { id: 'gallery', label: 'معرض صور احترافي' },
        { id: 'menu-catalog', label: 'قائمة منتجات وأسعار' },
        { id: 'contact-map', label: 'نموذج تواصل وخريطة الموقع' },
        { id: 'multilingual', label: 'متعدد اللغات (عربي / فرنسي / إنجليزي)' },
        { id: 'animations', label: 'حركات وانتقالات ناعمة' },
        { id: 'seo-speed', label: 'سرعة عالية وتوافق مع الهاتف' },
      ],
      colorPresets: [
        { id: 'sage-minimal', name: 'أخضر ناعم وأسود', colors: ['#FFFFFF', '#0E110F', '#7EA888'] },
        { id: 'warm-cream', name: 'كريمي وبني دافئ', colors: ['#FAF6F0', '#2C221E', '#D8A79E'] },
        { id: 'blush-linen', name: 'وردي هادئ وفحمي', colors: ['#FDF8F7', '#222222', '#C99696'] },
        { id: 'champagne-olive', name: 'شامبين وزيتوني', colors: ['#FAF8F4', '#1F241F', '#8E9E82'] },
        { id: 'pure-monochrome', name: 'أبيض وأسود كلاسيكي', colors: ['#FFFFFF', '#111111', '#6E7370'] },
      ],
      toasts: {
        templateSaved: (name) => `تم حفظ تصميم «${name}» في نموذج الطلب!`,
        serviceSelected: (name) => `تم اختيار «${name}» — أكمل تفاصيل مشروعك أدناه.`,
        cardDownloaded: 'تم تحميل بطاقة الطلب المصوّرة (PNG) — جاهزة للإرسال في تيليغرام أو الإيميل!',
        copied: 'تم نسخ تفاصيل الطلب بنجاح.',
        instagramOpened: (handle) =>
          `تم نسخ تفاصيل طلبك تلقائيًا وتحميل بطاقة التصميم المصوّرة (PNG)! الصق الرسالة وأرفق الصورة في رسائل إنستغرام (${handle}).`,
        telegramOpened: (handle) =>
          `تم فتح تطبيق تيليغرام (@${handle}) مع تفاصيل طلبك! وتم تحميل بطاقة التصميم المصوّرة (PNG) لإرفاقها مباشرة في المحادثة.`,
        emailOpened: (email) =>
          `تم فتح نافذة Gmail موجهة إلى ${email} مع كامل تفاصيل طلبك! وتم تحميل بطاقة التصميم المصوّرة (PNG) لإرفاقها بضغطة واحدة.`,
      },
    },
    contact: {
      eyebrow: 'تواصل مباشر',
      titleStart: 'لديك سؤال سريع؟ تواصل معي ',
      titleEm: 'مباشرة',
      titleEnd: '.',
      lead:
        'راسلني مباشرة عبر إنستغرام أو الإيميل لطلب موقعك، وتصفّح قناتنا على تيليغرام لمشاهدة أحدث الأعمال والعروض.',
      telegramTitle: 'قناة تيليغرام (المجموعة)',
      telegramDesc: 'انضم لقناتنا على تيليغرام لمشاهدة نماذج المواقع، الأفكار، الشروحات وأحدث العروض.',
      instagramTitle: 'إنستغرام (للتواصل والطلبات)',
      instagramDesc: 'أسرع طريقة لإرسال تفاصيل مشروعك، الصور والأفكار عبر الرسائل الخاصة في أي وقت.',
      emailTitle: 'البريد الإلكتروني',
      emailDesc: 'مثالي لإرسال شعار علامتك التجارية، صور المنتجات أو تفاصيل المشروع.',
      mailApp: 'تطبيق البريد',
      availabilityTitle: 'التوفّر وسرعة الرد',
      availabilityDesc: 'عمل عن بُعد مع جميع العملاء — مشاريع صغيرة ومتاجر وعلامات متنامية.',
      responseTime: 'الرد عادة خلال بضع ساعات',
      footerRights: 'جميع الحقوق محفوظة • فكرتك، برمجتي.',
    },
  },
};
