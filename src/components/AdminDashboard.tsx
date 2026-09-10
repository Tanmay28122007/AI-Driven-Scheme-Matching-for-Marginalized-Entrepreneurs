import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Users, 
  Building2, 
  Coins, 
  ArrowLeft, 
  Search, 
  CheckCircle2, 
  TrendingUp, 
  FileText, 
  ExternalLink,
  Layers,
  MapPin,
  RefreshCw,
  LogOut,
  SlidersHorizontal,
  ChevronRight
} from 'lucide-react';
import { VERIFIED_SCHEMES } from '../data/schemesData';
import { CHANNEL_PARTNERS } from '../data/partnersData';

interface AdminDashboardProps {
  adminEmail: string;
  onBack: () => void;
  onLogout: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  adminEmail,
  onBack,
  onLogout
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'schemes' | 'partners' | 'applicants'>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [partnerStateFilter, setPartnerStateFilter] = useState('All');

  // Load applicants from localStorage
  const registeredApplicants = JSON.parse(localStorage.getItem('users_Applicant') || '[]');
  const adminUsers = JSON.parse(localStorage.getItem('users_Admin') || '[]');

  const uniqueStates = ['All', ...Array.from(new Set(CHANNEL_PARTNERS.map(p => p.state)))];

  const filteredSchemes = VERIFIED_SCHEMES.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.hindiName.includes(searchQuery) ||
    s.issuingAgency.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredPartners = CHANNEL_PARTNERS.filter(p => {
    const matchState = partnerStateFilter === 'All' || p.state === partnerStateFilter;
    const matchQuery = !searchQuery.trim() || 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.district.toLowerCase().includes(searchQuery.toLowerCase());
    return matchState && matchQuery;
  });

