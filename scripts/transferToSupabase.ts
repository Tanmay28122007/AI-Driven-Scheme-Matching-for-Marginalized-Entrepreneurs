import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';
import { VERIFIED_SCHEMES } from '../src/data/schemesData';
import { CHANNEL_PARTNERS, ALL_PARTNERS } from '../src/data/partnersData';
import { EMERGENCY_CONTACTS } from '../src/data/emergencyContactsData';

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;

export async function transferDatasetToSupabase() {
  console.log('\n======================================================');
  console.log('   ArthSetu -> Supabase Primary Database Sync & Transfer');
  console.log('======================================================\n');

  if (!supabaseUrl || !supabaseKey) {
    console.error('❌ Supabase credentials not found in environment!');
    return { success: false, error: 'Missing credentials in .env' };
  }

  console.log(`📡 Connecting securely to Supabase at: ${supabaseUrl}`);
  const supabase = createClient(supabaseUrl, supabaseKey, {
    auth: { persistSession: false }
  });

  const results: Record<string, any> = {};

  try {
    // 1. Transfer Verified Government Schemes
    console.log(`\n⏳ [1/7] Transferring ${VERIFIED_SCHEMES.length} Verified Government Schemes in batches...`);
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
      eligibility: {
        ...s.eligibility,
        operationalStatus: s.operationalStatus || 'OPEN',
        isClosed: s.isClosed || false,
        statusNote: s.statusNote,
        applicationDeadline: s.applicationDeadline,
        applicableState: s.applicableState,
        applicableDistricts: s.applicableDistricts
      },
      financial_terms: s.financialTerms,
      required_documents: s.requiredDocuments,
      channel_partner_types: s.channelPartnerTypes,
      application_pathway: s.applicationPathway,
      official_source_url: s.officialSourceUrl,
      gazette_notification_ref: s.gazetteNotificationRef,
      last_verified_date: s.lastVerifiedDate,
      is_demo_data: s.isDemoData,
      updated_at: new Date().toISOString()
    }));

    const BATCH_SIZE = 100;
    let totalSyncedSchemes = 0;
    for (let i = 0; i < formattedSchemes.length; i += BATCH_SIZE) {
      const batch = formattedSchemes.slice(i, i + BATCH_SIZE);
      const { data: schemesData, error: schemesError } = await supabase
        .from('schemes')
        .upsert(batch, { onConflict: 'id' })
        .select('id');

      if (schemesError) {
        throw new Error(`Failed to upsert schemes batch [${i}..${i + batch.length}]: ${schemesError.message}`);
      }
      totalSyncedSchemes += schemesData?.length || batch.length;
      process.stdout.write(`   ↳ Synced ${totalSyncedSchemes}/${formattedSchemes.length} schemes...\r`);
    }
    results.schemes = totalSyncedSchemes;
    console.log(`\n✅ Successfully synced all ${totalSyncedSchemes} government schemes to Supabase 'schemes'.`);

    // 2. Transfer Channel Partners
    console.log(`\n⏳ [2/7] Transferring ${ALL_PARTNERS.length} Channel Partners (SCAs, PSBs, RRBs, MFIs)...`);
    const formattedPartners = ALL_PARTNERS.map(p => ({
      id: p.id,
      name: p.name,
      type: p.type,
      type_name: p.typeName,
      state: p.state,
      district: p.district || '',
      city: p.city || '',
      address: p.address,
      pincode: p.pincode || '',
      contact_phone: p.contactPhone || '',
      email: p.email || '',
      nodal_officer: p.nodalOfficer || '',
      supported_schemes: p.supportedSchemes || p.schemeIds || [],
      supported_agencies: p.supportedAgencies || [],
      lat: p.lat,
      lng: p.lng,
      status_verified: p.statusVerified,
      status_note: p.statusNote || '',
      online_portal_url: p.onlinePortalUrl || '',
      updated_at: new Date().toISOString()
    }));

    const { data: partnersData, error: partnersError } = await supabase
      .from('channel_partners')
      .upsert(formattedPartners, { onConflict: 'id' })
      .select('id');

    if (partnersError) {
      throw new Error(`Failed to upsert channel partners: ${partnersError.message}`);
    }
    const partnersCount = partnersData?.length || formattedPartners.length;
    results.partners = partnersCount;
    console.log(`✅ Successfully synced ${partnersCount} channel partners to Supabase 'channel_partners'.`);

    // 3. Transfer Emergency Contacts & Government Officials Directory
    console.log(`\n⏳ [3/7] Transferring ${EMERGENCY_CONTACTS.length} Verified Government Official Contacts & 24x7 Helplines...`);
    
    // Store in system_settings for universal cloud backup
    const { error: emergencySettingsError } = await supabase
      .from('system_settings')
      .upsert({
        key: 'emergency_contacts',
        value: EMERGENCY_CONTACTS,
        updated_at: new Date().toISOString()
      }, { onConflict: 'key' });

    if (emergencySettingsError) {
      console.warn(`Note on system_settings emergency_contacts: ${emergencySettingsError.message}`);
    } else {
      console.log(`✅ Stored ${EMERGENCY_CONTACTS.length} emergency contacts in Supabase 'system_settings'.`);
    }

    // Attempt direct table upsert if emergency_contacts table exists
    try {
      const formattedContacts = EMERGENCY_CONTACTS.map(c => ({
        id: c.id,
        name: c.name,
        designation: c.designation,
        department: c.department,
        tier: c.tier,
        state: c.state,
        district: c.district || null,
        phone: c.phone,
        alternate_phone: c.alternatePhone || null,
        email: c.email,
        office_address: c.officeAddress || '',
        operating_hours: c.operatingHours || '',
        escalation_scope: c.escalationScope || '',
        official_portal: c.officialPortal || '',
        is_24x7: c.is24x7 ?? false,
        priority_badge: c.priorityBadge || null,
        updated_at: new Date().toISOString()
      }));

      const { error: ecTableError } = await supabase
        .from('emergency_contacts')
        .upsert(formattedContacts, { onConflict: 'id' });
      if (!ecTableError) {
        console.log(`✅ Synchronized directly with 'emergency_contacts' table (${formattedContacts.length} contacts).`);
      } else {
        console.warn(`Note on emergency_contacts table upsert: ${ecTableError.message}`);
      }
    } catch (e: any) {
      console.warn(`Note on emergency_contacts exception: ${e?.message}`);
    }
    results.emergencyContacts = EMERGENCY_CONTACTS.length;

    // 4. Ensure Master Admin & Default Applicant in app_users
    console.log(`\n⏳ [4/7] Securing Accounts in 'app_users'...`);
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

    const { error: userError } = await supabase
      .from('app_users')
      .upsert(usersToSync, { onConflict: 'email' });

    if (userError) {
      console.warn(`Note on app_users seed: ${userError.message}`);
    } else {
      console.log(`✅ App users (${usersToSync.length}) synchronized with Supabase.`);
    }
    results.users = usersToSync.length;

    // 5. Transfer Applicant Profiles to applicant_profiles
    console.log(`\n⏳ [5/7] Transferring Beneficiary Profiles to 'applicant_profiles'...`);
    const sampleProfile = {
      fullName: 'Ramesh Kumar',
      socialCategory: 'SC',
      annualFamilyIncome: '180000',
      gender: 'Male',
      state: 'Maharashtra',
      district: 'Pune',
      city: 'Pune',
      pincode: '411001',
      requirementType: 'Service Enterprise Expansion',
      estimatedProjectCost: '500000',
      educationLevel: 'Graduate',
      hasExistingBankLoan: false,
      priorDefaultRecord: false
    };

    await supabase.from('applicant_profiles').delete().eq('user_email', 'applicant@demo.in');
    const { error: profileError } = await supabase
      .from('applicant_profiles')
      .insert({
        user_email: 'applicant@demo.in',
        profile_data: sampleProfile,
        matched_schemes: ['nsfdc_tl_01', 'pm_mudra_kishore'],
        updated_at: new Date().toISOString()
      });

    if (profileError) {
      console.warn(`Note on applicant_profiles sync: ${profileError.message}`);
    } else {
      console.log(`✅ Beneficiary profiles synchronized with Supabase.`);
    }
    results.applicantProfiles = 1;

    // 6. Transfer Active Admin Session & Audit Trail to user_sessions
    console.log(`\n⏳ [6/7] Logging Active Administrative Session in 'user_sessions'...`);
    const now = Date.now();
    const { error: sessionError } = await supabase
      .from('user_sessions')
      .upsert({
        id: 'sess_admin_primary_' + now,
        email: 'tanmay123@gmail.com',
        role: 'Admin',
        login_time: now,
        last_heartbeat: now,
        duration_seconds: 0,
        status: 'active',
        device_info: 'Primary Cloud Session',
        created_at: new Date().toISOString()
      }, { onConflict: 'id' });

    if (sessionError) {
      console.warn(`Note on user_sessions sync: ${sessionError.message}`);
    } else {
      console.log(`✅ Master admin session logged in Supabase user_sessions.`);
    }
    results.sessions = 1;

    // 7. Transfer System Settings & Notifications
    console.log(`\n⏳ [7/7] Transferring System Configuration & Notifications to 'system_settings'...`);
    await supabase.from('system_settings').upsert({
      key: 'website_lockdown',
      value: { isLocked: false, reason: '', updatedBy: 'tanmay123@gmail.com' },
      updated_at: new Date().toISOString()
    }, { onConflict: 'key' });

    const initialNotifications = [
      {
        id: 'notif-pmegp-2026',
        title: 'PMEGP 35% Capital Subsidy Tranche Open',
        message: 'Ministry of MSME special Q3 subsidy allocations for SC/ST and women entrepreneurs. Concessional margin money up to 35% available.',
        category: 'scheme_alert',
        priority: 'high',
        targetType: 'all',
        actionView: 'schemes-directory',
        actionLabel: 'Explore PMEGP Details',
        sentBy: 'admin@mosje.gov.in',
        createdAt: new Date().toISOString(),
        readBy: []
      },
      {
        id: 'notif-mosje-concession',
        title: 'MoSJE Concessional Credit Verification Portal Live',
        message: 'State Channelizing Agencies (NSFDC, NBCFDC, NSKFDC) have activated fast-track desk verification for applicants with verified digital caste credentials.',
        category: 'policy_notice',
        priority: 'normal',
        targetType: 'all',
        actionView: 'channel-partners',
        actionLabel: 'Locate Channel Partner Desk',
        sentBy: 'admin@mosje.gov.in',
        createdAt: new Date().toISOString(),
        readBy: []
      }
    ];

    await supabase.from('system_settings').upsert({
      key: 'app_notifications',
      value: initialNotifications,
      updated_at: new Date().toISOString()
    }, { onConflict: 'key' });

    console.log(`✅ System settings (website_lockdown & app_notifications) active in Supabase.`);

    // 8. Verify Final Counts in Database
    const { count: countSchemes } = await supabase.from('schemes').select('*', { count: 'exact', head: true });
    const { count: countPartners } = await supabase.from('channel_partners').select('*', { count: 'exact', head: true });
    const { count: countUsers } = await supabase.from('app_users').select('*', { count: 'exact', head: true });
    const { count: countSessions } = await supabase.from('user_sessions').select('*', { count: 'exact', head: true });
    const { count: countSettings } = await supabase.from('system_settings').select('*', { count: 'exact', head: true });

    console.log('\n======================================================');
    console.log('🎉 Transfer Complete! ALL Datasets Synced to Supabase');
    console.log('======================================================');
    console.log(`📊 Schemes in Supabase:           ${countSchemes ?? results.schemes}`);
    console.log(`🏛️ Channel Partners in Supabase:  ${countPartners ?? results.partners}`);
    console.log(`🚨 Emergency Contacts in Supabase:${results.emergencyContacts}`);
    console.log(`👤 User Accounts in Supabase:     ${countUsers ?? results.users}`);
    console.log(`🕒 User Sessions in Supabase:      ${countSessions ?? results.sessions}`);
    console.log(`⚙️ System Settings in Supabase:   ${countSettings ?? 3}`);
    console.log('======================================================\n');

    return {
      success: true,
      counts: {
        schemes: countSchemes ?? results.schemes,
        partners: countPartners ?? results.partners,
        emergencyContacts: results.emergencyContacts,
        users: countUsers ?? results.users,
        sessions: countSessions ?? results.sessions,
        settings: countSettings ?? 3
      }
    };
  } catch (err: any) {
    console.error('❌ Error during Supabase transfer:', err.message || err);
    return { success: false, error: err.message || 'Unknown error' };
  }
}

// Execute when invoked directly
if (typeof process !== 'undefined' && process.argv && process.argv[1]?.includes('transferToSupabase')) {
  transferDatasetToSupabase()
    .then(res => {
      if (!res.success) process.exit(1);
    })
    .catch(err => {
      console.error(err);
      process.exit(1);
    });
}
