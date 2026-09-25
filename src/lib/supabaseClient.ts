/// <reference types="vite/client" />
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { SchemeDefinition, ChannelPartner } from '../types';
import { VERIFIED_SCHEMES } from '../data/schemesData';
import { CHANNEL_PARTNERS, ALL_PARTNERS, DEMO_PARTNERS } from '../data/partnersData';

// Supabase environment variables from Vite
const env = (import.meta as any).env || {};
const supabaseUrl = env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = env.VITE_SUPABASE_ANON_KEY || '';

let supabaseInstance: SupabaseClient | null = null;

export function isSupabaseConfigured(): boolean {
  return Boolean(
    supabaseUrl && 
    supabaseAnonKey && 
    !supabaseUrl.includes('your-project') && 
    !supabaseAnonKey.includes('your-anon-key')
  );
}

export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) {
    return null;
  }
  if (!supabaseInstance) {
    try {
      supabaseInstance = createClient(supabaseUrl, supabaseAnonKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true
        }
      });
    } catch (err) {
      console.warn('Could not initialize Supabase browser client:', err);
      return null;
    }
  }
  return supabaseInstance;
}

// Transform DB row to SchemeDefinition
function mapDbRowToScheme(row: any): SchemeDefinition {
  return {
    id: row.id,
    code: row.code,
    name: row.name,
    hindiName: row.hindi_name || row.hindiName,
    issuingAgency: row.issuing_agency || row.issuingAgency,
    agencyFullName: row.agency_full_name || row.agencyFullName,
    schemeType: row.scheme_type || row.schemeType,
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

// Transform DB row to ChannelPartner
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

/**
 * Fetch schemes from Supabase as Primary Database.
 * Falls back gracefully to VERIFIED_SCHEMES if offline or unconfigured.
 */
export async function getSchemesFromDatabase(): Promise<SchemeDefinition[]> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return VERIFIED_SCHEMES;
  }

  try {
    const { data, error } = await supabase
      .from('schemes')
      .select('*')
      .order('id', { ascending: true });

    if (error || !data || data.length === 0) {
      if (error) console.warn('Supabase query error on schemes:', error.message);
      return VERIFIED_SCHEMES;
    }

    return data.map(mapDbRowToScheme);
  } catch (err) {
    console.warn('Network error accessing Supabase schemes, using local dataset fallback:', err);
    return VERIFIED_SCHEMES;
  }
}

/**
 * Fetch channel partners from Supabase as Primary Database.
 * Supports filtering by state, type, and schemeId.
 */
export async function getChannelPartnersFromDatabase(filters?: {
  state?: string;
  type?: string;
  schemeId?: string;
  dataset?: 'all' | 'official' | 'demo';
}): Promise<ChannelPartner[]> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    let list = [...ALL_PARTNERS];
    if (filters?.dataset === 'official') {
      list = list.filter(p => !p.isDemo);
    } else if (filters?.dataset === 'demo') {
      list = list.filter(p => !!p.isDemo);
    }
    if (filters?.state && filters.state !== 'All') {
      list = list.filter(p => p.state.toLowerCase() === filters.state?.toLowerCase());
    }
    if (filters?.type && filters.type !== 'All') {
      list = list.filter(p => p.type.toLowerCase() === filters.type?.toLowerCase());
    }
    if (filters?.schemeId && filters.schemeId !== 'All') {
      list = list.filter(p => 
        (p.supportedSchemes || []).includes(filters.schemeId!) || (p.schemeIds || []).includes(filters.schemeId!)
      );
    }
    return list;
  }

  try {
    let query = supabase.from('channel_partners').select('*');

    if (filters?.state && filters.state !== 'All') {
      query = query.ilike('state', filters.state);
    }
    if (filters?.type && filters.type !== 'All') {
      query = query.eq('type', filters.type);
    }
    if (filters?.dataset === 'official') {
      query = query.eq('is_demo', false);
    } else if (filters?.dataset === 'demo') {
      query = query.eq('is_demo', true);
    }

    const { data, error } = await query;
    if (error || !data || data.length === 0) {
      if (error) console.warn('Supabase query error on channel_partners:', error.message);
      let list = [...ALL_PARTNERS];
      if (filters?.dataset === 'official') {
        list = list.filter(p => !p.isDemo);
      } else if (filters?.dataset === 'demo') {
        list = list.filter(p => !!p.isDemo);
      }
      if (filters?.state && filters.state !== 'All') {
        list = list.filter(p => p.state.toLowerCase() === filters.state?.toLowerCase());
      }
      return list;
    }

    let partners = data.map(mapDbRowToPartner);
    if (filters?.schemeId && filters.schemeId !== 'All') {
      partners = partners.filter(p => 
        (p.supportedSchemes || []).includes(filters.schemeId!) || (p.schemeIds || []).includes(filters.schemeId!)
      );
    }

    return partners;
  } catch (err) {
    console.warn('Network error accessing Supabase channel_partners:', err);
    return ALL_PARTNERS;
  }
}

