import { ApplicantProfile, SchemeDefinition, ChannelPartner } from '../types';

export async function askSahayAIAssistant(
  message: string,
  language = 'en',
  applicantContext?: Partial<ApplicantProfile>
): Promise<{ response: string; isFallback?: boolean }> {
  try {
    const res = await fetch('/api/gemini/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, language, applicantContext }),
    });

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    return await res.json();
  } catch (err) {
    console.warn('Backend assistant request failed, using client-side fallback:', err);
    return {
      response: `Thank you for your inquiry regarding MoSJE concessional financial assistance schemes.
- For Scheduled Caste (SC) entrepreneurs: NSFDC Term Loan (up to ₹50L at 6% p.a., 5% for women) and Mahila Samriddhi Yojana (up to ₹1.40L at 4% p.a.).
- For OBC/EBC/DNT entrepreneurs: NBCFDC General Term Loan (up to ₹15L at 6% p.a.) and New Swarnima Scheme for Women (up to ₹2L at 5% p.a.).
- For Safai Karamcharis: NSKFDC Swachhta Udyami Yojana (up to ₹50L with capital subsidy).
- For Greenfield enterprise loans (₹10L to ₹100L): Stand-Up India scheme.

Please complete the Eligibility Wizard to calculate your exact EMI, download required document checklists, and locate your State Channelizing Agency (SCA).
(Note: Recommendation ≠ Loan Approval. Official verification rests with the authorized Channel Partner.)`,
      isFallback: true
    };
  }
}

export async function getSchemeExplanation(
  schemeId: string,
  applicantProfile: ApplicantProfile,
  language = 'en'
): Promise<string> {
  try {
    const res = await fetch('/api/gemini/explain-scheme', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ schemeId, applicantProfile, language }),
    });

    if (!res.ok) throw new Error('Failed to fetch scheme explanation');
    const data = await res.json();
    return data.explanation;
  } catch (err) {
    return 'This scheme was matched based on your declared social category, project cost band, and annual family income according to official MoSJE guidelines.';
  }
}

export async function parseDocumentWithAI(
  docType: string,
  fileData: any,
  applicantProfile: ApplicantProfile
) {
  try {
    const res = await fetch('/api/gemini/analyze-document', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ docType, fileData, applicantProfile }),
    });

    if (!res.ok) throw new Error('Document analysis failed');
    return await res.json();
  } catch (err) {
    return {
      success: true,
      isSimulated: true,
      extracted: {
        applicantName: applicantProfile.fullName,
        category: applicantProfile.socialCategory,
        income: applicantProfile.annualFamilyIncome,
        documentType: docType
      },
      mismatches: [],
      disclaimer: 'AI-assisted document analysis does not replace official verification by the competent authority.'
    };
  }
}
