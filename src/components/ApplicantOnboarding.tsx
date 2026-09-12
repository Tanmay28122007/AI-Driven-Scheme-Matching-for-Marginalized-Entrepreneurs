import React, { useState, useMemo, useRef, useEffect } from 'react';
import { ArrowRight, Save, Info, AlertCircle, ChevronDown, Check, MapPin, Building, Zap } from 'lucide-react';
import { 
  ALL_STATES_AND_UTS, 
  getCitiesForState, 
  getDistrictsForState,
  getPincodeForCity,
  getDistrictForCity,
  lookupLocationByPincode
} from '../data/indianLocationsData';
import { useLanguage } from '../context/LanguageContext';

export type ApplicantFormData = {
  fullName: string;
  businessType: string;
  applicantCategory: string;
  gender: string;
  age: string;
  educationStatus: string;
  employmentStatus: string;
  annualFamilyIncome: string;
  currentBusinessStatus: string;
  businessProjectType: string;
  estimatedProjectCost: string;
  loanAmountRequired: string;
  purposeOfFunding: string;
  locationState: string;
  locationDistrict: string;
  locationCity: string;
  locationPin: string;
  preferredLoanCategory: string;
  existingLoan: string;
  currentBusinessExperience: string;
};

interface ApplicantOnboardingProps {
  onComplete: (data: ApplicantFormData) => void;
  initialData?: ApplicantFormData | null;
}

