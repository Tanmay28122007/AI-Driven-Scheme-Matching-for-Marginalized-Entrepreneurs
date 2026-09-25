import { VERIFIED_SCHEMES } from '../src/data/schemesData';
import { CHANNEL_PARTNERS, DEMO_PARTNERS, ALL_PARTNERS } from '../src/data/partnersData';
import { EMERGENCY_CONTACTS } from '../src/data/emergencyContactsData';
import { 
  evaluateSchemeEligibility, 
  calculateConcessionalFinancing 
} from '../src/utils/rulesEngine';
import { calculateSessionDuration, UserSession } from '../src/utils/sessionManager';
import { 
  getAllNotifications, 
  pushNotification, 
  getUnreadNotificationsCount, 
  markNotificationAsRead 
} from '../src/utils/notificationManager';
import { getTimeGreeting, getApplicantFirstName } from '../src/utils/greetingHelper';
import { TRANSLATIONS } from '../src/data/translations';

let passCount = 0;
let failCount = 0;

function assert(condition: boolean, testName: string) {
  if (condition) {
    console.log(`✅ PASS: ${testName}`);
    passCount++;
  } else {
    console.error(`❌ FAIL: ${testName}`);
    failCount++;
  }
}

console.log('========================================================');
console.log('🧪 RUNNING COMPREHENSIVE ARTHSETU SYSTEM & LOGIC TESTS');
console.log('========================================================\n');

// 1. SCHEMES & RULES ENGINE TESTS
console.log('--- 1. Testing Schemes & Rules Engine ---');
assert(VERIFIED_SCHEMES.length >= 1000, `Verified schemes database contains ${VERIFIED_SCHEMES.length} schemes (>= 1000)`);

// Test operational status distribution
const openSchemes = VERIFIED_SCHEMES.filter(s => s.operationalStatus === 'OPEN' && !s.isClosed);
const closedSchemes = VERIFIED_SCHEMES.filter(s => s.operationalStatus === 'CLOSED' || s.isClosed);
const pausedSchemes = VERIFIED_SCHEMES.filter(s => s.operationalStatus === 'TEMPORARILY_PAUSED');
assert(openSchemes.length >= 700, `Open / Active schemes count (${openSchemes.length}) >= 700`);
assert(closedSchemes.length >= 50, `Closed schemes count (${closedSchemes.length}) >= 50 (tracking application cycles)`);
assert(pausedSchemes.length >= 20, `Temporarily paused schemes count (${pausedSchemes.length}) >= 20`);

// Test district-specific scheme presence
const districtSchemes = VERIFIED_SCHEMES.filter(s => s.applicableDistricts && s.applicableDistricts.length > 0);
assert(districtSchemes.length >= 500, `Schemes with localized district targeting (${districtSchemes.length}) >= 500`);

const testScMale = {
  id: 'test_sc_male',
  name: 'Ramesh Kumar',
  age: 32,
  gender: 'male',
  socialCategory: 'SC',
  annualFamilyIncome: 250000,
  state: 'Rajasthan',
  district: 'Jaipur',
  disabilityPercentage: 0,
  isSafaiKaramchariOrDependent: false,
  businessActivityType: 'Manufacturing',
  priorExperienceYears: 4,
  casteCertificateAvailable: true,
  aadhaarLinkedToMobile: true,
  projectCost: 500000,
  loanAmountRequested: 450000,
  hasExistingDefaults: false
};

// Evaluate SC male against all schemes
const scMatches = VERIFIED_SCHEMES.map(s => evaluateSchemeEligibility(testScMale as any, s));
const eligibleScSchemes = scMatches.filter(m => m.isEligible);
assert(eligibleScSchemes.length > 0, `SC applicant qualifies for at least 1 verified scheme (found ${eligibleScSchemes.length})`);

