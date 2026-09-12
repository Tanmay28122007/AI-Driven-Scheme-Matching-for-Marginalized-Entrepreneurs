import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Building2, CheckCircle2, Factory, TrendingUp, AlertCircle, FileText, Info, X, Leaf, Users, Lightbulb, Shield, Edit, Search, Landmark, Sparkles, MessageSquare, ExternalLink, MapPin, Bell, PhoneCall } from 'lucide-react';
import type { ApplicantFormData } from './ApplicantOnboarding';
import { getRecommendedSchemes, governmentSchemes } from '../data/schemes';
import { getTimeGreeting, getApplicantFirstName } from '../utils/greetingHelper';
import { useLanguage } from '../context/LanguageContext';
import { SupportedLanguage } from '../data/translations';

interface SchemeRecommendationsProps {
  applicantData: ApplicantFormData;
  onBack: () => void;
  onEditProfile: () => void;
  onOpenFinanceLounge?: () => void;
  onExploreDirectory?: () => void;
  onOpenPartners?: (scheme?: any) => void;
  onOpenNotifications?: () => void;
  unreadNotificationsCount?: number;
  onOpenEmergencyContacts?: () => void;
  currentLanguage?: SupportedLanguage;
}

const IconMap: Record<string, React.ReactNode> = {
  'factory': <Factory className="w-6 h-6 text-[#467A63]" />,
  'trending': <TrendingUp className="w-6 h-6 text-[#E87A3E]" />,
  'building': <Building2 className="w-6 h-6 text-[#36453B]" />,
  'check': <CheckCircle2 className="w-6 h-6 text-[#467A63]" />,
  'file': <FileText className="w-6 h-6 text-[#36453B]" />,
  'leaf': <Leaf className="w-6 h-6 text-[#467A63]" />,
  'users': <Users className="w-6 h-6 text-[#E87A3E]" />,
  'lightbulb': <Lightbulb className="w-6 h-6 text-[#A85832]" />,
  'shield': <Shield className="w-6 h-6 text-[#36453B]" />
};

