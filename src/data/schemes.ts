import type { ApplicantFormData } from '../components/ApplicantOnboarding';
import { VERIFIED_SCHEMES } from './schemesData';

export interface Scheme {
  id: string;
  title: string;
  ministry: string;
  description: string;
  fullDetails: string;
  url: string;
  iconType: 'factory' | 'trending' | 'building' | 'check' | 'file' | 'leaf' | 'users' | 'lightbulb' | 'shield';
  isClosed?: boolean;
  operationalStatus?: 'OPEN' | 'CLOSED' | 'TEMPORARILY_PAUSED' | 'UPCOMING';
  statusNote?: string;
  applicationDeadline?: string;
  matchScore?: number;
  jurisdictionLevel?: 'national' | 'state' | 'district' | 'town_municipal';
  applicableState?: string;
  applicableDistricts?: string[];
  isOpenToAllCategories?: boolean;
  coverageBadge?: string;
  subsidyDetails?: string;
  maxLoanAmount?: number;
  interestRate?: number;
  evaluate: (data: ApplicantFormData) => number; // Returns a match score 0-100
}

function getIconForScheme(schemeId: string, schemeType: string): 'factory' | 'trending' | 'building' | 'check' | 'file' | 'leaf' | 'users' | 'lightbulb' | 'shield' {
  if (schemeId.includes('vishwakarma') || schemeId.includes('artisan') || schemeId.includes('kalyan') || schemeId.includes('craft')) return 'lightbulb';
  if (schemeId.includes('svanidhi') || schemeId.includes('street') || schemeId.includes('town') || schemeId.includes('vendor')) return 'trending';
  if (schemeId.includes('food') || schemeId.includes('agri') || schemeId.includes('crop') || schemeId.includes('fish')) return 'leaf';
  if (schemeId.includes('women') || schemeId.includes('mahila') || schemeId.includes('swarnima') || schemeId.includes('udyogini')) return 'users';
  if (schemeId.includes('mudra') || schemeId.includes('bank') || schemeId.includes('nulm') || schemeId.includes('patil') || schemeId.includes('credit')) return 'building';
  if (schemeId.includes('guarantee') || schemeId.includes('cgtmse') || schemeId.includes('security')) return 'shield';
  if (schemeId.includes('pmegp') || schemeId.includes('manufacturing') || schemeId.includes('industry') || schemeId.includes('cluster')) return 'factory';
  return 'check';
}

