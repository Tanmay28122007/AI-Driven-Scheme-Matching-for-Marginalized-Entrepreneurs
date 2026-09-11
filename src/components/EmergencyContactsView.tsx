import React, { useState, useMemo } from 'react';
import { 
  PhoneCall, 
  Mail, 
  MapPin, 
  Building2, 
  Search, 
  ExternalLink, 
  ArrowLeft, 
  ShieldAlert, 
  Clock, 
  Copy, 
  Check, 
  AlertTriangle, 
  Sparkles, 
  Landmark, 
  Filter, 
  Users, 
  CheckCircle2, 
  Radio
} from 'lucide-react';
import { 
  EMERGENCY_CONTACTS, 
  GovernmentOfficialContact, 
  OfficialTier 
} from '../data/emergencyContactsData';
import { ALL_28_INDIAN_STATES, UNION_TERRITORIES } from '../data/statesData';

interface EmergencyContactsViewProps {
  onBack?: () => void;
  initialState?: string;
  onSelectActionNotice?: (official: GovernmentOfficialContact) => void;
}

export const EmergencyContactsView: React.FC<EmergencyContactsViewProps> = ({
  onBack,
  initialState,
  onSelectActionNotice
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTier, setSelectedTier] = useState<OfficialTier | 'all'>('all');
  const [selectedState, setSelectedState] = useState<string>(initialState || 'All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const statesList = useMemo(() => [
    'All',
    ...ALL_28_INDIAN_STATES,
    ...UNION_TERRITORIES
  ], []);

  const filteredContacts = useMemo(() => {
    return EMERGENCY_CONTACTS.filter(contact => {
      // Tier filter
      if (selectedTier !== 'all' && contact.tier !== selectedTier) return false;

      // State filter
      if (selectedState !== 'All') {
        const isNational = contact.state === 'All-India (National)';
        const matchesState = contact.state.toLowerCase() === selectedState.toLowerCase();
        if (!isNational && !matchesState) return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = contact.name.toLowerCase().includes(q);
        const matchesDesig = contact.designation.toLowerCase().includes(q);
        const matchesDept = contact.department.toLowerCase().includes(q);
        const matchesState = contact.state.toLowerCase().includes(q);
        const matchesDistrict = contact.district ? contact.district.toLowerCase().includes(q) : false;
        const matchesScope = contact.escalationScope.toLowerCase().includes(q);
        const matchesPhone = contact.phone.includes(q);

        if (!matchesName && !matchesDesig && !matchesDept && !matchesState && !matchesDistrict && !matchesScope && !matchesPhone) {
          return false;
        }
      }

      return true;
    });
  }, [selectedTier, selectedState, searchQuery]);

  const handleCopyContact = (contact: GovernmentOfficialContact) => {
    const text = `${contact.name} - ${contact.designation}\n${contact.department}\nPhone: ${contact.phone}${contact.alternatePhone ? ` / ${contact.alternatePhone}` : ''}\nEmail: ${contact.email}\nAddress: ${contact.officeAddress}`;
    navigator.clipboard.writeText(text);
    setCopiedId(contact.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#FFF5F5] via-[#FFFDF9] to-[#FFF9F0] rounded-3xl p-6 sm:p-8 border border-red-200 shadow-sm relative overflow-hidden">
        <div className="absolute -top-16 -right-16 w-64 h-64 bg-red-200/40 rounded-full blur-3xl pointer-events-none"></div>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-bold shadow-2xs hover:shadow-sm transition-all cursor-pointer mr-2"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
              )}
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-100 text-red-950 border border-red-300 text-xs font-bold shadow-2xs">
                <ShieldAlert className="w-3.5 h-3.5 text-red-600" />
                <span>Statutory Government Officials & Emergency Helplines</span>
              </div>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#36453B] font-serif">
              Emergency Contacts & Official Grievance Directory
            </h1>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
              Immediate escalation channels for entrepreneurs and marginalized applicants facing unlawful loan rejection, collateral extortion, subsidy denial, or caste harassment. Directly reach Central Ministry directors, State Channelizing Agencies (SCAs), and RBI Banking Ombudsmen.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <a
              href="tel:14566"
              className="px-6 py-3 rounded-2xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md hover:shadow-xl hover:scale-105 active:scale-95 uppercase tracking-wider"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Call MoSJE 24x7 (14566)</span>
            </a>
          </div>
        </div>
      </div>

      {/* TOP EMERGENCY SOS QUICK DIAL BAR */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            title: 'MoSJE Welfare SOS',
            number: '14566',
            label: '24x7 Toll-Free National Desk',
            color: 'bg-red-50 text-red-700 border-red-200'
          },
          {
            title: 'MSME Champions',
            number: '1800-180-6763',
            label: 'Credit & Subsidy Escalation',
            color: 'bg-orange-50 text-orange-800 border-orange-200'
          },
          {
            title: 'Financial Fraud & Scams',
            number: '1930',
            label: 'Immediate Bank Account Freeze',
            color: 'bg-blue-50 text-blue-800 border-blue-200'
          },
          {
            title: 'RBI Banking Ombudsman',
            number: '14448',
            label: 'Loan Refusal Redressal',
            color: 'bg-emerald-50 text-emerald-800 border-emerald-200'
          }
        ].map((sos, i) => (
          <a
            key={i}
            href={`tel:${sos.number.replace(/[^0-9]/g, '')}`}
            className={`p-4 rounded-2xl border ${sos.color} flex items-center justify-between shadow-2xs hover:shadow-md transition-all hover:scale-105 group`}
          >
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider block opacity-80">{sos.title}</span>
              <div className="text-xl font-mono font-extrabold mt-0.5 group-hover:underline flex items-center gap-1.5">
                <PhoneCall className="w-4 h-4 shrink-0" />
                <span>{sos.number}</span>
              </div>
              <span className="text-[10px] font-medium block mt-0.5">{sos.label}</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-white/80 flex items-center justify-center shadow-2xs group-hover:bg-white">
              <ExternalLink className="w-3.5 h-3.5" />
            </div>
          </a>
        ))}
      </div>

      {/* SEARCH AND FILTER BAR */}
      <div className="bg-white rounded-3xl border border-[#EBE8E0] p-5 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by official name, ministry, designation, state, or issue (e.g., 'rejection', 'SC', 'MUDRA')..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#36453B] focus:ring-1 focus:ring-[#36453B] text-xs text-[#0A2540] placeholder:text-slate-400 outline-none transition-all"
            />
          </div>

          {/* State Filter */}
          <div className="flex items-center gap-2 shrink-0">
            <Filter className="w-4 h-4 text-slate-400" />
            <span className="text-xs font-bold text-slate-600 whitespace-nowrap">Filter State:</span>
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-[#0A2540] bg-white cursor-pointer"
            >
              {statesList.map(st => (
                <option key={st} value={st}>{st === 'All' ? 'All States & UTs' : st}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Tier Tabs */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
          {[
            { id: 'all', label: `All Officials & Helplines (${EMERGENCY_CONTACTS.length})` },
            { id: 'sos_helpline', label: '🚨 24x7 SOS Helplines' },
            { id: 'national_apex', label: '🏛️ Central Ministries & Apex Bodies' },
            { id: 'state_nodal', label: '📍 State Channelizing Agencies (SCAs)' },
            { id: 'district_grievance', label: '🏢 District Banking & DIC Desks' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setSelectedTier(tab.id as any)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                selectedTier === tab.id
                  ? 'bg-[#36453B] text-white border-[#36453B] shadow-xs'
                  : 'bg-[#FAF9F6] text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* CONTACTS ROSTER GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredContacts.length === 0 ? (
          <div className="col-span-full py-16 text-center text-slate-500 bg-white rounded-3xl border border-[#EBE8E0]">
            <ShieldAlert className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="font-serif font-bold text-lg text-slate-700">No official contacts matching your filters</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
              Try resetting the state filter or clearing your search term to view all national apex officers.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedTier('all');
                setSelectedState('All');
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-[#36453B] text-white text-xs font-bold hover:bg-[#28352D] cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          filteredContacts.map(contact => (
            <div
              key={contact.id}
              className="bg-white rounded-3xl border border-[#EBE8E0] hover:border-red-300 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-6 flex flex-col justify-between space-y-4 group"
            >
              <div>
                {/* Badges Row */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-100 text-slate-700 border border-slate-200">
                      {contact.state}
                    </span>
                    {contact.priorityBadge && (
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        contact.is24x7 
                          ? 'bg-red-100 text-red-800 border border-red-200 animate-pulse' 
                          : 'bg-amber-100 text-amber-800 border border-amber-200'
                      }`}>
                        {contact.priorityBadge}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => handleCopyContact(contact)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-[#36453B] hover:bg-slate-100 transition-colors cursor-pointer"
                    title="Copy full contact details to clipboard"
                  >
                    {copiedId === contact.id ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Name & Title */}
                <h3 className="text-base font-serif font-bold text-[#0A2540] group-hover:text-red-700 transition-colors leading-tight">
                  {contact.name}
                </h3>
                <div className="text-xs font-bold text-[#E87A3E] mt-0.5">
                  {contact.designation}
                </div>
                <div className="text-[11px] text-slate-600 font-medium mt-1 leading-snug">
                  {contact.department}
                </div>

                {/* Escalation Scope Card */}
                <div className="mt-3.5 p-3 rounded-2xl bg-[#FAF9F6] border border-[#EBE8E0] text-[11px] text-slate-700 leading-relaxed">
                  <div className="font-bold text-[#36453B] mb-1 flex items-center gap-1 text-[10px] uppercase tracking-wider">
                    <AlertTriangle className="w-3 h-3 text-amber-600" />
                    <span>Statutory Grievance Scope</span>
                  </div>
                  {contact.escalationScope}
                </div>

                {/* Contact details */}
                <div className="mt-4 space-y-2 text-xs">
                  <div className="flex items-center gap-2 text-slate-700">
                    <PhoneCall className="w-3.5 h-3.5 text-red-600 shrink-0" />
                    <a 
                      href={`tel:${contact.phone.replace(/[^0-9]/g, '')}`} 
                      className="font-mono font-bold hover:underline hover:text-red-600"
                    >
                      {contact.phone}
                    </a>
                    {contact.alternatePhone && (
                      <span className="text-[11px] text-slate-500 font-mono">
                        / {contact.alternatePhone}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-slate-700">
                    <Mail className="w-3.5 h-3.5 text-[#36453B] shrink-0" />
                    <a 
                      href={`mailto:${contact.email}`} 
                      className="font-mono text-[11px] text-slate-700 hover:text-red-600 hover:underline truncate"
                    >
                      {contact.email}
                    </a>
                  </div>

                  <div className="flex items-start gap-2 text-[11px] text-slate-500">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                    <span className="line-clamp-2">{contact.officeAddress}</span>
                  </div>

                  <div className="flex items-center gap-2 text-[10px] text-slate-500">
                    <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{contact.operatingHours}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-[#EBE8E0] flex items-center justify-between gap-2">
                <a
                  href={`tel:${contact.phone.replace(/[^0-9]/g, '')}`}
                  className="px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-xs hover:scale-105"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Call Officer</span>
                </a>

                <div className="flex items-center gap-1.5">
                  <a
                    href={`mailto:${contact.email}`}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                    title={`Email ${contact.name}`}
                  >
                    <Mail className="w-4 h-4" />
                  </a>

                  {contact.officialPortal && (
                    <a
                      href={contact.officialPortal}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                      title="Visit Official Portal"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Copy Toast Feedback */}
      {copiedId && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-2xl bg-[#0A2540] text-white text-xs font-bold flex items-center gap-2 shadow-2xl animate-bounceIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Official contact details copied to clipboard!</span>
        </div>
      )}
    </div>
  );
};
