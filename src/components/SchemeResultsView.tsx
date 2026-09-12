import React, { useState } from 'react';
import { 
  CheckCircle2, 
  AlertCircle, 
  HelpCircle, 
  Calculator, 
  MapPin, 
  FileText, 
  Sparkles, 
  ChevronDown, 
  ChevronUp, 
  Building2, 
  TrendingDown, 
  ArrowRight,
  ShieldCheck,
  Download,
  Share2,
  Clock,
  Coins,
  Percent,
  Landmark,
  Bot
} from 'lucide-react';
import { SchemeMatchResult, ApplicantProfile, SchemeDefinition } from '../types';
import { SupportedLanguage, TRANSLATIONS } from '../data/translations';

interface SchemeResultsViewProps {
  matchResults: SchemeMatchResult[];
  applicantProfile: ApplicantProfile;
  onSelectSchemeForCalculator: (scheme: SchemeDefinition) => void;
  onSelectSchemeForPartners: (scheme: SchemeDefinition) => void;
  onAskAIAboutScheme: (scheme: SchemeDefinition) => void;
  onRetakeAssessment: () => void;
  currentLanguage: SupportedLanguage;
}

export const SchemeResultsView: React.FC<SchemeResultsViewProps> = ({
  matchResults,
  applicantProfile,
  onSelectSchemeForCalculator,
  onSelectSchemeForPartners,
  onAskAIAboutScheme,
  onRetakeAssessment,
  currentLanguage
}) => {
  const [expandedSchemeId, setExpandedSchemeId] = useState<string | null>(
    matchResults.length > 0 ? matchResults[0].scheme.id : null
  );

  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;
  const eligibleMatches = matchResults.filter(m => m.isEligible);
  const otherMatches = matchResults.filter(m => !m.isEligible);

  const toggleExpand = (id: string) => {
    setExpandedSchemeId(expandedSchemeId === id ? null : id);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner & Profile Summary */}
      <div className="bg-[#FFFDF9] rounded-3xl p-6 sm:p-8 border border-orange-300 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-black border border-orange-300">
                <ShieldCheck className="w-4 h-4 text-orange-600" />
                <span>MoSJE Statutory Eligibility Verified</span>
              </span>
              <span className="bg-white text-[#0A2540] text-xs font-bold px-3 py-1 rounded-full border border-slate-300">
                {applicantProfile.state}, {applicantProfile.district}
              </span>
            </div>
            
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0A2540]">
              Recommended Schemes for {applicantProfile.fullName || 'Applicant'}
            </h1>
            
            <p className="text-xs sm:text-sm text-slate-700 max-w-2xl leading-relaxed">
              Based on your declared category (<strong>{applicantProfile.socialCategory}</strong>), annual family income (<strong>₹{applicantProfile.annualFamilyIncome.toLocaleString('en-IN')}</strong>), and estimated project cost of <strong>₹{applicantProfile.estimatedProjectCost.toLocaleString('en-IN')}</strong>.
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              <span className="text-xs bg-white border border-slate-200 px-3 py-1 rounded-full text-slate-700 font-medium">
                Activity: <strong className="text-[#0A2540]">{applicantProfile.businessType || 'New Enterprise'}</strong>
              </span>
              <span className="text-xs bg-white border border-slate-200 px-3 py-1 rounded-full text-slate-700 font-medium">
                Target Loan: <strong className="text-orange-600">₹{applicantProfile.requiredLoanAmount.toLocaleString('en-IN')}</strong>
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => window.print()}
              className="px-5 py-2.5 rounded-full bg-white hover:bg-slate-50 text-[#0A2540] text-xs font-bold border-2 border-slate-300 hover:border-orange-400 transition-colors cursor-pointer flex items-center gap-1.5 shadow-2xs"
            >
              <Download className="w-4 h-4 text-orange-600" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onRetakeAssessment}
              className="px-5 py-2.5 rounded-full bg-white hover:bg-orange-50 text-[#0A2540] text-xs font-bold border border-slate-300 transition-colors cursor-pointer"
            >
              Edit Profile Parameters
            </button>
            <div className="bg-orange-500 text-white px-5 py-2.5 rounded-full text-xs font-black shadow-md flex items-center gap-1.5 uppercase tracking-wider">
              <span>{eligibleMatches.length} Eligible Scheme{eligibleMatches.length === 1 ? '' : 's'} Matched</span>
            </div>
          </div>
        </div>

        {/* Essential Disclaimers */}
        <div className="mt-6 pt-4 border-t border-orange-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-orange-950 bg-orange-50/80 p-3.5 rounded-2xl border border-orange-200">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-orange-600 shrink-0" />
            <span><strong>Recommendation ≠ Loan Sanction:</strong> Final sanction is subject to Channel Partner physical appraisal and caste/income certificate verification.</span>
          </div>
          <span className="text-[11px] text-slate-600 font-bold">
            Source: MoSJE Statutory Guidelines
          </span>
        </div>
      </div>

      {/* Matched Scheme Cards */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <span>Top Matching Concessional Financial Schemes</span>
          <span className="text-xs font-semibold bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full">
            Ranked by Deterministic Rules
          </span>
        </h2>

        {eligibleMatches.map((matchResult, idx) => {
          const { scheme, matchScore, matchBreakdown, whyRecommended, whyRecommendedHindi, estimatedFinancing } = matchResult;
          const isExpanded = expandedSchemeId === scheme.id;
          const isTopMatch = idx === 0;

          return (
            <div
              key={scheme.id}
              className={`bg-white rounded-3xl border transition-all duration-200 overflow-hidden ${
                isTopMatch
                  ? 'border-orange-500 shadow-md ring-2 ring-orange-500/15'
                  : 'border-slate-200 shadow-xs hover:border-slate-300'
              }`}
            >
              {/* Top Card Bar */}
              <div className="p-6 sm:p-7">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  {/* Title & Agency */}
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="bg-[#0A2540] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                        {scheme.issuingAgency}
                      </span>
                      <span className="text-xs font-semibold text-slate-700 bg-slate-100 px-3 py-1 rounded-full">
                        {scheme.category}
                      </span>
                      {isTopMatch && (
                        <span className="bg-orange-100 text-orange-800 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 border border-orange-300">
                          <Sparkles className="w-3.5 h-3.5 text-orange-600" />
                          {t.best_match} ({matchScore}% Match)
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl font-black text-[#0A2540]">
                      {scheme.name}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      {scheme.hindiName} • {scheme.agencyFullName}
                    </p>
                  </div>

                  {/* Financial Snapshot Badges */}
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="bg-[#FFFDF9] border border-orange-300 rounded-2xl px-4 py-2.5 text-left shadow-2xs">
                      <span className="text-[10px] font-bold text-orange-600 uppercase tracking-wider block">
                        Interest Rate
                      </span>
                      <span className="text-base font-black text-[#0A2540]">
                        {estimatedFinancing.applicableInterestRate}% p.a.
                      </span>
                    </div>

                    <div className="bg-[#FFFDF9] border border-slate-200 rounded-2xl px-4 py-2.5 text-left shadow-2xs">
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                        Estimated EMI
                      </span>
                      <span className="text-base font-black text-[#0A2540]">
                        ₹{estimatedFinancing.estimatedMonthlyEMI.toLocaleString('en-IN')}/mo
                      </span>
                    </div>

                    <div className="bg-[#FFFDF9] border border-slate-200 rounded-2xl px-4 py-2.5 text-left shadow-2xs">
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                        Max Financing
                      </span>
                      <span className="text-base font-black text-[#0A2540]">
                        ₹{(scheme.financialTerms.maxLoanAmount / 100000).toFixed(1)} Lakhs
                      </span>
                    </div>
                  </div>
                </div>

                {/* Brief description */}
                <p className="text-xs sm:text-sm text-slate-600 mt-4 leading-relaxed">
                  {scheme.description}
                </p>

                {/* Quick Action Strip */}
                <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => onSelectSchemeForCalculator(scheme)}
                      className="px-4 py-2 rounded-full bg-slate-100 hover:bg-orange-50 hover:text-orange-600 text-[#0A2540] text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer border border-slate-200"
                    >
                      <Calculator className="w-3.5 h-3.5 text-slate-600" />
                      <span>{t.btn_calculate_emi}</span>
                    </button>

                    <button
                      onClick={() => onSelectSchemeForPartners(scheme)}
                      className="px-4 py-2 rounded-full bg-slate-100 hover:bg-orange-50 hover:text-orange-600 text-[#0A2540] text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer border border-slate-200"
                    >
                      <MapPin className="w-3.5 h-3.5 text-slate-600" />
                      <span>{t.btn_find_partners}</span>
                    </button>

                    <button
                      onClick={() => onAskAIAboutScheme(scheme)}
                      className="px-4 py-2 rounded-full bg-orange-50 hover:bg-orange-100 text-orange-800 text-xs font-bold flex items-center gap-1.5 border border-orange-200 transition-colors cursor-pointer"
                    >
                      <Bot className="w-3.5 h-3.5 text-orange-600" />
                      <span>Ask ArthSetu Assistant</span>
                    </button>
                  </div>

                  <button
                    onClick={() => toggleExpand(scheme.id)}
                    className="text-xs font-bold text-[#0A2540] hover:text-orange-600 flex items-center gap-1 cursor-pointer py-1"
                  >
                    <span>{isExpanded ? 'Hide Rule Breakdown' : 'View Full Rule Breakdown & Roadmap'}</span>
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* EXPANDED SECTION: Explainability, Verification & Documents */}
              {isExpanded && (
                <div className="bg-slate-50 border-t border-slate-200 p-6 sm:p-7 space-y-6">
                  {/* Why recommended explanation */}
                  <div className="bg-[#FFFDF9] rounded-2xl p-4 border border-orange-300 shadow-2xs space-y-2">
                    <div className="flex items-center gap-2 text-xs font-black text-[#0A2540]">
                      <Sparkles className="w-4 h-4 text-orange-500" />
                      <span>{t.why_recommended}</span>
                    </div>
                    <p className="text-xs text-slate-800 leading-relaxed font-medium">
                      {whyRecommended}
                    </p>
                    <p className="text-[11px] text-slate-500 italic">
                      {whyRecommendedHindi}
                    </p>
                  </div>

                  {/* Criteria Breakdown Grid */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-black text-[#0A2540] uppercase tracking-wider">
                      {t.why_qualify}
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {matchBreakdown.map((criterion, cIdx) => {
                        const isPassed = criterion.status === 'passed';
                        const isCond = criterion.status === 'conditional';
                        return (
                          <div 
                            key={cIdx}
                            className={`p-3.5 rounded-2xl border text-xs flex items-start gap-3 bg-white shadow-2xs ${
                              isPassed 
                                ? 'border-emerald-300' 
                                : isCond 
                                ? 'border-amber-300' 
                                : 'border-red-300'
                            }`}
                          >
                            <div className="mt-0.5 shrink-0">
                              {isPassed ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                              ) : isCond ? (
                                <HelpCircle className="w-4 h-4 text-amber-600" />
                              ) : (
                                <AlertCircle className="w-4 h-4 text-red-600" />
                              )}
                            </div>
                            <div className="space-y-1">
                              <div className="flex items-center justify-between">
                                <strong className="font-bold text-[#0A2540]">
                                  {criterion.criterion}
                                </strong>
                                <span className={`text-[10px] font-black px-2 py-0.5 rounded-full uppercase ${
                                  isPassed ? 'bg-emerald-100 text-emerald-800' : isCond ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'
                                }`}>
                                  {criterion.status}
                                </span>
                              </div>
                              <p className="text-slate-600 text-[11px]">{criterion.detail}</p>
                              <p className="text-[10px] text-slate-400 font-mono">Rule: {criterion.officialRule}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Financial Simulation Card in Official Dark Navy */}
                  <div className="bg-[#0A2540] text-white rounded-3xl p-6 space-y-4 border border-[#0D3155] shadow-md">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Coins className="w-5 h-5 text-orange-400" />
                        <h4 className="text-sm font-black text-white uppercase tracking-wider">
                          Concessional Financial Structure
                        </h4>
                      </div>
                      <span className="text-[10px] font-bold bg-orange-500/20 text-orange-300 px-3 py-1 rounded-full border border-orange-400/30">
                        {t.estimated_calc_badge}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                      <div className="bg-slate-900/60 p-3.5 rounded-2xl border border-white/10">
                        <span className="text-slate-300 block text-[10px] uppercase font-bold tracking-wider">Project Cost</span>
                        <strong className="text-sm font-extrabold text-white">₹{estimatedFinancing.projectCost.toLocaleString('en-IN')}</strong>
                      </div>

                      <div className="bg-slate-900/60 p-3.5 rounded-2xl border border-white/10">
                        <span className="text-slate-300 block text-[10px] uppercase font-bold tracking-wider">Loan Assistance ({estimatedFinancing.loanPercentage}%)</span>
                        <strong className="text-sm font-extrabold text-orange-400">₹{estimatedFinancing.loanAssistance.toLocaleString('en-IN')}</strong>
                      </div>

                      <div className="bg-slate-900/60 p-3.5 rounded-2xl border border-white/10">
                        <span className="text-slate-300 block text-[10px] uppercase font-bold tracking-wider">Promoter ({estimatedFinancing.promoterContributionPct}%)</span>
                        <strong className="text-sm font-extrabold text-white">₹{estimatedFinancing.promoterContribution.toLocaleString('en-IN')}</strong>
                      </div>

                      <div className="bg-slate-900/60 p-3.5 rounded-2xl border border-white/10">
                        <span className="text-slate-300 block text-[10px] uppercase font-bold tracking-wider">Estimated Interest Saved</span>
                        <strong className="text-sm font-extrabold text-emerald-400">₹{estimatedFinancing.estimatedInterestSavedVsMarket.toLocaleString('en-IN')}</strong>
                      </div>
                    </div>

                    <div className="text-[11px] text-orange-200 flex items-center gap-1.5 pt-1">
                      <TrendingDown className="w-3.5 h-3.5 text-orange-400" />
                      <span>
                        Saves an estimated ₹{estimatedFinancing.estimatedInterestSavedVsMarket.toLocaleString('en-IN')} compared to commercial market rates (~13.5% p.a.). Includes {estimatedFinancing.moratoriumPeriodMonths} months moratorium.
                      </span>
                    </div>
                  </div>

                  {/* Required Documents Section */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                      {t.required_docs}
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {scheme.requiredDocuments.map((doc, dIdx) => (
                        <div key={dIdx} className="bg-white p-3 rounded-xl border border-slate-200 text-xs flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <FileText className="w-4 h-4 text-slate-400" />
                            <span className="font-medium text-slate-800">{doc.name}</span>
                          </div>
                          {doc.required && (
                            <span className="text-[10px] font-bold text-red-600 bg-red-50 px-1.5 py-0.5 rounded">
                              Required
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Ineligible / Alternative Schemes Section */}
      {otherMatches.length > 0 && (
        <div className="space-y-4 pt-6 border-t border-slate-200">
          <h3 className="text-base font-bold text-slate-700">
            Other Schemes Evaluated (Not Matched Based on Current Criteria)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {otherMatches.map((other) => (
              <div key={other.scheme.id} className="bg-slate-50 rounded-xl p-4 border border-slate-200 text-xs space-y-2 opacity-80">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800">{other.scheme.name}</span>
                  <span className="text-[10px] font-bold bg-slate-200 text-slate-700 px-2 py-0.5 rounded">
                    {other.matchScore}% Match
                  </span>
                </div>
                <p className="text-slate-500">
                  {other.matchBreakdown.find(b => b.status === 'failed')?.detail || 'Eligibility criteria outside current profile bounds.'}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
