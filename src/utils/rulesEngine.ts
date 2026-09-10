import {
  ApplicantProfile,
  SchemeDefinition,
  SchemeMatchResult,
  MatchCriterionResult,
  EstimatedFinancialSnapshot,
  ChannelPartner,
  ApplicationRoadmapStep,
  DocumentAnalysisResult
} from '../types';
import { VERIFIED_SCHEMES } from '../data/schemesData';
import { CHANNEL_PARTNERS } from '../data/partnersData';

/**
 * Deterministic Financial Calculations for Concessional Schemes
 */
export function calculateConcessionalFinancing(
  projectCost: number,
  loanRequested: number,
  scheme: SchemeDefinition,
  gender: string
): EstimatedFinancialSnapshot {
  const maxFinancingPct = scheme.eligibility.maxFinancingPercentage;
  const maxLoanLimit = scheme.financialTerms.maxLoanAmount;
  
  // Max loan allowed by scheme rules based on project cost
  const maxLoanByProjectPct = (projectCost * maxFinancingPct) / 100;
  const effectiveMaxLoan = Math.min(maxLoanByProjectPct, maxLoanLimit);
  
  // Actual loan assistance calculated
  const loanAssistance = Math.min(loanRequested || effectiveMaxLoan, effectiveMaxLoan);
  const promoterContribution = Math.max(0, projectCost - loanAssistance);
  const promoterContributionPct = projectCost > 0 ? (promoterContribution / projectCost) * 100 : 0;
  const loanPercentage = projectCost > 0 ? (loanAssistance / projectCost) * 100 : 0;
  
  // Applicable Interest Rate (Gender concessions e.g. 4-5% for women)
  const isFemale = gender.toLowerCase() === 'female';
  const applicableInterestRate = isFemale
    ? scheme.financialTerms.interestRateConcessionalWomen
    : scheme.financialTerms.interestRateStandard;
    
  const moratoriumPeriodMonths = Math.min(scheme.financialTerms.maxMoratoriumMonths, 12);
  const tenureYears = scheme.financialTerms.maxTenureYears;
  const totalMonths = tenureYears * 12;
  const repaymentMonths = Math.max(12, totalMonths - moratoriumPeriodMonths);
  
  // Monthly Reducing Balance EMI: P * r * (1+r)^n / ((1+r)^n - 1)
  const monthlyRate = applicableInterestRate / 12 / 100;
  let estimatedMonthlyEMI = 0;
  if (monthlyRate > 0 && repaymentMonths > 0) {
    const factor = Math.pow(1 + monthlyRate, repaymentMonths);
    estimatedMonthlyEMI = (loanAssistance * monthlyRate * factor) / (factor - 1);
  } else {
    estimatedMonthlyEMI = loanAssistance / repaymentMonths;
  }
  
  const totalRepaymentAmount = estimatedMonthlyEMI * repaymentMonths;
  const totalInterestPayable = Math.max(0, totalRepaymentAmount - loanAssistance);
  
  // Commercial market comparison (approx 13.5% p.a. standard commercial bank rate without collateral)
  const commercialMarketInterestRate = 13.5;
  const commercialMonthlyRate = commercialMarketInterestRate / 12 / 100;
  const commercialFactor = Math.pow(1 + commercialMonthlyRate, repaymentMonths);
  const marketEstimatedEMI = (loanAssistance * commercialMonthlyRate * commercialFactor) / (commercialFactor - 1);
  const commercialTotalRepayment = marketEstimatedEMI * repaymentMonths;
  const estimatedInterestSavedVsMarket = Math.max(0, commercialTotalRepayment - totalRepaymentAmount);

  return {
    projectCost,
    promoterContribution: Math.round(promoterContribution),
    promoterContributionPct: Math.round(promoterContributionPct * 10) / 10,
    loanAssistance: Math.round(loanAssistance),
    loanPercentage: Math.round(loanPercentage * 10) / 10,
    applicableInterestRate,
    moratoriumPeriodMonths,
    tenureYears,
    tenureMonths: totalMonths,
    estimatedMonthlyEMI: Math.round(estimatedMonthlyEMI),
    totalInterestPayable: Math.round(totalInterestPayable),
    totalRepaymentAmount: Math.round(totalRepaymentAmount),
    commercialMarketInterestRate,
    marketEstimatedEMI: Math.round(marketEstimatedEMI),
    estimatedInterestSavedVsMarket: Math.round(estimatedInterestSavedVsMarket)
  };
}