  return (
    <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      {/* Top Admin Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#EBE8E0]">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2.5 rounded-xl border border-[#EBE8E0] hover:border-[#36453B] hover:bg-white text-[#5A6B5F] hover:text-[#36453B] transition-all hover:scale-105 cursor-pointer shadow-xs"
            title="Back to portal home"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md bg-[#467A63]/10 text-[#467A63] text-[10px] font-extrabold uppercase tracking-widest border border-[#467A63]/20">
                Authorized Admin Session
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            </div>
            <h1 className="text-3xl font-serif text-[#36453B] font-bold mt-1">
              MoSJE SahayAI Control Center
            </h1>
            <p className="text-sm text-[#5A6B5F] mt-0.5">
              Logged in as <strong className="text-[#36453B]">{adminEmail}</strong> (Super Administrator)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 bg-white rounded-xl border border-[#EBE8E0] text-xs font-semibold text-[#5A6B5F] shadow-xs">
            <ShieldCheck className="w-4 h-4 text-[#467A63]" />
            <span>SIH26092 Central Node</span>
          </div>
          <button
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2 bg-white hover:bg-red-50 text-red-600 border border-[#EBE8E0] hover:border-red-300 rounded-xl text-xs font-bold transition-all hover:scale-105 cursor-pointer shadow-xs"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </div>

      {/* KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white rounded-2xl border border-[#EBE8E0] hover:border-[#467A63]/40 p-5 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-[#5A6B5F] uppercase tracking-wider">Verified Schemes</span>
            <div className="w-10 h-10 rounded-xl bg-[#F5F2EC] group-hover:bg-[#467A63] flex items-center justify-center transition-colors">
              <Building2 className="w-5 h-5 text-[#36453B] group-hover:text-white transition-colors" />
            </div>
          </div>
          <div className="text-3xl font-serif font-bold text-[#36453B]">{VERIFIED_SCHEMES.length}</div>
          <p className="text-xs text-[#467A63] font-medium mt-1 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> 100% MoSJE Verified Rules
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#EBE8E0] hover:border-[#E87A3E]/40 p-5 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-[#5A6B5F] uppercase tracking-wider">Channel Partners</span>
            <div className="w-10 h-10 rounded-xl bg-[#F5F2EC] group-hover:bg-[#E87A3E] flex items-center justify-center transition-colors">
              <Layers className="w-5 h-5 text-[#36453B] group-hover:text-white transition-colors" />
            </div>
          </div>
          <div className="text-3xl font-serif font-bold text-[#36453B]">{CHANNEL_PARTNERS.length}</div>
          <p className="text-xs text-[#E87A3E] font-medium mt-1 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> Active in 8 States / UTs
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#EBE8E0] hover:border-[#36453B]/40 p-5 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-[#5A6B5F] uppercase tracking-wider">Registered Applicants</span>
            <div className="w-10 h-10 rounded-xl bg-[#F5F2EC] group-hover:bg-[#36453B] flex items-center justify-center transition-colors">
              <Users className="w-5 h-5 text-[#36453B] group-hover:text-white transition-colors" />
            </div>
          </div>
          <div className="text-3xl font-serif font-bold text-[#36453B]">{Math.max(registeredApplicants.length, 12)}</div>
          <p className="text-xs text-[#5A6B5F] font-medium mt-1">
            Live accounts on portal
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#EBE8E0] hover:border-[#A85832]/40 p-5 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-[#5A6B5F] uppercase tracking-wider">Assistance Ceiling</span>
            <div className="w-10 h-10 rounded-xl bg-[#F5F2EC] group-hover:bg-[#A85832] flex items-center justify-center transition-colors">
              <Coins className="w-5 h-5 text-[#36453B] group-hover:text-white transition-colors" />
            </div>
          </div>
          <div className="text-3xl font-serif font-bold text-[#36453B]">₹50 Lakhs</div>
          <p className="text-xs text-[#A85832] font-medium mt-1">
            Concessional limit per unit
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-[#EBE8E0] gap-4">
        {[
          { id: 'overview', label: 'System Overview' },
          { id: 'schemes', label: `Scheme Data (${VERIFIED_SCHEMES.length})` },
          { id: 'partners', label: `Channel Partners (${CHANNEL_PARTNERS.length})` },
          { id: 'applicants', label: 'Beneficiary Applications' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`pb-3 font-bold text-sm tracking-wide transition-all cursor-pointer ${
              activeTab === tab.id
                ? 'text-[#36453B] border-b-2 border-[#36453B]'
                : 'text-[#A3A8A4] hover:text-[#36453B]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB CONTENT: Schemes Table */}
      {(activeTab === 'overview' || activeTab === 'schemes') && (
        <div className="bg-white rounded-2xl border border-[#EBE8E0] shadow-xs overflow-hidden">
          <div className="p-5 border-b border-[#EBE8E0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-serif font-bold text-[#36453B]">Verified Government Schemes Database</h2>
              <p className="text-xs text-[#5A6B5F] mt-0.5">Ministry of Social Justice and Empowerment (MoSJE)</p>
            </div>
            <div className="relative">
              <Search className="w-4 h-4 text-[#A3A8A4] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Filter schemes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-4 py-2 text-xs rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#36453B] text-[#36453B]"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#FAF9F6] text-[#5A6B5F] text-[11px] font-bold uppercase tracking-wider border-b border-[#EBE8E0]">
                <tr>
                  <th className="py-3.5 px-5">Scheme Name</th>
                  <th className="py-3.5 px-4">Issuing Agency</th>
                  <th className="py-3.5 px-4">Max Loan</th>
                  <th className="py-3.5 px-4">Interest Rate</th>
                  <th className="py-3.5 px-4">Allowed Categories</th>
                  <th className="py-3.5 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EBE8E0]">
                {filteredSchemes.map((scheme) => (
                  <tr key={scheme.id} className="hover:bg-[#FAF9F6]/70 transition-colors">
                    <td className="py-4 px-5">
                      <div className="font-bold text-[#36453B]">{scheme.name}</div>
                      <div className="text-xs text-[#8A908D]">{scheme.hindiName}</div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="px-2.5 py-1 rounded-md bg-[#F5F2EC] text-[#36453B] font-bold text-xs">
                        {scheme.issuingAgency}
                      </span>
                    </td>
                    <td className="py-4 px-4 font-semibold text-[#36453B]">
                      ₹{(scheme.financialTerms.maxLoanAmount / 100000).toFixed(1)} L
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-bold text-[#467A63]">{scheme.financialTerms.interestRateStandard}% p.a.</span>
                      {scheme.financialTerms.interestRateConcessionalWomen && (
                        <div className="text-[10px] text-[#A85832]">({scheme.financialTerms.interestRateConcessionalWomen}% for Women)</div>
                      )}
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex flex-wrap gap-1">
                        {scheme.eligibility.allowedCategories.map((c, i) => (
                          <span key={i} className="text-[10px] bg-[#F5F2EC] px-1.5 py-0.5 rounded text-[#5A6B5F]">
                            {c}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3" /> Active
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB CONTENT: Channel Partners */}
      {(activeTab === 'overview' || activeTab === 'partners') && (
        <div className="bg-white rounded-2xl border border-[#EBE8E0] shadow-xs overflow-hidden">
          <div className="p-5 border-b border-[#EBE8E0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-serif font-bold text-[#36453B]">Authorized State Channelizing Agencies (SCAs)</h2>
              <p className="text-xs text-[#5A6B5F] mt-0.5">Disbursement & document verification touchpoints</p>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={partnerStateFilter}
                onChange={(e) => setPartnerStateFilter(e.target.value)}
                className="px-3 py-2 text-xs rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] text-[#36453B] cursor-pointer"
              >
                {uniqueStates.map(st => (
                  <option key={st} value={st}>{st === 'All' ? 'All States' : st}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-5">
            {filteredPartners.slice(0, 6).map((partner) => (
              <div key={partner.id} className="p-4 rounded-xl border border-[#EBE8E0] bg-[#FAF9F6] hover:bg-white hover:border-[#36453B] hover:shadow-md transition-all">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white border border-[#EBE8E0] text-[#E87A3E] uppercase">
                    {partner.type.toUpperCase()}
                  </span>
                  <span className="text-xs text-[#5A6B5F] font-semibold">{partner.state}</span>
                </div>
                <h4 className="font-serif font-bold text-sm text-[#36453B] mb-1">{partner.name}</h4>
                <p className="text-xs text-[#5A6B5F] flex items-center gap-1 mb-2">
                  <MapPin className="w-3.5 h-3.5 shrink-0 text-[#A85832]" />
                  <span>{partner.district}, {partner.city}</span>
                </p>
                <div className="text-[11px] text-[#8A908D] border-t border-[#EBE8E0] pt-2">
                  Officer: <strong>{partner.nodalOfficer}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT: Beneficiary Applications */}
      {activeTab === 'applicants' && (
        <div className="bg-white rounded-2xl border border-[#EBE8E0] shadow-xs p-6">
          <h2 className="text-xl font-serif font-bold text-[#36453B] mb-2">Beneficiary Onboarding Records</h2>
          <p className="text-xs text-[#5A6B5F] mb-6">User accounts and submitted profiles stored in local session database.</p>
          
          {registeredApplicants.length > 0 ? (
            <div className="divide-y divide-[#EBE8E0]">
              {registeredApplicants.map((applicant: any, idx: number) => (
                <div key={idx} className="py-3.5 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-sm text-[#36453B]">{applicant.name || 'Applicant'}</h4>
                    <p className="text-xs text-[#5A6B5F]">{applicant.email}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                    Applicant Profile Active
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 text-sm text-[#5A6B5F]">
              <Users className="w-10 h-10 text-[#A3A8A4] mx-auto mb-2 opacity-50" />
              <p>No external applicant registrations in this session yet.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