/**
 * Save or update an applicant's onboarding profile in Supabase applicant_profiles.
 */
export async function saveApplicantProfileToDatabase(
  email: string,
  profileData: any,
  matchedSchemes: any[] = []
): Promise<{ success: boolean; error?: string }> {
  const normalizedEmail = email.trim().toLowerCase();

  // Always keep local mirror updated
  try {
    localStorage.setItem('onboarding_' + normalizedEmail, JSON.stringify(profileData));
  } catch (e) {
    // ignore
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return { success: true };
  }

  try {
    // First ensure user exists in app_users
    await supabase.from('app_users').upsert({
      email: normalizedEmail,
      name: profileData.fullName || 'Applicant',
      role: 'Applicant',
      updated_at: new Date().toISOString()
    }, { onConflict: 'email' });

    // Safely save applicant profile
    await supabase.from('applicant_profiles').delete().eq('user_email', normalizedEmail);
    const { error } = await supabase
      .from('applicant_profiles')
      .insert({
        user_email: normalizedEmail,
        profile_data: profileData,
        matched_schemes: matchedSchemes,
        updated_at: new Date().toISOString()
      });

    if (error) {
      console.warn('Failed to save profile to Supabase:', error.message);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (err: any) {
    console.warn('Exception saving profile to Supabase:', err);
    return { success: false, error: err.message };
  }
}

/**
 * Get applicant profile by email, checking Supabase first, then local storage.
 */
export async function getApplicantProfileFromDatabase(email: string): Promise<any | null> {
  const normalizedEmail = email.trim().toLowerCase();

  // Fast-path: Check local cache first (0ms instantaneous return)
  const local = localStorage.getItem('onboarding_' + normalizedEmail);
  if (local) {
    try {
      return JSON.parse(local);
    } catch {
      // ignore
    }
  }

  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      const queryPromise = supabase
        .from('applicant_profiles')
        .select('profile_data')
        .eq('user_email', normalizedEmail)
        .maybeSingle();

      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Supabase client profile query timed out')), 1000)
      );

      const res: any = await Promise.race([queryPromise, timeoutPromise]);
      if (res && !res.error && res.data?.profile_data) {
        // Cache locally for instant future sign ins
        try {
          localStorage.setItem('onboarding_' + normalizedEmail, JSON.stringify(res.data.profile_data));
        } catch {
          // ignore
        }
        return res.data.profile_data;
      }
    } catch (err) {
      console.warn('Failed to get applicant profile from Supabase:', err);
    }
  }

  return null;
}

/**
 * Register a user in Supabase app_users table.
 */