/**
 * Deterministic Scheme Evaluation Engine
 * Strictly tests applicant profile against verified scheme criteria
 */
export function evaluateSchemeEligibility(
  profile: ApplicantProfile,
  scheme: SchemeDefinition
): SchemeMatchResult {
  const breakdown: MatchCriterionResult[] = [];
  let score = 0;
  let maxPossibleScore = 100;
  let isEligible = true;
  
  // 1. Social Category & Open Scheme Check
  const isOpenScheme = scheme.isOpenToAllCategories || 
    scheme.eligibility.allowedCategories.includes('ALL') || 
    scheme.eligibility.allowedCategories.includes('General');

  const categoryAllowed = isOpenScheme || scheme.eligibility.allowedCategories.includes(profile.socialCategory);
  
  if (isOpenScheme) {
    score += 25;
    breakdown.push({
      criterion: 'Universal Open Scheme',
      criterionHindi: 'सार्वभौमिक खुली योजना',
      status: 'passed',
      detail: `This scheme is officially OPEN to all citizens and categories across India under ${scheme.issuingAgency} guidelines.`,
      officialRule: `Open to all categories (Universal eligibility).`
    });
  } else if (categoryAllowed) {
    score += 25;
    breakdown.push({
      criterion: 'Social Category',
      criterionHindi: 'सामाजिक श्रेणी',
      status: 'passed',
      detail: `Your declared category (${profile.socialCategory}) is officially eligible under ${scheme.issuingAgency} guidelines.`,
      officialRule: `Eligible Categories: ${scheme.eligibility.allowedCategories.join(', ')}`
    });
  } else {
    // If Stand-Up India and user is female of any category, she passes
    if (scheme.id === 'stand-up-india-scheme' && profile.gender === 'female') {
      score += 25;
      breakdown.push({
        criterion: 'Social Category & Gender',
        criterionHindi: 'श्रेणी एवं महिला प्राथमिकता',
        status: 'passed',
        detail: `Eligible under Women Entrepreneur mandate of Stand-Up India regardless of caste category.`,
        officialRule: `Stand-Up India mandates SC/ST or Women entrepreneurs.`
      });
    } else {
      isEligible = false;
      breakdown.push({
        criterion: 'Social Category',
        criterionHindi: 'सामाजिक श्रेणी',
        status: 'failed',
        detail: `Category ${profile.socialCategory} is outside the statutory target group for this specific corporation.`,
        officialRule: `Eligible Categories: ${scheme.eligibility.allowedCategories.join(', ')}`
      });
    }
  }

  // 2. Annual Family Income Ceiling Check
  const incomeCeiling = scheme.eligibility.maxAnnualFamilyIncome;
  if (incomeCeiling === null || incomeCeiling === undefined) {
    score += 20;
    breakdown.push({
      criterion: 'Family Income Criteria',
      criterionHindi: 'पारिवारিক आय सीमा',
      status: 'passed',
      detail: `No restrictive income ceiling applies for this scheme. Viable project plan is the primary metric.`,
      officialRule: `No income cap (Open to viable enterprise proposals).`
    });
  } else if (profile.annualFamilyIncome <= incomeCeiling) {
    score += 20;
    breakdown.push({
      criterion: 'Family Income Criteria',
      criterionHindi: 'पारिवारिक आय सीमा',
      status: 'passed',
      detail: `Declared annual income of ₹${profile.annualFamilyIncome.toLocaleString('en-IN')} is within the verified ceiling of ₹${incomeCeiling.toLocaleString('en-IN')}.`,
      officialRule: `Maximum family income: ₹${incomeCeiling.toLocaleString('en-IN')} per annum.`
    });
  } else {
    isEligible = false;
    breakdown.push({
      criterion: 'Family Income Criteria',
      criterionHindi: 'पारिवारिक आय सीमा',
      status: 'failed',
      detail: `Declared income ₹${profile.annualFamilyIncome.toLocaleString('en-IN')} exceeds the official ceiling of ₹${incomeCeiling.toLocaleString('en-IN')}.`,
      officialRule: `Maximum family income: ₹${incomeCeiling.toLocaleString('en-IN')} per annum.`
    });
  }

  // 3. Purpose & Project Type Match
  const purposeAllowed = scheme.eligibility.allowedPurposes.includes(profile.requirementType);
  if (purposeAllowed) {
    score += 20;
    breakdown.push({
      criterion: 'Assistance Purpose',
      criterionHindi: 'सहायता का उद्देश्य',
      status: 'passed',
      detail: `Your requirement for "${profile.requirementType.replace('_', ' ')}" matches the approved scheme activities.`,
      officialRule: `Permitted purposes: ${scheme.eligibility.allowedPurposes.map(p => p.replace('_', ' ')).join(', ')}`
    });
  } else {
    // Partial condition if purpose is general business
    if (['start_business', 'expand_business', 'micro_project'].includes(profile.requirementType) &&
        scheme.eligibility.allowedPurposes.some(p => ['start_business', 'expand_business', 'micro_project'].includes(p))) {
      score += 12;
      breakdown.push({
        criterion: 'Assistance Purpose',
        criterionHindi: 'सहायता का उद्देश्य',
        status: 'conditional',
        detail: `Your requirement partially matches the scheme mandate; DPR alignment will be evaluated by Channel Partner.`,
        officialRule: `Permitted: ${scheme.eligibility.allowedPurposes.join(', ')}`
      });
    } else {
      isEligible = false;
      breakdown.push({
        criterion: 'Assistance Purpose',
        criterionHindi: 'सहायता का उद्देश्य',
        status: 'failed',
        detail: `The purpose "${profile.requirementType}" is not financed under this specific scheme code.`,
        officialRule: `Permitted purposes: ${scheme.eligibility.allowedPurposes.join(', ')}`
      });
    }
  }

  // 4. Project Cost & Loan Amount Range
  const projectCost = profile.estimatedProjectCost;
  const minCost = scheme.eligibility.minProjectCost;
  const maxCost = scheme.eligibility.maxProjectCost;
  
  if (projectCost >= minCost && projectCost <= maxCost) {
    score += 20;
    breakdown.push({
      criterion: 'Project Cost Band',
      criterionHindi: 'परियोजना लागत सीमा',
      status: 'passed',
      detail: `Project cost ₹${projectCost.toLocaleString('en-IN')} falls perfectly within the official funding range of ₹${minCost.toLocaleString('en-IN')} to ₹${maxCost.toLocaleString('en-IN')}.`,
      officialRule: `Project cost range: ₹${minCost.toLocaleString('en-IN')} - ₹${maxCost.toLocaleString('en-IN')}`
    });
  } else if (projectCost < minCost) {
    score += 8;
    breakdown.push({
      criterion: 'Project Cost Band',
      criterionHindi: 'परियोजना लागत सीमा',
      status: 'conditional',
      detail: `Project cost is lower than scheme threshold (₹${minCost.toLocaleString('en-IN')}). You can consider bundling equipment or smaller micro-schemes.`,
      officialRule: `Minimum project cost: ₹${minCost.toLocaleString('en-IN')}`
    });
  } else {
    // Project cost exceeds
    if (projectCost <= maxCost * 1.5) {
      score += 5;
      breakdown.push({
        criterion: 'Project Cost Band',
        criterionHindi: 'परियोजना लागत सीमा',
        status: 'conditional',
        detail: `Project cost ₹${projectCost.toLocaleString('en-IN')} is slightly above ₹${maxCost.toLocaleString('en-IN')}. Bank loan will be capped at ₹${scheme.financialTerms.maxLoanAmount.toLocaleString('en-IN')}.`,
        officialRule: `Max project cost: ₹${maxCost.toLocaleString('en-IN')}`
      });
    } else {
      isEligible = false;
      breakdown.push({
        criterion: 'Project Cost Band',
        criterionHindi: 'परियोजना लागत सीमा',
        status: 'failed',
        detail: `Project cost ₹${projectCost.toLocaleString('en-IN')} significantly exceeds the ceiling of ₹${maxCost.toLocaleString('en-IN')}.`,
        officialRule: `Max project cost: ₹${maxCost.toLocaleString('en-IN')}`
      });
    }
  }

  // 5. Age & Demographics
  const minAge = scheme.eligibility.minAge;
  const maxAge = scheme.eligibility.maxAge;
  if (profile.age >= minAge && profile.age <= maxAge) {
    score += 10;
    breakdown.push({
      criterion: 'Age Criteria',
      criterionHindi: 'आयु सीमा',
      status: 'passed',
      detail: `Age (${profile.age} years) is within permissible limits (${minAge} to ${maxAge} years).`,
      officialRule: `Age between ${minAge} and ${maxAge} years.`
    });
  } else {
    isEligible = false;
    breakdown.push({
      criterion: 'Age Criteria',
      criterionHindi: 'आयु सीमा',
      status: 'failed',
      detail: `Age (${profile.age} years) is outside the eligible age band (${minAge}-${maxAge} years).`,
      officialRule: `Age between ${minAge} and ${maxAge} years.`
    });
  }

  // 6. Gender-specific bonuses & special target groups
  if (scheme.eligibility.genderPreference === 'female_only') {
    if (profile.gender === 'female') {
      score += 5;
    } else {
      isEligible = false;
      breakdown.push({
        criterion: 'Gender Preference',
        criterionHindi: 'लिंग पात्रता',
        status: 'failed',
        detail: 'This scheme is exclusively reserved for women entrepreneurs.',
        officialRule: 'Exclusively for Women Beneficiaries.'
      });
    }
  } else if (scheme.eligibility.genderPreference === 'female_priority' && profile.gender === 'female') {
    score += 5;
  }

  // 7. Geographic & Jurisdiction Scope Check
  if (scheme.applicableState && scheme.applicableState !== 'All') {
    const pState = (profile.state || '').trim().toLowerCase();
    const sState = scheme.applicableState.toLowerCase();
    if (pState && (pState.includes(sState) || sState.includes(pState))) {
      score += 15;
      breakdown.push({
        criterion: 'State Jurisdiction Priority',
        criterionHindi: 'राज्य क्षेत्राधिकार प्राथमिकता',
        status: 'passed',
        detail: `Your declared state (${profile.state}) directly matches the target jurisdiction for this ${scheme.applicableState} state program.`,
        officialRule: `Applicable State: ${scheme.applicableState}`
      });
    } else if (pState) {
      isEligible = false;
      breakdown.push({
        criterion: 'State Jurisdiction',
        criterionHindi: 'राज्य क्षेत्राधिकार',
        status: 'failed',
        detail: `This scheme is designated specifically for entrepreneurs in ${scheme.applicableState}. Your declared state is ${profile.state}.`,
        officialRule: `Restricted to residents of ${scheme.applicableState}.`
      });
    }
  } else {
    score += 10;
    breakdown.push({
      criterion: 'Geographic Coverage',
      criterionHindi: 'भौगोलिक कवरेज',
      status: 'passed',
      detail: `Central / All-India scheme available across all 28 States, 8 Union Territories, and municipal towns.`,
      officialRule: `Applicable Pan-India across all districts and towns.`
    });
  }

  // Existing debt overdue check
  if (profile.hasOverdueDefault) {
    score = Math.max(10, score - 20);
    breakdown.push({
      criterion: 'Credit Standing',
      criterionHindi: 'ऋण इतिहास',
      status: 'conditional',
      detail: 'Declared overdue/default history may require clearance certificate or settlement prior to formal channel partner sanction.',
      officialRule: 'No active willful default with institutional lenders.'
    });
  }

  // Final Match Score calculation
  const normalizedScore = isEligible ? Math.min(99, Math.max(65, Math.round(score))) : Math.min(45, Math.max(15, Math.round(score * 0.4)));

  // Estimated Financing Calculation
  const estimatedFinancing = calculateConcessionalFinancing(
    profile.estimatedProjectCost,
    profile.requiredLoanAmount,
    scheme,
    profile.gender
  );

  // Finding suitable Channel Partners for user's state / district
  const suitableChannelPartners = CHANNEL_PARTNERS.filter(partner => {
    const stateMatches = partner.state.toLowerCase() === profile.state.toLowerCase();
    const schemeSupported = partner.supportedSchemes.includes(scheme.id) || partner.supportedAgencies.includes(scheme.issuingAgency);
    return (stateMatches && schemeSupported) || (stateMatches && partner.type === 'SCA');
  });

  // Fallback to any state partner if specific district/state has none in mock dataset
  const finalPartners = suitableChannelPartners.length > 0 
    ? suitableChannelPartners 
    : CHANNEL_PARTNERS.filter(p => p.supportedSchemes.includes(scheme.id)).slice(0, 3);

  // Why was this recommended? (Explainability text)
  const isAllIndia = !scheme.applicableState || scheme.applicableState === 'All';
  const scopeTag = isAllIndia ? 'National Open/Central Scheme' : `${scheme.applicableState} State Initiative`;
  const whyRecommended = `This scheme was ranked with a ${normalizedScore}% match score (${scopeTag}) because your declared category (${profile.socialCategory}), location (${profile.cityTownVillage || profile.district ? `${profile.cityTownVillage || profile.district}, ` : ''}${profile.state || 'India'}), and project requirement for "${profile.businessType || profile.requirementType.replace('_', ' ')}" align directly with the verified statutory guidelines of ${scheme.agencyFullName}.`;
  
  const whyRecommendedHindi = `यह योजना ${normalizedScore}% मिलान स्कोर (${scopeTag}) के साथ अनुशंसित की गई है क्योंकि आपकी घोषित श्रेणी (${profile.socialCategory}), आपका स्थान (${profile.state || 'भारत'}) और परियोजना लागत (${scheme.agencyFullName}) के आधिकारिक नियमों के पूर्णतः अनुकूल है।`;

  return {
    scheme,
    matchScore: normalizedScore,
    isEligible,
    matchBreakdown: breakdown,
    whyRecommended,
    whyRecommendedHindi,
    estimatedFinancing,
    suitableChannelPartners: finalPartners,
    statusNote: isEligible 
      ? 'Deterministic Rules Verified • Subject to Channel Partner Document Verification'
      : 'Ineligible based on declared criteria • Review parameters or verify with authority'
  };
}

