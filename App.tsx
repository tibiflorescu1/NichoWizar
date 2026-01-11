
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { ChevronRight, ChevronLeft, Check, Layers, Bike, Anchor, ShoppingCart, Zap, Info, ShieldCheck, Eye, Globe, Banknote, Loader2, Search, Calendar, ArrowLeft, ArrowRight, X, Maximize2, Palette, User, Hash, MessageSquare, Upload, Camera, Wrench, Image as ImageIcon, FileText, FileArchive, Trash2, FileIcon, Truck, Clock, Phone, CreditCard } from 'lucide-react';
import { WizardState, Product, Material, Finish, Language, Currency, Category, Brand, CustomFile } from './types';
import { TRANSLATIONS, EXCHANGE_RATES, CURRENCY_SYMBOLS, DESIGN_STYLES } from './data';

// Sincronizat cu câmpurile din functions-carbon.php
const mapWpData = (wpData: any) => {
  if (!wpData || !wpData.categories || wpData.categories.length === 0) return null;
  
  try {
    return {
      categories: wpData.categories.map((c: any) => ({
        id: c.id,
        label: { ro: c.label_ro, en: c.label_en },
        imageUrl: c.image
      })),
      brands: wpData.brands.map((b: any) => ({
        id: b.id,
        categoryId: b.category_id,
        name: b.name,
        imageUrl: b.image
      })),
      products: wpData.products.map((p: any) => ({
        id: p.id,
        brandId: p.brand_id,
        name: p.name,
        startYear: parseInt(p.start_year) || 0,
        endYear: parseInt(p.end_year) || 0,
        basePrice: parseFloat(p.base_price) || 0,
        imageUrl: p.image,
        description: { ro: p.name, en: p.name },
        extraOptions: (p.extra_options || []).map((o: any) => ({
          id: o.id,
          name: { ro: o.name_ro, en: o.name_en },
          price: parseFloat(o.price) || 0,
          imageUrl: o.image
        }))
      })),
      materials: wpData.materials.map((m: any) => ({
        id: m.id,
        name: { ro: m.name_ro, en: m.name_en },
        percentageMarkup: parseFloat(m.markup) || 0,
        imageUrl: m.image,
        supportsWhitePrint: !!m.white_print
      }))
    };
  } catch (e) {
    console.error("Eroare la maparea datelor din WP:", e);
    return null;
  }
};