export async function registerUserInDatabase(user: {
  name: string;
  email: string;
  password: string;
  role: 'Applicant' | 'Admin';
}): Promise<{ success: boolean; error?: string }> {
  const normalizedEmail = user.email.trim().toLowerCase();

  if (normalizedEmail === 'tanmay123@gmail.com') {
    return { success: false, error: 'Super Administrator account cannot be re-registered.' };
  }

  // Attempt secure server-side registration first (with short timeout for Vercel/offline)
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);

    const apiRes = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: normalizedEmail,
        name: user.name,
        password: user.password,
        role: user.role
      }),
      signal: controller.signal
    });
    clearTimeout(timeoutId);

    // 404 / 503 = backend not deployed (e.g. Vercel static) — skip to client-side fallback
    if (apiRes.status === 404 || apiRes.status === 503) {
      // fall through to Supabase client / localStorage below
    } else {
      const data = await apiRes.json().catch(() => null);
      if (!apiRes.ok) {
        // 409 = duplicate, 400 = bad input — surface directly, no fallback
        return { success: false, error: data?.error || `Registration failed (${apiRes.status})` };
      }
      // Server registered successfully — mirror to localStorage
      const storageKey = `users_${user.role}`;
      try {
        const existing = JSON.parse(localStorage.getItem(storageKey) || '[]');
        const filtered = existing.filter((u: any) => u.email?.toLowerCase() !== normalizedEmail);
        filtered.push({ name: user.name, email: normalizedEmail, password: user.password, role: user.role });
        localStorage.setItem(storageKey, JSON.stringify(filtered));
      } catch (e) { /* ignore */ }
      return { success: true };
    }
  } catch (err: any) {
    // Network error, timeout, or AbortError — fall through to client-side registration
    if (err?.name !== 'AbortError') {
      console.warn('Registration API unreachable, using client-side fallback:', err?.message || err);
    }
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    // Local storage fallback
    const storageKey = `users_${user.role}`;
    try {
      const existing = JSON.parse(localStorage.getItem(storageKey) || '[]');
      if (existing.some((u: any) => u.email?.toLowerCase() === normalizedEmail)) {
        return { success: false, error: 'An account with this email already exists locally.' };
      }
      existing.push(user);
      localStorage.setItem(storageKey, JSON.stringify(existing));
    } catch (e) {
      // ignore
    }
    return { success: true };
  }

  try {
    const { data: existingUser } = await supabase
      .from('app_users')
      .select('email')
      .eq('email', normalizedEmail)
      .maybeSingle();

    if (existingUser) {
      return { success: false, error: 'An account with this email already exists. Please log in instead.' };
    }

    const { error } = await supabase.from('app_users').insert({
      email: normalizedEmail,
      name: user.name,
      password: user.password,
      role: user.role === 'Admin' ? 'Applicant' : (user.role || 'Applicant'),
      is_permanent: false,
      is_terminated: false,
      updated_at: new Date().toISOString()
    });

    if (error) {
      return { success: false, error: error.message };
    }
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

/**
 * Verify user login credentials against Supabase app_users table.
 */
export async function verifyUserInDatabase(
  email: string,
  password: string,
  role: 'Applicant' | 'Admin'
): Promise<{ success: boolean; isTerminated?: boolean; terminatedReason?: string; error?: string }> {
  const normalizedEmail = email.trim().toLowerCase();

  // Master Admin instant bypass (no network round-trip)
  if (normalizedEmail === 'tanmay123@gmail.com' && (password === '123@123' || password.trim() === '123@123')) {
    return { success: true };
  }

  // Demo Applicant instant bypass (no network round-trip)
  if (normalizedEmail === 'applicant@demo.in' && (password === 'demo@123' || password.trim() === 'demo@123' || password === 'demo123')) {
    return { success: true };
  }

  // Fast-path: Offline / localStorage check
  const storageKey = `users_${role}`;
  try {
    const users = JSON.parse(localStorage.getItem(storageKey) || '[]');
    const match = users.find(
      (u: any) => u.email?.trim().toLowerCase() === normalizedEmail && (u.password === password || u.password?.trim() === password.trim())
    );
    if (match) {
      if (match.isTerminated) {
        return { success: false, isTerminated: true, terminatedReason: match.terminatedReason };
      }
      return { success: true };
    }
  } catch (e) {
    // ignore
  }

  // Secure server-side login with a strict 3-second timeout
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000);

    const apiRes = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: normalizedEmail, password: password.trim(), role }),
      signal: controller.signal
    });
    clearTimeout(timeoutId);

    if (apiRes.status !== 404 && apiRes.status !== 503) {
      const apiJson = await apiRes.json();

      if (apiRes.ok && apiJson.success) {
        return { success: true };
      }
      if (apiJson.isTerminated) {
        return { success: false, isTerminated: true, terminatedReason: apiJson.terminatedReason };
      }
      if (apiRes.status === 429) {
        return { success: false, error: apiJson.error || 'Too many attempts. Please wait.' };
      }
    }
  } catch (err: any) {
    if (err?.name !== 'AbortError') {
      console.warn('Login API note:', err?.message || err);
    }
  }

  // Client-side Supabase check with strict 2-second timeout (never hang)
  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      const queryPromise = supabase
        .from('app_users')
        .select('email, password, role, is_terminated, terminated_reason')
        .eq('email', normalizedEmail)
        .eq('role', role)
        .maybeSingle();

      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Supabase client timed out')), 2000)
      );

      const res: any = await Promise.race([queryPromise, timeoutPromise]);
      if (res && !res.error && res.data) {
        if (res.data.is_terminated) {
          return { success: false, isTerminated: true, terminatedReason: res.data.terminated_reason || 'Terminated by Administration' };
        }
        if (res.data.password === password || res.data.password === password.trim()) {
          return { success: true };
        }
        return { success: false, error: 'Invalid email or password' };
      }
    } catch {
      // Supabase unavailable or timed out
    }
  }

  return { success: false, error: 'Invalid email or password' };
}

