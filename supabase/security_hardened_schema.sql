-- ==============================================================================
-- ArthSetu MoSJE Concessional Scheme Matching Platform
-- Supabase Security-Hardened Database Schema & Strict Row-Level Security (RLS)
-- ==============================================================================
-- This script secures all database tables against unauthorized access,
-- closes any publicly exposed credentials/profiles, and enforces zero-trust RLS.
-- Execute this script in your Supabase SQL Editor: https://supabase.com/dashboard/project/rraumanfzlpzqmojergv/sql
-- ==============================================================================

-- 1. Create EMERGENCY_CONTACTS Table (if not already created)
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

-- 2. Create APP_NOTIFICATIONS Table (if not already created)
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

CREATE INDEX IF NOT EXISTS idx_app_notifications_target ON app_notifications(target_type, target_recipient);

-- ==============================================================================
-- 3. ENABLE ROW LEVEL SECURITY (RLS) ON ALL TABLES
-- ==============================================================================
ALTER TABLE schemes ENABLE ROW LEVEL SECURITY;
ALTER TABLE channel_partners ENABLE ROW LEVEL SECURITY;
ALTER TABLE app_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE applicant_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE system_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE emergency_contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE app_notifications ENABLE ROW LEVEL SECURITY;

-- ==============================================================================
-- 4. CLEAN UP / DROP ALL PREVIOUS PERMISSIVE POLICIES
-- ==============================================================================
DROP POLICY IF EXISTS "Public Read Access for Schemes" ON schemes;
DROP POLICY IF EXISTS "Public Read Access for Channel Partners" ON channel_partners;
DROP POLICY IF EXISTS "Full Access Schemes" ON schemes;
DROP POLICY IF EXISTS "Full Access Channel Partners" ON channel_partners;
DROP POLICY IF EXISTS "Full Access App Users" ON app_users;
DROP POLICY IF EXISTS "Full Access Applicant Profiles" ON applicant_profiles;
DROP POLICY IF EXISTS "Full Access User Sessions" ON user_sessions;
DROP POLICY IF EXISTS "Full Access System Settings" ON system_settings;
DROP POLICY IF EXISTS "Public Read Schemes" ON schemes;
DROP POLICY IF EXISTS "Public Read Channel Partners" ON channel_partners;
DROP POLICY IF EXISTS "Public Read Emergency Contacts" ON emergency_contacts;
DROP POLICY IF EXISTS "Public Read App Notifications" ON app_notifications;
DROP POLICY IF EXISTS "Public Read System Settings" ON system_settings;
DROP POLICY IF EXISTS "Service Role Full Access Schemes" ON schemes;
DROP POLICY IF EXISTS "Service Role Full Access Channel Partners" ON channel_partners;
DROP POLICY IF EXISTS "Service Role Full Access App Users" ON app_users;
DROP POLICY IF EXISTS "Service Role Full Access Applicant Profiles" ON applicant_profiles;
DROP POLICY IF EXISTS "Service Role Full Access User Sessions" ON user_sessions;
DROP POLICY IF EXISTS "Service Role Full Access System Settings" ON system_settings;
DROP POLICY IF EXISTS "Service Role Full Access Emergency Contacts" ON emergency_contacts;
DROP POLICY IF EXISTS "Service Role Full Access App Notifications" ON app_notifications;

-- ==============================================================================
-- 5. APPLY STRICT HARDENED SECURITY POLICIES
-- ==============================================================================

-- A. SCHEMES: Public read-only for beneficiaries. NO anonymous write/delete!
CREATE POLICY "Public Read Schemes" ON schemes
  FOR SELECT TO anon, authenticated
  USING (true);

CREATE POLICY "Service Role Full Access Schemes" ON schemes
  FOR ALL TO service_role
  USING (true) WITH CHECK (true);

-- B. CHANNEL PARTNERS: Public read-only. NO anonymous write/delete!
CREATE POLICY "Public Read Channel Partners" ON channel_partners
  FOR SELECT TO anon, authenticated
  USING (true);

CREATE POLICY "Service Role Full Access Channel Partners" ON channel_partners
  FOR ALL TO service_role
  USING (true) WITH CHECK (true);

-- C. EMERGENCY CONTACTS: Public read-only. NO anonymous write/delete!
CREATE POLICY "Public Read Emergency Contacts" ON emergency_contacts
  FOR SELECT TO anon, authenticated
  USING (true);

CREATE POLICY "Service Role Full Access Emergency Contacts" ON emergency_contacts
  FOR ALL TO service_role
  USING (true) WITH CHECK (true);

-- D. APP_USERS: 🔒 STRICTLY CONFIDENTIAL.
-- Passwords and credentials are NEVER exposed to anonymous or public queries.
-- All login and registration queries are processed by the secure backend server via service_role.
CREATE POLICY "Service Role Full Access App Users" ON app_users
  FOR ALL TO service_role
  USING (true) WITH CHECK (true);

-- E. APPLICANT_PROFILES: 🔒 STRICTLY PRIVATE.
-- Sensitive applicant caste, family income, and personal details cannot be harvested anonymously.
CREATE POLICY "Service Role Full Access Applicant Profiles" ON applicant_profiles
  FOR ALL TO service_role
  USING (true) WITH CHECK (true);

-- F. USER_SESSIONS: 🔒 STRICTLY PRIVATE.
-- Session tokens, device info, and audit trails cannot be viewed or hijacked anonymously.
CREATE POLICY "Service Role Full Access User Sessions" ON user_sessions
  FOR ALL TO service_role
  USING (true) WITH CHECK (true);

-- G. SYSTEM_SETTINGS: Public read-only for non-sensitive public state (lockdown/helpline).
-- Mutation is strictly restricted to service_role / authorized administrator.
CREATE POLICY "Public Read System Settings" ON system_settings
  FOR SELECT TO anon, authenticated
  USING (key IN ('website_lockdown', 'emergency_contacts'));

CREATE POLICY "Service Role Full Access System Settings" ON system_settings
  FOR ALL TO service_role
  USING (true) WITH CHECK (true);

-- H. APP_NOTIFICATIONS: Notifications read-only for public, managed by service_role
CREATE POLICY "Public Read App Notifications" ON app_notifications
  FOR SELECT TO anon, authenticated
  USING (true);

CREATE POLICY "Service Role Full Access App Notifications" ON app_notifications
  FOR ALL TO service_role
  USING (true) WITH CHECK (true);

-- ==============================================================================
-- 6. VERIFICATION QUERY (Run this to confirm RLS is ENABLED on all tables)
-- ==============================================================================
SELECT 
  tablename, 
  rowsecurity AS rls_enabled 
FROM pg_tables 
WHERE schemaname = 'public';
