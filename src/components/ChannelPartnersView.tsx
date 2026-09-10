import React, { useState, useMemo } from 'react';
import { 
  MapPin, 
  Building2, 
  Phone, 
  Mail, 
  User, 
  CheckCircle2, 
  ExternalLink, 
  Navigation, 
  Search, 
  Filter,
  Download,
  ShieldCheck,
  Compass,
  FileText
} from 'lucide-react';
import { ChannelPartner, SchemeDefinition } from '../types';
import { CHANNEL_PARTNERS } from '../data/partnersData';
import { VERIFIED_SCHEMES } from '../data/schemesData';
import { SupportedLanguage, TRANSLATIONS } from '../data/translations';

interface ChannelPartnersViewProps {
  initialScheme?: SchemeDefinition;
  applicantState?: string;
  applicantDistrict?: string;
  currentLanguage: SupportedLanguage;
}

export const ChannelPartnersView: React.FC<ChannelPartnersViewProps> = ({
  initialScheme,
  applicantState = 'Maharashtra',
  applicantDistrict = 'Pune',
  currentLanguage
}) => {
  const [selectedState, setSelectedState] = useState<string>(applicantState || 'All');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedSchemeId, setSelectedSchemeId] = useState<string>(initialScheme?.id || 'All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activePartner, setActivePartner] = useState<ChannelPartner | null>(CHANNEL_PARTNERS[0] || null);

  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  const statesList = useMemo(() => {
    const list = Array.from(new Set(CHANNEL_PARTNERS.map(p => p.state)));
    return ['All', ...list.sort()];
  }, []);

  const filteredPartners = useMemo(() => {
    return CHANNEL_PARTNERS.filter(p => {
      const matchState = selectedState === 'All' || p.state.toLowerCase() === selectedState.toLowerCase();
      const matchType = selectedType === 'All' || p.type === selectedType;
      const matchScheme = selectedSchemeId === 'All' || p.supportedSchemes.includes(selectedSchemeId);
      const matchQuery = !searchQuery.trim() || 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.nodalOfficer.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchState && matchType && matchScheme && matchQuery;
    });
  }, [selectedState, selectedType, selectedSchemeId, searchQuery]);

  const handleDownloadRoutingSlip = (partner: ChannelPartner) => {
    const content = `=====================================================
SAHAYAI - CHANNEL PARTNER ROUTING SLIP
Ministry of Social Justice & Empowerment (MoSJE)
Smart India Hackathon 2026 • Problem SIH26092
=====================================================

CHANNEL PARTNER DETAILS:
Name: ${partner.name}
Type: ${partner.typeName} (${partner.type})
Address: ${partner.address}, ${partner.city}, ${partner.state} - ${partner.pincode}
Nodal Officer: ${partner.nodalOfficer}
Contact: ${partner.contactPhone}
Email: ${partner.email}

SCHEMES FACILITATED:
${partner.supportedSchemes.join(', ')}

OFFICIAL INSTRUCTIONS FOR BENEFICIARY:
1. Carry original Caste Certificate, Income Certificate & Aadhaar.
2. Present this introduction slip at the designated Nodal Helpdesk.
3. Submit Detailed Project Report (DPR) along with Form-A.

DISCLAIMER:
Recommendation ≠ Loan Approval. Sanction is determined by the Channel Partner in accordance with MoSJE statutory guidelines.
Generated on: ${new Date().toLocaleDateString('en-IN')}
=====================================================`;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SahayAI_RoutingSlip_${partner.id}.txt`;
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
              <MapPin className="w-3.5 h-3.5 text-orange-600" />
              <span>MoSJE Authorized Channel Partner Network</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0A2540]">
              State Channelizing Agency &amp; Bank Routing
            </h1>
            <p className="text-xs sm:text-sm text-slate-700">
              Locate authorized SCAs, Public Sector Banks, Regional Rural Banks (RRBs), and NBFC-MFIs in your district.
            </p>
          </div>

          <div className="bg-orange-500 text-white px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider shadow-md shrink-0">
            {filteredPartners.length} Partner Centers Found
          </div>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Search Box */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search partner, city, officer..."
              className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-500 focus:outline-none font-medium text-[#0A2540]"
            />
          </div>

          {/* State Filter */}
          <div>
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 bg-white font-semibold text-[#0A2540] focus:ring-2 focus:ring-orange-500 cursor-pointer"
            >
              {statesList.map(st => (
                <option key={st} value={st}>{st === 'All' ? 'All States & UTs' : st}</option>
              ))}
            </select>
          </div>

          {/* Partner Type Filter */}
          <div>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 bg-white font-semibold text-[#0A2540] focus:ring-2 focus:ring-orange-500 cursor-pointer"
            >
              <option value="All">All Partner Types</option>
              <option value="SCA">State Channelizing Agencies (SCAs)</option>
              <option value="PSB">Public Sector Banks (PSBs)</option>
              <option value="RRB">Regional Rural Banks (RRBs)</option>
              <option value="NBFC_MFI">NBFC-MFIs (Microfinance)</option>
            </select>
          </div>

          {/* Scheme Filter */}
          <div>
            <select
              value={selectedSchemeId}
              onChange={(e) => setSelectedSchemeId(e.target.value)}
              className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 bg-white font-semibold text-[#0A2540] focus:ring-2 focus:ring-orange-500 cursor-pointer"
            >
              <option value="All">All Supported Schemes</option>
              {VERIFIED_SCHEMES.map(s => (
                <option key={s.id} value={s.id}>{s.issuingAgency} - {s.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Content Layout (List + Interactive Card Detail) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Partner Directory List (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          <h2 className="text-base font-black text-[#0A2540] flex items-center justify-between uppercase tracking-wider">
            <span>Verified Nodal Centers</span>
            <span className="text-xs text-slate-500 font-semibold normal-case">Click a center to inspect routing roadmap</span>
          </h2>

          <div className="space-y-3 max-h-[700px] overflow-y-auto pr-1">
            {filteredPartners.map((partner) => {
              const isSelected = activePartner?.id === partner.id;
              return (
                <div
                  key={partner.id}
                  onClick={() => setActivePartner(partner)}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'border-orange-500 shadow-md ring-2 ring-orange-500/20 bg-[#FFFDF9]'
                      : 'border-slate-200 hover:border-slate-300 shadow-xs bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-orange-100 text-orange-900 border border-orange-200">
                          {partner.typeName}
                        </span>
                        <span className="text-xs font-semibold text-slate-500">
                          {partner.district}, {partner.state}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-[#0A2540]">
                        {partner.name}
                      </h3>
                      <p className="text-xs text-slate-600 line-clamp-2">
                        {partner.address}
                      </p>
                    </div>

                    {partner.statusVerified && (
                      <span className="shrink-0 text-emerald-600" title="Verified MoSJE Channel Partner">
                        <CheckCircle2 className="w-5 h-5" />
                      </span>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-1.5 text-slate-600 font-medium">
                      <Phone className="w-3.5 h-3.5 text-slate-400" />
                      <span>{partner.contactPhone}</span>
                    </div>

                    <span className="text-orange-600 font-bold text-xs flex items-center gap-1">
                      Select for Routing &rarr;
                    </span>
                  </div>
                </div>
              );
            })}

            {filteredPartners.length === 0 && (
              <div className="p-8 text-center bg-white rounded-3xl border border-slate-200 text-slate-500">
                <p className="text-sm font-bold text-[#0A2540]">No channel partners match the selected filter criteria.</p>
                <p className="text-xs mt-1 text-slate-600">Try selecting "All States" or clearing search filters.</p>
              </div>
            )}
          </div>
        </div>

        {/* Selected Partner Detailed Routing & Instructions (6 cols) */}
        <div className="lg:col-span-6">
          {activePartner ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-6 sticky top-24">
              {/* Partner Header */}
              <div className="space-y-2 border-b border-slate-100 pb-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold bg-orange-100 text-orange-900 border border-orange-300 px-3 py-0.5 rounded-full">
                    {activePartner.typeName}
                  </span>
                  <span className="text-xs text-emerald-700 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Verified Active
                  </span>
                </div>
                <h3 className="text-lg font-black text-[#0A2540]">
                  {activePartner.name}
                </h3>
                <p className="text-xs text-slate-600 font-medium">
                  {activePartner.statusNote}
                </p>
              </div>

              {/* Location & Contact Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="bg-[#FFFDF9] p-4 rounded-2xl border border-orange-200 space-y-1">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                    Address &amp; Pincode
                  </span>
                  <p className="font-semibold text-[#0A2540]">{activePartner.address}</p>
                  <p className="text-slate-600 font-medium">PIN: {activePartner.pincode}</p>
                </div>

                <div className="bg-[#FFFDF9] p-4 rounded-2xl border border-orange-200 space-y-1">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                    Nodal Officer In-Charge
                  </span>
                  <p className="font-bold text-[#0A2540] flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-orange-600" />
                    {activePartner.nodalOfficer}
                  </p>
                  <p className="text-slate-700 font-medium flex items-center gap-1.5 mt-1">
                    <Phone className="w-3 h-3 text-slate-500" />
                    {activePartner.contactPhone}
                  </p>
                </div>
              </div>

              {/* Email & Portal Link */}
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs bg-orange-50/50 p-4 rounded-2xl border border-orange-200">
                <div className="flex items-center gap-2 text-slate-800 font-semibold">
                  <Mail className="w-4 h-4 text-orange-600" />
                  <span>{activePartner.email}</span>
                </div>

                {activePartner.onlinePortalUrl && (
                  <a
                    href={activePartner.onlinePortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-orange-600 hover:text-orange-700 font-bold flex items-center gap-1 underline"
                  >
                    <span>Official Portal</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              {/* Supported Schemes Tag Cloud */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-[#0A2540] uppercase tracking-wider">
                  Concessional Schemes Facilitated
                </span>
                <div className="flex flex-wrap gap-2">
                  {activePartner.supportedSchemes.map((scId) => {
                    const sc = VERIFIED_SCHEMES.find(s => s.id === scId);
                    return (
                      <span key={scId} className="bg-slate-100 text-[#0A2540] text-xs font-semibold px-3 py-1 rounded-full border border-slate-200">
                        {sc?.name || scId}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Routing Actions */}
              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleDownloadRoutingSlip(activePartner)}
                  className="w-full sm:w-auto flex-1 px-5 py-3 rounded-full bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md cursor-pointer transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Beneficiary Routing Slip</span>
                </button>

                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(`${activePartner.name}, ${activePartner.address}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-5 py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-[#0A2540] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors border border-slate-200"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#0A2540]" />
                  <span>Open Directions</span>
                </a>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center text-slate-500">
              <Compass className="w-8 h-8 mx-auto text-orange-500 mb-2" />
              <p className="text-sm font-bold text-[#0A2540]">Select a channel partner to view contact and submission guidance.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
