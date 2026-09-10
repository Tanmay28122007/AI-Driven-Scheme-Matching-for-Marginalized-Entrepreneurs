import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Building2, CheckCircle2, Factory, TrendingUp, AlertCircle, FileText, Info, X, Leaf, Users, Lightbulb, Shield, Edit, Search, Landmark, Sparkles, MessageSquare } from 'lucide-react';
import type { ApplicantFormData } from './ApplicantOnboarding';
import { getRecommendedSchemes, governmentSchemes } from '../data/schemes';
import { getTimeGreeting, getApplicantFirstName } from '../utils/greetingHelper';

interface SchemeRecommendationsProps {
  applicantData: ApplicantFormData;
  onBack: () => void;
  onEditProfile: () => void;
  onOpenFinanceLounge?: () => void;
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

export const SchemeRecommendations: React.FC<SchemeRecommendationsProps> = ({ applicantData, onBack, onEditProfile, onOpenFinanceLounge }) => {
  const [selectedScheme, setSelectedScheme] = useState<any | null>(null);
  const [activeTab, setActiveTab] = useState<'recommendations' | 'search'>('recommendations');
  const [searchQuery, setSearchQuery] = useState('');

  const timeGreeting = getTimeGreeting();
  const applicantName = getApplicantFirstName(applicantData);

  const recommendations = getRecommendedSchemes(applicantData);
  
  const searchResults = governmentSchemes.filter(scheme => 
    scheme.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    scheme.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    scheme.ministry.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex-1 w-full max-w-5xl mx-auto px-4 py-12">
      <div className="mb-10">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-[#5A6B5F] hover:text-[#36453B] hover:-translate-x-1 font-bold text-xs uppercase tracking-wider mb-6 transition-all duration-200 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </button>
        
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-3">
          <h2 className="text-4xl font-serif text-[#36453B] font-medium tracking-tight">
            Government Schemes
          </h2>
          <div className="flex items-center gap-2.5">
            {onOpenFinanceLounge && (
              <button 
                onClick={onOpenFinanceLounge}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#276749] to-[#1E4D37] hover:from-[#317D59] hover:to-[#276749] text-white rounded-lg text-sm font-bold transition-all hover:scale-105 shadow-sm hover:shadow-md cursor-pointer"
                title="Calculate project funding gap, startup bank loans, and interest savings"
              >
                <Landmark className="w-4 h-4" /> Finance Lounge
              </button>
            )}
            <button 
              onClick={onEditProfile}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-[#EBE8E0] hover:border-[#36453B] rounded-lg text-sm font-bold text-[#36453B] hover:bg-[#36453B] hover:text-white transition-all hover:scale-105 shadow-sm hover:shadow-md cursor-pointer"
            >
              <Edit className="w-4 h-4" /> Edit Profile
            </button>
          </div>
        </div>
        
        <p className="text-[#5A6B5F] text-lg mb-6">
          Welcome, <strong>{applicantName}</strong>! Based on your profile as an <strong>{applicantData.applicantCategory}</strong> applicant seeking <strong>₹{parseInt(applicantData.loanAmountRequired || '0').toLocaleString('en-IN')}</strong> for <strong>{applicantData.businessType}</strong>, here are your best matches.
        </p>

        {onOpenFinanceLounge && (
          <div className="bg-gradient-to-r from-[#F0FDF4] via-[#DCFCE7] to-[#E8F7EE] border border-[#86EFAC] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#276749] text-white flex items-center justify-center shrink-0 shadow-xs">
                <Landmark className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-[#14532D] text-sm sm:text-base flex items-center gap-2">
                  <span>Applicant Finance Lounge & Loan Calculator</span>
                  <span className="text-[10px] bg-[#BBF7D0] text-[#14532D] px-2 py-0.5 rounded-full font-bold uppercase">Applicant Access</span>
                </div>
                <div className="text-xs text-[#166534]">
                  Evaluate project budget, calculate your capital shortfall, and compare commercial bank startup rates with 4%–6% concessional MoSJE credit.
                </div>
              </div>
            </div>
            <button
              onClick={onOpenFinanceLounge}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#276749] hover:bg-[#1E4D37] text-white text-xs font-bold rounded-xl shadow-xs transition-all hover:scale-105 shrink-0 cursor-pointer"
            >
              <span>Open Finance Lounge</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      <div className="flex gap-4 mb-8 border-b border-[#EBE8E0]">
        <button 
          onClick={() => setActiveTab('recommendations')}
          className={`pb-3 font-bold text-sm tracking-wide transition-all cursor-pointer hover:-translate-y-0.5 ${activeTab === 'recommendations' ? 'text-[#36453B] border-b-2 border-[#36453B]' : 'text-[#A3A8A4] hover:text-[#36453B]'}`}
        >
          Your Matches
        </button>
        <button 
          onClick={() => setActiveTab('search')}
          className={`pb-3 font-bold text-sm tracking-wide transition-all cursor-pointer hover:-translate-y-0.5 ${activeTab === 'search' ? 'text-[#36453B] border-b-2 border-[#36453B]' : 'text-[#A3A8A4] hover:text-[#36453B]'}`}
        >
          Need more help? Search more
        </button>
      </div>

      {activeTab === 'search' && (
        <div className="space-y-5 mb-8">
          {/* Personalized Greeting Card on Need More Help */}
          <div className="bg-gradient-to-r from-[#FAF8F5] via-[#F5EFE6] to-[#EFE7D8] border border-[#DDD3C1] rounded-3xl p-6 shadow-xs relative overflow-hidden animate-fadeIn">
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-[#E87A3E]/10 rounded-full pointer-events-none blur-2xl"></div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#E87A3E] to-[#F59E0B] text-white flex items-center justify-center shadow-md shrink-0">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#36453B] leading-tight flex items-center gap-2">
                    <span>{timeGreeting} {applicantName}!</span>
                    <span className="text-2xl">👋</span>
                  </h3>
                  <p className="text-sm sm:text-base text-[#5A6B5F] font-medium mt-1">
                    How can we assist you with government schemes, subsidies, or loan navigation today?
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  window.dispatchEvent(new CustomEvent('open-sahayai-chatbot'));
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#36453B] hover:bg-[#28352D] text-white rounded-xl text-xs sm:text-sm font-bold shadow-sm hover:shadow-md transition-all hover:scale-105 shrink-0 cursor-pointer self-start sm:self-center"
                title="Open SahayAI Assistant"
              >
                <MessageSquare className="w-4 h-4 text-[#E87A3E]" />
                <span>Ask SahayAI Assistant</span>
              </button>
            </div>

            {/* Quick Assistance Filters */}
            <div className="mt-4 pt-3 border-t border-[#DDD3C1]/80 flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-[#5A6B5F]">Common Inquiries:</span>
              {[
                { label: 'Subsidies & Grants', query: 'Subsidy' },
                { label: 'Mudra Loans', query: 'Mudra' },
                { label: 'PMEGP Subsidy', query: 'PMEGP' },
                { label: 'Collateral-free Credit', query: 'Collateral' },
                { label: 'SC / ST Concessions', query: 'SC' }
              ].map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => setSearchQuery(chip.query)}
                  className={`text-xs px-3 py-1 rounded-lg font-semibold transition-all cursor-pointer border ${
                    searchQuery === chip.query
                      ? 'bg-[#36453B] text-white border-[#36453B]'
                      : 'bg-white/90 hover:bg-white text-[#36453B] border-[#D6CCC0] hover:border-[#36453B]'
                  }`}
                >
                  {chip.label}
                </button>
              ))}
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-xs text-[#E87A3E] font-bold hover:underline ml-1 cursor-pointer"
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
              placeholder="Search schemes by name, ministry, or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-4 bg-white border border-[#EBE8E0] hover:border-[#36453B] hover:shadow-md focus:shadow-md rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#36453B] focus:border-transparent text-[#36453B] shadow-sm transition-all"
            />
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {(activeTab === 'recommendations' ? recommendations : searchResults).map((scheme, index) => (
          <div key={scheme.id} className="bg-white rounded-[2rem] border border-[#EBE8E0] hover:border-[#E87A3E]/40 p-8 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group flex flex-col h-full relative overflow-hidden">
            {/* Top Match Badge */}
            {index === 0 && activeTab === 'recommendations' && (
              <div className="absolute top-0 right-0 bg-[#E87A3E] text-white text-[10px] font-bold tracking-widest uppercase px-4 py-1.5 rounded-bl-xl z-20 shadow-xs group-hover:scale-105 transition-transform origin-top-right">
                Top Match
              </div>
            )}

            {/* Closed Scheme Badge */}
            {scheme.isClosed && (
              <div className="absolute top-0 right-0 bg-red-100 text-red-700 px-4 py-2 rounded-bl-xl font-bold text-xs tracking-wider z-20 flex items-center gap-1 border-b border-l border-red-200 shadow-xs">
                <AlertCircle className="w-4 h-4" /> CLOSED BY GOVERNMENT
              </div>
            )}
            
            <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#F4F7F4] rounded-full opacity-60 group-hover:scale-125 group-hover:bg-[#E8F2EC] group-hover:opacity-90 transition-all duration-500 pointer-events-none"></div>
            
            <div className="flex items-start justify-between mb-6 relative z-10 mt-2">
              <div className="w-14 h-14 rounded-2xl bg-[#F5F2EC] group-hover:bg-[#36453B] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:shadow-md [&>svg]:group-hover:text-white">
                {IconMap[scheme.iconType] || <Building2 className="w-6 h-6 text-[#36453B]" />}
              </div>
              {!scheme.isClosed && scheme.matchScore !== undefined && (
                <div className="bg-[#FAF9F6] border border-[#EBE8E0] hover:border-[#467A63]/40 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-xs hover:scale-105 transition-all cursor-default">
                  <span className="w-2 h-2 rounded-full bg-[#467A63] animate-pulse"></span>
                  <span className="text-[10px] font-bold text-[#36453B] tracking-wider">{scheme.matchScore}% Match</span>
                </div>
              )}
            </div>

            <h3 className={`text-2xl font-serif mb-2 relative z-10 transition-colors ${scheme.isClosed ? 'text-gray-400' : 'text-[#36453B] group-hover:text-[#28352D]'}`}>
              {scheme.title}
            </h3>
            <span className={`text-xs font-bold tracking-wider uppercase mb-4 block relative z-10 ${scheme.isClosed ? 'text-gray-400' : 'text-[#A85832]'}`}>
              {scheme.ministry}
            </span>
            
            <p className={`text-sm leading-relaxed mb-6 relative z-10 flex-grow ${scheme.isClosed ? 'text-gray-400' : 'text-[#5A6B5F]'}`}>
              {scheme.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 relative z-10 mt-auto">
              <button 
                onClick={() => setSelectedScheme(scheme)}
                className="flex-1 bg-white hover:bg-[#36453B] text-[#36453B] hover:text-white border border-[#EBE8E0] hover:border-[#36453B] rounded-xl py-3 font-bold tracking-wide transition-all duration-300 hover:scale-[1.02] hover:-translate-y-0.5 hover:shadow-md flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]"
              >
                <Info className="w-4 h-4" /> Read More
              </button>
              {scheme.isClosed ? (
                <button 
                  disabled
                  className="flex-1 bg-gray-100 text-gray-400 border border-gray-200 rounded-xl py-3 font-bold tracking-wide flex items-center justify-center gap-2 cursor-not-allowed"
                >
                  Applications Closed
                </button>
              ) : (
                <a 
                  href={scheme.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-[#FAF9F6] hover:bg-[#E87A3E] text-[#36453B] hover:text-white border border-[#EBE8E0] hover:border-[#E87A3E] rounded-xl py-3 font-bold tracking-wide transition-all duration-300 hover:scale-[1.02] hover:-translate-y-0.5 hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer group/btn active:scale-[0.98]"
                >
                  Apply Now <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1.5 transition-transform duration-200" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
      
      {/* Disclaimer */}
      <div className="mt-12 bg-[#FFFDF9] hover:bg-[#FFF8EE] border border-[#EBE8E0] hover:border-[#E87A3E]/30 rounded-2xl p-6 flex items-start gap-4 transition-all duration-300 shadow-xs hover:shadow-md">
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
                  <h3 className="text-2xl font-serif text-[#36453B] leading-tight">{selectedScheme.title}</h3>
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
            <div className="p-8 overflow-y-auto">
              <h4 className="text-sm font-bold text-[#36453B] uppercase tracking-wider mb-4 border-b border-[#EBE8E0] pb-2">Scheme Details</h4>
              <p className="text-[#5A6B5F] text-lg leading-relaxed whitespace-pre-line mb-8">
                {selectedScheme.fullDetails}
              </p>
              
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
                    className="w-full bg-[#E87A3E] hover:bg-[#d66b32] text-white rounded-xl py-4 font-bold tracking-wide transition-all duration-300 hover:scale-[1.02] hover:-translate-y-0.5 hover:shadow-xl flex items-center justify-center gap-2 cursor-pointer shadow-md group"
                  >
                    Proceed to Official Portal <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-200" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
