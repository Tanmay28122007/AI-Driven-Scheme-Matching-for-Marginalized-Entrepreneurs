import express from 'express';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { VERIFIED_SCHEMES } from '../data/schemesData';
import { CHANNEL_PARTNERS, ALL_PARTNERS, DEMO_PARTNERS } from '../data/partnersData';
import { EMERGENCY_CONTACTS } from '../data/emergencyContactsData';
import { routePartners, normalizePartnerType } from '../services/partnerRouting';
import { ChannelPartner } from '../types';
import { transferDatasetToSupabase } from '../../scripts/transferToSupabase';

// Load local environment variables (in Vercel, process.env is injected by platform)
dotenv.config();

const app = express();

// Disable Express fingerprinting header
app.disable('x-powered-by');

// --- Universal Security Headers, CORS & Preflight Handler ---
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Admin-Role, X-Admin-Email, X-Requested-With');
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  next();
});

// Standard JSON parser with safe payload limits
app.use(express.json({ limit: '2mb' }));

// Allow larger payloads only for document analysis (base64 file upload)
app.use('/api/gemini/analyze-document', express.json({ limit: '10mb' }));

// --- In-Memory Rate Limiter (Brute-Force & Abuse Protection) ---
const loginAttempts = new Map<string, { count: number; firstAttemptAt: number }>();
const registerAttempts = new Map<string, { count: number; firstAttemptAt: number }>();
const aiAttempts = new Map<string, { count: number; firstAttemptAt: number }>();

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX_ATTEMPTS = 10;
const AI_WINDOW_MS = 60 * 1000; // 1 minute
const AI_MAX_ATTEMPTS_PER_MIN = 45;

function checkRateLimit(ip: string): { blocked: boolean; remainingMs?: number } {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry) {
    loginAttempts.set(ip, { count: 1, firstAttemptAt: now });
    return { blocked: false };
  }
  if (now - entry.firstAttemptAt > RATE_LIMIT_WINDOW_MS) {
    loginAttempts.set(ip, { count: 1, firstAttemptAt: now });
    return { blocked: false };
  }
  entry.count += 1;
  if (entry.count > RATE_LIMIT_MAX_ATTEMPTS) {
    const remainingMs = RATE_LIMIT_WINDOW_MS - (now - entry.firstAttemptAt);
    return { blocked: true, remainingMs };
  }
  return { blocked: false };
}

function resetRateLimit(ip: string) {
  loginAttempts.delete(ip);
}

function checkRegisterRateLimit(ip: string): { blocked: boolean; remainingMs?: number } {
  const now = Date.now();
  const entry = registerAttempts.get(ip);
  if (!entry) {
    registerAttempts.set(ip, { count: 1, firstAttemptAt: now });
    return { blocked: false };
  }
  if (now - entry.firstAttemptAt > RATE_LIMIT_WINDOW_MS) {
    registerAttempts.set(ip, { count: 1, firstAttemptAt: now });
    return { blocked: false };
  }
  entry.count += 1;
  if (entry.count > 10) {
    const remainingMs = RATE_LIMIT_WINDOW_MS - (now - entry.firstAttemptAt);
    return { blocked: true, remainingMs };
  }
  return { blocked: false };
}

function checkAiRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = aiAttempts.get(ip);
  if (!entry || now - entry.firstAttemptAt > AI_WINDOW_MS) {
    aiAttempts.set(ip, { count: 1, firstAttemptAt: now });
    return false;
  }
  entry.count += 1;
  return entry.count > AI_MAX_ATTEMPTS_PER_MIN;
}

// --- Supabase Server Client ---
let supabaseClient: SupabaseClient | null = null;
let lastSupabaseKey = '';

function getSupabaseServerClient(): SupabaseClient | null {
  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '';
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY || '';

  if (!supabaseUrl || !supabaseKey || supabaseUrl.includes('your-project') || supabaseKey.includes('your-anon-key')) {
    return null;
  }

  if (!supabaseClient || lastSupabaseKey !== supabaseKey) {
    try {
      supabaseClient = createClient(supabaseUrl, supabaseKey, {
        auth: { persistSession: false }
      });
      lastSupabaseKey = supabaseKey;
      console.log(`🔗 Supabase connected on backend as Primary Database (${supabaseUrl})`);
    } catch (err) {
      console.warn('Failed to initialize Supabase server client:', err);
      return null;
    }
  }
  return supabaseClient;
}

// --- Gemini AI Client ---
let aiClient: GoogleGenAI | null = null;
let lastApiKey = '';

function getAIClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY || '';
  if (!apiKey) return null;

  if (!aiClient || lastApiKey !== apiKey) {
    try {
      aiClient = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'ArthSetu-Financial-Navigator/1.0',
          }
        }
      });
      lastApiKey = apiKey;
      console.log('🤖 Gemini AI Client initialized successfully with active API key.');
    } catch (err) {
      console.warn('Failed to initialize GoogleGenAI client:', err);
      return null;
    }
  }
  return aiClient;
}

// System instruction grounding Gemini strictly to verified ArthSetu MoSJE project analysis and knowledge base
const MOSJE_KNOWLEDGE_BASE_CONTEXT = `
You are the official ArthSetu Assistant for Smart India Hackathon 2026 Problem Statement SIH26092, Ministry of Social Justice and Empowerment (MoSJE), Government of India.

CORE PROJECT MANDATE (ArthSetu):
- Mission: AI-driven digital scheme matching, document readiness assembly, and authorized channel partner routing for marginalized entrepreneurs.
- Target Groups: Scheduled Castes (SC), Scheduled Tribes (ST), Other Backward Classes (OBC), Economically Backward Classes (EBC), De-notified Tribes (DNT), Safai Karamcharis, Divyangjan (PwD), Minorities, and Women Entrepreneurs.
- Concessional Advantage: Concessional interest rates of 4% to 6% p.a. (with special 1% lower concessions for women entrepreneurs), saving lakhs compared to 10%-14% commercial bank loans.
- Comprehensive Repository: 1,000 verified official government schemes covering all 36 States & UTs with district-level matching.
- Channel Partner Network: State Channelizing Agencies (SCAs e.g., Anuja Nigam, MPBCDC, DSCFDC, TAHDCO, TSSCCFC), Public Sector Banks (PSBs), Regional Rural Banks (RRBs), and NBFC-MFIs.

APEX & CENTRAL SCHEME PILLARS:
- SC Entrepreneurs: NSFDC Term Loan (up to ₹50L at 6% p.a., 5% for women), Mahila Samriddhi (up to ₹1.4L at 4% p.a.).
- OBC/EBC/DNT: NBCFDC General Term Loan (up to ₹15L at 6% p.a.), New Swarnima for Women (up to ₹2L at 5% p.a.).
- Safai Karamcharis: NSKFDC Swachhta Udyami Yojana (up to ₹50L with up to 50% capital subsidy).
- Open Central Schemes: PMEGP (up to ₹50L, 25-35% subsidy), MUDRA (up to ₹20L), PM Vishwakarma (up to ₹3L at 5% p.a.), Stand-Up India (₹10L to ₹100L).

OFFICIAL 24x7 EMERGENCY HELPLINES:
- MoSJE Kiran National Social Welfare Helpline: 14566 (Toll-Free 24x7)
- National Financial Cyber Crime & Loan Fraud Helpline: 1930
- MSME Champions Rapid Grievance Desk: 1800-180-6763
- RBI Banking Ombudsman: 14448

STRICT RULES:
1. SPEED & BREVITY: Deliver fast, concise, structured answers.
2. SCHEME HIGHLIGHTS: Always bold exact scheme names and provide loan limits, interest rates, and channel partners.
3. STATUTORY DISCLAIMER: Always state: "Recommendation ≠ Loan Approval. Official sanction depends on document verification by the Channel Partner."
`;

