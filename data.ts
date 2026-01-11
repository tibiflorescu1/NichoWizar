
import { Product, Material, Finish, Category, Brand } from './types';

export const EXCHANGE_RATES = {
  EUR: 1,
  RON: 4.97,
  USD: 1.08
};

export const CURRENCY_SYMBOLS = {
  EUR: '€',
  RON: 'RON',
  USD: '$'
};

export const DESIGN_STYLES = [
  { id: 'clean', name: { ro: 'Clean / Minimalist', en: 'Clean / Minimalist' }, imageUrl: 'https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?auto=format&fit=crop&q=80&w=400' },
  { id: 'racing', name: { ro: 'Replica Racing', en: 'Racing Replica' }, imageUrl: 'https://images.unsplash.com/photo-1558981403-c5f97dbbe608?auto=format&fit=crop&q=80&w=400' },
  { id: 'aggressive', name: { ro: 'Aggressive / Sharp', en: 'Aggressive / Sharp' }, imageUrl: 'https://images.unsplash.com/photo-1591439657848-9f4b9ce436b9?auto=format&fit=crop&q=80&w=400' },
  { id: 'camo', name: { ro: 'Camuflaj / Stealth', en: 'Camo / Stealth' }, imageUrl: 'https://images.unsplash.com/photo-1508182314998-3bd49473002f?auto=format&fit=crop&q=80&w=400' }
];