export default function App() {
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDecade, setSelectedDecade] = useState<number | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [paymentType, setPaymentType] = useState<'advance' | 'full'>('full');
  
  const stepContainerRef = useRef<HTMLDivElement>(null);
  const yearScrollRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  const inspirationInputRef = useRef<HTMLInputElement>(null);
  const vehicleInputRef = useRef<HTMLInputElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);

  const [apiData, setApiData] = useState<{categories: Category[], brands: Brand[], products: Product[], materials: Material[], finishes: Finish[]}>({
    categories: [],
    brands: [],
    products: [],
    materials: [],
    finishes: []
  });

  const [state, setState] = useState<WizardState>({
    step: 0,
    category: null,
    brand: null,
    product: null,
    selectedYear: null,
    selectedExtras: [],
    material: null,
    finish: null,
    whitePrint: false,
    design: {
      styleId: null,
      riderName: '',
      riderNumber: '',
      notes: '',
      colorTheme: '',
      inspirationFiles: [],
      vehicleFiles: [],
      logoFiles: [],
      modifiedParts: ''
    },
    language: 'ro',
    currency: 'RON'
  });

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // @ts-ignore
        const wpData = window.nichoWizardData;
        const mapped = mapWpData(wpData);

        const { FINISHES, PRODUCTS, MATERIALS, MOCK_CATEGORIES, MOCK_BRANDS } = await import('./data');
        
        if (mapped) {
          setApiData({ 
            categories: mapped.categories, 
            brands: mapped.brands, 
            products: mapped.products, 
            materials: mapped.materials, 
            finishes: FINISHES 
          });
        } else {
          setApiData({ 
            categories: MOCK_CATEGORIES, 
            brands: MOCK_BRANDS, 
            products: PRODUCTS, 
            materials: MATERIALS, 
            finishes: FINISHES 
          });
        }
      } catch (error) {
        console.error("Data loading error:", error);
      } finally {
        setTimeout(() => setLoading(false), 800);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (stepRefs.current[state.step] && stepContainerRef.current) {
      const container = stepContainerRef.current;
      const element = stepRefs.current[state.step];
      if (element) {
        const containerWidth = container.offsetWidth;
        const elementOffsetLeft = element.offsetLeft;
        const elementWidth = element.offsetWidth;
        const scrollTo = elementOffsetLeft - (containerWidth / 2) + (elementWidth / 2);
        container.scrollTo({ left: scrollTo, behavior: 'smooth' });
      }
    }
  }, [state.step]);

  const t = TRANSLATIONS[state.language];

  const formatPrice = (priceInEur: number) => {
    const converted = priceInEur * EXCHANGE_RATES[state.currency];
    return `${Math.round(converted)} ${CURRENCY_SYMBOLS[state.currency]}`;
  };

  const nextStep = () => {
    if (state.step === 2 && (state.product?.extraOptions?.length || 0) === 0) {
      setState(prev => ({ ...prev, step: 4 }));
    } else {
      setState(prev => ({ ...prev, step: Math.min(prev.step + 1, 6) }));
    }
    setSearchTerm('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const prevStep = () => {
    if (state.step === 4 && (state.product?.extraOptions?.length || 0) === 0) {
      setState(prev => ({ ...prev, step: 2 }));
    } else {
      setState(prev => ({ ...prev, step: Math.max(prev.step - 1, 0) }));
    }
    setSearchTerm('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollYears = (direction: 'left' | 'right') => {
    if (yearScrollRef.current) {
      const scrollAmount = direction === 'left' ? -300 : 300;
      yearScrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const subtotalEur: number = useMemo(() => {
    if (!state.product) return 0;
    const base = state.product.basePrice;
    const extrasTotal = state.product.extraOptions
      .filter(opt => state.selectedExtras.includes(opt.id))
      .reduce((sum, opt) => sum + opt.price, 0);
    return base + extrasTotal;
  }, [state.product, state.selectedExtras]);

  const finalPriceEur: number = useMemo(() => {
    let price = subtotalEur;
    if (state.material) price += subtotalEur * state.material.percentageMarkup;
    if (state.finish) price += subtotalEur * state.finish.percentageMarkup;
    if (state.whitePrint) price += subtotalEur * 0.10;
    return Math.round(price);
  }, [subtotalEur, state.material, state.finish, state.whitePrint]);

  const paymentAmountEur = paymentType === 'advance' ? Math.round(finalPriceEur * 0.2) : finalPriceEur;
  const remainingBalanceEur = finalPriceEur - paymentAmountEur;

  const STEPS = [
    t.select_category,
    t.select_brand,
    t.select_model,
    t.extra_coverage,
    t.materials_finishes,
    t.design_preferences,
    t.final_step
  ];

  const resetWizard = () => {
    setState({
      step: 0,
      category: null,
      brand: null,
      product: null,
      selectedYear: null,
      selectedExtras: [],
      material: null,
      finish: null,
      whitePrint: false,
      design: {
        styleId: null,
        riderName: '',
        riderNumber: '',
        notes: '',
        colorTheme: '',
        inspirationFiles: [],
        vehicleFiles: [],
        logoFiles: [],
        modifiedParts: ''
      },
      language: state.language,
      currency: state.currency
    });
    setSearchTerm('');
    setSelectedDecade(null);
  };

  const handlePreview = (e: React.MouseEvent, url: string) => {
    e.stopPropagation();
    setPreviewImage(url);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'inspiration' | 'vehicle' | 'logo') => {
    const files = e.target.files;
    if (!files) return;

    const newFiles: CustomFile[] = Array.from(files).map((file: File) => {
      const isImage = file.type.startsWith('image/');
      return {
        id: Math.random().toString(36).substring(2, 9),
        name: file.name,
        size: file.size,
        type: file.type,
        preview: isImage ? URL.createObjectURL(file) : undefined,
        file: file
      };
    });

    const key = type === 'inspiration' ? 'inspirationFiles' : type === 'vehicle' ? 'vehicleFiles' : 'logoFiles';
    
    setState(p => ({
      ...p,
      design: {
        ...p.design,
        [key]: [...p.design[key], ...newFiles]
      }
    }));

    e.target.value = '';
  };

  const removeFile = (id: string, type: 'inspiration' | 'vehicle' | 'logo') => {
    const key = type === 'inspiration' ? 'inspirationFiles' : type === 'vehicle' ? 'vehicleFiles' : 'logoFiles';
    setState(p => ({
      ...p,
      design: {
        ...p.design,
        [key]: p.design[key].filter(f => f.id !== id)
      }
    }));
  };

  const getFileIcon = (file: CustomFile) => {
    if (file.type.includes('pdf')) return <FileText size={24} className="text-red-500" />;
    if (file.type.includes('zip') || file.type.includes('rar')) return <FileArchive size={24} className="text-amber-500" />;
    if (file.name.endsWith('.ai') || file.name.endsWith('.eps') || file.name.endsWith('.svg')) return <FileIcon size={24} className="text-orange-500" />;
    return <ImageIcon size={24} className="text-blue-500" />;
  };

  const renderFileList = (files: CustomFile[], type: 'inspiration' | 'vehicle' | 'logo') => {
    if (files.length === 0) return null;
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4 max-h-60 overflow-y-auto pr-2 no-scrollbar">
        {files.map(file => (
          <div key={file.id} className="relative group glass-card p-3 rounded-2xl border border-zinc-800 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center shrink-0 overflow-hidden">
              {file.preview ? (
                <img src={file.preview} className="w-full h-full object-cover cursor-zoom-in" onClick={(e) => handlePreview(e, file.preview!)} />
              ) : getFileIcon(file)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[9px] font-black uppercase truncate text-zinc-400">{file.name}</p>
              <p className="text-[8px] text-zinc-600">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
            <button 
              onClick={(e) => { e.stopPropagation(); removeFile(file.id, type); }}
              className="absolute -top-2 -right-2 bg-red-500/80 hover:bg-red-500 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Trash2 size={12} />
            </button>
          </div>
        ))}
      </div>
    );
  };

  const renderStep = () => {
    switch (state.step) {
      case 0:
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fadeIn">
            {apiData.categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => { setState(prev => ({ ...prev, category: cat.id, brand: null, product: null, selectedYear: null })); nextStep(); }}
                className={`group relative flex flex-row md:flex-col items-center p-8 rounded-[2rem] transition-all duration-500 border-2 ${state.category === cat.id ? 'gradient-purple border-purple-400 shadow-2xl' : 'glass-card border-transparent hover:bg-zinc-800/50'}`}
              >
                <div className="w-16 h-16 md:w-24 md:h-24 mr-6 md:mr-0 md:mb-6 relative">
                  <img src={cat.imageUrl} className={`w-full h-full object-contain transition-all ${state.category === cat.id ? 'brightness-0 invert' : 'opacity-80'}`} />
                </div>
                <span className="text-xl md:text-3xl font-black tracking-tighter uppercase italic">{cat.label[state.language]}</span>
              </button>
            ))}
          </div>
        );
      case 1:
        const availableBrands = apiData.brands.filter(b => b.categoryId === state.category);
        const filteredBrands = availableBrands.filter(b => b.name.toLowerCase().includes(searchTerm.toLowerCase()));
        return (
          <div className="space-y-8 animate-fadeIn">
            <div className="relative max-w-xl mx-auto mb-8">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-500" size={20} />
              <input 
                type="text" 
                placeholder="Caută marca..." 
                className="w-full bg-zinc-900/50 border border-zinc-800 rounded-full py-5 px-16 text-lg font-bold italic focus:outline-none focus:border-purple-500 transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
              {filteredBrands.map(brand => (
                <button
                  key={brand.id}
                  onClick={() => { setState(prev => ({ ...prev, brand: brand.id, product: null, selectedYear: null })); nextStep(); }}
                  className={`group relative flex flex-col items-center justify-center p-6 md:p-10 rounded-[2rem] transition-all duration-500 border-2 ${state.brand === brand.id ? 'bg-white border-white' : 'glass-card border-transparent hover:bg-zinc-800/50'}`}
                >
                  <img src={brand.imageUrl} className={`h-8 md:h-12 w-auto object-contain transition-all ${state.brand === brand.id ? 'brightness-0' : 'brightness-0 invert opacity-60 group-hover:opacity-100'}`} />
                  <span className={`mt-4 text-xs md:text-sm font-black uppercase tracking-widest ${state.brand === brand.id ? 'text-black' : 'text-zinc-500'}`}>{brand.name}</span>
                </button>
              ))}
            </div>
          </div>
        );
      case 2:
        const brandProducts = apiData.products.filter(p => p.brandId === state.brand);
        const dynamicAvailableYears = Array.from(new Set(brandProducts.flatMap(p => { const years: number[] = []; for(let y = p.startYear; y <= p.endYear; y++) years.push(y); return years; }))).sort((a, b) => (b as number) - (a as number));
        const availableDecades = Array.from(new Set(dynamicAvailableYears.map(y => Math.floor((y as number) / 10) * 10))).sort((a, b) => (b as number) - (a as number));
        const displayedYears = selectedDecade ? dynamicAvailableYears.filter(y => Math.floor((y as number) / 10) * 10 === selectedDecade) : dynamicAvailableYears;
        const filteredProducts = brandProducts.filter(p => {
          const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
          const matchesYear = state.selectedYear ? (state.selectedYear >= p.startYear && state.selectedYear <= p.endYear) : true;
          return matchesSearch && matchesYear;
        });

        return (
          <div className="space-y-10 animate-fadeIn">
            <div className="flex flex-col gap-6">
              <div className="relative w-full max-w-2xl mx-auto">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-500" size={20} />
                <input 
                  type="text" 
                  placeholder="Caută modelul (ex: Renegade, CRF, Raptor)..." 
                  className="w-full bg-zinc-900/50 border border-zinc-800 rounded-full py-5 px-16 text-lg font-bold italic focus:outline-none focus:border-purple-500 transition-all shadow-inner"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="flex flex-wrap justify-center gap-3">
                <button onClick={() => setSelectedDecade(null)} className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border-2 transition-all ${selectedDecade === null ? 'bg-purple-500 border-purple-500 text-white' : 'glass-card border-transparent text-zinc-500 hover:border-zinc-700'}`}> {t.all_years} </button>
                {availableDecades.map(decade => (
                  <button key={decade} onClick={() => { setSelectedDecade(decade as number); if (state.selectedYear !== null && Math.floor(state.selectedYear / 10) * 10 !== (decade as number)) setState(prev => ({ ...prev, selectedYear: null })); }} className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border-2 transition-all ${selectedDecade === decade ? 'bg-purple-600 border-purple-600 text-white shadow-lg' : 'glass-card border-transparent text-zinc-500 hover:border-zinc-700'}`}> Anii {decade} </button>
                ))}
              </div>
              
              <div className="relative max-w-5xl mx-auto w-full group">
                <button onClick={() => scrollYears('left')} className="hidden md:flex absolute -left-12 top-1/2 -translate-y-1/2 w-10 h-10 bg-zinc-900 rounded-full items-center justify-center border border-zinc-800 hover:bg-purple-500 transition-colors z-20 group-hover:opacity-100 opacity-0"><ArrowLeft size={18} /></button>
                <button onClick={() => scrollYears('right')} className="hidden md:flex absolute -right-12 top-1/2 -translate-y-1/2 w-10 h-10 bg-zinc-900 rounded-full items-center justify-center border border-zinc-800 hover:bg-purple-500 transition-colors z-20 group-hover:opacity-100 opacity-0"><ArrowRight size={18} /></button>
                <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />
                <div ref={yearScrollRef} className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-6 px-16 scroll-smooth">
                  {displayedYears.map(year => (
                    <button key={year} onClick={() => setState(prev => ({ ...prev, selectedYear: year }))} className={`shrink-0 px-10 py-4 rounded-2xl font-black uppercase text-[12px] md:text-sm tracking-[0.1em] transition-all border-2 flex flex-col items-center gap-1 ${state.selectedYear === year ? 'border-purple-500 bg-purple-500/10 text-white scale-110 shadow-xl' : 'glass-card border-transparent text-zinc-600 hover:border-zinc-800 hover:text-zinc-400'}`}>
                      {year}
                      {state.selectedYear === year && <div className="w-4 h-1 bg-purple-500 rounded-full animate-pulse" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
              {filteredProducts.map(prod => (
                <div 
                  key={prod.id} 
                  onClick={() => { 
                    // FIX: Calculate next step based on the clicked product immediately
                    // instead of waiting for state update to avoid skipping steps
                    const hasExtras = prod.extraOptions && prod.extraOptions.length > 0;
                    const nextStepIndex = hasExtras ? 3 : 4;
                    
                    setState(prev => ({ 
                      ...prev, 
                      product: prod, 
                      selectedExtras: [],
                      step: nextStepIndex
                    }));
                    
                    setSearchTerm('');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }} 
                  className={`glass-card rounded-[4rem] overflow-hidden cursor-pointer group relative transition-all duration-700 border-2 ${state.product?.id === prod.id ? 'border-purple-500' : 'border-transparent hover:border-zinc-800'}`}
                >
                  <div className="relative h-80 overflow-hidden">
                    <img src={prod.imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                    <div className="absolute top-8 left-8 bg-purple-600/90 backdrop-blur-md px-5 py-2.5 rounded-2xl border border-white/20 shadow-2xl">
                      <div className="flex items-center gap-3">
                        <Calendar size={14} className="text-white" />
                        <span className="text-[11px] font-black italic text-white tracking-widest">{prod.startYear} - {prod.endYear}</span>
                      </div>
                    </div>
                    <div onClick={(e) => handlePreview(e, prod.imageUrl)} className="absolute top-8 right-8 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-white/20 scale-75 group-hover:scale-100">
                      <Maximize2 size={20} className="text-white" />
                    </div>
                    <div className="absolute bottom-8 left-10">
                      <span className="text-purple-400 font-black text-4xl tracking-tighter">{formatPrice(prod.basePrice)}</span>
                    </div>
                  </div>
                  <div className="p-10">
                    <h3 className="text-3xl font-black italic uppercase mb-2 tracking-tight transition-colors group-hover:text-purple-400">{prod.name}</h3>
                    <p className="text-zinc-500 text-[11px] font-bold uppercase tracking-[0.3em] mb-8">Generation {prod.startYear}-{prod.endYear}</p>
                    <div className="flex justify-between items-center pt-8 border-t border-zinc-800/50">
                      <span className="text-[12px] font-black uppercase tracking-widest text-zinc-400">Configure kit</span>
                      <div className="w-14 h-14 rounded-full bg-purple-500/10 flex items-center justify-center group-hover:bg-purple-500 transition-all duration-500">
                        <ChevronRight size={28} className="text-purple-500 group-hover:text-white transition-colors" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-10 animate-fadeIn max-w-5xl mx-auto">
            <div className="text-center">
              <h2 className="text-3xl md:text-5xl font-black italic uppercase mb-4">{t.extra_coverage}</h2>
              <p className="text-zinc-500 text-xs md:text-sm tracking-widest uppercase">{t.optional_desc}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
              {state.product?.extraOptions.map(opt => (
                <div key={opt.id} onClick={() => { const isSelected = state.selectedExtras.includes(opt.id); setState(prev => ({ ...prev, selectedExtras: isSelected ? prev.selectedExtras.filter(id => id !== opt.id) : [...prev.selectedExtras, opt.id] })); }} className={`group flex items-center p-6 rounded-[2.5rem] cursor-pointer transition-all duration-500 border-2 ${state.selectedExtras.includes(opt.id) ? 'bg-purple-500/10 border-purple-500 shadow-2xl shadow-purple-500/10' : 'glass-card border-transparent hover:bg-zinc-800/50'}`}>
                  <div className="relative shrink-0 w-24 h-24 md:w-32 md:h-32 mr-6 md:mr-8">
                    <img src={opt.imageUrl} className="w-full h-full rounded-3xl object-cover shadow-2xl transition-transform group-hover:scale-105" />
                    <div onClick={(e) => handlePreview(e, opt.imageUrl)} className="absolute inset-0 bg-black/40 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"> <Maximize2 size={24} className="text-white" /> </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg md:text-2xl font-black uppercase italic mb-1">{opt.name[state.language]}</h4>
                    <p className="text-purple-400 font-black text-lg md:text-2xl">+{formatPrice(opt.price)}</p>
                  </div>
                  <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center shrink-0 ${state.selectedExtras.includes(opt.id) ? 'bg-purple-500 border-purple-500' : 'border-zinc-700'}`}> {state.selectedExtras.includes(opt.id) && <Check size={20} className="text-white" strokeWidth={4} />} </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-16 animate-fadeIn">
             <section>
              <div className="flex items-center gap-4 mb-8">
                <Layers className="text-purple-500" size={28} />
                <h3 className="text-xl md:text-3xl font-black italic uppercase">{t.materials_finishes}</h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6">
                {apiData.materials.map(m => (
                  <div key={m.id} onClick={() => setState(prev => ({ ...prev, material: m, whitePrint: m.supportsWhitePrint ? prev.whitePrint : false }))} className={`group glass-card p-4 rounded-[2rem] cursor-pointer transition-all duration-500 text-center border-2 ${state.material?.id === m.id ? 'border-purple-500 bg-purple-500/5' : 'border-transparent hover:border-zinc-800'}`}>
                    <div className="relative aspect-square mb-4 overflow-hidden rounded-2xl">
                      <img src={m.imageUrl} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                      <div onClick={(e) => handlePreview(e, m.imageUrl)} className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"> <Maximize2 size={24} className="text-white" /> </div>
                      {state.material?.id === m.id && ( <div className="absolute inset-0 bg-purple-500/20 rounded-2xl flex items-center justify-center backdrop-blur-[2px] pointer-events-none"> <Check size={32} className="text-white drop-shadow-lg" strokeWidth={3} /> </div> )}
                    </div>
                    <span className="text-[10px] md:text-xs font-black uppercase italic block mb-1">{m.name[state.language]}</span>
                    <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400 uppercase"> {m.percentageMarkup > 0 ? `+${formatPrice(subtotalEur * m.percentageMarkup)}` : t.standard} </span>
                  </div>
                ))}
              </div>
            </section>
            <section>
              <div className="flex items-center gap-4 mb-8">
                <ShieldCheck className="text-purple-500" size={28} />
                <h3 className="text-xl md:text-3xl font-black italic uppercase">Protecție Laminare</h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6">
                {apiData.finishes.map(f => (
                  <div key={f.id} onClick={() => setState(prev => ({ ...prev, finish: f }))} className={`group glass-card p-4 rounded-[2rem] cursor-pointer transition-all duration-500 text-center border-2 ${state.finish?.id === f.id ? 'border-purple-500 bg-purple-500/5' : 'border-transparent hover:border-zinc-800'}`}>
                    <div className="relative aspect-square mb-4 overflow-hidden rounded-2xl">
                      <img src={f.imageUrl} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                      <div onClick={(e) => handlePreview(e, f.imageUrl)} className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"> <Maximize2 size={24} className="text-white" /> </div>
                      {state.finish?.id === f.id && ( <div className="absolute inset-0 bg-purple-500/20 rounded-2xl flex items-center justify-center backdrop-blur-[2px] pointer-events-none"> <Check size={32} className="text-white drop-shadow-lg" strokeWidth={3} /> </div> )}
                    </div>
                    <span className="text-[10px] md:text-xs font-black uppercase italic block mb-1">{f.name[state.language]}</span>
                    <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400 uppercase"> {f.percentageMarkup > 0 ? `+${formatPrice(subtotalEur * f.percentageMarkup)}` : t.free} </span>
                  </div>
                ))}
              </div>
            </section>
            {state.material?.supportsWhitePrint && (
              <section className="animate-fadeIn">
                <div className="flex items-center gap-4 mb-8"> <Info className="text-purple-500" size={28} /> <h3 className="text-xl md:text-3xl font-black italic uppercase">{t.white_print}</h3> </div>
                <div className="glass-card p-8 md:p-12 rounded-[3.5rem] border border-purple-500/20 overflow-hidden relative group">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/5 blur-3xl rounded-full -mr-20 -mt-20 group-hover:bg-purple-500/10 transition-all duration-1000" />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                    <div className="space-y-6">
                      <p className="text-zinc-400 text-sm md:text-base leading-relaxed font-medium"> {t.white_print_desc} Stratul de alb asigură culori vii și opacitate maximă pe materiale speciale ca {state.material.name[state.language]}. </p>
                      <button onClick={() => setState(prev => ({ ...prev, whitePrint: !prev.whitePrint }))} className={`w-full py-5 md:py-6 rounded-2xl font-black uppercase italic tracking-widest transition-all text-sm md:text-base ${state.whitePrint ? 'bg-white text-black shadow-2xl' : 'bg-zinc-800 text-zinc-500 border border-zinc-700 hover:bg-zinc-700 hover:text-white'}`}> {state.whitePrint ? 'ACTIVE ✓' : `ACTIVEAZĂ PRINT ALB (+${formatPrice(subtotalEur * 0.10)})`} </button>
                    </div>
                    <div className="relative group/example cursor-zoom-in" onClick={(e) => handlePreview(e, state.material?.whitePrintExampleUrl || '')}>
                      <img src={state.material.whitePrintExampleUrl} className="w-full rounded-3xl shadow-2xl border border-white/5 transition-transform group-hover/example:scale-[1.02]" />
                      <div className="absolute inset-0 bg-black/0 group-hover/example:bg-black/20 rounded-3xl transition-colors flex items-center justify-center"> <Maximize2 size={32} className="text-white opacity-0 group-hover/example:opacity-100 transition-opacity" /> </div>
                    </div>
                  </div>
                </div>
              </section>
            )}
          </div>
        );
      case 5:
        return (
          <div className="space-y-12 animate-fadeIn max-w-6xl mx-auto pb-40">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-black italic uppercase mb-4">{t.design_preferences}</h2>
              <p className="text-zinc-500 text-xs md:text-sm tracking-widest uppercase mb-8">{t.design_custom_desc}</p>
            </div>

            <section className="space-y-8">
              <div className="flex items-center justify-between">
                <h4 className="text-xl font-black italic uppercase flex items-center gap-3"><Palette className="text-purple-500" size={24}/> {t.style_choice}</h4>
                <div className="bg-purple-500/5 px-4 py-2 rounded-xl border border-purple-500/20 flex items-center gap-2">
                  <Info size={14} className="text-purple-500" />
                  <span className="text-[8px] font-black uppercase italic text-zinc-500 tracking-wider">{t.style_flexible}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {DESIGN_STYLES.map(style => (
                  <div 
                    key={style.id}
                    onClick={() => setState(p => ({ ...p, design: { ...p.design, styleId: style.id } }))}
                    className={`group relative glass-card rounded-3xl overflow-hidden cursor-pointer border-2 transition-all ${state.design.styleId === style.id ? 'border-purple-500 scale-105 shadow-2xl shadow-purple-500/10' : 'border-transparent hover:border-zinc-800'}`}
                  >
                    <img src={style.imageUrl} className="w-full h-40 object-cover" />
                    <div className="p-4 bg-zinc-900/90 flex items-center justify-between">
                      <span className="text-[10px] font-black uppercase italic">{style.name[state.language]}</span>
                      {state.design.styleId === style.id && <Check size={16} className="text-purple-500" strokeWidth={4}/>}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <section className="space-y-8">
                <div className="glass-card p-10 rounded-[3rem] border border-zinc-800 h-full">
                  <h4 className="text-xl font-black italic uppercase mb-8 flex items-center gap-3"><Camera className="text-purple-500" size={24}/> Upload & Resurse</h4>
                  <div className="space-y-10">
                    <input type="file" ref={inspirationInputRef} multiple onChange={(e) => handleFileChange(e, 'inspiration')} className="hidden" accept="image/*" />
                    <input type="file" ref={vehicleInputRef} multiple onChange={(e) => handleFileChange(e, 'vehicle')} className="hidden" accept="image/*" />
                    <input type="file" ref={logoInputRef} multiple onChange={(e) => handleFileChange(e, 'logo')} className="hidden" accept=".pdf,.ai,.eps,.svg,.png,.jpg,.jpeg,.zip,.rar" />
                    <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 flex items-center gap-2"> <ImageIcon size={14} /> {t.upload_inspiration} </label>
                      <div onClick={() => inspirationInputRef.current?.click()} className="group relative border-2 border-dashed border-zinc-800 hover:border-purple-500/50 rounded-3xl p-8 flex flex-col items-center justify-center cursor-pointer transition-all bg-zinc-900/30 hover:bg-purple-500/5"> <Upload className="text-zinc-700 group-hover:text-purple-500 transition-colors mb-2" size={32} /> <span className="text-[10px] font-black uppercase tracking-widest text-zinc-600">{t.upload_btn}</span> <span className="text-[8px] text-zinc-700 mt-2 uppercase">{t.no_limit}</span> </div>
                      {renderFileList(state.design.inspirationFiles, 'inspiration')}
                    </div>
                    <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 flex items-center gap-2"> <Bike size={14} /> {t.upload_vehicle} </label>
                      <div onClick={() => vehicleInputRef.current?.click()} className="group relative border-2 border-dashed border-zinc-800 hover:border-purple-500/50 rounded-3xl p-8 flex flex-col items-center justify-center cursor-pointer transition-all bg-zinc-900/30 hover:bg-purple-500/5"> <Camera className="text-zinc-700 group-hover:text-purple-500 transition-colors mb-2" size={32} /> <span className="text-[10px] font-black uppercase tracking-widest text-zinc-600">{t.upload_btn}</span> <span className="text-[8px] text-zinc-700 mt-2 uppercase">{t.no_limit}</span> </div>
                      {renderFileList(state.design.vehicleFiles, 'vehicle')}
                    </div>
                    <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 flex items-center gap-2"> <Zap size={14} /> {t.upload_logos} </label>
                      <div onClick={() => logoInputRef.current?.click()} className="group relative border-2 border-dashed border-zinc-800 hover:border-purple-500/50 rounded-3xl p-8 flex flex-col items-center justify-center cursor-pointer transition-all bg-zinc-900/30 hover:bg-purple-500/5"> <Upload className="text-zinc-700 group-hover:text-purple-500 transition-colors mb-2" size={32} /> <span className="text-[10px] font-black uppercase tracking-widest text-zinc-600">{t.upload_btn}</span> <p className="text-[8px] text-zinc-700 mt-2 uppercase text-center max-w-[200px]">{t.upload_logos_desc}</p> </div>
                      {renderFileList(state.design.logoFiles, 'logo')}
                    </div>
                  </div>
                </div>
              </section>

              <section className="space-y-8">
                <div className="glass-card p-10 rounded-[3rem] border border-zinc-800">
                  <h4 className="text-xl font-black italic uppercase mb-8 flex items-center gap-3"><User className="text-purple-500" size={24}/> Detalii Grafică</h4>
                  <div className="space-y-8">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500">{t.rider_name}</label>
                        <input type="text" placeholder="Ex: J. DOE" value={state.design.riderName} onChange={(e) => setState(p => ({ ...p, design: { ...p.design, riderName: e.target.value.toUpperCase() } }))} className="w-full bg-black border border-zinc-800 rounded-2xl py-4 px-6 font-black italic uppercase focus:outline-none focus:border-purple-500 transition-all shadow-inner" />
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500">{t.rider_number}</label>
                        <input type="text" placeholder="Ex: 99" value={state.design.riderNumber} onChange={(e) => setState(p => ({ ...p, design: { ...p.design, riderNumber: e.target.value } }))} className="w-full bg-black border border-zinc-800 rounded-2xl py-4 px-6 font-black italic focus:outline-none focus:border-purple-500 transition-all text-center shadow-inner" />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500">{t.color_pref}</label>
                      <input type="text" placeholder="Ex: Negru Satin cu detalii Aurii" value={state.design.colorTheme} onChange={(e) => setState(p => ({ ...p, design: { ...p.design, colorTheme: e.target.value } }))} className="w-full bg-black border border-zinc-800 rounded-2xl py-4 px-6 font-bold italic focus:outline-none focus:border-purple-500 transition-all shadow-inner" />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 flex items-center gap-2"><Wrench size={14}/> {t.modified_parts}</label>
                      <input type="text" placeholder={t.modified_parts_desc} value={state.design.modifiedParts} onChange={(e) => setState(p => ({ ...p, design: { ...p.design, modifiedParts: e.target.value } }))} className="w-full bg-black border border-zinc-800 rounded-2xl py-4 px-6 font-medium text-zinc-400 focus:outline-none focus:border-purple-500 transition-all shadow-inner" />
                    </div>
                  </div>
                </div>
                <div className="glass-card p-10 rounded-[3rem] border border-zinc-800">
                  <h4 className="text-xl font-black italic uppercase mb-8 flex items-center gap-3"><MessageSquare className="text-purple-500" size={24}/> {t.special_notes}</h4>
                  <div className="space-y-6">
                    <textarea placeholder="Ex: Doresc logo-ul meu personal pe aripile laterale și un aspect mai agresiv în partea din spate..." value={state.design.notes} onChange={(e) => setState(p => ({ ...p, design: { ...p.design, notes: e.target.value } }))} className="w-full h-32 bg-black border border-zinc-800 rounded-3xl p-6 font-medium text-zinc-400 focus:outline-none focus:border-purple-500 transition-all resize-none shadow-inner" />
                  </div>
                </div>
              </section>
            </div>
          </div>
        );
      case 6:
        return (
          <div className="max-w-6xl mx-auto animate-fadeIn pb-40 px-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-7 space-y-8">
                <div className="glass-card rounded-[3rem] p-8 md:p-10">
                  <h2 className="text-3xl md:text-5xl font-black italic uppercase mb-8 tracking-tighter">{t.summary}</h2>
                  
                  <div className="flex flex-col sm:flex-row gap-6 bg-zinc-900/50 p-6 rounded-[2rem] border border-zinc-800 mb-8">
                     <div className="relative w-full sm:w-48 h-32 shrink-0 cursor-zoom-in group" onClick={(e) => handlePreview(e, state.product?.imageUrl || '')}>
                      <img src={state.product?.imageUrl} className="w-full h-full object-cover rounded-2xl transition-transform group-hover:scale-[1.02]" />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 rounded-2xl transition-all flex items-center justify-center"> <Maximize2 size={20} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" /> </div>
                     </div>
                     <div className="flex-1">
                        <span className="text-purple-500 font-black text-[9px] uppercase tracking-[0.3em] mb-1 block">{state.product?.name}</span>
                        <h4 className="text-xl md:text-2xl font-black italic uppercase mb-3 leading-tight">{state.product?.name}</h4>
                        <div className="flex flex-wrap gap-2">
                          {state.selectedExtras.map(id => ( <span key={id} className="bg-zinc-800 text-[8px] font-black uppercase px-3 py-1 rounded-full border border-white/5"> +{state.product?.extraOptions.find(o => o.id === id)?.name[state.language]} </span> ))}
                        </div>
                     </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                     <div className="bg-zinc-900/30 p-6 rounded-3xl border border-zinc-800">
                        <span className="text-zinc-500 font-black text-[9px] uppercase tracking-widest block mb-4">Configurație Material</span>
                        <p className="text-sm font-black italic uppercase">{state.material?.name[state.language]}</p>
                        <p className="text-xs text-zinc-500 uppercase mt-1">Laminare: {state.finish?.name[state.language]}</p>
                        {state.whitePrint && <p className="text-purple-400 text-[9px] font-black uppercase mt-2 italic">✓ Print cu Alb</p>}
                     </div>
                     <div className="bg-zinc-900/30 p-6 rounded-3xl border border-zinc-800">
                        <span className="text-zinc-500 font-black text-[9px] uppercase tracking-widest block mb-4">Detalii Pilot</span>
                        <p className="text-sm font-black italic uppercase">#{state.design.riderNumber || '00'} {state.design.riderName || 'NICHO'}</p>
                        <p className="text-xs text-zinc-500 uppercase mt-1">Stil: {DESIGN_STYLES.find(s => s.id === state.design.styleId)?.name[state.language] || 'Custom'}</p>
                     </div>
                  </div>

                  <div className="mt-8 p-8 rounded-[2rem] border-2 border-dashed border-zinc-800 bg-zinc-900/10">
                    <div className="flex items-center gap-3 mb-6">
                      <CreditCard className="text-purple-500" size={20} />
                      <h4 className="text-sm font-black uppercase italic tracking-widest">{t.payment_status_label}</h4>
                    </div>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center text-zinc-400">
                        <span className="text-[10px] font-black uppercase">{t.total_est}</span>
                        <span className="text-sm font-black uppercase italic">{formatPrice(finalPriceEur)}</span>
                      </div>
                      <div className="flex justify-between items-center text-white">
                        <span className="text-[10px] font-black uppercase">{t.pay_now}</span>
                        <span className="text-xl font-black uppercase italic text-purple-400">{formatPrice(paymentAmountEur)}</span>
                      </div>
                      {paymentType === 'advance' && (
                        <div className="flex justify-between items-center text-red-500/80 pt-4 border-t border-zinc-800">
                          <span className="text-[10px] font-black uppercase">{t.remaining_balance}</span>
                          <span className="text-sm font-black uppercase italic">{formatPrice(remainingBalanceEur)}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                
                {/* Contact Section at Finalization */}
                <div className="glass-card p-8 rounded-[2.5rem] border border-purple-500/20 bg-purple-500/5">
                  <h4 className="text-xs font-black uppercase italic mb-4 flex items-center gap-2"><Phone size={14}/> {t.contact_us}</h4>
                  <div className="flex flex-wrap gap-4">
                    {/* WhatsApp Button */}
                    <a href="https://wa.me/40799328357" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-green-500/10 px-6 py-3 rounded-xl border border-green-500/20 text-green-500 hover:bg-green-500 hover:text-white transition-all">
                      <MessageSquare size={16} />
                      <span className="text-xs font-black uppercase tracking-wider">WhatsApp (+40 799 328 357)</span>
                    </a>
                    {/* Phone Button */}
                    <a href="tel:+40799328357" className="flex items-center gap-2 bg-black px-6 py-3 rounded-xl border border-zinc-800 hover:border-purple-500 transition-all">
                      <Phone size={16} className="text-purple-500" />
                      <span className="text-xs font-black">+40 799 328 357</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div className="glass-card rounded-[3rem] p-10 border border-purple-500/30 sticky top-32">
                  <h3 className="text-xl font-black italic uppercase mb-8 flex items-center gap-3"><CreditCard className="text-purple-500" /> Metodă de Plată</h3>
                  
                  <div className="space-y-4 mb-10">
                    <button onClick={() => setPaymentType('full')} className={`w-full p-6 rounded-3xl border-2 text-left transition-all ${paymentType === 'full' ? 'border-purple-500 bg-purple-500/10' : 'border-zinc-800'}`}>
                      <span className="text-lg font-black italic uppercase block mb-1">Plată Integrală</span>
                      <p className="text-[10px] text-zinc-500 font-bold uppercase">Procesare prioritară</p>
                    </button>
                    <button onClick={() => setPaymentType('advance')} className={`w-full p-6 rounded-3xl border-2 text-left transition-all ${paymentType === 'advance' ? 'border-purple-500 bg-purple-500/10' : 'border-zinc-800'}`}>
                      <span className="text-lg font-black italic uppercase block mb-1">Avans 20%</span>
                      <p className="text-[10px] text-zinc-500 font-bold uppercase">Rezervare grafician</p>
                    </button>
                  </div>

                  <div className="space-y-6 pt-8 border-t border-zinc-800">
                    <div className="flex justify-between items-end">
                      <span className="text-white font-black text-xs uppercase tracking-widest">Total de plată astăzi</span>
                      <span className="text-5xl font-black text-white italic tracking-tighter">{formatPrice(paymentAmountEur)}</span>
                    </div>
                  </div>

                  <button className="w-full gradient-purple mt-10 py-8 rounded-[2rem] font-black text-2xl italic uppercase shadow-2xl hover:scale-[1.02] transition-all flex items-center justify-center gap-4">
                    <Zap size={28} /> {t.pay_now}
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="nicho-wizard-wrapper min-h-screen flex flex-col items-center justify-center bg-black">
        <Loader2 className="text-purple-500 animate-spin mb-4" size={48} />
        <p className="text-zinc-500 font-black italic uppercase tracking-widest animate-pulse">Se încarcă catalogul...</p>
      </div>
    );
  }

  return (
    <div className="nicho-wizard-wrapper min-h-screen pb-40 relative">
      {previewImage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 animate-fadeIn" style={{ backgroundColor: 'rgba(0,0,0,0.95)' }} onClick={() => setPreviewImage(null)}>
          <button className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors" onClick={() => setPreviewImage(null)}> <X size={48} /> </button>
          <div className="relative max-w-full max-h-full flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
            <img src={previewImage} className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl border border-white/10" alt="Preview" />
          </div>
        </div>
      )}

      {/* STICKY HEADER WITH MODEL AND TOTAL */}
      <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-2xl border-b border-zinc-900 px-4 md:px-8 py-3 md:py-6">
        <div className="max-w-7xl mx-auto flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          
          {/* Logo & Mobile Actions */}
          <div className="flex items-center justify-between w-full lg:w-auto">
            <button onClick={resetWizard} className="flex flex-col items-start group text-left">
              <span className="text-xl md:text-3xl font-black italic tracking-tight text-white uppercase">CUSTOM <span className="text-purple-500">GRAPHICS</span></span>
            </button>
            
            {/* Mobile Selectors & Info */}
            <div className="flex items-center gap-3 lg:hidden">
              {/* Preț eliminat de aici, rămâne doar în Configuration Status (sticky) */}
              <div className="flex flex-col gap-1.5 pl-3">
                <div className="flex gap-1">
                  {(['ro', 'en'] as Language[]).map(l => ( 
                    <button key={l} onClick={() => setState(p => ({ ...p, language: l }))} className={`text-[8px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded transition-colors ${state.language === l ? 'bg-purple-500 text-white' : 'bg-zinc-900 text-zinc-600'}`}>{l}</button> 
                  ))}
                </div>
                <div className="flex gap-1">
                  {(['RON', 'EUR'] as Currency[]).map(c => ( 
                    <button key={c} onClick={() => setState(p => ({ ...p, currency: c }))} className={`text-[8px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded transition-colors ${state.currency === c ? 'bg-zinc-700 text-white' : 'bg-zinc-900 text-zinc-600'}`}>{c}</button> 
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Configuration Status (Center) */}
          {state.product && (
            <div className="flex-1 flex items-center justify-center lg:px-10">
              <div className="w-full flex items-center gap-4 bg-zinc-900/50 lg:bg-zinc-900/80 px-4 py-2 lg:px-8 lg:py-3 rounded-2xl lg:rounded-[2rem] border border-zinc-800 shadow-xl lg:max-w-2xl">
                 <div className="flex-1 flex flex-col min-w-0">
                    <div className="flex items-center gap-2">
                      <Bike size={12} className="text-purple-500 shrink-0" />
                      <span className="text-[8px] lg:text-[10px] text-zinc-500 font-black uppercase tracking-[0.2em] truncate">Configurație curentă</span>
                    </div>
                    <span className="text-[10px] lg:text-lg font-black text-white italic uppercase tracking-tighter truncate">
                      {state.product.name} {state.selectedYear ? `(${state.selectedYear})` : ''}
                    </span>
                 </div>
                 <div className="w-[1px] h-8 bg-zinc-800" />
                 <div className="flex flex-col items-end shrink-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[8px] lg:text-[10px] text-zinc-500 font-black uppercase tracking-[0.2em]">Preț Total</span>
                      <Zap size={10} className="text-purple-500" />
                    </div>
                    <span className="text-sm lg:text-2xl font-black text-purple-400 italic tracking-tighter">{formatPrice(finalPriceEur)}</span>
                 </div>
              </div>
            </div>
          )}

          {/* Desktop Selectors (No WhatsApp as requested) */}
          <div className="hidden lg:flex items-center gap-6">
            <div className="flex items-center gap-3">
              <Globe size={14} className="text-zinc-500" />
              {(['ro', 'en'] as Language[]).map(l => ( <button key={l} onClick={() => setState(p => ({ ...p, language: l }))} className={`text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded transition-all ${state.language === l ? 'bg-purple-500 text-white' : 'text-zinc-600 hover:text-white'}`}>{l}</button> ))}
            </div>
            <div className="flex items-center gap-3 border-l border-zinc-800 pl-6">
              <Banknote size={14} className="text-zinc-500" />
              {(['RON', 'EUR', 'USD'] as Currency[]).map(c => ( <button key={c} onClick={() => setState(p => ({ ...p, currency: c }))} className={`text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded transition-all ${state.currency === c ? 'bg-zinc-700 text-white' : 'text-zinc-600 hover:text-white'}`}>{c}</button> ))}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 md:px-8 mt-8 md:mt-12 relative z-10">
        <div ref={stepContainerRef} className="mb-12 overflow-x-auto no-scrollbar pb-2 scroll-smooth">
           <div className="flex items-center gap-4 min-w-max px-2">
             {STEPS.map((s, idx) => (
               <React.Fragment key={s}>
                 <div ref={el => { stepRefs.current[idx] = el; }} onClick={() => { if(idx < state.step) setState(p => ({...p, step: idx})) }} className={`flex items-center gap-3 px-5 py-3 rounded-full border-2 transition-all cursor-pointer ${state.step >= idx ? 'border-purple-500 bg-purple-500/10' : 'border-zinc-900 text-zinc-600'}`}>
                    <span className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-black transition-colors ${state.step >= idx ? 'bg-purple-500 text-white' : 'bg-zinc-800 text-zinc-600'}`}>
                      {state.step > idx ? <Check size={12} strokeWidth={4} /> : idx + 1}
                    </span>
                    <span className={`text-[10px] font-black uppercase tracking-widest whitespace-nowrap ${state.step >= idx ? 'text-white' : 'text-zinc-600'}`}>{s}</span>
                 </div>
                 {idx < STEPS.length - 1 && <div className={`w-6 h-[2px] shrink-0 ${state.step > idx ? 'bg-purple-500/50' : 'bg-zinc-900'}`} />}
               </React.Fragment>
             ))}
           </div>
        </div>
        {renderStep()}
      </main>

      <footer className="fixed bottom-0 left-0 right-0 p-8 bg-black/95 backdrop-blur-3xl border-t border-zinc-900 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center gap-6">
          <button onClick={prevStep} disabled={state.step === 0} className={`flex items-center gap-3 px-10 py-6 rounded-2xl font-black italic uppercase tracking-widest text-xs transition-all ${state.step === 0 ? 'opacity-0 invisible' : 'bg-zinc-900 border border-zinc-800 hover:bg-zinc-800'}`}>
            <ChevronLeft size={16} /> Înapoi
          </button>
          {state.step < 6 && (
            <button onClick={nextStep} disabled={(state.step === 0 && !state.category) || (state.step === 1 && !state.brand) || (state.step === 2 && !state.product) || (state.step === 4 && (!state.material || !state.finish))} className="flex-1 max-w-md flex items-center justify-center gap-4 px-16 py-6 rounded-2xl font-black italic uppercase gradient-purple shadow-2xl disabled:opacity-30 text-xl">
              {state.step === 5 ? t.final_step : t.next_step} <ChevronRight className="w-6 h-6" />
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}