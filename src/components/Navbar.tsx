import React, { useState } from 'react';
import { 
  Building2, 
  Sparkles, 
  Languages, 
  ShieldCheck, 
  Calculator, 
  MapPin, 
  FileText, 
  LayoutDashboard, 
  Compass,
  Menu,
  X,
  PhoneCall,
  Landmark,
  Layers,
  ChevronDown
} from 'lucide-react';
import { SupportedLanguage, SUPPORTED_LANGUAGES, TRANSLATIONS } from '../data/translations';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  currentLanguage: SupportedLanguage;
  setCurrentLanguage: (lang: SupportedLanguage) => void;
  isDemoMode: boolean;
  setIsDemoMode: (val: boolean) => void;
  onOpenTransparency: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  currentLanguage,
  setCurrentLanguage,
  isDemoMode,
  setIsDemoMode,
  onOpenTransparency
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'larger'>('normal');
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  const handleFontSizeChange = (size: 'normal' | 'large' | 'larger') => {
    setFontSize(size);
    const root = document.documentElement;
    if (size === 'normal') {
      root.style.fontSize = '16px';
    } else if (size === 'large') {
      root.style.fontSize = '17.5px';
    } else {
      root.style.fontSize = '19px';
    }
  };

  const navItems = [
    { id: 'home', label: t.nav_home, icon: Compass },
    { id: 'wizard', label: t.cta_check_eligibility, icon: Sparkles, highlight: true },
    { id: 'schemes', label: t.nav_schemes, icon: Building2 },
    { id: 'calculator', label: t.nav_calculator, icon: Calculator },
    { id: 'partners', label: t.nav_partners, icon: MapPin },
    { id: 'documents', label: t.nav_documents, icon: FileText },
    { id: 'dashboard', label: t.nav_dashboard, icon: LayoutDashboard },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FDFCF8] border-b border-[#EBE8E0] shadow-sm">
      {/* Top Official Ministry & Hackathon Bar */}
      <div className="bg-[#36453B] text-slate-200 text-xs py-1.5 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          {/* Left: Emblem & Ministry Details */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2 text-slate-200">
              <span className="font-bold text-[#FF9933]">सत्यमेव जयते</span>
              <span className="text-slate-500">|</span>
              <span className="font-medium text-slate-200 hidden sm:inline">Government of India</span>
            </div>
            <span className="text-slate-500 hidden md:inline">|</span>
            <span className="text-slate-300 hidden lg:inline font-normal">
              Ministry of Social Justice &amp; Empowerment (MoSJE)
            </span>
          </div>

          {/* Right: Hackathon Tag, Helpline, Font Controls, Language */}
          <div className="flex items-center space-x-3 text-xs">
            <span className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 font-bold text-[11px] border border-orange-500/40">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse"></span>
              SIH 2026: SIH26092
            </span>

            {/* Helpline */}
            <a 
              href="tel:18001806763" 
              className="hidden md:flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
              title="National Toll Free Helpline"
            >
              <PhoneCall className="w-3 h-3 text-orange-400" />
              <span className="text-[11px]">Toll-Free: 1800-180-6763</span>
            </a>

            {/* Font Size Accessibility Controls */}
            <div className="hidden sm:flex items-center bg-[#07192b] rounded-full border border-slate-700 px-1.5 py-0.5 space-x-1">
              <span className="text-[10px] text-slate-400 px-1">Font:</span>
              <button 
                onClick={() => handleFontSizeChange('normal')} 
                className={`px-1.5 py-0.2 rounded text-[11px] font-bold ${fontSize === 'normal' ? 'bg-orange-500 text-white' : 'text-slate-300 hover:text-white'}`}
                title="Normal Font Size"
              >
                A-
              </button>
              <button 
                onClick={() => handleFontSizeChange('large')} 
                className={`px-1.5 py-0.2 rounded text-[11px] font-bold ${fontSize === 'large' ? 'bg-orange-500 text-white' : 'text-slate-300 hover:text-white'}`}
                title="Large Font Size"
              >
                A
              </button>
              <button 
                onClick={() => handleFontSizeChange('larger')} 
                className={`px-1.5 py-0.2 rounded text-[11px] font-bold ${fontSize === 'larger' ? 'bg-orange-500 text-white' : 'text-slate-300 hover:text-white'}`}
                title="Larger Font Size"
              >
                A+
              </button>
            </div>

            {/* Statutory Audit */}
            <button
              onClick={onOpenTransparency}
              className="text-slate-300 hover:text-orange-400 flex items-center gap-1 transition-colors cursor-pointer text-[11px]"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-orange-400" />
              <span className="hidden xs:inline">Statutory Rules</span>
            </button>

            {/* Demo Simulation Mode Toggle */}
            <button
              onClick={() => setIsDemoMode(!isDemoMode)}
              className={`text-[11px] font-semibold px-2 py-0.5 rounded-full transition-colors cursor-pointer border ${
                isDemoMode ? 'bg-orange-500/20 text-orange-300 border-orange-500/40' : 'bg-blue-500/20 text-blue-300 border-blue-500/40'
              }`}
              title="Toggle between Live Official MoSJE Rules and Demo Simulation Mode"
            >
              {isDemoMode ? 'Demo Mode' : 'Live MoSJE Rules'}
            </button>
          </div>
        </div>
      </div>

          {/* Main Navbar: Crisp White, Subtle Shadow, Dark Navy & Orange Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo & SIH Authority Identity */}
          <div 
            className="flex items-center space-x-3.5 cursor-pointer group"
            onClick={() => setCurrentTab('home')}
          >
            {/* SIH Hackathon & Government Crest Badge */}
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#36453B] to-[#1e2a22] flex items-center justify-center text-white shadow-sm border border-[#EBE8E0] group-hover:scale-105 transition-transform shrink-0 relative overflow-hidden">
              <span className="text-xl" role="img" aria-label="India Flag">🇮🇳</span>
            </div>
            
            <div className="leading-tight">
              <div className="flex items-center space-x-2">
                <span className="text-xl font-serif tracking-tight text-[#36453B] group-hover:text-orange-600 transition-colors">
                  {t.app_title}
                </span>
                <span className="bg-orange-100 text-orange-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-orange-300 tracking-wider uppercase">
                  SIH 2026
                </span>
              </div>
              <p className="text-xs text-[#5A6B5F] font-medium truncate max-w-[210px] sm:max-w-md mt-0.5">
                {t.app_subtitle}
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-2 xl:space-x-4">
            {navItems.filter(item => !item.highlight).map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentTab(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer relative group ${
                    isActive
                      ? 'text-orange-600'
                      : 'text-[#36453B] hover:text-orange-600'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-orange-600' : 'text-slate-400 group-hover:text-orange-600'} transition-colors`} />
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-orange-500 rounded-full"></span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Prominent Rounded Action Button & Language Switcher */}
          <div className="flex items-center space-x-3">
            {/* Prominent Rounded Action Button (Inspired by SIH Login button in screenshot) */}
            <button
              onClick={() => setCurrentTab('wizard')}
              className="hidden sm:flex items-center gap-2 border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white rounded-full px-5 py-2 text-xs font-extrabold uppercase tracking-wider transition-all duration-200 shadow-2xs hover:shadow-md cursor-pointer group"
            >
              <div className="w-5 h-5 rounded-full bg-orange-100 text-orange-600 group-hover:bg-white group-hover:text-orange-600 flex items-center justify-center transition-colors">
                <Sparkles className="w-3 h-3 animate-pulse" />
              </div>
              <span>{t.cta_check_eligibility}</span>
            </button>

            {/* Language Selector */}
            <div className="relative flex items-center">
              <Languages className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 pointer-events-none" />
              <select
                value={currentLanguage}
                aria-label="Select Language"
                onChange={(e) => setCurrentLanguage(e.target.value as SupportedLanguage)}
                className="pl-7 pr-6 py-1.5 text-xs font-bold text-[#36453B] bg-[#FFFDF9] hover:bg-orange-50/50 border border-orange-200 rounded-full focus:outline-none focus:ring-2 focus:ring-orange-500 cursor-pointer appearance-none transition-colors"
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.nativeLabel} ({lang.label})
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3 h-3 text-slate-500 absolute right-2 pointer-events-none" />
            </div>

            {/* Mobile Hamburger Button */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-[#36453B] hover:text-orange-600 hover:bg-orange-50 focus:outline-none cursor-pointer"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-orange-200 px-4 pt-2 pb-6 space-y-2 shadow-xl">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  item.highlight
                    ? 'border-2 border-orange-500 bg-orange-500 text-white font-extrabold shadow-sm'
                    : isActive
                    ? 'bg-orange-50 text-orange-600 font-extrabold border border-orange-300'
                    : 'text-[#36453B] hover:bg-[#FFFDF9] hover:text-orange-600'
                }`}
              >
                <Icon className={`w-4 h-4 ${item.highlight ? 'text-white' : isActive ? 'text-orange-600' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
