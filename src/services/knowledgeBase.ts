import { VERIFIED_SCHEMES } from '../data/schemesData';
import { SchemeDefinition } from '../types';

export function findTopSchemesForQuery(message: string, applicantContext?: any): SchemeDefinition[] {
  const qLower = (message || '').toLowerCase();
  const STOPWORDS = new Set([
    'scheme', 'schemes', 'yojana', 'yojna', 'loan', 'loans', 'government', 'sarkari',
    'mujhe', 'batao', 'baata', 'chahiye', 'category', 'apply', 'karna', 'kare', 'please',
    'tell', 'which', 'what', 'about', 'for', 'the', 'and', 'with', 'any', 'some', 'details',
    'info', 'information', 'help', 'liye', 'wala', 'wali', 'mein', 'main', 'hai', 'hain',
    'kya', 'kaise', 'hoga', 'bataiye', 'dijiye', 'show', 'give', 'list', 'are', 'can', 'get',
    'from', 'this', 'that', 'there', 'here', 'also', 'into', 'over', 'after', 'before', 'as', 'koi'
  ]);
  const queryTokens = qLower.split(/[^a-zA-Z0-9]+/).filter(t => t.length >= 3 && !STOPWORDS.has(t));

  const isSC = /\b(sc|scheduled caste|dalit)\b/i.test(qLower) || applicantContext?.socialCategory?.toLowerCase() === 'sc';
  const isST = /\b(st|scheduled tribe|adivasi)\b/i.test(qLower) || applicantContext?.socialCategory?.toLowerCase() === 'st';
  const isOBC = /\b(obc|backward)\b/i.test(qLower) || applicantContext?.socialCategory?.toLowerCase() === 'obc';
  const isWomen = /\b(women|woman|mahila|female|girl)\b/i.test(qLower) || applicantContext?.gender?.toLowerCase() === 'female';
  const isSafai = /\b(safai|sanitation|scavenger|swachhta)\b/i.test(qLower);
  const isDivyang = /\b(divyang|pwd|disability|handicapped)\b/i.test(qLower);

  const scoredSchemes = VERIFIED_SCHEMES.map(s => {
    let score = 0;
    const nameLower = s.name.toLowerCase();
    const stateLower = (s.applicableState || '').toLowerCase();
    const agencyLower = (s.issuingAgency || '').toLowerCase();
    const distLower = (s.applicableDistricts || []).join(' ').toLowerCase();
    const cats = (s.eligibility?.allowedCategories || []).map(c => c.toLowerCase());

    if (isSC) {
      if (cats.includes('sc') || cats.includes('all')) score += 8;
      if (nameLower.includes('dalit') || nameLower.includes('nsfdc')) score += 20;
    }
    if (isST && (cats.includes('st') || cats.includes('all'))) score += 8;
    if (isOBC && (cats.includes('obc') || cats.includes('all'))) score += 8;
    if (isWomen) {
      if (cats.includes('women') || (s.targetBeneficiaries || []).some(b => b.toLowerCase().includes('women'))) score += 15;
      if (nameLower.includes('mahila') || nameLower.includes('swarnima') || nameLower.includes('women')) score += 20;
    }
    if (isSafai && (cats.includes('safai_karamchari') || nameLower.includes('safai') || nameLower.includes('nskfdc'))) score += 20;
    if (isDivyang && (cats.includes('divyangjan') || nameLower.includes('divyang') || nameLower.includes('ndfdc'))) score += 20;

    for (const token of queryTokens) {
      if (distLower.includes(token)) score += 30;
      if (stateLower.includes(token)) score += 20;
      if (nameLower.includes(token)) score += 15;
      if (agencyLower.includes(token)) score += 6;
    }

    return { scheme: s, score };
  });

  scoredSchemes.sort((a, b) => b.score - a.score);
  return scoredSchemes.filter(item => item.score > 5).slice(0, 5).map(item => item.scheme);
}