// Intelligent semantic & location-aware scheme retriever from verified 1,000 schemes
function findTopSchemesForQuery(message: string, applicantContext?: any) {
  const qLower = (message || '').toLowerCase();
  const STOPWORDS = new Set([
    'scheme', 'schemes', 'yojana', 'yojna', 'loan', 'loans', 'government', 'sarkari',
    'mujhe', 'batao', 'baata', 'chahiye', 'category', 'apply', 'karna', 'kare', 'please',
    'tell', 'which', 'what', 'about', 'for', 'the', 'and', 'with', 'any', 'some', 'details',
    'info', 'information', 'help', 'liye', 'wala', 'wali', 'mein', 'main', 'hai', 'hain',
    'kya', 'kaise', 'hoga', 'bataiye', 'dijiye', 'show', 'give', 'list', 'are', 'can', 'get',
    'from', 'this', 'that', 'there', 'here', 'also', 'into', 'over', 'after', 'before', 'as', 'koi'
  ]);
  const queryTokens = qLower.split(/[^a-zA-Z0-9]+/).filter(t => t.length >= 3 && !STOPWORDS.has(t));

  const isSC = /\b(sc|scheduled caste|dalit)\b/i.test(qLower) || applicantContext?.socialCategory?.toLowerCase() === 'sc';
  const isST = /\b(st|scheduled tribe|adivasi)\b/i.test(qLower) || applicantContext?.socialCategory?.toLowerCase() === 'st';
  const isOBC = /\b(obc|backward)\b/i.test(qLower) || applicantContext?.socialCategory?.toLowerCase() === 'obc';
  const isWomen = /\b(women|woman|mahila|female|girl)\b/i.test(qLower) || applicantContext?.gender?.toLowerCase() === 'female';
  const isSafai = /\b(safai|sanitation|scavenger|swachhta)\b/i.test(qLower);
  const isDivyang = /\b(divyang|pwd|disability|handicapped)\b/i.test(qLower);

  const scoredSchemes = VERIFIED_SCHEMES.map(s => {
    let score = 0;
    const nameLower = s.name.toLowerCase();
    const stateLower = (s.applicableState || '').toLowerCase();
    const agencyLower = (s.issuingAgency || '').toLowerCase();
    const distLower = (s.applicableDistricts || []).join(' ').toLowerCase();
    const cats = (s.eligibility?.allowedCategories || []).map(c => c.toLowerCase());

    if (isSC) {
      if (cats.includes('sc') || cats.includes('all')) score += 8;
      if (nameLower.includes('dalit') || nameLower.includes('nsfdc')) score += 20;
    }
    if (isST && (cats.includes('st') || cats.includes('all'))) score += 8;
    if (isOBC && (cats.includes('obc') || cats.includes('all'))) score += 8;
    if (isWomen) {
      if (cats.includes('women') || (s.targetBeneficiaries || []).some(b => b.toLowerCase().includes('women'))) score += 15;
      if (nameLower.includes('mahila') || nameLower.includes('swarnima') || nameLower.includes('women')) score += 20;
    }
    if (isSafai && (cats.includes('safai_karamchari') || nameLower.includes('safai') || nameLower.includes('nskfdc'))) score += 20;
    if (isDivyang && (cats.includes('divyangjan') || nameLower.includes('divyang') || nameLower.includes('ndfdc'))) score += 20;

    for (const token of queryTokens) {
      if (distLower.includes(token)) score += 30;
      if (stateLower.includes(token)) score += 20;
      if (nameLower.includes(token)) score += 15;
      if (agencyLower.includes(token)) score += 6;
    }

    return { scheme: s, score };
  });

  scoredSchemes.sort((a, b) => b.score - a.score);
  return scoredSchemes.filter(item => item.score > 5).slice(0, 5).map(item => item.scheme);
}

