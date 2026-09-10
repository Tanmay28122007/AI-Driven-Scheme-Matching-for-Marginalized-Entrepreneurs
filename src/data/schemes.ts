import type { ApplicantFormData } from '../components/ApplicantOnboarding';

export interface Scheme {
  id: string;
  title: string;
  ministry: string;
  description: string;
  fullDetails: string;
  url: string;
  iconType: 'factory' | 'trending' | 'building' | 'check' | 'file' | 'leaf' | 'users' | 'lightbulb' | 'shield';
  isClosed?: boolean;
  matchScore?: number;
  evaluate: (data: ApplicantFormData) => number; // Returns a match score 0-100
}

export const governmentSchemes: Scheme[] = [
  {
    id: 'pmegp',
    title: "Prime Minister's Employment Generation Programme (PMEGP)",
    ministry: "Ministry of MSME",
    description: "Credit-linked subsidy programme for generating employment through establishment of micro-enterprises in non-farm sector.",
    fullDetails: "The Prime Minister's Employment Generation Programme (PMEGP) is a major credit-linked subsidy scheme implemented by the Ministry of MSME, Government of India. The maximum cost of the project/unit admissible under manufacturing sector is ₹50 lakh and under business/service sector is ₹20 lakh. Subsidy up to 35% is available for Special Categories (SC/ST/Women).",
    url: "https://www.kviconline.gov.in/pmegpeportal/pmegphome/index.jsp",
    iconType: 'factory',
    evaluate: (data) => {
      let score = 0;
      const loan = parseFloat(data.loanAmountRequired) || 0;
      if (data.currentBusinessStatus === 'New Business / Startup') score += 40;
      if (data.businessType === 'Manufacturing' && loan <= 5000000) score += 40;
      else if (data.businessType === 'Service' && loan <= 2000000) score += 40;
      else if (loan <= 5000000) score += 20; // partially fits
      if (data.applicantCategory === 'SC' || data.gender === 'Female') score += 20;
      return score;
    }
  },
  {
    id: 'standup',
    title: "Stand-Up India Scheme",
    ministry: "Department of Financial Services (DFS)",
    description: "Facilitates bank loans between ₹10 lakh and ₹1 Crore. (Currently Closed)",
    fullDetails: "The Stand-Up India Scheme aims to promote entrepreneurship among women and Scheduled Castes (SC) / Scheduled Tribes (ST). The scheme facilitates bank loans between ₹10 lakh and ₹1 Crore for setting up a greenfield enterprise in manufacturing, services, agri-allied activities, or the trading sector. Note: The Stand-Up India scheme has closed on 31.03.2025 and is no longer accepting applications.",
    url: "https://www.standupmitra.in/",
    iconType: 'trending',
    isClosed: true,
    evaluate: (data) => 0
  },
  {
    id: 'mudra',
    title: "Pradhan Mantri Mudra Yojana (PMMY)",
    ministry: "Department of Financial Services (DFS)",
    description: "Loans up to ₹10 Lakhs to non-corporate, non-farm small/micro enterprises without collateral.",
    fullDetails: "Pradhan Mantri Mudra Yojana (PMMY) provides loans up to ₹10 Lakhs to the non-corporate, non-farm small/micro enterprises. These loans are classified as MUDRA loans under PMMY (Shishu up to ₹50k, Kishore up to ₹5L, Tarun up to ₹10L). No collateral security is required.",
    url: "https://www.mudra.org.in/",
    iconType: 'building',
    evaluate: (data) => {
      let score = 0;
      const loan = parseFloat(data.loanAmountRequired) || 0;
      if (loan <= 1000000) score += 60;
      if (data.businessType !== 'Agriculture / Allied') score += 40;
      return score;
    }
  },
  {
    id: 'startup-seed',
    title: "Startup India Seed Fund Scheme (SISFS)",
    ministry: "DPIIT",
    description: "Provides financial assistance to startups for proof of concept, prototype development, product trials, market entry, and commercialization.",
    fullDetails: "SISFS provides financial assistance to startups for proof of concept, prototype development, product trials, market entry, and commercialization. Eligible startups can receive up to ₹20 Lakhs as grant for validation of Proof of Concept, or prototype development, or product trials. Up to ₹50 Lakhs of investment for market entry, commercialization, or scaling up through convertible debentures or debt. Please note that the last date for submission of startup applications under the Startup India Seed Fund Scheme (SISFS) is 31 May 2026. All eligible startups are advised to complete and submit their applications on the SISFS Portal before the stipulated deadline.",
    url: "https://seedfund.startupindia.gov.in/",
    iconType: 'lightbulb',
    evaluate: (data) => {
      let score = 0;
      const loan = parseFloat(data.loanAmountRequired) || 0;
      if (data.currentBusinessStatus === 'New Business / Startup') score += 60;
      if (loan <= 5000000) score += 40;
      return score;
    }
  },
  {
    id: 'cgtmse',
    title: "Credit Guarantee Fund Trust for Micro and Small Enterprises (CGTMSE)",
    ministry: "Ministry of MSME",
    description: "Provides collateral-free credit to the micro and small enterprise sector.",
    fullDetails: "CGTMSE offers collateral-free loans up to ₹5 Crore for MSMEs. The scheme covers both term loans and working capital facilities. It is highly beneficial for first-generation entrepreneurs who lack collateral security but have a viable business plan.",
    url: "https://www.cgtmse.in/",
    iconType: 'shield',
    evaluate: (data) => {
      let score = 0;
      const loan = parseFloat(data.loanAmountRequired) || 0;
      if (loan <= 50000000) score += 50; // up to 5 crore
      if (data.purposeOfFunding === 'Working capital' || data.purposeOfFunding === 'Business expansion') score += 30;
      if (data.currentBusinessStatus === 'Existing Business' || data.currentBusinessStatus === 'Expansion of Existing Business') score += 20;
      return score;
    }
  },
  {
    id: 'nsfdc',
    title: "NSFDC Term Loan Scheme",
    ministry: "Ministry of Social Justice & Empowerment",
    description: "Concessional finance for income generating activities for Scheduled Caste persons.",
    fullDetails: "NSFDC provides financial assistance in the form of concessional loans to families belonging to Scheduled Castes. The Term Loan Scheme provides term loans for project costs up to ₹50 Lakhs, covering up to 90% of the project cost at highly concessional interest rates (6-10% p.a.).",
    url: "https://nsfdc.nic.in/en/term-loan-scheme",
    iconType: 'check',
    evaluate: (data) => {
      let score = 0;
      if (data.applicantCategory === 'SC') score += 70;
      else return 0; // strict requirement
      const loan = parseFloat(data.loanAmountRequired) || 0;
      if (loan <= 5000000) score += 30;
      return score;
    }
  },
  {
    id: 'pmfme',
    title: "PM Formalisation of Micro food processing Enterprises (PMFME)",
    ministry: "Ministry of Food Processing Industries",
    description: "Financial, technical and business support for micro food processing enterprises.",
    fullDetails: "The PMFME scheme offers financial, technical and business support for upgradation of existing micro food processing enterprises. It provides credit-linked capital subsidy at 35% of the eligible project cost with a maximum ceiling of ₹10 lakh per unit.",
    url: "https://pmfme.mofpi.gov.in/",
    iconType: 'leaf',
    evaluate: (data) => {
      let score = 0;
      if (data.businessType === 'Agriculture / Allied' || data.businessType === 'Manufacturing') score += 50;
      const loan = parseFloat(data.loanAmountRequired) || 0;
      if (loan <= 1000000) score += 30;
      if (data.currentBusinessStatus === 'Existing Business' || data.currentBusinessStatus === 'Expansion of Existing Business') score += 20;
      return score;
    }
  },
  {
    id: 'mahila-samriddhi',
    title: "Mahila Samriddhi Yojana",
    ministry: "Ministry of Social Justice & Empowerment",
    description: "Micro-finance scheme for women entrepreneurs belonging to marginalized categories.",
    fullDetails: "Provided through NSFDC or NBCFDC, this scheme aims to empower women by providing loans up to ₹1,40,000 at highly concessional interest rates (approx 4% p.a.) for setting up small businesses or income-generating activities.",
    url: "https://nsfdc.nic.in/en/mahila-samriddhi-yojana",
    iconType: 'users',
    evaluate: (data) => {
      let score = 0;
      if (data.gender === 'Female') score += 60;
      else return 0;
      const loan = parseFloat(data.loanAmountRequired) || 0;
      if (loan <= 140000) score += 40;
      return score;
    }
  },
  {
    id: 'clcss',
    title: "Credit Linked Capital Subsidy Scheme (CLCSS)",
    ministry: "Ministry of MSME",
    description: "Technology upgradation scheme for MSEs. (Currently Closed)",
    fullDetails: "The CLCSS provided 15% capital subsidy for technology upgradation of Micro and Small Enterprises. Note: This scheme has been officially closed by the government under new MSME Champion schemes and is no longer accepting new applications.",
    url: "#",
    iconType: 'factory',
    isClosed: true,
    evaluate: (data) => 0 // Never recommend closed schemes
  }
];

export const getRecommendedSchemes = (data: ApplicantFormData) => {
  const scoredSchemes = governmentSchemes.map(scheme => ({
    ...scheme,
    matchScore: scheme.isClosed ? 0 : scheme.evaluate(data)
  }));
  
  // Filter out schemes with a score of 0 and sort by highest score
  return scoredSchemes
    .filter(scheme => scheme.matchScore > 0)
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 4); // return top 4 best matches
};