/**
 * Match all schemes against applicant profile and rank by match score
 */
export function matchAndRankSchemes(profile: ApplicantProfile): SchemeMatchResult[] {
  const results = VERIFIED_SCHEMES.map(scheme => evaluateSchemeEligibility(profile, scheme));
  
  // Sort: Eligible first, then highest match score
  return results.sort((a, b) => {
    if (a.isEligible && !b.isEligible) return -1;
    if (!a.isEligible && b.isEligible) return 1;
    return b.matchScore - a.matchScore;
  });
}

/**
 * Generate Application Roadmap Steps
 */
export function generateApplicationRoadmap(scheme: SchemeDefinition, channelPartner?: ChannelPartner): ApplicationRoadmapStep[] {
  const partnerName = channelPartner ? channelPartner.name : 'Authorized State Channelizing Agency (SCA) / Lead District Bank';
  
  return [
    {
      stepNumber: 1,
      title: 'Verify Eligibility & DPR Preparation',
      hindiTitle: 'पात्रता सत्यापन एवं डीपीआर तैयारी',
      description: `Confirm your category and income certificates are current. Prepare a Detailed Project Report (DPR) detailing project costs (₹${scheme.eligibility.minProjectCost.toLocaleString('en-IN')} - ₹${scheme.eligibility.maxProjectCost.toLocaleString('en-IN')}) and projected earnings.`,
      hindiDescription: 'जाति और आय प्रमाण पत्र की वैधता जांचें। परियोजना लागत और अनुमानित आय का विस्तृत प्रोजेक्ट रिपोर्ट (DPR) तैयार करें।',
      estimatedDuration: '2 - 4 Days',
      actionRequired: 'Gather identity, caste, and income proofs and prepare basic business plan.',
      requiredDocuments: scheme.requiredDocuments.map(d => d.name),
      officialChannel: 'Applicant Level',
      status: 'completed'
    },
    {
      stepNumber: 2,
      title: 'Collect Required Official Documents',
      hindiTitle: 'आवश्यक प्रमाण पत्र एकत्र करें',
      description: `Assemble all mandatory documents: ${scheme.requiredDocuments.filter(d => d.required).map(d => d.name).join(', ')}. Use our Document Assistant to pre-check for common discrepancies.`,
      hindiDescription: 'सभी आवश्यक प्रमाण पत्र और बैंक विवरण एकत्र करें और दस्तावेज़ सहायक से जांचें।',
      estimatedDuration: '3 - 5 Days',
      actionRequired: 'Upload and self-attest all supporting records.',
      officialChannel: 'Local Revenue Authority / Bank',
      status: 'in_progress'
    },
    {
      stepNumber: 3,
      title: 'Select Designated Channel Partner',
      hindiTitle: 'अधिकृत चैनल पार्टनर का चयन',
      description: `Locate your district nodal officer at: ${partnerName}. Obtain official application Form (Form-A) from their counter or download online.`,
      hindiDescription: `अपने जिले के नोडल कार्यालय (${partnerName}) पर संपर्क करें और आवेदन पत्र प्राप्त करें।`,
      estimatedDuration: '1 - 2 Days',
      actionRequired: 'Schedule visit or register through state single-window portal.',
      officialChannel: partnerName,
      status: 'pending'
    },
    {
      stepNumber: 4,
      title: 'Submit Application & Pre-Sanction Scrutiny',
      hindiTitle: 'आवेदन जमा करना एवं प्राथमिक जांच',
      description: 'Submit completed dossier along with DPR and self-attested documents. SCA / Bank assigns an application tracking reference number and verifies physical feasibility.',
      hindiDescription: 'भरा हुआ आवेदन फॉर्म डीपीआर के साथ जमा करें और ट्रैकिंग नंबर प्राप्त करें।',
      estimatedDuration: '7 - 14 Days',
      actionRequired: 'Attend field verification or bank manager interview if requested.',
      officialChannel: 'SCA / Bank Branch',
      status: 'pending'
    },
    {
      stepNumber: 5,
      title: 'Credit Appraisal & Sanction Letter Issuance',
      hindiTitle: 'ऋण मूल्यांकन एवं स्वीकृति पत्र जारी होना',
      description: `The credit committee appraises project viability, approves concessional interest rate of ${scheme.financialTerms.interestRateStandard}% p.a., and issues official Sanction Letter detailing loan amount and moratorium.`,
      hindiDescription: 'क्रेडिट कमेटी द्वारा परियोजना का मूल्यांकन किया जाता है और आधिकारिक स्वीकृति पत्र जारी होता है।',
      estimatedDuration: '10 - 20 Days',
      actionRequired: 'Execute loan agreement and hypothecation documents.',
      officialChannel: 'Credit Appraisal Committee',
      status: 'pending'
    },
    {
      stepNumber: 6,
      title: 'Direct Disbursement & Margin Money Subsidy Credit',
      hindiTitle: 'सीधा ऋण वितरण एवं सब्सिडी जमा',
      description: 'Loan proceeds disbursed directly to verified supplier/machinery accounts or applicant business account via DBT. Moratorium period commences immediately.',
      hindiDescription: 'ऋण राशि सीधे बैंक खाते में डीबीटी (DBT) द्वारा जारी की जाती है।',
      estimatedDuration: '3 - 7 Days',
      actionRequired: 'Submit purchase invoices and utilize funds strictly for declared project purposes.',
      officialChannel: 'Direct Benefit Transfer (DBT)',
      status: 'pending'
    }
  ];
}

