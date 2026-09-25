import React, { useState, useMemo, useEffect } from 'react';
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
  FileText,
  ArrowLeft,
  Crosshair,
  AlertCircle,
  Clock,
  Percent,
  Layers,
  Sparkles
} from 'lucide-react';
import { ChannelPartner, SchemeDefinition, LocationCoordinates, RoutedPartnerResult } from '../types';
import { ALL_PARTNERS, CHANNEL_PARTNERS, DEMO_PARTNERS } from '../data/partnersData';
import { VERIFIED_SCHEMES } from '../data/schemesData';
import saarthiDemoData from '../data/saarthi-demo-data.json';
import { SupportedLanguage } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { PartnerMap } from './PartnerMap';
import { routePartners, normalizePartnerType } from '../services/partnerRouting';

interface ChannelPartnersViewProps {
  initialScheme?: SchemeDefinition | any;
  applicantData?: any;
  applicantState?: string;
  applicantDistrict?: string;
  currentLanguage?: SupportedLanguage;
  onBack?: () => void;
}

export const ChannelPartnersView: React.FC<ChannelPartnersViewProps> = ({
  initialScheme,
  applicantData,
  applicantState,
  applicantDistrict,
  // currentLanguage prop kept for API compatibility but ignored — component reads from shared LanguageContext
  onBack
}) => {
  const { t } = useLanguage();
  // Resolve profile state and category without hardcoding Pune
  const resolvedProfileState = applicantData?.locationState || applicantState || '';
  const resolvedProfileCategory = applicantData?.applicantCategory || applicantData?.socialCategory || applicantData?.category || '';

  // Check if profile state is a valid Indian state in our partner network
  const isProfileStateKnown = useMemo(() => {
    if (!resolvedProfileState) return false;
    const clean = resolvedProfileState.trim().toLowerCase();
    return ALL_PARTNERS.some(p => p.state.toLowerCase() === clean);
  }, [resolvedProfileState]);

  // If profile state is unrecognized (e.g. typo "wjn"), default to 'All'
  const matchedState = useMemo(() => {
    if (!resolvedProfileState) return 'All';
    const found = ALL_PARTNERS.find(p => p.state.toLowerCase() === resolvedProfileState.trim().toLowerCase());
    return found ? found.state : 'All';
  }, [resolvedProfileState]);

  const [selectedState, setSelectedState] = useState<string>(matchedState);
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedSchemeId, setSelectedSchemeId] = useState<string>(initialScheme?.id || 'All');
  const [selectedDataset, setSelectedDataset] = useState<'all' | 'official' | 'demo'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Sync selectedState if matchedState changes
  useEffect(() => {
    setSelectedState(matchedState);
  }, [matchedState]);

  const handleResetFilters = () => {
    setSelectedState('All');
    setSelectedType('All');
    setSelectedCategory('All');
    setSelectedSchemeId('All');
    setSelectedDataset('all');
    setSearchQuery('');
  };

  // Geolocation reference point (no assumption of Pune)
  const [userLocation, setUserLocation] = useState<LocationCoordinates | null>(null);
  const [userLocationLabel, setUserLocationLabel] = useState<string>('');
  const [locationError, setLocationError] = useState<string>('');

  // Combined scheme catalog for filters (Official 10 + Fictional Demo 10)
  const allSchemesCatalog = useMemo(() => {
    const demoSchemes = (saarthiDemoData.schemes || []).map((s: any) => ({
      id: s.id,
      name: `${s.name} (Demo)`,
      issuingAgency: 'SAARTHI Demo',
      isDemo: true
    }));
    return [...VERIFIED_SCHEMES, ...demoSchemes];
  }, []);

  // Compute available states from all partners
  const statesList = useMemo(() => {
    const list = Array.from(new Set(ALL_PARTNERS.map(p => p.state).filter(Boolean)));
    return ['All', ...list.sort()];
  }, []);

  // Filtered partners based on current controls
  const filteredPartners = useMemo(() => {
    return ALL_PARTNERS.filter(p => {
      // 1. Dataset filter
      if (selectedDataset === 'official' && p.isDemo) return false;
      if (selectedDataset === 'demo' && !p.isDemo) return false;

      // 2. State filter
      const matchState = selectedState === 'All' || p.state.toLowerCase() === selectedState.toLowerCase();

      // 3. Partner Type filter (normalizing NBFC_MFI and NBFC-MFI)
      const matchType = selectedType === 'All' || normalizePartnerType(p.type) === normalizePartnerType(selectedType);

      // 4. Social Category / Beneficiary filter
      const pCats = (p.categories || []).map((c: string) => c.toLowerCase());
      const matchCategory = selectedCategory === 'All' ||
        pCats.includes(selectedCategory.toLowerCase()) ||
        pCats.includes('general') ||
        pCats.includes('all');

      // 5. Scheme filter
      const pSchemes = p.supportedSchemes || p.schemeIds || [];
      const matchScheme = selectedSchemeId === 'All' || pSchemes.includes(selectedSchemeId);

      // 6. Search query
      const query = searchQuery.trim().toLowerCase();
      const matchQuery = !query || 
        p.name.toLowerCase().includes(query) ||
        p.city.toLowerCase().includes(query) ||
        p.district.toLowerCase().includes(query) ||
        p.nodalOfficer.toLowerCase().includes(query);

      return matchState && matchType && matchCategory && matchScheme && matchQuery;
    });
  }, [selectedDataset, selectedState, selectedType, selectedCategory, selectedSchemeId, searchQuery]);

  // Deterministic routing results when scheme and applicant profile are active
  const routingResults = useMemo<RoutedPartnerResult[]>(() => {
    if (!resolvedProfileState || !resolvedProfileCategory || selectedSchemeId === 'All') {
      return [];
    }
    const targetScheme = allSchemesCatalog.find(s => s.id === selectedSchemeId) || initialScheme;
    if (!targetScheme) return [];

    return routePartners(
      { state: resolvedProfileState, socialCategory: resolvedProfileCategory },
      targetScheme,
      filteredPartners,
      userLocation || undefined
    );
  }, [resolvedProfileState, resolvedProfileCategory, selectedSchemeId, allSchemesCatalog, initialScheme, filteredPartners, userLocation]);

  // Partners list to display: prioritized by routing when available, otherwise standard filtered list
  const displayPartners = useMemo<ChannelPartner[]>(() => {
    if (routingResults.length > 0) {
      return routingResults.map(r => ({
        ...r.partner,
        distanceKm: r.distanceKm ?? undefined
      }));
    }
    return filteredPartners;
  }, [routingResults, filteredPartners]);

  // Active selected partner
  const [activePartner, setActivePartner] = useState<ChannelPartner | null>(null);

  // Synchronize selection when filters change (clear or select valid candidate)
  useEffect(() => {
    if (displayPartners.length === 0) {
      setActivePartner(null);
    } else if (!activePartner || !displayPartners.some(p => p.id === activePartner.id)) {
      setActivePartner(displayPartners[0]);
    }
  }, [displayPartners]);

  // Handle "Use My Location" with browser geolocation API
  const handleRequestUserLocation = () => {
    setLocationError('');
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude
        });
        setUserLocationLabel('Current Browser Geolocation');
      },
      (err) => {
        let msg = 'Location access denied or unavailable.';
        if (err.code === 1) msg = 'Location permission was denied by browser settings.';
        else if (err.code === 2) msg = 'Position unavailable. Try demonstration points.';
        setLocationError(msg);
      },
      { timeout: 10000, maximumAge: 60000 }
    );
  };

  // Set sample demonstration point (Delhi NCR)
  const handleSetDemoLocationDelhi = () => {
    setLocationError('');
    setUserLocation({ lat: 28.6139, lng: 77.2090 });
    setUserLocationLabel('Demo Point: Connaught Place, New Delhi (28.61, 77.21)');
    setSelectedState('Delhi');
  };

  // Set sample demonstration point (Jaipur)
  const handleSetDemoLocationJaipur = () => {
    setLocationError('');
    setUserLocation({ lat: 26.9124, lng: 75.7873 });
    setUserLocationLabel('Demo Point: Jaipur, Rajasthan (26.91, 75.79)');
    setSelectedState('Rajasthan');
  };

  // Set sample demonstration point (Mumbai)
  const handleSetDemoLocationMumbai = () => {
    setLocationError('');
    setUserLocation({ lat: 19.0760, lng: 72.8777 });
    setUserLocationLabel('Demo Point: Mumbai, Maharashtra (19.08, 72.88)');
    setSelectedState('Maharashtra');
  };

  // Set sample demonstration point (Lucknow)
  const handleSetDemoLocationLucknow = () => {
    setLocationError('');
    setUserLocation({ lat: 26.8467, lng: 80.9462 });
    setUserLocationLabel('Demo Point: Lucknow, Uttar Pradesh (26.85, 80.95)');
    setSelectedState('Uttar Pradesh');
  };

  // Set sample demonstration point (Bengaluru)
  const handleSetDemoLocationBengaluru = () => {
    setLocationError('');
    setUserLocation({ lat: 12.9716, lng: 77.5946 });
    setUserLocationLabel('Demo Point: Bengaluru, Karnataka (12.97, 77.59)');
    setSelectedState('Karnataka');
  };

  // Set sample demonstration point (Hyderabad, Telangana)
  const handleSetDemoLocationHyderabad = () => {
    setLocationError('');
    setUserLocation({ lat: 17.3850, lng: 78.4867 });
    setUserLocationLabel('Demo Point: Hyderabad, Telangana (17.39, 78.49)');
    setSelectedState('Telangana');
  };

  const handleClearLocation = () => {
    setUserLocation(null);
    setUserLocationLabel('');
    setLocationError('');
  };

  // Routing slip download with fictional demarcation
  const handleDownloadRoutingSlip = (partner: ChannelPartner) => {
    const isDemo = partner.isDemo || partner.dataset === 'demo';
    const content = `=====================================================
ARTHSETU - CHANNEL PARTNER ROUTING SLIP
Ministry of Social Justice & Empowerment (MoSJE)
Smart India Hackathon 2026 • Problem SIH26092
=====================================================
${isDemo ? `
*** DEMONSTRATION RECORD ***
WARNING: This partner record is a fictional demonstration entry for academic evaluation.
It does not represent a real sanctioning bank or government office.
` : `
*** VERIFIED OFFICIAL MoSJE NODAL CENTER ***
` }
CHANNEL PARTNER DETAILS:
Name: ${partner.name} ${partner.nameHi ? `(${partner.nameHi})` : ''}
Type: ${partner.typeName} (${partner.type})
Address: ${partner.address}, ${partner.city || ''}, ${partner.state} - ${partner.pincode}
Nodal Officer: ${partner.nodalOfficer}
Contact Phone: ${partner.contactPhone}
Email: ${partner.email}
Online Portal: ${partner.onlinePortalUrl || 'N/A'}

STATUS & ALLOCATION METRICS:
Availability Status: ${partner.status || (partner.statusVerified ? 'AVAILABLE' : 'UNKNOWN')}
Fund Utilization: ${partner.fundUtilization !== undefined && partner.fundUtilization !== null ? `${partner.fundUtilization}%` : 'Standard Tranche'}
Overdue Restrictions: ${partner.overdueBlocked ? 'BLOCKED FOR OVERDUE ACCOUNTS' : 'NO RESTRICTIONS'}
Last Status Update: ${partner.statusUpdatedAt || 'Official Record'}

SCHEMES FACILITATED:
${(partner.supportedSchemes || partner.schemeIds || []).join(', ')}

OFFICIAL INSTRUCTIONS FOR BENEFICIARY:
1. Carry original Caste / Social Category Certificate, Income Certificate & Aadhaar.
2. Present this introduction slip at the designated Nodal Helpdesk.
3. Submit Detailed Project Report (DPR) along with statutory application forms.

LEGAL NOTICE:
Recommendation ≠ Loan Sanction. Final underwriting and disbursal are governed by the competent Channel Partner under statutory MoSJE guidelines.
Generated on: ${new Date().toLocaleString('en-IN')}
=====================================================`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ArthSetu_RoutingSlip_${partner.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      {/* Top Breadcrumb & Return Action */}
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-bold text-[#467A63] hover:text-[#36453B] bg-white px-4 py-2 rounded-xl border border-[#EBE8E0] shadow-2xs hover:shadow-xs transition-all cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{t('btn_back_to_prev', 'Back to Previous Screen')}</span>
        </button>
      )}

      {/* Header Banner */}
      <div className="bg-[#FFFDF9] rounded-3xl p-6 sm:p-8 border border-orange-300 shadow-xs relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-100 text-orange-900 border border-orange-300 text-xs font-bold">
              <MapPin className="w-3.5 h-3.5 text-orange-600" />
              <span>{t('label_partner_network', 'MoSJE Authorized Channel Partner Network & SAARTHI Map')}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-extrabold tracking-tight text-[#0A2540]">
              {t('label_partner_routing_title', 'State Channelizing Agency & Bank Routing')}
            </h1>
            <p className="text-xs sm:text-sm text-slate-700 max-w-2xl leading-relaxed">
              Interactive OpenStreetMap discovery and explainable matching to authorized State Channelizing Agencies (SCAs), Public Sector Banks (PSBs), Regional Rural Banks (RRBs), and NBFC-MFIs.
            </p>

            {/* Applicant Context Pill if available */}
            {applicantData && (
              <div className="pt-2 flex flex-wrap items-center gap-2 text-xs">
                <span className="font-bold text-[#36453B] bg-[#F5F2EC] px-3 py-1 rounded-lg border border-[#EBE8E0]">
                  Applicant: {applicantData.fullName || 'Registered Applicant'}
                </span>
                {resolvedProfileCategory && (
                  <span className="font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                    Category: {resolvedProfileCategory}
                  </span>
                )}
                {resolvedProfileState && (
                  <span className="font-semibold text-orange-800 bg-orange-50 px-2.5 py-1 rounded-lg border border-orange-200">
                    State: {resolvedProfileState} {!isProfileStateKnown && '(Showing All Centers)'}
                  </span>
                )}
                {initialScheme && (
                  <span className="font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-200">
                    Scheme: {initialScheme.name}
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-2 shrink-0">
            <div className="bg-[#0A2540] text-white px-5 py-2.5 rounded-2xl text-xs font-black uppercase tracking-wider shadow-md">
              {displayPartners.length} {t('label_centers_found', 'Centers Found')}
            </div>
            {routingResults.length > 0 && (
              <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-emerald-600" />
                <span>{t('pm_routing_active', 'Deterministic Explainable Routing Active')}</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Missing Information Notice */}
      {(!resolvedProfileState || !resolvedProfileCategory) && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <p className="font-bold">{t('pm_routing_notice', 'General Channel Partner Directory Browsing')}</p>
            <p className="text-amber-800">
              Personalized candidate routing requires an Applicant State and Social Category. Select your state in the filter below or complete the onboarding form to enable tailor-ranked routing.
            </p>
          </div>
        </div>
      )}

      {/* Location & Demo Point Toolbar */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-[#0A2540] uppercase tracking-wider flex items-center gap-1.5">
              <Crosshair className="w-4 h-4 text-orange-600" /> {t('pm_reference_point', 'Reference Point for Straight-Line Distances')}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button
              type="button"
              onClick={handleRequestUserLocation}
              className="px-3.5 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold border border-blue-200 transition-colors cursor-pointer flex items-center gap-1.5"
              title="Obtain straight-line distances using device GPS"
            >
              <span>{t('label_use_my_location', '📍 Use My Location')}</span>
            </button>

            <button
              type="button"
              onClick={handleSetDemoLocationDelhi}
              className="px-3.5 py-1.5 rounded-xl bg-[#FAF9F6] hover:bg-blue-50 text-[#0A2540] hover:text-blue-700 font-bold border border-slate-200 hover:border-blue-300 transition-colors cursor-pointer"
            >
              <span>Demo: Delhi NCR (28.61, 77.21)</span>
            </button>

            <button
              type="button"
              onClick={handleSetDemoLocationJaipur}
              className="px-3.5 py-1.5 rounded-xl bg-[#FAF9F6] hover:bg-orange-50 text-[#0A2540] hover:text-orange-700 font-bold border border-slate-200 hover:border-orange-300 transition-colors cursor-pointer"
            >
              <span>Demo: Jaipur (26.91, 75.79)</span>
            </button>

            <button
              type="button"
              onClick={handleSetDemoLocationMumbai}
              className="px-3.5 py-1.5 rounded-xl bg-[#FAF9F6] hover:bg-emerald-50 text-[#0A2540] hover:text-emerald-700 font-bold border border-slate-200 hover:border-emerald-300 transition-colors cursor-pointer"
            >
              <span>Demo: Mumbai (19.08, 72.88)</span>
            </button>

            <button
              type="button"
              onClick={handleSetDemoLocationLucknow}
              className="px-3.5 py-1.5 rounded-xl bg-[#FAF9F6] hover:bg-amber-50 text-[#0A2540] hover:text-amber-700 font-bold border border-slate-200 hover:border-amber-300 transition-colors cursor-pointer"
            >
              <span>Demo: Lucknow (26.85, 80.95)</span>
            </button>

            <button
              type="button"
              onClick={handleSetDemoLocationBengaluru}
              className="px-3.5 py-1.5 rounded-xl bg-[#FAF9F6] hover:bg-purple-50 text-[#0A2540] hover:text-purple-700 font-bold border border-slate-200 hover:border-purple-300 transition-colors cursor-pointer"
            >
              <span>Demo: Bengaluru (12.97, 77.59)</span>
            </button>

            <button
              type="button"
              onClick={handleSetDemoLocationHyderabad}
              className="px-3.5 py-1.5 rounded-xl bg-[#FAF9F6] hover:bg-teal-50 text-[#0A2540] hover:text-teal-700 font-bold border border-slate-200 hover:border-teal-300 transition-colors cursor-pointer"
            >
              <span>Demo: Hyderabad (17.39, 78.49)</span>
            </button>

            {userLocation && (
              <button
                type="button"
                onClick={handleClearLocation}
                className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold transition-colors cursor-pointer text-[11px]"
              >
                {t('pm_clear_point', 'Clear Point')}
              </button>
            )}
          </div>
        </div>

        {/* Active Location Indicator */}
        {userLocation && (
          <div className="text-xs font-medium text-blue-800 bg-blue-50/70 p-2.5 rounded-xl border border-blue-200/60 flex items-center justify-between">
            <span>📍 Active Point: <strong>{userLocationLabel}</strong></span>
            <span className="text-[11px] text-blue-600">All straight-line distances estimated from these coordinates</span>
          </div>
        )}

        {locationError && (
          <div className="text-xs text-red-600 bg-red-50 p-2.5 rounded-xl border border-red-200">
            {locationError}
          </div>
        )}
      </div>

      {/* Interactive Geographic Map */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-red-500" />
            <h2 className="text-sm font-black text-[#0A2540] uppercase tracking-wider flex items-center gap-1.5">
              <span>{t('pm_locator_title', 'Google Maps Verified Government Partner & Channelizing Place Locator')}</span>
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="https://www.google.com/maps/search/?api=1&query=National+Scheduled+Castes+Finance+and+Development+Corporation+state+channelising+agencies+India"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-bold text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 border border-blue-200 px-2.5 py-1 rounded-lg transition-colors flex items-center gap-1"
              title="Search all government channelizing places across India on Google Maps"
            >
              <span>{t('pm_explore_gmaps', 'Explore on Google Maps')}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <span className="text-xs text-slate-500 font-semibold hidden md:inline">
              {t('pm_sync_pins', 'Pins synchronize dynamically with filtered results')}
            </span>
          </div>
        </div>

        {/* Filter Alert if 0 results */}
        {filteredPartners.length === 0 && (
          <div className="bg-amber-50 border border-amber-200 p-3.5 rounded-2xl flex flex-wrap items-center justify-between gap-2 text-xs text-amber-900">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>
                No centers found for current filter criteria. Displaying all {CHANNEL_PARTNERS.length} verified government centers across India on the Google Map.
              </span>
            </div>
            <button
              type="button"
              onClick={handleResetFilters}
              className="bg-amber-600 hover:bg-amber-700 text-white font-bold px-3.5 py-1.5 rounded-xl cursor-pointer transition-colors shadow-xs"
            >
              Show All {CHANNEL_PARTNERS.length} Centers
            </button>
          </div>
        )}
        
        <PartnerMap
          partners={filteredPartners.length > 0 ? displayPartners : ALL_PARTNERS}
          isFallbackAll={filteredPartners.length === 0}
          onResetFilter={handleResetFilters}
          activePartner={activePartner}
          onSelectPartner={(partner) => setActivePartner(partner)}
          applicantLocation={userLocation}
          applicantLocationLabel={userLocationLabel || 'Your Location'}
        />
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
          {/* Search Box */}
          <div className="relative lg:col-span-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('label_search_partners', 'Search center, city, officer...')}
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
                <option key={st} value={st}>{st === 'All' ? t('label_all_states', 'All States & UTs') : st}</option>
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
              <option value="All">{t('label_all_partner_types', 'All Partner Types')}</option>
              <option value="SCA">{t('pm_state_channelizing', 'State Channelizing Agencies (SCAs)')}</option>
              <option value="PSB">{t('pm_public_banks', 'Public Sector Banks (PSBs)')}</option>
              <option value="RRB">{t('pm_rural_banks', 'Regional Rural Banks (RRBs)')}</option>
              <option value="NBFC-MFI">{t('pm_nbfc_mfi', 'NBFC-MFIs (Microfinance)')}</option>
            </select>
          </div>

          {/* Beneficiary Category Filter */}
          <div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 bg-white font-semibold text-[#0A2540] focus:ring-2 focus:ring-orange-500 cursor-pointer"
            >
              <option value="All">{t('label_all_categories', 'All Social Categories')}</option>
              <option value="SC">Scheduled Castes (SC)</option>
              <option value="ST">Scheduled Tribes (ST)</option>
              <option value="OBC">Other Backward Classes (OBC)</option>
              <option value="Divyangjan">Divyangjan (PwD)</option>
              <option value="SafaiKaramchari">Safai Karamchari / Waste Picker</option>
              <option value="Women">Women Entrepreneurs</option>
              <option value="Minority">Minority Communities</option>
              <option value="General">General / All EWS</option>
            </select>
          </div>

          {/* Scheme Filter */}
          <div>
            <select
              value={selectedSchemeId}
              onChange={(e) => setSelectedSchemeId(e.target.value)}
              className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 bg-white font-semibold text-[#0A2540] focus:ring-2 focus:ring-orange-500 cursor-pointer"
            >
              <option value="All">{t('label_all_schemes', 'All Supported Schemes')}</option>
              {allSchemesCatalog.map(s => (
                <option key={s.id} value={s.id}>{s.issuingAgency} - {s.name}</option>
              ))}
            </select>
          </div>

          {/* Dataset Selector (Official vs Fictional Demo) */}
          <div>
            <select
              value={selectedDataset}
              onChange={(e) => setSelectedDataset(e.target.value as any)}
              className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-orange-300 bg-orange-50/50 font-bold text-orange-950 focus:ring-2 focus:ring-orange-500 cursor-pointer"
            >
              <option value="all">{t('pm_all_records', `All Datasets (${ALL_PARTNERS.length})`)}</option>
              <option value="official">{t('pm_official_network', `Government Verified Only (${CHANNEL_PARTNERS.length})`)}</option>
              <option value="demo">{t('pm_demo_records', `Fictional Demo Only (${DEMO_PARTNERS.length})`)}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Content Layout (List + Interactive Card Detail) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Partner Directory List (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-black text-[#0A2540] uppercase tracking-wider">
              {routingResults.length > 0 ? 'Explainable Ranked Nodal Centers' : 'Nodal Partner Centers'}
            </h2>
            <span className="text-xs text-slate-500 font-semibold">
              Click center to inspect routing slip
            </span>
          </div>

          <div className="space-y-3 max-h-[750px] overflow-y-auto pr-1">
            {displayPartners.map((partner) => {
              const isSelected = activePartner?.id === partner.id;
              const routingResult = routingResults.find(r => r.partner.id === partner.id);

              const isBlocked = partner.status === 'PAUSED' || partner.overdueBlocked === true || partner.fundUtilization === 100;
              const isAvailable = !isBlocked && (partner.status === 'AVAILABLE' || partner.statusVerified);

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
                    <div className="space-y-1.5 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-orange-100 text-orange-900 border border-orange-200 uppercase">
                          {partner.type}
                        </span>

                        {partner.isDemo ? (
                          <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-300 uppercase">
                            {t('label_demo_record', 'Demo Record')}
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                            {t('label_verified_mosje', 'Verified MoSJE')}
                          </span>
                        )}

                        <span className="text-xs font-semibold text-slate-500">
                          {partner.district ? `${partner.district}, ` : ''}{partner.state}
                        </span>
                      </div>

                      <h3 className="text-sm font-bold text-[#0A2540]">
                        {partner.name}
                      </h3>

                      <p className="text-xs text-slate-600 line-clamp-2">
                        {partner.address}
                      </p>

                      {partner.categories && partner.categories.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1 pt-0.5">
                          {partner.categories.map((cat) => (
                            <span
                              key={cat}
                              className="text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200"
                            >
                              {cat}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Status badge */}
                    <div className="shrink-0 flex flex-col items-end gap-1">
                      {isBlocked ? (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-800 border border-red-200">
                          {t('label_paused', 'Paused / Cap Reached')}
                        </span>
                      ) : isAvailable ? (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                          {t('label_available', 'Available')}
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
                          {t('label_status_pending', 'Status Pending')}
                        </span>
                      )}

                      {routingResult && (
                        <span className="text-[11px] font-black text-orange-700 bg-orange-50 px-2 py-0.5 rounded border border-orange-200">
                          Match Score: {routingResult.score}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Distance and Metric Badges */}
                  <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
                    {partner.distanceKm !== undefined && (
                      <span className="text-blue-700 font-bold flex items-center gap-1 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                        <Crosshair className="w-3 h-3" />
                        <span>~{partner.distanceKm.toFixed(1)} km straight-line estimate</span>
                      </span>
                    )}

                    {partner.fundUtilization !== undefined && partner.fundUtilization !== null && (
                      <span className="text-slate-600 font-medium flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded">
                        <Percent className="w-3 h-3 text-slate-500" />
                        <span>Fund Utilization: {partner.fundUtilization}%</span>
                      </span>
                    )}
                  </div>

                  {/* Explainable Reasons if routed */}
                  {routingResult && routingResult.reasons.length > 0 && (
                    <div className="mt-3 pt-2.5 border-t border-slate-100 space-y-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        {t('label_match_justification', 'Matching Justification:')}
                      </span>
                      <ul className="text-[11px] text-slate-600 space-y-0.5 list-disc list-inside">
                        {routingResult.reasons.slice(0, 3).map((reason, idx) => (
                          <li key={idx}>{reason}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-1.5 text-slate-600 font-medium">
                      <Phone className="w-3.5 h-3.5 text-slate-400" />
                      <span>{partner.contactPhone}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${partner.name}, ${partner.address}`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-[11px] font-bold text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-2 py-1 rounded-md border border-blue-200 transition-colors flex items-center gap-1"
                        title="Open exact government location in Google Maps"
                      >
                        <span>Google Maps</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>

                      <span className="text-orange-600 font-bold text-xs flex items-center gap-1">
                        Inspect &rarr;
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}

            {displayPartners.length === 0 && (
              <div className="p-8 text-center bg-white rounded-3xl border border-slate-200 text-slate-500 space-y-2">
                <Compass className="w-10 h-10 mx-auto text-orange-400" />
                <p className="text-sm font-bold text-[#0A2540]">No channel partners match your filter criteria.</p>
                <p className="text-xs text-slate-600">Try selecting "All States" or switching the dataset to "All Datasets".</p>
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
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold bg-orange-100 text-orange-900 border border-orange-300 px-3 py-0.5 rounded-full">
                      {activePartner.typeName || activePartner.type}
                    </span>
                    {activePartner.isDemo ? (
                      <span className="text-xs font-bold bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full border border-slate-300">
                        Demo Fictional
                      </span>
                    ) : (
                      <span className="text-xs text-emerald-700 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" /> MoSJE Verified
                      </span>
                    )}
                  </div>

                  {activePartner.status && (
                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                      activePartner.status === 'AVAILABLE' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                      activePartner.status === 'PAUSED' ? 'bg-red-50 text-red-700 border border-red-200' :
                      'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}>
                      {activePartner.status}
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-black text-[#0A2540]">
                  {activePartner.name}
                </h3>
                {activePartner.nameHi && (
                  <p className="text-xs text-[#5A6B5F] font-semibold">{activePartner.nameHi}</p>
                )}
                <p className="text-xs text-slate-600 font-medium">
                  {activePartner.statusNote}
                </p>

                {activePartner.categories && activePartner.categories.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Eligible Categories:</span>
                    {activePartner.categories.map((cat) => (
                      <span
                        key={cat}
                        className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-50 text-blue-800 border border-blue-200"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Status & Governance Metrics */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-[#FAF9F6] p-3 rounded-xl border border-slate-200 space-y-0.5">
                  <span className="text-[10px] text-slate-500 font-bold uppercase">Funding Ceiling</span>
                  <div className="font-bold text-[#0A2540]">
                    {activePartner.fundUtilization !== undefined && activePartner.fundUtilization !== null
                      ? `${activePartner.fundUtilization}% Utilized`
                      : 'Active Allocation'}
                  </div>
                </div>

                <div className="bg-[#FAF9F6] p-3 rounded-xl border border-slate-200 space-y-0.5">
                  <span className="text-[10px] text-slate-500 font-bold uppercase">Overdue Accounts</span>
                  <div className="font-bold text-[#0A2540]">
                    {activePartner.overdueBlocked ? 'Sanction Hold' : 'No Restrictions'}
                  </div>
                </div>
              </div>

              {/* Location & Contact Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="bg-[#FFFDF9] p-4 rounded-2xl border border-orange-200 space-y-1">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                    Address &amp; Pincode
                  </span>
                  <p className="font-semibold text-[#0A2540]">{activePartner.address}</p>
                  <p className="text-slate-600 font-medium">
                    {activePartner.district ? `${activePartner.district}, ` : ''}{activePartner.state} - {activePartner.pincode}
                  </p>
                </div>

                <div className="bg-[#FFFDF9] p-4 rounded-2xl border border-orange-200 space-y-1">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                    Nodal Desk / Officer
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

              {/* Interactive Google Maps Place Card & Preview */}
              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-xs bg-slate-50">
                <div className="bg-slate-100/90 px-3.5 py-2.5 border-b border-slate-200 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 font-bold text-slate-800">
                    <div className="flex items-center gap-0.5">
                      <span className="text-[#4285F4] font-black text-xs">G</span>
                      <span className="text-[#EA4335] font-black text-xs">o</span>
                      <span className="text-[#FBBC05] font-black text-xs">o</span>
                      <span className="text-[#4285F4] font-black text-xs">g</span>
                      <span className="text-[#34A853] font-black text-xs">l</span>
                      <span className="text-[#EA4335] font-black text-xs">e</span>
                    </div>
                    <span className="text-slate-600 font-bold">Maps Location</span>
                  </div>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${activePartner.name}, ${activePartner.address}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 hover:underline"
                  >
                    <span>Full Screen</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <div className="h-44 w-full relative bg-slate-200">
                  <iframe
                    title={`Map - ${activePartner.name}`}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    src={`https://www.openstreetmap.org/export/embed.html?bbox=${activePartner.lng - 0.02},${activePartner.lat - 0.02},${activePartner.lng + 0.02},${activePartner.lat + 0.02}&layer=mapnik&marker=${activePartner.lat},${activePartner.lng}`}
                  />
                  <div className="absolute bottom-2 right-2 z-10">
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${activePartner.name}, ${activePartner.address}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white/95 backdrop-blur-sm text-[#0A2540] hover:text-blue-700 px-2.5 py-1 rounded-lg text-[11px] font-bold shadow-md border border-slate-300 flex items-center gap-1 transition-colors"
                    >
                      <span>📍 Google Maps View</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Supported Schemes Tag Cloud */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-[#0A2540] uppercase tracking-wider">
                  {t('label_facilitated_schemes', 'Facilitated Schemes')}
                </span>
                <div className="flex flex-wrap gap-2">
                  {(activePartner.supportedSchemes || activePartner.schemeIds || []).map((scId) => {
                    const sc = allSchemesCatalog.find(s => s.id === scId);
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
                  <span>{t('label_download_routing_slip', 'Download Beneficiary Routing Slip')}</span>
                </button>

                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${activePartner.lat},${activePartner.lng}${userLocation ? `&origin=${userLocation.lat},${userLocation.lng}` : ''}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-5 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-xs cursor-pointer"
                >
                  <Navigation className="w-3.5 h-3.5 text-white" />
                  <span>{t('label_directions', 'Google Maps Directions & Navigation')}</span>
                </a>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center text-slate-500 space-y-2">
              <Compass className="w-8 h-8 mx-auto text-orange-500" />
              <p className="text-sm font-bold text-[#0A2540]">Select a channel partner to view contact and submission guidance.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
