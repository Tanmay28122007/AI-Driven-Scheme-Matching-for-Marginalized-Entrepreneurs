import React, { useState, useMemo } from 'react';
import { 
  PhoneCall, 
  Mail, 
  MapPin, 
  Building2, 
  Search, 
  ExternalLink, 
  ArrowLeft, 
  Clock, 
  Copy, 
  Check, 
  Landmark, 
  Filter, 
  CheckCircle2, 
  Shield,
  RotateCcw
} from 'lucide-react';
import { 
  EMERGENCY_CONTACTS, 
  GovernmentOfficialContact, 
  OfficialTier 
} from '../data/emergencyContactsData';
import { ALL_28_INDIAN_STATES, UNION_TERRITORIES } from '../data/statesData';
import { useLanguage } from '../context/LanguageContext';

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
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTier, setSelectedTier] = useState<OfficialTier | 'all'>('all');
  const [selectedState, setSelectedState] = useState<string>(initialState || 'All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const statesList = useMemo(() => [
    'All',
    ...ALL_28_INDIAN_STATES,
    ...UNION_TERRITORIES
  ], []);

  // Priority badge translation mapping
  const getBadgeText = (badge?: string) => {
    if (!badge) return '';
    switch (badge) {
      case 'Toll-Free 24x7':
        return t('emergency_badge_toll_free', 'Toll-Free 24x7');
      case 'MSME Fast-Track':
        return t('emergency_badge_msme_fast_track', 'MSME Fast-Track');
      case 'SC/ST Special Desk':
        return t('emergency_badge_sc_st_desk', 'SC/ST Special Desk');
      case 'Statutory Authority':
        return t('emergency_badge_statutory_authority', 'Statutory Authority');
      case 'Sub-Town Vendors':
        return t('emergency_badge_sub_town_vendors', 'Sub-Town Vendors');
      case 'Women SOS 24x7':
        return t('emergency_badge_women_sos', 'Women SOS 24x7');
      case 'Apex Corporation':
        return t('emergency_badge_apex_corp', 'Apex Corporation');
      case 'Rehabilitation Cell':
        return t('emergency_badge_rehab_cell', 'Rehabilitation Cell');
      case 'Tribal Welfare Apex':
        return t('emergency_badge_tribal_welfare', 'Tribal Welfare Apex');
      case 'Divyangjan Apex':
        return t('emergency_badge_divyangjan_apex', 'Divyangjan Apex');
      case 'Greenfield Credit':
        return t('emergency_badge_greenfield_credit', 'Greenfield Credit');
      case 'State SCA Nodal':
        return t('emergency_badge_state_sca_nodal', 'State SCA Nodal');
      case 'Lead District Bank':
        return t('emergency_badge_lead_district_bank', 'Lead District Bank');
      case 'District Industries Centre':
        return t('emergency_badge_dic', 'District Industries Centre');
      case 'National Desk':
        return t('emergency_badge_national_desk', 'National Desk');
      case 'Direct Resolution':
        return t('emergency_badge_direct_resolution', 'Direct Resolution');
      case 'Nodal Escalation':
        return t('emergency_badge_nodal_escalation', 'Nodal Escalation');
      case 'Judicial Ombudsman':
        return t('emergency_badge_judicial_ombudsman', 'Judicial Ombudsman');
      case 'Direct SCA':
        return t('emergency_badge_direct_sca', 'Direct SCA');
      case 'District Apex':
        return t('emergency_badge_district_apex', 'District Apex');
      case 'District Single Window':
        return t('emergency_badge_district_single_window', 'District Single Window');
      default:
        return badge;
    }
  };

  // District / Desk text translation
  const getDistrictText = (district?: string) => {
    if (!district) return '';
    switch (district) {
      case 'National Central Dispatch':
        return t('emergency_district_national_dispatch', 'National Central Dispatch');
      case 'Udyog Bhawan Desk':
        return t('emergency_district_udyog_bhawan', 'Udyog Bhawan Desk');
      case 'NSIC Bhawan Desk':
        return t('emergency_district_nsic_bhawan', 'NSIC Bhawan Desk');
      case 'Centralized Receipt & Processing Centre':
        return t('emergency_district_crpc', 'Centralized Receipt & Processing Centre');
      case 'Nirman Bhawan':
      case 'Nirman Bhawan Desk':
        return t('emergency_district_nirman_bhawan', 'Nirman Bhawan Desk');
      default:
        return district;
    }
  };

  // Operating hours translation
  const getOperatingHoursText = (hours: string) => {
    if (hours.includes('24 Hours / 7 Days')) {
      return t('emergency_hours_24x7', hours);
    }
    if (hours.includes('Mon - Sat: 8:00 AM - 10:00 PM')) {
      return t('emergency_hours_mon_sat', hours);
    }
    if (hours.includes('Mon - Fri: 9:00 AM - 6:00 PM')) {
      return t('emergency_hours_mon_fri', hours);
    }
    if (hours.includes('Mon - Sat: 9:30 AM - 5:30 PM')) {
      return t('emergency_hours_banking', hours);
    }
    return hours;
  };

  // Contact name, designation, department, and scope
  const getContactName = (contact: GovernmentOfficialContact) => {
    const key = `contact_${contact.id.replace(/-/g, '_')}_name`;
    return t(key, contact.name);
  };

  const getContactDesignation = (contact: GovernmentOfficialContact) => {
    const key = `contact_${contact.id.replace(/-/g, '_')}_desig`;
    return t(key, contact.designation);
  };

  const getContactDepartment = (contact: GovernmentOfficialContact) => {
    const key = `contact_${contact.id.replace(/-/g, '_')}_dept`;
    return t(key, contact.department);
  };

  const getContactScope = (contact: GovernmentOfficialContact) => {
    const key = `contact_${contact.id.replace(/-/g, '_')}_scope`;
    return t(key, contact.escalationScope);
  };

  const getStateBadgeText = (state: string) => {
    if (state === 'All-India (National)') {
      return t('emergency_national_state', 'All-India (National)');
    }
    return state;
  };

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

      // Search query: check both translated and original English attributes
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = getContactName(contact).toLowerCase().includes(q) || contact.name.toLowerCase().includes(q);
        const matchesDesig = getContactDesignation(contact).toLowerCase().includes(q) || contact.designation.toLowerCase().includes(q);
        const matchesDept = getContactDepartment(contact).toLowerCase().includes(q) || contact.department.toLowerCase().includes(q);
        const matchesState = getStateBadgeText(contact.state).toLowerCase().includes(q) || contact.state.toLowerCase().includes(q);
        const matchesDistrict = contact.district ? (getDistrictText(contact.district).toLowerCase().includes(q) || contact.district.toLowerCase().includes(q)) : false;
        const matchesScope = getContactScope(contact).toLowerCase().includes(q) || contact.escalationScope.toLowerCase().includes(q);
        const matchesPhone = contact.phone.includes(q);
        const matchesBadge = contact.priorityBadge ? getBadgeText(contact.priorityBadge).toLowerCase().includes(q) : false;

        if (!matchesName && !matchesDesig && !matchesDept && !matchesState && !matchesDistrict && !matchesScope && !matchesPhone && !matchesBadge) {
          return false;
        }
      }

      return true;
    });
  }, [selectedTier, selectedState, searchQuery, t]);

  const handleCopyContact = (contact: GovernmentOfficialContact) => {
    const text = `${getContactName(contact)} - ${getContactDesignation(contact)}\n${getContactDepartment(contact)}\nPhone: ${contact.phone}${contact.alternatePhone ? ` / ${contact.alternatePhone}` : ''}\nEmail: ${contact.email}\nAddress: ${contact.officeAddress}`;
    navigator.clipboard.writeText(text);
    setCopiedId(contact.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fadeIn">
      {/* Top Back Navigation */}
      {onBack && (
        <div>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#556358] hover:text-[#36453B] px-3 py-1.5 rounded-lg hover:bg-white border border-transparent hover:border-[#EBE8E0] transition-colors cursor-pointer group"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
            <span>{t('emergency_back', 'Back')}</span>
          </button>
        </div>
      )}

      {/* Header Section */}
      <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#EBE8E0] shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-3xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#FAF9F6] text-[#556358] border border-[#EBE8E0] text-xs font-semibold">
            <Building2 className="w-3.5 h-3.5 text-[#467A63]" />
            <span>{t('emergency_badge', 'Statutory Redressal & Support Directory')}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-serif font-bold tracking-tight text-[#36453B] leading-tight">
            {t('emergency_title', 'Emergency Contacts & Official Grievance Directory')}
          </h1>
          <p className="text-sm sm:text-base text-[#556358] leading-relaxed">
            {t('emergency_subtitle', 'Direct escalation channels for entrepreneurs and marginalized applicants facing unlawful loan rejection, collateral extortion, subsidy denial, or procedural delays. Directly reach Central Ministry directors, State Channelizing Agencies (SCAs), and RBI Banking Ombudsmen.')}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="tel:14566"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#36453B] hover:bg-[#27322B] text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors cursor-pointer"
            title={t('emergency_national_desk_title', 'Call Ministry of Social Justice & Empowerment 24x7 Helpline')}
          >
            <PhoneCall className="w-4 h-4 text-[#E87A3E]" />
            <span>{t('emergency_national_desk', 'National MoSJE Desk: 14566')}</span>
          </a>
        </div>
      </div>

      {/* 24x7 Quick Helplines Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          {
            title: t('emergency_sos_mosje_title', 'MoSJE Welfare Desk'),
            number: '14566',
            label: t('emergency_sos_mosje_label', '24x7 Toll-Free National Cell'),
            icon: PhoneCall
          },
          {
            title: t('emergency_sos_msme_title', 'MSME Champions'),
            number: '1800-180-6763',
            label: t('emergency_sos_msme_label', 'Credit & Subsidy Escalation'),
            icon: Landmark
          },
          {
            title: t('emergency_sos_fraud_title', 'Financial Fraud Desk'),
            number: '1930',
            label: t('emergency_sos_fraud_label', 'Immediate Account Protection'),
            icon: Shield
          },
          {
            title: t('emergency_sos_rbi_title', 'RBI Banking Ombudsman'),
            number: '14448',
            label: t('emergency_sos_rbi_label', 'Loan Refusal Redressal'),
            icon: CheckCircle2
          }
        ].map((sos, i) => (
          <a
            key={i}
            href={`tel:${sos.number.replace(/[^0-9]/g, '')}`}
            className="bg-white rounded-xl border border-[#EBE8E0] hover:border-[#CAD6CF] p-3.5 flex items-center justify-between gap-3 shadow-2xs hover:shadow-xs transition-all group cursor-pointer"
          >
            <div className="min-w-0">
              <span className="text-xs sm:text-[13px] font-bold text-[#556358] block truncate">{sos.title}</span>
              <div className="text-lg sm:text-xl font-bold text-[#36453B] mt-0.5 group-hover:text-[#467A63] transition-colors flex items-center gap-1.5">
                <span>{sos.number}</span>
              </div>
              <span className="text-[11px] text-[#7A877E] block truncate mt-0.5">{sos.label}</span>
            </div>
            <div className="w-8 h-8 rounded-lg bg-[#FAF9F6] border border-[#EBE8E0] group-hover:border-[#CAD6CF] flex items-center justify-center text-[#467A63] shrink-0 transition-colors">
              <sos.icon className="w-3.5 h-3.5" />
            </div>
          </a>
        ))}
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl border border-[#EBE8E0] p-4 shadow-xs space-y-3">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#7A877E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('emergency_search_placeholder', "Search by official name, ministry, designation, state, or issue (e.g. 'rejection', 'SC', 'MUDRA')...")}
              className="w-full pl-10 pr-4 py-2 bg-[#FAF9F6] focus:bg-white rounded-lg border border-[#EBE8E0] focus:border-[#36453B] text-xs text-[#36453B] placeholder:text-[#7A877E] outline-none transition-all"
            />
          </div>

          {/* State Filter */}
          <div className="flex items-center gap-2 shrink-0">
            <Filter className="w-3.5 h-3.5 text-[#7A877E]" />
            <span className="text-xs font-semibold text-[#556358] whitespace-nowrap">{t('emergency_state_label', 'State:')}</span>
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="px-3 py-2 rounded-lg border border-[#EBE8E0] bg-[#FAF9F6] text-xs font-semibold text-[#36453B] outline-none cursor-pointer focus:bg-white focus:border-[#36453B]"
            >
              {statesList.map(st => (
                <option key={st} value={st}>{st === 'All' ? t('emergency_all_states', 'All States & UTs') : st}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Tier Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#F0EDE6]">
          {[
            { id: 'all', label: `${t('emergency_tab_all', 'All Contacts')} (${EMERGENCY_CONTACTS.length})` },
            { id: 'sos_helpline', label: t('emergency_tab_sos', '24x7 Helplines') },
            { id: 'national_apex', label: t('emergency_tab_apex', 'Central Apex Bodies') },
            { id: 'state_nodal', label: t('emergency_tab_sca', 'State Channelizing (SCAs)') },
            { id: 'district_grievance', label: t('emergency_tab_district', 'District Desks') }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setSelectedTier(tab.id as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer border ${
                selectedTier === tab.id
                  ? 'bg-[#36453B] text-white border-[#36453B] shadow-2xs'
                  : 'bg-[#FAF9F6] text-[#556358] border-[#EBE8E0] hover:bg-white hover:text-[#36453B]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Directory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredContacts.length === 0 ? (
          <div className="col-span-full py-12 text-center text-[#556358] bg-white rounded-xl border border-[#EBE8E0]">
            <Building2 className="w-10 h-10 text-[#CAD6CF] mx-auto mb-2" />
            <h3 className="font-serif font-medium text-base text-[#36453B]">{t('emergency_no_results', 'No official contacts found')}</h3>
            <p className="text-xs text-[#7A877E] mt-1 max-w-sm mx-auto">
              {t('emergency_no_results_desc', 'Try changing the state filter or clearing your search term to see all national contacts.')}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedTier('all');
                setSelectedState('All');
              }}
              className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#36453B] text-white text-xs font-semibold hover:bg-[#27322B] cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t('emergency_reset_filters', 'Reset Filters')}</span>
            </button>
          </div>
        ) : (
          filteredContacts.map(contact => (
            <div
              key={contact.id}
              className="bg-white rounded-xl border border-[#EBE8E0] hover:border-[#CAD6CF] hover:shadow-xs transition-all p-5 flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* Top Meta Row */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-[#FAF9F6] text-[#556358] border border-[#EBE8E0]">
                      {getStateBadgeText(contact.state)}
                    </span>
                    {contact.priorityBadge && (
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border ${
                        contact.is24x7 
                          ? 'bg-[#FEF2F2] text-[#991B1B] border-[#FEE2E2]' 
                          : 'bg-[#F4F7F4] text-[#467A63] border-[#D5E2D9]'
                      }`}>
                        {getBadgeText(contact.priorityBadge)}
                      </span>
                    )}
                    {contact.district && contact.district !== 'National Central Dispatch' && (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-[#FAF9F6] text-[#7A877E] border border-[#EBE8E0]">
                        {getDistrictText(contact.district)}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => handleCopyContact(contact)}
                    className="p-1 rounded-md text-[#7A877E] hover:text-[#36453B] hover:bg-[#FAF9F6] transition-colors cursor-pointer"
                    title={t('emergency_copy_tooltip', 'Copy contact details')}
                  >
                    {copiedId === contact.id ? (
                      <Check className="w-3.5 h-3.5 text-[#467A63]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* Officer / Authority Info */}
                <div>
                  <h3 className="font-serif font-bold text-lg sm:text-xl md:text-[22px] text-[#36453B] leading-snug">
                    {getContactName(contact)}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-[#467A63] mt-1">
                    {getContactDesignation(contact)}
                  </p>
                  <p className="text-xs sm:text-[13px] text-[#556358] mt-1 leading-snug">
                    {getContactDepartment(contact)}
                  </p>
                </div>

                {/* Grievance Scope: Clean, dignified mandate block */}
                <div className="p-2.5 rounded-lg bg-[#FAF9F6] border border-[#F0EDE6] text-xs text-[#556358] leading-relaxed">
                  <span className="font-semibold text-[#36453B]">{t('emergency_grievance_scope', 'Grievance Scope:')} </span>
                  <span>{getContactScope(contact)}</span>
                </div>

                {/* Contact Details List */}
                <div className="space-y-1.5 pt-1 text-xs">
                  <div className="flex items-center gap-2 text-[#36453B]">
                    <PhoneCall className="w-3.5 h-3.5 text-[#467A63] shrink-0" />
                    <a 
                      href={`tel:${contact.phone.replace(/[^0-9]/g, '')}`} 
                      className="font-medium hover:underline hover:text-[#467A63]"
                    >
                      {contact.phone}
                    </a>
                    {contact.alternatePhone && (
                      <span className="text-[11px] text-[#7A877E]">
                        / {contact.alternatePhone}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-[#556358]">
                    <Mail className="w-3.5 h-3.5 text-[#7A877E] shrink-0" />
                    <a 
                      href={`mailto:${contact.email}`} 
                      className="hover:text-[#36453B] hover:underline truncate"
                      title={contact.email}
                    >
                      {contact.email}
                    </a>
                  </div>

                  <div className="flex items-start gap-2 text-[11px] text-[#7A877E] leading-tight">
                    <MapPin className="w-3.5 h-3.5 text-[#7A877E] shrink-0 mt-0.5" />
                    <span className="line-clamp-2">{contact.officeAddress}</span>
                  </div>

                  <div className="flex items-center gap-2 text-[10px] text-[#7A877E]">
                    <Clock className="w-3.5 h-3.5 text-[#7A877E] shrink-0" />
                    <span>{getOperatingHoursText(contact.operatingHours)}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 pt-3.5 border-t border-[#EBE8E0] flex items-center justify-between gap-2">
                <a
                  href={`tel:${contact.phone.replace(/[^0-9]/g, '')}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#36453B] hover:bg-[#27322B] text-white text-xs font-semibold shadow-2xs transition-colors cursor-pointer"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>{t('emergency_call_desk', 'Call Desk')}</span>
                </a>

                <div className="flex items-center gap-1.5">
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-[#EBE8E0] hover:border-[#CAD6CF] text-[#36453B] hover:bg-[#FAF9F6] text-xs font-medium transition-colors cursor-pointer"
                    title={`${t('emergency_send_email_to', 'Send email to')} ${contact.name}`}
                  >
                    <Mail className="w-3.5 h-3.5 text-[#556358]" />
                    <span>{t('emergency_email_btn', 'Email')}</span>
                  </a>

                  {contact.officialPortal && (
                    <a
                      href={contact.officialPortal}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-lg text-[#7A877E] hover:text-[#36453B] hover:bg-[#FAF9F6] border border-transparent hover:border-[#EBE8E0] transition-colors cursor-pointer"
                      title={t('emergency_portal_tooltip', 'Visit official portal')}
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Clean Copy Notification Toast */}
      {copiedId && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-xl bg-[#36453B] text-white text-xs font-semibold flex items-center gap-2 shadow-lg animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-[#467A63]" />
          <span>{t('emergency_copied_toast', 'Contact details copied to clipboard')}</span>
        </div>
      )}
    </div>
  );
};
