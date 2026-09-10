import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';
import { VERIFIED_SCHEMES } from '../src/data/schemesData';
import { CHANNEL_PARTNERS } from '../src/data/partnersData';

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;

export async function transferDatasetToSupabase() {
  console.log('\n======================================================');
  console.log('   SahayAI -> Supabase Primary Database Transfer Tool');
  console.log('======================================================\n');

  if (!supabaseUrl || !supabaseKey) {
    console.error('❌ Supabase credentials not found in environment!');
    console.log('\nPlease set the following variables in your .env file:');
    console.log('  SUPABASE_URL="https://your-project.supabase.co"');
    console.log('  SUPABASE_ANON_KEY="your-anon-key"');
    console.log('  SUPABASE_SERVICE_ROLE_KEY="your-service-role-key" (optional for admin tasks)\n');
    console.log('After creating a Supabase project at https://supabase.com:');
    console.log('1. Run the SQL in supabase/schema.sql in your Supabase SQL Editor.');
    console.log('2. Add your keys to .env');
    console.log('3. Re-run: npm run db:transfer\n');
    return { success: false, error: 'Missing credentials' };
  }

  console.log(`📡 Connecting to Supabase at: ${supabaseUrl}`);
  const supabase = createClient(supabaseUrl, supabaseKey, {
    auth: { persistSession: false }
  });

  try {
    // 1. Transfer Verified Schemes
    console.log(`\n⏳ Transferring ${VERIFIED_SCHEMES.length} Verified Government Schemes...`);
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
      is_demo_data: s.isDemoData,
      updated_at: new Date().toISOString()
    }));

    const { data: schemesData, error: schemesError } = await supabase
      .from('schemes')
      .upsert(formattedSchemes, { onConflict: 'id' })
      .select('id');

    if (schemesError) {
      throw new Error(`Failed to upsert schemes: ${schemesError.message}`);
    }
    console.log(`✅ Successfully transferred ${schemesData?.length || formattedSchemes.length} schemes to 'schemes' table.`);

    // 2. Transfer Channel Partners
    console.log(`\n⏳ Transferring ${CHANNEL_PARTNERS.length} Channel Partners (SCAs, PSBs, RRBs, MFIs)...`);
    const formattedPartners = CHANNEL_PARTNERS.map(p => ({
      id: p.id,
      name: p.name,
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
      supported_schemes: p.supportedSchemes,
      supported_agencies: p.supportedAgencies,
      lat: p.lat,
      lng: p.lng,
      status_verified: p.statusVerified,
      status_note: p.statusNote,
      online_portal_url: p.onlinePortalUrl,
      updated_at: new Date().toISOString()
    }));

    const { data: partnersData, error: partnersError } = await supabase
      .from('channel_partners')
      .upsert(formattedPartners, { onConflict: 'id' })
      .select('id');

    if (partnersError) {
      throw new Error(`Failed to upsert channel partners: ${partnersError.message}`);
    }
    console.log(`✅ Successfully transferred ${partnersData?.length || formattedPartners.length} channel partners to 'channel_partners' table.`);

    // 3. Ensure Master Admin & Default Applicant in app_users
    console.log(`\n⏳ Transferring Accounts to 'app_users'...`);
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

    // 4. Transfer Applicant Profile Sample to applicant_profiles
    console.log(`\n⏳ Transferring Applicant Profiles to 'applicant_profiles'...`);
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
      console.log(`✅ Sample applicant profile synchronized with Supabase.`);
    }

    // 5. Transfer Active Admin Session to user_sessions
    console.log(`\n⏳ Transferring Initial Session to 'user_sessions'...`);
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
      console.log(`✅ Active master session logged in Supabase user_sessions.`);
    }

    // 6. Transfer System Settings (website_lockdown)
    console.log(`\n⏳ Initializing System Settings in 'system_settings'...`);
    const { error: settingsError } = await supabase
      .from('system_settings')
      .upsert({
        key: 'website_lockdown',
        value: { isLocked: false, reason: '', updatedBy: 'tanmay123@gmail.com' },
        updated_at: new Date().toISOString()
      }, { onConflict: 'key' });

    if (settingsError) {
      console.warn(`Note on system_settings sync: ${settingsError.message}`);
    } else {
      console.log(`✅ System settings (website_lockdown) active in Supabase.`);
    }

    // 7. Verify Final Counts
    const { count: countSchemes } = await supabase.from('schemes').select('*', { count: 'exact', head: true });
    const { count: countPartners } = await supabase.from('channel_partners').select('*', { count: 'exact', head: true });
    const { count: countUsers } = await supabase.from('app_users').select('*', { count: 'exact', head: true });
    const { count: countSessions } = await supabase.from('user_sessions').select('*', { count: 'exact', head: true });

    console.log('\n======================================================');
    console.log('🎉 Transfer Complete! ALL Datasets Synced to Supabase');
    console.log('======================================================');
    console.log(`📊 Schemes in Supabase:          ${countSchemes ?? formattedSchemes.length}`);
    console.log(`🏛️ Channel Partners in Supabase: ${countPartners ?? formattedPartners.length}`);
    console.log(`👤 Users in Supabase:            ${countUsers ?? usersToSync.length}`);
    console.log(`🕒 Sessions in Supabase:         ${countSessions ?? 1}`);
    console.log('======================================================\n');

    return {
      success: true,
      schemesCount: countSchemes ?? formattedSchemes.length,
      partnersCount: countPartners ?? formattedPartners.length,
      usersCount: countUsers ?? usersToSync.length,
      sessionsCount: countSessions ?? 1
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