// Deterministic, high-quality knowledge-base response generator for zero-failure fallback
export function generateKnowledgeBaseResponse(message: string, applicantContext?: any, _language: string = 'en'): string {
  const query = (message || '').toLowerCase().trim();

  const specificSchemes = findTopSchemesForQuery(message, applicantContext);
  if (specificSchemes.length > 0) {
    const list = specificSchemes.map((s, idx) => 
`* **${idx + 1}. ${s.name}** (${s.hindiName || s.code})
  * **Max Concessional Loan/Grant:** ₹${(s.financialTerms.maxLoanAmount / 100000).toFixed(1)} Lakhs
  * **Concessional Interest Rate:** ${s.financialTerms.interestRateStandard}% p.a.${s.financialTerms.interestRateConcessionalWomen ? ` (Special ${s.financialTerms.interestRateConcessionalWomen}% for Women)` : ''}
  * **Authorized Agency / SCA:** ${s.agencyFullName || s.issuingAgency}
  * **Jurisdiction / State:** ${s.applicableState || 'All India'}`
    ).join('\n\n');

    return `### Top Matching Government Schemes for You:

${list}

**How to Apply:**
1. Collect your Category/Caste Certificate, Income Certificate, and Aadhaar/Bank Passbook.
2. Submit your application through the designated State Channelizing Agency (SCA), DIC, or local District Office.
3. Once approved, the concessional loan will be routed to your linked bank account.

*(Note: Recommendation ≠ Loan Approval. Official verification rests with the authorized Channel Partner upon document verification.)*`;
  }

  if (query.includes('channelizing') || query.includes('sca') || query.includes('state channel') || query.includes('channel partner') || query.includes('how do i apply')) {
    return `### How to Apply Through State Channelizing Agencies (SCAs):

State Channelizing Agencies (SCAs) are state-level nodal corporations designated by the Ministry of Social Justice and Empowerment (MoSJE) to implement apex concessional schemes (NSFDC, NBCFDC, NSKFDC, NMDFC).

**1. Identify Your Designated State Channelizing Agency:**
- **Rajasthan:** Rajasthan SC & ST Development Co-op Corp (Anuja Nigam)
- **Maharashtra:** MPBCDC (OBC), LASDC (SC), Sant Rohidas Charmodyog (Leather artisans)
- **Delhi:** DSCFDC (Ambedkar Bhawan, Sector 16 Rohini)
- **Tamil Nadu:** TAHDCO (SC/ST) & TABCEDCO (BC/MBC)
- **Telangana:** TSSCCFC (SC), TRICOR (ST), TSBCCDC (BC)
- **Uttar Pradesh:** UP Scheduled Castes Finance & Development Corp
- *Tip: Open the **Partner Map** tab in ArthSetu to view exact addresses, GPS coordinates, and nodal officer phone numbers.*

**2. Mandatory Document Dossier:**
- **Category / Community Certificate** issued by competent Tehsildar or SDM
- **Income Certificate** (within scheme ceiling or BPL criteria)
- **Aadhaar Card & PAN Card** (Mobile linked)
- **Bank Account Passbook / Statement** (Active for 6+ months)
- **Detailed Project Report (DPR) / Quotation** from recognized machinery/tool vendor

**3. Submission & Sanction Flow:**
1. Submit your application online via the State SCA portal or physically at your District SCA / DIC office.
2. District SCA verification officer conducts preliminary scrutiny of KYC and project feasibility.
3. The SCA forwards the sanctioned allocation to the participating Public Sector Bank (PSB) or Regional Rural Bank (RRB).
4. Loan is disbursed at **4% to 6% p.a. concessional interest** (with 1% additional concession for women entrepreneurs).

*(Note: Recommendation ≠ Loan Approval. Official sanction rests with the authorized Channel Partner upon physical document verification.)*`;
  }

  if (query.includes('mudra') || query.includes('pmegp') || query.includes('stand') || query.includes('subsidy') || query.includes('vishwakarma')) {
    return `### Central Open Schemes & Capital Subsidies:

1. **PMEGP (Prime Minister Employment Generation Programme):**
   - **Loan Limit:** Up to ₹50 Lakhs (Manufacturing) / ₹20 Lakhs (Services).
   - **Capital Subsidy:** 25% (Urban) / 35% (Rural) for marginalized categories (SC/ST/OBC/Women/Minority/Divyangjan).
   - **Own Contribution:** Only 5% required for special category promoters.

2. **Pradhan Mantri MUDRA Yojana (PMMY):**
   - **Shishu:** Up to ₹50,000 (No collateral, micro-trade setup).
   - **Kishore:** ₹50,001 to ₹5,00,000 (Equipment & working capital).
   - **Tarun:** ₹5,00,001 to ₹20,00,000 (Business expansion).

3. **PM Vishwakarma Scheme:**
   - Up to ₹3 Lakhs collateral-free enterprise loan at a subsidized 5% interest rate.
   - ₹15,000 free modern toolkit grant + 5-day skill stipend (₹500/day) for 18 traditional artisan trades.

4. **Stand-Up India:**
   - ₹10 Lakhs to ₹1 Crore composite loan for greenfield manufacturing, service, or trading enterprises owned by SC/ST or Women entrepreneurs.

*(Explore the full 1,000 Schemes Directory or simulate your monthly EMI in the Finance Lounge.)*`;
  }

  if (query.includes('sc') || query.includes('st') || query.includes('obc') || query.includes('women') || query.includes('safai') || query.includes('divyang')) {
    return `### Targeted Concessional Assistance by Social Category:

- **Scheduled Castes (NSFDC):** Term loans up to ₹50 Lakhs at 6% p.a. (5% for women); Mahila Samriddhi Yojana microcredit up to ₹1.4 Lakhs at 4% p.a.
- **Backward Classes (NBCFDC):** General Term Loan up to ₹15 Lakhs at 6% p.a.; New Swarnima for Women up to ₹2 Lakhs at 5% p.a.
- **Safai Karamcharis (NSKFDC):** Swachhta Udyami Yojana up to ₹50 Lakhs with up to 50% capital subsidy for sanitation mechanization; Sanitation equipment loan up to ₹15 Lakhs at 4%–6% p.a.
- **Divyangjan / PwD (NDFDC):** Concessional financing up to ₹25 Lakhs at 4%–6% p.a. for individuals with ≥40% disability.

*(Use the Eligibility Wizard on your dashboard to calculate your exact concessional interest rate and channel partner routing.)*`;
  }

  const matchingCount = VERIFIED_SCHEMES.length;
  return `### ArthSetu Financial Intelligence Assistant:

Based on our verified database of **${matchingCount} Government Schemes** across all 36 States & Union Territories:
- **Affirmative Concessional Financing:** 4% to 6% p.a. interest rates (saving 6%–8% vs commercial banks).
- **Open Schemes:** PMMY Mudra, PMEGP, PM Vishwakarma, and PM SVANidhi open to all eligible citizens.
- **Channel Partners:** 47 verified SCAs, PSBs, and RRBs for physical document verification and disbursement.

**You can ask me about:**
1. *"How do I apply through State Channelizing Agencies (SCAs)?"*
2. *"What capital subsidies are available under PMEGP or PM Vishwakarma?"*
3. *"Which schemes are open in my state and district?"*
4. *"What documents are needed for my category certificate?"*

*(24x7 Support: MoSJE Kiran Helpline 14566 | National Cyber Fraud 1930)*`;
}
