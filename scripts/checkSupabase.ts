import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

interface TableCheckResult {
  table: string;
  exists: boolean;
  count: number;
  error?: string;
}

async function runSupabaseCheck() {
  console.log('='.repeat(65));
  console.log('          ARTHSETU - SUPABASE INTEGRATION HEALTH CHECK');
  console.log('='.repeat(65));

  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '';
  const anonKey = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY || '';
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

  console.log('\n1. ENVIRONMENT CONFIGURATION:');
  console.log('-----------------------------');
  console.log(`• URL configured:            ${supabaseUrl ? `YES (${supabaseUrl})` : 'NO ❌'}`);
  console.log(`• Anon / Public Key:         ${anonKey ? `YES (${anonKey.substring(0, 15)}...)` : 'NO ❌'}`);
  console.log(`• Service Role Key:          ${serviceRoleKey ? `YES (${serviceRoleKey.substring(0, 15)}...)` : 'NO (Optional for backend admin)'}`);

  if (!supabaseUrl || !anonKey) {
    console.error('\n❌ ERROR: Supabase URL or Anon key is missing in .env!');
    process.exit(1);
  }

  // 2. Client-side Anon Connection Check
  console.log('\n2. PUBLIC (ANON) CLIENT CONNECTIVITY & RLS POLICIES:');
  console.log('----------------------------------------------------');
  const anonClient = createClient(supabaseUrl, anonKey, { auth: { persistSession: false } });

  const anonStart = Date.now();
  try {
    const { count, error } = await anonClient
      .from('schemes')
      .select('id', { count: 'exact', head: true });
    const latency = Date.now() - anonStart;
    
    if (error) {
      console.log(`• Anon Client Ping:        FAILED ❌ (${error.message})`);
    } else {
      console.log(`• Anon Client Ping:        SUCCESS ✅ (${latency}ms roundtrip)`);
      console.log(`• Public read on schemes:  ALLOWED (${count ?? 0} rows found)`);
    }
  } catch (err: any) {
    console.log(`• Anon Client Ping:        NETWORK ERROR ❌ (${err.message})`);
  }

  // Test RLS protection on sensitive app_users table with anon client
  try {
    const { data, error } = await anonClient.from('app_users').select('id, email, password').limit(1);
    if (error) {
      console.log(`• RLS on app_users:        ACTIVE & SECURED ✅ (Access restricted: ${error.message})`);
    } else if (data && data.length > 0) {
      console.log(`• RLS on app_users:        ⚠️ WARNING: Anon client could read user records. Consider applying security_hardened_schema.sql`);
    } else {
      console.log(`• RLS on app_users:        PROTECTED or EMPTY TABLE ✅ (0 rows returned to anon)`);
    }
  } catch (err: any) {
    console.log(`• RLS on app_users:        Error verifying: ${err.message}`);
  }

  // 3. Service Role Admin Client Checks
  const effectiveAdminClient = serviceRoleKey
    ? createClient(supabaseUrl, serviceRoleKey, { auth: { persistSession: false } })
    : anonClient;

  console.log(`\n3. DATABASE TABLES & RECORD COUNTS (${serviceRoleKey ? 'via Service Role' : 'via Anon Client'}):`);
  console.log('----------------------------------------------------');

  const tablesToCheck = [
    'schemes',
    'channel_partners',
    'emergency_contacts',
    'app_users',
    'applicant_profiles',
    'user_sessions',
    'system_settings',
    'app_notifications'
  ];

  const results: TableCheckResult[] = [];

  for (const table of tablesToCheck) {
    try {
      const { count, error } = await effectiveAdminClient
        .from(table)
        .select('id', { count: 'exact', head: true });

      if (error) {
        // Retry without selecting 'id' in case primary key has different name (e.g. key for system_settings)
        const retry = await effectiveAdminClient
          .from(table)
          .select('*', { count: 'exact', head: true });

        if (retry.error) {
          results.push({
            table,
            exists: false,
            count: 0,
            error: retry.error.message
          });
        } else {
          results.push({
            table,
            exists: true,
            count: retry.count ?? 0
          });
        }
      } else {
        results.push({
          table,
          exists: true,
          count: count ?? 0
        });
      }
    } catch (err: any) {
      results.push({
        table,
        exists: false,
        count: 0,
        error: err.message
      });
    }
  }

  for (const res of results) {
    if (res.exists) {
      const countStr = `${res.count} record${res.count === 1 ? '' : 's'}`;
      const statusIcon = res.count > 0 ? '✅' : '⚪ (empty)';
      console.log(`• ${res.table.padEnd(22)} : ${statusIcon} ${countStr}`);
    } else {
      console.log(`• ${res.table.padEnd(22)} : ❌ Missing or inaccessible (${res.error})`);
    }
  }

  // 4. Sample Record Verification
  console.log('\n4. DATA SAMPLE VALIDATION:');
  console.log('---------------------------');
  try {
    const { data: sampleScheme } = await effectiveAdminClient
      .from('schemes')
      .select('id, name, issuing_agency')
      .limit(1);

    if (sampleScheme && sampleScheme.length > 0) {
      console.log(`• Scheme Sample:          "${sampleScheme[0].name}" [${sampleScheme[0].issuing_agency}]`);
    } else {
      console.log('• Scheme Sample:          None found in database.');
    }

    const { data: samplePartner } = await effectiveAdminClient
      .from('channel_partners')
      .select('id, name, type, state')
      .limit(1);

    if (samplePartner && samplePartner.length > 0) {
      console.log(`• Partner Sample:         "${samplePartner[0].name}" [${samplePartner[0].type} - ${samplePartner[0].state}]`);
    } else {
      console.log('• Partner Sample:         None found in database.');
    }

    const { data: sampleContact } = await effectiveAdminClient
      .from('emergency_contacts')
      .select('id, name, tier, phone')
      .limit(1);

    if (sampleContact && sampleContact.length > 0) {
      console.log(`• Contact Sample:         "${sampleContact[0].name}" [${sampleContact[0].tier}] - ${sampleContact[0].phone}`);
    } else {
      console.log('• Contact Sample:         None found in database.');
    }
  } catch (err: any) {
    console.log(`• Sample Validation Error: ${err.message}`);
  }

  console.log('\n' + '='.repeat(65));
  const allCoreExist = results.filter(r => ['schemes', 'channel_partners'].includes(r.table)).every(r => r.exists && r.count > 0);
  if (allCoreExist) {
    console.log('🎉 OVERALL STATUS: Supabase is CONNECTED and POPULATED with data!');
  } else {
    console.log('⚠️ OVERALL STATUS: Supabase is reachable, but tables may need migration or dataset transfer.');
    console.log('Tip: Run `npm run db:transfer` if you want to sync all schemes, partners & emergency contacts.');
  }
  console.log('='.repeat(65) + '\n');
}

runSupabaseCheck().catch(err => {
  console.error('Fatal check error:', err);
});
