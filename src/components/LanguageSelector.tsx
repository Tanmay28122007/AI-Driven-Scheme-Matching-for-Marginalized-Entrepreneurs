import React from 'react';
import { Globe, ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SupportedLanguage } from '../data/translations';

interface LanguageSelectorProps {
  className?: string;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ className = '' }) => {
  const { currentLanguage, setLanguage, languages, t } = useLanguage();

  return (
    <label 
      htmlFor="arthsetu-language-selector"
      className={`relative inline-flex items-center bg-white border border-[#EBE8E0] hover:border-[#CAD6CF] text-[#36453B] rounded-xl text-xs font-semibold px-2.5 py-1.5 sm:py-2 transition-all shadow-xs focus-within:ring-2 focus-within:ring-[#467A63]/30 cursor-pointer shrink-0 ${className}`}
      title={t('select_language', 'Select Language')}
    >
      <Globe className="w-3.5 h-3.5 text-[#556358] shrink-0 pointer-events-none mr-1.5" aria-hidden="true" />
      <select
        id="arthsetu-language-selector"
        aria-label="Select Language"
        value={currentLanguage}
        onChange={(e) => setLanguage(e.target.value as SupportedLanguage)}
        className="bg-transparent border-none text-[#36453B] font-semibold text-xs focus:outline-none cursor-pointer pr-5 appearance-none"
      >
        {languages.map((lang) => (
          <option key={lang.code} value={lang.code} className="bg-white text-[#36453B] font-sans py-1">
            {lang.nativeLabel}
          </option>
        ))}
      </select>
      <ChevronDown className="w-3 h-3 text-[#556358] shrink-0 pointer-events-none absolute right-2" aria-hidden="true" />
    </label>
  );
};
