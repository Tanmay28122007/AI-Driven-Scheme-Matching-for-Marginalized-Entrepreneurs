import { ChannelPartner, LocationCoordinates, RoutingWeights, RoutedPartnerResult } from '../types';

export const defaultWeights: RoutingWeights = {
  compatibility: 40,
  category: 25,
  availability: 20,
  distance: 15,
};

export interface RoutablePartner extends ChannelPartner {}

export interface RoutableScheme {
  id: string;
  code?: string;
  name?: string;
  channelPartnerTypes?: string[];
  partnerTypes?: string[];
  [key: string]: any;
}

export interface RoutableProfile {
  state?: string;
  socialCategory?: string;
  category?: string;
  [key: string]: any;
}

/**
 * Normalized partner type comparison (handles NBFC_MFI vs NBFC-MFI seamlessly)
 */
export function normalizePartnerType(type: string): string {
  return (type || '').replace(/_/g, '-').toUpperCase();
}

/**
 * Great-circle distance using the Haversine formula (straight-line km)
 */
export function distanceKm(
  a: LocationCoordinates,
  b: LocationCoordinates
): number {
  const r = Math.PI / 180;
  const x =
    Math.sin(((b.lat - a.lat) * r) / 2) ** 2 +
    Math.cos(a.lat * r) *
      Math.cos(b.lat * r) *
      Math.sin(((b.lng - a.lng) * r) / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}

/**
 * Route channel partners deterministically using SAARTHI reference rules:
 * 1. Mandatory filters: state, category, scheme support, allowed partner type.
 * 2. Freshness & availability classification (blocked vs unknown vs available).
 * 3. Tiered sorting (available > unknown > blocked) before composite distance score.
 */
export function routePartners(
  profile: RoutableProfile,
  scheme: RoutableScheme,
  partners: ChannelPartner[],
  location?: LocationCoordinates,
  weights: RoutingWeights = defaultWeights,
  now: number = Date.now()
): RoutedPartnerResult[] {
  const applicantState = profile.state?.trim();
  const applicantCategory = (profile.socialCategory || profile.category)?.trim();

  // If missing state or category, cannot tailor route (caller prompts for missing info)
  if (!applicantState || !applicantCategory) {
    return [];
  }

  const profileCategory = applicantCategory.toUpperCase();
  const profileState = applicantState.toLowerCase();
  const rawAllowedTypes = scheme.partnerTypes || scheme.channelPartnerTypes || [];
  const normalizedSchemePartnerTypes = rawAllowedTypes.map(normalizePartnerType);

  return partners
    .filter((p) => {
      const schemeIds = p.schemeIds || p.supportedSchemes || [];
      const categories = p.categories || [
        'SC', 'ST', 'OBC', 'GENERAL', 'EBC', 'DNT', 'SafaiKaramchari', 'Divyangjan', 'Minority', 'General_EWS'
      ];

      // 1. Supported scheme filter (supports 'all' / '*' wildcard for general state/category routing)
      const isAllSchemes = !scheme?.id || scheme.id.toLowerCase() === 'all' || scheme.id === '*';
      const handlesScheme =
        isAllSchemes ||
        schemeIds.includes(scheme.id) ||
        (scheme.code && schemeIds.includes(scheme.code)) ||
        (p.supportedSchemes && p.supportedSchemes.includes(scheme.id));
      if (!handlesScheme) return false;

      // 2. Category match
      const categoryMatch = categories.some(
        (c) => c.toUpperCase() === profileCategory
      );
      if (!categoryMatch) return false;

      // 3. State match (case-insensitive)
      if (p.state && p.state.toLowerCase() !== profileState) return false;

      // 4. Scheme partner type match (with normalized NBFC-MFI / NBFC_MFI)
      const pTypeNorm = normalizePartnerType(p.type || '');
      if (
        normalizedSchemePartnerTypes.length > 0 &&
        !normalizedSchemePartnerTypes.includes(pTypeNorm)
      ) {
        return false;
      }

      return true;
    })
    .map((rawPartner) => {
      const partner: ChannelPartner = {
        ...rawPartner,
        supportedSchemes: rawPartner.supportedSchemes || rawPartner.schemeIds || [],
        schemeIds: rawPartner.schemeIds || rawPartner.supportedSchemes || [],
        categories: rawPartner.categories || [
          'SC', 'ST', 'OBC', 'GENERAL', 'EBC', 'DNT', 'SafaiKaramchari'
        ],
      };

      const statusTime = partner.statusUpdatedAt
        ? new Date(partner.statusUpdatedAt).getTime()
        : null;

      // 30-day freshness rule for demo partners with timestamps
      const fresh =
        statusTime !== null &&
        !isNaN(statusTime) &&
        now - statusTime >= 0 &&
        now - statusTime <= 30 * 86400000;

      // Blocked condition takes precedence
      const blocked =
        partner.status === 'PAUSED' ||
        partner.overdueBlocked === true ||
        partner.fundUtilization === 100;

      // Availability evaluation
      let available: boolean | null = null;
      if (blocked) {
        available = false;
      } else if (partner.isDemo) {
        if (!fresh || partner.status === 'UNKNOWN' || partner.overdueBlocked === null || partner.fundUtilization === null) {
          available = null;
        } else if (partner.status === 'AVAILABLE') {
          available = true;
        }
      } else {
        // Official verified partners
        available = partner.statusVerified !== false ? true : null;
      }

      // Straight-line Haversine distance
      const distance = location && Number.isFinite(location.lat) && Number.isFinite(location.lng)
        ? distanceKm(location, { lat: partner.lat, lng: partner.lng })
        : null;

      const score =
        weights.compatibility +
        weights.category +
        weights.availability *
          (available === true ? 1 : available === null ? 0.35 : 0) +
        weights.distance *
          (distance === null ? 0 : Math.max(0, 1 - distance / 100));

      const reasons: string[] = [
        `Handles scheme: ${scheme.name || scheme.id}`,
        `Accepts applicant category (${applicantCategory}) in ${partner.state}`,
        available === true
          ? 'Active & available for loan sanctions'
          : available === false
          ? 'Applications paused or funding ceiling reached — verify before visit'
          : 'Status pending live confirmation by nodal officer',
        distance === null
          ? 'Straight-line distance unavailable (location not set)'
          : `~${distance.toFixed(1)} km straight-line estimate from your selected point`,
      ];

      const reasonsHi: string[] = [
        `योजना संचालित करता है: ${scheme.hindiName || scheme.name || scheme.id}`,
        `${partner.state} में आवेदक श्रेणी (${applicantCategory}) का समर्थन करता है`,
        available === true
          ? 'सक्रिय एवं ऋण स्वीकृति हेतु उपलब्ध'
          : available === false
          ? 'आवेदन स्थगित या निधि सीमा पूर्ण — जाने से पहले पुष्टि करें'
          : 'नोडल अधिकारी द्वारा वर्तमान स्थिति की पुष्टि अपेक्षित',
        distance === null
          ? 'दूरी उपलब्ध नहीं (स्थान सेट नहीं है)'
          : `चुने गए स्थान से लगभग ${distance.toFixed(1)} किमी (सीधी रेखा अनुमान)`,
      ];

      if (partner.fundUtilization !== undefined && partner.fundUtilization !== null) {
        reasons.push(`Fund utilization: ${partner.fundUtilization}% of allocated tranche`);
        reasonsHi.push(`निधि उपयोग: आवंटित बजट का ${partner.fundUtilization}%`);
      }

      return {
        partner,
        available,
        distanceKm: distance,
        score: Math.round(score),
        reasons,
        reasonsHi,
      };
    })
    .sort((a, b) => {
      // Tier ranking: available (2) > unknown (1) > blocked (0)
      const tierMap = { yes: 2, unknown: 1, no: 0 };
      const tierA = tierMap[a.available === true ? 'yes' : a.available === null ? 'unknown' : 'no'];
      const tierB = tierMap[b.available === true ? 'yes' : b.available === null ? 'unknown' : 'no'];

      if (tierA !== tierB) {
        return tierB - tierA; // Higher tier first
      }

      // Within same tier, rank by composite score descending
      return b.score - a.score;
    });
}
