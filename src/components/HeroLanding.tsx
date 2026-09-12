import React from 'react';
import { Users, Landmark } from 'lucide-react';
import { SupportedLanguage } from '../data/translations';

interface HeroLandingProps {
  onStartAssessment: () => void;
  onExploreSchemes: () => void;
  onOpenCalculator: () => void;
  onOpenPartners: () => void;
  onOpenTransparency: () => void;
  currentLanguage: SupportedLanguage;
  setCurrentLanguage: (lang: SupportedLanguage) => void;
}

export const HeroLanding: React.FC<HeroLandingProps> = ({
  onStartAssessment,
  onExploreSchemes,
  currentLanguage,
  setCurrentLanguage
}) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-32px)] pt-12 pb-24 px-4 relative w-full overflow-hidden">
      
      {/* Background blobs / shapes to make it a bit more dynamic but subtle */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#F4F7F4] rounded-full blur-3xl opacity-60 pointer-events-none -z-10"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#F5F2EC] rounded-full blur-3xl opacity-60 pointer-events-none -z-10"></div>

      {/* Language Selector */}
      <div className="absolute top-6 right-6 z-20">
        <select
          value={currentLanguage}
          onChange={(e) => setCurrentLanguage(e.target.value as SupportedLanguage)}
          className="appearance-none bg-white border border-[#EBE8E0] text-[#36453B] font-medium py-2 px-6 rounded-full shadow-sm hover:shadow-md transition-shadow cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-500"
        >
          <option value="en">English</option>
          <option value="hi">हिंदी (Hindi)</option>
          <option value="mr">मराठी (Marathi)</option>
          <option value="ta">தமிழ் (Tamil)</option>
          <option value="te">తెలుగు (Telugu)</option>
          <option value="bn">বাংলা (Bengali)</option>
        </select>
      </div>

      {/* Center Logo */}
      <div className="relative w-40 h-40 flex items-center justify-center mb-10 mt-10">
        {/* Decorative dots floating around logo */}
        <div className="absolute top-2 left-6 w-2 h-2 bg-[#E5E9E5] rounded-full"></div>
        <div className="absolute top-10 right-4 w-3 h-3 bg-[#E5E9E5] rounded-full"></div>
        <div className="absolute bottom-6 left-2 w-2 h-2 bg-[#E5E9E5] rounded-full"></div>
        <div className="absolute bottom-4 right-8 w-3 h-3 bg-[#E5E9E5] rounded-full"></div>
        
        {/* Blur ring */}
        <div className="absolute inset-2 bg-[#36453B]/5 rounded-full blur-xl"></div>
        
        {/* Main circle */}
        <div className="w-28 h-28 bg-[#314032] rounded-full flex items-center justify-center shadow-2xl relative z-10 border-[6px] border-[#FDFCF8]">
          <span className="text-4xl" role="img" aria-label="India Flag">🇮🇳</span>
        </div>
      </div>

      {/* Headings */}
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#36453B] font-medium tracking-tight text-center mb-5">
        ArthSetu Financial OS
      </h1>
      <p className="text-[#5A6B5F] text-lg md:text-xl text-center max-w-2xl mx-auto mb-16 font-medium">
        Welcome to the MoSJE Digital Assistant. Please select your role or path to continue.
      </p>

      {/* Role Selection Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl px-2">
        {/* Applicant Card */}
        <button
          onClick={onStartAssessment}
          className="relative bg-white rounded-[2rem] border border-[#EBE8E0] p-10 overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 group text-left hover:-translate-y-1"
        >
          {/* Decorative top right corner */}
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#F4F7F4] rounded-full opacity-60 group-hover:scale-110 transition-transform duration-500 pointer-events-none"></div>
          
          <div className="w-16 h-16 rounded-2xl bg-[#F5F2EC] flex items-center justify-center mb-8 relative z-10">
            <Users className="w-8 h-8 text-[#36453B]" />
          </div>

          <h2 className="text-3xl font-serif text-[#36453B] mb-4 relative z-10">Applicant</h2>
          <p className="text-[#5A6B5F] text-lg leading-relaxed relative z-10">
            Access live eligibility assessment, discover concessional loan schemes, and check your matching profile.
          </p>
        </button>

        {/* Directory Card */}
        <button
          onClick={onExploreSchemes}
          className="relative bg-white rounded-[2rem] border border-[#EBE8E0] p-10 overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 group text-left hover:-translate-y-1"
        >
          {/* Decorative top right corner */}
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#F4F7F4] rounded-full opacity-60 group-hover:scale-110 transition-transform duration-500 pointer-events-none"></div>
          
          <div className="w-16 h-16 rounded-2xl bg-[#F5F2EC] flex items-center justify-center mb-8 relative z-10">
            <Landmark className="w-8 h-8 text-[#36453B]" />
          </div>

          <h2 className="text-3xl font-serif text-[#36453B] mb-4 relative z-10">Tools & Directory</h2>
          <p className="text-[#5A6B5F] text-lg leading-relaxed relative z-10">
            Explore verified statutory schemes, simulate EMI calculations, and locate channel partners.
          </p>
        </button>
      </div>

    </div>
  );
};
