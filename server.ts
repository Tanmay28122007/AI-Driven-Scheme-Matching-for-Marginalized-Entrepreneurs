import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { VERIFIED_SCHEMES } from './src/data/schemesData';
import { CHANNEL_PARTNERS } from './src/data/partnersData';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy/Safe initialization of Gemini AI
let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    try {
      aiClient = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    } catch (err) {
      console.warn('Failed to initialize GoogleGenAI client:', err);
    }
  }
  return aiClient;
}

// System instruction grounding Gemini strictly to verified MoSJE knowledge base
const MOSJE_KNOWLEDGE_BASE_CONTEXT = `
You are the official SahayAI Assistant for Smart India Hackathon 2026 Problem Statement SIH26092, Ministry of Social Justice and Empowerment (MoSJE), Department of Social Justice and Empowerment, Government of India.

CORE OBJECTIVE:
Help marginalized entrepreneurs (Scheduled Castes, Other Backward Classes, Economically Backward Classes, De-notified Tribes, Safai Karamcharis / Manual Scavengers, Minorities, and Women) understand government concessional financial schemes, estimate financing, assemble required documents, and find authorized Channel Partners (State Channelizing Agencies - SCAs, Public Sector Banks - PSBs, Regional Rural Banks - RRBs, NBFC-MFIs).

OFFICIAL VERIFIED SCHEMES IN KNOWLEDGE BASE:
${JSON.stringify(VERIFIED_SCHEMES.map(s => ({
  id: s.id,
  name: s.name,
  hindiName: s.hindiName,
  agency: s.issuingAgency,
  allowedCategories: s.eligibility.allowedCategories,
  incomeCeiling: s.eligibility.maxAnnualFamilyIncome,
  maxProjectCost: s.eligibility.maxProjectCost,
  maxLoanAmount: s.financialTerms.maxLoanAmount,
  interestRate: s.financialTerms.interestRateStandard,
  womenInterestRate: s.financialTerms.interestRateConcessionalWomen,
  moratoriumMonths: s.financialTerms.maxMoratoriumMonths,
  tenureYears: s.financialTerms.maxTenureYears,
  purposes: s.eligibility.allowedPurposes,
  requiredDocuments: s.requiredDocuments.map(d => d.name),
  channelPartnerTypes: s.channelPartnerTypes,
  applicationPathway: s.applicationPathway
})), null, 2)}

STRICT SAFETY & INTEGRITY RULES:
1. NEVER invent, fabricate, or hallucinate government schemes, loan limits, interest rates, or eligibility rules.
2. If the user asks about an unsupported or unverified scheme/entity not in the verified knowledge base, you MUST explicitly state: "Information not available in the verified knowledge base. Please verify with the concerned authority."
3. Always clearly state: "Recommendation ≠ Loan Approval. Final eligibility and sanction are determined by the concerned Channel Partner / Ministry authority."
4. Clearly distinguish between official scheme criteria, AI-generated explanations, and estimated financial calculations.
5. Provide explanations in simple, clear, compassionate language. Support multilingual inquiries in Hindi (हिन्दी), Marathi (मराठी), Tamil, Telugu, Bengali, Gujarati, Kannada, or English based on user query language.
`;

// API Routes
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'SahayAI MoSJE SIH26092 Backend',
    version: '1.0.0',
    geminiConfigured: !!process.env.GEMINI_API_KEY
  });
});

app.get('/api/schemes', (req, res) => {
  res.json({
    success: true,
    total: VERIFIED_SCHEMES.length,
    schemes: VERIFIED_SCHEMES
  });
});

app.get('/api/partners', (req, res) => {
  const { state, type, schemeId } = req.query;
  let partners = [...CHANNEL_PARTNERS];

  if (state && typeof state === 'string') {
    partners = partners.filter(p => p.state.toLowerCase() === state.toLowerCase());
  }

  if (type && typeof type === 'string') {
    partners = partners.filter(p => p.type.toLowerCase() === type.toLowerCase());
  }

  if (schemeId && typeof schemeId === 'string') {
    partners = partners.filter(p => p.supportedSchemes.includes(schemeId));
  }

  res.json({
    success: true,
    count: partners.length,
    partners
  });
});