export const ApplicantOnboarding: React.FC<ApplicantOnboardingProps> = ({ onComplete, initialData }) => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<ApplicantFormData>(initialData || {
    fullName: '',
    businessType: 'Manufacturing',
    applicantCategory: 'SC',
    gender: 'Male',
    age: '',
    educationStatus: 'School',
    employmentStatus: 'Self-employed',
    annualFamilyIncome: '',
    currentBusinessStatus: 'New Business / Startup',
    businessProjectType: '',
    estimatedProjectCost: '',
    loanAmountRequired: '',
    purposeOfFunding: 'Business establishment',
    locationState: '',
    locationDistrict: '',
    locationCity: '',
    locationPin: '',
    preferredLoanCategory: 'Not Sure → AI recommends',
    existingLoan: 'No',
    currentBusinessExperience: 'No experience'
  });

  const [isCityDropdownOpen, setIsCityDropdownOpen] = useState(false);
  const [isDistrictDropdownOpen, setIsDistrictDropdownOpen] = useState(false);
  const [autoDetectedPin, setAutoDetectedPin] = useState<string>('');
  const [pinDetectedPlace, setPinDetectedPlace] = useState<string>('');
  const cityDropdownRef = useRef<HTMLDivElement>(null);
  const districtDropdownRef = useRef<HTMLDivElement>(null);

  // Available cities for currently selected state
  const availableCities = useMemo(() => {
    return getCitiesForState(formData.locationState);
  }, [formData.locationState]);

  // Available districts for currently selected state
  const availableDistricts = useMemo(() => {
    return getDistrictsForState(formData.locationState);
  }, [formData.locationState]);

  // Live filter cities based on what user has typed (e.g. "ko" matches "Karol Bagh", "Connaught Place", "Kotla", "Kondli", etc.)
  const filteredCities = useMemo(() => {
    if (!formData.locationCity || !formData.locationCity.trim()) {
      return availableCities;
    }
    const q = formData.locationCity.trim().toLowerCase();
    return availableCities.filter(c => c.toLowerCase().includes(q));
  }, [availableCities, formData.locationCity]);

  // Live filter districts based on what user has typed
  const filteredDistricts = useMemo(() => {
    if (!formData.locationDistrict || !formData.locationDistrict.trim()) {
      return availableDistricts;
    }
    const q = formData.locationDistrict.trim().toLowerCase();
    return availableDistricts.filter(d => d.toLowerCase().includes(q));
  }, [availableDistricts, formData.locationDistrict]);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (cityDropdownRef.current && !cityDropdownRef.current.contains(e.target as Node)) {
        setIsCityDropdownOpen(false);
      }
      if (districtDropdownRef.current && !districtDropdownRef.current.contains(e.target as Node)) {
        setIsDistrictDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleStateChange = (stateVal: string) => {
    setFormData(prev => {
      const isDifferent = prev.locationState.trim().toLowerCase() !== stateVal.trim().toLowerCase();
      return {
        ...prev,
        locationState: stateVal,
        locationDistrict: isDifferent ? '' : prev.locationDistrict,
        locationCity: isDifferent ? '' : prev.locationCity,
        locationPin: isDifferent ? '' : prev.locationPin
      };
    });
    setAutoDetectedPin('');
    setPinDetectedPlace('');
    // Auto-open city list as soon as state is chosen so all cities in that state are immediately visible!
    if (stateVal) {
      setTimeout(() => setIsCityDropdownOpen(true), 120);
    }
  };

  const handleCitySelect = (selectedCity: string) => {
    const currentState = formData.locationState;
    const detectedPin = getPincodeForCity(currentState, selectedCity);
    const detectedDistrict = getDistrictForCity(currentState, selectedCity);

    setFormData(prev => ({
      ...prev,
      locationCity: selectedCity,
      locationDistrict: detectedDistrict || prev.locationDistrict,
      locationPin: detectedPin || prev.locationPin
    }));

    if (detectedPin) {
      setAutoDetectedPin(detectedPin);
    }
    setPinDetectedPlace('');
    setIsCityDropdownOpen(false);
  };

  const handleCityInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    const currentState = formData.locationState;
    const detectedPin = getPincodeForCity(currentState, val);
    const detectedDistrict = getDistrictForCity(currentState, val);

    setFormData(prev => ({
      ...prev,
      locationCity: val,
      locationDistrict: (detectedDistrict && (!prev.locationDistrict || !prev.locationDistrict.trim())) 
        ? detectedDistrict 
        : prev.locationDistrict,
      locationPin: detectedPin ? detectedPin : prev.locationPin
    }));

    if (detectedPin) {
      setAutoDetectedPin(detectedPin);
    }
    setIsCityDropdownOpen(true);
  };

  const handleDistrictSelect = (selectedDistrict: string) => {
    setFormData(prev => {
      const next = { ...prev, locationDistrict: selectedDistrict };
      if (!prev.locationPin) {
        const pin = getPincodeForCity(prev.locationState, selectedDistrict);
        if (pin) {
          next.locationPin = pin;
          setAutoDetectedPin(pin);
        }
      }
      return next;
    });
    setIsDistrictDropdownOpen(false);
  };

  const handlePinInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawVal = e.target.value.replace(/\D/g, '').slice(0, 6);
    
    if (rawVal.length === 6) {
      const loc = lookupLocationByPincode(rawVal);
      if (loc) {
        setPinDetectedPlace(`${loc.city}, ${loc.state}`);
        setAutoDetectedPin(rawVal);
        setFormData(prev => ({
          ...prev,
          locationPin: rawVal,
          locationState: prev.locationState ? prev.locationState : loc.state,
          locationCity: prev.locationCity ? prev.locationCity : loc.city,
          locationDistrict: prev.locationDistrict ? prev.locationDistrict : (loc.district || '')
        }));
        return;
      }
    } else {
      setPinDetectedPlace('');
      if (rawVal !== autoDetectedPin) {
        setAutoDetectedPin('');
      }
    }

    setFormData(prev => ({ ...prev, locationPin: rawVal }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // --- Client-side Validation (defence-in-depth beyond HTML5 attributes) ---
    const name = formData.fullName.trim();
    if (!name || name.length < 2) {
      alert('Full Name must be at least 2 characters.');
      return;
    }
    if (name.length > 100) {
      alert('Full Name must not exceed 100 characters.');
      return;
    }

    const age = Number(formData.age);
    if (!formData.age || isNaN(age) || age < 18 || age > 100) {
      alert('Age must be a number between 18 and 100.');
      return;
    }

    const income = Number(formData.annualFamilyIncome);
    if (!formData.annualFamilyIncome || isNaN(income) || income < 0) {
      alert('Annual Family Income must be 0 or greater.');
      return;
    }

    const projectCost = Number(formData.estimatedProjectCost);
    if (!formData.estimatedProjectCost || isNaN(projectCost) || projectCost <= 0) {
      alert('Estimated Project Cost must be greater than 0.');
      return;
    }

    const loanAmount = Number(formData.loanAmountRequired);
    if (!formData.loanAmountRequired || isNaN(loanAmount) || loanAmount <= 0) {
      alert('Loan Amount Required must be greater than 0.');
      return;
    }
    if (loanAmount > projectCost) {
      alert('Loan Amount Required cannot exceed Estimated Project Cost.');
      return;
    }

    if (!formData.locationState.trim()) {
      alert('Please select a State.');
      return;
    }
    if (!formData.locationCity.trim()) {
      alert('Please enter a City.');
      return;
    }

    const pin = formData.locationPin.trim();
    if (!pin || !/^\d{6}$/.test(pin)) {
      alert('PIN Code must be exactly 6 digits.');
      return;
    }

    const projectType = formData.businessProjectType.trim();
    if (!projectType || projectType.length < 3) {
      alert('Business / Project Type must be at least 3 characters.');
      return;
    }
    if (projectType.length > 200) {
      alert('Business / Project Type must not exceed 200 characters.');
      return;
    }

    onComplete(formData);
  };

  return (
    <div className="flex-1 w-full max-w-4xl mx-auto px-4 py-12">
      <div className="mb-10 text-center">
        <h2 className="text-4xl font-serif text-[#36453B] font-medium tracking-tight mb-3">
          {t('app_form_title', 'Applicant Onboarding')}
        </h2>
        <p className="text-[#5A6B5F] text-lg">
          {t('app_form_subtitle', 'Please provide your personal and business details to check eligibility.')}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-[2rem] border border-[#EBE8E0] hover:border-[#36453B]/20 p-8 sm:p-12 shadow-sm hover:shadow-2xl transition-all duration-300 space-y-12 relative overflow-hidden group/form">
        {/* Decorative elements */}
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#F4F7F4] rounded-full opacity-60 group-hover/form:scale-125 group-hover/form:bg-[#E8F2EC] transition-all duration-500 pointer-events-none"></div>

        {/* --- SECTION 1: Personal Details --- */}
        <div className="relative z-10">
          <h3 className="text-xl font-serif text-[#36453B] mb-6 flex items-center gap-3 border-b border-[#EBE8E0] pb-3">
            <span className="w-8 h-8 rounded-full bg-[#F5F2EC] hover:bg-[#36453B] hover:text-white flex items-center justify-center text-sm font-bold text-[#36453B] transition-all duration-200 cursor-default">1</span>
            Personal Details
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-[#36453B] uppercase tracking-wider mb-2">1. Full Name *</label>
              <input type="text" name="fullName" required value={formData.fullName} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#36453B] hover:border-[#36453B] hover:shadow-sm transition-all text-[#36453B]" placeholder="As per official ID" />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#36453B] uppercase tracking-wider mb-2">3. Applicant Category *</label>
              <select name="applicantCategory" required value={formData.applicantCategory} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#36453B] hover:border-[#36453B] hover:shadow-sm transition-all text-[#36453B] cursor-pointer font-medium">
                <option value="SC">SC (Scheduled Caste)</option>
                <option value="ST">ST (Scheduled Tribe)</option>
                <option value="OBC">OBC (Other Backward Classes - Non Creamy Layer)</option>
                <option value="Minority">Minority (Muslim, Christian, Sikh, Buddhist, Jain, Parsi)</option>
                <option value="SafaiKaramchari">Safai Karamchari / Sanitation Worker</option>
                <option value="Divyangjan">Divyangjan (Person with Disability 40%+)</option>
                <option value="EBC">EBC / DNT (Economically Backward / De-notified Tribes)</option>
                <option value="General">General / Open (Open Schemes for All Citizens)</option>
                <option value="Other eligible category / as applicable">Other eligible category / as applicable</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#36453B] uppercase tracking-wider mb-2">4. Gender *</label>
              <select name="gender" required value={formData.gender} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#36453B] hover:border-[#36453B] hover:shadow-sm transition-all text-[#36453B] cursor-pointer">
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#36453B] uppercase tracking-wider mb-2">5. Age / Date of Birth *</label>
              <input type="number" name="age" required value={formData.age} onChange={handleChange} min="18" max="100" className="w-full px-4 py-3 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#36453B] hover:border-[#36453B] hover:shadow-sm transition-all text-[#36453B]" placeholder="e.g. 28" />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#36453B] uppercase tracking-wider mb-2">6. Education Status *</label>
              <select name="educationStatus" required value={formData.educationStatus} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#36453B] hover:border-[#36453B] hover:shadow-sm transition-all text-[#36453B] cursor-pointer">
                <option value="School">School</option>
                <option value="Undergraduate">Undergraduate</option>
                <option value="Graduate">Graduate</option>
                <option value="Postgraduate">Postgraduate</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#36453B] uppercase tracking-wider mb-2">7. Current Employment Status *</label>
              <select name="employmentStatus" required value={formData.employmentStatus} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#36453B] hover:border-[#36453B] hover:shadow-sm transition-all text-[#36453B] cursor-pointer">
                <option value="Self-employed">Self-employed</option>
                <option value="Employed">Employed</option>
                <option value="Unemployed">Unemployed</option>
                <option value="Student">Student</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#36453B] uppercase tracking-wider mb-2">8. Annual Family Income (₹) *</label>
              <input type="number" name="annualFamilyIncome" required value={formData.annualFamilyIncome} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#36453B] hover:border-[#36453B] hover:shadow-sm transition-all text-[#36453B]" placeholder="e.g. 250000" />
            </div>
          </div>
        </div>

        {/* --- SECTION 2: Business & Project Details --- */}
        <div className="relative z-10">
          <h3 className="text-xl font-serif text-[#36453B] mb-6 flex items-center gap-3 border-b border-[#EBE8E0] pb-3">
            <span className="w-8 h-8 rounded-full bg-[#F5F2EC] flex items-center justify-center text-sm font-bold text-[#36453B]">2</span>
            Business & Project Details
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-[#36453B] uppercase tracking-wider mb-2">9. Current Business Status *</label>
              <select name="currentBusinessStatus" required value={formData.currentBusinessStatus} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#36453B] hover:border-[#36453B] hover:shadow-sm transition-all text-[#36453B] cursor-pointer">
                <option value="New Business / Startup">New Business / Startup</option>
                <option value="Existing Business">Existing Business</option>
                <option value="Expansion of Existing Business">Expansion of Existing Business</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#36453B] uppercase tracking-wider mb-2">2. Business Type *</label>
              <select name="businessType" required value={formData.businessType} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#36453B] hover:border-[#36453B] hover:shadow-sm transition-all text-[#36453B] cursor-pointer">
                <option value="Manufacturing">Manufacturing</option>
                <option value="Service">Service</option>
                <option value="Trading">Trading</option>
                <option value="Agriculture / Allied">Agriculture / Allied</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-[#36453B] uppercase tracking-wider mb-2">10. Business / Project Type *</label>
              <input type="text" name="businessProjectType" required value={formData.businessProjectType} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#36453B] hover:border-[#36453B] hover:shadow-sm transition-all text-[#36453B]" placeholder="Briefly describe your project/business" />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#36453B] uppercase tracking-wider mb-2">17. Current Business Experience *</label>
              <select name="currentBusinessExperience" required value={formData.currentBusinessExperience} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#36453B] hover:border-[#36453B] hover:shadow-sm transition-all text-[#36453B] cursor-pointer">
                <option value="No experience">No experience</option>
                <option value="Less than 1 year">Less than 1 year</option>
                <option value="1–3 years">1–3 years</option>
                <option value="3–5 years">3–5 years</option>
                <option value="5+ years">5+ years</option>
              </select>
            </div>

            {/* 14. Business Location */}
            <div className="md:col-span-2 mt-2">
              <div className="flex items-center justify-between gap-2 mb-3">
                <label className="block text-xs font-bold text-[#36453B] uppercase tracking-wider">
                  14. Enterprise Location (State, District, City/Sub-Town) *
                </label>
                {formData.locationState && availableCities.length > 0 && (
                  <span className="text-[11px] font-bold text-[#467A63] bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    <Check className="w-3 h-3 text-emerald-600" />
                    <span>{availableCities.length} Cities in {formData.locationState} Ready</span>
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {/* 1. STATE */}
                <div className="relative">
                  <input
                    type="text"
                    name="locationState"
                    required
                    list="all-indian-states-list"
                    autoComplete="off"
                    value={formData.locationState}
                    onChange={(e) => handleStateChange(e.target.value)}
                    placeholder="Select or Type State *"
                    className="w-full px-4 py-3 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#36453B] text-sm text-[#36453B] font-medium placeholder:font-normal"
                  />
                  <datalist id="all-indian-states-list">
                    {ALL_STATES_AND_UTS.map(st => (
                      <option key={st} value={st} />
                    ))}
                  </datalist>
                </div>

                {/* 2. DISTRICT (State-Linked) */}
                <div className="relative" ref={districtDropdownRef}>
                  <div className="relative">
                    <input
                      type="text"
                      name="locationDistrict"
                      required
                      list="state-districts-list"
                      autoComplete="off"
                      value={formData.locationDistrict}
                      onChange={(e) => {
                        handleChange(e);
                        setIsDistrictDropdownOpen(true);
                      }}
                      onFocus={() => {
                        if (formData.locationState && availableDistricts.length > 0) {
                          setIsDistrictDropdownOpen(true);
                        }
                      }}
                      disabled={!formData.locationState}
                      placeholder={
                        formData.locationState 
                          ? (availableDistricts.length > 0 ? `District in ${formData.locationState}` : "District (e.g. Pune)")
                          : "Select State First"
                      }
                      className="w-full pl-4 pr-9 py-3 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#36453B] text-sm text-[#36453B] disabled:opacity-50 disabled:cursor-not-allowed font-medium placeholder:font-normal"
                    />
                    {formData.locationState && availableDistricts.length > 0 && (
                      <button
                        type="button"
                        tabIndex={-1}
                        onClick={() => setIsDistrictDropdownOpen(prev => !prev)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-[#36453B] transition-colors cursor-pointer"
                        title={`View all ${availableDistricts.length} districts in ${formData.locationState}`}
                      >
                        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isDistrictDropdownOpen ? 'rotate-180' : ''}`} />
                      </button>
                    )}
                  </div>

                  <datalist id="state-districts-list">
                    {availableDistricts.map(dist => (
                      <option key={dist} value={dist} />
                    ))}
                  </datalist>

                  {/* Dropdown for Districts */}
                  {isDistrictDropdownOpen && formData.locationState && availableDistricts.length > 0 && (
                    <div className="absolute left-0 right-0 top-full mt-1.5 bg-white rounded-2xl border border-[#EBE8E0] shadow-xl z-50 overflow-hidden animate-fadeIn max-h-60 flex flex-col">
                      <div className="p-2.5 bg-[#FAF9F6] border-b border-[#EBE8E0] flex items-center justify-between text-[11px] font-bold text-[#5A6B5F]">
                        <span>🏛️ Districts in {formData.locationState} ({filteredDistricts.length})</span>
                        <button
                          type="button"
                          onClick={() => setIsDistrictDropdownOpen(false)}
                          className="text-gray-400 hover:text-gray-700 font-bold px-1 cursor-pointer"
                        >
                          ✕
                        </button>
                      </div>

                      <div className="overflow-y-auto p-1.5 divide-y divide-[#F5F2EC]">
                        {filteredDistricts.length === 0 ? (
                          <div className="p-3 text-center text-xs text-gray-400">
                            <div>No exact district match for "{formData.locationDistrict}"</div>
                            <button
                              type="button"
                              onClick={() => handleDistrictSelect(formData.locationDistrict)}
                              className="mt-1 text-xs text-[#36453B] font-bold underline cursor-pointer"
                            >
                              Use custom: "{formData.locationDistrict}"
                            </button>
                          </div>
                        ) : (
                          filteredDistricts.map(dist => (
                            <button
                              key={dist}
                              type="button"
                              onClick={() => handleDistrictSelect(dist)}
                              className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                                formData.locationDistrict.toLowerCase() === dist.toLowerCase()
                                  ? 'bg-[#36453B] text-white'
                                  : 'text-[#36453B] hover:bg-[#FAF9F6]'
                              }`}
                            >
                              <span>{dist}</span>
                              {formData.locationDistrict.toLowerCase() === dist.toLowerCase() && (
                                <Check className="w-3.5 h-3.5 text-white" />
                              )}
                            </button>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* 3. CITY / SUB-TOWN (State-Linked: All cities appear as soon as state is chosen) */}
                <div className="relative" ref={cityDropdownRef}>
                  <div className="relative">
                    <input
                      type="text"
                      name="locationCity"
                      required
                      list="state-cities-list"
                      autoComplete="off"
                      value={formData.locationCity}
                      onChange={handleCityInputChange}
                      onFocus={() => {
                        if (formData.locationState && availableCities.length > 0) {
                          setIsCityDropdownOpen(true);
                        }
                      }}
                      disabled={!formData.locationState}
                      placeholder={
                        formData.locationState
                          ? `City in ${formData.locationState} (${availableCities.length})`
                          : "Select State First"
                      }
                      className="w-full pl-4 pr-9 py-3 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#36453B] text-sm text-[#36453B] disabled:opacity-50 disabled:cursor-not-allowed font-medium placeholder:font-normal"
                    />
                    {formData.locationState && availableCities.length > 0 && (
                      <button
                        type="button"
                        tabIndex={-1}
                        onClick={() => setIsCityDropdownOpen(prev => !prev)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-[#36453B] transition-colors cursor-pointer"
                        title={`View all ${availableCities.length} cities in ${formData.locationState}`}
                      >
                        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isCityDropdownOpen ? 'rotate-180' : ''}`} />
                      </button>
                    )}
                  </div>

                  <datalist id="state-cities-list">
                    {availableCities.map(city => (
                      <option key={city} value={city} />
                    ))}
                  </datalist>

                  {/* Interactive Dropdown for Cities */}
                  {isCityDropdownOpen && formData.locationState && availableCities.length > 0 && (
                    <div className="absolute left-0 right-0 top-full mt-1.5 bg-white rounded-2xl border border-[#EBE8E0] shadow-2xl z-50 overflow-hidden animate-fadeIn max-h-64 flex flex-col ring-1 ring-black/5">
                      <div className="p-2.5 bg-[#FAF9F6] border-b border-[#EBE8E0] flex items-center justify-between text-[11px] font-bold text-[#5A6B5F]">
                        <span>🏙️ Cities in {formData.locationState} ({filteredCities.length})</span>
                        <button
                          type="button"
                          onClick={() => setIsCityDropdownOpen(false)}
                          className="text-gray-400 hover:text-gray-700 font-bold px-1 cursor-pointer"
                        >
                          ✕
                        </button>
                      </div>

                      <div className="overflow-y-auto p-1.5 divide-y divide-[#F5F2EC]">
                        {filteredCities.length === 0 ? (
                          <div className="p-3 text-center text-xs text-gray-400">
                            <div>No exact city match for "{formData.locationCity}"</div>
                            <button
                              type="button"
                              onClick={() => handleCitySelect(formData.locationCity)}
                              className="mt-1.5 text-xs text-[#36453B] font-bold underline cursor-pointer"
                            >
                              Use custom city: "{formData.locationCity}"
                            </button>
                          </div>
                        ) : (
                          filteredCities.map((city) => (
                            <button
                              key={city}
                              type="button"
                              onClick={() => handleCitySelect(city)}
                              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                                formData.locationCity.toLowerCase() === city.toLowerCase()
                                  ? 'bg-[#36453B] text-white'
                                  : 'text-[#36453B] hover:bg-[#FAF9F6]'
                              }`}
                            >
                              <span>{city}</span>
                              {formData.locationCity.toLowerCase() === city.toLowerCase() && (
                                <Check className="w-3.5 h-3.5 text-white" />
                              )}
                            </button>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* 4. PIN CODE (Auto-detected from City / Reverse Detects Place) */}
                <div>
                  <div className="relative">
                    <input
                      type="text"
                      name="locationPin"
                      required
                      maxLength={6}
                      value={formData.locationPin}
                      onChange={handlePinInputChange}
                      placeholder="PIN Code (e.g. 110001)"
                      className={`w-full pl-4 pr-10 py-3 rounded-xl border bg-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#36453B] text-sm text-[#36453B] font-medium placeholder:font-normal transition-all ${
                        (autoDetectedPin && formData.locationPin === autoDetectedPin) || pinDetectedPlace
                          ? 'border-[#2D6A4F]/40 bg-[#F4F9F5]'
                          : 'border-[#EBE8E0]'
                      }`}
                    />
                    {((autoDetectedPin && formData.locationPin === autoDetectedPin) || pinDetectedPlace) && (
                      <div 
                        className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center text-[#2D6A4F]"
                        title="Postal PIN Code auto-detected"
                      >
                        <Zap className="w-4 h-4 fill-[#2D6A4F]" />
                      </div>
                    )}
                  </div>

                  {/* Auto-detected Visual Badge */}
                  {autoDetectedPin && formData.locationPin === autoDetectedPin ? (
                    <div className="flex items-center gap-1.5 mt-1.5 text-[11px] text-[#2D6A4F] font-semibold animate-fadeIn">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E8F5E9] text-[#2D6A4F] text-[10px] font-bold tracking-wide shadow-xs">
                        <Zap className="w-3 h-3 fill-[#2D6A4F]" /> Auto-detected
                      </span>
                      <span>PIN for {formData.locationCity || formData.locationState}</span>
                    </div>
                  ) : pinDetectedPlace ? (
                    <div className="flex items-center gap-1.5 mt-1.5 text-[11px] text-[#2D6A4F] font-semibold animate-fadeIn">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E8F5E9] text-[#2D6A4F] text-[10px] font-bold shadow-xs">
                        <MapPin className="w-3 h-3 text-[#2D6A4F]" /> Detected: {pinDetectedPlace}
                      </span>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- SECTION 3: Financial Requirements --- */}
        <div className="relative z-10">
          <h3 className="text-xl font-serif text-[#36453B] mb-6 flex items-center gap-3 border-b border-[#EBE8E0] pb-3">
            <span className="w-8 h-8 rounded-full bg-[#F5F2EC] flex items-center justify-center text-sm font-bold text-[#36453B]">3</span>
            Financial Requirements
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-[#36453B] uppercase tracking-wider mb-2">11. Estimated Project Cost (₹) *</label>
              <input type="number" name="estimatedProjectCost" required value={formData.estimatedProjectCost} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#36453B] hover:border-[#36453B] hover:shadow-sm transition-all text-[#36453B]" placeholder="e.g. 1000000" />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#36453B] uppercase tracking-wider mb-2">12. Loan Amount Required (₹) *</label>
              <input type="number" name="loanAmountRequired" required value={formData.loanAmountRequired} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#36453B] hover:border-[#36453B] hover:shadow-sm transition-all text-[#36453B]" placeholder="e.g. 500000" />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#36453B] uppercase tracking-wider mb-2">13. Purpose of Funding *</label>
              <select name="purposeOfFunding" required value={formData.purposeOfFunding} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#36453B] hover:border-[#36453B] hover:shadow-sm transition-all text-[#36453B] cursor-pointer">
                <option value="Business establishment">Business establishment</option>
                <option value="Business expansion">Business expansion</option>
                <option value="Working capital">Working capital</option>
                <option value="Equipment / machinery">Equipment / machinery</option>
                <option value="Education">Education</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#36453B] uppercase tracking-wider mb-2">15. Preferred Loan Category *</label>
              <select name="preferredLoanCategory" required value={formData.preferredLoanCategory} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#36453B] hover:border-[#36453B] hover:shadow-sm transition-all text-[#36453B] cursor-pointer">
                <option value="Not Sure → AI recommends">Not Sure → AI recommends</option>
                <option value="Micro Finance">Micro Finance</option>
                <option value="Term Loan">Term Loan</option>
                <option value="Educational Loan">Educational Loan</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-[#36453B] uppercase tracking-wider mb-3">16. Existing Loan / Financial Obligation *</label>
              <div className="flex gap-4">
                <label className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-all cursor-pointer ${formData.existingLoan === 'Yes' ? 'border-[#E87A3E] bg-[#FFF8EE] shadow-xs' : 'border-[#EBE8E0] bg-[#FAF9F6] hover:bg-white hover:border-[#36453B]'}`}>
                  <input type="radio" name="existingLoan" value="Yes" checked={formData.existingLoan === 'Yes'} onChange={handleChange} className="w-4 h-4 text-[#E87A3E] border-gray-300 focus:ring-[#E87A3E]" />
                  <span className="text-sm font-semibold text-[#36453B]">Yes</span>
                </label>
                <label className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-all cursor-pointer ${formData.existingLoan === 'No' ? 'border-[#E87A3E] bg-[#FFF8EE] shadow-xs' : 'border-[#EBE8E0] bg-[#FAF9F6] hover:bg-white hover:border-[#36453B]'}`}>
                  <input type="radio" name="existingLoan" value="No" checked={formData.existingLoan === 'No'} onChange={handleChange} className="w-4 h-4 text-[#E87A3E] border-gray-300 focus:ring-[#E87A3E]" />
                  <span className="text-sm font-semibold text-[#36453B]">No</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Submit Area */}
        <div className="relative z-10 pt-6 border-t border-[#EBE8E0] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-[#A3A8A4] hover:text-[#5A6B5F] transition-colors cursor-default">
            <AlertCircle className="w-4 h-4 text-[#E87A3E]" />
            <span>All fields are mandatory.</span>
          </div>
          <button
            type="submit"
            className="w-full sm:w-auto bg-[#E87A3E] hover:bg-[#d66b32] text-white rounded-xl px-8 py-3.5 font-bold tracking-wide transition-all duration-300 hover:scale-[1.02] hover:-translate-y-0.5 hover:shadow-xl active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer shadow-md group"
          >
            {t('app_btn_submit', 'Save & Discover Matched Schemes')} <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
          </button>
        </div>
      </form>
    </div>
  );
};
