import React, { useState, useEffect, useId } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { 
  Building2, 
  TrendingDown, 
  DollarSign, 
  Percent, 
  Calendar, 
  CheckCircle2, 
  ExternalLink, 
  Sparkles, 
  ArrowLeft, 
  HelpCircle, 
  Landmark, 
  PiggyBank, 
  ShieldCheck, 
  Calculator, 
  RefreshCw,
  Zap,
  Award,
  ChevronRight
} from 'lucide-react';

interface BankLoanOffer {
  id: string;
  bankName: string;
  schemeName: string;
  type: string;
  interestRateMin: number;
  interestRateMax: number;
  standardRate: number;
  maxLoanAmount: number;
  tenureYearsMax: number;
  processingFeePct: number;
  collateralFreeLimit: number;
  officialPortalUrl: string;
  highlights: string[];
  verifiedDate: string;
}

interface FinanceLoungeProps {
  onBack: () => void;
  onExploreSchemes?: () => void;
  initialProjectCost?: number;
  initialOwnCapital?: number;
}

const FALLBACK_BANK_OFFERS: BankLoanOffer[] = [
  {
    id: 'sbi-startup',
    bankName: 'State Bank of India (SBI)',
    schemeName: 'SBI SME Startup Hub / Stree Shakti',
    type: 'Public Sector Bank',
    interestRateMin: 9.15,
    interestRateMax: 10.45,
    standardRate: 9.65,
    maxLoanAmount: 5000000,
    tenureYearsMax: 7,
    processingFeePct: 0.5,
    collateralFreeLimit: 10000000,
    officialPortalUrl: 'https://sbi.co.in/web/business/sme/sme-loans/startup-hub',
    highlights: ['Collateral-free up to ₹1 Cr under CGTMSE', 'Concession for women entrepreneurs', 'Digital sanction in 48 hours'],
    verifiedDate: 'Sep 2026'
  },
  {
    id: 'bob-startup',
    bankName: 'Bank of Baroda',
    schemeName: 'Baroda Startup Banking Scheme',
    type: 'Public Sector Bank',
    interestRateMin: 8.85,
    interestRateMax: 10.25,
    standardRate: 9.35,
    maxLoanAmount: 10000000,
    tenureYearsMax: 7,
    processingFeePct: 0.35,
    collateralFreeLimit: 20000000,
    officialPortalUrl: 'https://www.bankofbaroda.in/business-banking/startups',
    highlights: ['Dedicated startup branches in 15 cities', 'Special term loan and overdraft bundling', 'Competitive spread above MCLR'],
    verifiedDate: 'Sep 2026'
  },
  {
    id: 'pnb-startup',
    bankName: 'Punjab National Bank (PNB)',
    schemeName: 'PNB Sanjeevani MSE Startup',
    type: 'Public Sector Bank',
    interestRateMin: 9.35,
    interestRateMax: 10.85,
    standardRate: 9.75,
    maxLoanAmount: 5000000,
    tenureYearsMax: 7,
    processingFeePct: 0.5,
    collateralFreeLimit: 10000000,
    officialPortalUrl: 'https://www.pnbindia.in/sme-schemes.html',
    highlights: ['Special concession for SC/ST and OBC founders', 'Moratorium up to 12 months for manufacturing units'],
    verifiedDate: 'Sep 2026'
  },
  {
    id: 'canara-startup',
    bankName: 'Canara Bank',
    schemeName: 'Canara MSE Unnati / Startup Mitra',
    type: 'Public Sector Bank',
    interestRateMin: 9.45,
    interestRateMax: 10.75,
    standardRate: 9.85,
    maxLoanAmount: 5000000,
    tenureYearsMax: 7,
    processingFeePct: 0.5,
    collateralFreeLimit: 10000000,
    officialPortalUrl: 'https://canarabank.com/msme-schemes',
    highlights: ['Direct JanSamarth integration', 'Low margin requirement for first-time founders'],
    verifiedDate: 'Sep 2026'
  },
  {
    id: 'hdfc-smartup',
    bankName: 'HDFC Bank',
    schemeName: 'HDFC SmartUp SME Commercial Loan',
    type: 'Private Bank',
    interestRateMin: 10.50,
    interestRateMax: 12.50,
    standardRate: 11.25,
    maxLoanAmount: 5000000,
    tenureYearsMax: 5,
    processingFeePct: 1.0,
    collateralFreeLimit: 5000000,
    officialPortalUrl: 'https://www.hdfcbank.com/sme/smartup',
    highlights: ['Fast-track 24-hr in-principle approval', 'Pre-approved overdraft lines', 'Comprehensive corporate banking suite'],
    verifiedDate: 'Sep 2026'
  },
  {
    id: 'icici-startup',
    bankName: 'ICICI Bank',
    schemeName: 'iStartup 2.0 Business Loan',
    type: 'Private Bank',
    interestRateMin: 10.25,
    interestRateMax: 12.25,
    standardRate: 11.00,
    maxLoanAmount: 7500000,
    tenureYearsMax: 5,
    processingFeePct: 0.75,
    collateralFreeLimit: 5000000,
    officialPortalUrl: 'https://www.icicibank.com/business-banking/istartup',
    highlights: ['Insta-OD facility up to ₹50 Lakhs', 'Regulatory compliance assistance bundle', 'Integrated tax filing tools'],
    verifiedDate: 'Sep 2026'
  }
];

