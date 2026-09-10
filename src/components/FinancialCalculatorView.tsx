import React, { useState, useMemo } from 'react';
import { 
  Calculator, 
  TrendingDown, 
  Coins, 
  Clock, 
  Percent, 
  ShieldCheck, 
  HelpCircle, 
  Download, 
  Sparkles,
  ArrowRight,
  Info
} from 'lucide-react';
import { SchemeDefinition } from '../types';
import { VERIFIED_SCHEMES } from '../data/schemesData';
import { SupportedLanguage, TRANSLATIONS } from '../data/translations';

interface FinancialCalculatorViewProps {
  initialScheme?: SchemeDefinition;
  currentLanguage: SupportedLanguage;
}

export const FinancialCalculatorView: React.FC<FinancialCalculatorViewProps> = ({
  initialScheme,
  currentLanguage
}) => {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  const [selectedSchemeId, setSelectedSchemeId] = useState<string>(
    initialScheme?.id || 'nsfdc-term-loan'
  );
  
  const currentScheme = useMemo(() => {
    return VERIFIED_SCHEMES.find(s => s.id === selectedSchemeId) || VERIFIED_SCHEMES[0];
  }, [selectedSchemeId]);

  const [projectCost, setProjectCost] = useState<number>(350000);
  const [loanAmount, setLoanAmount] = useState<number>(300000);
  const [interestRate, setInterestRate] = useState<number>(
    currentScheme.financialTerms.interestRateStandard || 6
  );
  const [tenureYears, setTenureYears] = useState<number>(
    currentScheme.financialTerms.maxTenureYears || 5
  );
  const [moratoriumMonths, setMoratoriumMonths] = useState<number>(6);
  const [commercialRate, setCommercialRate] = useState<number>(13.5);
  const [isWomenApplicant, setIsWomenApplicant] = useState<boolean>(true);

  // Update interest rate when scheme or gender changes
  const handleSchemeChange = (schemeId: string) => {
    setSelectedSchemeId(schemeId);
    const scheme = VERIFIED_SCHEMES.find(s => s.id === schemeId);
    if (scheme) {
      const rate = isWomenApplicant
        ? scheme.financialTerms.interestRateConcessionalWomen
        : scheme.financialTerms.interestRateStandard;
      setInterestRate(rate);
      setTenureYears(scheme.financialTerms.maxTenureYears);
      setMoratoriumMonths(Math.min(scheme.financialTerms.maxMoratoriumMonths, 6));
    }
  };

  const handleGenderToggle = (isFemale: boolean) => {
    setIsWomenApplicant(isFemale);
    if (currentScheme) {
      setInterestRate(
        isFemale
          ? currentScheme.financialTerms.interestRateConcessionalWomen
          : currentScheme.financialTerms.interestRateStandard
      );
    }
  };

  // Financial Calculations
  const calculations = useMemo(() => {
    const totalMonths = tenureYears * 12;
    const repaymentMonths = Math.max(12, totalMonths - moratoriumMonths);
    const monthlyRate = interestRate / 12 / 100;
    
    // Concessional EMI
    let concessionalEMI = 0;
    if (monthlyRate > 0) {
      const factor = Math.pow(1 + monthlyRate, repaymentMonths);
      concessionalEMI = (loanAmount * monthlyRate * factor) / (factor - 1);
    } else {
      concessionalEMI = loanAmount / repaymentMonths;
    }

    const totalConcessionalRepayment = Math.round(concessionalEMI * repaymentMonths);
    const totalConcessionalInterest = Math.max(0, totalConcessionalRepayment - loanAmount);
    
    // Commercial Comparison
    const commMonthlyRate = commercialRate / 12 / 100;
    const commFactor = Math.pow(1 + commMonthlyRate, repaymentMonths);
    const commercialEMI = (loanAmount * commMonthlyRate * commFactor) / (commFactor - 1);
    const totalCommercialRepayment = Math.round(commercialEMI * repaymentMonths);
    const totalCommercialInterest = Math.max(0, totalCommercialRepayment - loanAmount);
    
    const totalInterestSaved = Math.max(0, totalCommercialInterest - totalConcessionalInterest);
    const promoterContribution = Math.max(0, projectCost - loanAmount);
    const promoterPct = projectCost > 0 ? (promoterContribution / projectCost) * 100 : 0;
    const loanPct = projectCost > 0 ? (loanAmount / projectCost) * 100 : 0;

    // Generate yearly breakdown
    const yearlyBreakdown = [];
    let remainingPrincipal = loanAmount;
    
    for (let y = 1; y <= tenureYears; y++) {
      let yearlyInterest = 0;
      let yearlyPrincipal = 0;
      
      const monthsInThisYear = 12;
      for (let m = 1; m <= monthsInThisYear; m++) {
        const currentMonthIndex = (y - 1) * 12 + m;
        if (currentMonthIndex <= moratoriumMonths) {
          // Moratorium phase (interest only or holiday)
          yearlyInterest += (remainingPrincipal * monthlyRate);
        } else {
          const interestPortion = remainingPrincipal * monthlyRate;
          const principalPortion = Math.min(remainingPrincipal, concessionalEMI - interestPortion);
          yearlyInterest += interestPortion;
          yearlyPrincipal += principalPortion;
          remainingPrincipal = Math.max(0, remainingPrincipal - principalPortion);
        }
      }
      
      yearlyBreakdown.push({
        year: y,
        principalPaid: Math.round(yearlyPrincipal),
        interestPaid: Math.round(yearlyInterest),
        remainingPrincipal: Math.round(remainingPrincipal)
      });
    }

    return {
      concessionalEMI: Math.round(concessionalEMI),
      totalConcessionalRepayment,
      totalConcessionalInterest: Math.round(totalConcessionalInterest),
      commercialEMI: Math.round(commercialEMI),
      totalCommercialRepayment,
      totalCommercialInterest: Math.round(totalCommercialInterest),
      totalInterestSaved: Math.round(totalInterestSaved),
      promoterContribution: Math.round(promoterContribution),
      promoterPct: Math.round(promoterPct * 10) / 10,
      loanPct: Math.round(loanPct * 10) / 10,
      repaymentMonths,
      yearlyBreakdown
    };
  }, [projectCost, loanAmount, interestRate, tenureYears, moratoriumMonths, commercialRate]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="bg-[#FFFDF9] rounded-3xl p-6 sm:p-8 border border-orange-300 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-100 text-orange-900 border border-orange-300 text-xs font-bold">
              <Calculator className="w-3.5 h-3.5 text-orange-600" />
              <span>Concessional Credit Simulator • MoSJE Guidelines</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0A2540]">
              MoSJE Concessional Loan &amp; EMI Calculator
            </h1>
            <p className="text-xs sm:text-sm text-slate-700">
              Simulate exact repayment schedules, promoter margin contribution, and substantial savings over commercial loans.
            </p>
          </div>

          <div className="bg-orange-500 text-white px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider shadow-md shrink-0">
            {t.estimated_calc_badge}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Form Controls (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-6">
          <h2 className="text-base font-black text-[#0A2540] border-b border-slate-100 pb-3 uppercase tracking-wider">
            Financial Parameters
          </h2>

          {/* Scheme Preset Selector */}
          <div>
            <label className="block text-xs font-bold text-[#0A2540] mb-1.5">
              Select Verified Scheme
            </label>
            <select
              value={selectedSchemeId}
              onChange={(e) => handleSchemeChange(e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 bg-white font-semibold text-[#0A2540] focus:ring-2 focus:ring-orange-500"
            >
              {VERIFIED_SCHEMES.map((scheme) => (
                <option key={scheme.id} value={scheme.id}>
                  {scheme.issuingAgency} - {scheme.name} ({scheme.financialTerms.interestRateStandard}% p.a.)
                </option>
              ))}
            </select>
          </div>

          {/* Gender Concession Switch */}
          <div className="bg-[#FFFDF9] p-4 rounded-2xl border border-orange-300 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-[#0A2540] block">Women Entrepreneur Concession</span>
              <span className="text-[11px] text-slate-600">Applies 0.5%–1% interest rate rebate</span>
            </div>
            <div className="flex bg-slate-200 p-0.5 rounded-full">
              <button
                type="button"
                onClick={() => handleGenderToggle(true)}
                className={`px-3.5 py-1 text-xs font-bold rounded-full transition-colors cursor-pointer ${
                  isWomenApplicant ? 'bg-orange-500 text-white shadow-xs' : 'text-slate-700 hover:text-slate-900'
                }`}
              >
                Yes (Rebate)
              </button>
              <button
                type="button"
                onClick={() => handleGenderToggle(false)}
                className={`px-3.5 py-1 text-xs font-bold rounded-full transition-colors cursor-pointer ${
                  !isWomenApplicant ? 'bg-[#0A2540] text-white shadow-xs' : 'text-slate-700 hover:text-slate-900'
                }`}
              >
                Standard
              </button>
            </div>
          </div>

          {/* Project Cost */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-bold text-[#0A2540]">Total Project Cost (₹)</label>
              <span className="text-xs font-extrabold text-[#0A2540]">₹{projectCost.toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min="50000"
              max="5000000"
              step="25000"
              value={projectCost}
              onChange={(e) => {
                const val = parseInt(e.target.value);
                setProjectCost(val);
                setLoanAmount(Math.round(val * 0.85));
              }}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
            />
          </div>

          {/* Loan Assistance Amount */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-bold text-[#0A2540]">Loan Assistance (₹)</label>
              <span className="text-xs font-black text-orange-600">₹{loanAmount.toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min="25000"
              max={projectCost}
              step="10000"
              value={loanAmount}
              onChange={(e) => setLoanAmount(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
            />
            <div className="flex justify-between text-[11px] text-slate-600 mt-1 font-medium">
              <span>Promoter Share: ₹{calculations.promoterContribution.toLocaleString('en-IN')} ({calculations.promoterPct}%)</span>
              <span>Loan Share: {calculations.loanPct}%</span>
            </div>
          </div>

          {/* Interest Rate Slider */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-bold text-[#0A2540]">Concessional Interest Rate (% p.a.)</label>
              <span className="text-xs font-black text-orange-600">{interestRate}% p.a.</span>
            </div>
            <input
              type="range"
              min="3"
              max="12"
              step="0.25"
              value={interestRate}
              onChange={(e) => setInterestRate(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
            />
          </div>

          {/* Tenure (Years) */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-bold text-[#0A2540]">Repayment Tenure</label>
              <span className="text-xs font-black text-[#0A2540]">{tenureYears} Years ({tenureYears * 12} Months)</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              step="1"
              value={tenureYears}
              onChange={(e) => setTenureYears(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0A2540]"
            />
          </div>

          {/* Moratorium Period (Months) */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-bold text-[#0A2540]">Moratorium / Repayment Holiday</label>
              <span className="text-xs font-black text-orange-700">{moratoriumMonths} Months</span>
            </div>
            <input
              type="range"
              min="0"
              max="24"
              step="3"
              value={moratoriumMonths}
              onChange={(e) => setMoratoriumMonths(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
            />
            <span className="text-[11px] text-slate-500 mt-1 block">
              Repayment of principal begins only after the moratorium period ends.
            </span>
          </div>
        </div>

        {/* Right Output Dashboard (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Main Key Figures */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Concessional Monthly EMI */}
            <div className="bg-[#0A2540] text-white rounded-3xl p-6 relative overflow-hidden shadow-md border border-[#0D3155]">
              <span className="text-xs font-bold text-orange-300 block uppercase tracking-wider">
                Concessional Monthly EMI
              </span>
              <div className="text-3xl sm:text-4xl font-black mt-2 text-white">
                ₹{calculations.concessionalEMI.toLocaleString('en-IN')}
              </div>
              <p className="text-xs text-slate-300 mt-2">
                Payable for {calculations.repaymentMonths} months after {moratoriumMonths} months moratorium.
              </p>
            </div>

            {/* Total Interest Saved vs Commercial Bank */}
            <div className="bg-[#FFFDF9] text-[#0A2540] rounded-3xl p-6 relative overflow-hidden shadow-xs border border-orange-300">
              <span className="text-xs font-extrabold text-orange-600 block uppercase tracking-wider">
                Total Interest Saved vs Bank
              </span>
              <div className="text-3xl sm:text-4xl font-black mt-2 text-orange-600">
                ₹{calculations.totalInterestSaved.toLocaleString('en-IN')}
              </div>
              <p className="text-xs text-slate-600 mt-2 font-medium">
                Compared to standard commercial lending rates (~13.5% p.a.).
              </p>
            </div>
          </div>

          {/* Comparison Breakdown Table */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-sm font-black text-[#0A2540] flex items-center justify-between">
              <span>Financial Comparison (MoSJE Concessional vs Commercial Bank)</span>
              <span className="text-xs font-semibold text-slate-500">Principal: ₹{loanAmount.toLocaleString('en-IN')}</span>
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2.5 font-bold">Parameter</th>
                    <th className="py-2.5 font-bold text-orange-600">MoSJE Scheme ({interestRate}%)</th>
                    <th className="py-2.5 font-bold text-[#0A2540]">Commercial Bank ({commercialRate}%)</th>
                    <th className="py-2.5 font-bold text-emerald-700">Beneficiary Benefit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  <tr>
                    <td className="py-2.5 text-slate-600">Monthly EMI</td>
                    <td className="py-2.5 font-black text-orange-600">₹{calculations.concessionalEMI.toLocaleString('en-IN')}</td>
                    <td className="py-2.5 text-slate-900 font-bold">₹{calculations.commercialEMI.toLocaleString('en-IN')}</td>
                    <td className="py-2.5 font-black text-emerald-600">Saves ₹{(calculations.commercialEMI - calculations.concessionalEMI).toLocaleString('en-IN')}/mo</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 text-slate-600">Total Interest Payable</td>
                    <td className="py-2.5 font-black text-orange-600">₹{calculations.totalConcessionalInterest.toLocaleString('en-IN')}</td>
                    <td className="py-2.5 text-slate-900 font-bold">₹{calculations.totalCommercialInterest.toLocaleString('en-IN')}</td>
                    <td className="py-2.5 font-black text-emerald-600">Saves ₹{calculations.totalInterestSaved.toLocaleString('en-IN')}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 text-slate-600">Total Repayment Amount</td>
                    <td className="py-2.5 font-black text-orange-600">₹{calculations.totalConcessionalRepayment.toLocaleString('en-IN')}</td>
                    <td className="py-2.5 text-slate-900 font-bold">₹{calculations.totalCommercialRepayment.toLocaleString('en-IN')}</td>
                    <td className="py-2.5 font-black text-emerald-600">Subsidized</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Disclaimer */}
            <div className="bg-[#FFFDF9] p-3.5 rounded-2xl border border-orange-200 text-[11px] text-slate-700 flex items-start gap-2">
              <Info className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
              <span>
                {t.estimated_calc_disclaimer} Final interest compounding and subsidy credits are executed at the branch level.
              </span>
            </div>
          </div>

          {/* Year-by-Year Amortization Schedule Preview */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3">
            <h3 className="text-sm font-black text-[#0A2540]">
              Year-by-Year Loan Amortization Schedule
            </h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2 font-bold">Year</th>
                    <th className="py-2 font-bold">Principal Repaid (₹)</th>
                    <th className="py-2 font-bold">Interest Repaid (₹)</th>
                    <th className="py-2 font-bold">Balance Principal (₹)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {calculations.yearlyBreakdown.map((row) => (
                    <tr key={row.year}>
                      <td className="py-2 font-bold text-[#0A2540]">Year {row.year}</td>
                      <td className="py-2 font-black text-orange-600">₹{row.principalPaid.toLocaleString('en-IN')}</td>
                      <td className="py-2 text-slate-600 font-medium">₹{row.interestPaid.toLocaleString('en-IN')}</td>
                      <td className="py-2 font-bold text-slate-900">₹{row.remainingPrincipal.toLocaleString('en-IN')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
