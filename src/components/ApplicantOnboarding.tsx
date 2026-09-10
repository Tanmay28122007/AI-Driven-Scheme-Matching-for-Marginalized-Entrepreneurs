import React, { useState } from 'react';
import { ArrowRight, Save, Info, AlertCircle } from 'lucide-react';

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete(formData);
  };

  return (
    <div className="flex-1 w-full max-w-4xl mx-auto px-4 py-12">
      <div className="mb-10 text-center">
        <h2 className="text-4xl font-serif text-[#36453B] font-medium tracking-tight mb-3">
          Applicant Onboarding
        </h2>
        <p className="text-[#5A6B5F] text-lg">
          Please provide your personal and business details to check eligibility.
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
              <label className="block text-xs font-bold text-[#36453B] uppercase tracking-wider mb-3">14. Enterprise Location (State, District, City/Sub-Town) *</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <input 
                    type="text" 
                    name="locationState" 
                    required 
                    list="indian-states-list" 
                    value={formData.locationState} 
                    onChange={handleChange} 
                    placeholder="Select or Type State" 
                    className="w-full px-4 py-3 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#36453B] text-sm text-[#36453B]" 
                  />
                  <datalist id="indian-states-list">
                    <option value="Andhra Pradesh" />
                    <option value="Assam" />
                    <option value="Bihar" />
                    <option value="Chhattisgarh" />
                    <option value="Delhi" />
                    <option value="Gujarat" />
                    <option value="Haryana" />
                    <option value="Himachal Pradesh" />
                    <option value="Jharkhand" />
                    <option value="Karnataka" />
                    <option value="Kerala" />
                    <option value="Madhya Pradesh" />
                    <option value="Maharashtra" />
                    <option value="Odisha" />
                    <option value="Punjab" />
                    <option value="Rajasthan" />
                    <option value="Tamil Nadu" />
                    <option value="Telangana" />
                    <option value="Uttar Pradesh" />
                    <option value="Uttarakhand" />
                    <option value="West Bengal" />
                  </datalist>
                </div>
                <input type="text" name="locationDistrict" required value={formData.locationDistrict} onChange={handleChange} placeholder="District (e.g. Pune, Lucknow)" className="w-full px-4 py-3 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#36453B] text-sm text-[#36453B]" />
                <input type="text" name="locationCity" required value={formData.locationCity} onChange={handleChange} placeholder="City / Sub-Town / Village" className="w-full px-4 py-3 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#36453B] text-sm text-[#36453B]" />
                <input type="text" name="locationPin" required value={formData.locationPin} onChange={handleChange} placeholder="PIN Code (e.g. 411001)" className="w-full px-4 py-3 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#36453B] text-sm text-[#36453B]" />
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
            Submit Application <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
          </button>
        </div>
      </form>
    </div>
  );
};