function evaluateSchemeForApplicant(vs: typeof VERIFIED_SCHEMES[0], data: ApplicantFormData): number {
  let score = 0;
  const loanReq = parseFloat(data.loanAmountRequired) || 0;
  const userCat = (data.applicantCategory || '').toUpperCase();
  const userGender = (data.gender || '').toLowerCase();
  const userState = (data.locationState || '').trim().toLowerCase();
  const userDistrict = (data.locationDistrict || data.locationCity || '').trim().toLowerCase();

  // 1. Social Category & Universal Open Eligibility Check
  const isOpen = vs.isOpenToAllCategories || vs.eligibility.allowedCategories.includes('ALL') || vs.eligibility.allowedCategories.includes('General');
  const catMatches = vs.eligibility.allowedCategories.some(c => 
    c === 'ALL' || 
    c === 'General' || 
    c.toUpperCase() === userCat ||
    (userCat.includes('SC') && c === 'SC') ||
    (userCat.includes('ST') && c === 'ST') ||
    (userCat.includes('OBC') && c === 'OBC') ||
    (userCat.includes('MINORITY') && c === 'Minority') ||
    (userCat.includes('DIVYANG') && c === 'Divyangjan') ||
    (userCat.includes('SAFAI') && c === 'SafaiKaramchari')
  );

  if (isOpen) {
    score += 30; // Universal accessibility points
  } else if (catMatches) {
    score += 40; // Targeted affirmative-action points
  } else if (vs.id === 'stand-up-india-scheme' && userGender === 'female') {
    score += 35; // Stand-Up India women provision
  } else {
    // Strict targeted corporation scheme and category doesn't match
    return 0;
  }

  // 2. Geographic State and District Match
  if (vs.applicableState && vs.applicableState !== 'All') {
    const schemeState = vs.applicableState.toLowerCase();
    if (userState && (userState.includes(schemeState) || schemeState.includes(userState))) {
      score += 20; // Priority State Match!

      // District Match Check
      if (vs.applicableDistricts && vs.applicableDistricts.length > 0 && !vs.applicableDistricts.includes('All')) {
        const districtMatches = vs.applicableDistricts.some(d => {
          const dLower = d.toLowerCase();
          return userDistrict && (userDistrict.includes(dLower) || dLower.includes(userDistrict));
        });

        if (districtMatches) {
          score += 20; // Significant District Match Bonus!
        } else if (userDistrict) {
          score += 5;
        }
      } else {
        score += 10;
      }
    } else if (userState) {
      // Scheme is state-specific to another state
      return 0;
    } else {
      score += 10;
    }
  } else {
    // National / Central scheme
    score += 20;
    if (vs.applicableDistricts && vs.applicableDistricts.length > 0 && !vs.applicableDistricts.includes('All')) {
      const districtMatches = vs.applicableDistricts.some(d => {
        const dLower = d.toLowerCase();
        return userDistrict && (userDistrict.includes(dLower) || dLower.includes(userDistrict));
      });
      if (districtMatches) {
        score += 15;
      }
    }
  }

  // 3. Loan Amount / Project Cost Band Match
  const maxLoan = vs.financialTerms.maxLoanAmount;
  const minLoan = vs.financialTerms.minLoanAmount;
  if (loanReq >= minLoan && loanReq <= maxLoan) {
    score += 20;
  } else if (loanReq <= maxLoan * 1.5) {
    score += 12;
  } else if (loanReq > 0) {
    score += 8;
  } else {
    score += 12;
  }

  // 4. Gender & Women Priorities
  if (vs.eligibility.genderPreference === 'female_only') {
    if (userGender === 'female') score += 15;
    else return 0;
  } else if (vs.eligibility.genderPreference === 'female_priority' && userGender === 'female') {
    score += 10;
  }

  // 5. Purpose & Business Type Synergy
  const bType = (data.businessType || '').toLowerCase();
  const projType = (data.businessProjectType || '').toLowerCase();
  const purpose = (data.purposeOfFunding || '').toLowerCase();

  if (vs.id.includes('food') && (bType.includes('food') || bType.includes('agri') || projType.includes('food') || projType.includes('dairy') || projType.includes('flour') || projType.includes('bakery'))) {
    score += 15;
  } else if ((vs.id.includes('vishwakarma') || vs.id.includes('artisan') || vs.id.includes('craft')) && (projType.includes('craft') || projType.includes('artisan') || projType.includes('carpenter') || projType.includes('tailor') || projType.includes('barber') || projType.includes('smith') || projType.includes('potter'))) {
    score += 15;
  } else if ((vs.id.includes('svanidhi') || vs.id.includes('vendor')) && (projType.includes('vendor') || projType.includes('street') || projType.includes('thela') || projType.includes('hawker') || projType.includes('stall') || bType.includes('trade'))) {
    score += 15;
  } else if ((vs.id.includes('transport') || vs.id.includes('mobility') || vs.id.includes('green')) && (projType.includes('vehicle') || projType.includes('rickshaw') || projType.includes('taxi') || projType.includes('transport') || purpose.includes('vehicle') || purpose.includes('green'))) {
    score += 15;
  } else if (bType.includes('manufacturing') && vs.eligibility.allowedPurposes.includes('large_project')) {
    score += 10;
  } else if (bType.includes('service') && vs.eligibility.allowedPurposes.includes('micro_project')) {
    score += 10;
  }

  return Math.min(99, Math.max(0, score));
}