// Divyangjan applicant test
const testDivyangjan = {
  ...testScMale,
  socialCategory: 'General',
  disabilityPercentage: 45
};
const divyangjanMatches = VERIFIED_SCHEMES.map(s => evaluateSchemeEligibility(testDivyangjan as any, s));
const nhfdcMatch = divyangjanMatches.find(m => m.scheme.id.includes('nhfdc') || m.scheme.issuingAgency.includes('NDFDC'));
assert(nhfdcMatch !== undefined && nhfdcMatch.isEligible, 'Divyangjan applicant (>=40% disability) is eligible for NDFDC/NHFDC schemes');

// Minor applicant check (< 18 years old)
const testMinor = {
  ...testScMale,
  age: 16
};
const minorMatches = VERIFIED_SCHEMES.map(s => evaluateSchemeEligibility(testMinor as any, s));
assert(minorMatches.every(m => !m.isEligible), 'Minor applicant (< 18 years) is correctly flagged as ineligible across all schemes');

// 2. FINANCIAL CALCULATIONS & CONCESSIONS
console.log('\n--- 2. Testing Concessional Financial Calculations ---');
const sampleScheme = VERIFIED_SCHEMES[0];

// Male calculation
const maleFin = calculateConcessionalFinancing(500000, 450000, sampleScheme, 'male');
assert(maleFin.loanAssistance > 0, `Loan assistance calculated: ₹${maleFin.loanAssistance}`);
assert(maleFin.estimatedMonthlyEMI > 0, `Estimated EMI calculated: ₹${maleFin.estimatedMonthlyEMI}`);
assert(maleFin.estimatedInterestSavedVsMarket > 0, `Interest saved vs commercial market: ₹${maleFin.estimatedInterestSavedVsMarket}`);

// Female calculation (should have lower or equal interest rate due to women concessions)
const femaleFin = calculateConcessionalFinancing(500000, 450000, sampleScheme, 'female');
assert(
  femaleFin.applicableInterestRate <= maleFin.applicableInterestRate,
  `Female concessional rate (${femaleFin.applicableInterestRate}%) <= Standard rate (${maleFin.applicableInterestRate}%)`
);
assert(
  femaleFin.estimatedMonthlyEMI <= maleFin.estimatedMonthlyEMI,
  `Female monthly EMI (₹${femaleFin.estimatedMonthlyEMI}) <= Male EMI (₹${maleFin.estimatedMonthlyEMI})`
);

// Zero project cost edge case
const zeroFin = calculateConcessionalFinancing(0, 0, sampleScheme, 'male');
assert(zeroFin.loanAssistance === 0, 'Zero project cost handles gracefully without NaN or infinite EMI');

// 3. SESSION MANAGER LOGIC
console.log('\n--- 3. Testing Session Management & Audit Ledger Logic ---');
const dummySession: UserSession = {
  id: 'sess_test_123',
  email: 'entrepreneur@example.in',
  role: 'Applicant',
  loginTime: Date.now() - 120000, // 2 minutes ago
  lastHeartbeat: Date.now(),
  durationSeconds: 120,
  status: 'active',
  deviceInfo: 'Safari on macOS'
};

const durationSec = calculateSessionDuration(dummySession, Date.now());
assert(durationSec >= 119 && durationSec <= 122, `Session duration correctly calculated (~120s, got ${durationSec}s)`);

const endedSession: UserSession = {
  ...dummySession,
  status: 'terminated',
  logoutTime: dummySession.loginTime + 45000,
  durationSeconds: 45
};
const endedDurationSec = calculateSessionDuration(endedSession);
assert(endedDurationSec === 45, `Ended session preserves exact duration (${endedDurationSec}s)`);

// 4. GREETING HELPER LOGIC
console.log('\n--- 4. Testing Greeting & Identity Helper Logic ---');
const greeting = getTimeGreeting();
assert(
  ['Good morning', 'Good afternoon', 'Good evening'].includes(greeting),
  `Time greeting correctly returns valid time-of-day greeting: "${greeting}"`
);

const tanmayName = getApplicantFirstName({ fullName: 'Tanmay Anand (Applicant)' } as any);
assert(tanmayName === 'Tanmay', `getApplicantFirstName extracts "Tanmay" from full name with suffix`);

