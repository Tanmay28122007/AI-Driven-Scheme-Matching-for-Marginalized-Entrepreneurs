import React, { useState, useMemo } from 'react';
import { 
  Building2, 
  Search, 
  Filter, 
  ArrowRight, 
  ArrowLeft,
  CheckCircle2, 
  Sparkles, 
  Percent, 
  Clock, 
  Coins, 
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Calculator,
  MapPin,
  Users,
  Award,
  BookOpen,
  X,
  Compass,
  FileCheck,
  Tag
} from 'lucide-react';
import { SchemeDefinition } from '../types';
import { VERIFIED_SCHEMES } from '../data/schemesData';
import { ALL_28_INDIAN_STATES, UNION_TERRITORIES, ALL_STATES_AND_UTS } from '../data/statesData';
import { SupportedLanguage } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';

interface SchemesDirectoryViewProps {
  onSelectSchemeForCalculator: (scheme: SchemeDefinition) => void;
  onSelectSchemeForPartners: (scheme: SchemeDefinition) => void;
  onStartAssessment: () => void;
  currentLanguage?: SupportedLanguage;
  onBack?: () => void;
}

export const SchemesDirectoryView: React.FC<SchemesDirectoryViewProps> = ({
  onSelectSchemeForCalculator,
  onSelectSchemeForPartners,
  onStartAssessment,
  // currentLanguage prop kept for API compatibility but ignored — component reads from shared LanguageContext
  onBack
}) => {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedJurisdiction, setSelectedJurisdiction] = useState<string>('All');
  const [selectedState, setSelectedState] = useState<string>('All');
  const [selectedBeneficiary, setSelectedBeneficiary] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [activeQuickFilter, setActiveQuickFilter] = useState<'all' | 'active' | 'closed' | 'open' | 'state' | 'subtown' | 'subsidies' | 'women'>('all');
  const [selectedSchemeDetail, setSelectedSchemeDetail] = useState<SchemeDefinition | null>(null);

  // All 28 States and Union Territories of India
  const states = [
    'All',
    ...ALL_28_INDIAN_STATES,
    ...UNION_TERRITORIES
  ];

  const filteredSchemes = useMemo(() => {
    return VERIFIED_SCHEMES.filter((scheme) => {
      // Status filtering
      const isSchemeClosed = scheme.isClosed || scheme.operationalStatus === 'CLOSED';
      const isSchemePaused = scheme.operationalStatus === 'TEMPORARILY_PAUSED';
      const isSchemeOpen = !isSchemeClosed && !isSchemePaused;

      // Quick filter tabs
      if (activeQuickFilter === 'active' && !isSchemeOpen) return false;
      if (activeQuickFilter === 'closed' && !isSchemeClosed) return false;
      if (activeQuickFilter === 'open' && !scheme.isOpenToAllCategories) return false;
      if (activeQuickFilter === 'state' && (!scheme.applicableState || scheme.applicableState === 'All')) return false;
      if (activeQuickFilter === 'subtown' && scheme.jurisdictionLevel !== 'town_municipal' && scheme.jurisdictionLevel !== 'district') return false;
      if (activeQuickFilter === 'subsidies' && !scheme.subsidyType) return false;
      if (activeQuickFilter === 'women' && scheme.eligibility.genderPreference !== 'female_only' && scheme.eligibility.genderPreference !== 'female_priority') return false;

      // Dedicated Status dropdown
      if (selectedStatus === 'OPEN' && !isSchemeOpen) return false;
      if (selectedStatus === 'CLOSED' && !isSchemeClosed) return false;
      if (selectedStatus === 'TEMPORARILY_PAUSED' && !isSchemePaused) return false;

      // Jurisdiction filter
      if (selectedJurisdiction !== 'All') {
        if (selectedJurisdiction === 'open' && !scheme.isOpenToAllCategories) return false;
        if (selectedJurisdiction === 'national' && scheme.jurisdictionLevel !== 'national') return false;
        if (selectedJurisdiction === 'state' && scheme.jurisdictionLevel !== 'state') return false;
        if (selectedJurisdiction === 'town_municipal' && scheme.jurisdictionLevel !== 'town_municipal' && scheme.jurisdictionLevel !== 'district') return false;
      }

      // State filter
      if (selectedState !== 'All') {
        if (scheme.applicableState && scheme.applicableState !== 'All' && scheme.applicableState !== selectedState) {
          return false;
        }
      }

      // Beneficiary category filter
      if (selectedBeneficiary !== 'All') {
        if (selectedBeneficiary === 'open' && !scheme.isOpenToAllCategories) return false;
        if (selectedBeneficiary === 'sc' && !scheme.eligibility.allowedCategories.includes('SC')) return false;
        if (selectedBeneficiary === 'st' && !scheme.eligibility.allowedCategories.includes('ST')) return false;
        if (selectedBeneficiary === 'obc' && !scheme.eligibility.allowedCategories.includes('OBC')) return false;
        if (selectedBeneficiary === 'minority' && !scheme.eligibility.allowedCategories.includes('Minority')) return false;
        if (selectedBeneficiary === 'divyang' && !scheme.eligibility.allowedCategories.includes('Divyangjan')) return false;
        if (selectedBeneficiary === 'safai' && !scheme.eligibility.allowedCategories.includes('SafaiKaramchari')) return false;
        if (selectedBeneficiary === 'women' && scheme.eligibility.genderPreference !== 'female_only' && scheme.eligibility.genderPreference !== 'female_priority') return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = scheme.name.toLowerCase().includes(q) || scheme.hindiName.includes(searchQuery);
        const matchDesc = scheme.description.toLowerCase().includes(q) || (scheme.hindiDescription && scheme.hindiDescription.includes(searchQuery));
        const matchAgency = scheme.issuingAgency.toLowerCase().includes(q) || scheme.agencyFullName.toLowerCase().includes(q);
        const matchBadge = scheme.coverageBadge ? scheme.coverageBadge.toLowerCase().includes(q) : false;
        const matchState = scheme.applicableState ? scheme.applicableState.toLowerCase().includes(q) : false;
        const matchDistricts = scheme.applicableDistricts ? scheme.applicableDistricts.some(d => d.toLowerCase().includes(q)) : false;
        const matchStatus = scheme.statusNote ? scheme.statusNote.toLowerCase().includes(q) : false;
        const matchBenefits = scheme.keyBenefits.some(b => b.toLowerCase().includes(q));
        if (!matchName && !matchDesc && !matchAgency && !matchBadge && !matchState && !matchDistricts && !matchStatus && !matchBenefits) {
          return false;
        }
      }

      return true;
    });
  }, [selectedJurisdiction, selectedState, selectedBeneficiary, selectedStatus, activeQuickFilter, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#FFFDF9] via-[#FAF6ED] to-[#F5EFE0] rounded-3xl p-6 sm:p-8 border border-orange-300 shadow-sm relative overflow-hidden">
        <div className="absolute -top-16 -right-16 w-64 h-64 bg-orange-200/40 rounded-full blur-3xl pointer-events-none"></div>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              {onBack && (
                <button
                  onClick={onBack}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white hover:bg-slate-100 text-slate-700 hover:text-slate-900 border border-slate-300 text-xs font-bold shadow-2xs hover:shadow-sm transition-all cursor-pointer"
                  title="Return to previous view"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
              )}
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-100 text-orange-950 border border-orange-300 text-xs font-bold shadow-2xs">
                <Compass className="w-3.5 h-3.5 text-orange-600" />
                <span>{t('label_schemes_dir_badge', 'All-India Verified Government Scheme Database')}</span>
              </div>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0A2540] font-serif">
              {t('label_schemes_dir_title', 'Central, State & Sub-Town Open Government Schemes')}
            </h1>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
              Explore authentic credit, subsidy, and equipment schemes from official government portals (MSME, MoSJE, MoHUA, KVIC, SIDBI, and State Directorates of Industries). Discover open schemes available to all citizens alongside targeted affirmative-action credit.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            {onBack && (
              <button
                onClick={onBack}
                className="px-4 py-3 rounded-2xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs hover:shadow-md"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            )}
            <button
              onClick={onStartAssessment}
              className="px-6 py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md hover:shadow-xl hover:scale-105 active:scale-95 uppercase tracking-wider"
            >
              <Sparkles className="w-4 h-4" />
              <span>{t('label_check_my_match', 'Check My Personalized Match')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quick Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {[
          { id: 'all', label: `${t('sd_quick_all', 'All Schemes')} (${VERIFIED_SCHEMES.length})` },
          { id: 'active', label: '🟢 Active & Open' },
          { id: 'closed', label: '🔴 Closed Schemes' },
          { id: 'open', label: t('sd_quick_open', '🌐 Open to All Citizens') },
          { id: 'state', label: t('sd_quick_state', '🏛️ State & District') },
          { id: 'subtown', label: t('sd_quick_subtown', '🏘️ Sub-Town & Street Vendors') },
          { id: 'subsidies', label: t('sd_quick_subsidies', '💰 15%–50% Subsidies & Grants') },
          { id: 'women', label: t('sd_quick_women', '👩 Women Priority Schemes') }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveQuickFilter(tab.id as any)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
              activeQuickFilter === tab.id
                ? 'bg-[#0A2540] text-white border-[#0A2540] shadow-sm scale-105'
                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {/* Search Box */}
          <div className="relative lg:col-span-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('label_search_schemes', 'Search scheme, trade, state, district...')}
              className="w-full pl-9 pr-3 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-500 focus:outline-none font-medium text-[#0A2540]"
            />
          </div>

          {/* Operational Status Filter */}
          <div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-3 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 bg-white font-semibold text-[#0A2540] focus:ring-2 focus:ring-orange-500 cursor-pointer"
            >
              <option value="All">All Operational Statuses</option>
              <option value="OPEN">🟢 Active / Accepting Applications</option>
              <option value="CLOSED">🔴 Closed / Quota Met</option>
              <option value="TEMPORARILY_PAUSED">🟡 Temporarily Paused</option>
            </select>
          </div>

          {/* Jurisdiction Level Filter */}
          <div>
            <select
              value={selectedJurisdiction}
              onChange={(e) => setSelectedJurisdiction(e.target.value)}
              className="w-full px-3 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 bg-white font-semibold text-[#0A2540] focus:ring-2 focus:ring-orange-500 cursor-pointer"
            >
              <option value="All">{t('sd_jur_all', 'All Jurisdictions')}</option>
              <option value="open">{t('sd_jur_open', 'Open Schemes (All Categories)')}</option>
              <option value="national">{t('sd_jur_national', 'National / Central Portals')}</option>
              <option value="state">{t('sd_jur_state', 'State Government Schemes')}</option>
              <option value="town_municipal">{t('sd_jur_town', 'District, Town & Municipality')}</option>
            </select>
          </div>

          {/* State Scope Filter with All 28 States & UTs */}
          <div>
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="w-full px-3 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 bg-white font-semibold text-[#0A2540] focus:ring-2 focus:ring-orange-500 cursor-pointer"
            >
              <option value="All">{t('sd_all_states_option', 'All 28 States & UTs (Pan-India)')}</option>
              <optgroup label="All 28 States of India">
                {ALL_28_INDIAN_STATES.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </optgroup>
              <optgroup label="Union Territories">
                {UNION_TERRITORIES.map(ut => (
                  <option key={ut} value={ut}>{ut}</option>
                ))}
              </optgroup>
            </select>
          </div>

          {/* Target Group Filter */}
          <div>
            <select
              value={selectedBeneficiary}
              onChange={(e) => setSelectedBeneficiary(e.target.value)}
              className="w-full px-3 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 bg-white font-semibold text-[#0A2540] focus:ring-2 focus:ring-orange-500 cursor-pointer"
            >
              <option value="All">{t('sd_target_all', 'All Social Target Groups')}</option>
              <option value="open">{t('sd_target_open', 'Open Category (General / All)')}</option>
              <option value="women">{t('sd_target_women', 'Women Entrepreneurs')}</option>
              <option value="sc">{t('sd_target_sc', 'Scheduled Caste (SC)')}</option>
              <option value="st">{t('sd_target_st', 'Scheduled Tribe (ST)')}</option>
              <option value="obc">{t('sd_target_obc', 'Backward Classes (OBC/EBC/DNT)')}</option>
              <option value="minority">{t('sd_target_minority', 'Notified Minorities')}</option>
              <option value="divyang">{t('sd_target_divyang', 'Persons with Disabilities (PWD)')}</option>
              <option value="safai">{t('sd_target_safai', 'Safai Karamcharis / Sanitation')}</option>
            </select>
          </div>
        </div>

        {/* Filter Stats */}
        <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
          <span>Showing <strong>{filteredSchemes.length}</strong> {t('sd_showing_count', 'verified government schemes')}</span>
          {(searchQuery || selectedJurisdiction !== 'All' || selectedState !== 'All' || selectedBeneficiary !== 'All' || selectedStatus !== 'All' || activeQuickFilter !== 'all') && (
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedJurisdiction('All');
                setSelectedState('All');
                setSelectedBeneficiary('All');
                setSelectedStatus('All');
                setActiveQuickFilter('all');
              }}
              className="text-orange-600 font-bold hover:underline cursor-pointer"
            >
              {t('sd_reset_filters', 'Reset all filters')}
            </button>
          )}
        </div>
      </div>

      {/* Schemes Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSchemes.map((scheme) => (
          <div
            key={scheme.id}
            className="bg-white rounded-3xl p-6 border border-slate-200 hover:border-orange-500 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
          >
            {/* Top Accent Gradient */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-orange-400 to-amber-500 opacity-80 group-hover:opacity-100"></div>

            <div className="space-y-3.5">
              {/* Badges Row */}
              <div className="flex flex-wrap items-center justify-between gap-1.5 pt-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#0A2540] text-white tracking-wide">
                    {scheme.issuingAgency}
                  </span>

                  {scheme.isOpenToAllCategories ? (
                    <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-300 px-2.5 py-0.5 rounded-full">
                      {t('label_open_to_all', 'Open to All')}
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold text-indigo-800 bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 rounded-full">
                      {t('label_targeted', 'Targeted Concession')}
                    </span>
                  )}
                </div>

                {/* Operational Status Badge */}
                {scheme.isClosed || scheme.operationalStatus === 'CLOSED' ? (
                  <span className="text-[10px] font-bold text-red-700 bg-red-50 border border-red-200 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-600"></span>
                    <span>Closed</span>
                  </span>
                ) : scheme.operationalStatus === 'TEMPORARILY_PAUSED' ? (
                  <span className="text-[10px] font-bold text-amber-800 bg-amber-50 border border-amber-300 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                    <span>Paused</span>
                  </span>
                ) : (
                  <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-300 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span>Active & Open</span>
                  </span>
                )}
              </div>

              {/* Title & Hindi Subtitle */}
              <div>
                <h3 className="text-base font-black text-[#0A2540] group-hover:text-orange-600 transition-colors leading-snug">
                  {scheme.name}
                </h3>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  {scheme.hindiName}
                </p>
              </div>

              {/* Coverage & District Badges */}
              <div className="flex flex-wrap items-center gap-1.5">
                {scheme.coverageBadge && (
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-900 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-xl">
                    <MapPin className="w-3 h-3 text-amber-600 shrink-0" />
                    <span className="truncate">{scheme.coverageBadge}</span>
                  </div>
                )}
                {scheme.applicableDistricts && scheme.applicableDistricts.length > 0 && (
                  <div className="flex items-center gap-1 text-[11px] font-semibold text-sky-800 bg-sky-50 border border-sky-200 px-2.5 py-1 rounded-xl" title={scheme.applicableDistricts.join(', ')}>
                    <Tag className="w-3 h-3 text-sky-600 shrink-0" />
                    <span className="truncate max-w-[210px]">
                      Districts: {scheme.applicableDistricts.slice(0, 2).join(', ')}{scheme.applicableDistricts.length > 2 ? ` +${scheme.applicableDistricts.length - 2}` : ''}
                    </span>
                  </div>
                )}
              </div>

              {/* Status Note or Deadline Banner */}
              {(scheme.isClosed || scheme.operationalStatus === 'CLOSED') ? (
                <div className="text-[11px] font-medium text-red-700 bg-red-50/90 border border-red-200 px-2.5 py-1.5 rounded-xl flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-red-500 shrink-0" />
                  <span className="line-clamp-1">{scheme.statusNote || 'Applications closed for current fiscal quota'}</span>
                </div>
              ) : scheme.operationalStatus === 'TEMPORARILY_PAUSED' ? (
                <div className="text-[11px] font-medium text-amber-800 bg-amber-50/90 border border-amber-200 px-2.5 py-1.5 rounded-xl flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span className="line-clamp-1">{scheme.statusNote || 'Temporarily paused during portal upgrade'}</span>
                </div>
              ) : scheme.applicationDeadline ? (
                <div className="text-[11px] font-medium text-slate-500 flex items-center gap-1 px-1">
                  <Clock className="w-3 h-3 text-slate-400 shrink-0" />
                  <span>Deadline: <strong>{scheme.applicationDeadline}</strong></span>
                </div>
              ) : null}

              {/* Description */}
              <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                {scheme.description}
              </p>

              {/* Specs Box */}
              <div className="pt-2 grid grid-cols-2 gap-2 text-xs">
                <div className="bg-[#FFFDF9] p-2.5 rounded-xl border border-orange-200">
                  <span className="text-[10px] text-slate-500 block uppercase font-medium">{t('sd_max_limit', 'Max Limit')}</span>
                  <strong className="text-[#0A2540] font-black text-xs sm:text-sm">
                    {scheme.financialTerms.maxLoanAmount >= 10000000 
                      ? `₹${(scheme.financialTerms.maxLoanAmount / 10000000).toFixed(1)} Cr`
                      : `₹${(scheme.financialTerms.maxLoanAmount / 100000).toFixed(1)} Lakhs`}
                  </strong>
                </div>
                <div className="bg-[#FFFDF9] p-2.5 rounded-xl border border-orange-200">
                  <span className="text-[10px] text-slate-500 block uppercase font-medium">{t('sd_interest_rate_label', 'Interest Rate')}</span>
                  <strong className="text-orange-600 font-black text-xs sm:text-sm">
                    {scheme.financialTerms.interestRateStandard}% p.a.
                  </strong>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <button
                  onClick={() => setSelectedSchemeDetail(scheme)}
                  className="text-xs font-bold text-slate-700 hover:text-[#0A2540] flex items-center gap-1 cursor-pointer py-1"
                >
                  <BookOpen className="w-3.5 h-3.5 text-slate-500" />
                  <span>{t('label_full_guidelines', 'Full Guidelines')}</span>
                </button>

                <button
                  onClick={() => onSelectSchemeForCalculator(scheme)}
                  className="text-xs font-bold text-slate-700 hover:text-orange-600 flex items-center gap-1 cursor-pointer py-1"
                >
                  <Calculator className="w-3.5 h-3.5 text-orange-500" />
                  <span>{t('label_simulate_emi', 'Simulate EMI')}</span>
                </button>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-50">
                <a
                  href={scheme.officialSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1"
                >
                  <span>{t('label_official_portal', 'Official Portal')}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                <button
                  onClick={() => onSelectSchemeForPartners(scheme)}
                  className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-0.5 cursor-pointer"
                >
                  <span>{t('label_find_partners_btn', 'Find Partners')}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Scheme Detail Modal */}
      {selectedSchemeDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-slate-200">
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-200 bg-[#FFFDF9] flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#0A2540] text-white">
                    {selectedSchemeDetail.issuingAgency}
                  </span>
                  {selectedSchemeDetail.coverageBadge && (
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
                      {selectedSchemeDetail.coverageBadge}
                    </span>
                  )}
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-[#0A2540] font-serif">
                  {selectedSchemeDetail.name}
                </h2>
                <p className="text-xs text-slate-500 font-medium">
                  {selectedSchemeDetail.hindiName} • {selectedSchemeDetail.agencyFullName}
                </p>
              </div>

              <button
                onClick={() => setSelectedSchemeDetail(null)}
                className="p-2 rounded-full hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-6 overflow-y-auto space-y-6 text-sm text-slate-700">
              {/* Live Operational Status & Geographic Reach Panel */}
              <div className={`p-4 rounded-2xl border ${
                selectedSchemeDetail.isClosed || selectedSchemeDetail.operationalStatus === 'CLOSED'
                  ? 'bg-red-50/70 border-red-200 text-red-950'
                  : selectedSchemeDetail.operationalStatus === 'TEMPORARILY_PAUSED'
                  ? 'bg-amber-50/70 border-amber-200 text-amber-950'
                  : 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
              }`}>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider">Operational Status:</span>
                    <span className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full ${
                      selectedSchemeDetail.isClosed || selectedSchemeDetail.operationalStatus === 'CLOSED'
                        ? 'bg-red-200 text-red-900'
                        : selectedSchemeDetail.operationalStatus === 'TEMPORARILY_PAUSED'
                        ? 'bg-amber-200 text-amber-900'
                        : 'bg-emerald-200 text-emerald-900'
                    }`}>
                      {selectedSchemeDetail.isClosed || selectedSchemeDetail.operationalStatus === 'CLOSED'
                        ? '🔴 CLOSED FOR APPLICATIONS'
                        : selectedSchemeDetail.operationalStatus === 'TEMPORARILY_PAUSED'
                        ? '🟡 TEMPORARILY PAUSED'
                        : '🟢 ACTIVE & ACCEPTING APPLICATIONS'}
                    </span>
                  </div>
                  {selectedSchemeDetail.applicationDeadline && (
                    <span className="text-xs font-semibold text-slate-600">
                      Application Deadline: <strong>{selectedSchemeDetail.applicationDeadline}</strong>
                    </span>
                  )}
                </div>

                {selectedSchemeDetail.statusNote && (
                  <p className="text-xs font-medium leading-relaxed mb-2">
                    <strong>Official Status Note:</strong> {selectedSchemeDetail.statusNote}
                    {selectedSchemeDetail.hindiStatusNote && (
                      <span className="block text-slate-600 italic mt-0.5">{selectedSchemeDetail.hindiStatusNote}</span>
                    )}
                  </p>
                )}

                {selectedSchemeDetail.applicableDistricts && selectedSchemeDetail.applicableDistricts.length > 0 && (
                  <div className="pt-2 border-t border-slate-200/60 mt-2 text-xs">
                    <span className="font-bold block mb-1">Applicable Districts ({selectedSchemeDetail.applicableDistricts.length}):</span>
                    <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
                      {selectedSchemeDetail.applicableDistricts.map(d => (
                        <span key={d} className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 font-medium text-[11px]">
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Description */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Official Description</h4>
                <p className="leading-relaxed text-slate-800 font-medium">
                  {selectedSchemeDetail.description}
                </p>
                <p className="leading-relaxed text-slate-600 text-xs mt-1 italic">
                  {selectedSchemeDetail.hindiDescription}
                </p>
              </div>

              {/* Key Benefits */}
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-900 mb-2 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Key Benefits & Subsidies
                </h4>
                <ul className="space-y-1.5 text-xs text-emerald-950 font-medium">
                  {selectedSchemeDetail.keyBenefits.map((b, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-emerald-600 font-bold">•</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Financial Terms Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-500 block uppercase font-bold">Standard Interest</span>
                  <strong className="text-slate-900 text-sm">{selectedSchemeDetail.financialTerms.interestRateStandard}% p.a.</strong>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-500 block uppercase font-bold">Women Concession</span>
                  <strong className="text-orange-600 text-sm">{selectedSchemeDetail.financialTerms.interestRateConcessionalWomen}% p.a.</strong>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-500 block uppercase font-bold">Max Loan Amount</span>
                  <strong className="text-slate-900 text-sm">₹{(selectedSchemeDetail.financialTerms.maxLoanAmount / 100000).toFixed(1)}L</strong>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-500 block uppercase font-bold">Max Tenure</span>
                  <strong className="text-slate-900 text-sm">{selectedSchemeDetail.financialTerms.maxTenureYears} Years</strong>
                </div>
              </div>

              {/* Eligibility Guidelines */}
              <div className="space-y-2 border-t border-slate-100 pt-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Eligibility Criteria</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-slate-500 block font-medium">Eligible Categories:</span>
                    <strong className="text-slate-800">{selectedSchemeDetail.eligibility.allowedCategories.join(', ')}</strong>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-slate-500 block font-medium">Income Ceiling:</span>
                    <strong className="text-slate-800">
                      {selectedSchemeDetail.eligibility.maxAnnualFamilyIncome 
                        ? `Up to ₹${selectedSchemeDetail.eligibility.maxAnnualFamilyIncome.toLocaleString('en-IN')}/yr` 
                        : 'No restrictive income ceiling'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-slate-500 block font-medium">Age Limit:</span>
                    <strong className="text-slate-800">{selectedSchemeDetail.eligibility.minAge} to {selectedSchemeDetail.eligibility.maxAge} Years</strong>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-slate-500 block font-medium">Promoter Contribution:</span>
                    <strong className="text-slate-800">{selectedSchemeDetail.eligibility.promoterContributionMinPct}% only</strong>
                  </div>
                </div>
              </div>

              {/* Document Checklist */}
              <div className="space-y-2 border-t border-slate-100 pt-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Required Document Checklist</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {selectedSchemeDetail.requiredDocuments.map((doc) => (
                    <div key={doc.id} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2">
                      <FileCheck className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-slate-800 block">{doc.name}</span>
                        <span className="text-slate-500 text-[11px]">{doc.description}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Official Pathway & Source Reference */}
              <div className="bg-[#FFFDF9] border border-orange-200 rounded-2xl p-4 text-xs space-y-1">
                <div className="font-bold text-[#0A2540]">Application Pathway:</div>
                <p className="text-slate-600">{selectedSchemeDetail.applicationPathway}</p>
                <div className="text-[11px] text-slate-500 pt-1">
                  <strong>Gazette / Program Notification:</strong> {selectedSchemeDetail.gazetteNotificationRef}
                </div>
              </div>
            </div>

            {/* Modal Footer Actions */}
            <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
              <button
                onClick={() => {
                  const s = selectedSchemeDetail;
                  setSelectedSchemeDetail(null);
                  onSelectSchemeForCalculator(s);
                }}
                className="px-4 py-2.5 rounded-xl border border-slate-300 hover:border-slate-400 bg-white font-bold text-xs text-slate-700 flex items-center gap-1.5 cursor-pointer shadow-2xs"
              >
                <Calculator className="w-4 h-4 text-orange-500" />
                <span>Simulate EMI</span>
              </button>

              <a
                href={selectedSchemeDetail.officialSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-md hover:shadow-xl cursor-pointer"
              >
                <span>Proceed to Official Govt Portal</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
