import React, { useState } from 'react';
import { 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  User, 
  Briefcase, 
  FileSpreadsheet, 
  CreditCard, 
  MapPin, 
  Sparkles, 
  AlertCircle,
  HelpCircle,
  LocateFixed,
  Zap,
  Info
} from 'lucide-react';
import { 
  ApplicantProfile, 
  SocialCategory, 
  FinancialRequirementType, 
  Gender, 
  EducationLevel 
} from '../types';
import { SupportedLanguage, TRANSLATIONS } from '../data/translations';

interface EligibilityWizardProps {
  onComplete: (profile: ApplicantProfile) => void;
  initialProfile?: Partial<ApplicantProfile>;
  currentLanguage: SupportedLanguage;
}

const INDIAN_STATES = [
  'Maharashtra',
  'Uttar Pradesh',
  'Bihar',
  'Tamil Nadu',
  'Karnataka',
  'Madhya Pradesh',
  'Rajasthan',
  'West Bengal',
  'Gujarat',
  'Delhi',
  'Telangana',
  'Andhra Pradesh',
  'Kerala',
  'Punjab',
  'Haryana',
  'Assam',
  'Odisha',
  'Jharkhand',
  'Chhattisgarh',
  'Uttarakhand'
];

const DISTRICTS_BY_STATE: Record<string, string[]> = {
  Maharashtra: ['Mumbai', 'Pune', 'Aurangabad (Chhatrapati Sambhaji Nagar)', 'Nagpur', 'Nashik', 'Thane', 'Solapur', 'Amravati', 'Kolhapur'],
  'Uttar Pradesh': ['Lucknow', 'Kanpur Nagar', 'Varanasi', 'Agra', 'Prayagraj', 'Gorakhpur', 'Meerut', 'Ghaziabad', 'Bareilly'],
  Bihar: ['Patna', 'Gaya', 'Muzaffarpur', 'Bhagalpur', 'Darbhanga', 'Purnia', 'Nalanda', 'Rohtas'],
  'Tamil Nadu': ['Chennai', 'Madurai', 'Coimbatore', 'Tiruchirappalli', 'Salem', 'Tirunelveli', 'Erode', 'Vellore'],
  Karnataka: ['Bengaluru Urban', 'Mysuru', 'Hubballi-Dharwad', 'Mangaluru', 'Belagavi', 'Kalaburagi', 'Ballari'],
  'Madhya Pradesh': ['Bhopal', 'Indore', 'Jabalpur', 'Gwalior', 'Ujjain', 'Sagar', 'Rewa', 'Satna'],
  Rajasthan: ['Jaipur', 'Jodhpur', 'Kota', 'Udaipur', 'Bikaner', 'Ajmer', 'Alwar', 'Bhilwara'],
  'West Bengal': ['Kolkata', 'North 24 Parganas', 'Howrah', 'South 24 Parganas', 'Hooghly', 'Purba Medinipur', 'Darjeeling'],
  Gujarat: ['Gandhinagar', 'Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 'Jamnagar'],
  Delhi: ['New Delhi', 'Central Delhi', 'North Delhi', 'South Delhi', 'East Delhi', 'West Delhi']
};

export const EligibilityWizard: React.FC<EligibilityWizardProps> = ({
  onComplete,
  initialProfile,
  currentLanguage
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [locating, setLocating] = useState(false);
  const [locationStatus, setLocationStatus] = useState<string | null>(null);

  const [formData, setFormData] = useState<ApplicantProfile>({
    fullName: initialProfile?.fullName || '',
    age: initialProfile?.age || 28,
    gender: initialProfile?.gender || 'female',
    state: initialProfile?.state || 'Maharashtra',
    district: initialProfile?.district || 'Pune',
    cityTownVillage: initialProfile?.cityTownVillage || 'Pune Camp',
    preferredLanguage: initialProfile?.preferredLanguage || currentLanguage,
    socialCategory: initialProfile?.socialCategory || 'SC',
    annualFamilyIncome: initialProfile?.annualFamilyIncome || 220000,
    hasCasteCertificate: initialProfile?.hasCasteCertificate ?? true,
    hasIncomeCertificate: initialProfile?.hasIncomeCertificate ?? true,
    
    // Requirement
    requirementType: initialProfile?.requirementType || 'start_business',
    businessType: initialProfile?.businessType || 'Apparel & Tailoring Micro Enterprise',
    estimatedProjectCost: initialProfile?.estimatedProjectCost || 350000,
    requiredLoanAmount: initialProfile?.requiredLoanAmount || 300000,
    existingBusinessStatus: initialProfile?.existingBusinessStatus || 'new',
    existingAnnualTurnover: initialProfile?.existingAnnualTurnover || 0,
    educationLevel: initialProfile?.educationLevel || '12th_pass',
    courseType: initialProfile?.courseType || 'Domestic Professional',
    
    // Financial Obligations
    hasExistingLoan: initialProfile?.hasExistingLoan ?? false,
    existingLoanEMI: initialProfile?.existingLoanEMI || 0,
    approxOutstandingAmount: initialProfile?.approxOutstandingAmount || 0,
    hasOverdueDefault: initialProfile?.hasOverdueDefault ?? false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Preset demo personas for fast evaluation at SIH
  const loadDemoPersona = (type: 'sc_woman' | 'obc_micro' | 'safai_tech' | 'stand_up') => {
    if (type === 'sc_woman') {
      setFormData({
        ...formData,
        fullName: 'Sunita Devi',
        age: 32,
        gender: 'female',
        socialCategory: 'SC',
        annualFamilyIncome: 180000,
        requirementType: 'start_business',
        businessType: 'Garment Manufacturing & Embroidery Work',
        estimatedProjectCost: 140000,
        requiredLoanAmount: 130000,
        existingBusinessStatus: 'new',
        state: 'Maharashtra',
        district: 'Pune',
        cityTownVillage: 'Hadapsar',
        hasExistingLoan: false,
        hasOverdueDefault: false
      });
    } else if (type === 'obc_micro') {
      setFormData({
        ...formData,
        fullName: 'Rameshwar Yadav',
        age: 36,
        gender: 'male',
        socialCategory: 'OBC',
        annualFamilyIncome: 240000,
        requirementType: 'expand_business',
        businessType: 'Automobile Repair & Spare Parts Workshop',
        estimatedProjectCost: 600000,
        requiredLoanAmount: 500000,
        existingBusinessStatus: 'existing_less_than_2_years',
        existingAnnualTurnover: 450000,
        state: 'Uttar Pradesh',
        district: 'Lucknow',
        cityTownVillage: 'Gomti Nagar',
        hasExistingLoan: true,
        existingLoanEMI: 4500,
        approxOutstandingAmount: 40000,
        hasOverdueDefault: false
      });
    } else if (type === 'safai_tech') {
      setFormData({
        ...formData,
        fullName: 'Ashok Valmiki',
        age: 41,
        gender: 'male',
        socialCategory: 'SafaiKaramchari',
        annualFamilyIncome: 210000,
        requirementType: 'sanitation_tech',
        businessType: 'Mechanized Sewer Jetting & Suction Vehicle Unit',
        estimatedProjectCost: 2400000,
        requiredLoanAmount: 2000000,
        existingBusinessStatus: 'new',
        state: 'Delhi',
        district: 'Central Delhi',
        cityTownVillage: 'Civil Lines',
        hasExistingLoan: false,
        hasOverdueDefault: false
      });
    } else if (type === 'stand_up') {
      setFormData({
        ...formData,
        fullName: 'Dr. Priya Meena',
        age: 29,
        gender: 'female',
        socialCategory: 'ST',
        annualFamilyIncome: 450000,
        requirementType: 'large_project',
        businessType: 'Eco-friendly Food Processing and Packaging Facility',
        estimatedProjectCost: 4500000,
        requiredLoanAmount: 3800000,
        existingBusinessStatus: 'new',
        state: 'Rajasthan',
        district: 'Jaipur',
        cityTownVillage: 'Sitapura Industrial Area',
        hasExistingLoan: false,
        hasOverdueDefault: false
      });
    }
  };

  const handleGPSDetect = () => {
    if (!navigator.geolocation) {
      setLocationStatus('Geolocation is not supported by your browser.');
      return;
    }
    setLocating(true);
    setLocationStatus('Accessing device coordinates...');

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false);
        setLocationStatus('Location detected: Coordinates attached for nearest SCA routing.');
        setFormData(prev => ({
          ...prev,
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude
        }));
      },
      (err) => {
        setLocating(false);
        setLocationStatus('Location access permission was not granted. You can select your state & district manually below.');
      },
      { timeout: 8000 }
    );
  };

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.fullName.trim()) newErrors.fullName = 'Please enter full name';
      if (!formData.age || formData.age < 18 || formData.age > 75) newErrors.age = 'Age must be between 18 and 75';
      if (formData.annualFamilyIncome < 0) newErrors.annualFamilyIncome = 'Income cannot be negative';
    } else if (step === 2) {
      if (!formData.requirementType) newErrors.requirementType = 'Please select requirement';
    } else if (step === 3) {
      if (!formData.businessType.trim()) newErrors.businessType = 'Please enter project/business activity';
      if (formData.estimatedProjectCost <= 0) newErrors.estimatedProjectCost = 'Please enter estimated project cost';
      if (formData.requiredLoanAmount <= 0) newErrors.requiredLoanAmount = 'Please enter required loan amount';
      if (formData.requiredLoanAmount > formData.estimatedProjectCost) {
        newErrors.requiredLoanAmount = 'Loan amount cannot exceed total project cost';
      }
    } else if (step === 5) {
      if (!formData.state) newErrors.state = 'Please select state';
      if (!formData.district) newErrors.district = 'Please select district';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < 5) {
        setCurrentStep(currentStep + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        onComplete(formData);
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const steps = [
    { num: 1, label: 'Applicant Profile', icon: User },
    { num: 2, label: 'Requirement', icon: Briefcase },
    { num: 3, label: 'Project Info', icon: FileSpreadsheet },
    { num: 4, label: 'Financials', icon: CreditCard },
    { num: 5, label: 'Location & Routing', icon: MapPin },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Quick Demo Personas Selector for Hackathon Evaluators */}
      <div className="mb-6 bg-slate-900 text-white rounded-2xl p-4 border border-slate-800 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-semibold text-slate-200">
              SIH Evaluator Quick Profiles:
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => loadDemoPersona('sc_woman')}
              className="px-2.5 py-1 text-xs rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors cursor-pointer"
            >
              👩 SC Woman (NSFDC MSY)
            </button>
            <button
              onClick={() => loadDemoPersona('obc_micro')}
              className="px-2.5 py-1 text-xs rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors cursor-pointer"
            >
              👨 OBC Workshop (NBCFDC GTL)
            </button>
            <button
              onClick={() => loadDemoPersona('safai_tech')}
              className="px-2.5 py-1 text-xs rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors cursor-pointer"
            >
              🚛 Safai Sanitation (NSKFDC SUY)
            </button>
            <button
              onClick={() => loadDemoPersona('stand_up')}
              className="px-2.5 py-1 text-xs rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors cursor-pointer"
            >
              🏭 Greenfield (Stand-Up India)
            </button>
          </div>
        </div>
      </div>

      {/* Progress Bar & Header */}
      <div className="bg-[#FFFDF9] rounded-2xl p-6 border border-orange-300 shadow-xs mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl font-extrabold text-[#0A2540]">
              Government Financial Assistance Eligibility Assessment
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Step {currentStep} of 5 • Tell us about your requirement for deterministic scheme matching
            </p>
          </div>
          <span className="text-xs font-bold text-orange-700 bg-orange-100 px-3 py-1 rounded-full border border-orange-300">
            {Math.round((currentStep / 5) * 100)}% Completed
          </span>
        </div>

        {/* Step Indicators */}
        <div className="grid grid-cols-5 gap-2 pt-2">
          {steps.map((s) => {
            const Icon = s.icon;
            const isCompleted = currentStep > s.num;
            const isCurrent = currentStep === s.num;
            return (
              <div 
                key={s.num}
                onClick={() => isCompleted && setCurrentStep(s.num)}
                className={`flex flex-col items-center text-center p-2 rounded-xl transition-all ${
                  isCompleted ? 'cursor-pointer hover:bg-orange-50/50' : ''
                }`}
              >
                <div className={`w-9 h-9 rounded-full flex items-center justify-center mb-1.5 text-xs font-bold transition-colors ${
                  isCompleted
                    ? 'bg-orange-500 text-white'
                    : isCurrent
                    ? 'bg-[#0A2540] text-white shadow-md'
                    : 'bg-slate-100 text-slate-400'
                }`}>
                  {isCompleted ? <Check className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                </div>
                <span className={`text-[11px] font-medium hidden sm:inline truncate max-w-full ${
                  isCurrent ? 'text-[#0A2540] font-black uppercase tracking-wider' : isCompleted ? 'text-orange-600 font-bold' : 'text-slate-400'
                }`}>
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Form Content Area */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
        
        {/* STEP 1: APPLICANT PROFILE */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-slate-900">Step 1: Applicant Profile</h2>
              <p className="text-xs text-slate-500">Provide basic demographic details required by MoSJE statutory corporations.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Full Name */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Full Name (as per Aadhaar/Official ID) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="e.g. Ramesh Kumar"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                />
                {errors.fullName && <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>}
              </div>

              {/* Age */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Age (Years) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  min="18"
                  max="75"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) || 0 })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                />
                {errors.age && <p className="text-xs text-red-600 mt-1">{errors.age}</p>}
              </div>

              {/* Gender */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Gender <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value as Gender })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all cursor-pointer bg-white"
                >
                  <option value="female">Female (Qualifies for Special 0.5%–1% Interest Rebates)</option>
                  <option value="male">Male</option>
                  <option value="transgender">Transgender</option>
                  <option value="prefer_not_to_say">Prefer not to say</option>
                </select>
              </div>

              {/* Social Category */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Social Category (Crucial for Apex Corporation Scheme Routing) <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.socialCategory}
                  onChange={(e) => setFormData({ ...formData, socialCategory: e.target.value as SocialCategory })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all cursor-pointer bg-white font-medium text-slate-800"
                >
                  <option value="SC">Scheduled Caste (SC) — NSFDC Eligible</option>
                  <option value="OBC">Other Backward Classes (OBC - Non-Creamy Layer) — NBCFDC Eligible</option>
                  <option value="EBC">Economically Backward Classes (EBC) — NBCFDC Eligible</option>
                  <option value="DNT">De-notified, Nomadic and Semi-Nomadic Tribes (DNT) — NBCFDC Eligible</option>
                  <option value="SafaiKaramchari">Safai Karamchari / Manual Scavenger / Dependent — NSKFDC Eligible</option>
                  <option value="ST">Scheduled Tribe (ST) — Stand-Up India / National SC/ST Hub Eligible</option>
                  <option value="Minority">Notified Religious Minority (Muslim, Sikh, Christian, Buddhist, Parsi, Jain) — NMDFC</option>
                  <option value="Divyangjan">Persons with Disabilities (PwD / Divyangjan)</option>
                  <option value="General_EWS">General Category / EWS</option>
                </select>
              </div>

              {/* Annual Family Income */}
              <div className="sm:col-span-2 bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold text-slate-800">
                    Annual Family Income (Gross) <span className="text-red-500">*</span>
                  </label>
                  <span className="text-xs font-bold text-emerald-700">
                    ₹{formData.annualFamilyIncome.toLocaleString('en-IN')} / year
                  </span>
                </div>
                <input
                  type="range"
                  min="50000"
                  max="1000000"
                  step="10000"
                  value={formData.annualFamilyIncome}
                  onChange={(e) => setFormData({ ...formData, annualFamilyIncome: parseInt(e.target.value) })}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
                <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                  <span>₹50,000</span>
                  <span className="text-emerald-700 font-medium">₹3.0 Lakhs (MoSJE Limit)</span>
                  <span>₹10,00,000+</span>
                </div>
                <p className="text-[11px] text-slate-500 mt-2 flex items-center gap-1">
                  <Info className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                  Most MoSJE concessional schemes (NSFDC/NBCFDC) require family income under ₹3.00 Lakhs p.a. Safai Karamcharis have no income ceiling.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: REQUIREMENT */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-slate-900">Step 2: Financial Requirement</h2>
              <p className="text-xs text-slate-500">What specific purpose do you need government financial assistance for?</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { 
                  id: 'start_business', 
                  title: 'Start a New Business', 
                  desc: 'New greenfield enterprise, shop, manufacturing unit, or service outlet.',
                  icon: '🌱'
                },
                { 
                  id: 'expand_business', 
                  title: 'Expand an Existing Business', 
                  desc: 'Scale inventory, purchase additional machinery, or expand workshop premises.',
                  icon: '📈'
                },
                { 
                  id: 'micro_project', 
                  title: 'Micro / Small Project (< ₹2 Lakhs)', 
                  desc: 'Petty trade, tailoring, poultry, dairy, handicraft, or small street vending.',
                  icon: '🧵'
                },
                { 
                  id: 'sanitation_tech', 
                  title: 'Mechanized Sanitation / Cleaning Equipment', 
                  desc: 'Suction machine, sewer jetting vehicle, garbage transport, safety gear under NSKFDC.',
                  icon: '🚛'
                },
                { 
                  id: 'large_project', 
                  title: 'Medium / Large Enterprise (₹10L – ₹50L+)', 
                  desc: 'Industrial machinery, food processing, logistics, commercial premises.',
                  icon: '🏭'
                },
                { 
                  id: 'education', 
                  title: 'Professional / Higher Education Loan', 
                  desc: 'Concessional education loan for technical/medical/management degree in India or abroad.',
                  icon: '🎓'
                }
              ].map((item) => (
                <div
                  key={item.id}
                  onClick={() => setFormData({ ...formData, requirementType: item.id as FinancialRequirementType })}
                  className={`p-4 rounded-xl border-2 transition-all cursor-pointer flex items-start gap-3.5 ${
                    formData.requirementType === item.id
                      ? 'border-emerald-600 bg-emerald-50/50 shadow-xs'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <h3 className={`text-sm font-bold ${formData.requirementType === item.id ? 'text-emerald-900' : 'text-slate-900'}`}>
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 3: PROJECT INFORMATION */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-slate-900">Step 3: Project Information</h2>
              <p className="text-xs text-slate-500">Provide estimated costs and activity details for accurate financing simulation.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Business / Activity Type */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Specific Business / Project Activity <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.businessType}
                  onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                  placeholder="e.g. Dairy Farming & Milk Chilling Unit, Apparel Boutique, Auto Rickshaw"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                />
                {errors.businessType && <p className="text-xs text-red-600 mt-1">{errors.businessType}</p>}
              </div>

              {/* Estimated Total Project Cost */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Estimated Total Project Cost (₹) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  min="10000"
                  step="5000"
                  value={formData.estimatedProjectCost}
                  onChange={(e) => {
                    const cost = parseInt(e.target.value) || 0;
                    setFormData({ 
                      ...formData, 
                      estimatedProjectCost: cost,
                      requiredLoanAmount: Math.min(formData.requiredLoanAmount, cost)
                    });
                  }}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all font-semibold"
                />
                <span className="text-[11px] text-slate-500 mt-1 block">
                  Includes machinery, equipment, renovation, working capital.
                </span>
                {errors.estimatedProjectCost && <p className="text-xs text-red-600 mt-1">{errors.estimatedProjectCost}</p>}
              </div>

              {/* Required Loan Amount */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Required Loan Assistance (₹) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  min="10000"
                  step="5000"
                  value={formData.requiredLoanAmount}
                  onChange={(e) => setFormData({ ...formData, requiredLoanAmount: parseInt(e.target.value) || 0 })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all font-semibold text-emerald-800"
                />
                <span className="text-[11px] text-emerald-700 mt-1 block">
                  Usually 85% to 95% of project cost (Promoter share 5%-15%).
                </span>
                {errors.requiredLoanAmount && <p className="text-xs text-red-600 mt-1">{errors.requiredLoanAmount}</p>}
              </div>

              {/* Existing Business Status */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Business Operation Status
                </label>
                <select
                  value={formData.existingBusinessStatus}
                  onChange={(e) => setFormData({ ...formData, existingBusinessStatus: e.target.value as any })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all cursor-pointer bg-white"
                >
                  <option value="new">New Venture (Greenfield)</option>
                  <option value="existing_less_than_2_years">Existing Business (&lt; 2 Years)</option>
                  <option value="existing_more_than_2_years">Established Business (&gt; 2 Years)</option>
                </select>
              </div>

              {/* Education Level (if applicable) */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Applicant Education Level
                </label>
                <select
                  value={formData.educationLevel}
                  onChange={(e) => setFormData({ ...formData, educationLevel: e.target.value as EducationLevel })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all cursor-pointer bg-white"
                >
                  <option value="below_10th">Below 10th Standard</option>
                  <option value="10th_pass">10th Standard Pass</option>
                  <option value="12th_pass">12th Standard Pass</option>
                  <option value="technical_vocational">ITI / Polytechnic / Vocational Diploma</option>
                  <option value="graduate">Graduate Degree</option>
                  <option value="post_graduate">Post Graduate Degree</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: EXISTING FINANCIAL OBLIGATIONS */}
        {currentStep === 4 && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-slate-900">Step 4: Existing Financial Obligations</h2>
              <p className="text-xs text-slate-500">Helps channel partners assess debt servicing capacity without collecting sensitive information.</p>
            </div>

            <div className="space-y-4">
              {/* Existing Loan Toggle */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Do you have any existing active loans?</h3>
                  <p className="text-xs text-slate-500">Personal loan, bank overdraft, SHG loan, or microfinance borrowing.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.hasExistingLoan}
                    onChange={(e) => setFormData({ ...formData, hasExistingLoan: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                </label>
              </div>

              {formData.hasExistingLoan && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-emerald-50/30 p-4 rounded-xl border border-emerald-100">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Approximate Monthly Total EMI (₹)
                    </label>
                    <input
                      type="number"
                      value={formData.existingLoanEMI}
                      onChange={(e) => setFormData({ ...formData, existingLoanEMI: parseInt(e.target.value) || 0 })}
                      placeholder="e.g. 3500"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Approximate Outstanding Balance (₹)
                    </label>
                    <input
                      type="number"
                      value={formData.approxOutstandingAmount}
                      onChange={(e) => setFormData({ ...formData, approxOutstandingAmount: parseInt(e.target.value) || 0 })}
                      placeholder="e.g. 25000"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>
              )}

              {/* Overdue / Default Status */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Any active bank overdue or NPA settlement pending?</h3>
                  <p className="text-xs text-slate-500">Transparent declaration allows recommendation of suitable recovery/rehabilitation schemes.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.hasOverdueDefault}
                    onChange={(e) => setFormData({ ...formData, hasOverdueDefault: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-600"></div>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* STEP 5: LOCATION & CHANNEL ROUTING */}
        {currentStep === 5 && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-slate-900">Step 5: Location for Channel Partner Routing</h2>
              <p className="text-xs text-slate-500">We will pinpoint the closest State Channelizing Agency (SCA) office and designated bank branches in your district.</p>
            </div>

            {/* GPS Auto-detect Card */}
            <div className="bg-slate-900 text-white p-5 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <LocateFixed className="w-4 h-4 text-emerald-400" />
                  <h3 className="text-sm font-bold">Auto-Detect Nearest Channel Partner</h3>
                </div>
                <p className="text-xs text-slate-300">
                  Allows instant distance calculation to your district nodal office.
                </p>
                {locationStatus && (
                  <p className="text-[11px] text-emerald-300 font-medium">{locationStatus}</p>
                )}
              </div>
              <button
                type="button"
                onClick={handleGPSDetect}
                disabled={locating}
                className="px-4 py-2 text-xs font-semibold rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white transition-colors cursor-pointer shrink-0"
              >
                {locating ? 'Detecting...' : 'Detect via GPS'}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* State */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  State / Union Territory <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.state}
                  onChange={(e) => {
                    const newState = e.target.value;
                    const districts = DISTRICTS_BY_STATE[newState] || ['District HQ'];
                    setFormData({ 
                      ...formData, 
                      state: newState,
                      district: districts[0] || ''
                    });
                  }}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all cursor-pointer bg-white"
                >
                  {INDIAN_STATES.map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
                {errors.state && <p className="text-xs text-red-600 mt-1">{errors.state}</p>}
              </div>

              {/* District */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  District <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.district}
                  onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all cursor-pointer bg-white"
                >
                  {(DISTRICTS_BY_STATE[formData.state] || ['District HQ', 'Central Branch', 'Rural Branch']).map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
                {errors.district && <p className="text-xs text-red-600 mt-1">{errors.district}</p>}
              </div>

              {/* City / Town / Village */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  City / Town / Village Name
                </label>
                <input
                  type="text"
                  value={formData.cityTownVillage}
                  onChange={(e) => setFormData({ ...formData, cityTownVillage: e.target.value })}
                  placeholder="e.g. Ward No. 4, Baramati, Hadapsar"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                />
              </div>
            </div>

            {/* Verification Disclaimer */}
            <div className="bg-[#FFFDF9] p-4 rounded-2xl border border-orange-300 text-xs text-slate-800 flex items-start gap-2.5 shadow-2xs">
              <Sparkles className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
              <div>
                <strong className="font-extrabold text-[#0A2540]">Ready for Deterministic Scheme Matching:</strong>
                <p className="text-slate-600 mt-0.5">
                  Your inputs will be matched against official guidelines of NSFDC, NBCFDC, NSKFDC, NMDFC, Stand-Up India, and Mudra.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={handleBack}
              className="px-6 py-2.5 rounded-full border-2 border-slate-300 text-[#0A2540] hover:bg-orange-50 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          ) : (
            <div></div>
          )}

          <button
            type="button"
            onClick={handleNext}
            className="px-7 py-3 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs uppercase tracking-wider shadow-md hover:shadow-lg flex items-center gap-2 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <span>{currentStep === 5 ? 'Evaluate & Match Schemes' : 'Continue'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
