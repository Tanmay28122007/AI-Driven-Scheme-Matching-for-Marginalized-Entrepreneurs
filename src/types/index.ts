export type SocialCategory = 
  | 'SC' 
  | 'ST' 
  | 'OBC' 
  | 'EBC' 
  | 'DNT' 
  | 'SafaiKaramchari' 
  | 'Divyangjan' 
  | 'Minority' 
  | 'General_EWS'
  | 'General'
  | 'ALL';

export type FinancialRequirementType = 
  | 'start_business' 
  | 'expand_business' 
  | 'micro_project' 
  | 'large_project' 
  | 'education' 
  | 'sanitation_tech' 
  | 'transport_green'
  | 'working_capital'
  | 'equipment_purchase'
  | 'artisan_toolkit'
  | 'food_processing';

export type Gender = 'male' | 'female' | 'transgender' | 'prefer_not_to_say';

export type EducationLevel = 
  | 'below_10th' 
  | '10th_pass' 
  | '12th_pass' 
  | 'graduate' 
  | 'post_graduate' 
  | 'technical_vocational';

export type JurisdictionLevel = 'national' | 'state' | 'district' | 'town_municipal';

export type SchemeType = 
  | 'term_loan' 
  | 'micro_credit' 
  | 'education_loan' 
  | 'women_empowerment' 
  | 'sanitation_tech' 
  | 'stand_up'
  | 'subsidy_grant'
  | 'equipment_toolkit'
  | 'artisan_craft'
  | 'working_capital';

export interface ApplicantProfile {
  id?: string;
  fullName: string;
  age: number;
  gender: Gender;
  state: string;
  district: string;
  cityTownVillage: string;
  preferredLanguage: string;
  socialCategory: SocialCategory;
  annualFamilyIncome: number;
  hasCasteCertificate?: boolean;
  hasIncomeCertificate?: boolean;
  
  // Requirement
  requirementType: FinancialRequirementType;
  businessType: string;
  estimatedProjectCost: number;
  requiredLoanAmount: number;
  existingBusinessStatus: 'new' | 'existing_less_than_2_years' | 'existing_more_than_2_years';
  existingAnnualTurnover?: number;
  educationLevel?: EducationLevel;
  courseType?: string; // For education loan (domestic vs abroad)
  
  // Financial Obligations
  hasExistingLoan: boolean;
  existingLoanEMI?: number;
  approxOutstandingAmount?: number;
  hasOverdueDefault: boolean;
  
  // Coordinates
  latitude?: number;
  longitude?: number;
}

export interface SchemeEligibilityRule {
  allowedCategories: SocialCategory[];
  maxAnnualFamilyIncome?: number | null; // null means no ceiling
  incomeCeilingNotes?: string;
  minAge: number;
  maxAge: number;
  allowedPurposes: FinancialRequirementType[];
  minProjectCost: number;
  maxProjectCost: number;
  maxFinancingPercentage: number; // e.g., 90 = 90%
  promoterContributionMinPct: number; // e.g., 5 or 10%
  genderPreference?: 'all' | 'female_only' | 'female_priority';
  specialTargetGroups?: string[];
  educationCriteria?: string;
}

export interface SchemeFinancialTerms {
  minLoanAmount: number;
  maxLoanAmount: number;
  interestRateStandard: number; // e.g. 6.0 (%)
  interestRateConcessionalWomen: number; // e.g. 4.0 (%)
  rebateOnPromptRepaymentPct?: number; // e.g. 1.0 (%)
  maxMoratoriumMonths: number; // e.g. 6 or 12
  maxTenureYears: number; // e.g. 5 or 10
  subsidyOrMarginMoneyPct?: number; // e.g. up to 33.3% or specific amount
  subsidyDetails?: string;
}

export interface SchemeDocumentRequirement {
  id: string;
  name: string;
  hindiName?: string;
  required: boolean;
  category: 'identity' | 'caste' | 'income' | 'project' | 'education' | 'bank';
  description: string;
}

export interface SchemeDefinition {
  id: string;
  code: string;
  name: string;
  hindiName: string;
  issuingAgency: string; // e.g. "NSFDC", "NBCFDC", "NSKFDC", "NMDFC", "MoSJE", "MSME", "MoHUA", "KVIC", "State Govt", etc.
  agencyFullName: string;
  schemeType: SchemeType;
  description: string;
  hindiDescription: string;
  keyBenefits: string[];
  hindiKeyBenefits?: string[];
  targetBeneficiaries: string[];
  
  // Jurisdiction & Geographic Scope
  jurisdictionLevel?: JurisdictionLevel; // 'national' | 'state' | 'district' | 'town_municipal'
  applicableState?: string; // 'All' or specific state name e.g. 'Maharashtra', 'Karnataka', 'Tamil Nadu'
  applicableDistricts?: string[]; // specific districts or ['All']
  isOpenToAllCategories?: boolean; // true if general category & all citizens can apply
  coverageBadge?: string; // e.g. 'National Open Scheme', 'State Priority', 'District DIC Program', 'Urban & Sub-Town Vendor'
  subsidyType?: 'capital_subsidy' | 'interest_subvention' | 'margin_money' | 'toolkit_grant' | 'concessional_loan';
  
