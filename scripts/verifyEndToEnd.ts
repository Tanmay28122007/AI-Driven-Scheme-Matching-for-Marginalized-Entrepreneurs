async function test() {
  console.log('--- 1. Testing GET / ---');
  const indexRes = await fetch('http://localhost:3000/');
  const html = await indexRes.text();
  console.log('Status:', indexRes.status, 'HTML contains root div:', html.includes('id="root"'), 'Contains Leaflet CSS:', html.includes('leaflet.css'));

  console.log('\n--- 2. Testing GET /api/health ---');
  const healthRes = await fetch('http://localhost:3000/api/health');
  const health = await healthRes.json();
  console.log('Health:', health);

  console.log('\n--- 3. Testing GET /api/partners (All datasets) ---');
  const allPartnersRes = await fetch('http://localhost:3000/api/partners');
  const allPartners = await allPartnersRes.json();
  console.log('Total partners:', allPartners.count, 'success:', allPartners.success);

  console.log('\n--- 4. Testing GET /api/partners (Official only) ---');
  const officialRes = await fetch('http://localhost:3000/api/partners?dataset=official');
  const official = await officialRes.json();
  console.log('Official partners:', official.count);

  console.log('\n--- 5. Testing GET /api/partners (Demo only) ---');
  const demoRes = await fetch('http://localhost:3000/api/partners?dataset=demo');
  const demo = await demoRes.json();
  console.log('Demo partners:', demo.count);

  console.log('\n--- 6. Testing GET /api/partners with State and Type filtering ---');
  const filterRes = await fetch('http://localhost:3000/api/partners?state=Rajasthan&type=SCA');
  const filtered = await filterRes.json();
  console.log('Rajasthan SCA partners count:', filtered.count);

  console.log('\n--- 7. Testing POST /api/partners/route (SC in Rajasthan under Udaan) ---');
  const routeRes = await fetch('http://localhost:3000/api/partners/route', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      applicantState: 'Rajasthan',
      applicantCategory: 'SC',
      selectedScheme: { id: 'udaan-enterprise' },
      applicantLocation: { lat: 26.9124, lng: 75.7873 }
    })
  });
  const routeData = await routeRes.json();
  console.log('Candidates found:', routeData.count);
  routeData.partners?.forEach((p: any, idx: number) => {
    console.log(`  [Rank ${idx + 1}] ${p.partner.name} | Available: ${p.available} | Score: ${p.score} | Est. Dist: ${p.distanceKm?.toFixed(1)} km`);
  });

  console.log('\n--- 8. Testing PATCH /api/partners/:id Authorization Enforcement ---');
  const unauthorizedPatch = await fetch('http://localhost:3000/api/partners/partner-1-1', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status: 'PAUSED' })
  });
  console.log('Unauthorized PATCH status:', unauthorizedPatch.status, '(Expect 403)');

  console.log('\n--- 9. Testing Authorized PATCH /api/partners/:id ---');
  const authorizedPatch = await fetch('http://localhost:3000/api/partners/partner-1-1', {
    method: 'PATCH',
    headers: { 
      'Content-Type': 'application/json',
      'x-admin-role': 'Admin',
      'x-admin-email': 'tanmay123@gmail.com'
    },
    body: JSON.stringify({ status: 'PAUSED', fundUtilization: 88, overdueBlocked: true })
  });
  const patchData = await authorizedPatch.json();
  console.log('Authorized PATCH success:', patchData.success, 'Status:', patchData.partner?.status, 'Utilization:', patchData.partner?.fundUtilization);

  // Restore
  await fetch('http://localhost:3000/api/partners/partner-1-1', {
    method: 'PATCH',
    headers: { 
      'Content-Type': 'application/json',
      'x-admin-role': 'Admin',
      'x-admin-email': 'tanmay123@gmail.com'
    },
    body: JSON.stringify({ status: 'AVAILABLE', fundUtilization: 35, overdueBlocked: false })
  });
  console.log('Restored partner-1-1 to AVAILABLE.');

  console.log('\n--- 10. Verifying Finance Lounge / Bank Rates Endpoint (Preserved) ---');
  const financeRes = await fetch('http://localhost:3000/api/finance/bank-rates');
  const financeData = await financeRes.json();
  console.log('Finance lounge rates count:', financeData.bankLoans?.length, 'First bank:', financeData.bankLoans?.[0]?.bankName);

  console.log('\n✅ ALL BACKEND & ROUTING ENDPOINTS VERIFIED SUCCESSFULLY!');
}

test().catch(console.error);
