-- ==============================================================================
-- ArthSetu Financial Navigator - MoSJE Concessional Financial Schemes Platform
-- Supabase Primary Database Schema
-- Compatible with PostgreSQL 14+ / Supabase
-- ==============================================================================

-- 1. SCHEMES TABLE (Verified Government Schemes)
CREATE TABLE IF NOT EXISTS schemes (
  id TEXT PRIMARY KEY,
  code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  hindi_name TEXT,
  issuing_agency TEXT NOT NULL,
  agency_full_name TEXT,
  scheme_type TEXT,
  description TEXT,
  hindi_description TEXT,
  key_benefits JSONB DEFAULT '[]'::jsonb,
  hindi_key_benefits JSONB DEFAULT '[]'::jsonb,
  target_beneficiaries JSONB DEFAULT '[]'::jsonb,
  eligibility JSONB NOT NULL DEFAULT '{}'::jsonb,
  financial_terms JSONB NOT NULL DEFAULT '{}'::jsonb,
  required_documents JSONB DEFAULT '[]'::jsonb,
  channel_partner_types JSONB DEFAULT '[]'::jsonb,
  application_pathway TEXT,
  official_source_url TEXT,
  gazette_notification_ref TEXT,
  last_verified_date TEXT,
  is_demo_data BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_schemes_issuing_agency ON schemes(issuing_agency);
CREATE INDEX IF NOT EXISTS idx_schemes_scheme_type ON schemes(scheme_type);

-- 2. CHANNEL PARTNERS TABLE (Authorized SCAs, PSBs, RRBs, MFIs)
CREATE TABLE IF NOT EXISTS channel_partners (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  type TEXT NOT NULL, -- 'SCA' | 'PSB' | 'RRB' | 'NBFC_MFI'
  type_name TEXT,
  state TEXT NOT NULL,
  district TEXT,
  city TEXT,
  address TEXT,
  pincode TEXT,
  contact_phone TEXT,
  email TEXT,
  nodal_officer TEXT,
  supported_schemes JSONB DEFAULT '[]'::jsonb,
  supported_agencies JSONB DEFAULT '[]'::jsonb,
  lat DOUBLE PRECISION,
  lng DOUBLE PRECISION,
  status_verified BOOLEAN DEFAULT TRUE,
  status_note TEXT,
  online_portal_url TEXT,
  created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_channel_partners_state ON channel_partners(state);
CREATE INDEX IF NOT EXISTS idx_channel_partners_type ON channel_partners(type);

-- 3. APPLICATION USERS TABLE (Applicants and Administrators)
CREATE TABLE IF NOT EXISTS app_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  password TEXT,
  role TEXT NOT NULL DEFAULT 'Applicant', -- 'Applicant' | 'Admin'
  is_permanent BOOLEAN DEFAULT FALSE,
  is_terminated BOOLEAN DEFAULT FALSE,
  terminated_reason TEXT,
  created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_app_users_email ON app_users(email);
CREATE INDEX IF NOT EXISTS idx_app_users_role ON app_users(role);

-- Seed Master Administrator Tanmay
INSERT INTO app_users (email, name, password, role, is_permanent, is_terminated)
VALUES ('tanmay123@gmail.com', 'Tanmay (Super Administrator)', '123@123', 'Admin', TRUE, FALSE)
ON CONFLICT (email) DO UPDATE SET 
  is_permanent = TRUE,
  is_terminated = FALSE,
  role = 'Admin';

-- 4. APPLICANT PROFILES TABLE (Submitted onboarding forms & matching assessments)
CREATE TABLE IF NOT EXISTS applicant_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_email TEXT NOT NULL,
  profile_data JSONB NOT NULL DEFAULT '{}'::jsonb,
  matched_schemes JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()),
  CONSTRAINT fk_user_email FOREIGN KEY (user_email) REFERENCES app_users(email) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_applicant_profiles_email ON applicant_profiles(user_email);

-- 5. USER SESSIONS & AUDIT TRAIL TABLE
CREATE TABLE IF NOT EXISTS user_sessions (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  role TEXT NOT NULL,
  login_time BIGINT NOT NULL,
  last_heartbeat BIGINT NOT NULL,
  logout_time BIGINT,
  duration_seconds INTEGER DEFAULT 0,
  status TEXT DEFAULT 'active', -- 'active' | 'terminated' | 'logged_out'
  device_info TEXT,
  created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_user_sessions_email ON user_sessions(email);
CREATE INDEX IF NOT EXISTS idx_user_sessions_status ON user_sessions(status);

-- 6. SYSTEM SETTINGS & EMERGENCY LOCKDOWN TABLE
CREATE TABLE IF NOT EXISTS system_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now())
);

-- Initialize default website lockdown state to false
INSERT INTO system_settings (key, value)
VALUES ('website_lockdown', '{"isLocked": false, "reason": ""}'::jsonb)
ON CONFLICT (key) DO NOTHING;