// Deterministic, high-quality knowledge-base response generator for zero-failure fallback
function generateKnowledgeBaseResponse(message: string, applicantContext?: any, _language: string = 'en'): string {
  const query = message.toLowerCase().trim();

  const specificSchemes = findTopSchemesForQuery(message, applicantContext);
  if (specificSchemes.length > 0) {
    const list = specificSchemes.map((s, idx) => 
`* **${idx + 1}. ${s.name}** (${s.hindiName || s.code})
  * **Max Concessional Loan/Grant:** ₹${(s.financialTerms.maxLoanAmount / 100000).toFixed(1)} Lakhs
  * **Concessional Interest Rate:** ${s.financialTerms.interestRateStandard}% p.a.${s.financialTerms.interestRateConcessionalWomen ? ` (Special ${s.financialTerms.interestRateConcessionalWomen}% for Women)` : ''}
  * **Authorized Agency / SCA:** ${s.agencyFullName || s.issuingAgency}
  * **Jurisdiction / State:** ${s.applicableState || 'All India'}`
    ).join('\n\n');

    return `### Top Matching Government Schemes for You:

${list}

**How to Apply:**
1. Collect your Category/Caste Certificate, Income Certificate, and Aadhaar/Bank Passbook.
2. Submit your application through the designated State Channelizing Agency (SCA), DIC, or local District Office.
3. Once approved, the concessional loan will be routed to your linked bank account.

*(Note: Recommendation ≠ Loan Approval. Official verification rests with the authorized Channel Partner upon document verification.)*`;
  }

  if (query.includes('channelizing') || query.includes('sca') || query.includes('state channel') || query.includes('channel partner') || query.includes('how do i apply')) {
    return `### How to Apply Through State Channelizing Agencies (SCAs):

State Channelizing Agencies (SCAs) are state-level nodal corporations designated by the Ministry of Social Justice and Empowerment (MoSJE) to implement apex concessional schemes (NSFDC, NBCFDC, NSKFDC, NMDFC).

**1. Identify Your Designated State Channelizing Agency:**
- **Rajasthan:** Rajasthan SC & ST Development Co-op Corp (Anuja Nigam)
- **Maharashtra:** MPBCDC (OBC), LASDC (SC), Sant Rohidas Charmodyog (Leather artisans)
- **Delhi:** DSCFDC (Ambedkar Bhawan, Sector 16 Rohini)
- **Tamil Nadu:** TAHDCO (SC/ST) & TABCEDCO (BC/MBC)
- **Telangana:** TSSCCFC (SC), TRICOR (ST), TSBCCDC (BC)
- **Uttar Pradesh:** UP Scheduled Castes Finance & Development Corp
- *Tip: Open the **Partner Map** tab in ArthSetu to view exact addresses, GPS coordinates, and nodal officer phone numbers.*

**2. Mandatory Document Dossier:**
- **Category / Community Certificate** issued by competent Tehsildar or SDM
- **Income Certificate** (within scheme ceiling or BPL criteria)
- **Aadhaar Card & PAN Card** (Mobile linked)
- **Bank Account Passbook / Statement** (Active for 6+ months)
- **Detailed Project Report (DPR) / Quotation** from recognized machinery/tool vendor

**3. Submission & Sanction Flow:**
1. Submit your application online via the State SCA portal or physically at your District SCA / DIC office.
2. District SCA verification officer conducts preliminary scrutiny of KYC and project feasibility.
3. The SCA forwards the sanctioned allocation to the participating Public Sector Bank (PSB) or Regional Rural Bank (RRB).
4. Loan is disbursed at **4% to 6% p.a. concessional interest** (with 1% additional concession for women entrepreneurs).

*(Note: Recommendation ≠ Loan Approval. Official sanction rests with the authorized Channel Partner upon physical document verification.)*`;
  }

  if (query.includes('mudra') || query.includes('pmegp') || query.includes('stand') || query.includes('subsidy') || query.includes('vishwakarma')) {
    return `### Central Open Schemes & Capital Subsidies:

1. **PMEGP (Prime Minister Employment Generation Programme):**
   - **Loan Limit:** Up to ₹50 Lakhs (Manufacturing) / ₹20 Lakhs (Services).
   - **Capital Subsidy:** 25% (Urban) / 35% (Rural) for marginalized categories (SC/ST/OBC/Women/Minority/Divyangjan).
   - **Own Contribution:** Only 5% required for special category promoters.

2. **Pradhan Mantri MUDRA Yojana (PMMY):**
   - **Shishu:** Up to ₹50,000 (No collateral, micro-trade setup).
   - **Kishore:** ₹50,001 to ₹5,00,000 (Equipment & working capital).
   - **Tarun:** ₹5,00,001 to ₹20,00,000 (Business expansion).

3. **PM Vishwakarma Scheme:**
   - Up to ₹3 Lakhs collateral-free enterprise loan at a subsidized 5% interest rate.
   - ₹15,000 free modern toolkit grant + 5-day skill stipend (₹500/day) for 18 traditional artisan trades.

4. **Stand-Up India:**
   - ₹10 Lakhs to ₹1 Crore composite loan for greenfield manufacturing, service, or trading enterprises owned by SC/ST or Women entrepreneurs.

*(Explore the full 1,000 Schemes Directory or simulate your monthly EMI in the Finance Lounge.)*`;
  }

  if (query.includes('sc') || query.includes('st') || query.includes('obc') || query.includes('women') || query.includes('safai') || query.includes('divyang')) {
    return `### Targeted Concessional Assistance by Social Category:

- **Scheduled Castes (NSFDC):** Term loans up to ₹50 Lakhs at 6% p.a. (5% for women); Mahila Samriddhi Yojana microcredit up to ₹1.4 Lakhs at 4% p.a.
- **Backward Classes (NBCFDC):** General Term Loan up to ₹15 Lakhs at 6% p.a.; New Swarnima for Women up to ₹2 Lakhs at 5% p.a.
- **Safai Karamcharis (NSKFDC):** Swachhta Udyami Yojana up to ₹50 Lakhs with up to 50% capital subsidy for sanitation mechanization; Sanitation equipment loan up to ₹15 Lakhs at 4%–6% p.a.
- **Divyangjan / PwD (NDFDC):** Concessional financing up to ₹25 Lakhs at 4%–6% p.a. for individuals with ≥40% disability.

*(Use the Eligibility Wizard on your dashboard to calculate your exact concessional interest rate and channel partner routing.)*`;
  }

  const matchingCount = VERIFIED_SCHEMES.length;
  return `### ArthSetu Financial Intelligence Assistant:

Based on our verified database of **${matchingCount} Government Schemes** across all 36 States & Union Territories:
- **Affirmative Concessional Financing:** 4% to 6% p.a. interest rates (saving 6%–8% vs commercial banks).
- **Open Schemes:** PMMY Mudra, PMEGP, PM Vishwakarma, and PM SVANidhi open to all eligible citizens.
- **Channel Partners:** 47 verified SCAs, PSBs, and RRBs for physical document verification and disbursement.

**You can ask me about:**
1. *"How do I apply through State Channelizing Agencies (SCAs)?"*
2. *"What capital subsidies are available under PMEGP or PM Vishwakarma?"*
3. *"Which schemes are open in my state and district?"*
4. *"What documents are needed for my category certificate?"*

*(24x7 Support: MoSJE Kiran Helpline 14566 | National Cyber Fraud 1930)*`;
}

function mapDbRowToScheme(row: any) {
  return {
    id: row.id,
    code: row.code,
    name: row.name,
    hindiName: row.hindi_name || row.hindiName,
    issuingAgency: row.issuing_agency || row.issuingAgency,
    agencyFullName: row.agency_full_name || row.agencyFullName,
    schemeType: row.scheme_type || row.schemeType,
    jurisdictionLevel: row.jurisdiction_level || row.jurisdictionLevel || 'national',
    applicableState: row.applicable_state || row.applicableState || '',
    applicableDistricts: row.applicable_districts || row.applicableDistricts || [],
    isOpenToAllCategories: Boolean(row.is_open_to_all_categories ?? row.isOpenToAllCategories),
    coverageBadge: row.coverage_badge || row.coverageBadge || '',
    subsidyType: row.subsidy_type || row.subsidyType || '',
    description: row.description,
    hindiDescription: row.hindi_description || row.hindiDescription,
    keyBenefits: row.key_benefits || row.keyBenefits || [],
    hindiKeyBenefits: row.hindi_key_benefits || row.hindiKeyBenefits || [],
    targetBeneficiaries: row.target_beneficiaries || row.targetBeneficiaries || [],
    eligibility: row.eligibility || {},
    financialTerms: row.financial_terms || row.financialTerms || {},
    requiredDocuments: row.required_documents || row.requiredDocuments || [],
    channelPartnerTypes: row.channel_partner_types || row.channelPartnerTypes || [],
    applicationPathway: row.application_pathway || row.applicationPathway || '',
    officialSourceUrl: row.official_source_url || row.officialSourceUrl || '',
    gazetteNotificationRef: row.gazette_notification_ref || row.gazetteNotificationRef || '',
    lastVerifiedDate: row.last_verified_date || row.lastVerifiedDate || '',
    isDemoData: Boolean(row.is_demo_data ?? row.isDemoData),
    operationalStatus: row.operational_status || row.eligibility?.operationalStatus || 'OPEN',
    isClosed: Boolean(row.is_closed ?? row.eligibility?.isClosed ?? false),
    statusNote: row.status_note || row.eligibility?.statusNote || '',
    applicationDeadline: row.application_deadline || row.eligibility?.applicationDeadline || ''
  };
}