// Map each verified scheme into the Scheme format for the recommendation and search components
export const governmentSchemes: Scheme[] = VERIFIED_SCHEMES.map(vs => {
  const isClosed = Boolean(vs.isClosed || vs.operationalStatus === 'CLOSED');
  const opStatus = vs.operationalStatus || (isClosed ? 'CLOSED' : 'OPEN');
  const statusNote = vs.statusNote || (isClosed ? 'Applications closed for current fiscal cycle.' : 'Active & accepting online applications.');

  return {
    id: vs.id,
    title: `${vs.name} (${vs.hindiName})`,
    ministry: vs.issuingAgency,
    description: vs.description,
    fullDetails: `${vs.description}\n\nKey Benefits:\n${vs.keyBenefits.map(b => `• ${b}`).join('\n')}\n\nOperational Status:\n• ${opStatus === 'OPEN' ? '🟢 Active & Accepting Applications' : opStatus === 'TEMPORARILY_PAUSED' ? '🟡 Temporarily Paused' : '🔴 Applications Closed'}\n• Note: ${statusNote}\n• Cycle / Deadline: ${vs.applicationDeadline || 'Ongoing (FY 2025-26)'}\n\nSubsidy Details:\n${vs.financialTerms.subsidyDetails || 'Concessional institutional financing.'}\n\nFinancial Terms:\n• Maximum Loan: ₹${(vs.financialTerms.maxLoanAmount / 100000).toFixed(1)} Lakhs\n• Interest Rate: ${vs.financialTerms.interestRateStandard}% p.a. (Women Concession: ${vs.financialTerms.interestRateConcessionalWomen}% p.a.)\n• Tenure: Up to ${vs.financialTerms.maxTenureYears} Years\n\nOfficial Gazette/Reference: ${vs.gazetteNotificationRef}\nOfficial Government Portal: ${vs.officialSourceUrl}`,
    url: vs.officialSourceUrl,
    iconType: getIconForScheme(vs.id, vs.schemeType),
    isClosed,
    operationalStatus: opStatus,
    statusNote,
    applicationDeadline: vs.applicationDeadline || 'Ongoing (FY 2025-26)',
    jurisdictionLevel: vs.jurisdictionLevel,
    applicableState: vs.applicableState,
    applicableDistricts: vs.applicableDistricts || ['All'],
    isOpenToAllCategories: vs.isOpenToAllCategories,
    coverageBadge: vs.coverageBadge,
    subsidyDetails: vs.financialTerms.subsidyDetails,
    maxLoanAmount: vs.financialTerms.maxLoanAmount,
    interestRate: vs.financialTerms.interestRateStandard,
    evaluate: (data: ApplicantFormData) => evaluateSchemeForApplicant(vs, data)
  };
});

export const getRecommendedSchemes = (data: ApplicantFormData): Scheme[] => {
  const scoredSchemes = governmentSchemes.map(scheme => {
    let score = scheme.evaluate(data);
    // If closed, retain visibility but apply ranking adjustment so active schemes are prioritized
    if (scheme.isClosed || scheme.operationalStatus === 'CLOSED') {
      score = Math.max(1, Math.round(score * 0.75));
    }
    return {
      ...scheme,
      matchScore: score
    };
  });
  
  // Filter out schemes with a score of 0 and sort: Active open first, then by match score
  const eligible = scoredSchemes
    .filter(scheme => (scheme.matchScore || 0) > 0)
    .sort((a, b) => {
      const aActive = !a.isClosed && a.operationalStatus !== 'CLOSED';
      const bActive = !b.isClosed && b.operationalStatus !== 'CLOSED';
      if (aActive !== bActive) return aActive ? -1 : 1;
      return (b.matchScore || 0) - (a.matchScore || 0);
    });

  // Return all verified matches across national, state, and district programs
  return eligible;
};