  eligibility: SchemeEligibilityRule;
  financialTerms: SchemeFinancialTerms;
  requiredDocuments: SchemeDocumentRequirement[];
  channelPartnerTypes: Array<'SCA' | 'PSB' | 'RRB' | 'NBFC_MFI'>;
  
  applicationPathway: string;
  officialSourceUrl: string;
  gazetteNotificationRef: string;
  lastVerifiedDate: string;
  isDemoData: boolean;

  // Operational Status & Lifecycle (myScheme verification)
  operationalStatus?: 'OPEN' | 'CLOSED' | 'TEMPORARILY_PAUSED' | 'UPCOMING';
  isClosed?: boolean;
  statusNote?: string;
  hindiStatusNote?: string;
  applicationDeadline?: string;
}

export interface MatchCriterionResult {
  criterion: string;
  criterionHindi?: string;
  status: 'passed' | 'conditional' | 'failed';
  detail: string;
  officialRule: string;
}

export interface EstimatedFinancialSnapshot {
  projectCost: number;
  promoterContribution: number;
  promoterContributionPct: number;
  loanAssistance: number;
  loanPercentage: number;
  applicableInterestRate: number;
  moratoriumPeriodMonths: number;
  tenureYears: number;
  tenureMonths: number;
  estimatedMonthlyEMI: number;
  totalInterestPayable: number;
  totalRepaymentAmount: number;
  commercialMarketInterestRate: number; // e.g. 13.5%
  marketEstimatedEMI: number;
  estimatedInterestSavedVsMarket: number;
}

export interface SchemeMatchResult {
  scheme: SchemeDefinition;
  matchScore: number; // 0 to 100%
  isEligible: boolean;
  matchBreakdown: MatchCriterionResult[];
  whyRecommended: string;
  whyRecommendedHindi: string;
  estimatedFinancing: EstimatedFinancialSnapshot;
  suitableChannelPartners: ChannelPartner[];
  statusNote: string;
}

export interface ChannelPartner {
  id: string;
  name: string;
  nameHi?: string;
  type: 'SCA' | 'PSB' | 'RRB' | 'NBFC_MFI' | 'NBFC-MFI';
  typeName: string;
  state: string;
  district: string;
  city: string;
  address: string;
  pincode: string;
  contactPhone: string;
  email: string;
  nodalOfficer: string;
  supportedSchemes: string[]; // Scheme codes or IDs
  supportedAgencies?: string[]; // e.g. ["NSFDC", "NBCFDC"]
  lat: number;
  lng: number;
  distanceKm?: number;
  statusVerified: boolean;
  statusNote: string;
  onlinePortalUrl?: string;
  // SAARTHI Extended Partner Routing Fields
  schemeIds?: string[];
  categories?: string[];
  status?: 'AVAILABLE' | 'PAUSED' | 'UNKNOWN';
  fundUtilization?: number | null;
  overdueBlocked?: boolean | null;
  statusUpdatedAt?: string | null;
  isDemo?: boolean;
  dataset?: 'official' | 'demo';
}

export interface LocationCoordinates {
  lat: number;
  lng: number;
}

export interface RoutingWeights {
  compatibility: number;
  category: number;
  availability: number;
  distance: number;
}

export interface RoutedPartnerResult {
  partner: ChannelPartner;
  score: number;
  distanceKm: number | null;
  reasons: string[];
  reasonsHi: string[];
  available: boolean | null; // true: available, false: blocked, null: unknown
}

export interface ApplicationRoadmapStep {
  stepNumber: number;
  title: string;
  hindiTitle: string;
  description: string;
  hindiDescription: string;
  estimatedDuration: string;
  actionRequired: string;
  requiredDocuments?: string[];
  officialChannel: string;
  status: 'pending' | 'in_progress' | 'completed';
}

export interface DocumentAnalysisResult {
  docId: string;
  documentType: 'income_certificate' | 'caste_certificate' | 'aadhaar_id' | 'project_proposal' | 'education_marksheet' | 'bank_passbook';
  documentName: string;
  confidenceScore: number;
  detectedFields: {
    applicantName?: string;
    socialCategory?: string;
    annualIncome?: number;
    issuanceDate?: string;
    issuingAuthority?: string;
    certificateNumber?: string;
    validityPeriod?: string;
    projectCostEstimate?: number;
    businessActivity?: string;
  };
  mismatches: Array<{
    field: string;
    declaredValue: string | number;
    detectedValue: string | number;
    severity: 'warning' | 'critical' | 'info';
    message: string;
  }>;
  missingRequiredElements: string[];
  aiDisclaimer: string;
  isValidatedLocally: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  language?: string;
  timestamp: string;
  suggestedActions?: Array<{ label: string; action: string; payload?: any }>;
  isKnowledgeBaseGrounded: boolean;
  sourceSchemes?: string[];
}