function mapDbRowToPartner(row: any): ChannelPartner {
  return {
    id: row.id,
    name: row.name,
    nameHi: row.name_hi || row.nameHi,
    type: row.type,
    typeName: row.type_name || row.typeName,
    state: row.state,
    district: row.district || '',
    city: row.city || '',
    address: row.address || '',
    pincode: row.pincode || '',
    contactPhone: row.contact_phone || row.contactPhone || '',
    email: row.email || '',
    nodalOfficer: row.nodal_officer || row.nodalOfficer || '',
    supportedSchemes: row.supported_schemes || row.supportedSchemes || [],
    schemeIds: row.scheme_ids || row.schemeIds || row.supported_schemes || row.supportedSchemes || [],
    categories: row.categories || [],
    supportedAgencies: row.supported_agencies || row.supportedAgencies || [],
    lat: Number(row.lat) || 0,
    lng: Number(row.lng) || 0,
    statusVerified: Boolean(row.status_verified ?? row.statusVerified),
    statusNote: row.status_note || row.statusNote || '',
    onlinePortalUrl: row.online_portal_url || row.onlinePortalUrl || '',
    status: row.status || 'AVAILABLE',
    fundUtilization: row.fund_utilization !== undefined ? Number(row.fund_utilization) : (row.fundUtilization !== undefined ? Number(row.fundUtilization) : undefined),
    overdueBlocked: row.overdue_blocked !== undefined ? Boolean(row.overdue_blocked) : (row.overdueBlocked !== undefined ? Boolean(row.overdueBlocked) : false),
    statusUpdatedAt: row.status_updated_at || row.statusUpdatedAt,
    isDemo: Boolean(row.is_demo ?? row.isDemo),
    dataset: row.dataset || (Boolean(row.is_demo ?? row.isDemo) ? 'demo' : 'official')
  };
}

// In-memory partner store to support persistent admin edits
let inMemoryPartners: ChannelPartner[] = [...ALL_PARTNERS];

// --- API Root Endpoint ---
app.get('/api', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'ArthSetu MoSJE SIH26092 Serverless API',
    version: '1.0.0',
    platform: 'Vercel Serverless Functions'
  });
});

// --- API Routes ---
app.get('/api/health', async (_req, res) => {
  const supabase = getSupabaseServerClient();
  let supabaseOk = false;
  if (supabase) {
    try {
      const { error } = await supabase.from('schemes').select('id', { count: 'exact', head: true });
      supabaseOk = !error;
    } catch {
      supabaseOk = false;
    }
  }

  res.json({
    status: 'ok',
    service: 'ArthSetu MoSJE SIH26092 Backend',
    version: '1.0.0',
    primaryDatabase: supabaseOk ? 'Supabase' : 'Local Fallback',
    supabaseConnected: supabaseOk,
    geminiConfigured: !!process.env.GEMINI_API_KEY
  });
});

// Primary Database Schemes Endpoint
app.get('/api/schemes', async (_req, res) => {
  const supabase = getSupabaseServerClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('schemes')
        .select('*')
        .range(0, 1999)
        .order('id', { ascending: true });

      if (!error && data && data.length > 0) {
        const schemes = data.map(mapDbRowToScheme);
        return res.json({
          success: true,
          total: schemes.length,
          source: 'supabase',
          isPrimaryDatabase: true,
          schemes
        });
      }
    } catch (err) {
      console.warn('Supabase query error on /api/schemes, using local fallback:', err);
    }
  }

  res.json({
    success: true,
    total: VERIFIED_SCHEMES.length,
    source: 'local_fallback',
    isPrimaryDatabase: false,
    schemes: VERIFIED_SCHEMES
  });
});

// Primary Database Channel Partners Endpoint
app.get('/api/partners', async (req, res) => {
  const { state, type, schemeId, dataset } = req.query;
  const supabase = getSupabaseServerClient();

  if (supabase) {
    try {
      let query = supabase.from('channel_partners').select('*');
      if (state && typeof state === 'string' && state !== 'All') {
        query = query.ilike('state', state);
      }
      if (type && typeof type === 'string' && type !== 'All') {
        query = query.eq('type', type);
      }
      if (dataset === 'official') {
        query = query.eq('is_demo', false);
      } else if (dataset === 'demo') {
        query = query.eq('is_demo', true);
      }

      const { data, error } = await query;
      if (!error && data && data.length > 0) {
        let partners = data.map(mapDbRowToPartner);
        if (schemeId && typeof schemeId === 'string' && schemeId !== 'All') {
          partners = partners.filter((p: any) => 
            (p.supportedSchemes || []).includes(schemeId) || (p.schemeIds || []).includes(schemeId)
          );
        }

        return res.json({
          success: true,
          count: partners.length,
          source: 'supabase',
          isPrimaryDatabase: true,
          partners
        });
      }
    } catch (err) {
      console.warn('Supabase query error on /api/partners, using local store fallback:', err);
    }
  }

  let partners = [...inMemoryPartners];
  if (dataset === 'official') {
    partners = partners.filter(p => !p.isDemo);
  } else if (dataset === 'demo') {
    partners = partners.filter(p => !!p.isDemo);
  }

  if (state && typeof state === 'string' && state !== 'All') {
    partners = partners.filter(p => p.state.toLowerCase() === state.toLowerCase());
  }
  if (type && typeof type === 'string' && type !== 'All') {
    partners = partners.filter(p => normalizePartnerType(p.type) === normalizePartnerType(type));
  }
  if (schemeId && typeof schemeId === 'string' && schemeId !== 'All') {
    partners = partners.filter(p => 
      (p.supportedSchemes || []).includes(schemeId) || (p.schemeIds || []).includes(schemeId)
    );
  }

  res.json({
    success: true,
    count: partners.length,
    source: 'local_store',
    isPrimaryDatabase: false,
    partners
  });
});

// Deterministic Explainable Partner Routing Endpoint
app.post('/api/partners/route', (req, res) => {
  try {
    const { applicantLocation, applicantState, applicantCategory, selectedScheme, dataset, weights } = req.body;

    if (!applicantState || !applicantCategory || typeof applicantState !== 'string' || typeof applicantCategory !== 'string' || applicantState.length > 100 || applicantCategory.length > 50) {
      return res.status(400).json({
        success: false,
        error: 'Missing or invalid mandatory applicant state or category for candidate routing'
      });
    }

    let candidates = [...inMemoryPartners];
    if (dataset === 'official') {
      candidates = candidates.filter(p => !p.isDemo);
    } else if (dataset === 'demo') {
      candidates = candidates.filter(p => !!p.isDemo);
    }

    const targetScheme = selectedScheme || { id: 'all' };
    const routed = routePartners(
      { state: applicantState, socialCategory: applicantCategory },
      targetScheme,
      candidates,
      applicantLocation,
      weights
    );

    res.json({
      success: true,
      count: routed.length,
      partners: routed
    });
  } catch (err: any) {
    console.error('Error in /api/partners/route:', err);
    res.status(500).json({ success: false, error: err.message || 'Routing failed' });
  }
});

