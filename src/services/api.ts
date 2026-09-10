import { ApplicantProfile, SchemeDefinition, ChannelPartner } from '../types';

export async function askSahayAIAssistant(
  message: string,
  language = 'en',
  applicantContext?: Partial<ApplicantProfile>
): Promise<{ response: string; isFallback?: boolean }> {
  try {
    const res = await fetch('/api/gemini/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, language, applicantContext }),
    });

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    return await res.json();
  } catch (err) {
    console.warn('Backend assistant request failed, using client-side fallback:', err);
    return {
      response: `Thank you for your inquiry regarding MoSJE concessional financial assistance schemes.
- For Scheduled Caste (SC) entrepreneurs: NSFDC Term Loan (up to ₹50L at 6% p.a., 5% for women) and Mahila Samriddhi Yojana (up to ₹1.40L at 4% p.a.).
- For OBC/EBC/DNT entrepreneurs: NBCFDC General Term Loan (up to ₹15L at 6% p.a.) and New Swarnima Scheme for Women (up to ₹2L at 5% p.a.).
- For Safai Karamcharis: NSKFDC Swachhta Udyami Yojana (up to ₹50L with capital subsidy).
- For Greenfield enterprise loans (₹10L to ₹100L): Stand-Up India scheme.

Please complete the Eligibility Wizard to calculate your exact EMI, download required document checklists, and locate your State Channelizing Agency (SCA).
(Note: Recommendation ≠ Loan Approval. Official verification rests with the authorized Channel Partner.)`,
      isFallback: true
    };
  }
}

export async function getSchemeExplanation(
  schemeId: string,
  applicantProfile: ApplicantProfile,
  language = 'en'
): Promise<string> {
  try {
    const res = await fetch('/api/gemini/explain-scheme', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ schemeId, applicantProfile, language }),
    });

    if (!res.ok) throw new Error('Failed to fetch scheme explanation');
    const data = await res.json();
    return data.explanation;
  } catch (err) {
    return 'This scheme was matched based on your declared social category, project cost band, and annual family income according to official MoSJE guidelines.';
  }
}

export async function parseDocumentWithAI(
  docType: string,
  fileData: any,
  applicantProfile: ApplicantProfile
) {
  try {
    const res = await fetch('/api/gemini/analyze-document', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ docType, fileData, applicantProfile }),
    });

    if (!res.ok) throw new Error('Document analysis failed');
    return await res.json();
  } catch (err) {
    return {
      success: true,
      isSimulated: true,
      extracted: {
        applicantName: applicantProfile.fullName,
        category: applicantProfile.socialCategory,
        income: applicantProfile.annualFamilyIncome,
        documentType: docType
      },
      mismatches: [],
      disclaimer: 'AI-assisted document analysis does not replace official verification by the competent authority.'
    };
  }
}

/**
 * Fetch verified schemes from primary database endpoint
 */
export async function fetchSchemesFromApi(): Promise<{ schemes: SchemeDefinition[]; source: string }> {
  try {
    const res = await fetch('/api/schemes');
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const data = await res.json();
    return {
      schemes: data.schemes || [],
      source: data.source || 'api'
    };
  } catch (err) {
    console.warn('Failed to fetch schemes from /api/schemes, using Supabase client directly:', err);
    const { getSchemesFromDatabase } = await import('../lib/supabaseClient');
    const schemes = await getSchemesFromDatabase();
    return { schemes, source: 'supabase_direct' };
  }
}

/**
 * Fetch channel partners from primary database endpoint
 */
export async function fetchPartnersFromApi(filters?: {
  state?: string;
  type?: string;
  schemeId?: string;
  dataset?: 'all' | 'official' | 'demo';
}): Promise<{ partners: ChannelPartner[]; source: string }> {
  try {
    const params = new URLSearchParams();
    if (filters?.state && filters.state !== 'All') params.append('state', filters.state);
    if (filters?.type) params.append('type', filters.type);
    if (filters?.schemeId) params.append('schemeId', filters.schemeId);
    if (filters?.dataset) params.append('dataset', filters.dataset);

    const res = await fetch(`/api/partners?${params.toString()}`);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const data = await res.json();
    return {
      partners: data.partners || [],
      source: data.source || 'api'
    };
  } catch (err) {
    console.warn('Failed to fetch partners from /api/partners, using Supabase client directly:', err);
    const { getChannelPartnersFromDatabase } = await import('../lib/supabaseClient');
    const partners = await getChannelPartnersFromDatabase(filters);
    return { partners, source: 'supabase_direct' };
  }
}

/**
 * Route partners through server backend
 */
export async function routePartnersApi(body: {
  applicantLocation?: { lat: number; lng: number };
  applicantState?: string;
  applicantCategory?: string;
  selectedScheme?: any;
  dataset?: 'all' | 'official' | 'demo';
  weights?: any;
}): Promise<{ success: boolean; count: number; partners: any[] }> {
  try {
    const res = await fetch('/api/partners/route', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn('Server route endpoint unreachable, fallback to client routing:', err);
    const { routePartners } = await import('./partnerRouting');
    const { ALL_PARTNERS } = await import('../data/partnersData');
    const partners = routePartners(
      { state: body.applicantState, socialCategory: body.applicantCategory },
      body.selectedScheme || { id: 'all' },
      ALL_PARTNERS,
      body.applicantLocation,
      body.weights
    );
    return { success: true, count: partners.length, partners };
  }
}

/**
 * Admin update partner status / allocation
 */
export async function updatePartnerOnApi(
  id: string,
  updates: Partial<ChannelPartner>,
  adminEmail?: string
): Promise<{ success: boolean; partner?: ChannelPartner; error?: string }> {
  try {
    const res = await fetch(`/api/partners/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-email': adminEmail || 'tanmay123@gmail.com',
        'x-admin-role': 'Admin'
      },
      body: JSON.stringify(updates)
    });
    if (!res.ok) {
      const errJson = await res.json().catch(() => ({}));
      throw new Error(errJson.error || `HTTP error ${res.status}`);
    }
    return await res.json();
  } catch (err: any) {
    console.warn('Failed to update partner via API:', err);
    return { success: false, error: err.message || 'Update failed' };
  }
}

/**
 * Get Supabase primary database status
 */
export async function fetchDatabaseHealth(): Promise<any> {
  try {
    const res = await fetch('/api/supabase/status');
    if (res.ok) return await res.json();
  } catch (e) {
    // fallback to client check
  }
  const { getDatabaseStatus } = await import('../lib/supabaseClient');
  return await getDatabaseStatus();
}

/**
 * Transfer dataset to Supabase
 */
export async function transferDatasetToSupabaseApi(): Promise<{ success: boolean; schemesCount?: number; partnersCount?: number; error?: string }> {
  const { transferDatasetToSupabase } = await import('../lib/supabaseClient');
  return await transferDatasetToSupabase();
}
