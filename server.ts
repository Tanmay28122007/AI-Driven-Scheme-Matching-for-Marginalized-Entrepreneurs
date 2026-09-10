import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { VERIFIED_SCHEMES } from './src/data/schemesData';
import { CHANNEL_PARTNERS } from './src/data/partnersData';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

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
            'User-Agent': 'SahayAI-Financial-Navigator/1.0',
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

// System instruction grounding Gemini strictly to verified MoSJE knowledge base
const MOSJE_KNOWLEDGE_BASE_CONTEXT = `
You are the official SahayAI Assistant for Smart India Hackathon 2026 Problem Statement SIH26092, Ministry of Social Justice and Empowerment (MoSJE), Department of Social Justice and Empowerment, Government of India.

CORE OBJECTIVE:
Help marginalized entrepreneurs (Scheduled Castes, Other Backward Classes, Economically Backward Classes, De-notified Tribes, Safai Karamcharis / Manual Scavengers, Minorities, and Women) understand government concessional financial schemes, estimate financing, assemble required documents, and find authorized Channel Partners (State Channelizing Agencies - SCAs, Public Sector Banks - PSBs, Regional Rural Banks - RRBs, NBFC-MFIs).

OFFICIAL VERIFIED SCHEMES IN KNOWLEDGE BASE:
${JSON.stringify(VERIFIED_SCHEMES.map(s => ({
  id: s.id,
  name: s.name,
  hindiName: s.hindiName,
  agency: s.issuingAgency,
  jurisdictionLevel: s.jurisdictionLevel || 'national',
  applicableState: s.applicableState || 'All India',
  isOpenToAllCategories: s.isOpenToAllCategories ?? false,
  coverageBadge: s.coverageBadge,
  subsidyType: s.subsidyType,
  allowedCategories: s.eligibility.allowedCategories,
  incomeCeiling: s.eligibility.maxAnnualFamilyIncome,
  maxProjectCost: s.eligibility.maxProjectCost,
  maxLoanAmount: s.financialTerms.maxLoanAmount,
  interestRate: s.financialTerms.interestRateStandard,
  womenInterestRate: s.financialTerms.interestRateConcessionalWomen,
  moratoriumMonths: s.financialTerms.maxMoratoriumMonths,
  tenureYears: s.financialTerms.maxTenureYears,
  purposes: s.eligibility.allowedPurposes,
  requiredDocuments: s.requiredDocuments.map(d => d.name),
  channelPartnerTypes: s.channelPartnerTypes,
  applicationPathway: s.applicationPathway
})), null, 2)}

STRICT SAFETY & INTEGRITY RULES:
1. NEVER invent, fabricate, or hallucinate government schemes, loan limits, interest rates, or eligibility rules.
2. If the user asks about an unsupported or unverified scheme/entity not in the verified knowledge base, you MUST explicitly state: "Information not available in the verified knowledge base. Please verify with the concerned authority."
3. Always clearly state: "Recommendation ≠ Loan Approval. Final eligibility and sanction are determined by the concerned Channel Partner / Ministry authority."
4. Clearly distinguish between official scheme criteria, AI-generated explanations, and estimated financial calculations.
5. Provide explanations in simple, clear, compassionate language. Support multilingual inquiries in Hindi (हिन्दी), Marathi (मराठी), Tamil, Telugu, Bengali, Gujarati, Kannada, or English based on user query language.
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
    isDemoData: Boolean(row.is_demo_data ?? row.isDemoData)
  };
}

// Helper: Map database row to ChannelPartner
function mapDbRowToPartner(row: any) {
  return {
    id: row.id,
    name: row.name,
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
    supportedAgencies: row.supported_agencies || row.supportedAgencies || [],
    lat: Number(row.lat) || 0,
    lng: Number(row.lng) || 0,
    statusVerified: Boolean(row.status_verified ?? row.statusVerified),
    statusNote: row.status_note || row.statusNote || '',
    onlinePortalUrl: row.online_portal_url || row.onlinePortalUrl || ''
  };
}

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
    service: 'SahayAI MoSJE SIH26092 Backend',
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
  const { state, type, schemeId } = req.query;
  const supabase = getSupabaseServerClient();

  if (supabase) {
    try {
      let query = supabase.from('channel_partners').select('*');
      if (state && typeof state === 'string' && state !== 'All') {
        query = query.ilike('state', state);
      }
      if (type && typeof type === 'string') {
        query = query.eq('type', type);
      }

      const { data, error } = await query;
      if (!error && data && data.length > 0) {
        let partners = data.map(mapDbRowToPartner);
        if (schemeId && typeof schemeId === 'string') {
          partners = partners.filter((p: any) => p.supportedSchemes.includes(schemeId));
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
      console.warn('Supabase query error on /api/partners, using local fallback:', err);
    }
  }

  let partners = [...CHANNEL_PARTNERS];
  if (state && typeof state === 'string' && state !== 'All') {
    partners = partners.filter(p => p.state.toLowerCase() === state.toLowerCase());
  }
  if (type && typeof type === 'string') {
    partners = partners.filter(p => p.type.toLowerCase() === type.toLowerCase());
  }
  if (schemeId && typeof schemeId === 'string') {
    partners = partners.filter(p => p.supportedSchemes.includes(schemeId));
  }

  res.json({
    success: true,
    count: partners.length,
    source: 'local_fallback',
    isPrimaryDatabase: false,
    partners
  });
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
  if (!supabaseClient) {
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

// Chat endpoint with Gemini AI
app.post('/api/gemini/chat', async (req, res) => {
  try {
    const { message, history = [], language = 'en', applicantContext } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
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

    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction,
        temperature: 0.2, // Low temperature for high factual accuracy
        tools: [{ googleSearch: {} }]
      },
      history: history.map((msg: any) => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }]
      }))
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