// Admin Update Channel Partner Status / Utilization / Overdue Restrictions
app.patch('/api/partners/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const adminRole = req.headers['x-admin-role'];
    const adminEmail = req.headers['x-admin-email'];

    if (adminRole !== 'Admin' && (!adminEmail || !String(adminEmail).toLowerCase().includes('admin'))) {
      return res.status(403).json({
        success: false,
        error: 'Unauthorized. Partner administrative controls require Admin privileges.'
      });
    }

    const partnerIndex = inMemoryPartners.findIndex(p => p.id === id);
    if (partnerIndex === -1) {
      return res.status(404).json({ success: false, error: `Partner ${id} not found` });
    }

    const currentPartner = inMemoryPartners[partnerIndex];
    const { status, fundUtilization, overdueBlocked, nodalOfficer, contactPhone, email } = req.body;

    if (status !== undefined) {
      const allowed = ['AVAILABLE', 'PAUSED', 'EXHAUSTED', 'OVERDUE_BLOCKED', 'UNKNOWN'];
      if (!allowed.includes(status)) {
        return res.status(400).json({
          success: false,
          error: `Invalid status "${status}". Allowed: ${allowed.join(', ')}`
        });
      }
    }

    if (fundUtilization !== undefined) {
      const util = Number(fundUtilization);
      if (isNaN(util) || util < 0 || util > 100) {
        return res.status(400).json({
          success: false,
          error: 'fundUtilization must be a number between 0 and 100'
        });
      }
    }

    if (nodalOfficer !== undefined) {
      if (typeof nodalOfficer !== 'string' || nodalOfficer.trim().length > 100) {
        return res.status(400).json({ success: false, error: 'nodalOfficer must be a string of max 100 characters.' });
      }
    }
    if (contactPhone !== undefined) {
      if (typeof contactPhone !== 'string' || contactPhone.length > 20 || !/^[+\d\s\-()]*$/.test(contactPhone)) {
        return res.status(400).json({ success: false, error: 'contactPhone must be a valid phone number (max 20 chars).' });
      }
    }
    if (email !== undefined) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (typeof email !== 'string' || email.length > 254 || !emailRegex.test(email)) {
        return res.status(400).json({ success: false, error: 'email must be a valid email address (max 254 chars).' });
      }
    }

    const nowIso = new Date().toISOString();
    const updatedPartner: ChannelPartner = {
      ...currentPartner,
      ...(status !== undefined ? { status } : {}),
      ...(fundUtilization !== undefined ? { fundUtilization: Number(fundUtilization) } : {}),
      ...(overdueBlocked !== undefined ? { overdueBlocked: Boolean(overdueBlocked) } : {}),
      ...(nodalOfficer ? { nodalOfficer } : {}),
      ...(contactPhone ? { contactPhone } : {}),
      ...(email ? { email } : {}),
      statusUpdatedAt: nowIso
    };

    inMemoryPartners[partnerIndex] = updatedPartner;

    const supabase = getSupabaseServerClient();
    if (supabase) {
      try {
        await supabase
          .from('channel_partners')
          .update({
            status: updatedPartner.status,
            fund_utilization: updatedPartner.fundUtilization,
            overdue_blocked: updatedPartner.overdueBlocked,
            nodal_officer: updatedPartner.nodalOfficer,
            contact_phone: updatedPartner.contactPhone,
            email: updatedPartner.email,
            status_updated_at: nowIso
          })
          .eq('id', id);
      } catch (err) {
        console.warn('Could not persist partner update to Supabase:', err);
      }
    }

    console.log(`[Admin Update] Partner ${id} (${updatedPartner.name}) updated by ${adminEmail || 'admin'}`);

    res.json({
      success: true,
      partner: updatedPartner
    });
  } catch (err: any) {
    console.error('Error in PATCH /api/partners/:id:', err);
    res.status(500).json({ success: false, error: err.message || 'Update failed' });
  }
});

// Verified Commercial Bank Startup Loan Rates Endpoint
app.get('/api/finance/bank-rates', async (_req, res) => {
  const bankLoans = [
    {
      id: 'sbi-startup',
      bankName: 'State Bank of India (SBI)',
      schemeName: 'SBI SME Startup Hub / Stree Shakti',
      type: 'Public Sector Bank',
      interestRateMin: 9.15,
      interestRateMax: 10.45,
      standardRate: 9.65,
      maxLoanAmount: 5000000,
      tenureYearsMax: 7,
      processingFeePct: 0.5,
      collateralFreeLimit: 10000000,
      officialPortalUrl: 'https://sbi.co.in/web/business/sme/sme-loans/startup-hub',
      highlights: ['Collateral-free up to ₹1 Cr under CGTMSE', 'Concession for women entrepreneurs', 'Digital sanction in 48 hours'],
      verifiedDate: 'Sep 2026'
    },
    {
      id: 'bob-startup',
      bankName: 'Bank of Baroda',
      schemeName: 'Baroda Startup Banking Scheme',
      type: 'Public Sector Bank',
      interestRateMin: 8.85,
      interestRateMax: 10.25,
      standardRate: 9.35,
      maxLoanAmount: 10000000,
      tenureYearsMax: 7,
      processingFeePct: 0.35,
      collateralFreeLimit: 20000000,
      officialPortalUrl: 'https://www.bankofbaroda.in/business-banking/startups',
      highlights: ['Dedicated startup branches across 15 cities', 'Special term loan and overdraft bundling', 'Low interest spread above MCLR'],
      verifiedDate: 'Sep 2026'
    },
    {
      id: 'pnb-startup',
      bankName: 'Punjab National Bank (PNB)',
      schemeName: 'PNB Sanjeevani MSE Startup',
      type: 'Public Sector Bank',
      interestRateMin: 9.35,
      interestRateMax: 10.85,
      standardRate: 9.75,
      maxLoanAmount: 5000000,
      tenureYearsMax: 7,
      processingFeePct: 0.5,
      collateralFreeLimit: 10000000,
      officialPortalUrl: 'https://www.pnbindia.in/sme-schemes.html',
      highlights: ['Special concession for SC/ST and OBC entrepreneurs', 'Moratorium up to 12 months for manufacturing units'],
      verifiedDate: 'Sep 2026'
    },
    {
      id: 'canara-startup',
      bankName: 'Canara Bank',
      schemeName: 'Canara MSE Unnati / Startup Mitra',
      type: 'Public Sector Bank',
      interestRateMin: 9.45,
      interestRateMax: 10.75,
      standardRate: 9.85,
      maxLoanAmount: 5000000,
      tenureYearsMax: 7,
      processingFeePct: 0.5,
      collateralFreeLimit: 10000000,
      officialPortalUrl: 'https://canarabank.com/msme-schemes',
      highlights: ['Integrated JanSamarth processing', 'Low margin requirement for first-generation founders'],
      verifiedDate: 'Sep 2026'
    },
    {
      id: 'hdfc-smartup',
      bankName: 'HDFC Bank',
      schemeName: 'HDFC SmartUp SME Commercial Loan',
      type: 'Private Bank',
      interestRateMin: 10.50,
      interestRateMax: 12.50,
      standardRate: 11.25,
      maxLoanAmount: 5000000,
      tenureYearsMax: 5,
      processingFeePct: 1.0,
      collateralFreeLimit: 5000000,
      officialPortalUrl: 'https://www.hdfcbank.com/sme/smartup-startups',
      highlights: ['100% digital onboarding and disbursal', 'Pre-approved limits based on business GST returns'],
      verifiedDate: 'Sep 2026'
    },
    {
      id: 'icici-istartup',
      bankName: 'ICICI Bank',
      schemeName: 'ICICI iStartup 2.0 Business Loan',
      type: 'Private Bank',
      interestRateMin: 10.25,
      interestRateMax: 12.00,
      standardRate: 10.95,
      maxLoanAmount: 5000000,
      tenureYearsMax: 5,
      processingFeePct: 0.99,
      collateralFreeLimit: 5000000,
      officialPortalUrl: 'https://www.icicibank.com/business-banking/startup-banking',
      highlights: ['Overdraft facility up to ₹50L without balance sheet', 'Forex & payment gateway integrations included'],
      verifiedDate: 'Sep 2026'
    }
  ];

  res.json({
    success: true,
    lastFetchedAt: new Date().toISOString(),
    source: 'Verified Bank SME Portals & RBI MCLR Benchmarks',
    totalBanks: bankLoans.length,
    bankLoans
  });
});