export const SchemeRecommendations: React.FC<SchemeRecommendationsProps> = ({
  applicantData,
  onBack,
  onEditProfile,
  onOpenFinanceLounge,
  onExploreDirectory,
  onOpenPartners,
  onOpenNotifications,
  unreadNotificationsCount = 0,
  onOpenEmergencyContacts
}) => {
  const { t } = useLanguage();
  const [selectedScheme, setSelectedScheme] = useState<any | null>(null);
  const [activeTab, setActiveTab] = useState<'recommendations' | 'search'>('recommendations');
  const [recommendationFilter, setRecommendationFilter] = useState<'all' | 'active' | 'open' | 'state' | 'subtown' | 'subsidy' | 'closed'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const timeGreeting = getTimeGreeting();
  const applicantName = getApplicantFirstName(applicantData);

  const recommendations = getRecommendedSchemes(applicantData);

  const filteredRecommendations = recommendations.filter(scheme => {
    const isClosed = scheme.isClosed || scheme.operationalStatus === 'CLOSED';
    if (recommendationFilter === 'active') return !isClosed && scheme.operationalStatus !== 'TEMPORARILY_PAUSED';
    if (recommendationFilter === 'closed') return isClosed;
    if (recommendationFilter === 'open') return scheme.isOpenToAllCategories;
    if (recommendationFilter === 'state') return scheme.jurisdictionLevel === 'state' || scheme.jurisdictionLevel === 'district';
    if (recommendationFilter === 'subtown') return scheme.jurisdictionLevel === 'town_municipal' || scheme.id.includes('svanidhi') || scheme.id.includes('nulm');
    if (recommendationFilter === 'subsidy') return Boolean(scheme.subsidyDetails && scheme.subsidyDetails.length > 0);
    return true;
  });

  const searchResults = governmentSchemes.filter(scheme =>
    scheme.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    scheme.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    scheme.ministry.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (scheme.applicableState && scheme.applicableState.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (scheme.coverageBadge && scheme.coverageBadge.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (scheme.applicableDistricts && scheme.applicableDistricts.some((d: string) => d.toLowerCase().includes(searchQuery.toLowerCase()))) ||
    (scheme.statusNote && scheme.statusNote.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="flex-1 w-full max-w-5xl mx-auto px-4 py-12">
      <div className="mb-10">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-[#5A6B5F] hover:text-[#36453B] px-3 py-1.5 rounded-lg hover:bg-white border border-transparent hover:border-[#EBE8E0] hover:shadow-sm font-bold text-xs uppercase tracking-wider mb-6 transition-all duration-200 cursor-pointer group active:scale-95"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> {t('btn_back', 'Back to Dashboard')}
        </button>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-3">
          <div>
            <h2 className="text-2xl sm:text-3xl font-serif text-[#36453B] font-bold tracking-tight">
              {t('nav_schemes', 'Government Schemes')}
            </h2>
            <p className="text-xs font-semibold text-[#467A63] mt-1 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#467A63] animate-pulse"></span>
              Verified Database: 1,000+ Central Open, Apex Concessional & State/District Programs
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {onExploreDirectory && (
              <button
                onClick={onExploreDirectory}
                className="flex items-center gap-2 px-3.5 py-2 bg-white border border-[#36453B] text-[#36453B] hover:bg-[#36453B] hover:text-white rounded-xl text-sm font-bold transition-all duration-200 hover:scale-105 shadow-xs cursor-pointer active:scale-95"
                title="Browse all 1,000+ schemes across India"
              >
                <Search className="w-4 h-4" /> {t('all_india_btn', 'All-India Directory')}
              </button>
            )}
            {onOpenPartners && (
              <button
                type="button"
                onClick={() => onOpenPartners(recommendations[0])}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-[#EBE8E0] hover:border-[#E87A3E] text-[#36453B] hover:text-[#E87A3E] rounded-xl text-sm font-bold transition-all duration-200 hover:scale-105 hover:-translate-y-0.5 shadow-sm hover:shadow-md cursor-pointer active:scale-95"
                title="Locate Channel Partners and bank branches on the interactive geographic map"
              >
                <MapPin className="w-4 h-4 text-[#E87A3E]" /> {t('nav_partner_map', 'Partner Map')}
              </button>
            )}
            {onOpenFinanceLounge && (
              <button
                onClick={onOpenFinanceLounge}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#276749] to-[#1E4D37] hover:from-[#317D59] hover:to-[#276749] text-white rounded-xl text-sm font-bold transition-all duration-200 hover:scale-105 hover:-translate-y-0.5 shadow-sm hover:shadow-lg hover:shadow-[#276749]/25 cursor-pointer active:scale-95"
                title="Calculate project funding gap, startup bank loans, and interest savings"
              >
                <Landmark className="w-4 h-4" /> {t('nav_finance_lounge', 'Finance Lounge')}
              </button>
            )}
            {onOpenEmergencyContacts && (
              <button
                type="button"
                onClick={onOpenEmergencyContacts}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-[#EBE8E0] hover:border-[#467A63] text-[#36453B] hover:text-[#467A63] rounded-xl text-sm font-bold transition-all duration-200 hover:scale-105 hover:-translate-y-0.5 shadow-sm hover:shadow-md cursor-pointer active:scale-95"
                title={t('emergency_title', 'Emergency Contacts & Grievance Directory')}
              >
                <PhoneCall className="w-4 h-4 text-[#467A63]" /> {t('nav_emergency_contacts', 'Emergency Contacts')}
              </button>
            )}
            <button
              onClick={onEditProfile}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-[#EBE8E0] hover:border-[#36453B] rounded-xl text-sm font-bold text-[#36453B] hover:bg-[#36453B] hover:text-white transition-all duration-200 hover:scale-105 hover:-translate-y-0.5 shadow-sm hover:shadow-md cursor-pointer active:scale-95"
            >
              <Edit className="w-4 h-4" /> {t('btn_edit_profile', 'Edit Profile')}
            </button>
          </div>
        </div>

        <p className="text-[#5A6B5F] text-sm sm:text-base mb-6 leading-relaxed">
          {t('app_welcome_prefix', 'Welcome')}, <strong>{applicantName}</strong>! Based on your profile as an <strong>{applicantData.applicantCategory}</strong> applicant seeking <strong>₹{parseInt(applicantData.loanAmountRequired || '0').toLocaleString('en-IN')}</strong> for <strong>{applicantData.businessType}</strong> {applicantData.locationState ? `in ${applicantData.locationState}` : ''}, here are your best matches.
        </p>

        {unreadNotificationsCount > 0 && onOpenNotifications && (
          <div className="mb-4 bg-gradient-to-r from-[#FFFDF9] via-[#FAF6ED] to-[#FFF5E6] border border-orange-300 hover:border-orange-400 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs transition-all duration-300 group">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#E87A3E] text-white flex items-center justify-center shrink-0 shadow-xs group-hover:scale-110 group-hover:shadow-md transition-all duration-200">
                <Bell className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-[#0A2540] text-sm sm:text-base flex items-center gap-2">
                  <span>{t('app_official_notice', 'Official Government & Scheme Notice')}</span>
                  <span className="text-[10px] bg-orange-100 text-orange-900 border border-orange-200 px-2 py-0.5 rounded-full font-bold uppercase">
                    {unreadNotificationsCount} {t('app_new_alerts', 'New Alert')}{unreadNotificationsCount > 1 ? 's' : ''}
                  </span>
                </div>
                <div className="text-xs text-slate-600">
                  New official updates or verification notices pushed by Central Administration for your profile.
                </div>
              </div>
            </div>
            <button
              onClick={onOpenNotifications}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#E87A3E] hover:bg-[#D46930] text-white text-xs font-bold rounded-xl shadow-xs hover:shadow-lg transition-all duration-200 hover:scale-105 hover:-translate-y-0.5 active:scale-95 shrink-0 cursor-pointer"
            >
              <span>View Notice Inbox</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        )}

        {onOpenFinanceLounge && (
          <div className="bg-gradient-to-r from-[#F0FDF4] via-[#DCFCE7] to-[#E8F7EE] border border-[#86EFAC] hover:border-[#22C55E] hover:shadow-xl hover:-translate-y-1 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs transition-all duration-300 group">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#276749] text-white flex items-center justify-center shrink-0 shadow-xs group-hover:scale-110 group-hover:shadow-md transition-all duration-200">
                <Landmark className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-[#14532D] text-sm sm:base flex items-center gap-2">
                  <span>{t('app_finance_lounge_banner', 'Applicant Finance Lounge & Loan Calculator')}</span>
                  <span className="text-[10px] bg-[#BBF7D0] text-[#14532D] px-2 py-0.5 rounded-full font-bold uppercase">Applicant Access</span>
                </div>
                <div className="text-xs text-[#166534]">
                  {t('app_finance_lounge_desc', 'Evaluate project budget, calculate your capital shortfall, and compare commercial bank startup rates with 4%–6% concessional MoSJE credit.')}
                </div>
              </div>
            </div>
            <button
              onClick={onOpenFinanceLounge}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#276749] hover:bg-[#1E4D37] text-white text-xs font-bold rounded-xl shadow-xs hover:shadow-lg transition-all duration-200 hover:scale-105 hover:-translate-y-0.5 active:scale-95 shrink-0 cursor-pointer"
            >
              <span>{t('app_open_lounge_btn', 'Open Finance Lounge')}</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2 sm:gap-3 p-1.5 bg-[#F2EFE9] rounded-2xl border border-[#E2DDD3] w-fit shadow-xs">
          <button
            onClick={() => setActiveTab('recommendations')}
            className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm tracking-wide transition-all duration-200 cursor-pointer active:scale-95 ${activeTab === 'recommendations'
              ? 'bg-[#36453B] text-white shadow-md hover:bg-[#28352D] hover:shadow-xl hover:scale-105 hover:-translate-y-0.5'
              : 'text-[#5A6B5F] hover:text-[#36453B] hover:bg-white hover:shadow-md hover:scale-105 hover:-translate-y-0.5'
              }`}
          >
            <Sparkles className={`w-4 h-4 transition-transform duration-200 ${activeTab === 'recommendations' ? 'text-[#E87A3E]' : 'text-[#7A877E]'}`} />
            <span>{t('app_matches_count', 'Your Matches')} ({recommendations.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('search')}
            className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm tracking-wide transition-all duration-200 cursor-pointer active:scale-95 ${activeTab === 'search'
              ? 'bg-[#36453B] text-white shadow-md hover:bg-[#28352D] hover:shadow-xl hover:scale-105 hover:-translate-y-0.5'
              : 'text-[#5A6B5F] hover:text-[#36453B] hover:bg-white hover:shadow-md hover:scale-105 hover:-translate-y-0.5'
              }`}
          >
            <Search className={`w-4 h-4 transition-transform duration-200 ${activeTab === 'search' ? 'text-[#E87A3E]' : 'text-[#7A877E]'}`} />
            <span>{t('app_search_all', 'Search All Schemes')} ({governmentSchemes.length})</span>
          </button>
        </div>

        {onExploreDirectory && (
          <button
            onClick={onExploreDirectory}
            className="text-xs font-bold text-[#E87A3E] hover:underline flex items-center gap-1 cursor-pointer self-start sm:self-center"
          >
            <span>{t('app_view_full_directory', 'View Full Schemes Directory')}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {activeTab === 'recommendations' && (
        /* Sub-filter chips for personalized recommendations */
        <div className="flex flex-wrap items-center gap-2 mb-6 p-3 bg-white rounded-2xl border border-[#EBE8E0] shadow-xs">
          <span className="text-xs font-bold text-[#5A6B5F] mr-1">Filter Matches:</span>
          {[
            { id: 'all', label: `All Matches (${recommendations.length})` },
            { id: 'active', label: `🟢 Active Only (${recommendations.filter(s => !s.isClosed && s.operationalStatus !== 'CLOSED').length})` },
            { id: 'open', label: `Open to All (${recommendations.filter(s => s.isOpenToAllCategories).length})` },
            { id: 'state', label: `State & District (${recommendations.filter(s => s.jurisdictionLevel === 'state' || s.jurisdictionLevel === 'district').length})` },
            { id: 'subtown', label: `Town & Vendors (${recommendations.filter(s => s.jurisdictionLevel === 'town_municipal' || s.id.includes('svanidhi') || s.id.includes('nulm')).length})` },
            { id: 'subsidy', label: `Subsidies & Grants (${recommendations.filter(s => Boolean(s.subsidyDetails && s.subsidyDetails.length > 0)).length})` },
            { id: 'closed', label: `🔴 Closed (${recommendations.filter(s => s.isClosed || s.operationalStatus === 'CLOSED').length})` }
          ].map(chip => (
            <button
              key={chip.id}
              onClick={() => setRecommendationFilter(chip.id as any)}
              className={`text-xs px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer border active:scale-95 ${recommendationFilter === chip.id
                ? 'bg-[#36453B] text-white border-[#36453B] shadow-xs'
                : 'bg-[#FAF9F6] text-[#5A6B5F] border-[#EBE8E0] hover:border-[#36453B] hover:text-[#36453B]'
                }`}
            >
              {chip.label}
            </button>
          ))}
        </div>
      )}

      {activeTab === 'search' && (
        <div className="space-y-5 mb-8">
          {/* Personalized Greeting Card on Need More Help */}
          <div className="bg-gradient-to-r from-[#FAF8F5] via-[#F5EFE6] to-[#EFE7D8] border border-[#DDD3C1] hover:border-[#E87A3E]/40 rounded-3xl p-6 shadow-xs hover:shadow-xl transition-all duration-300 relative overflow-hidden animate-fadeIn group/greet">
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-[#E87A3E]/10 rounded-full pointer-events-none blur-2xl group-hover/greet:scale-150 transition-transform duration-500"></div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#E87A3E] to-[#F59E0B] text-white flex items-center justify-center shadow-md shrink-0 group-hover/greet:scale-110 group-hover/greet:rotate-3 transition-all duration-300">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#36453B] leading-tight flex items-center gap-2">
                    <span>{timeGreeting} {applicantName}!</span>
                    <span className="text-xl">👋</span>
                  </h3>
                  <p className="text-sm sm:text-base text-[#5A6B5F] font-medium mt-1">
                    Search over 1,000 verified national, state, district, and town schemes across all 36 States &amp; UTs. Filter by subsidy, open eligibility, or ministry.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  window.dispatchEvent(new CustomEvent('open-arthsetu-chatbot'));
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#36453B] hover:bg-[#28352D] text-white rounded-xl text-xs sm:text-sm font-bold shadow-sm hover:shadow-xl hover:shadow-[#36453B]/25 transition-all duration-200 hover:scale-105 hover:-translate-y-0.5 shrink-0 cursor-pointer self-start sm:self-center active:scale-95"
                title="Open ArthSetu Assistant"
              >
                <MessageSquare className="w-4 h-4 text-[#E87A3E]" />
                <span>Ask ArthSetu Assistant</span>
              </button>
            </div>

            {/* Quick Assistance Filters */}
            <div className="mt-4 pt-3 border-t border-[#DDD3C1]/80 flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-[#5A6B5F]">Quick Inquiries:</span>
              {[
                { label: 'Open Schemes', query: 'Open' },
                { label: 'Subsidies & Grants', query: 'Subsidy' },
                { label: 'Mudra Loans (50k - 20L)', query: 'Mudra' },
                { label: 'PMEGP (Up to 50L)', query: 'PMEGP' },
                { label: 'PM Vishwakarma Toolkit', query: 'Vishwakarma' },
                { label: 'Street Vendors (SVANidhi)', query: 'SVANidhi' },
                { label: 'State Initiatives', query: 'State' }
              ].map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => setSearchQuery(chip.query)}
                  className={`text-xs px-3.5 py-1.5 rounded-xl font-bold transition-all duration-200 cursor-pointer border hover:scale-105 hover:-translate-y-0.5 hover:shadow-md active:scale-95 ${searchQuery === chip.query
                    ? 'bg-[#36453B] text-white border-[#36453B] shadow-sm'
                    : 'bg-white text-[#36453B] border-[#D6CCC0] hover:border-[#36453B] hover:bg-[#FAF8F5]'
                    }`}
                >
                  {chip.label}
                </button>
              ))}
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-xs text-[#E87A3E] font-bold hover:underline hover:scale-105 transition-all ml-1 cursor-pointer"
                >
                  Clear search
                </button>
              )}
            </div>
          </div>

          {/* Scheme Search Input */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-[#A3A8A4]" />
            </div>
            <input
              type="text"
              placeholder="Search by scheme name, ministry, state (e.g. Maharashtra, UP), category, or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-4 bg-white border border-[#EBE8E0] hover:border-[#36453B] hover:shadow-xl focus:shadow-xl rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#36453B] focus:border-transparent text-[#36453B] shadow-xs transition-all duration-200"
            />
          </div>
        </div>
      )}

      {/* Schemes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {(activeTab === 'recommendations' ? filteredRecommendations : searchResults).map((scheme, index) => (
          <div
            key={scheme.id}
            className="bg-white rounded-[2rem] border border-[#EBE8E0] hover:border-[#E87A3E] hover:ring-4 hover:ring-[#E87A3E]/15 p-8 shadow-sm hover:shadow-[0_24px_50px_-12px_rgba(232,122,62,0.22)] hover:-translate-y-3 hover:scale-[1.015] transition-all duration-300 group flex flex-col h-full relative overflow-hidden"
          >
            {/* Operational Status Tag on Top Right */}
            {(scheme.isClosed || scheme.operationalStatus === 'CLOSED') ? (
              <div className="absolute top-0 right-0 bg-red-100 text-red-700 px-4 py-1.5 rounded-bl-xl font-bold text-xs tracking-wider z-20 flex items-center gap-1 border-b border-l border-red-200 shadow-xs">
                <AlertCircle className="w-3.5 h-3.5" /> CLOSED BY GOVT
              </div>
            ) : scheme.operationalStatus === 'TEMPORARILY_PAUSED' ? (
              <div className="absolute top-0 right-0 bg-amber-100 text-amber-800 px-4 py-1.5 rounded-bl-xl font-bold text-xs tracking-wider z-20 flex items-center gap-1 border-b border-l border-amber-200 shadow-xs">
                <AlertCircle className="w-3.5 h-3.5" /> TEMPORARILY PAUSED
              </div>
            ) : index === 0 && activeTab === 'recommendations' ? (
              <div className="absolute top-0 right-0 bg-[#E87A3E] text-white text-[10px] font-bold tracking-widest uppercase px-4 py-1.5 rounded-bl-xl z-20 shadow-xs group-hover:scale-110 group-hover:shadow-md transition-all duration-300 origin-top-right">
                Top Match
              </div>
            ) : (
              <div className="absolute top-0 right-0 bg-emerald-50 text-emerald-800 px-3 py-1 rounded-bl-xl font-bold text-[10px] tracking-wider z-20 flex items-center gap-1 border-b border-l border-emerald-200 shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse"></span> ACTIVE
              </div>
            )}

            <div className="absolute -top-16 -right-16 w-52 h-52 bg-gradient-to-br from-[#FEEFE7] to-[#E8F2EC] rounded-full opacity-40 group-hover:scale-150 group-hover:opacity-100 group-hover:rotate-45 transition-all duration-700 pointer-events-none blur-xl"></div>

            <div className="flex items-start justify-between mb-4 relative z-10 mt-2">
              <div className="w-14 h-14 rounded-2xl bg-[#F5F2EC] group-hover:bg-[#36453B] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-115 group-hover:rotate-3 group-hover:shadow-xl group-hover:shadow-[#36453B]/25 [&>svg]:group-hover:text-white">
                {IconMap[scheme.iconType] || <Building2 className="w-6 h-6 text-[#36453B]" />}
              </div>
              {!scheme.isClosed && scheme.matchScore !== undefined && (
                <div className="bg-[#FAF9F6] border border-[#EBE8E0] group-hover:border-[#467A63] group-hover:bg-[#E8F2EC] group-hover:shadow-md px-3 py-1 rounded-full flex items-center gap-1.5 shadow-xs group-hover:scale-110 transition-all duration-300 cursor-default">
                  <span className="w-2 h-2 rounded-full bg-[#467A63] animate-pulse"></span>
                  <span className="text-[10px] font-bold text-[#36453B] tracking-wider">{scheme.matchScore}% {t('label_match_score', 'Match')}</span>
                </div>
              )}
            </div>

            {/* Jurisdiction, Open/Targeted, District & Financial Badges */}
            <div className="flex flex-wrap items-center gap-1.5 mb-3 relative z-10">
              <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${scheme.isOpenToAllCategories
                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                : 'bg-amber-100 text-amber-900 border border-amber-300'
                }`}>
                {scheme.isOpenToAllCategories ? t('label_open_to_all', 'Open to All') : t('label_targeted', 'Targeted Concession')}
              </span>
              {scheme.coverageBadge && (
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                  {scheme.coverageBadge}
                </span>
              )}
              {scheme.applicableDistricts && scheme.applicableDistricts.length > 0 && (
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-800 border border-sky-200 truncate max-w-[210px]" title={scheme.applicableDistricts.join(', ')}>
                  Districts: {scheme.applicableDistricts.slice(0, 2).join(', ')}{scheme.applicableDistricts.length > 2 ? ` +${scheme.applicableDistricts.length - 2}` : ''}
                </span>
              )}
              {scheme.maxLoanAmount && (
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                  {t('label_limit', 'Limit')}: ₹{scheme.maxLoanAmount >= 10000000 ? `${scheme.maxLoanAmount / 10000000} Cr` : scheme.maxLoanAmount >= 100000 ? `${scheme.maxLoanAmount / 100000} Lakh` : scheme.maxLoanAmount.toLocaleString('en-IN')}
                </span>
              )}
            </div>

            <h3 className={`text-lg sm:text-xl font-serif font-bold mb-1.5 leading-snug relative z-10 transition-colors duration-200 ${scheme.isClosed ? 'text-gray-400' : 'text-[#36453B] group-hover:text-[#A85832]'}`}>
              {scheme.title}
            </h3>
            <span className={`text-xs font-bold tracking-wider uppercase mb-3 block relative z-10 ${scheme.isClosed ? 'text-gray-400' : 'text-[#A85832]'}`}>
              {scheme.ministry}
            </span>

            <p className={`text-sm leading-relaxed mb-4 relative z-10 flex-grow ${scheme.isClosed ? 'text-gray-400' : 'text-[#5A6B5F]'}`}>
              {scheme.description}
            </p>

            {scheme.subsidyDetails && (
              <div className="mb-4 text-xs font-medium text-emerald-900 bg-emerald-50/90 border border-emerald-200 rounded-xl px-3 py-2 flex items-center gap-1.5 relative z-10">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span className="line-clamp-2">{scheme.subsidyDetails}</span>
              </div>
            )}

            {scheme.statusNote && (
              <div className={`mb-4 text-xs font-medium rounded-xl px-3 py-2 flex items-center gap-1.5 relative z-10 border ${
                scheme.isClosed || scheme.operationalStatus === 'CLOSED'
                  ? 'text-red-800 bg-red-50 border-red-200'
                  : 'text-amber-900 bg-amber-50 border-amber-200'
              }`}>
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span className="line-clamp-1">{scheme.statusNote}</span>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 relative z-10 mt-auto">
              <button
                onClick={() => setSelectedScheme(scheme)}
                className="flex-1 bg-white hover:bg-[#36453B] text-[#36453B] hover:text-white border border-[#EBE8E0] hover:border-[#36453B] rounded-xl py-3 font-bold tracking-wide transition-all duration-200 hover:scale-105 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#36453B]/20 flex items-center justify-center gap-2 cursor-pointer active:scale-95 group/info"
              >
                <Info className="w-4 h-4 transition-transform duration-200 group-hover/info:scale-115" /> {t('btn_read_more', 'Read More')}
              </button>
              {onOpenPartners && (
                <button
                  type="button"
                  onClick={() => onOpenPartners(scheme)}
                  className="bg-[#FAF9F6] hover:bg-[#467A63] text-[#467A63] hover:text-white border border-[#D5E2D9] hover:border-[#467A63] rounded-xl px-3.5 py-3 font-bold text-xs transition-all duration-200 hover:scale-105 flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs shrink-0"
                  title="Find channel partners for this scheme on interactive map"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#E87A3E]" /> {t('nav_partners_short', 'Partners')}
                </button>
              )}
              {scheme.isClosed ? (
                <button
                  disabled
                  className="flex-1 bg-gray-100 text-gray-400 border border-gray-200 rounded-xl py-3 font-bold tracking-wide flex items-center justify-center gap-2 cursor-not-allowed"
                >
                  {t('btn_applications_closed', 'Applications Closed')}
                </button>
              ) : (
                <a
                  href={scheme.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-[#FAF9F6] hover:bg-[#E87A3E] text-[#36453B] hover:text-white border border-[#EBE8E0] hover:border-[#E87A3E] rounded-xl py-3 font-bold tracking-wide transition-all duration-200 hover:scale-105 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#E87A3E]/30 flex items-center justify-center gap-2 cursor-pointer group/btn active:scale-95"
                >
                  Apply Now <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1.5 transition-transform duration-200" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Disclaimer */}
      <div className="mt-12 bg-[#FFFDF9] hover:bg-[#FFF8EE] border border-[#EBE8E0] hover:border-[#E87A3E]/40 rounded-2xl p-6 flex items-start gap-4 transition-all duration-300 shadow-xs hover:shadow-xl hover:-translate-y-1">
        <AlertCircle className="w-6 h-6 text-[#E87A3E] shrink-0 hover:rotate-12 transition-transform duration-200" />
        <p className="text-sm text-[#5A6B5F] leading-relaxed">
          <strong className="text-[#36453B]">Note on AI Recommendations:</strong> The schemes shown above are matched deterministically based on official government guidelines using your provided details. Final eligibility is subject to detailed document verification by the respective channel partner or bank.
        </p>
      </div>

      {/* Modal for Read More */}
      {selectedScheme && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-[2rem] w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl hover:shadow-3xl transition-all">
            <div className="p-6 border-b border-[#EBE8E0] flex items-center justify-between bg-[#FAF9F6]">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#F5F2EC] flex items-center justify-center shrink-0 shadow-xs">
                  {IconMap[selectedScheme.iconType] || <Building2 className="w-6 h-6 text-[#36453B]" />}
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#36453B] leading-snug">{selectedScheme.title}</h3>
                  <span className="text-xs font-bold text-[#A85832] tracking-wider uppercase block mt-1">{selectedScheme.ministry}</span>
                </div>
              </div>
              <button
                onClick={() => setSelectedScheme(null)}
                className="p-2 rounded-full hover:bg-gray-200 hover:rotate-90 text-[#5A6B5F] hover:text-[#36453B] transition-all duration-200 cursor-pointer shrink-0"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-8 overflow-y-auto space-y-6">
              {/* Live Operational Status & Geographic Reach Panel */}
              <div className={`p-4 rounded-2xl border ${
                selectedScheme.isClosed || selectedScheme.operationalStatus === 'CLOSED'
                  ? 'bg-red-50 border-red-200 text-red-900'
                  : selectedScheme.operationalStatus === 'TEMPORARILY_PAUSED'
                  ? 'bg-amber-50 border-amber-200 text-amber-900'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-900'
              }`}>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <div className="font-bold text-xs flex items-center gap-1.5">
                    <span className="uppercase tracking-wider">Operational Status:</span>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold ${
                      selectedScheme.isClosed || selectedScheme.operationalStatus === 'CLOSED'
                        ? 'bg-red-200 text-red-900'
                        : selectedScheme.operationalStatus === 'TEMPORARILY_PAUSED'
                        ? 'bg-amber-200 text-amber-900'
                        : 'bg-emerald-200 text-emerald-900'
                    }`}>
                      {selectedScheme.isClosed || selectedScheme.operationalStatus === 'CLOSED'
                        ? '🔴 CLOSED FOR APPLICATIONS'
                        : selectedScheme.operationalStatus === 'TEMPORARILY_PAUSED'
                        ? '🟡 TEMPORARILY PAUSED'
                        : '🟢 ACTIVE & ACCEPTING APPLICATIONS'}
                    </span>
                  </div>
                  {selectedScheme.applicationDeadline && (
                    <div className="text-xs font-semibold text-slate-600">
                      Deadline: <strong>{selectedScheme.applicationDeadline}</strong>
                    </div>
                  )}
                </div>

                {selectedScheme.statusNote && (
                  <div className="text-xs mt-1">
                    <strong>Official Status Note:</strong> {selectedScheme.statusNote}
                  </div>
                )}

                {selectedScheme.applicableDistricts && selectedScheme.applicableDistricts.length > 0 && (
                  <div className="mt-2 pt-2 border-t border-slate-200 text-xs">
                    <strong className="block mb-1">Target Districts ({selectedScheme.applicableDistricts.length}):</strong>
                    <div className="flex flex-wrap gap-1 max-h-20 overflow-y-auto">
                      {selectedScheme.applicableDistricts.map((d: string) => (
                        <span key={d} className="px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700 text-[11px]">
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Badges */}
              <div className="flex flex-wrap items-center gap-2">
                <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${selectedScheme.isOpenToAllCategories
                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                  : 'bg-amber-100 text-amber-900 border border-amber-300'
                  }`}>
                  {selectedScheme.isOpenToAllCategories ? 'Open to All Categories' : 'Targeted / Affirmative Action'}
                </span>
                {selectedScheme.coverageBadge && (
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                    {selectedScheme.coverageBadge}
                  </span>
                )}
                {selectedScheme.maxLoanAmount && (
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                    Max Loan: ₹{selectedScheme.maxLoanAmount.toLocaleString('en-IN')}
                  </span>
                )}
              </div>

              {selectedScheme.subsidyDetails && (
                <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-emerald-900 text-sm">
                  <div className="font-bold mb-1 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-emerald-600" />
                    <span>Subsidy & Financial Benefit</span>
                  </div>
                  <div>{selectedScheme.subsidyDetails}</div>
                </div>
              )}

              <div>
                <h4 className="text-sm font-bold text-[#36453B] uppercase tracking-wider mb-2 border-b border-[#EBE8E0] pb-2">Full Scheme Details</h4>
                <p className="text-[#5A6B5F] text-base leading-relaxed whitespace-pre-line">
                  {selectedScheme.fullDetails}
                </p>
              </div>

              <div className="pt-4 border-t border-[#EBE8E0] flex flex-col gap-3">
                {onOpenPartners && (
                  <button
                    type="button"
                    onClick={() => {
                      const sc = selectedScheme;
                      setSelectedScheme(null);
                      onOpenPartners(sc);
                    }}
                    className="w-full bg-[#36453B] hover:bg-[#27322B] text-white rounded-xl py-3.5 font-bold tracking-wide transition-all duration-200 hover:scale-105 hover:-translate-y-0.5 shadow-md flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                  >
                    <MapPin className="w-5 h-5 text-[#E87A3E]" /> Locate Channel Partners & Banks on Map
                  </button>
                )}
                <div className="flex gap-4">
                  {selectedScheme.isClosed ? (
                    <button
                      disabled
                      className="w-full bg-gray-100 text-gray-400 border border-gray-200 rounded-xl py-4 font-bold tracking-wide flex items-center justify-center gap-2 cursor-not-allowed"
                    >
                      Applications Closed
                    </button>
                  ) : (
                    <a
                      href={selectedScheme.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-[#E87A3E] hover:bg-[#d66b32] text-white rounded-xl py-4 font-bold tracking-wide transition-all duration-200 hover:scale-105 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-[#E87A3E]/35 flex items-center justify-center gap-2 cursor-pointer shadow-md group active:scale-95 text-center"
                    >
                      <span>Proceed to Official Government Portal</span>
                      <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