// Chat endpoint with Gemini AI
app.post('/api/gemini/chat', async (req, res) => {
  try {
    const { message, history = [], language = 'en', applicantContext } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const ai = getAIClient();
    if (!ai) {
      // Graceful fallback response if no API key is set
      return res.json({
        response: `Thank you for asking about government concessional financial schemes under the Ministry of Social Justice and Empowerment (MoSJE). 
Based on our verified knowledge base:
- For SC Entrepreneurs: NSFDC Term Loan (up to ₹50L at 6% p.a., 5% for women) and Mahila Samriddhi Yojana (micro-finance up to ₹1.4L at 4% p.a.).
- For OBC/EBC/DNT Entrepreneurs: NBCFDC General Term Loan (up to ₹15L at 6% p.a.) and New Swarnima for Women (up to ₹2L at 5% p.a.).
- For Safai Karamcharis: NSKFDC Swachhta Udyami Yojana (up to ₹50L with up to 50% capital subsidy).
- For Greenfield Enterprises: Stand-Up India (₹10L to ₹100L).

Please use our Eligibility Wizard to check your personalized match and find nearest State Channelizing Agencies (SCAs).
(Note: Recommendation ≠ Loan Approval. Official verification rests with the authorized Channel Partner.)`,
        isFallback: true
      });
    }

    const contextPrompt = applicantContext ? `
Applicant Profile Context:
- Category: ${applicantContext.socialCategory || 'Not specified'}
- Annual Family Income: ₹${applicantContext.annualFamilyIncome || 'Not specified'}
- Gender: ${applicantContext.gender || 'Not specified'}
- State/District: ${applicantContext.state || 'Not specified'}, ${applicantContext.district || ''}
- Purpose: ${applicantContext.requirementType || 'Business'}
- Estimated Project Cost: ₹${applicantContext.estimatedProjectCost || 'Not specified'}
` : '';

    const systemInstruction = MOSJE_KNOWLEDGE_BASE_CONTEXT + `\n${contextPrompt}\nPreferred Response Language: ${language}\nProvide a helpful, friendly, grounded answer following all knowledge base rules.`;

    const chat = ai.chats.create({
      model: 'gemini-pro-latest',
      config: {
        systemInstruction,
        temperature: 0.2, // Low temperature for high factual accuracy
        tools: [{ googleSearch: {} }]
      },
      history: history.map((msg: any) => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }]
      }))
    });

    const response = await chat.sendMessage({
      message: message
    });

    const replyText = response.text || 'Information not available in the verified knowledge base. Please verify with the concerned authority.';

    res.json({
      response: replyText,
      isFallback: false
    });
  } catch (error: any) {
    console.error('Error in /api/gemini/chat:', error);
    res.status(500).json({
      error: 'AI query processing encountered an error',
      details: error.message || 'Internal server error'
    });
  }
});

// Explain Scheme endpoint
app.post('/api/gemini/explain-scheme', async (req, res) => {
  try {
    const { schemeId, applicantProfile, language = 'en' } = req.body;
    const scheme = VERIFIED_SCHEMES.find(s => s.id === schemeId);

    if (!scheme) {
      return res.status(404).json({ error: 'Scheme not found in verified knowledge base' });
    }

    const ai = getAIClient();
    if (!ai) {
      return res.json({
        explanation: `This scheme (${scheme.name}) by ${scheme.agencyFullName} is suitable because it supports projects up to ₹${(scheme.financialTerms.maxLoanAmount / 100000).toFixed(1)} Lakhs at a concessional interest rate of ${scheme.financialTerms.interestRateStandard}% p.a. (and ${scheme.financialTerms.interestRateConcessionalWomen}% for women entrepreneurs). You can apply through the local State Channelizing Agency with required income and category certificates.`
      });
    }

    const prompt = `
Please generate a friendly, clear, concise explanation (in ${language}) of why the scheme "${scheme.name}" (${scheme.hindiName}) matches this applicant:
Applicant: ${JSON.stringify(applicantProfile)}
Scheme Details: ${JSON.stringify(scheme)}

Include:
1. Exact reasons for qualification (category, project cost, income).
2. Key financial advantage (concessional interest rate, moratorium period).
3. The exact next action step (Channel Partner / SCA office).
4. Clearly state: "Recommendation ≠ Loan Approval. Official sanction depends on document verification by the Channel Partner."
`;

    const response = await ai.models.generateContent({
      model: 'gemini-pro-latest',
      contents: prompt,
      config: {
        systemInstruction: MOSJE_KNOWLEDGE_BASE_CONTEXT,
        temperature: 0.2
      }
    });

    res.json({
      explanation: response.text || scheme.description
    });
  } catch (error: any) {
    console.error('Error in /api/gemini/explain-scheme:', error);
    res.status(500).json({ error: 'Failed to explain scheme' });
  }
});

// Analyze Document endpoint
app.post('/api/gemini/analyze-document', async (req, res) => {
  try {
    const { docType, fileData, applicantProfile } = req.body;
    const ai = getAIClient();

    if (!ai || !fileData) {
      return res.json({
        success: true,
        isSimulated: true,
        extracted: {
          applicantName: applicantProfile?.fullName || 'Applicant',
          category: applicantProfile?.socialCategory || 'SC',
          income: applicantProfile?.annualFamilyIncome || 240000,
          documentType: docType,
          issuingAuthority: 'State Revenue Department / Tehsildar',
          issueDate: '2025-05-12'
        },
        mismatches: [],
        disclaimer: 'AI-assisted document analysis does not replace official verification by the competent authority.'
      });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-pro-latest',
      contents: `Analyze this document metadata/snippet:
Document Type: ${docType}
Snippet/Info: ${JSON.stringify(fileData)}
Applicant Profile to compare against: ${JSON.stringify(applicantProfile)}

Return JSON with extracted fields, confidence score (0-100), and any potential mismatches with declared profile.`,
      config: {
        responseMimeType: 'application/json',
        temperature: 0.1
      }
    });

    let parsed = {};
    try {
      parsed = JSON.parse(response.text || '{}');
    } catch {
      parsed = { text: response.text };
    }

    res.json({
      success: true,
      data: parsed,
      disclaimer: 'AI-assisted document analysis does not replace official verification by the competent authority.'
    });
  } catch (error: any) {
    console.error('Error in /api/gemini/analyze-document:', error);
    res.status(500).json({ error: 'Document analysis failed' });
  }
});

// Vite middleware for dev / static for production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SahayAI Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