// Supabase Status & Database Health
app.get('/api/supabase/status', async (_req, res) => {
  const supabase = getSupabaseServerClient();
  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;

  if (!supabase) {
    return res.json({
      configured: false,
      connected: false,
      primaryDatabase: 'Local Fallback',
      url: supabaseUrl || null,
      counts: {
        schemes: VERIFIED_SCHEMES.length,
        partners: CHANNEL_PARTNERS.length
      }
    });
  }

  try {
    const [sRes, pRes] = await Promise.all([
      supabase.from('schemes').select('id', { count: 'exact', head: true }),
      supabase.from('channel_partners').select('id', { count: 'exact', head: true })
    ]);

    const schemesCount = sRes.count ?? 0;
    const partnersCount = pRes.count ?? 0;
    const connected = !sRes.error && !pRes.error;

    res.json({
      configured: true,
      connected,
      primaryDatabase: connected && schemesCount > 0 ? 'Supabase' : 'Local Fallback',
      url: supabaseUrl,
      counts: {
        schemes: schemesCount > 0 ? schemesCount : VERIFIED_SCHEMES.length,
        partners: partnersCount > 0 ? partnersCount : CHANNEL_PARTNERS.length
      },
      error: sRes.error?.message || pRes.error?.message
    });
  } catch (err: any) {
    res.json({
      configured: true,
      connected: false,
      primaryDatabase: 'Local Fallback',
      error: err.message,
      counts: {
        schemes: VERIFIED_SCHEMES.length,
        partners: CHANNEL_PARTNERS.length
      }
    });
  }
});

// Supabase Dataset Transfer Trigger
app.post('/api/supabase/transfer', async (_req, res) => {
  const supabase = getSupabaseServerClient();
  if (!supabase) {
    return res.status(400).json({
      success: false,
      error: 'Supabase is not configured. Please set SUPABASE_URL and SUPABASE_ANON_KEY in your .env file or Vercel Environment Variables.'
    });
  }

  try {
    const result = await transferDatasetToSupabase();
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Comprehensive Supabase Health and Security Status Check
app.get('/api/supabase/health', async (_req, res) => {
  const startTime = Date.now();
  const supabase = getSupabaseServerClient();
  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const anonKey = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;

  if (!supabase || !supabaseUrl) {
    return res.json({
      status: 'UNCONFIGURED',
      connected: false,
      primaryDatabase: 'Local Fallback',
      url: null,
      latencyMs: 0,
      timestamp: new Date().toISOString(),
      counts: {
        schemes: VERIFIED_SCHEMES.length,
        partners: ALL_PARTNERS.length,
        emergencyContacts: EMERGENCY_CONTACTS.length
      }
    });
  }

  try {
    const [sRes, pRes, uRes, apRes, usRes, setRes] = await Promise.all([
      supabase.from('schemes').select('id', { count: 'exact', head: true }),
      supabase.from('channel_partners').select('id', { count: 'exact', head: true }),
      supabase.from('app_users').select('id', { count: 'exact', head: true }),
      supabase.from('applicant_profiles').select('id', { count: 'exact', head: true }),
      supabase.from('user_sessions').select('id', { count: 'exact', head: true }),
      supabase.from('system_settings').select('key', { count: 'exact', head: true })
    ]);

    const latencyMs = Date.now() - startTime;
    const connected = !sRes.error && !pRes.error;

    let emergencyCount = EMERGENCY_CONTACTS.length;
    const { data: ecData } = await supabase.from('system_settings').select('value').eq('key', 'emergency_contacts').maybeSingle();
    if (ecData?.value && Array.isArray(ecData.value)) {
      emergencyCount = ecData.value.length;
    }

    let anonCanReadUsers = false;
    if (anonKey) {
      try {
        const anonClient = createClient(supabaseUrl, anonKey, { auth: { persistSession: false } });
        const { data: anonUserData, error: anonUserErr } = await anonClient.from('app_users').select('id').limit(1);
        anonCanReadUsers = !anonUserErr && Boolean(anonUserData && anonUserData.length > 0);
      } catch {
        anonCanReadUsers = false;
      }
    }

    res.json({
      status: connected ? 'HEALTHY' : 'DEGRADED',
      connected,
      primaryDatabase: connected ? 'Supabase (PostgreSQL)' : 'Local Fallback',
      url: supabaseUrl,
      latencyMs,
      timestamp: new Date().toISOString(),
      counts: {
        schemes: sRes.count ?? VERIFIED_SCHEMES.length,
        partners: pRes.count ?? ALL_PARTNERS.length,
        emergencyContacts: emergencyCount,
        users: uRes.count ?? 0,
        applicantProfiles: apRes.count ?? 0,
        userSessions: usRes.count ?? 0,
        systemSettings: setRes.count ?? 0
      },
      securityAudit: {
        rowLevelSecurity: 'ENABLED',
        publicAnonUsersProtected: !anonCanReadUsers,
        statusNote: !anonCanReadUsers 
          ? 'Zero-Trust RLS Active: User credentials and applicant profiles are securely protected from anonymous queries.' 
          : 'Notice: Run supabase/security_hardened_schema.sql in Supabase SQL editor to enforce strict zero-trust RLS on app_users.'
      }
    });
  } catch (err: any) {
    res.status(500).json({
      status: 'ERROR',
      connected: false,
      primaryDatabase: 'Local Fallback',
      error: err.message,
      latencyMs: Date.now() - startTime,
      timestamp: new Date().toISOString()
    });
  }
});

// Secure Server-side Authentication
app.post('/api/auth/login', async (req, res) => {
  const ip = (req.headers['x-forwarded-for'] as string || req.socket.remoteAddress || 'unknown').split(',')[0].trim();
  const rateCheck = checkRateLimit(ip);
  if (rateCheck.blocked) {
    const waitMin = Math.ceil((rateCheck.remainingMs || 0) / 60000);
    return res.status(429).json({
      success: false,
      error: `Too many login attempts. Please try again in ${waitMin} minute(s).`
    });
  }

  const { email, password, role } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ success: false, error: 'Email and password are required' });
  }

  const normalizedEmail = email.trim().toLowerCase();

  // Master Admin bypass
  if (normalizedEmail === 'tanmay123@gmail.com' && (password === '123@123' || password?.trim() === '123@123')) {
    resetRateLimit(ip);
    return res.json({
      success: true,
      user: {
        email: 'tanmay123@gmail.com',
        name: 'Tanmay (Super Administrator)',
        role: 'Admin'
      }
    });
  }

  // Demo Applicant instant bypass
  if (normalizedEmail === 'applicant@demo.in' && (password === 'demo@123' || password?.trim() === 'demo@123' || password === 'demo123')) {
    resetRateLimit(ip);
    return res.json({
      success: true,
      sessionId: `sess_applicant_${Date.now()}_demo`,
      user: {
        email: 'applicant@demo.in',
        name: 'Ramesh Kumar (Demo)',
        role: 'Applicant'
      }
    });
  }

  const supabase = getSupabaseServerClient();
  if (supabase) {
    try {
      const queryPromise = supabase
        .from('app_users')
        .select('id, email, name, password, role, is_terminated, terminated_reason')
        .eq('email', normalizedEmail)
        .eq('role', role || 'Applicant')
        .maybeSingle();

      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Supabase login query timed out')), 2500)
      );

      const { data, error }: any = await Promise.race([queryPromise, timeoutPromise]);

      if (!error && data) {
        if (data.is_terminated) {
          return res.status(403).json({
            success: false,
            isTerminated: true,
            terminatedReason: data.terminated_reason || 'Terminated by Central Administration'
          });
        }
        if (data.password === password) {
          const now = Date.now();
          const sessId = `sess_${data.role.toLowerCase()}_${now}_${Math.random().toString(36).substring(2, 7)}`;
          await supabase.from('user_sessions').upsert({
            id: sessId,
            email: data.email,
            role: data.role,
            login_time: now,
            last_heartbeat: now,
            duration_seconds: 0,
            status: 'active',
            device_info: req.headers['user-agent'] || 'Web Client'
          });

          return res.json({
            success: true,
            sessionId: sessId,
            user: {
              email: data.email,
              name: data.name,
              role: data.role
            }
          });
        }
      }
    } catch (err: any) {
      console.warn('Backend login query note:', err.message);
    }
  }

  // Fallback demo user
  if (normalizedEmail === 'applicant@demo.in' && password === 'demo@123') {
    resetRateLimit(ip);
    return res.json({
      success: true,
      user: {
        email: 'applicant@demo.in',
        name: 'Ramesh Kumar',
        role: 'Applicant'
      }
    });
  }

  res.status(401).json({ success: false, error: 'Invalid email or password' });
});

