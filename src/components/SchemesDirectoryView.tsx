import React, { useState, useMemo } from 'react';
import { 
  Building2, 
  Search, 
  Filter, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  Percent, 
  Clock, 
  Coins, 
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Calculator
} from 'lucide-react';
import { SchemeDefinition } from '../types';
import { VERIFIED_SCHEMES } from '../data/schemesData';
import { SupportedLanguage, TRANSLATIONS } from '../data/translations';

interface SchemesDirectoryViewProps {
  onSelectSchemeForCalculator: (scheme: SchemeDefinition) => void;
  onSelectSchemeForPartners: (scheme: SchemeDefinition) => void;
  onStartAssessment: () => void;
  currentLanguage: SupportedLanguage;
}

export const SchemesDirectoryView: React.FC<SchemesDirectoryViewProps> = ({
  onSelectSchemeForCalculator,
  onSelectSchemeForPartners,
  onStartAssessment,
  currentLanguage
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedAgency, setSelectedAgency] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedSchemeDetail, setSelectedSchemeDetail] = useState<SchemeDefinition | null>(null);

  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  const agencies = ['All', 'NSFDC', 'NBCFDC', 'NSKFDC', 'NMDFC', 'SIDBI', 'MUDRA'];
  const categories = ['All', 'term_loan', 'micro_credit', 'education_loan', 'women_empowerment', 'sanitation_tech', 'stand_up'];

  const filteredSchemes = useMemo(() => {
    return VERIFIED_SCHEMES.filter((scheme) => {
      const matchAgency = selectedAgency === 'All' || scheme.issuingAgency === selectedAgency;
      const matchCategory = selectedCategory === 'All' || scheme.schemeType === selectedCategory;
      const matchQuery = !searchQuery.trim() ||
        scheme.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        scheme.hindiName.includes(searchQuery) ||
        scheme.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        scheme.agencyFullName.toLowerCase().includes(searchQuery.toLowerCase());

      return matchAgency && matchCategory && matchQuery;
    });
  }, [selectedAgency, selectedCategory, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="bg-[#FFFDF9] rounded-3xl p-6 sm:p-8 border border-orange-300 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-100 text-orange-900 border border-orange-300 text-xs font-bold">
              <Building2 className="w-3.5 h-3.5 text-orange-600" />
              <span>MoSJE Verified Statutory Knowledge Base</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0A2540]">
              Government Concessional Loan Schemes Directory
            </h1>
            <p className="text-xs sm:text-sm text-slate-700">
              Explore authentic credit schemes offered by Apex Corporations under the Ministry of Social Justice &amp; Empowerment.
            </p>
          </div>

          <button
            onClick={onStartAssessment}
            className="px-5 py-2.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer shrink-0 shadow-md uppercase tracking-wider"
          >
            <Sparkles className="w-4 h-4" />
            <span>Check My Match Score</span>
          </button>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Search Box */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search scheme name, purpose, keyword..."
              className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-500 focus:outline-none font-medium text-[#0A2540]"
            />
          </div>

          {/* Agency Filter */}
          <div>
            <select
              value={selectedAgency}
              onChange={(e) => setSelectedAgency(e.target.value)}
              className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 bg-white font-semibold text-[#0A2540] focus:ring-2 focus:ring-orange-500 cursor-pointer"
            >
              {agencies.map((a) => (
                <option key={a} value={a}>{a === 'All' ? 'All Apex Corporations' : a}</option>
              ))}
            </select>
          </div>

          {/* Category Filter */}
          <div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 bg-white font-semibold text-[#0A2540] focus:ring-2 focus:ring-orange-500 cursor-pointer"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c === 'All' 
                    ? 'All Scheme Categories' 
                    : c === 'term_loan' 
                    ? 'Term Loans (Capital / Machinery)' 
                    : c === 'micro_credit' 
                    ? 'Micro Finance & Small Units' 
                    : c === 'education_loan' 
                    ? 'Education & Skill Loans' 
                    : c === 'women_empowerment' 
                    ? 'Women Concessional Schemes' 
                    : c === 'sanitation_tech' 
                    ? 'Sanitation Mechanization' 
                    : 'Stand-Up India (Greenfield)'}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Schemes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSchemes.map((scheme) => (
          <div
            key={scheme.id}
            className="bg-white rounded-3xl p-6 border border-slate-200 hover:border-orange-500 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#0A2540] text-white">
                  {scheme.issuingAgency}
                </span>
                <span className="text-xs font-bold text-orange-600 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
                  {scheme.financialTerms.interestRateStandard}% p.a.
                </span>
              </div>

              <div>
                <h3 className="text-base font-black text-[#0A2540]">
                  {scheme.name}
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  {scheme.hindiName}
                </p>
              </div>

              <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                {scheme.description}
              </p>

              {/* Specs */}
              <div className="pt-2 grid grid-cols-2 gap-2 text-xs">
                <div className="bg-[#FFFDF9] p-2.5 rounded-xl border border-orange-200">
                  <span className="text-[10px] text-slate-500 block uppercase font-medium">Max Loan</span>
                  <strong className="text-[#0A2540] font-black">
                    ₹{(scheme.financialTerms.maxLoanAmount / 100000).toFixed(1)} Lakhs
                  </strong>
                </div>
                <div className="bg-[#FFFDF9] p-2.5 rounded-xl border border-orange-200">
                  <span className="text-[10px] text-slate-500 block uppercase font-medium">Women Rate</span>
                  <strong className="text-orange-600 font-black">
                    {scheme.financialTerms.interestRateConcessionalWomen}% p.a.
                  </strong>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
              <button
                onClick={() => onSelectSchemeForCalculator(scheme)}
                className="text-xs font-bold text-slate-700 hover:text-orange-600 flex items-center gap-1 cursor-pointer"
              >
                <Calculator className="w-3.5 h-3.5 text-slate-500" />
                <span>Simulate EMI</span>
              </button>

              <button
                onClick={() => onSelectSchemeForPartners(scheme)}
                className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1 cursor-pointer"
              >
                <span>Find Channel Partner</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