/**
 * Get comprehensive Supabase connection and database statistics.
 */
export async function getDatabaseStatus(): Promise<{
  isConfigured: boolean;
  isConnected: boolean;
  primaryDatabase: 'Supabase' | 'Local';
  schemesCount: number;
  partnersCount: number;
  error?: string;
}> {
  const configured = isSupabaseConfigured();
  if (!configured) {
    return {
      isConfigured: false,
      isConnected: false,
      primaryDatabase: 'Local',
      schemesCount: VERIFIED_SCHEMES.length,
      partnersCount: CHANNEL_PARTNERS.length
    };
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return {
      isConfigured: true,
      isConnected: false,
      primaryDatabase: 'Local',
      schemesCount: VERIFIED_SCHEMES.length,
      partnersCount: CHANNEL_PARTNERS.length,
      error: 'Client initialization failed'
    };
  }

  try {
    const [schemesRes, partnersRes] = await Promise.all([
      supabase.from('schemes').select('*', { count: 'exact', head: true }),
      supabase.from('channel_partners').select('*', { count: 'exact', head: true })
    ]);

    const schemesCount = schemesRes.count ?? 0;
    const partnersCount = partnersRes.count ?? 0;

    return {
      isConfigured: true,
      isConnected: true,
      primaryDatabase: 'Supabase',
      schemesCount: schemesCount > 0 ? schemesCount : VERIFIED_SCHEMES.length,
      partnersCount: partnersCount > 0 ? partnersCount : CHANNEL_PARTNERS.length
    };
  } catch (err: any) {
    return {
      isConfigured: true,
      isConnected: false,
      primaryDatabase: 'Local',
      schemesCount: VERIFIED_SCHEMES.length,
      partnersCount: CHANNEL_PARTNERS.length,
      error: err.message
    };
  }
}

/**
 * Sync active user session to Supabase user_sessions table.
 */
export async function syncSessionToSupabase(session: any): Promise<void> {
  const supabase = getSupabaseClient();
  if (!supabase || !session?.id) return;

  try {
    await supabase.from('user_sessions').upsert({
      id: session.id,
      email: session.email,
      role: session.role,
      login_time: session.loginTime,
      last_heartbeat: session.lastHeartbeat,
      logout_time: session.logoutTime || null,
      duration_seconds: session.durationSeconds || 0,
      status: session.status || 'active',
      device_info: session.deviceInfo || 'Desktop Web Client'
    }, { onConflict: 'id' });
  } catch (err) {
    // Non-blocking background sync
  }
}

/**
 * Mark a specific session as terminated in Supabase.
 */
export async function terminateSessionInSupabase(sessionId: string): Promise<void> {
  const supabase = getSupabaseClient();
  if (!supabase || !sessionId) return;

  try {
    const now = Date.now();
    await supabase
      .from('user_sessions')
      .update({
        status: 'terminated',
        logout_time: now
      })
      .eq('id', sessionId);
  } catch (err) {
    // Non-blocking
  }
}

/**
 * Sync website lockdown state to Supabase system_settings table.
 */
export async function syncLockdownToSupabase(lockdownState: any): Promise<void> {
  const supabase = getSupabaseClient();
  if (!supabase) return;

  try {
    await supabase.from('system_settings').upsert({
      key: 'website_lockdown',
      value: lockdownState,
      updated_at: new Date().toISOString()
    }, { onConflict: 'key' });
  } catch (err) {
    // Non-blocking
  }
}

/**
 * Fetch remote website lockdown state from Supabase.
 */