export const TRANSLATIONS = {
  ro: {
    select_category: 'Categorie',
    select_brand: 'Marcă',
    select_model: 'Model',
    extra_coverage: 'Acoperire',
    materials_finishes: 'Material de Print',
    design_preferences: 'Design',
    final_step: 'Finalizare',
    base_price: 'Preț de bază',
    total_est: 'Total Estimat',
    selected_vehicle: 'Configurație',
    next_step: 'Înainte',
    prev_step: 'Înapoi',
    add_to_cart: 'Adaugă în Coș',
    optional_step: 'Opțional',
    optional_desc: 'Alege elemente suplimentare pentru kit-ul tău.',
    mandatory: 'Obligatoriu',
    white_print: 'Print cu Alb',
    white_print_desc: 'Strat de alb pentru culori opace pe materiale speciale.',
    standard: 'Standard',
    free: 'Gratuit',
    activate: 'Activează',
    summary: 'Sumar Comandă',
    complete_kit: 'Kit Grafică Personalizat',
    options_included: 'Extra incluse',
    config_materials: 'Materiale selectate',
    all_years: 'Toți anii',
    production_years: 'Ani fabricație',
    filter_decade: 'Alege Decada',
    rider_name: 'Nume Pilot',
    rider_number: 'Număr concurs',
    special_notes: 'Instrucțiuni / Note design',
    style_choice: 'Alege un stil de bază',
    color_pref: 'Temă Culori (ex: Neon, Original, Black-Out)',
    design_custom_desc: 'Spune-ne cum vrei să arate kit-ul tău. Vom folosi aceste detalii pentru schița grafică.',
    upload_inspiration: 'Imagini Inspirație',
    upload_vehicle: 'Poze Vehiculul Tău',
    upload_logos: 'Logo-uri (Vector / Imagini)',
    upload_logos_desc: 'Încarcă logo-urile tale sau ale sponsorilor (PDF, AI, EPS, ZIP, PNG, JPG)',
    modified_parts: 'Componente ne-originale',
    modified_parts_desc: 'Specifică dacă ai carene de la alt model (ex: aripă față model 2024)',
    style_flexible: 'Alegerea stilului este orientativă. Suntem 100% creativi și flexibili pe cerințele tale.',
    upload_btn: 'Încarcă fișiere',
    files_selected: 'fișiere selectate',
    allowed_formats: 'Formate acceptate: Foto, Vector, PDF, ZIP/RAR',
    no_limit: 'Fără limită de număr sau dimensiune',
    payment_advance: 'Avans 20%',
    payment_full: 'Plată Integrală 100%',
    payment_advance_desc: 'Plătește acum avansul pentru a rezerva graficianul.',
    payment_full_desc: 'Plată completă pentru a urgenta procesarea comenzii.',
    shipping_info: 'Transport și Livrare',
    shipping_ro: 'Gratuit în toată România',
    shipping_intl: 'Calculat ulterior pentru extern',
    working_days: '3-10 zile lucrătoare',
    contact_designer: 'Vei fi contactat de un grafician în momentul disponibilității.',
    contact_us: 'Contactează-ne direct:',
    pay_now: 'Achită Acum',
    total_to_pay: 'Total de plată astăzi',
    remaining_balance: 'Rest de plată',
    payment_status_label: 'Status Plată',
    only_advance_info: 'Ai ales să achiți doar avansul de 20%. Diferența va fi achitată după finalizarea graficii.',
    full_payment_info: 'Comandă achitată integral. Procesare prioritară.'
  },
  en: {
    select_category: 'Category',
    select_brand: 'Brand',
    select_model: 'Model',
    extra_coverage: 'Coverage',
    materials_finishes: 'Print Material',
    design_preferences: 'Design',
    final_step: 'Finalize',
    base_price: 'Base price',
    total_est: 'Total Estimated',
    selected_vehicle: 'Configuration',
    next_step: 'Next',
    prev_step: 'Back',
    add_to_cart: 'Add to Cart',
    optional_step: 'Optional',
    optional_desc: 'Choose extra elements for your kit.',
    mandatory: 'Mandatory',
    white_print: 'White Print',
    white_print_desc: 'White ink layer for opaque colors on special media.',
    standard: 'Standard',
    free: 'Free',
    activate: 'Activate',
    summary: 'Order Summary',
    complete_kit: 'Custom Graphic Kit',
    options_included: 'Included Extras',
    config_materials: 'Selected Materials',
    all_years: 'All years',
    production_years: 'Production years',
    filter_decade: 'Select Decade',
    rider_name: 'Rider Name',
    rider_number: 'Rider Number',
    special_notes: 'Special Instructions / Notes',
    style_choice: 'Pick a base style',
    color_pref: 'Color Theme (e.g., Neon, Original, Black-Out)',
    design_custom_desc: 'Tell us how you want your kit to look. We use these details for the draft.',
    upload_inspiration: 'Inspiration Images',
    upload_vehicle: 'Your Vehicle Photos',
    upload_logos: 'Logos (Vector / Images)',
    upload_logos_desc: 'Upload your or sponsors logos (PDF, AI, EPS, ZIP, PNG, JPG)',
    modified_parts: 'Modified / Non-original parts',
    modified_parts_desc: 'Specify if parts are from other models (e.g., 2024 front fender)',
    style_flexible: 'Style choice is just a starting point. We are 100% flexible to your requests.',
    upload_btn: 'Upload files',
    files_selected: 'files selected',
    allowed_formats: 'Accepted: Photo, Vector, PDF, ZIP/RAR',
    no_limit: 'No limit on number or size',
    payment_advance: '20% Advance',
    payment_full: '100% Full Payment',
    payment_advance_desc: 'Pay the deposit now to book a graphic designer.',
    payment_full_desc: 'Complete payment to prioritize order processing.',
    shipping_info: 'Shipping & Delivery',
    shipping_ro: 'Free throughout Romania',
    shipping_intl: 'Calculated later for international',
    working_days: '3-10 working days',
    contact_designer: 'A graphic designer will contact you as soon as they become available.',
    contact_us: 'Contact us directly:',
    pay_now: 'Pay Now',
    total_to_pay: 'Total to pay today',
    remaining_balance: 'Remaining balance',
    payment_status_label: 'Payment Status',
    only_advance_info: 'You chose a 20% advance. The balance will be paid after the design is finalized.',
    full_payment_info: 'Order fully paid. Priority processing enabled.'
  }
};