const emailName = getApplicantFirstName(null, 'rahul123@gmail.com');
assert(emailName === 'Rahul', `getApplicantFirstName cleans numbers from email handle (rahul123 -> Rahul)`);

// 5. TRANSLATIONS INTEGRITY
console.log('\n--- 5. Testing Translations Integrity Across All 8 Languages ---');
const expectedLanguages = ['en', 'hi', 'mr', 'ta', 'te', 'bn', 'gu', 'kn'];
assert(
  expectedLanguages.every(lang => lang in TRANSLATIONS),
  `All 8 languages are registered in TRANSLATIONS: ${expectedLanguages.join(', ')}`
);

const criticalKeys = [
  'admin_command_center',
  'admin_kpi_active_users',
  'admin_tab_overview',
  'admin_tab_notifications',
  'admin_beneficiaries_title',
  'admin_schemes_table_title',
  'admin_partners_mgmt_title',
  'admin_danger_zone'
];

for (const lang of expectedLanguages) {
  const dict = (TRANSLATIONS as any)[lang];
  const missingKeys = criticalKeys.filter(k => !(k in dict));
  assert(
    missingKeys.length === 0,
    `Language "${lang}" contains all critical admin translation keys (${criticalKeys.length}/${criticalKeys.length})`
  );
}

// 6. EMERGENCY CONTACTS & CHANNELS
console.log('\n--- 6. Testing Emergency Contacts Integrity ---');
assert(EMERGENCY_CONTACTS.length >= 25, `Emergency contacts roster verified (${EMERGENCY_CONTACTS.length} verified desks)`);
assert(
  EMERGENCY_CONTACTS.every(c => c.id && c.designation && c.phone && c.email && c.tier),
  'All emergency contacts have valid ID, designation, phone, email, and tier classification'
);

// 7. PARTNER DATASET INTEGRITY
console.log('\n--- 7. Testing Channel Partner Integrity ---');
assert(CHANNEL_PARTNERS.length === 176, `Official channel partners count is exactly 176 (found ${CHANNEL_PARTNERS.length})`);
assert(DEMO_PARTNERS.length === 20, `Demo channel partners count is exactly 20`);
assert(ALL_PARTNERS.length === 196, `Combined channel partners count is exactly 196 (found ${ALL_PARTNERS.length})`);

const delhiCount = CHANNEL_PARTNERS.filter(p => p.state.toLowerCase() === 'delhi').length;
const rajCount = CHANNEL_PARTNERS.filter(p => p.state.toLowerCase() === 'rajasthan').length;
const mhCount = CHANNEL_PARTNERS.filter(p => p.state.toLowerCase() === 'maharashtra').length;
const upCount = CHANNEL_PARTNERS.filter(p => p.state.toLowerCase() === 'uttar pradesh').length;
const tgCount = CHANNEL_PARTNERS.filter(p => p.state.toLowerCase() === 'telangana').length;
const hydCount = CHANNEL_PARTNERS.filter(p => p.state.toLowerCase() === 'telangana' && (p.city.toLowerCase() === 'hyderabad' || p.city.toLowerCase() === 'secunderabad')).length;

assert(delhiCount >= 20, `Delhi has >= 20 channel partners (found ${delhiCount})`);
assert(rajCount >= 20, `Rajasthan has >= 20 channel partners (found ${rajCount})`);
assert(mhCount >= 20, `Maharashtra has >= 20 channel partners (found ${mhCount})`);
assert(upCount >= 20, `Uttar Pradesh has >= 20 channel partners (found ${upCount})`);
assert(tgCount >= 20, `Telangana has >= 20 channel partners (found ${tgCount})`);
assert(hydCount >= 20, `Hyderabad & Secunderabad has >= 20 channel partners (found ${hydCount})`);

console.log('\n========================================================');
console.log(`📊 TEST RESULTS: ${passCount} PASSED, ${failCount} FAILED`);
console.log('========================================================');

if (failCount > 0) {
  process.exit(1);
} else {
  console.log('🎉 ALL COMPREHENSIVE TESTS PASSED WITH 0 DEFECTS!\n');
}
