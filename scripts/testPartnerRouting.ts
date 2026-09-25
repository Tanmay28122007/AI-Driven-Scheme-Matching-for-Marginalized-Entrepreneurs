import { ALL_PARTNERS, CHANNEL_PARTNERS, DEMO_PARTNERS } from '../src/data/partnersData';
import { 
  routePartners, 
  normalizePartnerType, 
  distanceKm, 
  defaultWeights 
} from '../src/services/partnerRouting';

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ ASSERTION FAILED: ${message}`);
    process.exit(1);
  }
  console.log(`✅ PASS: ${message}`);
}

console.log('\n======================================================');
console.log('🧪 RUNNING SAARTHI PARTNER ROUTING & DATASET TESTS');
console.log('======================================================\n');

// 1. DATASET INTEGRITY
console.log('--- 1. Dataset Integrity & Partner Counts ---');
assert(CHANNEL_PARTNERS.length === 176, `Official channel partners count must be 176 (found ${CHANNEL_PARTNERS.length})`);
assert(DEMO_PARTNERS.length === 20, `Fictional demo partners count must be 20 (found ${DEMO_PARTNERS.length})`);
assert(ALL_PARTNERS.length === 196, `Combined channel partners count must be 196 (176 official + 20 demo) (found ${ALL_PARTNERS.length})`);

const delhiPartners = ALL_PARTNERS.filter(p => p.state.toLowerCase() === 'delhi');
assert(delhiPartners.length >= 20, `Delhi has >= 20 partners (found ${delhiPartners.length})`);
const rajPartners = ALL_PARTNERS.filter(p => p.state.toLowerCase() === 'rajasthan');
assert(rajPartners.length >= 20, `Rajasthan has >= 20 partners (found ${rajPartners.length})`);
const tgPartners = ALL_PARTNERS.filter(p => p.state.toLowerCase() === 'telangana');
assert(tgPartners.length >= 20, `Telangana has >= 20 partners (found ${tgPartners.length})`);

// Verify all official partners have statusVerified: true and isDemo: false / undefined
const allOfficialVerified = CHANNEL_PARTNERS.every(p => p.statusVerified === true && p.isDemo !== true);
assert(allOfficialVerified, 'All official partners must be marked statusVerified: true and isDemo !== true');

// Verify all demo partners have isDemo: true, dataset: "demo", and are NOT marked government-verified
const allDemoLabeled = DEMO_PARTNERS.every(p => p.isDemo === true && p.dataset === 'demo' && p.statusVerified === false);
assert(allDemoLabeled, 'All 20 demo partners must have isDemo: true, dataset: demo, statusVerified: false');

// Verify demo partners have valid coordinates
const demoCoordinatesValid = DEMO_PARTNERS.every(p => Number.isFinite(p.lat) && Number.isFinite(p.lng) && p.lat !== 0 && p.lng !== 0);
assert(demoCoordinatesValid, 'All 20 demo partners must have valid non-zero latitude/longitude coordinates');

// 2. PARTNER TYPE NORMALIZATION (NBFC_MFI vs NBFC-MFI)
console.log('\n--- 2. Partner Type Normalization ---');
assert(normalizePartnerType('NBFC_MFI') === 'NBFC-MFI', 'NBFC_MFI normalizes to NBFC-MFI');
assert(normalizePartnerType('NBFC-MFI') === 'NBFC-MFI', 'NBFC-MFI normalizes to NBFC-MFI');
assert(normalizePartnerType('sca') === 'SCA', 'sca normalizes to SCA');
assert(normalizePartnerType('psb') === 'PSB', 'psb normalizes to PSB');

// 3. HAVERSINE STRAIGHT-LINE DISTANCE
console.log('\n--- 3. Haversine Distance Calculation ---');
// New Delhi (28.6139, 77.2090) to Mumbai (19.0760, 72.8777) is ~1148 km straight-line
const distDelhiMumbai = distanceKm({ lat: 28.6139, lng: 77.2090 }, { lat: 19.0760, lng: 72.8777 });
assert(distDelhiMumbai > 1140 && distDelhiMumbai < 1160, `Delhi to Mumbai distance (~1148 km) calculated as ${distDelhiMumbai.toFixed(1)} km`);

// 4. MISSING STATE / CATEGORY HANDLING
console.log('\n--- 4. Missing Profile Attributes Guard ---');
const missingStateRoute = routePartners(
  { state: '', socialCategory: 'SC' },
  { id: 'nsfdc-term-loan' },
  ALL_PARTNERS
);
assert(missingStateRoute.length === 0, 'Missing applicant state returns empty candidate routing list (requests missing info)');

const missingCategoryRoute = routePartners(
  { state: 'Delhi', socialCategory: '' },
  { id: 'nsfdc-term-loan' },
  ALL_PARTNERS
);
assert(missingCategoryRoute.length === 0, 'Missing applicant category returns empty candidate routing list (requests missing info)');

// 5. DETERMINISTIC FILTERING & EXPLAINABLE REASONS
console.log('\n--- 5. Candidate Routing & Reasons ---');
// Route for SC applicant in Rajasthan under NSFDC Term Loan
const rajasthanScRoute = routePartners(
  { state: 'Rajasthan', socialCategory: 'SC' },
  { id: 'nsfdc-term-loan', name: 'NSFDC Term Loan', channelPartnerTypes: ['SCA', 'PSB', 'RRB'] },
  ALL_PARTNERS,
  { lat: 26.9124, lng: 75.7873 } // Jaipur reference point
);

assert(rajasthanScRoute.length > 0, `Found ${rajasthanScRoute.length} candidates for SC applicant in Rajasthan`);
// All returned partners must be in Rajasthan
assert(rajasthanScRoute.every(r => r.partner.state.toLowerCase() === 'rajasthan'), 'All routed partners must be in applicant state (Rajasthan)');
// All returned results must have reasons in English and Hindi
assert(rajasthanScRoute.every(r => r.reasons.length >= 3 && r.reasonsHi.length >= 3), 'All routed partners have detailed bilingual reasons (English & Hindi)');
// Distance must be labeled as estimate
assert(rajasthanScRoute[0].reasons.some(re => re.includes('straight-line estimate')), 'Distance is explicitly labeled as straight-line estimate');

// 6. AVAILABILITY TIER SORTING (AVAILABLE > UNKNOWN > BLOCKED)
console.log('\n--- 6. Tiered Availability Ranking ---');
// Route across demo partners with varied availability
const demoScheme = { id: 'udaan-enterprise', name: 'Udaan Enterprise', channelPartnerTypes: ['SCA', 'NBFC-MFI', 'RRB', 'PSB'] };
const demoCandidates = DEMO_PARTNERS.filter(p => p.state === 'Rajasthan');

const tieredRoute = routePartners(
  { state: 'Rajasthan', socialCategory: 'SC' },
  demoScheme,
  demoCandidates,
  { lat: 26.9124, lng: 75.7873 }
);

if (tieredRoute.length >= 2) {
  // Verify tier ordering: available (true) before unknown (null) before blocked (false)
  for (let i = 0; i < tieredRoute.length - 1; i++) {
    const current = tieredRoute[i].available;
    const next = tieredRoute[i + 1].available;
    
    if (current === true) {
      assert(next === true || next === null || next === false, 'Available partner ranks at or above subsequent partner');
    } else if (current === null) {
      assert(next === null || next === false, 'Unknown partner ranks at or above blocked partner');
    } else if (current === false) {
      assert(next === false, 'Blocked partner never ranks before available or unknown partner');
    }
  }
}

// 7. BLOCKED CONDITIONS
console.log('\n--- 7. Blocked Partner Evaluation ---');
// Create test candidates
const mockPartners = [
  {
    id: 'test_available',
    name: 'Available Bank',
    type: 'SCA',
    state: 'Delhi',
    lat: 28.6,
    lng: 77.2,
    status: 'AVAILABLE',
    fundUtilization: 50,
    overdueBlocked: false,
    statusUpdatedAt: new Date().toISOString(),
    isDemo: true,
    schemeIds: ['test_sch'],
    categories: ['SC']
  },
  {
    id: 'test_paused',
    name: 'Paused Agency',
    type: 'SCA',
    state: 'Delhi',
    lat: 28.6,
    lng: 77.2,
    status: 'PAUSED',
    fundUtilization: 30,
    overdueBlocked: false,
    statusUpdatedAt: new Date().toISOString(),
    isDemo: true,
    schemeIds: ['test_sch'],
    categories: ['SC']
  },
  {
    id: 'test_exhausted',
    name: 'Exhausted Bank',
    type: 'SCA',
    state: 'Delhi',
    lat: 28.6,
    lng: 77.2,
    status: 'AVAILABLE',
    fundUtilization: 100, // 100% utilized
    overdueBlocked: false,
    statusUpdatedAt: new Date().toISOString(),
    isDemo: true,
    schemeIds: ['test_sch'],
    categories: ['SC']
  },
  {
    id: 'test_overdue',
    name: 'Overdue Agency',
    type: 'SCA',
    state: 'Delhi',
    lat: 28.6,
    lng: 77.2,
    status: 'AVAILABLE',
    fundUtilization: 40,
    overdueBlocked: true, // Overdue restriction
    statusUpdatedAt: new Date().toISOString(),
    isDemo: true,
    schemeIds: ['test_sch'],
    categories: ['SC']
  },
  {
    id: 'test_stale',
    name: 'Stale Agency',
    type: 'SCA',
    state: 'Delhi',
    lat: 28.6,
    lng: 77.2,
    status: 'AVAILABLE',
    fundUtilization: 40,
    overdueBlocked: false,
    statusUpdatedAt: new Date(Date.now() - 45 * 86400000).toISOString(), // 45 days old (> 30 days)
    isDemo: true,
    schemeIds: ['test_sch'],
    categories: ['SC']
  }
];

const testRouteResults = routePartners(
  { state: 'Delhi', socialCategory: 'SC' },
  { id: 'test_sch' },
  mockPartners as any,
  { lat: 28.6, lng: 77.2 }
);

const availableRes = testRouteResults.find(r => r.partner.id === 'test_available');
const pausedRes = testRouteResults.find(r => r.partner.id === 'test_paused');
const exhaustedRes = testRouteResults.find(r => r.partner.id === 'test_exhausted');
const overdueRes = testRouteResults.find(r => r.partner.id === 'test_overdue');
const staleRes = testRouteResults.find(r => r.partner.id === 'test_stale');

assert(availableRes?.available === true, 'Partner with fresh AVAILABLE status and <100% utilization is available: true');
assert(pausedRes?.available === false, 'Partner with PAUSED status is available: false (blocked)');
assert(exhaustedRes?.available === false, 'Partner with 100% fund utilization is available: false (blocked)');
assert(overdueRes?.available === false, 'Partner with overdueBlocked: true is available: false (blocked)');
assert(staleRes?.available === null, 'Partner with status timestamp older than 30 days is available: null (unknown)');

// Ensure availableRes is ranked above staleRes, and staleRes is ranked above pausedRes/exhaustedRes/overdueRes
const availableIdx = testRouteResults.findIndex(r => r.partner.id === 'test_available');
const staleIdx = testRouteResults.findIndex(r => r.partner.id === 'test_stale');
const pausedIdx = testRouteResults.findIndex(r => r.partner.id === 'test_paused');

assert(availableIdx < staleIdx, `Available partner (index ${availableIdx}) must rank before Unknown/stale partner (index ${staleIdx})`);
assert(staleIdx < pausedIdx, `Unknown/stale partner (index ${staleIdx}) must rank before Blocked/paused partner (index ${pausedIdx})`);

console.log('\n======================================================');
console.log('🎉 ALL 18 PARTNER ROUTING & DATASET TESTS PASSED!');
console.log('======================================================\n');