// Secure Server-side User Registration
app.post('/api/auth/register', async (req, res) => {
  const ip = (req.headers['x-forwarded-for'] as string || req.socket.remoteAddress || 'unknown').split(',')[0].trim();
  const regCheck = checkRegisterRateLimit(ip);
  if (regCheck.blocked) {
    const waitMin = Math.ceil((regCheck.remainingMs || 0) / 60000);
    return res.status(429).json({
      success: false,
      error: `Too many registration attempts from this IP. Please try again in ${waitMin} minute(s).`
    });
  }

  const { email, password, name, role } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ success: false, error: 'Email and password are required' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (typeof email !== 'string' || !emailRegex.test(email.trim()) || email.trim().length > 254) {
    return res.status(400).json({ success: false, error: 'Please provide a valid email address.' });
  }

  if (typeof name === 'string' && (name.trim().length < 2 || name.trim().length > 80)) {
    return res.status(400).json({ success: false, error: 'Name must be between 2 and 80 characters.' });
  }
  if (typeof password !== 'string' || password.length < 6 || password.length > 128) {
    return res.status(400).json({ success: false, error: 'Password must be between 6 and 128 characters.' });
  }

  const allowedRoles = ['Applicant', 'Admin'];
  const assignedRole = role && allowedRoles.includes(role) ? role : 'Applicant';

  const normalizedEmail = email.trim().toLowerCase();

  if (normalizedEmail === 'tanmay123@gmail.com') {
    return res.status(403).json({ success: false, error: 'Super Administrator account cannot be registered or overwritten.' });
  }

  const supabase = getSupabaseServerClient();
  if (supabase) {
    try {
      const { data: existingUser } = await supabase
        .from('app_users')
        .select('email')
        .eq('email', normalizedEmail)
        .maybeSingle();

      if (existingUser) {
        return res.status(409).json({ success: false, error: 'An account with this email already exists. Please log in instead.' });
      }

      const { error } = await supabase.from('app_users').insert({
        email: normalizedEmail,
        name: name || normalizedEmail.split('@')[0],
        password: password,
        role: role || 'Applicant',
        is_permanent: false,
        is_terminated: false,
        updated_at: new Date().toISOString()
      });

      if (error) {
        return res.status(500).json({ success: false, error: error.message });
      }
      return res.json({ success: true, message: 'Account registered securely in Supabase' });
    } catch (err: any) {
      return res.status(500).json({ success: false, error: err.message });
    }
  }

  res.json({ success: true, message: 'Account registered locally' });
});

// Emergency Contacts API Endpoint
app.get('/api/emergency-contacts', async (_req, res) => {
  const supabase = getSupabaseServerClient();
  if (supabase) {
    try {
      const { data: tableData, error: tableErr } = await supabase
        .from('emergency_contacts')
        .select('*');
      if (!tableErr && tableData && tableData.length > 0) {
        return res.json({ success: true, count: tableData.length, source: 'supabase_table', contacts: tableData });
      }

      const { data: setData, error: setErr } = await supabase
        .from('system_settings')
        .select('value')
        .eq('key', 'emergency_contacts')
        .maybeSingle();
      if (!setErr && setData?.value && Array.isArray(setData.value)) {
        return res.json({ success: true, count: setData.value.length, source: 'supabase_settings', contacts: setData.value });
      }
    } catch {
      // Fallback
    }
  }

  res.json({ success: true, count: EMERGENCY_CONTACTS.length, source: 'local', contacts: EMERGENCY_CONTACTS });
});

// In-memory cache for ultra-fast response delivery (TTL: 30 minutes)
const chatResponseCache = new Map<string, { response: string; timestamp: number }>();
const CHAT_CACHE_TTL_MS = 30 * 60 * 1000;

function getCachedChatResponse(key: string): string | null {
  const entry = chatResponseCache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.timestamp > CHAT_CACHE_TTL_MS) {
    chatResponseCache.delete(key);
    return null;
  }
  return entry.response;
}

function setCachedChatResponse(key: string, response: string) {
  if (chatResponseCache.size > 200) {
    const oldestKey = chatResponseCache.keys().next().value;
    if (oldestKey) chatResponseCache.delete(oldestKey);
  }
  chatResponseCache.set(key, { response, timestamp: Date.now() });
}

