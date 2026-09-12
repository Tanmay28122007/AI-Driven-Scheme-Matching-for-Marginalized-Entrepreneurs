import React from 'react';
import { 
  ShieldCheck, 
  X, 
  Scale, 
  Lock, 
  HelpCircle, 
  CheckCircle2, 
  AlertCircle,
  Building2,
  FileCheck2,
  Cpu
} from 'lucide-react';
import { SupportedLanguage, TRANSLATIONS } from '../data/translations';

interface TransparencyModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLanguage: SupportedLanguage;
}

export const TransparencyModal: React.FC<TransparencyModalProps> = ({
  isOpen,
  onClose,
  currentLanguage
}) => {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="bg-[#0A2540] text-white p-5 sm:p-6 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-orange-500 flex items-center justify-center text-white shadow-md">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-black text-white">
                ArthSetu System Transparency &amp; Trust Mandate
              </h3>
              <p className="text-xs text-slate-300 font-medium">
                MoSJE Smart India Hackathon 2026 Problem Statement SIH26092
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-2 rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 p-6 overflow-y-auto space-y-6 text-slate-800">
          {/* Core Principle 1: 4 Pillars of Distinction */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>1. Strict 4-Tier Information Classification</span>
            </h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1">
                <span className="font-bold text-emerald-900 block">Tier A: 1,000 Verified Official Schemes</span>
                <p className="text-emerald-800">
                  Comprehensive catalog of 1,000 verified government schemes sourced from official portals (myScheme.gov.in, MSME, MoSJE, MoHUA, NSFDC, NBCFDC, Stand-Up India, and State Directorates) across all 36 States &amp; Union Territories, with granular district-level matching and real-time operational status (Active vs Closed).
                </p>
              </div>

              <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 space-y-1">
                <span className="font-bold text-blue-900 block">Tier B: AI Recommendation Engine</span>
                <p className="text-blue-800">
                  Ranks schemes deterministically according to applicant's social category, state, district, trade, and project size, prioritizing active open schemes over closed schemes, and translates guidelines into multilingual vernacular summaries.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-1">
                <span className="font-bold text-amber-900 block">Tier C: Estimated Financial Simulations</span>
                <p className="text-amber-800">
                  Mathematical EMI, Moratorium, and Interest Savings calculations. These are provisional estimates for applicant planning.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-purple-50 border border-purple-200 space-y-1">
                <span className="font-bold text-purple-900 block">Tier D: Authority Confirmation</span>
                <p className="text-purple-800">
                  Physical document verification, field feasibility appraisal, and sanction letter issuance executed solely by the designated Channel Partner.
                </p>
              </div>
            </div>
          </div>

          {/* Principle 2: Zero Hallucination & Official Verification Guarantee */}
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <Cpu className="w-4 h-4 text-blue-600" />
              <span>2. Zero Hallucination &amp; Live Verification Guarantee</span>
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Under no circumstances does ArthSetu generate or invent imaginary government schemes, interest rates, or eligibility rules. Every scheme in our 1,000-scheme repository contains an authentic official government source URL, gazette/order reference, and real-time operational status. If an inquiry refers to unverified external claims, the system automatically falls back to: 
              <span className="font-semibold text-slate-800 block mt-1 bg-slate-100 p-2 rounded">
                "Information not available in the verified knowledge base. Please verify with the concerned authority."
              </span>
            </p>
          </div>

          {/* Principle 3: Privacy & Security */}
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <Lock className="w-4 h-4 text-purple-600" />
              <span>3. Applicant Privacy Protection</span>
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              No sensitive passwords, OTPs, or financial credentials are ever requested or stored. All eligibility simulations are executed in a sandboxed, secure environment adhering strictly to Indian Digital Personal Data Protection guidelines.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors shadow-md"
          >
            Understood &amp; Close
          </button>
        </div>
      </div>
    </div>
  );
};
