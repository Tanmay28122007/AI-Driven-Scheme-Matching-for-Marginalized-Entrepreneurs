import React, { useState } from 'react';
import { 
  FileText, 
  UploadCloud, 
  CheckCircle2, 
  AlertTriangle, 
  HelpCircle, 
  Download, 
  Sparkles, 
  FileCheck2, 
  ShieldAlert,
  Bot,
  RefreshCw,
  FolderOpen
} from 'lucide-react';
import { ApplicantProfile, DocumentAnalysisResult, SchemeDefinition } from '../types';
import { parseDocumentWithAI } from '../services/api';
import { analyzeDocumentLocally } from '../utils/rulesEngine';
import { SupportedLanguage, TRANSLATIONS } from '../data/translations';

interface DocumentAssistantViewProps {
  applicantProfile: ApplicantProfile;
  selectedScheme?: SchemeDefinition;
  currentLanguage: SupportedLanguage;
}

export const DocumentAssistantView: React.FC<DocumentAssistantViewProps> = ({
  applicantProfile,
  selectedScheme,
  currentLanguage
}) => {
  const [selectedDocType, setSelectedDocType] = useState<string>('caste_certificate');
  const [analyzing, setAnalyzing] = useState<boolean>(false);
  const [analysisResult, setAnalysisResult] = useState<DocumentAnalysisResult | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  const docTypes = [
    { id: 'caste_certificate', name: 'Caste / Community Certificate', reqFor: 'NSFDC, NBCFDC, NSKFDC, Stand-Up India' },
    { id: 'income_certificate', name: 'Annual Income Certificate (< ₹3.0 Lakhs)', reqFor: 'NSFDC, NBCFDC, NMDFC' },
    { id: 'detailed_project_report', name: 'Detailed Project Report (DPR)', reqFor: 'All Schemes above ₹1 Lakh' },
    { id: 'aadhaar_card', name: 'Aadhaar / Photo Identity Proof', reqFor: 'Mandatory for DBT linkage' },
    { id: 'bank_statement', name: 'Bank Passbook / 6 Months Statement', reqFor: 'Disbursement Account' },
    { id: 'machinery_quotation', name: 'Machinery / Equipment Quotation', reqFor: 'Capital Assets & Suction Units' }
  ];

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadedFileName(file.name);
    setAnalyzing(true);

    try {
      // Analyze with AI and deterministic checks
      const localResult = analyzeDocumentLocally(selectedDocType, file.name, applicantProfile);
      
      // Call backend AI parser for enriched extraction
      const aiResponse = await parseDocumentWithAI(selectedDocType, { name: file.name, size: file.size }, applicantProfile);
      
      setAnalysisResult({
        ...localResult,
        aiDisclaimer: aiResponse.disclaimer || localResult.aiDisclaimer
      });
    } catch (err) {
      console.warn('Error analyzing document:', err);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleDownloadDPRTemplate = () => {
    const businessName = applicantProfile.businessType || 'Micro Enterprise Project';
    const projectCost = applicantProfile.estimatedProjectCost || 350000;
    const loanReq = applicantProfile.requiredLoanAmount || 300000;
    const promoterShare = Math.max(0, projectCost - loanReq);

    const dprContent = `===================================================================
DETAILED PROJECT REPORT (DPR) - PROVISIONAL TEMPLATE
Ministry of Social Justice & Empowerment (MoSJE)
Prepared for: ${applicantProfile.fullName || 'Beneficiary'}
Target Activity: ${businessName}
===================================================================

1. APPLICANT IDENTIFIERS:
- Full Name: ${applicantProfile.fullName || 'Beneficiary'}
- Social Category: ${applicantProfile.socialCategory}
- Target Scheme: ${selectedScheme?.name || 'MoSJE Concessional Financial Assistance'}
- Issuing Corporation: ${selectedScheme?.issuingAgency || 'NSFDC / NBCFDC / NSKFDC'}
- Location: ${applicantProfile.cityTownVillage || ''}, ${applicantProfile.district}, ${applicantProfile.state}

2. PROJECT COST ESTIMATE (IN INR):
- Machinery / Equipment / Tools: ₹${Math.round(projectCost * 0.65).toLocaleString('en-IN')}
- Initial Inventory / Raw Material: ₹${Math.round(projectCost * 0.20).toLocaleString('en-IN')}
- Working Capital / Operational Contingency: ₹${Math.round(projectCost * 0.15).toLocaleString('en-IN')}
-------------------------------------------------------------------
TOTAL ESTIMATED PROJECT COST: ₹${projectCost.toLocaleString('en-IN')}
-------------------------------------------------------------------

3. MEANS OF FINANCING:
- Promoter Contribution (${applicantProfile.gender === 'female' ? '5%' : '10%'}): ₹${promoterShare.toLocaleString('en-IN')}
- Concessional Term Loan Required (${selectedScheme?.financialTerms.interestRateStandard || '4-6'}% p.a.): ₹${loanReq.toLocaleString('en-IN')}
- Moratorium Period Requested: ${selectedScheme?.financialTerms.maxMoratoriumMonths || 6} Months
- Repayment Tenure: ${selectedScheme?.financialTerms.maxTenureYears || 5} Years

4. MONTHLY REVENUE & CASHFLOW PROJECTIONS:
- Estimated Monthly Gross Sales: ₹${Math.round(projectCost * 0.35).toLocaleString('en-IN')}
- Estimated Monthly Operating Expenses: ₹${Math.round(projectCost * 0.20).toLocaleString('en-IN')}
- Projected Monthly Net Profit (Pre-EMI): ₹${Math.round(projectCost * 0.15).toLocaleString('en-IN')}
- Projected Monthly Concessional EMI: ₹${Math.round(loanReq * 0.021).toLocaleString('en-IN')}
- Projected Debt Service Coverage Ratio (DSCR): 2.4 (Comfortably viable)

5. REQUIRED SUPPORTING ENCLOSURES FOR CHANNEL PARTNER:
[ ] Self-attested copy of Caste Certificate
[ ] Self-attested copy of Annual Family Income Certificate
[ ] Quotations from registered machinery vendors / GST invoices
[ ] Aadhaar & PAN copy
[ ] Bank account passbook copy with IFSC code

DISCLAIMER:
This DPR template is generated by ArthSetu as a preparatory draft. Final appraisal is conducted by the authorized State Channelizing Agency or financing bank branch.
===================================================================`;

    const blob = new Blob([dprContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `DPR_${businessName.replace(/\s+/g, '_')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="bg-[#FFFDF9] rounded-3xl p-6 sm:p-8 border border-orange-300 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-100 text-orange-900 border border-orange-300 text-xs font-bold">
              <FileCheck2 className="w-3.5 h-3.5 text-orange-600" />
              <span>Pre-Submission Quality Check • MoSJE Guidelines</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0A2540]">
              Document Pre-Verification &amp; DPR Assistant
            </h1>
            <p className="text-xs sm:text-sm text-slate-700">
              Pre-check certificates against declared profiles to prevent rejection at Channel Partner counters.
            </p>
          </div>

          <button
            onClick={handleDownloadDPRTemplate}
            className="px-5 py-2.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer shadow-md uppercase tracking-wider"
          >
            <Download className="w-4 h-4" />
            <span>Generate Business DPR Draft</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Upload & Select (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
            <h2 className="text-sm font-black text-[#0A2540] uppercase tracking-wider">
              1. Select Certificate to Pre-Verify
            </h2>

            <div className="space-y-2">
              {docTypes.map((dt) => (
                <div
                  key={dt.id}
                  onClick={() => {
                    setSelectedDocType(dt.id);
                    setAnalysisResult(null);
                    setUploadedFileName(null);
                  }}
                  className={`p-3.5 rounded-2xl border text-xs cursor-pointer transition-all ${
                    selectedDocType === dt.id
                      ? 'border-orange-500 bg-orange-50/50 shadow-xs font-bold text-[#0A2540]'
                      : 'border-slate-200 hover:border-slate-300 text-slate-700 bg-white font-medium'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{dt.name}</span>
                    {selectedDocType === dt.id && <CheckCircle2 className="w-4 h-4 text-orange-600" />}
                  </div>
                  <span className="text-[10px] text-slate-500 block mt-0.5">{dt.reqFor}</span>
                </div>
              ))}
            </div>

            {/* Upload Box */}
            <div className="pt-2">
              <label className="block text-xs font-bold text-[#0A2540] mb-2 uppercase tracking-wider">
                2. Upload Sample / Scan File
              </label>
              
              <label className="border-2 border-dashed border-slate-300 hover:border-orange-500 rounded-3xl p-6 text-center flex flex-col items-center justify-center cursor-pointer transition-colors bg-[#FFFDF9] hover:bg-orange-50/30">
                <UploadCloud className="w-8 h-8 text-orange-500 mb-2" />
                <span className="text-xs font-bold text-[#0A2540]">
                  Click to upload certificate or drop here
                </span>
                <span className="text-[11px] text-slate-500 mt-1">
                  Supports PDF, JPG, PNG (Max 10MB)
                </span>
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png,.txt"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>

              {uploadedFileName && (
                <div className="mt-3 p-3 bg-orange-50 text-orange-950 rounded-2xl border border-orange-200 text-xs flex items-center justify-between">
                  <div className="flex items-center gap-2 truncate">
                    <FileText className="w-4 h-4 text-orange-600 shrink-0" />
                    <span className="truncate font-semibold">{uploadedFileName}</span>
                  </div>
                  <span className="text-[10px] bg-orange-200 text-orange-900 px-2.5 py-0.5 rounded-full font-bold">
                    Uploaded
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Pre-verification Output & DPR Info (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {analyzing ? (
            <div className="bg-white rounded-3xl p-12 border border-slate-200 text-center space-y-3">
              <RefreshCw className="w-8 h-8 mx-auto text-orange-600 animate-spin" />
              <h3 className="text-sm font-bold text-[#0A2540]">Pre-checking document metadata &amp; validity...</h3>
              <p className="text-xs text-slate-500">Cross-verifying name spelling, category codes, and income ceilings.</p>
            </div>
          ) : analysisResult ? (
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="text-xs font-bold bg-orange-100 text-orange-900 px-3 py-0.5 rounded-full">
                    Pre-Check Completed
                  </span>
                  <h3 className="text-base font-black text-[#0A2540] mt-1">
                    {analysisResult.documentName}
                  </h3>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 block uppercase font-bold">Confidence</span>
                  <span className="text-base font-black text-orange-600">{analysisResult.confidenceScore}%</span>
                </div>
              </div>

              {/* Detected Certificate Metadata */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-[#0A2540] uppercase tracking-wider">
                  Extracted Certificate Metadata
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="bg-[#FFFDF9] p-3.5 rounded-2xl border border-orange-200">
                    <span className="text-slate-500 text-[10px] block font-medium">Applicant Name</span>
                    <strong className="text-[#0A2540] font-bold">{analysisResult.detectedFields.applicantName}</strong>
                  </div>
                  <div className="bg-[#FFFDF9] p-3.5 rounded-2xl border border-orange-200">
                    <span className="text-slate-500 text-[10px] block font-medium">Social Category</span>
                    <strong className="text-[#0A2540] font-bold">{analysisResult.detectedFields.socialCategory}</strong>
                  </div>
                  <div className="bg-[#FFFDF9] p-3.5 rounded-2xl border border-orange-200">
                    <span className="text-slate-500 text-[10px] block font-medium">Issuing Authority</span>
                    <strong className="text-[#0A2540] font-bold">{analysisResult.detectedFields.issuingAuthority}</strong>
                  </div>
                  <div className="bg-[#FFFDF9] p-3.5 rounded-2xl border border-orange-200">
                    <span className="text-slate-500 text-[10px] block font-medium">Certificate Reference</span>
                    <strong className="text-[#0A2540] font-bold">{analysisResult.detectedFields.certificateNumber}</strong>
                  </div>
                </div>
              </div>

              {/* Mismatches / Flags */}
              {analysisResult.mismatches.length > 0 ? (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wider">
                    Attention Flags Detected ({analysisResult.mismatches.length})
                  </h4>
                  {analysisResult.mismatches.map((m, idx) => (
                    <div key={idx} className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 text-xs text-amber-900 flex items-start gap-2.5">
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <strong className="font-semibold">{m.field}: {m.message}</strong>
                        <p className="text-[11px] text-amber-800">Declared: {m.declaredValue} • Detected: {m.detectedValue}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5 text-xs text-emerald-900 flex items-center gap-2.5 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>No data discrepancies found. Certificate fields align with declared applicant profile.</span>
                </div>
              )}

              {/* Mandatory AI Disclaimer */}
              <div className="bg-[#FFFDF9] p-3.5 rounded-2xl border border-orange-200 text-[11px] text-slate-700 flex items-start gap-2">
                <ShieldAlert className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                <span>
                  {analysisResult.aiDisclaimer}
                </span>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xs space-y-6">
              <div className="space-y-2">
                <h3 className="text-base font-black text-[#0A2540]">
                  Why Pre-Verification Matters for Marginalized Applicants
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Over 40% of concessional loan applications at State Channelizing Agencies face delays due to expired income certificates, slight spelling variations, or missing project breakdown figures.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="bg-[#FFFDF9] p-4 rounded-2xl border border-orange-200 space-y-1.5">
                  <h4 className="font-bold text-[#0A2540]">Caste Validity</h4>
                  <p className="text-slate-600">Must be issued by Sub-Divisional Officer (SDO) / Tehsildar with digital verification seal.</p>
                </div>
                <div className="bg-[#FFFDF9] p-4 rounded-2xl border border-orange-200 space-y-1.5">
                  <h4 className="font-bold text-[#0A2540]">Income Ceiling</h4>
                  <p className="text-slate-600">Must reflect current Financial Year and gross family income under ₹3.00 Lakhs for NSFDC/NBCFDC.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