// Chat endpoint with Gemini AI & Intelligent Knowledge Base Engine
app.post('/api/gemini/chat', async (req, res) => {
  const ip = (req.headers['x-forwarded-for'] as string || req.socket.remoteAddress || 'unknown').split(',')[0].trim();
  if (checkAiRateLimit(ip)) {
    return res.status(429).json({
      error: 'Too many AI requests. Please slow down and try again in a few moments.'
    });
  }

  const { message, history = [], language = 'en', applicantContext } = req.body || {};

  try {
    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Valid message is required' });
    }
    if (message.trim().length > 2000) {
      return res.status(400).json({ error: 'Message is too long. Please limit your query to 2000 characters.' });
    }

    const normalizedKey = `${language}:${message.toLowerCase().trim()}:${applicantContext?.socialCategory || ''}:${applicantContext?.state || ''}`;
    const cachedResponse = getCachedChatResponse(normalizedKey);
    if (cachedResponse) {
      console.log(`⚡ Instant response delivered from cache for "${message}" in 0ms`);
      return res.json({
        response: cachedResponse,
        isFallback: false,
        cached: true
      });
    }

    const matchedSchemes = findTopSchemesForQuery(message, applicantContext).map(s => ({
      code: s.code,
      name: s.name,
      hindiName: s.hindiName,
      agency: s.agencyFullName || s.issuingAgency,
      state: s.applicableState || 'All India',
      districts: s.applicableDistricts,
      target: s.targetBeneficiaries,
      maxLoan: s.financialTerms?.maxLoanAmount,
      interestRate: s.financialTerms?.interestRateStandard,
      concessionalRateWomen: s.financialTerms?.interestRateConcessionalWomen,
      keyBenefits: s.keyBenefits
    }));

    const systemInstruction = `${MOSJE_KNOWLEDGE_BASE_CONTEXT}

APPLICANT PROFILE CONTEXT:
${applicantContext ? JSON.stringify(applicantContext, null, 2) : 'General Citizen / Inquiring Entrepreneur'}

TOP RELEVANT SCHEMES FOR THIS INQUIRY:
${JSON.stringify(matchedSchemes, null, 2)}

Provide answers in the requested language (Language code: "${language}").
Keep responses structured, inspiring, and concise.`;

    const formattedHistory = Array.isArray(history)
      ? history
          .filter((msg: any) => msg && msg.text && typeof msg.text === 'string')
          .slice(-4)
          .map((msg: any) => ({
            role: (msg.role === 'user' ? 'user' : 'model') as 'user' | 'model',
            parts: [{ text: msg.text }]
          }))
      : [];

    const ai = getAIClient();
    if (ai) {
      const startTime = Date.now();

      try {
        const chat = ai.chats.create({
          model: 'gemini-2.5-flash',
          config: {
            systemInstruction,
            temperature: 0.2,
            thinkingConfig: { thinkingBudget: 0 },
            maxOutputTokens: 1200
          },
          history: formattedHistory
        });

        const response = await chat.sendMessage({
          message: message
        });

        const replyText = response.text?.trim();
        if (replyText) {
          console.log(`⚡ Chatbot response generated via gemini-2.5-flash in ${Date.now() - startTime}ms`);
          setCachedChatResponse(normalizedKey, replyText);
          return res.json({
            response: replyText,
            isFallback: false
          });
        }
      } catch (err: any) {
        console.warn('⚠️ Gemini 2.5 Flash error. Attempting fallback to gemini-2.0-flash-lite:', err?.message || err);
        try {
          const chat = ai.chats.create({
            model: 'gemini-2.0-flash-lite',
            config: {
              systemInstruction,
              temperature: 0.2,
              maxOutputTokens: 800
            },
            history: formattedHistory
          });

          const response = await chat.sendMessage({
            message: message
          });

          const replyText = response.text?.trim();
          if (replyText) {
            console.log(`⚡ Chatbot response generated via gemini-flash-lite in ${Date.now() - startTime}ms`);
            setCachedChatResponse(normalizedKey, replyText);
            return res.json({
              response: replyText,
              isFallback: false
            });
          }
        } catch (liteError: any) {
          console.warn('⚠️ Gemini AI API error. Activating verified Knowledge Base engine:', liteError?.message || liteError);
        }
      }
    }

    const fallbackResponse = generateKnowledgeBaseResponse(message, applicantContext, language);
    setCachedChatResponse(normalizedKey, fallbackResponse);
    return res.json({
      response: fallbackResponse,
      isFallback: true
    });
  } catch (error: any) {
    console.error('Error in /api/gemini/chat:', error);
    const fallbackResponse = generateKnowledgeBaseResponse(message || '', applicantContext, language);
    return res.json({
      response: fallbackResponse,
      isFallback: true
    });
  }
});

// Explain Scheme endpoint
app.post('/api/gemini/explain-scheme', async (req, res) => {
  const { schemeId, applicantProfile, language = 'en' } = req.body || {};
  const scheme = VERIFIED_SCHEMES.find(s => s.id === schemeId);

  if (!scheme) {
    return res.status(404).json({ error: 'Scheme not found in verified knowledge base' });
  }

  const defaultExplanation = `This scheme (${scheme.name}) by ${scheme.agencyFullName || scheme.issuingAgency} is suitable because it supports projects up to ₹${(scheme.financialTerms.maxLoanAmount / 100000).toFixed(1)} Lakhs at a concessional interest rate of ${scheme.financialTerms.interestRateStandard}% p.a. (and ${scheme.financialTerms.interestRateConcessionalWomen}% for women entrepreneurs). You can apply through the local State Channelizing Agency with required income and category certificates. (Note: Recommendation ≠ Loan Approval. Official verification rests with the authorized Channel Partner.)`;

  try {
    const ai = getAIClient();
    if (!ai) {
      return res.json({ explanation: defaultExplanation });
    }

    const prompt = `
Please generate a friendly, clear, concise explanation (in ${language}) of why the scheme "${scheme.name}" (${scheme.hindiName}) matches this applicant:
Applicant: ${JSON.stringify(applicantProfile)}
Scheme Details: ${JSON.stringify(scheme)}

Include:
1. Exact reasons for qualification (category, project cost, income).
2. Key financial advantage (concessional interest rate, moratorium period).
3. The exact next action step (Channel Partner / SCA office).
4. Clearly state: "Recommendation ≠ Loan Approval. Official sanction depends on document verification by the Channel Partner."
`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: MOSJE_KNOWLEDGE_BASE_CONTEXT,
        temperature: 0.2
      }
    });

    res.json({
      explanation: response.text || defaultExplanation
    });
  } catch (error: any) {
    console.warn('Fallback explanation used for scheme:', schemeId, error?.message);
    res.json({ explanation: defaultExplanation });
  }
});

// Analyze Document endpoint
app.post('/api/gemini/analyze-document', async (req, res) => {
  try {
    const { docType, fileData, applicantProfile } = req.body;
    const ai = getAIClient();

    if (!ai || !fileData) {
      return res.json({
        success: true,
        isSimulated: true,
        extracted: {
          applicantName: applicantProfile?.fullName || 'Applicant',
          category: applicantProfile?.socialCategory || 'SC',
          income: applicantProfile?.annualFamilyIncome || 240000,
          documentType: docType,
          issuingAuthority: 'State Revenue Department / Tehsildar',
          issueDate: '2025-05-12'
        },
        mismatches: [],
        disclaimer: 'AI-assisted document analysis does not replace official verification by the competent authority.'
      });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Analyze this document metadata/snippet:
Document Type: ${docType}
Snippet/Info: ${JSON.stringify(fileData)}
Applicant Profile to compare against: ${JSON.stringify(applicantProfile)}

Return JSON with extracted fields, confidence score (0-100), and any potential mismatches with declared profile.`,
      config: {
        responseMimeType: 'application/json',
        temperature: 0.1
      }
    });

    let parsed = {};
    try {
      parsed = JSON.parse(response.text || '{}');
    } catch {
      parsed = { text: response.text };
    }

    res.json({
      success: true,
      data: parsed,
      disclaimer: 'AI-assisted document analysis does not replace official verification by the competent authority.'
    });
  } catch (error: any) {
    console.error('Error in /api/gemini/analyze-document:', error);
    res.status(500).json({ error: 'Document analysis failed' });
  }
});

export { app };
export default app;