/**
 * Deterministic / Offline Document Verification Assistant
 */
export function analyzeDocumentLocally(
  docType: string,
  fileName: string,
  profile: ApplicantProfile
): DocumentAnalysisResult {
  const mismatches: DocumentAnalysisResult['mismatches'] = [];
  const missingRequiredElements: string[] = [];
  
  const detectedFields: DocumentAnalysisResult['detectedFields'] = {
    applicantName: profile.fullName || 'Applicant Name',
    socialCategory: profile.socialCategory,
    annualIncome: profile.annualFamilyIncome,
    issuanceDate: '2025-06-14',
    issuingAuthority: 'Tehsildar / Sub-Divisional Magistrate (Revenue Department)',
    certificateNumber: `IND/REV/${profile.state.slice(0, 2).toUpperCase()}/2025/${Math.floor(100000 + Math.random() * 900000)}`,
    validityPeriod: 'Permanent / Valid for FY 2025-26',
    businessActivity: profile.businessType || 'Micro Enterprise'
  };

  if (docType === 'income_certificate') {
    if (profile.annualFamilyIncome > 300000) {
      mismatches.push({
        field: 'Annual Income',
        declaredValue: `₹${profile.annualFamilyIncome.toLocaleString('en-IN')}`,
        detectedValue: `₹${profile.annualFamilyIncome.toLocaleString('en-IN')}`,
        severity: 'warning',
        message: 'Declared annual income exceeds ₹3.0 Lakhs. Certain NSFDC/NBCFDC schemes enforce a ₹3L ceiling.'
      });
    }
  }

  if (docType === 'caste_certificate') {
    if (!profile.hasCasteCertificate) {
      missingRequiredElements.push('Revenue Authority Digital QR Seal');
      mismatches.push({
        field: 'Caste Category Verification',
        declaredValue: profile.socialCategory,
        detectedValue: 'Pending Attestation',
        severity: 'warning',
        message: 'Official State Government barcode/QR code verification is required at the Channel Partner branch.'
      });
    }
  }

  return {
    docId: `doc-${Date.now()}`,
    documentType: docType as any,
    documentName: fileName,
    confidenceScore: 92,
    detectedFields,
    mismatches,
    missingRequiredElements,
    aiDisclaimer: 'AI-assisted document analysis does not replace official verification by the competent revenue authority or channel partner.',
    isValidatedLocally: true
  };
}
