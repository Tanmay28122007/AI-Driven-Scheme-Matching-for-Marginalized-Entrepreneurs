import { SchemeDefinition } from '../types';

export const VERIFIED_SCHEMES: SchemeDefinition[] = [
  {
    id: 'nsfdc-term-loan',
    code: 'NSFDC-TL-01',
    name: 'NSFDC Term Loan Scheme',
    hindiName: 'एनएसएफडीसी सावधि ऋण योजना',
    issuingAgency: 'NSFDC',
    agencyFullName: 'National Scheduled Castes Finance and Development Corporation (MoSJE)',
    schemeType: 'term_loan',
    description: 'Provides concessional financial assistance for income-generating viable business, industrial, agricultural, and service projects for Scheduled Caste entrepreneurs.',
    hindiDescription: 'अनुसूचित जाति के उद्यमियों के लिए आय सृजन, व्यापार, उद्योग, कृषि और सेवा क्षेत्र की परियोजनाओं के लिए रियायती वित्तीय सहायता प्रदान करता है।',
    keyBenefits: [
      'Financing up to 90% of total project cost (up to ₹50 Lakhs)',
      'Concessional interest rate of 6% p.a. (5% for women entrepreneurs)',
      'Moratorium period of 6 to 12 months on principal repayment',
      'Flexible repayment tenure up to 10 years including moratorium',
      'Promoter contribution requirement only 5% to 10%'
    ],
    hindiKeyBenefits: [
      'कुल परियोजना लागत का 90% तक वित्तपोषण (अधिकतम ₹50 लाख)',
      '6% प्रति वर्ष की रियायती ब्याज दर (महिला उद्यमियों के लिए 5%)',
      'मूलधन चुकौती पर 6 से 12 महीने की स्थगन (मोरेटोरियम) अवधि',
      'मोरेटोरियम सहित 10 वर्ष तक की लचीली पुनर्भुगतान अवधि',
      'प्रमोटर योगदान केवल 5% से 10% अनिवार्य'
    ],
    targetBeneficiaries: [
      'Scheduled Caste (SC) individuals',
      'Small and Medium Business Aspirants',
      'Agricultural & Allied Service Providers'
    ],
    eligibility: {
      allowedCategories: ['SC'],
      maxAnnualFamilyIncome: 300000, // ₹3.0 Lakhs per annum
      incomeCeilingNotes: 'Family annual income must not exceed ₹3,00,000 for both rural and urban areas as per MoSJE revised guidelines.',
      minAge: 18,
      maxAge: 55,
      allowedPurposes: ['start_business', 'expand_business', 'large_project', 'transport_green'],
      minProjectCost: 100000,
      maxProjectCost: 5000000, // ₹50 Lakhs
      maxFinancingPercentage: 90,
      promoterContributionMinPct: 10,
      genderPreference: 'all',
      specialTargetGroups: ['Scheduled Castes', 'Rural & Urban SC Youth']
    },
    financialTerms: {
      minLoanAmount: 50000,
      maxLoanAmount: 4500000, // 90% of ₹50L = ₹45 Lakhs
      interestRateStandard: 6.0,
      interestRateConcessionalWomen: 5.0,
      rebateOnPromptRepaymentPct: 1.0,
      maxMoratoriumMonths: 12,
      maxTenureYears: 10,
      subsidyDetails: 'Margin money assistance and interest rebate for prompt repayment provided through State Channelizing Agencies.'
    },
    requiredDocuments: [
      { id: 'caste_cert', name: 'Valid SC Caste Certificate', hindiName: 'वैध जाति प्रमाण पत्र', required: true, category: 'caste', description: 'Issued by competent Revenue Authority (Tehsildar/SDM).' },
      { id: 'income_cert', name: 'Annual Family Income Certificate', hindiName: 'आय प्रमाण पत्र', required: true, category: 'income', description: 'Annual family income under ₹3.00 Lakhs.' },
      { id: 'aadhaar_id', name: 'Aadhaar Card / Voter ID', hindiName: 'आधार कार्ड / पहचान प्रमाण', required: true, category: 'identity', description: 'Proof of identity and age verification.' },
      { id: 'project_report', name: 'Detailed Project Report (DPR)', hindiName: 'परियोजना रिपोर्ट (डीपीआर)', required: true, category: 'project', description: 'Cost estimate, machinery details, projected income statement.' },
      { id: 'bank_statement', name: 'Bank Account Passbook / Statement', hindiName: 'बैंक खाता विवरण', required: true, category: 'bank', description: 'Last 6 months active bank transaction history.' }
    ],
    channelPartnerTypes: ['SCA', 'PSB', 'RRB'],
    applicationPathway: 'Apply through State Channelizing Agency (SCA) or designated Public Sector Bank branch in your district with DPR and verified certificates.',
    officialSourceUrl: 'https://nsfdc.nic.in/en/term-loan-scheme',
    gazetteNotificationRef: 'MoSJE/NSFDC/TL/2023-24/R1',
    lastVerifiedDate: '2026-01-15',
    isDemoData: false
  },
  {
    id: 'nsfdc-mahila-samriddhi',
    code: 'NSFDC-MSY-02',
    name: 'NSFDC Mahila Samriddhi Yojana (MSY)',
    hindiName: 'महिला समृद्धि योजना (एमएसवाई)',
    issuingAgency: 'NSFDC',
    agencyFullName: 'National Scheduled Castes Finance and Development Corporation',
    schemeType: 'women_empowerment',
    description: 'Exclusive micro-finance scheme providing concessional loans and skill support to Scheduled Caste women entrepreneurs for petty business, tailoring, poultry, dairy, and rural crafts.',
    hindiDescription: 'अनुसूचित जाति की महिला उद्यमियों को सिलाई, डेयरी, कुक्कुट पालन, लघु व्यापार और शिल्प के लिए विशेष रियायती सूक्ष्म ऋण योजना।',
    keyBenefits: [
      'Micro-finance up to ₹1,40,000 per woman beneficiary',
      'Ultra-concessional interest rate of 4% per annum',
      'High project financing up to 95% (Promoter contribution only 5%)',
      'Moratorium period of 3 to 6 months',
      'Direct disbursement via Self Help Groups (SHGs) or SCAs'
    ],
    hindiKeyBenefits: [
      'प्रति महिला लाभार्थी ₹1,40,000 तक सूक्ष्म वित्त',
      '4% प्रति वर्ष की अत्यधिक रियायती ब्याज दर',
      '95% तक परियोजना वित्तपोषण (प्रमोटर हिस्सा केवल 5%)',
      '3 से 6 महीने की प्रारंभिक छूट अवधि',
      'स्वयं सहायता समूहों (एसएचजी) या एससीए के माध्यम से सीधा वितरण'
    ],
    targetBeneficiaries: [
      'Scheduled Caste Women Entrepreneurs',
      'SC Women Self-Help Groups (SHGs)',
      'Rural & Peri-urban Micro Artisans'
    ],
    eligibility: {
      allowedCategories: ['SC'],
      maxAnnualFamilyIncome: 300000,
      incomeCeilingNotes: 'Annual family income under ₹3.00 Lakhs.',
      minAge: 18,
      maxAge: 60,
      allowedPurposes: ['start_business', 'micro_project', 'expand_business'],
      minProjectCost: 20000,
      maxProjectCost: 150000,
      maxFinancingPercentage: 95,
      promoterContributionMinPct: 5,
      genderPreference: 'female_only',
      specialTargetGroups: ['SC Women', 'SHG Members']
    },
    financialTerms: {
      minLoanAmount: 20000,
      maxLoanAmount: 140000,
      interestRateStandard: 4.0,
      interestRateConcessionalWomen: 4.0,
      rebateOnPromptRepaymentPct: 0.5,
      maxMoratoriumMonths: 6,
      maxTenureYears: 3,
      subsidyDetails: 'Subsidized interest rate at 4% with quick approval turnaround via SHG federation or SCA.'
    },
    requiredDocuments: [
      { id: 'caste_cert', name: 'SC Certificate', hindiName: 'जाति प्रमाण पत्र', required: true, category: 'caste', description: 'Valid SC caste certificate.' },
      { id: 'income_cert', name: 'Family Income Proof / BPL Ration Card', hindiName: 'आय प्रमाण / राशन कार्ड', required: true, category: 'income', description: 'Income statement or BPL card.' },
      { id: 'aadhaar_id', name: 'Aadhaar Card', hindiName: 'आधार कार्ड', required: true, category: 'identity', description: 'Identity and address proof.' },
      { id: 'bank_statement', name: 'Individual / SHG Bank Passbook', hindiName: 'बैंक पासबुक', required: true, category: 'bank', description: 'Active bank account details.' }
    ],
    channelPartnerTypes: ['SCA', 'NBFC_MFI', 'RRB'],
    applicationPathway: 'Submit application through local State Channelizing Agency field office or recognized Women SHG federations.',
    officialSourceUrl: 'https://nsfdc.nic.in/en/mahila-samriddhi-yojana',
    gazetteNotificationRef: 'MoSJE/NSFDC/MSY/2023-R2',
    lastVerifiedDate: '2026-01-20',
    isDemoData: false
  },
  {
    id: 'nbcfdc-general-term-loan',
    code: 'NBCFDC-GTL-03',
    name: 'NBCFDC General Term Loan Scheme',
    hindiName: 'एनबीसीएफडीसी सामान्य सावधि ऋण योजना',
    issuingAgency: 'NBCFDC',
    agencyFullName: 'National Backward Classes Finance & Development Corporation (MoSJE)',
    schemeType: 'term_loan',
    description: 'Offers concessional long-term financing for Other Backward Classes (OBC), Economically Backward Classes (EBC), and De-notified Tribes (DNT) for setting up viable micro and small enterprises.',
    hindiDescription: 'अन्य पिछड़ा वर्ग (ओबीसी), ईबीसी और डीएनटी समुदाय के उद्यमियों को सूक्ष्म एवं लघु उद्यम स्थापित करने के लिए रियायती सावधि ऋण।',
    keyBenefits: [
      'Loan assistance up to ₹15.00 Lakhs for viable commercial projects',
      'Concessional interest rate of 6% p.a. (5% for women under special rebate)',
      'Up to 85% project cost funded by NBCFDC',
      'Moratorium period up to 6 months',
      'Repayment tenure up to 8 years'
    ],
    hindiKeyBenefits: [
      'व्यावसायिक परियोजनाओं के लिए ₹15.00 लाख तक ऋण सहायता',
      '6% प्रति वर्ष की रियायती ब्याज दर (महिलाओं के लिए 5%)',
      'परियोजना लागत का 85% तक एनबीसीएफडीसी द्वारा वित्तपोषित',
      '6 महीने तक का मोरेटोरियम समय',
      '8 वर्ष तक की पुनर्भुगतान अवधि'
    ],
    targetBeneficiaries: [
      'Other Backward Classes (OBC - Non-Creamy Layer)',
      'Economically Backward Classes (EBC)',
      'De-notified, Nomadic and Semi-Nomadic Tribes (DNT)'
    ],
    eligibility: {
      allowedCategories: ['OBC', 'EBC', 'DNT'],
      maxAnnualFamilyIncome: 300000,
      incomeCeilingNotes: 'Annual family income should be less than ₹3,00,000 per annum (Non-Creamy Layer).',
      minAge: 18,
      maxAge: 55,
      allowedPurposes: ['start_business', 'expand_business', 'micro_project', 'large_project'],
      minProjectCost: 50000,
      maxProjectCost: 2000000,
      maxFinancingPercentage: 85,
      promoterContributionMinPct: 10,
      genderPreference: 'all',
      specialTargetGroups: ['OBC Non-Creamy Layer', 'EBC', 'DNT Artisans']
    },
    financialTerms: {
      minLoanAmount: 40000,
      maxLoanAmount: 1500000,
      interestRateStandard: 6.0,
      interestRateConcessionalWomen: 5.0,
      rebateOnPromptRepaymentPct: 1.0,
      maxMoratoriumMonths: 6,
      maxTenureYears: 8,
      subsidyDetails: 'Promoter contribution subsidized by State SCAs for weaker socio-economic sections.'
    },
    requiredDocuments: [
      { id: 'caste_cert', name: 'OBC (Non-Creamy Layer) / EBC / DNT Certificate', hindiName: 'ओबीसी / ईबीसी / डीएनटी प्रमाण पत्र', required: true, category: 'caste', description: 'Issued by designated State Revenue Authority.' },
      { id: 'income_cert', name: 'Family Income Certificate', hindiName: 'आय प्रमाण पत्र', required: true, category: 'income', description: 'Income below ₹3,00,000 p.a.' },
      { id: 'aadhaar_id', name: 'Aadhaar Card', hindiName: 'आधार कार्ड', required: true, category: 'identity', description: 'Identification and residential verification.' },
      { id: 'project_report', name: 'Project Proposal / Business Profile', hindiName: 'परियोजना प्रस्ताव', required: true, category: 'project', description: 'Cost estimate, revenue projections, location details.' },
      { id: 'bank_statement', name: 'Bank Statement (6 Months)', hindiName: 'बैंक खाता विवरण', required: true, category: 'bank', description: 'Valid active savings account.' }
    ],
    channelPartnerTypes: ['SCA', 'PSB', 'RRB'],
    applicationPathway: 'Submit through State Channelizing Agency (Backward Classes Development Corporation) or partner Regional Rural Banks.',
    officialSourceUrl: 'https://nbcfdc.gov.in/term-loan-scheme',
    gazetteNotificationRef: 'MoSJE/NBCFDC/GTL/2024-01',
    lastVerifiedDate: '2026-02-01',
    isDemoData: false
  },
  {
    id: 'nbcfdc-new-swarnima',
    code: 'NBCFDC-NSW-04',
    name: 'NBCFDC New Swarnima Scheme for Women',
    hindiName: 'न्यू स्वर्णिमा विशेष महिला ऋण योजना',
    issuingAgency: 'NBCFDC',
    agencyFullName: 'National Backward Classes Finance & Development Corporation',
    schemeType: 'women_empowerment',
    description: 'Empowers women entrepreneurs belonging to target backward classes by providing concessional financial assistance without requiring promoter contribution up to ₹2.00 Lakhs.',
    hindiDescription: 'पिछड़े वर्ग की महिला उद्यमियों को सशक्त बनाने के लिए ₹2.00 लाख तक बिना किसी प्रमोटर अंशदान के रियायती वित्तीय सहायता प्रदान करता है।',
    keyBenefits: [
      'Concessional loan up to ₹2.00 Lakhs per beneficiary',
      'Low interest rate of only 5.0% per annum',
      'No promoter contribution required (100% financed up to ₹2 Lakhs)',
      'Moratorium of up to 6 months',
      'Repayment tenure up to 8 years in quarterly installments'
    ],
    hindiKeyBenefits: [
      'प्रति लाभार्थी ₹2.00 लाख तक रियायती ऋण',
      'केवल 5.0% प्रति वर्ष की न्यूनतम ब्याज दर',
      'कोई प्रमोटर अंशदान आवश्यक नहीं (100% वित्तपोषण)',
      '6 महीने तक का मोरेटोरियम समय',
      'त्रैमासिक किस्तों में 8 वर्ष तक पुनर्भुगतान'
    ],
    targetBeneficiaries: [
      'Women belonging to OBC, EBC, DNT categories',
      'Women Self-Help Groups',
      'Micro Enterprises owned by Women'
    ],
    eligibility: {
      allowedCategories: ['OBC', 'EBC', 'DNT'],
      maxAnnualFamilyIncome: 300000,
      incomeCeilingNotes: 'Family annual income under ₹3.00 Lakhs.',
      minAge: 18,
      maxAge: 55,
      allowedPurposes: ['start_business', 'expand_business', 'micro_project'],
      minProjectCost: 25000,
      maxProjectCost: 200000,
      maxFinancingPercentage: 100, // No promoter contribution needed
      promoterContributionMinPct: 0,
      genderPreference: 'female_only',
      specialTargetGroups: ['OBC Women Entrepreneurs']
    },
    financialTerms: {
      minLoanAmount: 25000,
      maxLoanAmount: 200000,
      interestRateStandard: 5.0,
      interestRateConcessionalWomen: 5.0,
      rebateOnPromptRepaymentPct: 0.5,
      maxMoratoriumMonths: 6,
      maxTenureYears: 8,
      subsidyDetails: 'Zero promoter margin requirement. 100% of project cost up to ₹2 Lakh is provided.'
    },
    requiredDocuments: [
      { id: 'caste_cert', name: 'OBC / EBC / DNT Certificate', hindiName: 'जाति प्रमाण पत्र', required: true, category: 'caste', description: 'Category proof issued by Tehsildar.' },
      { id: 'income_cert', name: 'Income Certificate', hindiName: 'आय प्रमाण पत्र', required: true, category: 'income', description: 'Under ₹3 Lakhs family income.' },
      { id: 'aadhaar_id', name: 'Aadhaar Card', hindiName: 'आधार कार्ड', required: true, category: 'identity', description: 'Proof of identity.' },
      { id: 'project_report', name: 'Simple Business Plan', hindiName: 'व्यापार योजना विवरण', required: true, category: 'project', description: 'Basic description of proposed income activity.' }
    ],
    channelPartnerTypes: ['SCA', 'RRB', 'NBFC_MFI'],
    applicationPathway: 'Apply directly through the State Backward Classes Development Corporation (SCA) district nodal counter.',
    officialSourceUrl: 'https://nbcfdc.gov.in/new-swarnima-scheme',
    gazetteNotificationRef: 'MoSJE/NBCFDC/NSW/2023-04',
    lastVerifiedDate: '2026-02-10',
    isDemoData: false
  },
  {
    id: 'nskfdc-swachhta-udyami',
    code: 'NSKFDC-SUY-05',
    name: 'NSKFDC Swachhta Udyami Yojana (SUY)',
    hindiName: 'स्वच्छता उद्यमी योजना (एसयूवाई)',
    issuingAgency: 'NSKFDC',
    agencyFullName: 'National Safai Karamcharis Finance & Development Corporation (MoSJE)',
    schemeType: 'sanitation_tech',
    description: 'Flagship initiative for mechanization of sanitation, garbage transport, sewer cleaning, and bio-toilets by Safai Karamcharis, Manual Scavengers, and their dependents.',
    hindiDescription: 'सफाई कर्मचारियों, हाथ से मैला उठाने वाले कर्मियों और उनके आश्रितों द्वारा सीवर की मशीनीकृत सफाई, अपशिष्ट परिवहन और स्वच्छता उपकरणों के लिए प्रमुख योजना।',
    keyBenefits: [
      'Financial assistance up to ₹50.00 Lakhs for mechanized sanitation equipment',
      'Capital subsidy up to 50% (up to ₹5.00 Lakhs) for mechanized sewer cleaning equipment',
      'Concessional interest rate of 4% to 6% p.a. (4% for women/safai karamcharis)',
      'Moratorium period of up to 6 months',
      'Repayment tenure up to 7 years'
    ],
    hindiKeyBenefits: [
      'स्वच्छता उपकरणों और वाहनों के लिए ₹50.00 लाख तक वित्तीय सहायता',
      'मशीनीकृत सीवर सफाई उपकरणों के लिए 50% तक पूंजी सब्सिडी (अधिकतम ₹5 लाख)',
      '4% से 6% प्रति वर्ष की न्यूनतम ब्याज दर (महिलाओं के लिए 4%)',
      '6 महीने तक का मोरेटोरियम समय',
      '7 वर्ष तक की पुनर्भुगतान अवधि'
    ],
    targetBeneficiaries: [
      'Identified Safai Karamcharis',
      'Rehabilitated Manual Scavengers & Dependents',
      'Sanitation Worker Cooperatives & SHGs'
    ],
    eligibility: {
      allowedCategories: ['SafaiKaramchari', 'SC'],
      maxAnnualFamilyIncome: null, // NO INCOME CEILING for Safai Karamcharis
      incomeCeilingNotes: 'No annual family income limit applies for verified Safai Karamcharis and Manual Scavengers as per MoSJE policy.',
      minAge: 18,
      maxAge: 60,
      allowedPurposes: ['sanitation_tech', 'start_business', 'transport_green', 'large_project'],
      minProjectCost: 200000,
      maxProjectCost: 5000000,
      maxFinancingPercentage: 90,
      promoterContributionMinPct: 10,
      genderPreference: 'all',
      specialTargetGroups: ['Safai Karamcharis', 'Manual Scavengers', 'Sanitation Technicians']
    },
    financialTerms: {
      minLoanAmount: 100000,
      maxLoanAmount: 4500000,
      interestRateStandard: 5.0,
      interestRateConcessionalWomen: 4.0,
      rebateOnPromptRepaymentPct: 1.0,
      maxMoratoriumMonths: 6,
      maxTenureYears: 7,
      subsidyOrMarginMoneyPct: 50,
      subsidyDetails: 'Front-end capital subsidy up to ₹5.00 Lakhs for suction machines, jetting vehicles, and mechanized safety gear under NAMASTE / MoSJE.'
    },
    requiredDocuments: [
      { id: 'safai_cert', name: 'Safai Karamchari / Manual Scavenger Identification Certificate', hindiName: 'सफाई कर्मचारी पहचान प्रमाण पत्र', required: true, category: 'caste', description: 'Issued by Municipal Corporation/Local Body/Gram Panchayat.' },
      { id: 'aadhaar_id', name: 'Aadhaar Card', hindiName: 'आधार कार्ड', required: true, category: 'identity', description: 'Proof of identity.' },
      { id: 'project_report', name: 'Sanitation Equipment / Vehicle Quotation & DPR', hindiName: 'उपकरण कोटेशन और प्रोजेक्ट रिपोर्ट', required: true, category: 'project', description: 'Authorized vendor quotation and operating plan.' },
      { id: 'bank_statement', name: 'Bank Passbook Copy', hindiName: 'बैंक पासबुक', required: true, category: 'bank', description: 'Active bank account details for subsidy credit.' }
    ],
    channelPartnerTypes: ['SCA', 'PSB', 'RRB'],
    applicationPathway: 'Submit through the State Channelizing Agency (SC/ST Development Corporation) or municipal liaison officer.',
    officialSourceUrl: 'https://nskfdc.nic.in/swachhta-udyami-yojana',
    gazetteNotificationRef: 'MoSJE/NSKFDC/SUY/2024-02',
    lastVerifiedDate: '2026-02-15',
    isDemoData: false
  },
  {
    id: 'stand-up-india-scheme',
    code: 'SUI-MOSJE-06',
    name: 'Stand-Up India Scheme',
    hindiName: 'स्टैंड-अप इंडिया योजना',
    issuingAgency: 'MoSJE / SIDBI / DFS',
    agencyFullName: 'Ministry of Social Justice & Empowerment & Department of Financial Services',
    schemeType: 'stand_up',
    description: 'Facilitates bank loans between ₹10 Lakh and ₹1 Crore to at least one SC/ST borrower and at least one woman borrower per bank branch for setting up a greenfield enterprise in manufacturing, services, or trading.',
    hindiDescription: 'विनिर्माण, सेवा या व्यापार में नए (ग्रीनफील्ड) उद्यम स्थापित करने के लिए प्रति बैंक शाखा कम से कम एक एससी/एसटी और एक महिला उद्यमी को ₹10 लाख से ₹1 करोड़ का बैंक ऋण।',
    keyBenefits: [
      'Composite loan (term loan + working capital) from ₹10 Lakh to ₹100 Lakh',
      'Applicable for greenfield manufacturing, service, agriculture-allied, or trading activities',
      'Repayable in up to 7 years with maximum moratorium period of 18 months',
      'Supported by Credit Guarantee Fund for Stand-Up India (CGFSI) - No third party collateral required'
    ],
    hindiKeyBenefits: [
      '₹10 लाख से ₹100 लाख तक का समग्र ऋण (सावधि ऋण + कार्यशील पूंजी)',
      'ग्रीनफील्ड विनिर्माण, सेवा, कृषि-संबद्ध या व्यापारिक गतिविधियों के लिए लागू',
      'अधिकतम 18 महीने के मोरेटोरियम के साथ 7 वर्ष में पुनर्भुगतान',
      'क्रेडिट गारंटी फंड द्वारा समर्थित - किसी तृतीय पक्ष गारंटी की आवश्यकता नहीं'
    ],
    targetBeneficiaries: [
      'SC and ST Entrepreneurs',
      'Women Entrepreneurs (All Categories)',
      'Greenfield Project Developers'
    ],
    eligibility: {
      allowedCategories: ['SC', 'ST', 'SafaiKaramchari', 'OBC', 'EBC', 'DNT', 'Divyangjan', 'Minority', 'General_EWS'],
      maxAnnualFamilyIncome: null, // No income ceiling
      incomeCeilingNotes: 'No personal income ceiling. Greenfield project feasibility and viable DPR required.',
      minAge: 18,
      maxAge: 65,
      allowedPurposes: ['start_business', 'large_project', 'transport_green'],
      minProjectCost: 1000000, // ₹10 Lakhs
      maxProjectCost: 15000000,
      maxFinancingPercentage: 85,
      promoterContributionMinPct: 15,
      genderPreference: 'female_priority',
      specialTargetGroups: ['SC/ST Entrepreneurs', 'Women Greenfield Enterprises']
    },
    financialTerms: {
      minLoanAmount: 1000000,
      maxLoanAmount: 10000000,
      interestRateStandard: 7.5,
      interestRateConcessionalWomen: 7.25,
      rebateOnPromptRepaymentPct: 0.5,
      maxMoratoriumMonths: 18,
      maxTenureYears: 7,
      subsidyDetails: 'Backed by Stand-Up India Credit Guarantee (CGFSI). Margin money can be converged with state subsidies.'
    },
    requiredDocuments: [
      { id: 'caste_cert', name: 'SC/ST Certificate (if applicable)', hindiName: 'जाति प्रमाण पत्र', required: false, category: 'caste', description: 'Required for SC/ST applicants (not required for women of general category).' },
      { id: 'aadhaar_pan', name: 'Aadhaar Card and PAN Card', hindiName: 'आधार और पैन कार्ड', required: true, category: 'identity', description: 'Mandatory identity and business tax KYC.' },
      { id: 'project_report', name: 'Bankable DPR with Financial Projections', hindiName: 'विस्तृत बैंक योग्य डीपीआर', required: true, category: 'project', description: 'Cash flows, break-even analysis, quotations, and licenses.' },
      { id: 'kyc_proof', name: 'Proof of Business Premises / Lease Agreement', hindiName: 'परिसर/कार्यालय प्रमाण', required: true, category: 'project', description: 'Proof of location for proposed enterprise.' }
    ],
    channelPartnerTypes: ['PSB', 'RRB'],
    applicationPathway: 'Apply online via Stand-Up India portal (standupmitra.in) or directly at any Public Sector Bank Lead District branch.',
    officialSourceUrl: 'https://www.standupmitra.in',
    gazetteNotificationRef: 'DFS/MoSJE/SUI/2016-REV2025',
    lastVerifiedDate: '2026-02-18',
    isDemoData: false
  },
  {
    id: 'nsfdc-education-loan',
    code: 'NSFDC-EL-07',
    name: 'NSFDC Education Loan Scheme',
    hindiName: 'एनएसएफडीसी शिक्षा ऋण योजना',
    issuingAgency: 'NSFDC',
    agencyFullName: 'National Scheduled Castes Finance and Development Corporation',
    schemeType: 'education_loan',
    description: 'Provides highly subsidized educational loans for Scheduled Caste students pursuing professional and technical higher education in India or abroad.',
    hindiDescription: 'भारत या विदेश में व्यावसायिक एवं तकनीकी उच्च शिक्षा प्राप्त करने वाले अनुसूचित जाति के छात्रों के लिए अत्यधिक रियायती शिक्षा ऋण।',
    keyBenefits: [
      'Up to ₹20.00 Lakhs for studies in India and up to ₹30.00 Lakhs for studies abroad',
      'Ultra-concessional interest rate of 4.0% p.a. (3.5% p.a. for female students)',
      'Full moratorium during course duration + 1 year or 6 months after getting employment',
      'Repayment tenure up to 10 years after moratorium'
    ],
    hindiKeyBenefits: [
      'भारत में पढ़ाई के लिए ₹20.00 लाख तक और विदेश में अध्ययन के लिए ₹30.00 लाख तक',
      '4.0% प्रति वर्ष की रियायती ब्याज दर (छात्राओं के लिए केवल 3.5%)',
      'कोर्स की अवधि + 1 वर्ष या नौकरी मिलने के 6 महीने बाद तक पूर्ण मोरेटोरियम',
      'मोरेटोरियम के बाद 10 वर्ष तक की पुनर्भुगतान अवधि'
    ],
    targetBeneficiaries: [
      'Scheduled Caste Students pursuing Higher Education',
      'Engineering, Medical, Management, Law & Technical Scholars'
    ],
    eligibility: {
      allowedCategories: ['SC'],
      maxAnnualFamilyIncome: 300000,
      incomeCeilingNotes: 'Annual family income under ₹3.00 Lakhs.',
      minAge: 17,
      maxAge: 35,
      allowedPurposes: ['education'],
      minProjectCost: 100000,
      maxProjectCost: 3500000,
      maxFinancingPercentage: 90,
      promoterContributionMinPct: 10,
      genderPreference: 'female_priority',
      educationCriteria: 'Admission secured in recognized professional/technical university course.',
      specialTargetGroups: ['SC Higher Education Students']
    },
    financialTerms: {
      minLoanAmount: 100000,
      maxLoanAmount: 3000000,
      interestRateStandard: 4.0,
      interestRateConcessionalWomen: 3.5,
      rebateOnPromptRepaymentPct: 0.5,
      maxMoratoriumMonths: 48, // 4 years course duration
      maxTenureYears: 10,
      subsidyDetails: 'MoSJE interest subsidy during course period + 1% prompt repayment incentive.'
    },
    requiredDocuments: [
      { id: 'caste_cert', name: 'SC Certificate of Student/Parent', hindiName: 'जाति प्रमाण पत्र', required: true, category: 'caste', description: 'Valid SC category certificate.' },
      { id: 'income_cert', name: 'Family Income Certificate', hindiName: 'आय प्रमाण पत्र', required: true, category: 'income', description: 'Annual family income proof below ₹3 Lakhs.' },
      { id: 'admission_proof', name: 'Admission Confirmation Letter & Fee Structure', hindiName: 'प्रवेश पत्र और शुल्क विवरण', required: true, category: 'education', description: 'Official fee breakdown from recognized college/university.' },
      { id: 'marksheets', name: '10th, 12th & Graduation Marksheets', hindiName: 'शैक्षणिक अंकतालिकाएं', required: true, category: 'education', description: 'Past academic records.' },
      { id: 'aadhaar_id', name: 'Student & Parent Aadhaar Card', hindiName: 'आधार कार्ड', required: true, category: 'identity', description: 'Identity verification of student and co-borrower parent.' }
    ],
    channelPartnerTypes: ['SCA', 'PSB'],
    applicationPathway: 'Submit through State Scheduled Caste Development Corporation or accredited public sector bank nodal branch.',
    officialSourceUrl: 'https://nsfdc.nic.in/en/education-loan-scheme',
    gazetteNotificationRef: 'MoSJE/NSFDC/EDU/2023-R3',
    lastVerifiedDate: '2026-01-28',
    isDemoData: false
  },
  {
    id: 'nmdfc-term-loan',
    code: 'NMDFC-TL-08',
    name: 'NMDFC Term Loan Scheme',
    hindiName: 'एनएमडीएफसी सावधि ऋण योजना',
    issuingAgency: 'NMDFC',
    agencyFullName: 'National Minorities Development & Finance Corporation (MoSJE / MoMA)',
    schemeType: 'term_loan',
    description: 'Provides concessional financial credit to backward sections amongst notified minorities (Muslims, Christians, Sikhs, Buddhists, Parsis, and Jains) for self-employment ventures.',
    hindiDescription: 'अधिसूचित अल्पसंख्यक समुदायों के पिछड़े वर्गों को स्वरोजगार और व्यापार उपक्रमों के लिए रियायती वित्तीय ऋण।',
    keyBenefits: [
      'Credit assistance up to ₹30.00 Lakhs for individual self-employment projects',
      'Concessional interest rate of 6% p.a. for Credit Line-1 (income up to ₹3L) and 8% for Credit Line-2',
      'Up to 90% of the project cost funded by NMDFC',
      'Repayment in 5 years in quarterly installments after moratorium'
    ],
    hindiKeyBenefits: [
      'व्यक्तिगत स्वरोजगार परियोजनाओं के लिए ₹30.00 लाख तक ऋण सहायता',
      'क्रेडिट लाइन-1 के लिए 6% प्रति वर्ष की रियायती ब्याज दर (आय ₹3 लाख तक)',
      'परियोजना लागत का 90% तक वित्तपोषित',
      'मोरेटोरियम के बाद त्रैमासिक किस्तों में 5 वर्ष में पुनर्भुगतान'
    ],
    targetBeneficiaries: [
      'Notified Religious Minority Communities (Muslims, Christians, Sikhs, Buddhists, Parsis, Jains)',
      'Marginalized Craftsmen and Micro Traders'
    ],
    eligibility: {
      allowedCategories: ['Minority'],
      maxAnnualFamilyIncome: 300000,
      incomeCeilingNotes: 'Credit Line 1: Annual family income up to ₹3.00 Lakhs. Credit Line 2: Annual family income up to ₹8.00 Lakhs.',
      minAge: 18,
      maxAge: 58,
      allowedPurposes: ['start_business', 'expand_business', 'micro_project', 'large_project'],
      minProjectCost: 50000,
      maxProjectCost: 3500000,
      maxFinancingPercentage: 90,
      promoterContributionMinPct: 10,
      genderPreference: 'all',
      specialTargetGroups: ['Minority Artisans & Entrepreneurs']
    },
    financialTerms: {
      minLoanAmount: 45000,
      maxLoanAmount: 3000000,
      interestRateStandard: 6.0,
      interestRateConcessionalWomen: 5.5,
      rebateOnPromptRepaymentPct: 0.5,
      maxMoratoriumMonths: 6,
      maxTenureYears: 5,
      subsidyDetails: 'Margin money assistance through State Minority Development Corporations.'
    },
    requiredDocuments: [
      { id: 'minority_cert', name: 'Minority Declaration / Certificate', hindiName: 'अल्पसंख्यक प्रमाण पत्र', required: true, category: 'caste', description: 'Self-declaration affidavit or minority certificate.' },
      { id: 'income_cert', name: 'Family Income Certificate', hindiName: 'आय प्रमाण पत्र', required: true, category: 'income', description: 'Issued by competent Revenue Authority.' },
      { id: 'aadhaar_id', name: 'Aadhaar Card', hindiName: 'आधार कार्ड', required: true, category: 'identity', description: 'Proof of identity.' },
      { id: 'project_report', name: 'Project Proposal', hindiName: 'परियोजना प्रस्ताव', required: true, category: 'project', description: 'Brief statement of business plan.' }
    ],
    channelPartnerTypes: ['SCA', 'RRB'],
    applicationPathway: 'Apply via State Minority Financial Development Corporation (SCA) in your state.',
    officialSourceUrl: 'https://nmdfc.org',
    gazetteNotificationRef: 'MoSJE/MoMA/NMDFC/TL/2023',
    lastVerifiedDate: '2026-02-05',
    isDemoData: false
  },
  {
    id: 'pmmy-mudra-kishore-tarun',
    code: 'PMMY-KT-09',
    name: 'Pradhan Mantri Mudra Yojana (PMMY) - Kishore & Tarun',
    hindiName: 'प्रधानमंत्री मुद्रा योजना (किशोर एवं तरुण)',
    issuingAgency: 'MoSJE / DFS / MUDRA',
    agencyFullName: 'Micro Units Development & Refinance Agency',
    schemeType: 'micro_credit',
    description: 'Provides collateral-free institutional credit to non-corporate, non-farm small/micro enterprises. Kishore covers loans ₹50,000 to ₹5 Lakhs, and Tarun covers loans ₹5 Lakhs to ₹10 Lakhs (and up to ₹20 Lakhs for Tarun Plus under 2024-2026 updates).',
    hindiDescription: 'गैर-कॉर्पोरेट, गैर-कृषि लघु एवं सूक्ष्म उद्यमों के लिए संपार्श्विक-मुक्त (बिना गारंटी) ऋण। किशोर (₹50,000 से ₹5 लाख) और तरुण (₹5 लाख से ₹10 लाख/₹20 लाख)।',
    keyBenefits: [
      'No collateral security or third-party guarantee required',
      'Credit limit up to ₹10 Lakhs (Tarun) and ₹20 Lakhs for successful prior borrowers',
      'Working capital available via Mudra RuPay Debit Card',
      'Applicable across all public, private, and regional rural banks'
    ],
    hindiKeyBenefits: [
      'किसी भी संपत्ति गिरवी या गारंटर की आवश्यकता नहीं',
      '₹10 लाख तक का ऋण (तरुण श्रेणी) और पुराने अच्छे रिकॉर्ड पर ₹20 लाख तक',
      'मुद्रा रुपे डेबिट कार्ड द्वारा कार्यशील पूंजी की त्वरित निकासी',
      'सभी सरकारी, निजी और ग्रामीण बैंकों में उपलब्ध'
    ],
    targetBeneficiaries: [
      'Micro Enterprises & Small Shopkeepers',
      'Artisans, Fabricators & Small Food Vendors',
      'Marginalized Rural & Semi-Urban Businesses'
    ],
    eligibility: {
      allowedCategories: ['SC', 'ST', 'OBC', 'EBC', 'DNT', 'SafaiKaramchari', 'Divyangjan', 'Minority', 'General_EWS'],
      maxAnnualFamilyIncome: null, // No income cap
      incomeCeilingNotes: 'No formal income ceiling; viable business cashflow required.',
      minAge: 18,
      maxAge: 65,
      allowedPurposes: ['start_business', 'expand_business', 'micro_project', 'transport_green'],
      minProjectCost: 50000,
      maxProjectCost: 2000000,
      maxFinancingPercentage: 85,
      promoterContributionMinPct: 15,
      genderPreference: 'all',
      specialTargetGroups: ['Small Shopkeepers', 'Micro-Entrepreneurs', 'Artisans']
    },
    financialTerms: {
      minLoanAmount: 50000,
      maxLoanAmount: 1000000,
      interestRateStandard: 8.5,
      interestRateConcessionalWomen: 8.0,
      rebateOnPromptRepaymentPct: 0.25,
      maxMoratoriumMonths: 6,
      maxTenureYears: 5,
      subsidyDetails: 'Covered under Credit Guarantee for Micro Units (CGFMU). No processing fees for Shishu & Kishore.'
    },
    requiredDocuments: [
      { id: 'aadhaar_pan', name: 'Aadhaar Card and PAN Card', hindiName: 'आधार और पैन कार्ड', required: true, category: 'identity', description: 'Standard KYC proof.' },
      { id: 'business_proof', name: 'Udyam Registration Certificate / Shop Act License', hindiName: 'उद्यम पंजीकरण प्रमाण पत्र', required: false, category: 'project', description: 'Proof of business registration.' },
      { id: 'bank_statement', name: 'Bank Statement for last 6 months', hindiName: 'बैंक खाता विवरण', required: true, category: 'bank', description: 'Savings or current bank statement.' }
    ],
    channelPartnerTypes: ['PSB', 'RRB', 'NBFC_MFI'],
    applicationPathway: 'Apply via JanSamarth portal (jansamarth.in) or directly visit any nearest commercial bank or RRB branch.',
    officialSourceUrl: 'https://www.mudra.org.in',
    gazetteNotificationRef: 'PMMY/MUDRA/2024-25/CIR-03',
    lastVerifiedDate: '2026-01-10',
    isDemoData: false
  },
  {
    id: 'nbcfdc-micro-credit',
    code: 'NBCFDC-MC-10',
    name: 'NBCFDC Micro Finance Scheme',
    hindiName: 'एनबीसीएफडीसी सूक्ष्म वित्त योजना',
    issuingAgency: 'NBCFDC',
    agencyFullName: 'National Backward Classes Finance & Development Corporation',
    schemeType: 'micro_credit',
    description: 'Delivers rapid, small-ticket loans directly to targeted backward class beneficiaries, especially through Self Help Groups (SHGs) and Joint Liability Groups (JLGs).',
    hindiDescription: 'लक्षित पिछड़े वर्ग के लाभार्थियों को स्वयं सहायता समूहों (एसएचजी) और संयुक्त देयता समूहों (जेएलजी) के माध्यम से त्वरित सूक्ष्म ऋण।',
    keyBenefits: [
      'Micro loan up to ₹1,25,000 per individual member',
      'Concessional interest rate of 5.0% per annum to the beneficiary',
      'Rapid disbursement with minimal paperwork',
      'Repayment period up to 36 months in easy monthly installments'
    ],
    hindiKeyBenefits: [
      'प्रति सदस्य ₹1,25,000 तक का त्वरित सूक्ष्म ऋण',
      'लाभार्थी के लिए केवल 5.0% प्रति वर्ष की न्यूनतम ब्याज दर',
      'न्यूनतम कागजी कार्रवाई के साथ त्वरित वितरण',
      '36 महीने तक की आसान मासिक किस्तों में पुनर्भुगतान'
    ],
    targetBeneficiaries: [
      'OBC/EBC Self-Help Group Members',
      'Rural Women Artisans',
      'Daily Wage Earners transitioning to Micro Business'
    ],
    eligibility: {
      allowedCategories: ['OBC', 'EBC', 'DNT'],
      maxAnnualFamilyIncome: 300000,
      incomeCeilingNotes: 'Family annual income under ₹3.00 Lakhs.',
      minAge: 18,
      maxAge: 58,
      allowedPurposes: ['micro_project', 'start_business'],
      minProjectCost: 15000,
      maxProjectCost: 125000,
      maxFinancingPercentage: 95,
      promoterContributionMinPct: 5,
      genderPreference: 'female_priority',
      specialTargetGroups: ['SHG / JLG Members']
    },
    financialTerms: {
      minLoanAmount: 15000,
      maxLoanAmount: 125000,
      interestRateStandard: 5.0,
      interestRateConcessionalWomen: 4.5,
      rebateOnPromptRepaymentPct: 0.5,
      maxMoratoriumMonths: 3,
      maxTenureYears: 3,
      subsidyDetails: 'Direct routing through accredited micro-finance channel partners with zero processing fee.'
    },
    requiredDocuments: [
      { id: 'caste_cert', name: 'OBC/EBC Certificate or SHG Member Declaration', hindiName: 'जाति प्रमाण पत्र', required: true, category: 'caste', description: 'Category proof.' },
      { id: 'aadhaar_id', name: 'Aadhaar Card', hindiName: 'आधार कार्ड', required: true, category: 'identity', description: 'Identity proof.' },
      { id: 'bank_statement', name: 'SHG / Individual Passbook', hindiName: 'बैंक पासबुक', required: true, category: 'bank', description: 'Account for direct DBT.' }
    ],
    channelPartnerTypes: ['NBFC_MFI', 'SCA'],
    applicationPathway: 'Apply through your local SHG leader or accredited NBFC-MFI partner registered with NBCFDC.',
    officialSourceUrl: 'https://nbcfdc.gov.in/micro-finance-scheme',
    gazetteNotificationRef: 'MoSJE/NBCFDC/MFS/2023-R1',
    lastVerifiedDate: '2026-02-12',
    isDemoData: false
  }
];