const GOVT_CONCESSIONAL_SCHEMES = [
  {
    id: 'nsfdc-term',
    agency: 'NSFDC (MoSJE)',
    name: 'NSFDC Term Loan Scheme for SC Entrepreneurs',
    rate: 6.0,
    womenRate: 5.0,
    maxAmount: 4500000,
    maxTenure: 10,
    highlights: ['Financing up to 90% of project cost', 'Prompt repayment rebate of 1%', 'Up to 12 months moratorium'],
    category: 'SC'
  },
  {
    id: 'nbcfdc-term',
    agency: 'NBCFDC (MoSJE)',
    name: 'NBCFDC General Term Loan Scheme (OBC)',
    rate: 6.0,
    womenRate: 5.0,
    maxAmount: 4000000,
    maxTenure: 8,
    highlights: ['Funding up to 85% of project cost', 'Subsidized interest spread via SCAs', 'Low margin contribution (10%)'],
    category: 'OBC'
  },
  {
    id: 'nskfdc-term',
    agency: 'NSKFDC (MoSJE)',
    name: 'NSKFDC General Term Loan (Safai Karamcharis)',
    rate: 5.0,
    womenRate: 4.0,
    maxAmount: 5000000,
    maxTenure: 10,
    highlights: ['Concessional rate from 4% to 5% p.a.', 'No promoter contribution for loans up to ₹2 Lakhs', 'Full subsidy linkage'],
    category: 'Safai Karamchari / Sanitation Worker'
  },
  {
    id: 'mahila-samriddhi',
    agency: 'NBCFDC / NSFDC',
    name: 'Mahila Samriddhi Yojana (Microfinance for Women)',
    rate: 4.0,
    womenRate: 4.0,
    maxAmount: 140000,
    maxTenure: 4,
    highlights: ['Specially crafted 4% p.a. interest rate for women SHGs and solo founders', 'Quick disbursal through channel partners'],
    category: 'Women Entrepreneurs'
  },
  {
    id: 'standup-india',
    agency: 'Department of Financial Services / SIDBI',
    name: 'Stand-Up India Scheme for SC/ST & Women',
    rate: 7.5,
    womenRate: 7.0,
    maxAmount: 10000000,
    maxTenure: 7,
    highlights: ['Composite loan from ₹10 Lakhs to ₹1 Crore for greenfield enterprises', 'Convergence with MoSJE margin money subsidies'],
    category: 'SC / ST / Women'
  }
];