export const MOCK_CATEGORIES: Category[] = [
  { id: 'atv', label: { ro: 'ATV / QUADS', en: 'ATV / QUADS' }, imageUrl: 'https://cdn-icons-png.flaticon.com/512/3201/3201463.png' },
  { id: 'moto', label: { ro: 'MOTOCICLETE', en: 'MOTORCYCLES' }, imageUrl: 'https://cdn-icons-png.flaticon.com/512/3201/3201509.png' },
  { id: 'skyjet', label: { ro: 'SKY-JET', en: 'SKY-JET' }, imageUrl: 'https://cdn-icons-png.flaticon.com/512/3201/3201540.png' }
];

export const MOCK_BRANDS: Brand[] = [
  { id: 'can-am', categoryId: 'atv', name: 'CAN-AM', imageUrl: 'https://www.can-am.brp.com/content/dam/global/en/logos/can-am-logo-black.svg' },
  { id: 'yamaha-atv', categoryId: 'atv', name: 'YAMAHA', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/8b/Yamaha_motor_logo.svg' },
  { id: 'polaris', categoryId: 'atv', name: 'POLARIS', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/e/ed/Polaris_Logo.svg' },
  { id: 'honda-moto', categoryId: 'moto', name: 'HONDA', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Honda_Logo.svg' },
  { id: 'ktm', categoryId: 'moto', name: 'KTM', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/d4/KTM-Logo.svg' },
  { id: 'yamaha-moto', categoryId: 'moto', name: 'YAMAHA', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/8b/Yamaha_motor_logo.svg' },
  { id: 'seadoo', categoryId: 'skyjet', name: 'SEA-DOO', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/0d/Sea-Doo_Logo.svg' }
];

export const PRODUCTS: Product[] = [
  {
    id: 'honda-cr500-80s',
    categoryId: 'moto',
    brandId: 'honda-moto',
    name: 'CR 500R Classic',
    startYear: 1984,
    endYear: 1989,
    basePrice: 120,
    imageUrl: 'https://images.unsplash.com/photo-1558981403-c5f97dbbe608?auto=format&fit=crop&q=80&w=800',
    description: { ro: 'Honda CR500 Vintage kit.', en: 'Honda CR500 Vintage kit.' },
    extraOptions: [
      { id: 'rim-stickers', name: { ro: 'Autocolante Jante', en: 'Rim Stickers' }, price: 25, imageUrl: 'https://images.unsplash.com/photo-1591439657848-9f4b9ce436b9?auto=format&fit=crop&q=80&w=400' },
      { id: 'fork-decals', name: { ro: 'Stickere Telescoape', en: 'Fork Decals' }, price: 15, imageUrl: 'https://images.unsplash.com/photo-1558981403-c5f97dbbe608?auto=format&fit=crop&q=80&w=400' }
    ]
  },
  {
    id: 'honda-crf450-modern',
    categoryId: 'moto',
    brandId: 'honda-moto',
    name: 'CRF 450R',
    startYear: 2021,
    endYear: 2025,
    basePrice: 140,
    imageUrl: 'https://images.unsplash.com/photo-1558981403-c5f97dbbe608?auto=format&fit=crop&q=80&w=800',
    description: { ro: 'Modern CRF look.', en: 'Modern CRF look.' },
    extraOptions: [
      { id: 'swingarm-decals', name: { ro: 'Stickere Basculă', en: 'Swingarm Decals' }, price: 12, imageUrl: 'https://images.unsplash.com/photo-1558981403-c5f97dbbe608?auto=format&fit=crop&q=80&w=400' },
      { id: 'airbox-decals', name: { ro: 'Stickere Airbox', en: 'Airbox Decals' }, price: 10, imageUrl: 'https://images.unsplash.com/photo-1558981403-c5f97dbbe608?auto=format&fit=crop&q=80&w=400' },
      { id: 'fender-tip', name: { ro: 'Vârf Aripă Față', en: 'Front Fender Tip' }, price: 8, imageUrl: 'https://images.unsplash.com/photo-1558981403-c5f97dbbe608?auto=format&fit=crop&q=80&w=400' }
    ]
  },
  {
    id: 'ktm-exc-300-tpi',
    categoryId: 'moto',
    brandId: 'ktm',
    name: 'EXC 300 TPI',
    startYear: 2020,
    endYear: 2023,
    basePrice: 145,
    imageUrl: 'https://images.unsplash.com/photo-1558981403-c5f97dbbe608?auto=format&fit=crop&q=80&w=800',
    description: { ro: 'KTM EXC Enduro Kit.', en: 'KTM EXC Enduro Kit.' },
    extraOptions: [
      { id: 'handguards', name: { ro: 'Stickere Protecții Mâini', en: 'Handguard Stickers' }, price: 18, imageUrl: 'https://images.unsplash.com/photo-1558981403-c5f97dbbe608?auto=format&fit=crop&q=80&w=400' },
      { id: 'rim-full-wrap', name: { ro: 'Wrap Complet Jante', en: 'Full Rim Wrap' }, price: 35, imageUrl: 'https://images.unsplash.com/photo-1591439657848-9f4b9ce436b9?auto=format&fit=crop&q=80&w=400' },
      { id: 'frame-guards', name: { ro: 'Protecții Cadru', en: 'Frame Guard Decals' }, price: 20, imageUrl: 'https://images.unsplash.com/photo-1558981403-c5f97dbbe608?auto=format&fit=crop&q=80&w=400' }
    ]
  },
  {
    id: 'yamaha-raptor-700-future',
    categoryId: 'atv',
    brandId: 'yamaha-atv',
    name: 'Raptor 700R Edition',
    startYear: 2024,
    endYear: 2026,
    basePrice: 160,
    imageUrl: 'https://images.unsplash.com/photo-1591439657848-9f4b9ce436b9?auto=format&fit=crop&q=80&w=800',
    description: { ro: 'Future Raptor decals.', en: 'Future Raptor decals.' },
    extraOptions: [
      { id: 'nose-cover', name: { ro: 'Capac Față (Nose)', en: 'Nose Cover' }, price: 20, imageUrl: 'https://images.unsplash.com/photo-1591439657848-9f4b9ce436b9?auto=format&fit=crop&q=80&w=400' },
      { id: 'tank-sides', name: { ro: 'Laterale Rezervor', en: 'Tank Sides' }, price: 25, imageUrl: 'https://images.unsplash.com/photo-1591439657848-9f4b9ce436b9?auto=format&fit=crop&q=80&w=400' },
      { id: 'rear-fender-ext', name: { ro: 'Extensii Aripi Spate', en: 'Rear Fender Ext.' }, price: 40, imageUrl: 'https://images.unsplash.com/photo-1591439657848-9f4b9ce436b9?auto=format&fit=crop&q=80&w=400' }
    ]
  },
  {
    id: 'can-am-renegade-g2',
    categoryId: 'atv',
    brandId: 'can-am',
    name: 'Renegade G2',
    startYear: 2012,
    endYear: 2023,
    basePrice: 150,
    imageUrl: 'https://images.unsplash.com/photo-1591439657848-9f4b9ce436b9?auto=format&fit=crop&q=80&w=800',
    description: { ro: 'G2 Series.', en: 'G2 Series.' },
    extraOptions: [
      { id: 'rack-fata', name: { ro: 'Rack Față', en: 'Front Rack' }, price: 45, imageUrl: 'https://images.unsplash.com/photo-1558981403-c5f97dbbe608?auto=format&fit=crop&q=80&w=400' },
      { id: 'rack-spate', name: { ro: 'Rack Spate', en: 'Rear Rack' }, price: 45, imageUrl: 'https://images.unsplash.com/photo-1558981403-c5f97dbbe608?auto=format&fit=crop&q=80&w=400' },
      { id: 'overfendere', name: { ro: 'Overfendere', en: 'Fenders' }, price: 60, imageUrl: 'https://images.unsplash.com/photo-1558981403-0805a06406e1?auto=format&fit=crop&q=80&w=400' },
    ]
  },
  {
    id: 'seadoo-spark-trixx',
    categoryId: 'skyjet',
    brandId: 'seadoo',
    name: 'Spark Trixx',
    startYear: 2017,
    endYear: 2025,
    basePrice: 180,
    imageUrl: 'https://images.unsplash.com/photo-1531327439130-9bc826071701?auto=format&fit=crop&q=80&w=800',
    description: { ro: 'Custom Spark Trixx kit.', en: 'Custom Spark Trixx kit.' },
    extraOptions: [
      { id: 'rear-deck', name: { ro: 'Punte Spate (Rear Deck)', en: 'Rear Deck' }, price: 55, imageUrl: 'https://images.unsplash.com/photo-1531327439130-9bc826071701?auto=format&fit=crop&q=80&w=400' },
      { id: 'front-hood', name: { ro: 'Capotă Față', en: 'Front Hood' }, price: 35, imageUrl: 'https://images.unsplash.com/photo-1531327439130-9bc826071701?auto=format&fit=crop&q=80&w=400' },
      { id: 'side-sponsons', name: { ro: 'Sponsoane Laterale', en: 'Side Sponsons' }, price: 30, imageUrl: 'https://images.unsplash.com/photo-1531327439130-9bc826071701?auto=format&fit=crop&q=80&w=400' }
    ]
  }
];

export const MATERIALS: Material[] = [
  { id: 'std', name: { ro: 'Standard High-Tack', en: 'Standard High-Tack' }, percentageMarkup: 0, imageUrl: 'https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?auto=format&fit=crop&q=80&w=400', supportsWhitePrint: false },
  { id: 'holo', name: { ro: 'Holografic Silver', en: 'Holographic Silver' }, percentageMarkup: 0.35, imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=400', supportsWhitePrint: true, whitePrintExampleUrl: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=600' },
  { id: 'chrome', name: { ro: 'Chrome Mirror', en: 'Chrome Mirror' }, percentageMarkup: 0.40, imageUrl: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=400', supportsWhitePrint: true, whitePrintExampleUrl: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=600' },
  { id: 'neon', name: { ro: 'Neon Flash', en: 'Neon Flash' }, percentageMarkup: 0.45, imageUrl: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=400', supportsWhitePrint: true, whitePrintExampleUrl: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=600' },
  { id: 'glitter', name: { ro: 'Glitter Diamond', en: 'Glitter Diamond' }, percentageMarkup: 0.50, imageUrl: 'https://images.unsplash.com/photo-1533109721025-d1ae7ee7c1e1?auto=format&fit=crop&q=80&w=400', supportsWhitePrint: true, whitePrintExampleUrl: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=600' }
];

export const FINISHES: Finish[] = [
  { id: 'gloss', name: { ro: 'Lucios (High Gloss)', en: 'Glossy (High Gloss)' }, percentageMarkup: 0, imageUrl: 'https://images.unsplash.com/photo-1533109721025-d1ae7ee7c1e1?auto=format&fit=crop&q=80&w=400' },
  { id: 'matte', name: { ro: 'Mate (Soft Touch)', en: 'Matte (Soft Touch)' }, percentageMarkup: 0.05, imageUrl: 'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&q=80&w=400' },
  { id: 'sandblast', name: { ro: 'Sandblast (Antiderapant)', en: 'Sandblast (Grip)' }, percentageMarkup: 0.15, imageUrl: 'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&q=80&w=400' }
];