export async function getLockdownFromDatabase(): Promise<any | null> {
  const supabase = getSupabaseClient();
  if (!supabase) return null;

  try {
    const { data, error } = await supabase
      .from('system_settings')
      .select('value')
      .eq('key', 'website_lockdown')
      .maybeSingle();

    if (!error && data?.value) {
      return data.value;
    }
  } catch (err) {
    // Non-blocking
  }
  return null;
}

/**
 * Trigger transfer of the local dataset to Supabase via backend API or direct client.
 */
export async function transferDatasetToSupabase(): Promise<{
  success: boolean;
  schemesCount?: number;
  partnersCount?: number;
  usersCount?: number;
  sessionsCount?: number;
  error?: string;
}> {
  try {
    const res = await fetch('/api/supabase/transfer', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    });
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.warn('Backend transfer endpoint unreachable, attempting direct client upload:', err);
  }

  // Direct client upsert fallback
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { success: false, error: 'Supabase not configured' };
  }

  try {
    const formattedSchemes = VERIFIED_SCHEMES.map(s => ({
      id: s.id,
      code: s.code,
      name: s.name,
      hindi_name: s.hindiName,
      issuing_agency: s.issuingAgency,
      agency_full_name: s.agencyFullName,
      scheme_type: s.schemeType,
      description: s.description,
      hindi_description: s.hindiDescription,
      key_benefits: s.keyBenefits,
      hindi_key_benefits: s.hindiKeyBenefits,
      target_beneficiaries: s.targetBeneficiaries,
      eligibility: s.eligibility,
      financial_terms: s.financialTerms,
      required_documents: s.requiredDocuments,
      channel_partner_types: s.channelPartnerTypes,
      application_pathway: s.applicationPathway,
      official_source_url: s.officialSourceUrl,
      gazette_notification_ref: s.gazetteNotificationRef,
      last_verified_date: s.lastVerifiedDate,
      is_demo_data: s.isDemoData
    }));

    const formattedPartners = ALL_PARTNERS.map(p => ({
      id: p.id,
      name: p.name,
      name_hi: p.nameHi || null,
      type: p.type,
      type_name: p.typeName,
      state: p.state,
      district: p.district,
      city: p.city,
      address: p.address,
      pincode: p.pincode,
      contact_phone: p.contactPhone,
      email: p.email,
      nodal_officer: p.nodalOfficer,
      supported_schemes: p.supportedSchemes || p.schemeIds || [],
      scheme_ids: p.schemeIds || p.supportedSchemes || [],
      categories: p.categories || [],
      supported_agencies: p.supportedAgencies,
      lat: p.lat,
      lng: p.lng,
      status_verified: p.statusVerified,
      status_note: p.statusNote,
      online_portal_url: p.onlinePortalUrl,
      status: p.status || 'AVAILABLE',
      fund_utilization: p.fundUtilization !== undefined ? p.fundUtilization : null,
      overdue_blocked: Boolean(p.overdueBlocked),
      status_updated_at: p.statusUpdatedAt || null,
      is_demo: Boolean(p.isDemo),
      dataset: p.dataset || (p.isDemo ? 'demo' : 'official')
    }));

    // Upsert schemes & partners
    await supabase.from('schemes').upsert(formattedSchemes, { onConflict: 'id' });
    await supabase.from('channel_partners').upsert(formattedPartners, { onConflict: 'id' });

    // Sync Master Admin & registered users
    const usersToSync = [
      {
        email: 'tanmay123@gmail.com',
        name: 'Tanmay (Super Administrator)',
        password: '123@123',
        role: 'Admin',
        is_permanent: true,
        is_terminated: false,
        updated_at: new Date().toISOString()
      },
      {
        email: 'applicant@demo.in',
        name: 'Ramesh Kumar (SC Entrepreneur)',
        password: 'demo@123',
        role: 'Applicant',
        is_permanent: false,
        is_terminated: false,
        updated_at: new Date().toISOString()
      }
    ];
    await supabase.from('app_users').upsert(usersToSync, { onConflict: 'email' });

    // Sync system settings
    await supabase.from('system_settings').upsert({
      key: 'website_lockdown',
      value: { isLocked: false, reason: '', updatedBy: 'tanmay123@gmail.com' },
      updated_at: new Date().toISOString()
    }, { onConflict: 'key' });

    return {
      success: true,
      schemesCount: formattedSchemes.length,
      partnersCount: formattedPartners.length,
      usersCount: usersToSync.length,
      sessionsCount: 1
    };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}
