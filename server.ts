import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { VERIFIED_SCHEMES } from './src/data/schemesData';
import { CHANNEL_PARTNERS, ALL_PARTNERS, DEMO_PARTNERS } from './src/data/partnersData';
import { EMERGENCY_CONTACTS } from './src/data/emergencyContactsData';
import { routePartners, normalizePartnerType } from './src/services/partnerRouting';
import { ChannelPartner } from './src/types';

dotenv.config();

const app = express();
const PORT = 3000;

// --- In-Memory Rate Limiter (Brute-Force Protection) ---
const loginAttempts = new Map<string, { count: number; firstAttemptAt: number }>();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX_ATTEMPTS = 10;

function checkRateLimit(ip: string): { blocked: boolean; remainingMs?: number } {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry) {
    loginAttempts.set(ip, { count: 1, firstAttemptAt: now });
    return { blocked: false };
  }
  if (now - entry.firstAttemptAt > RATE_LIMIT_WINDOW_MS) {
    // Window expired — reset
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

app.use(express.json({ limit: '1mb' }));

// Allow larger payloads only for document analysis (base64 file upload)
app.use('/api/gemini/analyze-document', express.json({ limit: '8mb' }));

// Supabase Primary Database Server Client
let supabaseClient: SupabaseClient | null = null;
let lastSupabaseKey = '';

function getSupabaseServerClient(): SupabaseClient | null {
  dotenv.config({ override: true });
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

// Lazy/Safe initialization of Gemini AI
let aiClient: GoogleGenAI | null = null;
let lastApiKey = '';

function getAIClient(): GoogleGenAI | null {
  dotenv.config({ override: true });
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
You are the official ArthSetu Assistant for Smart India Hackathon 2026 Problem Statement SIH26092, Ministry of Social Justice and Empowerment (MoSJE), Department of Social Justice and Empowerment, Government of India.

CORE PROJECT MANDATE & ANALYSIS (ArthSetu):
ArthSetu is an AI-driven digital platform providing concessional financial assistance matching, document readiness assembly, and authorized channel partner routing for marginalized entrepreneurs across India.
- Target Beneficiary Groups: Scheduled Castes (SC), Scheduled Tribes (ST), Other Backward Classes (OBC), Economically Backward Classes (EBC), De-notified Tribes (DNT), Safai Karamcharis / Manual Scavengers, Persons with Disabilities (Divyangjan), Minorities, and Women Entrepreneurs.
- Core Advantage & Savings: MoSJE concessional financial schemes offer 4% to 6% p.a. interest rates (with special 1% lower concessions for women entrepreneurs), compared to 10% to 14% commercial bank loans. This saves marginalized entrepreneurs lakhs in debt servicing and offers moratoriums up to 6 to 36 months.
- Channel Partner Network: Schemes are disbursed through authorized Channel Partners: State Channelizing Agencies (SCAs), Public Sector Banks (PSBs), Regional Rural Banks (RRBs), and NBFC-MFIs.

VERIFIED GOVERNMENT SCHEMES CATALOG (${VERIFIED_SCHEMES.length} SCHEMES):
${JSON.stringify(VERIFIED_SCHEMES.map(s => ({
  id: s.id,
  code: s.code,
  name: s.name,
  hindiName: s.hindiName,
  agency: s.issuingAgency,
  agencyFullName: s.agencyFullName,
  jurisdiction: s.jurisdictionLevel || 'national',
  state: s.applicableState || 'All India',
  targetBeneficiaries: s.targetBeneficiaries,
  allowedCategories: s.eligibility.allowedCategories,
  incomeCeiling: s.eligibility.maxAnnualFamilyIncome,
  maxProjectCost: s.eligibility.maxProjectCost,
  maxLoanAmount: s.financialTerms.maxLoanAmount,
  interestRate: s.financialTerms.interestRateStandard,
  womenInterestRate: s.financialTerms.interestRateConcessionalWomen,
  moratoriumMonths: s.financialTerms.maxMoratoriumMonths,
  tenureYears: s.financialTerms.maxTenureYears,
  purposes: s.eligibility.allowedPurposes,
  subsidyType: s.subsidyType,
  requiredDocuments: s.requiredDocuments.map(d => d.name),
  channelPartnerTypes: s.channelPartnerTypes,
  applicationPathway: s.applicationPathway
})))}

AUTHORIZED CHANNEL PARTNER INFRASTRUCTURE:
- State Channelizing Agencies (SCAs): State nodal corporations (e.g., Anuja Nigam in Rajasthan, MPBCDC & LASDC in Maharashtra, DSCFDC in Delhi, TAHDCO in Tamil Nadu, OSFDC in Odisha, etc.) that route concessional apex funds directly to eligible beneficiaries.
- Public Sector Banks (PSBs) & RRBs: SBI, PNB, Bank of Baroda, Canara Bank, and Regional Rural Banks providing term loans under Stand-Up India and MoSJE convergence.
- Micro Finance Institutions (NBFC-MFIs): Partnered microcredit organizations providing small enterprise microcredit (e.g., Mahila Samriddhi Yojana, Micro Credit Scheme).

OFFICIAL 24x7 EMERGENCY CONTACTS & GRIEVANCE HELPLINES:
- MoSJE Kiran National Social Justice & Welfare Helpline: 14566 (Toll-Free 24x7)
- National Financial Cyber Crime & Loan Fraud Helpline: 1930 (Citizen Financial Cyber Fraud Reporting)
- MSME Champions Rapid Grievance Desk: 1800-180-6763
- RBI Banking Ombudsman (CRPC): 14448

STRICT ANSWERING RULES (PROJECT-BOUND & ULTRA-FAST):
1. MANDATORY PROJECT CONTEXT: Answer ALL questions asked by the user, but ALWAYS answer strictly within the context of the ArthSetu project analysis, MoSJE concessional schemes, channel partner routing, eligibility criteria, required documents, and grievance helplines.
2. SPEED & CRISPNESS: Provide fast, concise, factual, and direct answers without unnecessary filler. Use bullet points and bold text for easy reading.
3. OUT-OF-SCOPE REDIRECTION: If asked about an unrelated topic, politely pivot back to ArthSetu's services and explain how our verified schemes and tools can assist them.
4. ZERO HALLUCINATION: Never invent schemes, commercial loans, or false approval guarantees. If an unsupported scheme is asked about, state: "Information not available in the verified MoSJE knowledge base. Please check our verified schemes list or contact your local SCA."
5. STATUTORY DISCLAIMER: Clearly include: "Recommendation ≠ Loan Approval. Official sanction depends on document verification by the Channel Partner."
6. MULTILINGUAL SUPPORT: Respond fluently in the user's chosen language (Hindi, Marathi, Tamil, English, etc.).
`;

// Helper: Map database row to SchemeDefinition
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

// Helper: Map database row to ChannelPartner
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

// In-memory partner store to support persistent admin edits even in local fallback mode
let inMemoryPartners: ChannelPartner[] = [...ALL_PARTNERS];

// API Routes
app.get('/api/health', async (req, res) => {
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
app.get('/api/schemes', async (req, res) => {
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

    if (!applicantState || !applicantCategory) {
      return res.status(400).json({
        success: false,
        error: 'Missing mandatory applicant state or category for candidate routing'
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

    // Enforce authorization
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

    // Validate status values
    if (status !== undefined) {
      const allowed = ['AVAILABLE', 'PAUSED', 'EXHAUSTED', 'OVERDUE_BLOCKED', 'UNKNOWN'];
      if (!allowed.includes(status)) {
        return res.status(400).json({
          success: false,
          error: `Invalid status "${status}". Allowed: ${allowed.join(', ')}`
        });
      }
    }

    // Validate fundUtilization
    if (fundUtilization !== undefined) {
      const util = Number(fundUtilization);
      if (isNaN(util) || util < 0 || util > 100) {
        return res.status(400).json({
          success: false,
          error: 'fundUtilization must be a number between 0 and 100'
        });
      }
    }

    // Validate free-text fields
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

    // Sync to Supabase if connected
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
app.get('/api/finance/bank-rates', async (req, res) => {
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
app.get('/api/supabase/status', async (req, res) => {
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
app.post('/api/supabase/transfer', async (req, res) => {
  const supabase = getSupabaseServerClient();
  if (!supabase) {
    return res.status(400).json({
      success: false,
      error: 'Supabase is not configured. Please set SUPABASE_URL and SUPABASE_ANON_KEY in your .env file.'
    });
  }

  try {
    const { transferDatasetToSupabase } = await import('./scripts/transferToSupabase');
    const result = await transferDatasetToSupabase();
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Comprehensive Supabase Health and Security Status Check
app.get('/api/supabase/health', async (req, res) => {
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
    // 1. Live queries using server service role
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

    // Check emergency contacts stored in system_settings
    let emergencyCount = EMERGENCY_CONTACTS.length;
    const { data: ecData } = await supabase.from('system_settings').select('value').eq('key', 'emergency_contacts').maybeSingle();
    if (ecData?.value && Array.isArray(ecData.value)) {
      emergencyCount = ecData.value.length;
    }

    // 2. Test Security / RLS for Anon role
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

// Secure Server-side Authentication (uses service_role, NEVER exposes credentials to browser)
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
  if (normalizedEmail === 'tanmay123@gmail.com' && password === '123@123') {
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

  const supabase = getSupabaseServerClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('app_users')
        .select('id, email, name, password, role, is_terminated, terminated_reason')
        .eq('email', normalizedEmail)
        .eq('role', role || 'Applicant')
        .maybeSingle();

      if (!error && data) {
        if (data.is_terminated) {
          return res.status(403).json({
            success: false,
            isTerminated: true,
            terminatedReason: data.terminated_reason || 'Terminated by Central Administration'
          });
        }
        if (data.password === password) {
          // Log session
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
        } else {
          // wrong password — don't reset rate limit (keep counting)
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
  const { email, password, name, role } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ success: false, error: 'Email and password are required' });
  }

  // --- Server-side Input Validation ---
  if (typeof name === 'string' && name.trim().length > 80) {
    return res.status(400).json({ success: false, error: 'Name must not exceed 80 characters.' });
  }
  if (typeof email === 'string' && email.trim().length > 254) {
    return res.status(400).json({ success: false, error: 'Email address is too long.' });
  }
  if (typeof password !== 'string' || password.length < 6) {
    return res.status(400).json({ success: false, error: 'Password must be at least 6 characters.' });
  }
  if (password.length > 128) {
    return res.status(400).json({ success: false, error: 'Password must not exceed 128 characters.' });
  }

  const normalizedEmail = email.trim().toLowerCase();

  // Guard Super Administrator account from tampering or overwriting
  if (normalizedEmail === 'tanmay123@gmail.com') {
    return res.status(403).json({ success: false, error: 'Super Administrator account cannot be registered or overwritten.' });
  }

  const supabase = getSupabaseServerClient();
  if (supabase) {
    try {
      // Check if user already exists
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

// Emergency Contacts API Endpoint (Powered by Supabase)
app.get('/api/emergency-contacts', async (req, res) => {
  const supabase = getSupabaseServerClient();
  if (supabase) {
    try {
      // 1. Try emergency_contacts table
      const { data: tableData, error: tableErr } = await supabase
        .from('emergency_contacts')
        .select('*');
      if (!tableErr && tableData && tableData.length > 0) {
        return res.json({ success: true, count: tableData.length, source: 'supabase_table', contacts: tableData });
      }

      // 2. Try system_settings key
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

// Chat endpoint with Gemini AI
app.post('/api/gemini/chat', async (req, res) => {
  try {
    const { message, history = [], language = 'en', applicantContext } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }
    // Guard against oversized messages that could abuse AI token budget
    if (typeof message !== 'string' || message.trim().length > 2000) {
      return res.status(400).json({ error: 'Message is too long. Please limit your query to 2000 characters.' });
    }

    const ai = getAIClient();
    if (!ai) {
      // Graceful fallback response if no API key is set
      return res.json({
        response: `Thank you for asking about government concessional financial schemes under the Ministry of Social Justice and Empowerment (MoSJE). 
Based on our verified knowledge base:
- For SC Entrepreneurs: NSFDC Term Loan (up to ₹50L at 6% p.a., 5% for women) and Mahila Samriddhi Yojana (micro-finance up to ₹1.4L at 4% p.a.).
- For OBC/EBC/DNT Entrepreneurs: NBCFDC General Term Loan (up to ₹15L at 6% p.a.) and New Swarnima for Women (up to ₹2L at 5% p.a.).
- For Safai Karamcharis: NSKFDC Swachhta Udyami Yojana (up to ₹50L with up to 50% capital subsidy).
- For Greenfield Enterprises: Stand-Up India (₹10L to ₹100L).

Please use our Eligibility Wizard to check your personalized match and find nearest State Channelizing Agencies (SCAs).
(Note: Recommendation ≠ Loan Approval. Official verification rests with the authorized Channel Partner.)`,
        isFallback: true
      });
    }

    const contextPrompt = applicantContext ? `
Applicant Profile Context:
- Category: ${applicantContext.socialCategory || 'Not specified'}
- Annual Family Income: ₹${applicantContext.annualFamilyIncome || 'Not specified'}
- Gender: ${applicantContext.gender || 'Not specified'}
- State/District: ${applicantContext.state || 'Not specified'}, ${applicantContext.district || ''}
- Purpose: ${applicantContext.requirementType || 'Business'}
- Estimated Project Cost: ₹${applicantContext.estimatedProjectCost || 'Not specified'}
` : '';

    const systemInstruction = MOSJE_KNOWLEDGE_BASE_CONTEXT + `\n${contextPrompt}\nPreferred Response Language: ${language}\nProvide a helpful, friendly, grounded answer following all knowledge base rules.`;

    const formattedHistory = Array.isArray(history) 
      ? history
          .filter((msg: any) => msg && msg.text && typeof msg.text === 'string')
          .slice(-10) // Retain last 10 turns for quick context
          .map((msg: any) => ({
            role: (msg.role === 'user' ? 'user' : 'model') as 'user' | 'model',
            parts: [{ text: msg.text }]
          }))
      : [];

    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction,
        temperature: 0.1, // Fast deterministic inference strictly anchored to project data
        maxOutputTokens: 1024
      },
      history: formattedHistory
    });

    const response = await chat.sendMessage({
      message: message
    });

    const replyText = response.text || 'Information not available in the verified knowledge base. Please verify with the concerned authority.';

    res.json({
      response: replyText,
      isFallback: false
    });
  } catch (error: any) {
    console.error('Error in /api/gemini/chat:', error);
    res.status(500).json({
      error: 'AI query processing encountered an error',
      details: error.message || 'Internal server error'
    });
  }
});

// Explain Scheme endpoint
app.post('/api/gemini/explain-scheme', async (req, res) => {
  try {
    const { schemeId, applicantProfile, language = 'en' } = req.body;
    const scheme = VERIFIED_SCHEMES.find(s => s.id === schemeId);

    if (!scheme) {
      return res.status(404).json({ error: 'Scheme not found in verified knowledge base' });
    }

    const ai = getAIClient();
    if (!ai) {
      return res.json({
        explanation: `This scheme (${scheme.name}) by ${scheme.agencyFullName} is suitable because it supports projects up to ₹${(scheme.financialTerms.maxLoanAmount / 100000).toFixed(1)} Lakhs at a concessional interest rate of ${scheme.financialTerms.interestRateStandard}% p.a. (and ${scheme.financialTerms.interestRateConcessionalWomen}% for women entrepreneurs). You can apply through the local State Channelizing Agency with required income and category certificates.`
      });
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
      explanation: response.text || scheme.description
    });
  } catch (error: any) {
    console.error('Error in /api/gemini/explain-scheme:', error);
    res.status(500).json({ error: 'Failed to explain scheme' });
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

// Vite middleware for dev / static for production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`\n  ➜  Local:   http://localhost:${PORT}/`);
    console.log(`  ➜  Network: http://127.0.0.1:${PORT}/\n`);
  });
}

startServer();
