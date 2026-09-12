import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Clock, 
  FileText, 
  MapPin, 
  Calculator, 
  Download, 
  Sparkles, 
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  Building,
  User,
  AlertCircle
} from 'lucide-react';
import { ApplicantProfile, SchemeMatchResult, SchemeDefinition } from '../types';
import { generateApplicationRoadmap } from '../utils/rulesEngine';
import { SupportedLanguage, TRANSLATIONS } from '../data/translations';

interface DashboardViewProps {
  applicantProfile: ApplicantProfile;
  topMatch?: SchemeMatchResult;
  onNavigateToWizard: () => void;
  onNavigateToCalculator: (scheme: SchemeDefinition) => void;
  onNavigateToPartners: (scheme: SchemeDefinition) => void;
  onNavigateToDocuments: () => void;
  currentLanguage: SupportedLanguage;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  applicantProfile,
  topMatch,
  onNavigateToWizard,
  onNavigateToCalculator,
  onNavigateToPartners,
  onNavigateToDocuments,
  currentLanguage
}) => {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;
  const scheme = topMatch?.scheme;
  const roadmap = scheme ? generateApplicationRoadmap(scheme) : [];

  const handleDownloadDossier = () => {
    if (!scheme) return;
    const content = `===================================================================
ARTHSETU - APPLICANT APPLICATION DOSSIER & SANCTION ROADMAP
Ministry of Social Justice & Empowerment (MoSJE)
Smart India Hackathon 2026 • Problem SIH26092
===================================================================

APPLICANT PROFILE:
- Name: ${applicantProfile.fullName || 'Applicant'}
- Social Category: ${applicantProfile.socialCategory}
- Gender: ${applicantProfile.gender}
- Annual Family Income: ₹${applicantProfile.annualFamilyIncome.toLocaleString('en-IN')}
- Location: ${applicantProfile.cityTownVillage || ''}, ${applicantProfile.district}, ${applicantProfile.state}

RECOMMENDED SCHEME:
- Scheme: ${scheme.name} (${scheme.hindiName})
- Apex Corporation: ${scheme.agencyFullName} (${scheme.issuingAgency})
- Concessional Interest Rate: ${topMatch?.estimatedFinancing.applicableInterestRate}% p.a.
- Repayment Tenure: ${scheme.financialTerms.maxTenureYears} Years (${scheme.financialTerms.maxTenureYears * 12} Months)
- Moratorium Period: ${topMatch?.estimatedFinancing.moratoriumPeriodMonths} Months

FINANCIAL PROJECTIONS:
- Estimated Project Cost: ₹${applicantProfile.estimatedProjectCost.toLocaleString('en-IN')}
- Concessional Loan Required: ₹${topMatch?.estimatedFinancing.loanAssistance.toLocaleString('en-IN')}
- Promoter Contribution: ₹${topMatch?.estimatedFinancing.promoterContribution.toLocaleString('en-IN')} (${topMatch?.estimatedFinancing.promoterContributionPct}%)
- Estimated Monthly EMI: ₹${topMatch?.estimatedFinancing.estimatedMonthlyEMI.toLocaleString('en-IN')} / month
- Total Repayment Amount: ₹${topMatch?.estimatedFinancing.totalRepaymentAmount.toLocaleString('en-IN')}
- Estimated Interest Saved vs Commercial Bank: ₹${topMatch?.estimatedFinancing.estimatedInterestSavedVsMarket.toLocaleString('en-IN')}

APPLICATION PROGRESSION ROADMAP:
1. Eligibility & DPR Preparation [COMPLETED]
2. Document Pre-Verification [IN PROGRESS]
3. Channel Partner Submission at State Channelizing Agency [PENDING]
4. Scrutiny & Field Inspection [PENDING]
5. Credit Appraisal & Sanction [PENDING]
6. DBT Disbursement & Subsidy Credit [PENDING]

MANDATORY ENCLOSURES:
${scheme.requiredDocuments.map(d => `- [ ] ${d.name} (${d.required ? 'Mandatory' : 'Optional'})`).join('\n')}

DISCLAIMER:
Recommendation ≠ Loan Approval. Official verification and sanction are performed exclusively by the authorized State Channelizing Agency or bank branch.
===================================================================`;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ArthSetu_Dossier_${(applicantProfile.fullName || 'Applicant').replace(/\s+/g, '_')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="bg-[#FFFDF9] rounded-3xl p-6 sm:p-8 border border-orange-300 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-100 text-orange-900 border border-orange-300 text-xs font-bold">
              <User className="w-3.5 h-3.5 text-orange-600" />
              <span>Applicant Portfolio • Progress Dossier</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0A2540]">
              Application Tracker: {applicantProfile.fullName || 'Applicant'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-700">
              {applicantProfile.businessType || 'Micro Enterprise Venture'} &bull; {applicantProfile.district}, {applicantProfile.state}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {scheme && (
              <button
                onClick={handleDownloadDossier}
                className="px-5 py-2.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer shadow-md uppercase tracking-wider"
              >
                <Download className="w-4 h-4" />
                <span>Download Application Dossier</span>
              </button>
            )}
            <button
              onClick={onNavigateToWizard}
              className="px-5 py-2.5 rounded-full bg-white hover:bg-slate-50 text-[#0A2540] text-xs font-bold border border-slate-300 transition-colors cursor-pointer shadow-xs"
            >
              Update Profile
            </button>
          </div>
        </div>
      </div>

      {scheme ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Active Scheme Snapshot Card (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <span className="text-xs font-bold bg-[#0A2540] text-white px-3 py-1 rounded-full">
                  {scheme.issuingAgency}
                </span>
                <span className="text-xs font-bold text-orange-600 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
                  {topMatch.matchScore}% Match Score
                </span>
              </div>

              <div>
                <h3 className="text-lg font-black text-[#0A2540]">{scheme.name}</h3>
                <p className="text-xs text-slate-500 font-medium">{scheme.agencyFullName}</p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-[#FFFDF9] p-3.5 rounded-2xl border border-orange-200">
                  <span className="text-slate-500 text-[10px] block uppercase font-medium">Concessional EMI</span>
                  <strong className="text-base font-black text-[#0A2540]">
                    ₹{topMatch.estimatedFinancing.estimatedMonthlyEMI.toLocaleString('en-IN')}/mo
                  </strong>
                </div>

                <div className="bg-[#FFFDF9] p-3.5 rounded-2xl border border-orange-200">
                  <span className="text-slate-500 text-[10px] block uppercase font-medium">Interest Rate</span>
                  <strong className="text-base font-black text-orange-600">
                    {topMatch.estimatedFinancing.applicableInterestRate}% p.a.
                  </strong>
                </div>

                <div className="bg-[#FFFDF9] p-3.5 rounded-2xl border border-orange-200">
                  <span className="text-slate-500 text-[10px] block uppercase font-medium">Loan Assistance</span>
                  <strong className="text-sm font-black text-[#0A2540]">
                    ₹{topMatch.estimatedFinancing.loanAssistance.toLocaleString('en-IN')}
                  </strong>
                </div>

                <div className="bg-[#FFFDF9] p-3.5 rounded-2xl border border-orange-200">
                  <span className="text-slate-500 text-[10px] block uppercase font-medium">Interest Saved</span>
                  <strong className="text-sm font-black text-amber-700">
                    ₹{topMatch.estimatedFinancing.estimatedInterestSavedVsMarket.toLocaleString('en-IN')}
                  </strong>
                </div>
              </div>

              {/* Action Quick Links */}
              <div className="pt-2 flex flex-col gap-2">
                <button
                  onClick={() => onNavigateToCalculator(scheme)}
                  className="w-full py-3 px-4 rounded-2xl bg-[#FFFDF9] hover:bg-orange-50/50 text-[#0A2540] text-xs font-bold flex items-center justify-between border border-orange-200 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <Calculator className="w-4 h-4 text-orange-600" />
                    <span>Recalculate Repayment Model</span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-orange-500" />
                </button>

                <button
                  onClick={() => onNavigateToPartners(scheme)}
                  className="w-full py-3 px-4 rounded-2xl bg-[#FFFDF9] hover:bg-orange-50/50 text-[#0A2540] text-xs font-bold flex items-center justify-between border border-orange-200 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <MapPin className="w-4 h-4 text-orange-600" />
                    <span>View District Nodal Center</span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-orange-500" />
                </button>

                <button
                  onClick={onNavigateToDocuments}
                  className="w-full py-3 px-4 rounded-2xl bg-[#FFFDF9] hover:bg-orange-50/50 text-[#0A2540] text-xs font-bold flex items-center justify-between border border-orange-200 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <FileText className="w-4 h-4 text-orange-600" />
                    <span>Pre-Check Application Documents</span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-orange-500" />
                </button>
              </div>
            </div>
          </div>

          {/* 6-Step Application Roadmap Timeline (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-base font-black text-[#0A2540]">
                Application Progression Roadmap
              </h3>
              <span className="text-xs font-bold text-orange-600 bg-orange-50 px-2.5 py-0.5 rounded-full border border-orange-200">6 Milestones</span>
            </div>

            <div className="space-y-6 relative before:absolute before:inset-0 before:left-4 before:w-0.5 before:bg-slate-200">
              {roadmap.map((step) => {
                const isCompleted = step.status === 'completed';
                const isInProgress = step.status === 'in_progress';

                return (
                  <div key={step.stepNumber} className="relative flex items-start space-x-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold z-10 shrink-0 ${
                      isCompleted
                        ? 'bg-emerald-600 text-white ring-4 ring-emerald-50'
                        : isInProgress
                        ? 'bg-orange-500 text-white ring-4 ring-orange-100 animate-pulse'
                        : 'bg-slate-100 text-slate-400'
                    }`}>
                      {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : step.stepNumber}
                    </div>

                    <div className="bg-[#FFFDF9] rounded-2xl p-4 border border-orange-200 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-xs font-black text-[#0A2540]">
                          {step.title}
                        </h4>
                        <span className="text-[10px] font-bold text-[#0A2540] bg-white px-2 py-0.5 rounded-full border border-slate-200">
                          Est: {step.estimatedDuration}
                        </span>
                      </div>

                      <p className="text-xs text-slate-600 leading-relaxed font-medium">
                        {step.description}
                      </p>

                      <div className="pt-2 text-[11px] font-semibold text-orange-800 flex items-center justify-between">
                        <span>Action: {step.actionRequired}</span>
                        <span className="text-slate-400 font-normal">{step.officialChannel}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 max-w-xl mx-auto space-y-4 shadow-sm">
          <Sparkles className="w-10 h-10 text-orange-500 mx-auto" />
          <h2 className="text-xl font-black text-[#0A2540]">No Active Scheme Assessment Found</h2>
          <p className="text-xs text-slate-600 leading-relaxed font-medium">
            Complete the 5-step eligibility assessment to generate your personalized concessional financing roadmap and matched scheme portfolio.
          </p>
          <button
            onClick={onNavigateToWizard}
            className="px-6 py-3 rounded-full bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold shadow-md shadow-orange-500/20 transition-all cursor-pointer inline-flex items-center gap-2 uppercase tracking-wider"
          >
            <span>Start Eligibility Assessment</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