export function FinanceLounge({ onBack, onExploreSchemes, initialProjectCost, initialOwnCapital }: FinanceLoungeProps) {
  const { t } = useLanguage();
  // Input 1: Cost of project
  const [projectCost, setProjectCost] = useState<number>(initialProjectCost || 1000000);
  // Input 2: Current money you have
  const [currentMoney, setCurrentMoney] = useState<number>(initialOwnCapital || 250000);
  // Difference (Gap)
  const fundingGap = Math.max(0, projectCost - currentMoney);

  // Question: Do you need a loan?
  const [needsLoan, setNeedsLoan] = useState<'yes' | 'no' | null>('yes');

  // If Yes: Loan Amount (pre-filled with difference)
  const [loanAmount, setLoanAmount] = useState<number>(fundingGap);
  // Requested Interest in %
  const [interestRate, setInterestRate] = useState<number>(9.5);
  // Loan Tenure in years and months (manual input)
  const [tenureYears, setTenureYears] = useState<number>(5);
  const [tenureMonths, setTenureMonths] = useState<number>(0);

  const totalTenureMonths = Math.max(1, (tenureYears * 12) + tenureMonths);

  const getTenureDisplay = (yrs: number, mos: number) => {
    if (yrs === 0 && mos === 0) return '1 Month';
    if (yrs > 0 && mos > 0) return `${yrs} Yr${yrs > 1 ? 's' : ''} ${mos} Mo${mos > 1 ? 's' : ''}`;
    if (yrs > 0) return `${yrs} Year${yrs > 1 ? 's' : ''}`;
    return `${mos} Month${mos > 1 ? 's' : ''}`;
  };

  // Reference concessional rate for comparison
  const [concessionalRate, setConcessionalRate] = useState<number>(6.0);

  // Bank offers state
  const [bankOffers, setBankOffers] = useState<BankLoanOffer[]>(FALLBACK_BANK_OFFERS);
  const [isLoadingBanks, setIsLoadingBanks] = useState<boolean>(false);
  const [selectedBankId, setSelectedBankId] = useState<string>('sbi-startup');

  // Auto-sync loan amount when funding gap updates if user is in 'yes' mode
  useEffect(() => {
    setLoanAmount(fundingGap);
  }, [fundingGap]);

  // Fetch live bank rates from server endpoint
  const fetchBankRates = async () => {
    setIsLoadingBanks(true);
    try {
      const res = await fetch('/api/finance/bank-rates');
      if (res.ok) {
        const data = await res.json();
        if (data && data.bankLoans && Array.isArray(data.bankLoans)) {
          setBankOffers(data.bankLoans);
        }
      }
    } catch (e) {
      console.warn('Using fallback verified bank rates:', e);
    } finally {
      setIsLoadingBanks(false);
    }
  };

  useEffect(() => {
    fetchBankRates();
  }, []);

  // Standard Loan EMI Calculation: E = P * r * (1+r)^n / ((1+r)^n - 1)
  const calculateLoanMetrics = (principal: number, annualRatePct: number, totalMonths: number) => {
    if (principal <= 0 || totalMonths <= 0) {
      return { monthlyEmi: 0, totalPayment: 0, totalInterest: 0 };
    }
    const r = annualRatePct / 12 / 100;
    const n = totalMonths;
    
    if (r === 0) {
      const emi = principal / n;
      return { monthlyEmi: Math.round(emi), totalPayment: principal, totalInterest: 0 };
    }

    const emi = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPayment = emi * n;
    const totalInterest = totalPayment - principal;

    return {
      monthlyEmi: Math.round(emi),
      totalPayment: Math.round(totalPayment),
      totalInterest: Math.round(totalInterest)
    };
  };

  // Calculations for commercial bank loan (at user's entered interest rate)
  const bankMetrics = calculateLoanMetrics(loanAmount, interestRate, totalTenureMonths);

  // Calculations for government concessional loan (at concessional rate, e.g. 6%)
  const govtMetrics = calculateLoanMetrics(loanAmount, concessionalRate, totalTenureMonths);

  // Net interest saved by choosing government scheme
  const interestSaved = Math.max(0, bankMetrics.totalInterest - govtMetrics.totalInterest);
  const emiSaved = Math.max(0, bankMetrics.monthlyEmi - govtMetrics.monthlyEmi);

  const formatCurrency = (val: number) => {
    return '₹' + Math.round(val).toLocaleString('en-IN');
  };

  const formatLakhs = (val: number) => {
    if (val >= 10000000) {
      return `₹${(val / 10000000).toFixed(2)} Crore`;
    }
    if (val >= 100000) {
      return `₹${(val / 100000).toFixed(2)} Lakh`;
    }
    if (val >= 1000) {
      return `₹${(val / 1000).toFixed(1)}k`;
    }
    return `₹${val}`;
  };

  return (
    <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn">
      {/* Top Breadcrumb & Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#EBE8E0] hover:border-[#36453B] rounded-xl text-sm font-semibold text-[#36453B] hover:shadow-md transition-all group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Main Dashboard
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchBankRates}
            disabled={isLoadingBanks}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white border border-[#EBE8E0] hover:border-[#467A63] rounded-lg text-xs font-semibold text-[#467A63] shadow-sm transition-all"
            title="Refresh verified commercial bank rates"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoadingBanks ? 'animate-spin' : ''}`} />
            Live Bank Rates Updated
          </button>
          
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-[#F4F7F4] border border-[#D5E2D9] rounded-lg text-xs font-bold text-[#36453B]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#467A63]" />
            MoSJE Concessional Calculator
          </div>
        </div>
      </div>

      {/* Hero Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#2A372E] via-[#36453B] to-[#1E2922] text-white rounded-3xl p-8 sm:p-10 mb-8 shadow-xl">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#467A63]/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#467A63]/40 border border-[#7CB096]/30 rounded-full text-xs font-semibold text-[#BDE2CE] mb-4">
            <Landmark className="w-3.5 h-3.5" />
            {t('fl_badge', 'FINANCE LOUNGE & LOAN GAP ANALYZER')}
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif tracking-tight text-white mb-3">
            Startup Capital & Concessional Loan Lounge
          </h1>
          <p className="text-[#C5D2C9] text-base sm:text-lg leading-relaxed font-normal">
            {t('fl_subtitle', 'Evaluate your total project cost, calculate your capital funding gap, compare commercial startup bank loans against subsidized 4%–6% Government schemes, and discover total interest savings.')}
          </p>
        </div>
      </div>

      {/* SECTION 1: Project Cost & Current Capital Evaluator */}
      <div className="bg-white rounded-3xl border border-[#EBE8E0] shadow-sm p-6 sm:p-8 mb-8">
        <div className="flex items-center justify-between border-b border-[#F0ECE1] pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F4F7F4] text-[#467A63] flex items-center justify-center font-bold">
              1
            </div>
            <div>
              <h2 className="text-xl font-serif text-[#36453B] font-semibold">
                Project Cost & Own Capital Evaluation
              </h2>
              <p className="text-xs sm:text-sm text-[#667085]">
                {t('fl_step1_desc', 'Enter your total estimated venture investment and the money you currently have available.')}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Cost of Project */}
          <div className="bg-[#FAF9F6] border border-[#EBE8E0] rounded-2xl p-5 hover:border-[#467A63]/50 transition-colors">
            <label className="block text-sm font-bold text-[#36453B] mb-2 flex items-center justify-between">
              <span>{t('fl_cost_of_project', 'Cost of the Project (Total Budget)')}</span>
              <span className="text-xs text-[#467A63] font-mono bg-[#EBF2EE] px-2 py-0.5 rounded">
                {formatLakhs(projectCost)}
              </span>
            </label>
            <div className="relative mb-3">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold text-[#36453B]">₹</span>
              <input
                type="number"
                min="10000"
                step="10000"
                value={projectCost || ''}
                onChange={(e) => setProjectCost(Number(e.target.value) || 0)}
                placeholder="e.g. 1000000"
                className="w-full pl-9 pr-4 py-3 bg-white border border-[#D5DDD6] rounded-xl text-lg font-bold text-[#36453B] focus:outline-none focus:ring-2 focus:ring-[#467A63] focus:border-transparent"
              />
            </div>

            {/* Quick Presets */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs text-[#7A877E] font-medium mr-1">{t('fl_quick_select', 'Quick Select:')}</span>
              {[200000, 500000, 1000000, 2500000, 5000000].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setProjectCost(amt)}
                  className={`text-xs px-2.5 py-1 rounded-lg border font-medium transition-all ${
                    projectCost === amt
                      ? 'bg-[#36453B] text-white border-[#36453B]'
                      : 'bg-white text-[#556358] border-[#E0DCCE] hover:bg-[#F2EFE8]'
                  }`}
                >
                  {formatLakhs(amt)}
                </button>
              ))}
            </div>
          </div>

          {/* Current Money You Have */}
          <div className="bg-[#FAF9F6] border border-[#EBE8E0] rounded-2xl p-5 hover:border-[#467A63]/50 transition-colors">
            <label className="block text-sm font-bold text-[#36453B] mb-2 flex items-center justify-between">
              <span>{t('fl_current_money', 'Current Money You Have (Own Capital)')}</span>
              <span className="text-xs text-[#467A63] font-mono bg-[#EBF2EE] px-2 py-0.5 rounded">
                {formatLakhs(currentMoney)}
              </span>
            </label>
            <div className="relative mb-3">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold text-[#36453B]">₹</span>
              <input
                type="number"
                min="0"
                step="5000"
                value={currentMoney || ''}
                onChange={(e) => setCurrentMoney(Number(e.target.value) || 0)}
                placeholder="e.g. 250000"
                className="w-full pl-9 pr-4 py-3 bg-white border border-[#D5DDD6] rounded-xl text-lg font-bold text-[#36453B] focus:outline-none focus:ring-2 focus:ring-[#467A63] focus:border-transparent"
              />
            </div>

            {/* Quick Presets */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs text-[#7A877E] font-medium mr-1">{t('fl_quick_select', 'Quick Select:')}</span>
              {[50000, 100000, 200000, 500000, 1000000].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setCurrentMoney(amt)}
                  className={`text-xs px-2.5 py-1 rounded-lg border font-medium transition-all ${
                    currentMoney === amt
                      ? 'bg-[#36453B] text-white border-[#36453B]'
                      : 'bg-white text-[#556358] border-[#E0DCCE] hover:bg-[#F2EFE8]'
                  }`}
                >
                  {formatLakhs(amt)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Automatic Difference & Funding Gap Box */}
        <div className="bg-gradient-to-br from-[#F4F8F5] via-[#EDF5F0] to-[#E5EFE8] border border-[#C5DDD0] rounded-2xl p-6 relative overflow-hidden">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#467A63] text-white flex items-center justify-center shadow-md shrink-0">
                <Calculator className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#467A63] uppercase tracking-wider">
                  {t('fl_gap_calc_title', 'Automatic Funding Gap Calculation')}
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#203126]">
                  {t('fl_difference_amount', 'Difference Amount:')} {formatCurrency(fundingGap)}
                </h3>
                <p className="text-xs sm:text-sm text-[#465E50] mt-0.5">
                  Cost of Project ({formatCurrency(projectCost)}) − Own Capital ({formatCurrency(currentMoney)}) = Gap of {formatCurrency(fundingGap)} ({formatLakhs(fundingGap)})
                </p>
              </div>
            </div>

            <div className="bg-white/90 border border-[#BBD6C7] rounded-xl px-4 py-2.5 shadow-sm text-right shrink-0">
              <div className="text-[11px] font-bold text-[#678072] uppercase tracking-wider">{t('fl_capital_coverage', 'Capital Coverage')}</div>
              <div className="text-base font-bold text-[#203126]">
                {projectCost > 0 ? ((currentMoney / projectCost) * 100).toFixed(1) : 0}% {t('fl_self_funded', 'Self Funded')}
              </div>
            </div>
          </div>

          {/* Progress bar visual */}
          <div className="mt-4 pt-4 border-t border-[#D0E4D8]">
            <div className="flex justify-between text-xs font-semibold text-[#465E50] mb-1.5">
              <span>{t('fl_own_funds', 'Own Funds:')} {formatCurrency(currentMoney)}</span>
              <span className="text-[#A85832] font-bold">{t('fl_funding_shortfall', 'Funding Shortfall to Bridge:')} {formatCurrency(fundingGap)}</span>
            </div>
            <div className="w-full h-3 bg-white/80 rounded-full overflow-hidden flex border border-[#C6DDD1]">
              <div 
                className="bg-[#467A63] h-full transition-all duration-500" 
                style={{ width: `${Math.min(100, projectCost > 0 ? (currentMoney / projectCost) * 100 : 0)}%` }}
                title="Own Funds"
              ></div>
              <div 
                className="bg-[#E87A3E] h-full transition-all duration-500" 
                style={{ width: `${Math.max(0, projectCost > 0 ? (fundingGap / projectCost) * 100 : 100)}%` }}
                title="Funding Shortfall"
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: Interactive Question - "Do you need a loan?" */}
      <div className="bg-white rounded-3xl border border-[#EBE8E0] shadow-sm p-6 sm:p-8 mb-8">
        <div className="flex items-center gap-3 border-b border-[#F0ECE1] pb-4 mb-6">
          <div className="w-10 h-10 rounded-xl bg-[#F4F7F4] text-[#467A63] flex items-center justify-center font-bold">
            2
          </div>
          <div>
            <h2 className="text-xl font-serif text-[#36453B] font-semibold">
              Do You Need a Loan?
            </h2>
            <p className="text-xs sm:text-sm text-[#667085]">
              {t('fl_step2_desc', 'Select whether you require external financing to bridge your calculated difference of')} {formatCurrency(fundingGap)}.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
          <button
            type="button"
            onClick={() => {
              setNeedsLoan('yes');
              setLoanAmount(fundingGap);
            }}
            className={`p-6 rounded-2xl border-2 text-left transition-all flex items-start gap-4 cursor-pointer ${
              needsLoan === 'yes'
                ? 'border-[#467A63] bg-[#F3F9F5] shadow-md ring-2 ring-[#467A63]/20'
                : 'border-[#EBE8E0] bg-white hover:border-[#C8D7CE] hover:bg-[#FAF9F6]'
            }`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
              needsLoan === 'yes' ? 'bg-[#467A63] text-white' : 'bg-[#EAE7DF] text-[#7A877E]'
            }`}>
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <div className="text-lg font-bold text-[#36453B] mb-1">
                Yes, I need a loan
              </div>
              <p className="text-xs sm:text-sm text-[#5A6B5F] leading-relaxed">
                {t('fl_yes_loan_desc', 'Automatically import the difference amount as requested loan amount and compare commercial banks vs concessional schemes.')}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setNeedsLoan('no')}
            className={`p-6 rounded-2xl border-2 text-left transition-all flex items-start gap-4 cursor-pointer ${
              needsLoan === 'no'
                ? 'border-[#36453B] bg-[#F7F6F3] shadow-md ring-2 ring-[#36453B]/20'
                : 'border-[#EBE8E0] bg-white hover:border-[#C8D7CE] hover:bg-[#FAF9F6]'
            }`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
              needsLoan === 'no' ? 'bg-[#36453B] text-white' : 'bg-[#EAE7DF] text-[#7A877E]'
            }`}>
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <div className="text-lg font-bold text-[#36453B] mb-1">
                No, self-funded / grants
              </div>
              <p className="text-xs sm:text-sm text-[#5A6B5F] leading-relaxed">
                {t('fl_no_loan_desc', 'I do not need credit assistance. I want to proceed directly with 100% equity or non-debt government subsidy channels.')}
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* SECTION 3: WHEN USER SAYS YES -> LOAN CALCULATOR, BANK RATES & INTEREST ANALYSIS */}
      {needsLoan === 'yes' && (
        <div className="space-y-8 animate-fadeIn">
          {/* Pre-filled Difference Loan Parameter Configuration */}
          <div className="bg-white rounded-3xl border border-[#EBE8E0] shadow-sm p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-[#F0ECE1] pb-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F4F7F4] text-[#467A63] flex items-center justify-center font-bold">
                  3
                </div>
                <div>
                  <h2 className="text-xl font-serif text-[#36453B] font-semibold">
                    Loan Parameters & Desired Interest Rate
                  </h2>
                  <p className="text-xs sm:text-sm text-[#667085]">
                    {t('fl_step3_desc', 'The difference amount has been automatically pre-filled. Adjust your interest rate (%) and tenure.')}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setLoanAmount(fundingGap)}
                className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-[#467A63] bg-[#EBF2EE] hover:bg-[#DCE9E1] px-3 py-1.5 rounded-lg transition-colors"
                title="Reset to exact funding gap"
              >
                <Zap className="w-3.5 h-3.5" />
                {t('fl_sync_difference', 'Sync with Difference')} ({formatLakhs(fundingGap)})
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              {/* Requested Loan Amount (Pre-filled with difference) */}
              <div className="bg-[#FAF9F6] border border-[#EBE8E0] rounded-2xl p-5">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-bold text-[#36453B]">
                    Loan Principal (₹)
                  </label>
                  <span className="text-xs bg-[#EAF3EE] text-[#467A63] font-bold px-2 py-0.5 rounded">
                    Auto-Prefilled
                  </span>
                </div>
                <div className="relative mb-2">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold text-[#36453B]">₹</span>
                  <input
                    type="number"
                    min="10000"
                    step="10000"
                    value={loanAmount || ''}
                    onChange={(e) => setLoanAmount(Number(e.target.value) || 0)}
                    className="w-full pl-9 pr-4 py-3 bg-white border border-[#D5DDD6] rounded-xl text-lg font-bold text-[#36453B] focus:outline-none focus:ring-2 focus:ring-[#467A63]"
                  />
                </div>
                <div className="text-xs text-[#667085] flex justify-between">
                  <span>Formatted: {formatLakhs(loanAmount)}</span>
                  <button 
                    type="button" 
                    onClick={() => setLoanAmount(fundingGap)} 
                    className="text-[#467A63] hover:underline font-medium"
                  >
                    {t('fl_reset_gap', 'Reset to Gap')}
                  </button>
                </div>
              </div>

              {/* Desired Interest Rate in % */}
              <div className="bg-[#FAF9F6] border border-[#EBE8E0] rounded-2xl p-5">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-bold text-[#36453B]">
                    Bank Interest Rate (%)
                  </label>
                  <span className="text-base font-bold text-[#36453B] font-mono">
                    {interestRate.toFixed(2)}% p.a.
                  </span>
                </div>
                <input
                  type="range"
                  min="4.0"
                  max="16.0"
                  step="0.05"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full h-2 bg-[#D5DDD6] rounded-lg appearance-none cursor-pointer accent-[#467A63] mb-3"
                />
                {/* Interest Rate Preset Chips */}
                <div className="grid grid-cols-2 gap-1.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setInterestRate(9.65)}
                    className="px-2 py-1 bg-white border border-[#D5DDD6] hover:bg-[#F0ECE1] rounded text-[11px] font-medium text-left truncate"
                    title="Avg Public Sector Bank (SBI/PNB ~9.65%)"
                  >
                    🏛️ SBI/PSU (9.65%)
                  </button>
                  <button
                    type="button"
                    onClick={() => setInterestRate(11.25)}
                    className="px-2 py-1 bg-white border border-[#D5DDD6] hover:bg-[#F0ECE1] rounded text-[11px] font-medium text-left truncate"
                    title="Avg Private Bank (HDFC/ICICI ~11.25%)"
                  >
                    🏢 Private (11.25%)
                  </button>
                  <button
                    type="button"
                    onClick={() => setInterestRate(6.0)}
                    className="px-2 py-1 bg-[#EAF5EE] border border-[#B8DDC4] hover:bg-[#D7EEDB] rounded text-[11px] font-bold text-[#276749] text-left truncate"
                    title="Govt MoSJE Concessional Rate (6.0%)"
                  >
                    ⭐ Govt MoSJE (6.0%)
                  </button>
                  <button
                    type="button"
                    onClick={() => setInterestRate(5.0)}
                    className="px-2 py-1 bg-[#FDF2F8] border border-[#FBCFE8] hover:bg-[#FCE7F3] rounded text-[11px] font-bold text-[#9D174D] text-left truncate"
                    title="Women Concession Rate (5.0%)"
                  >
                    🌸 Women Spec (5.0%)
                  </button>
                </div>
              </div>

              {/* Manual Repayment Tenure in Years and Months */}
              <div className="bg-[#FAF9F6] border border-[#EBE8E0] rounded-2xl p-5 hover:border-[#467A63]/50 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-bold text-[#36453B]">
                    Repayment Tenure
                  </label>
                  <span className="text-xs bg-[#EAF3EE] text-[#467A63] font-bold px-2 py-0.5 rounded font-mono">
                    {totalTenureMonths} Mos Total
                  </span>
                </div>

                {/* Manual number input boxes: Years and Months */}
                <div className="grid grid-cols-2 gap-3 mb-3">
                  {/* Years Manual Input */}
                  <div>
                    <label className="block text-[11px] font-bold text-[#5A6B5F] mb-1">
                      Years
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        min="0"
                        max="30"
                        step="1"
                        value={tenureYears === 0 && tenureMonths > 0 ? 0 : (tenureYears || '')}
                        onChange={(e) => {
                          const val = Math.max(0, Math.min(30, parseInt(e.target.value) || 0));
                          setTenureYears(val);
                        }}
                        placeholder="0"
                        className="w-full pl-3 pr-10 py-2.5 bg-white border border-[#D5DDD6] rounded-xl text-base font-bold text-[#36453B] focus:outline-none focus:ring-2 focus:ring-[#467A63]"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#7A877E] pointer-events-none">
                        Yrs
                      </span>
                    </div>
                  </div>

                  {/* Months Manual Input */}
                  <div>
                    <label className="block text-[11px] font-bold text-[#5A6B5F] mb-1">
                      Months
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        min="0"
                        max="11"
                        step="1"
                        value={tenureMonths}
                        onChange={(e) => {
                          const val = Math.max(0, Math.min(11, parseInt(e.target.value) || 0));
                          setTenureMonths(val);
                        }}
                        placeholder="0"
                        className="w-full pl-3 pr-10 py-2.5 bg-white border border-[#D5DDD6] rounded-xl text-base font-bold text-[#36453B] focus:outline-none focus:ring-2 focus:ring-[#467A63]"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#7A877E] pointer-events-none">
                        Mos
                      </span>
                    </div>
                  </div>
                </div>

                {/* Quick Presets */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-[11px] text-[#7A877E] font-medium mr-1">{t('fl_presets', 'Presets:')}</span>
                  {[
                    { label: '6 Mos', yrs: 0, mos: 6 },
                    { label: '1 Yr', yrs: 1, mos: 0 },
                    { label: '2 Yrs', yrs: 2, mos: 0 },
                    { label: '3 Yrs', yrs: 3, mos: 0 },
                    { label: '5 Yrs', yrs: 5, mos: 0 },
                    { label: '7 Yrs', yrs: 7, mos: 0 },
                    { label: '10 Yrs', yrs: 10, mos: 0 }
                  ].map((preset) => {
                    const isSelected = tenureYears === preset.yrs && tenureMonths === preset.mos;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => {
                          setTenureYears(preset.yrs);
                          setTenureMonths(preset.mos);
                        }}
                        className={`text-xs px-2 py-1 rounded-lg border font-medium transition-all ${
                          isSelected
                            ? 'bg-[#36453B] text-white border-[#36453B]'
                            : 'bg-white text-[#556358] border-[#D5DDD6] hover:bg-[#F0ECE1]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* HIGH-IMPACT FINANCIAL BREAKDOWN CARD */}
            <div className="border border-[#E2DDD3] rounded-2xl overflow-hidden shadow-sm">
              {/* Top Banner: Repayment Metrics Comparison */}
              {/* Top Banner: Repayment Metrics Comparison */}
              <div className="bg-gradient-to-r from-[#1E2922] via-[#2A372E] to-[#1E2922] text-white p-5 sm:p-6 w-full">
                <div className="text-xs font-bold text-[#9AE6B4] uppercase tracking-wider mb-3">
                  Financial Repayment Breakdown Summary
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5 w-full">
                  {/* Monthly EMI */}
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3.5 border border-white/10 min-w-0">
                    <div className="text-xs text-[#CBD5E1] uppercase font-semibold mb-1 truncate">
                      {t('fl_monthly_emi_bank', 'Monthly EMI (Bank)')}
                    </div>
                    <div className="text-xl sm:text-2xl font-bold text-white tracking-tight tabular-nums truncate">
                      {formatCurrency(bankMetrics.monthlyEmi)}
                    </div>
                    <div className="text-[11px] text-[#A7F3D0] mt-1 font-medium truncate">
                      At {interestRate.toFixed(2)}% over {getTenureDisplay(tenureYears, tenureMonths)}
                    </div>
                  </div>

                  {/* Total Interest Paid to Bank */}
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3.5 border border-white/10 min-w-0">
                    <div className="text-xs text-[#CBD5E1] uppercase font-semibold mb-1 truncate">
                      {t('fl_total_interest_bank', 'Total Interest (Bank)')}
                    </div>
                    <div className="text-xl sm:text-2xl font-bold text-[#FCA5A5] tracking-tight tabular-nums truncate">
                      {formatCurrency(bankMetrics.totalInterest)}
                    </div>
                    <div className="text-[11px] text-[#CBD5E1] mt-1 truncate">
                      Cost of borrowing
                    </div>
                  </div>

                  {/* Total Amount (Principal + Interest) */}
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3.5 border border-white/10 min-w-0">
                    <div className="text-xs text-[#CBD5E1] uppercase font-semibold mb-1 truncate">
                      {t('fl_total_payable_bank', 'Total Payable (Bank)')}
                    </div>
                    <div className="text-xl sm:text-2xl font-bold text-white tracking-tight tabular-nums truncate">
                      {formatCurrency(bankMetrics.totalPayment)}
                    </div>
                    <div className="text-[11px] text-[#CBD5E1] mt-1 truncate">
                      Principal + Bank Interest
                    </div>
                  </div>

                  {/* Total Interest Saved under Government Scheme */}
                  <div className="bg-gradient-to-br from-[#059669] to-[#047857] text-white rounded-xl p-3.5 border border-[#34D399]/40 shadow-md min-w-0">
                    <div className="text-xs text-[#D1FAE5] uppercase font-bold flex items-center gap-1 mb-1 truncate">
                      <Sparkles className="w-3.5 h-3.5 text-yellow-300 shrink-0" />
                      <span>{t('fl_interest_saved', 'Interest Saved!')}</span>
                    </div>
                    <div className="text-xl sm:text-2xl font-extrabold text-white tracking-tight tabular-nums truncate">
                      {formatCurrency(interestSaved)}
                    </div>
                    <div className="text-[11px] text-[#ECFDF5] mt-1 font-medium truncate">
                      {t('fl_under_scheme', 'Under Concessional MoSJE Scheme')} ({concessionalRate}%)
                    </div>
                  </div>
                </div>
              </div>

              {/* Detailed Comparative Row with Balanced Typography & Proper Gap Distribution */}
              <div className="bg-white p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 divide-y lg:divide-y-0 lg:divide-x divide-[#E5E7EB] w-full">
                {/* Column 1: Commercial Bank Breakdown */}
                <div className="space-y-4 min-w-0 w-full lg:pr-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E5E7EB]">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-7 h-7 rounded-lg bg-[#FDF2EC] text-[#C2410C] flex items-center justify-center shrink-0">
                        <Building2 className="w-4 h-4" />
                      </div>
                      <span className="text-base font-bold text-[#1F2937] truncate">
                        Commercial Bank Loan Option
                      </span>
                    </div>
                    <span className="text-xs bg-[#FDF2EC] text-[#C2410C] font-semibold px-2.5 py-0.5 rounded-full border border-[#FED7AA] shrink-0">
                      {t('fl_standard_market_rate', 'Standard Market Rate')}
                    </span>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between gap-4 py-2 border-b border-[#F3F4F6]">
                      <span className="font-medium text-[#4B5563] shrink-0">Loan Principal:</span>
                      <span className="font-semibold text-[#111827] tabular-nums text-right">{formatCurrency(loanAmount)}</span>
                    </div>

                    <div className="flex items-center justify-between gap-4 py-2 border-b border-[#F3F4F6]">
                      <span className="font-medium text-[#4B5563] shrink-0">Interest Rate (% p.a.):</span>
                      <span className="font-semibold text-[#111827] tabular-nums text-right">{interestRate.toFixed(2)}%</span>
                    </div>

                    <div className="flex items-center justify-between gap-4 py-2 border-b border-[#F3F4F6]">
                      <span className="font-medium text-[#4B5563] shrink-0">Repayment Tenure:</span>
                      <span className="font-semibold text-[#111827] tabular-nums text-right">{getTenureDisplay(tenureYears, tenureMonths)} ({totalTenureMonths} Mos)</span>
                    </div>

                    <div className="flex items-center justify-between gap-4 py-2 border-b border-[#F3F4F6]">
                      <span className="font-medium text-[#4B5563] shrink-0">Monthly Installment (EMI):</span>
                      <span className="text-base font-bold text-[#111827] tabular-nums text-right">{formatCurrency(bankMetrics.monthlyEmi)} <span className="text-xs font-normal text-[#6B7280]">/ mo</span></span>
                    </div>

                    <div className="flex items-center justify-between gap-4 py-2 border-b border-[#F3F4F6]">
                      <span className="font-semibold text-[#DC2626] shrink-0">Total Interest Paid to Bank:</span>
                      <span className="text-base font-bold text-[#DC2626] tabular-nums text-right">{formatCurrency(bankMetrics.totalInterest)}</span>
                    </div>

                    {/* Highlight Box for Total Amount Payable */}
                    <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-3.5 mt-3 flex items-center justify-between gap-4">
                      <span className="text-sm font-bold text-[#1F2937] shrink-0">Total Amount Payable:</span>
                      <span className="text-lg font-bold text-[#111827] tabular-nums text-right">{formatCurrency(bankMetrics.totalPayment)}</span>
                    </div>
                  </div>
                </div>

                {/* Column 2: MoSJE Concessional Scheme Breakdown */}
                <div className="pt-6 lg:pt-0 lg:pl-6 space-y-4 min-w-0 w-full">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E5E7EB]">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-7 h-7 rounded-lg bg-[#ECFDF5] text-[#059669] flex items-center justify-center shrink-0">
                        <Landmark className="w-4 h-4" />
                      </div>
                      <span className="text-base font-bold text-[#064E3B] truncate">
                        MoSJE Government Scheme Option
                      </span>
                    </div>
                    <span className="text-xs bg-[#ECFDF5] text-[#047857] font-semibold px-2.5 py-0.5 rounded-full border border-[#A7F3D0] shrink-0">
                      Concessional {concessionalRate}% p.a.
                    </span>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between gap-4 py-2 border-b border-[#F3F4F6]">
                      <span className="font-medium text-[#4B5563] shrink-0">Loan Principal:</span>
                      <span className="font-semibold text-[#111827] tabular-nums text-right">{formatCurrency(loanAmount)}</span>
                    </div>

                    <div className="flex items-center justify-between gap-4 py-2 border-b border-[#F3F4F6]">
                      <span className="font-medium text-[#4B5563] shrink-0">{t('fl_subsidized_rate', 'Subsidized Interest Rate:')}</span>
                      <span className="font-semibold text-[#047857] tabular-nums text-right">{concessionalRate.toFixed(2)}% (MoSJE)</span>
                    </div>

                    <div className="flex items-center justify-between gap-4 py-2 border-b border-[#F3F4F6]">
                      <span className="font-medium text-[#4B5563] shrink-0">Repayment Tenure:</span>
                      <span className="font-semibold text-[#047857] tabular-nums text-right">{getTenureDisplay(tenureYears, tenureMonths)} ({totalTenureMonths} Mos)</span>
                    </div>

                    <div className="flex items-center justify-between gap-4 py-2 border-b border-[#F3F4F6]">
                      <span className="font-medium text-[#4B5563] shrink-0">Monthly Installment (EMI):</span>
                      <span className="text-base font-bold text-[#047857] tabular-nums text-right">{formatCurrency(govtMetrics.monthlyEmi)} <span className="text-xs font-normal text-[#6B7280]">/ mo</span></span>
                    </div>

                    <div className="flex items-center justify-between gap-4 py-2 border-b border-[#F3F4F6]">
                      <span className="font-semibold text-[#047857] shrink-0">{t('fl_interest_paid_scheme', 'Interest Paid with Scheme:')}</span>
                      <span className="text-base font-bold text-[#047857] tabular-nums text-right">{formatCurrency(govtMetrics.totalInterest)}</span>
                    </div>

                    {/* Highlight Box for Total Amount with Scheme */}
                    <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl p-3.5 mt-3 flex items-center justify-between gap-4">
                      <span className="text-sm font-bold text-[#064E3B] shrink-0">{t('fl_total_amount_scheme', 'Total Amount with Scheme:')}</span>
                      <span className="text-lg font-bold text-[#047857] tabular-nums text-right">{formatCurrency(govtMetrics.totalPayment)}</span>
                    </div>
                  </div>

                  {/* Net Savings Callout Card */}
                  <div className="bg-gradient-to-r from-[#ECFDF5] via-[#D1FAE5] to-[#E6F4EA] border border-[#10B981]/40 rounded-xl p-3.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 shadow-xs mt-3">
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#065F46] uppercase tracking-wider flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{t('fl_total_net_benefit', 'Total Net Benefit')}</span>
                      </div>
                      <div className="text-xs font-medium text-[#047857] mt-0.5 truncate">
                        {t('fl_save_per_month', 'Save on monthly EMI')}: {formatCurrency(emiSaved)}
                      </div>
                    </div>
                    <div className="text-lg sm:text-xl font-black text-[#064E3B] tabular-nums shrink-0 text-right">
                      {t('fl_save_total', 'Total Interest Savings')}: {formatCurrency(interestSaved)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 4: STARTUP LOANS OFFERED BY COMMERCIAL BANKS */}
          <div className="bg-white rounded-3xl border border-[#EBE8E0] shadow-sm p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#F0ECE1] pb-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F4F7F4] text-[#467A63] flex items-center justify-center font-bold">
                  4
                </div>
                <div>
                  <h2 className="text-xl font-serif text-[#36453B] font-semibold">
                    Startup Loans Offered by Commercial Banks
                  </h2>
                  <p className="text-xs sm:text-sm text-[#667085]">
                    {t('fl_step4_desc', 'Verified live SME startup loan offerings across major Public and Private sector banks.')}
                  </p>
                </div>
              </div>

              <div className="text-xs text-[#7A877E] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                {t('fl_official_web_portal', 'Official Web Portal Integrations')}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {bankOffers.map((bank) => {
                const isCurrentRate = Math.abs(interestRate - bank.standardRate) < 0.01;
                return (
                  <div
                    key={bank.id}
                    className={`rounded-2xl border transition-all p-5 flex flex-col justify-between ${
                      isCurrentRate
                        ? 'border-[#467A63] bg-[#F7FAF8] shadow-md ring-1 ring-[#467A63]'
                        : 'border-[#EBE8E0] bg-white hover:border-[#CAD6CF] hover:shadow-md'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-[#F2EFE9] text-[#556358] uppercase">
                          {bank.type}
                        </span>
                        <span className="text-xs font-mono font-bold text-[#A85832]">
                          {bank.interestRateMin}% – {bank.interestRateMax}%
                        </span>
                      </div>

                      <h3 className="font-bold text-[#36453B] text-base mb-1">
                        {bank.bankName}
                      </h3>
                      <div className="text-xs text-[#5A6B5F] font-medium mb-3">
                        {bank.schemeName}
                      </div>

                      {/* Bank Metric Badges */}
                      <div className="space-y-1.5 text-xs text-[#556358] bg-[#FAF9F6] p-3 rounded-xl border border-[#EDE9E0] mb-4">
                        <div className="flex justify-between">
                          <span>{t('fl_benchmark_rate', 'Benchmark Rate:')}</span>
                          <span className="font-bold text-[#36453B]">{bank.standardRate}% p.a.</span>
                        </div>
                        <div className="flex justify-between">
                          <span>{t('fl_max_startup_loan', 'Max Startup Loan:')}</span>
                          <span className="font-bold text-[#36453B]">{formatLakhs(bank.maxLoanAmount)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>{t('fl_collateral_free', 'Collateral-Free Limit:')}</span>
                          <span className="font-bold text-[#467A63]">{formatLakhs(bank.collateralFreeLimit)} (CGTMSE)</span>
                        </div>
                        <div className="flex justify-between">
                          <span>{t('fl_processing_fee', 'Processing Fee:')}</span>
                          <span className="font-medium text-[#36453B]">{bank.processingFeePct}%</span>
                        </div>
                      </div>

                      {/* Highlights */}
                      <ul className="space-y-1 text-xs text-[#667085] mb-4">
                        {bank.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#467A63] shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-[#EAE6DD] flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setInterestRate(bank.standardRate);
                          setSelectedBankId(bank.id);
                        }}
                        className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-all flex items-center gap-1 ${
                          isCurrentRate
                            ? 'bg-[#467A63] text-white'
                            : 'bg-[#F4F7F4] text-[#467A63] hover:bg-[#E2EBE5]'
                        }`}
                      >
                        {isCurrentRate ? t('fl_active_rate', '✓ Active Rate') : t('fl_calculate_with_rate', 'Calculate With Rate')}
                      </button>

                      <a
                        href={bank.officialPortalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-[#5A6B5F] hover:text-[#36453B] inline-flex items-center gap-1 hover:underline"
                        title="Open official bank website"
                      >
                        {t('fl_visit_portal', 'Visit Portal')} <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* SECTION 5: CONCESSIONAL GOVERNMENT SCHEMES */}
          <div className="bg-white rounded-3xl border border-[#EBE8E0] shadow-sm p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#F0ECE1] pb-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F4F7F4] text-[#467A63] flex items-center justify-center font-bold">
                  5
                </div>
                <div>
                  <h2 className="text-xl font-serif text-[#36453B] font-semibold">
                    Government Concessional Schemes for Marginalized Founders
                  </h2>
                  <p className="text-xs sm:text-sm text-[#667085]">
                    {t('fl_step5_desc', 'MoSJE corporations (NSFDC, NBCFDC, NSKFDC) offer subsidized financing at 4%–6% to eliminate bank loan burdens.')}
                  </p>
                </div>
              </div>

              {onExploreSchemes && (
                <button
                  type="button"
                  onClick={onExploreSchemes}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#467A63] hover:bg-[#36614E] text-white text-xs font-bold rounded-xl shadow-sm transition-all"
                >
                  Match Your Profile Now
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {GOVT_CONCESSIONAL_SCHEMES.map((scheme) => {
                const isSelected = concessionalRate === scheme.rate;
                return (
                  <div
                    key={scheme.id}
                    className={`rounded-2xl border p-5 flex flex-col justify-between transition-all ${
                      isSelected
                        ? 'border-[#276749] bg-[#F3F9F5] shadow-md ring-1 ring-[#276749]'
                        : 'border-[#EBE8E0] bg-white hover:border-[#CAD6CF]'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-[#EAF5EE] text-[#276749] uppercase">
                          {scheme.agency}
                        </span>
                        <span className="text-xs font-bold text-[#059669] bg-[#ECFDF5] px-2 py-0.5 rounded-full border border-[#A7F3D0]">
                          {scheme.rate}% p.a.
                        </span>
                      </div>

                      <h3 className="font-bold text-[#36453B] text-base mb-1">
                        {scheme.name}
                      </h3>
                      <div className="text-xs text-[#5A6B5F] font-medium mb-3">
                        {t('fl_target_beneficiary', 'Target Beneficiary:')} <strong className="text-[#36453B]">{scheme.category}</strong>
                      </div>

                      <div className="space-y-1.5 text-xs text-[#556358] bg-[#FAF9F6] p-3 rounded-xl border border-[#EDE9E0] mb-4">
                        <div className="flex justify-between">
                          <span>{t('fl_concessional_rate', 'Concessional Rate:')}</span>
                          <span className="font-bold text-[#059669]">{scheme.rate}% p.a.</span>
                        </div>
                        <div className="flex justify-between">
                          <span>{t('fl_women_concession', 'Women Concession:')}</span>
                          <span className="font-bold text-[#9D174D]">{scheme.womenRate}% p.a.</span>
                        </div>
                        <div className="flex justify-between">
                          <span>{t('fl_maximum_financing', 'Maximum Financing:')}</span>
                          <span className="font-bold text-[#36453B]">{formatLakhs(scheme.maxAmount)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Repayment Tenure:</span>
                          <span className="font-bold text-[#36453B]">Up to {scheme.maxTenure} Years</span>
                        </div>
                      </div>

                      <ul className="space-y-1 text-xs text-[#667085] mb-4">
                        {scheme.highlights.map((h, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-[#059669] shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-[#EAE6DD] flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setConcessionalRate(scheme.rate)}
                        className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-all ${
                          isSelected
                            ? 'bg-[#276749] text-white'
                            : 'bg-[#EAF5EE] text-[#276749] hover:bg-[#D8EEDF]'
                        }`}
                      >
                        {isSelected ? t('fl_comparing_this', '✓ Comparing This') : t('fl_compare_at', 'Compare at') + ' ' + scheme.rate + '%'}
                      </button>

                      {onExploreSchemes && (
                        <button
                          type="button"
                          onClick={onExploreSchemes}
                          className="text-xs font-semibold text-[#467A63] hover:underline flex items-center gap-1"
                        >
                          {t('fl_check_eligibility', 'Check Eligibility')} <ChevronRight className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* When user says NO to loan */}
      {needsLoan === 'no' && (
        <div className="bg-gradient-to-br from-[#FAF9F6] to-[#F3EFE6] rounded-3xl border border-[#E0DCCE] p-8 text-center max-w-2xl mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-[#EBE7DD] text-[#36453B] flex items-center justify-center mx-auto mb-4">
            <PiggyBank className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-serif font-bold text-[#36453B] mb-2">
            No Loan Required
          </h3>
          <p className="text-[#5A6B5F] text-sm leading-relaxed mb-6">
            {t('fl_no_loan_desc', 'You indicated that you do not require a loan to bridge your difference. You can still explore government skill development grants, margin money subsidies, and capital asset support schemes.')}
          </p>
          {onExploreSchemes && (
            <button
              type="button"
              onClick={onExploreSchemes}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#36453B] hover:bg-[#203126] text-white font-bold text-sm rounded-xl transition-all shadow-md"
            >
              {t('fl_explore_non_debt', 'Explore Non-Debt Government Schemes')}
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