-- 7. EMERGENCY CONTACTS TABLE (Official Government Escalation Desks & Helplines)
CREATE TABLE IF NOT EXISTS emergency_contacts (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  designation TEXT NOT NULL,
  department TEXT NOT NULL,
  tier TEXT NOT NULL, -- 'sos_helpline' | 'national_apex' | 'state_nodal' | 'district_grievance'
  state TEXT NOT NULL,
  district TEXT,
  phone TEXT NOT NULL,
  alternate_phone TEXT,
  email TEXT NOT NULL,
  office_address TEXT,
  operating_hours TEXT,
  escalation_scope TEXT,
  official_portal TEXT,
  is_24x7 BOOLEAN DEFAULT FALSE,
  priority_badge TEXT,
  created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_emergency_contacts_tier ON emergency_contacts(tier);
CREATE INDEX IF NOT EXISTS idx_emergency_contacts_state ON emergency_contacts(state);

-- 8. APP NOTIFICATIONS TABLE (Admin Broadcasts & Scheme Alerts)
CREATE TABLE IF NOT EXISTS app_notifications (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  category TEXT NOT NULL,
  priority TEXT NOT NULL,
  target_type TEXT NOT NULL,
  target_recipient TEXT,
  target_recipient_name TEXT,
  action_view TEXT,
  action_label TEXT,
  sent_by TEXT NOT NULL,
  read_by JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now())
);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES (HARDENED ZERO-TRUST)
-- ==============================================================================
ALTER TABLE schemes ENABLE ROW LEVEL SECURITY;
ALTER TABLE channel_partners ENABLE ROW LEVEL SECURITY;
ALTER TABLE app_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE applicant_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE system_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE emergency_contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE app_notifications ENABLE ROW LEVEL SECURITY;

-- Clean up any previous permissive policies
DROP POLICY IF EXISTS "Public Read Access for Schemes" ON schemes;
DROP POLICY IF EXISTS "Public Read Access for Channel Partners" ON channel_partners;
DROP POLICY IF EXISTS "Full Access Schemes" ON schemes;
DROP POLICY IF EXISTS "Full Access Channel Partners" ON channel_partners;
DROP POLICY IF EXISTS "Full Access App Users" ON app_users;
DROP POLICY IF EXISTS "Full Access Applicant Profiles" ON applicant_profiles;
DROP POLICY IF EXISTS "Full Access User Sessions" ON user_sessions;
DROP POLICY IF EXISTS "Full Access System Settings" ON system_settings;

-- Public Read-Only for Schemes, Channel Partners, and Emergency Contacts
CREATE POLICY "Public Read Schemes" ON schemes
  FOR SELECT TO anon, authenticated
  USING (true);

CREATE POLICY "Service Role Full Access Schemes" ON schemes
  FOR ALL TO service_role
  USING (true) WITH CHECK (true);

CREATE POLICY "Public Read Channel Partners" ON channel_partners
  FOR SELECT TO anon, authenticated
  USING (true);

CREATE POLICY "Service Role Full Access Channel Partners" ON channel_partners
  FOR ALL TO service_role
  USING (true) WITH CHECK (true);

CREATE POLICY "Public Read Emergency Contacts" ON emergency_contacts
  FOR SELECT TO anon, authenticated
  USING (true);

CREATE POLICY "Service Role Full Access Emergency Contacts" ON emergency_contacts
  FOR ALL TO service_role
  USING (true) WITH CHECK (true);

-- STRICT PRIVACY: App Users, Applicant Profiles, and User Sessions
-- Only the backend server (service_role) has access. Anon users CANNOT dump passwords or profiles!
CREATE POLICY "Service Role Full Access App Users" ON app_users
  FOR ALL TO service_role
  USING (true) WITH CHECK (true);

CREATE POLICY "Service Role Full Access Applicant Profiles" ON applicant_profiles
  FOR ALL TO service_role
  USING (true) WITH CHECK (true);

CREATE POLICY "Service Role Full Access User Sessions" ON user_sessions
  FOR ALL TO service_role
  USING (true) WITH CHECK (true);

-- System Settings: Public can read non-sensitive status (lockdown), mutations restricted to service_role
CREATE POLICY "Public Read System Settings" ON system_settings
  FOR SELECT TO anon, authenticated
  USING (key IN ('website_lockdown', 'emergency_contacts'));

CREATE POLICY "Service Role Full Access System Settings" ON system_settings
  FOR ALL TO service_role
  USING (true) WITH CHECK (true);

CREATE POLICY "Public Read App Notifications" ON app_notifications
  FOR SELECT TO anon, authenticated
  USING (true);

CREATE POLICY "Service Role Full Access App Notifications" ON app_notifications
  FOR ALL TO service_role
  USING (true) WITH CHECK (true);

