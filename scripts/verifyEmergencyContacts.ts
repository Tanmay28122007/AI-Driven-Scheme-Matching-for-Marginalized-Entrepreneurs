import { 
  EMERGENCY_CONTACTS, 
  getAllEmergencyContacts, 
  getEmergencyContactsByTier, 
  getEmergencyContactsByState 
} from '../src/data/emergencyContactsData';

console.log('--- 1. Testing Total Contacts ---');
const all = getAllEmergencyContacts();
console.log(`Total verified emergency contacts: ${all.length}`);
if (all.length < 15) throw new Error('Expected at least 15 emergency contacts');

console.log('\n--- 2. Testing Tiers ---');
const sos = getEmergencyContactsByTier('sos_helpline');
const apex = getEmergencyContactsByTier('national_apex');
const nodal = getEmergencyContactsByTier('state_nodal');
const dist = getEmergencyContactsByTier('district_grievance');

console.log(`SOS Helplines: ${sos.length}`);
console.log(`National Apex Corporations: ${apex.length}`);
console.log(`State Nodal SCAs: ${nodal.length}`);
console.log(`District Desks: ${dist.length}`);

if (sos.length === 0 || apex.length === 0 || nodal.length === 0) {
  throw new Error('All tiers must have verified records');
}

console.log('\n--- 3. Testing State Filter ---');
const statesToTest = ['Maharashtra', 'Rajasthan', 'Delhi', 'Tamil Nadu', 'Karnataka'];
for (const st of statesToTest) {
  const stContacts = getEmergencyContactsByState(st);
  console.log(`Contacts for ${st}: ${stContacts.length} (including National escalations)`);
  if (stContacts.length === 0) {
    throw new Error(`State ${st} should have at least national escalations available`);
  }
}

console.log('\n--- 4. Checking Critical Helplines ---');
const mosje = all.find(c => c.phone.includes('14566'));
const msme = all.find(c => c.phone.includes('1800-180-6763'));
const cyber = all.find(c => c.phone.includes('1930'));
const rbi = all.find(c => c.phone.includes('14448'));

console.log('MoSJE 14566:', mosje ? 'Found: ' + mosje.name : 'Missing');
console.log('MSME 1800-180-6763:', msme ? 'Found: ' + msme.name : 'Missing');
console.log('Cyber Fraud 1930:', cyber ? 'Found: ' + cyber.name : 'Missing');
console.log('RBI Ombudsman 14448:', rbi ? 'Found: ' + rbi.name : 'Missing');

if (!mosje || !msme || !cyber || !rbi) {
  throw new Error('Critical national emergency helplines are missing');
}

console.log('\n✅ ALL EMERGENCY CONTACTS VERIFIED SUCCESSFULLY!');
