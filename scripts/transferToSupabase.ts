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

    // 3. Ensure Master Admin in app_users
    console.log(`\n⏳ Ensuring Master Admin (tanmay123@gmail.com) in 'app_users'...`);
    const { error: userError } = await supabase
      .from('app_users')
      .upsert({
        email: 'tanmay123@gmail.com',
        name: 'Tanmay (Super Administrator)',
        password: '123@123',
        role: 'Admin',
        is_permanent: true,
        is_terminated: false,
        updated_at: new Date().toISOString()
      }, { onConflict: 'email' });

    if (userError) {
      console.warn(`Note on app_users seed: ${userError.message}`);
    } else {
      console.log(`✅ Master Admin verified in Supabase.`);
    }

    // 4. Verify Final Counts
    const { count: countSchemes } = await supabase.from('schemes').select('*', { count: 'exact', head: true });
    const { count: countPartners } = await supabase.from('channel_partners').select('*', { count: 'exact', head: true });

    console.log('\n======================================================');
    console.log('🎉 Transfer Complete! Supabase is now Primary Database');
    console.log('======================================================');
    console.log(`📊 Schemes in Supabase:          ${countSchemes ?? formattedSchemes.length}`);
    console.log(`🏛️ Channel Partners in Supabase: ${countPartners ?? formattedPartners.length}`);
    console.log('======================================================\n');

    return {
      success: true,
      schemesCount: countSchemes ?? formattedSchemes.length,
      partnersCount: countPartners ?? formattedPartners.length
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
