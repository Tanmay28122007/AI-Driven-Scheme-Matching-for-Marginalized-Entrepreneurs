import { SchemeDefinition } from '../types';
import { ADDITIONAL_SCHEMES } from './additionalSchemesData';
import { MASSIVE_SCHEMES } from './massiveSchemesData';

const BASE_VERIFIED_SCHEMES: SchemeDefinition[] = [
  // ==============================================================================
  // SECTION 1: ALL-INDIA OPEN SCHEMES (CENTRAL / ALL CATEGORIES & SUB-TOWNS)
  // ==============================================================================
  {
    id: 'pm-vishwakarma',
    code: 'PM-VISHWAKARMA-01',
    name: 'PM Vishwakarma Scheme',
    hindiName: 'प्रधानमंत्री विश्वकर्मा योजना',
    issuingAgency: 'Ministry of MSME & MoSJE',
    agencyFullName: 'Ministry of Micro, Small and Medium Enterprises & Ministry of Skill Development',
    schemeType: 'equipment_toolkit',
    description: 'Central sector scheme providing end-to-end holistic support to traditional artisans and craftspersons across 18 trades in all cities, towns, and villages. Includes ₹15,000 toolkit digital voucher, 5-7 days skill training with ₹500/day stipend, and collateral-free enterprise development credit at 5% concessional rate.',
    hindiDescription: 'पारंपरिक कारीगरों और शिल्पकारों (18 व्यवसायों) के लिए ₹15,000 टूलकिट वाउचर, ₹500 दैनिक वजीफे के साथ कौशल प्रशिक्षण और 5% रियायती ब्याज दर पर बिना गारंटी ऋण।',
    keyBenefits: [
      'Collateral-free enterprise credit: 1st tranche up to ₹1,00,000 (18 mo tenure) & 2nd tranche up to ₹2,00,000 (30 mo tenure)',
      'Ultra-concessional fixed interest rate of 5% p.a. (8% interest subvention paid by MoMSME)',
      'Free ₹15,000 digital e-voucher for modern toolkits and equipment',
      'Free PM Vishwakarma Certificate & Identity Card with digital QR recognition',
      'Digital transaction incentive of ₹1 per transaction (up to 100 transactions/month)'
    ],
    hindiKeyBenefits: [
      'बिना किसी संपत्ति गारंटी के ₹1 लाख (पहला चरण) और ₹2 लाख (दूसरा चरण) का ऋण',
      'केवल 5% रियायती ब्याज दर (भारत सरकार द्वारा 8% ब्याज सबवेंशन)',
      'आधुनिक औजारों और उपकरणों के लिए ₹15,000 का मुफ्त डिजिटल ई-वाउचर',
      'पीएम विश्वकर्मा प्रमाण पत्र एवं डिजिटल पहचान पत्र',
      'डिजिटल लेनदेन पर प्रति माह ₹100 तक का कैशबैक प्रोत्साहन'
    ],
    targetBeneficiaries: [
      'Artisans & Craftspersons across 18 traditional trades (Carpenters, Blacksmiths, Goldsmiths, Potters, Cobblers, Tailors, Barbers, Weavers, etc.)',
      'Rural & Urban Micro Enterprise Craftsmen',
      'Open to all social categories engaged in family crafts'
    ],
    jurisdictionLevel: 'national',
    applicableState: 'All',
    applicableDistricts: ['All'],
    isOpenToAllCategories: true,
    coverageBadge: 'National Open Scheme (All Towns & Villages)',
    subsidyType: 'toolkit_grant',
    eligibility: {
      allowedCategories: ['ALL', 'General', 'SC', 'ST', 'OBC', 'EBC', 'DNT', 'SafaiKaramchari', 'Divyangjan', 'Minority', 'General_EWS'],
      maxAnnualFamilyIncome: null,
      incomeCeilingNotes: 'No formal income ceiling. Applicant must be engaged in one of the 18 notified artisan trades on self-employment basis.',
      minAge: 18,
      maxAge: 75,
      allowedPurposes: ['start_business', 'expand_business', 'micro_project', 'artisan_toolkit', 'equipment_purchase'],
      minProjectCost: 15000,
      maxProjectCost: 300000,
      maxFinancingPercentage: 100,
      promoterContributionMinPct: 0,
      genderPreference: 'all',
      specialTargetGroups: ['Traditional Artisans', 'Sub-Town & Rural Craftspersons', 'Family Trade Workers']
    },
    financialTerms: {
      minLoanAmount: 25000,
      maxLoanAmount: 300000,
      interestRateStandard: 5.0,
      interestRateConcessionalWomen: 5.0,
      rebateOnPromptRepaymentPct: 1.0,
      maxMoratoriumMonths: 6,
      maxTenureYears: 4,
      subsidyDetails: '₹15,000 free toolkit grant + 8% interest subvention borne directly by the Ministry of MSME.'
    },
    requiredDocuments: [
      { id: 'aadhaar_id', name: 'Aadhaar Card (Linked with Mobile)', hindiName: 'आधार कार्ड (मोबाइल से लिंक)', required: true, category: 'identity', description: 'Mandatory Aadhaar authentication for DBT.' },
      { id: 'bank_statement', name: 'Active Bank Account Details', hindiName: 'बैंक खाता विवरण', required: true, category: 'bank', description: 'For direct credit of toolkit incentive and loan sanction.' },
      { id: 'ration_card', name: 'Ration Card / Family Composition Document', hindiName: 'राशन कार्ड / परिवार विवरण', required: true, category: 'identity', description: 'To verify one member per family guideline.' },
      { id: 'trade_declaration', name: 'Self-Declaration of Artisan Profession', hindiName: 'कारीगर व्यवसाय स्व-घोषणा', required: true, category: 'project', description: 'Declaration of practice in one of 18 trades verified by Gram Panchayat or ULB.' }
    ],
    channelPartnerTypes: ['PSB', 'RRB', 'SCA'],
    applicationPathway: 'Enroll via Common Services Centre (CSC) or online on the PM Vishwakarma Portal. Verification conducted by Gram Panchayat / Urban Local Body (ULB) followed by District Implementation Committee.',
    officialSourceUrl: 'https://pmvishwakarma.gov.in/',
    gazetteNotificationRef: 'MoMSME/PM-Vishwakarma/Guidelines/2023-24',
    lastVerifiedDate: '2026-02-15',
    isDemoData: false
  },
  {
    id: 'pm-svanidhi',
    code: 'PMSVANIDHI-02',
    name: 'PM SVANidhi (PM Street Vendor’s AtmaNirbhar Nidhi)',
    hindiName: 'पीएम स्वनिधि योजना (स्ट्रीट वेंडर आत्मनिर्भर निधि)',
    issuingAgency: 'MoHUA',
    agencyFullName: 'Ministry of Housing and Urban Affairs, Government of India',
    schemeType: 'micro_credit',
    description: 'Flagship collateral-free working capital loan scheme tailored for street vendors, hawkers, thela-walas, and small roadside service providers across all statutory urban towns, municipal corporations, and peri-urban areas. Features graduated credit tranches (₹10k, ₹20k, ₹50k) with 7% interest subsidy and cashback for digital payments.',
    hindiDescription: 'शहरी, अर्ध-शहरी और कस्बों के रेहड़ी-पटरी विक्रेताओं और फेरीवालों के लिए संपार्श्विक-मुक्त (बिना गारंटी) ऋण। ₹10,000, ₹20,000 और ₹50,000 के चरणबद्ध ऋण, 7% ब्याज सब्सिडी एवं डिजिटल कैशबैक।',
    keyBenefits: [
      'Graduated loan tranches: 1st tranche ₹10,000 (1 yr), 2nd tranche ₹20,000 (18 mo), 3rd tranche ₹50,000 (36 mo)',
      '7% annual interest subsidy credited directly to vendor bank account on quarterly basis via DBT',
      'No collateral, hypothecation, or guarantor requirement',
      'Cashback incentives up to ₹1,200 per year (₹100/month) for accepting digital UPI payments',
      'Direct linkage with PM Suraksha Bima Yojana, PM Jeevan Jyoti Bima, and SVANidhi se Samriddhi'
    ],
    hindiKeyBenefits: [
      '₹10,000, ₹20,000 और ₹50,000 के चरणबद्ध ऋण बिना किसी गारंटर के',
      'नियमित पुनर्भुगतान पर 7% की वार्षिक ब्याज सब्सिडी सीधे बैंक खाते में (डीबीटी)',
      'डिजिटल यूपीआई भुगतान स्वीकार करने पर ₹1,200 प्रति वर्ष तक कैशबैक',
      'क्रेडिट स्कोर मजबूत होने पर अगली बार तुरंत बड़े ऋण की पात्रता',
      'स्वनिधि से समृद्धि के तहत सामाजिक सुरक्षा योजनाओं से जुड़ाव'
    ],
    targetBeneficiaries: [
      'Street Vendors, Vegetable/Fruit Sellers, Tea Stall Owners, Food Carts',
      'Cobblers, Barbers, Tailors, Flower Vendors operating on streets/footpaths',
      'Open to all social categories across all municipal cities and sub-towns'
    ],
    jurisdictionLevel: 'town_municipal',
    applicableState: 'All',
    applicableDistricts: ['All'],
    isOpenToAllCategories: true,
    coverageBadge: 'Urban & Sub-Town Street Vendors (All Categories)',
    subsidyType: 'interest_subvention',
    eligibility: {
      allowedCategories: ['ALL', 'General', 'SC', 'ST', 'OBC', 'EBC', 'DNT', 'SafaiKaramchari', 'Divyangjan', 'Minority', 'General_EWS'],
      maxAnnualFamilyIncome: null,
      incomeCeilingNotes: 'No formal income certificate required; Certificate of Vending (CoV) or Letter of Recommendation (LoR) from Urban Local Body applies.',
      minAge: 18,
      maxAge: 70,
      allowedPurposes: ['start_business', 'expand_business', 'micro_project', 'working_capital'],
      minProjectCost: 10000,
      maxProjectCost: 50000,
      maxFinancingPercentage: 100,
      promoterContributionMinPct: 0,
      genderPreference: 'all',
      specialTargetGroups: ['Street Vendors', 'Urban Poor', 'Micro Traders in Municipalities & Sub-Towns']
    },
    financialTerms: {
      minLoanAmount: 10000,
      maxLoanAmount: 50000,
      interestRateStandard: 7.5,
      interestRateConcessionalWomen: 7.0,
      rebateOnPromptRepaymentPct: 7.0,
      maxMoratoriumMonths: 1,
      maxTenureYears: 3,
      subsidyDetails: '7% interest subsidy paid directly to bank account via DBT. Digital transactions yield up to ₹1,200 annual cashback.'
    },
    requiredDocuments: [
      { id: 'aadhaar_id', name: 'Aadhaar Card with linked Mobile OTP', hindiName: 'आधार कार्ड (ओटीपी हेतु मोबाइल लिंक)', required: true, category: 'identity', description: 'Instant e-KYC.' },
      { id: 'vending_proof', name: 'Certificate of Vending (CoV) / Identity Card / ULB Recommendation Letter (LoR)', hindiName: 'विक्रेता प्रमाण पत्र (CoV) / नगर पालिका पत्र (LoR)', required: true, category: 'project', description: 'Issued by Town Vending Committee (TVC) or Municipal Corporation.' },
      { id: 'bank_statement', name: 'Bank Account Passbook Copy', hindiName: 'बैंक खाता पासबुक', required: true, category: 'bank', description: 'Active bank account for direct disbursement.' }
    ],
    channelPartnerTypes: ['PSB', 'RRB', 'NBFC_MFI'],
    applicationPathway: 'Apply directly through the PM SVANidhi Portal or mobile app, Common Service Centres (CSC), or through Urban Local Body (ULB) / Municipality town coordinators.',
    officialSourceUrl: 'https://pmsvanidhi.mohua.gov.in/',
    gazetteNotificationRef: 'MoHUA/PMSVANidhi/Policy/2020-2026',
    lastVerifiedDate: '2026-02-18',
    isDemoData: false
  },
  {
    id: 'pmegp-kvic',
    code: 'PMEGP-KVIC-03',
    name: 'Prime Minister’s Employment Generation Programme (PMEGP)',
    hindiName: 'प्रधानमंत्री रोजगार सृजन कार्यक्रम (पीएमईजीपी)',
    issuingAgency: 'Ministry of MSME & KVIC',
    agencyFullName: 'Khadi and Village Industries Commission & District Industries Centres (DIC)',
    schemeType: 'term_loan',
    description: 'Major credit-linked capital subsidy scheme implemented nationwide through District Industries Centres (DIC), KVIC, and State KVIBs in every district and sub-town. Admissible project cost up to ₹50 Lakhs for manufacturing and ₹20 Lakhs for service/business units, with government subsidies from 15% to 35%.',
    hindiDescription: 'सूक्ष्म उद्यमों की स्थापना हेतु प्रमुख क्रेडिट-लिंक्ड पूंजीगत सब्सिडी योजना। विनिर्माण क्षेत्र में ₹50 लाख तक और सेवा क्षेत्र में ₹20 लाख तक की परियोजनाओं पर 15% से 35% तक सरकारी सब्सिडी (मार्जिन मनी)।',
    keyBenefits: [
      'Generous government subsidy (Margin Money): 25% (Rural General), 35% (Rural SC/ST/OBC/Women/Minorities/Divyangjan/NER)',
      'Urban subsidy: 15% for General category, 25% for Special Categories (SC/ST/OBC/Women/Minority)',
      'Low promoter contribution: only 5% for special categories (10% for general)',
      'Second loan up to ₹1 Crore (manufacturing) / ₹25 Lakhs (services) for existing PMEGP units with 15%-20% subsidy',
      'Mandatory free Entrepreneurship Development Programme (EDP) training provided before disbursement'
    ],
    hindiKeyBenefits: [
      'ग्रामीण क्षेत्रों में विशेष श्रेणी (SC/ST/OBC/महिला/दिव्यांग/अल्पसंख्यक) को 35% तक भारी पूंजी सब्सिडी',
      'शहरी क्षेत्रों में विशेष श्रेणियों को 25% और सामान्य वर्ग को 15% सब्सिडी',
      'स्वयं का अंशदान केवल 5% (विशेष वर्ग) या 10% (सामान्य वर्ग)',
      'सफल इकाइयों को विस्तार के लिए ₹1 करोड़ तक का दूसरा ऋण 15-20% सब्सिडी के साथ',
      'उद्यमिता विकास प्रशिक्षण (ईडीपी) की मुफ्त व्यवस्था'
    ],
    targetBeneficiaries: [
      'New Micro-Entrepreneurs establishing Manufacturing or Service enterprises',
      'Rural & Urban Youth, Self-Help Groups (SHGs), Cooperative Societies',
      'Open to all categories with elevated subsidies for marginalized entrepreneurs'
    ],
    jurisdictionLevel: 'district',
    applicableState: 'All',
    applicableDistricts: ['All'],
    isOpenToAllCategories: true,
    coverageBadge: 'District DIC & Sub-Town Open Scheme (15%–35% Subsidy)',
    subsidyType: 'capital_subsidy',
    eligibility: {
      allowedCategories: ['ALL', 'General', 'SC', 'ST', 'OBC', 'EBC', 'DNT', 'SafaiKaramchari', 'Divyangjan', 'Minority', 'General_EWS'],
      maxAnnualFamilyIncome: null,
      incomeCeilingNotes: 'No family income ceiling. Eighth pass mandatory for projects above ₹10 Lakhs (manufacturing) or ₹5 Lakhs (services).',
      minAge: 18,
      maxAge: 65,
      allowedPurposes: ['start_business', 'large_project', 'equipment_purchase', 'food_processing'],
      minProjectCost: 100000,
      maxProjectCost: 5000000,
      maxFinancingPercentage: 95,
      promoterContributionMinPct: 5,
      genderPreference: 'all',
      specialTargetGroups: ['Rural Entrepreneurs', 'District Industries Centre Applicants', 'Women & SC/ST Founders']
    },
    financialTerms: {
      minLoanAmount: 100000,
      maxLoanAmount: 4750000,
      interestRateStandard: 8.5,
      interestRateConcessionalWomen: 8.0,
      rebateOnPromptRepaymentPct: 0.5,
      maxMoratoriumMonths: 12,
      maxTenureYears: 7,
      subsidyDetails: '15% to 35% back-ended capital subsidy kept in Term Deposit Receipt (TDR) for 3 years, then credited to loan account.'
    },
    requiredDocuments: [
      { id: 'aadhaar_pan', name: 'Aadhaar Card and PAN Card', hindiName: 'आधार एवं पैन कार्ड', required: true, category: 'identity', description: 'Standard KYC.' },
      { id: 'education_cert', name: '8th Standard Pass Certificate or Marksheet', hindiName: '8वीं पास प्रमाण पत्र (₹10L से अधिक हेतु)', required: true, category: 'education', description: 'Required for manufacturing > ₹10L or service > ₹5L.' },
      { id: 'caste_cert', name: 'Category Certificate (for SC/ST/OBC/Minority/Divyangjan)', hindiName: 'जाति / विशेष श्रेणी प्रमाण पत्र', required: false, category: 'caste', description: 'Required to claim 25%-35% special subsidy rate.' },
      { id: 'project_report', name: 'Detailed Bankable Project Report (DPR)', hindiName: 'विस्तृत बैंक योग्य डीपीआर', required: true, category: 'project', description: 'Prepared manually or generated via KVIC online DPR portal.' },
      { id: 'rural_cert', name: 'Rural Area Certificate (if claiming 25%-35% rural subsidy)', hindiName: 'ग्रामीण क्षेत्र प्रमाण पत्र', required: false, category: 'project', description: 'Issued by Gram Panchayat or Block Development Officer (BDO).' }
    ],
    channelPartnerTypes: ['PSB', 'RRB', 'SCA'],
    applicationPathway: 'Apply 100% online through the PMEGP e-Portal (KVIC Online). Applications are routed to the District Level Task Force Committee (DLTFC) headed by District Collector/Magistrate.',
    officialSourceUrl: 'https://www.kviconline.gov.in/pmegpeportal/pmegphome/index.jsp',
    gazetteNotificationRef: 'PMEGP/MoMSME/Revised-Guidelines/2022-2026',
    lastVerifiedDate: '2026-02-10',
    isDemoData: false
  },
  {
    id: 'pmmy-mudra-shishu',
    code: 'PMMY-SHISHU-04',
    name: 'Pradhan Mantri Mudra Yojana (PMMY) - Shishu Scheme',
    hindiName: 'प्रधानमंत्री मुद्रा योजना (शिशु श्रेणी - ₹50,000 तक)',
    issuingAgency: 'DFS / MUDRA',
    agencyFullName: 'Department of Financial Services, Ministry of Finance, Government of India',
    schemeType: 'micro_credit',
    description: 'Entry-level micro-finance scheme providing collateral-free loans up to ₹50,000 for setting up small shops, repair kiosks, tailoring units, artisan work, fruit/vegetable vending, and petty trading across all cities, towns, and villages.',
    hindiDescription: 'लघु दुकानदारों, कारीगरों और नए सूक्ष्म व्यवसाय शुरू करने वालों के लिए ₹50,000 तक का बिना गारंटी ऋण। न्यूनतम कागजी कार्रवाई और शून्य प्रोसेसिंग शुल्क।',
    keyBenefits: [
      'Micro-loans up to ₹50,000 with zero collateral or guarantee requirement',
      'Zero processing fee and zero upfront margin money requirement',
      'Available through all public, private, regional rural, and small finance banks',
      'Repayment tenure up to 5 years with nominal monthly installments',
      'Mudra RuPay Card issued for convenient working capital withdrawal'
    ],
    hindiKeyBenefits: [
      '₹50,000 तक का ऋण बिना किसी संपत्ति को गिरवी रखे या गारंटर दिए',
      'शून्य प्रोसेसिंग शुल्क एवं कोई मार्जिन मनी नहीं',
      'सभी सरकारी, ग्रामीण और लघु वित्त बैंकों में आसानी से उपलब्ध',
      '5 वर्ष तक की आसान किस्तों में पुनर्भुगतान'
    ],
    targetBeneficiaries: [
      'Petty Shopkeepers, Fruit/Vegetable Vendors, Tea Stalls, Cobblers',
      'Artisans, Tailors, Barbers, Repair Mechanics, Small Home Businesses',
      'Open to all citizens across all states, districts, and sub-towns'
    ],
    jurisdictionLevel: 'national',
    applicableState: 'All',
    applicableDistricts: ['All'],
    isOpenToAllCategories: true,
    coverageBadge: 'National Micro-Credit (Up to ₹50,000)',
    subsidyType: 'concessional_loan',
    eligibility: {
      allowedCategories: ['ALL', 'General', 'SC', 'ST', 'OBC', 'EBC', 'DNT', 'SafaiKaramchari', 'Divyangjan', 'Minority', 'General_EWS'],
      maxAnnualFamilyIncome: null,
      incomeCeilingNotes: 'No formal income ceiling; based on viable proposed cashflow.',
      minAge: 18,
      maxAge: 70,
      allowedPurposes: ['start_business', 'micro_project', 'working_capital', 'artisan_toolkit'],
      minProjectCost: 10000,
      maxProjectCost: 60000,
      maxFinancingPercentage: 100,
      promoterContributionMinPct: 0,
      genderPreference: 'all',
      specialTargetGroups: ['Petty Entrepreneurs', 'Women Micro-Borrowers', 'Rural & Urban Micro Units']
    },
    financialTerms: {
      minLoanAmount: 10000,
      maxLoanAmount: 50000,
      interestRateStandard: 7.5,
      interestRateConcessionalWomen: 7.0,
      rebateOnPromptRepaymentPct: 0.5,
      maxMoratoriumMonths: 3,
      maxTenureYears: 5,
      subsidyDetails: 'Covered under Credit Guarantee Fund for Micro Units (CGFMU). Zero processing fee.'
    },
    requiredDocuments: [
      { id: 'aadhaar_id', name: 'Aadhaar Card / Voter ID', hindiName: 'आधार कार्ड / पहचान प्रमाण', required: true, category: 'identity', description: 'Proof of identity and address.' },
      { id: 'bank_statement', name: 'Bank Account Details / Passbook', hindiName: 'बैंक पासबुक', required: true, category: 'bank', description: 'Active bank account details.' },
      { id: 'passport_photo', name: '2 Passport Size Photographs', hindiName: '2 पासपोर्ट फोटो', required: true, category: 'identity', description: 'Standard loan application KYC.' }
    ],
    channelPartnerTypes: ['PSB', 'RRB', 'NBFC_MFI'],
    applicationPathway: 'Apply at any commercial bank, Regional Rural Bank (RRB), Small Finance Bank (SFB), or through the JanSamarth Portal.',
    officialSourceUrl: 'https://www.mudra.org.in/',
    gazetteNotificationRef: 'DFS/PMMY/Guidelines/Shishu-2024',
    lastVerifiedDate: '2026-02-12',
    isDemoData: false
  },
  {
    id: 'pmmy-mudra-kishore-tarun',
    code: 'PMMY-KT-05',
    name: 'Pradhan Mantri Mudra Yojana (PMMY) - Kishore & Tarun / Tarun Plus',
    hindiName: 'प्रधानमंत्री मुद्रा योजना (किशोर, तरुण एवं तरुण प्लस)',
    issuingAgency: 'DFS / MUDRA',
    agencyFullName: 'Micro Units Development & Refinance Agency, Ministry of Finance',
    schemeType: 'micro_credit',
    description: 'Provides collateral-free institutional credit to non-corporate, non-farm small/micro enterprises. Kishore covers loans ₹50,000 to ₹5 Lakhs, Tarun covers loans ₹5 Lakhs to ₹10 Lakhs, and the updated Tarun Plus covers loans up to ₹20 Lakhs for entrepreneurs who have successfully repaid prior Mudra loans.',
    hindiDescription: 'गैर-कॉर्पोरेट, गैर-कृषि लघु एवं सूक्ष्म उद्यमों के लिए बिना गारंटी ऋण। किशोर (₹50,000 से ₹5 लाख), तरुण (₹5 लाख से ₹10 लाख) और तरुण प्लस (सफल पुराने ग्राहकों हेतु ₹20 लाख तक)।',
    keyBenefits: [
      'No collateral security or third-party guarantee required for loans up to ₹10 Lakhs (and up to ₹20L for Tarun Plus)',
      'Working capital flexibility through Mudra RuPay Debit Card',
      'Wide accessibility across 100% of public, private, and regional rural banks',
      'Special concessional spread for women entrepreneurs and manufacturing enterprises',
      'Tenure up to 5 to 7 years with affordable reducing balance interest'
    ],
    hindiKeyBenefits: [
      'बिना किसी संपत्ति को बंधक रखे ₹10 लाख (एवं अच्छे ट्रैक रिकॉर्ड पर ₹20 लाख) तक ऋण',
      'मुद्रा रुपे कार्ड से कार्यशील पूंजी की सुगम निकासी',
      'महिला उद्यमियों को विशेष रियायती ब्याज दर',
      '5 से 7 वर्ष की लचीली पुनर्भुगतान अवधि'
    ],
    targetBeneficiaries: [
      'Micro Enterprises, Fabricators, Small Manufacturing Units, Food Processing',
      'Retailers, Traders, Logistics/Transport Operators, Service Providers',
      'Open to all social categories across India'
    ],
    jurisdictionLevel: 'national',
    applicableState: 'All',
    applicableDistricts: ['All'],
    isOpenToAllCategories: true,
    coverageBadge: 'National Collateral-Free Credit (₹50k to ₹20 Lakhs)',
    subsidyType: 'concessional_loan',
    eligibility: {
      allowedCategories: ['ALL', 'General', 'SC', 'ST', 'OBC', 'EBC', 'DNT', 'SafaiKaramchari', 'Divyangjan', 'Minority', 'General_EWS'],
      maxAnnualFamilyIncome: null,
      incomeCeilingNotes: 'No formal income ceiling; viable business cashflow required.',
      minAge: 18,
      maxAge: 65,
      allowedPurposes: ['start_business', 'expand_business', 'micro_project', 'transport_green', 'working_capital', 'equipment_purchase'],
      minProjectCost: 50000,
      maxProjectCost: 2500000,
      maxFinancingPercentage: 85,
      promoterContributionMinPct: 15,
      genderPreference: 'all',
      specialTargetGroups: ['Small Shopkeepers', 'Micro-Entrepreneurs', 'Artisans', 'Transport Operators']
    },
    financialTerms: {
      minLoanAmount: 50000,
      maxLoanAmount: 2000000,
      interestRateStandard: 8.5,
      interestRateConcessionalWomen: 8.0,
      rebateOnPromptRepaymentPct: 0.25,
      maxMoratoriumMonths: 6,
      maxTenureYears: 5,
      subsidyDetails: 'Covered under Credit Guarantee for Micro Units (CGFMU). No processing fees for Kishore loans up to ₹5 Lakhs.'
    },
    requiredDocuments: [
      { id: 'aadhaar_pan', name: 'Aadhaar Card and PAN Card', hindiName: 'आधार और पैन कार्ड', required: true, category: 'identity', description: 'Standard KYC proof.' },
      { id: 'business_proof', name: 'Udyam Registration Certificate / Shop Act License', hindiName: 'उद्यम पंजीकरण प्रमाण पत्र', required: false, category: 'project', description: 'Proof of business registration.' },
      { id: 'bank_statement', name: 'Bank Statement for last 6 months', hindiName: 'बैंक खाता विवरण (विगत 6 माह)', required: true, category: 'bank', description: 'Savings or current bank statement.' }
    ],
    channelPartnerTypes: ['PSB', 'RRB', 'NBFC_MFI'],
    applicationPathway: 'Apply at any scheduled commercial bank or via the national JanSamarth Portal (jansamarth.in).',
    officialSourceUrl: 'https://www.mudra.org.in/',
    gazetteNotificationRef: 'DFS/PMMY/TarunPlus-UnionBudget/2024-2026',
    lastVerifiedDate: '2026-02-14',
    isDemoData: false
  },
  {
    id: 'day-nulm-sep',
    code: 'DAY-NULM-SEP-06',
    name: 'DAY-NULM Self Employment Programme (SEP - Urban & Sub-Towns)',
    hindiName: 'दीनदयाल अंत्योदय योजना - राष्ट्रीय शहरी आजीविका मिशन (स्वरोजगार कार्यक्रम)',
    issuingAgency: 'MoHUA',
    agencyFullName: 'Ministry of Housing and Urban Affairs, Government of India',
    schemeType: 'subsidy_grant',
    description: 'Provides financial assistance to urban poor, informal workers, and small micro-entrepreneurs living in municipal cities, statutory towns, and sub-towns for establishing individual or group micro-enterprises. Features interest subvention on all interest over 7% p.a.',
    hindiDescription: 'शहरी गरीबों और कस्बों के सूक्ष्म उद्यमियों के लिए व्यक्तिगत (₹2 लाख तक) और समूह (₹10 लाख तक) ऋण। 7% से अधिक के पूरे ब्याज पर सरकारी अनुदान (सबवेंशन)।',
    keyBenefits: [
      'Individual micro-enterprise loan up to ₹2,00,000; Group enterprise loan up to ₹10,00,000',
      'Comprehensive interest subvention: borrower pays only 7% interest; difference above 7% paid by Central Govt',
      'Additional 3% interest subvention for women beneficiaries for prompt repayment (effective net interest only 4%)',
      'No collateral or third-party guarantee required for loans up to ₹10 Lakhs',
      'Skill training under EST&P (Employment through Skills Training & Placement) provided free of cost'
    ],
    hindiKeyBenefits: [
      'व्यक्तिगत ऋण ₹2 लाख तक एवं समूह ऋण ₹10 लाख तक बिना किसी संपत्ति गारंटी के',
      '7% से अधिक के ब्याज पर सरकारी छूट (सबवेंशन)',
      'समय पर भुगतान करने वाली महिला लाभार्थियों को 3% की अतिरिक्त छूट (शुद्ध ब्याज केवल 4%)',
      'शहरी स्थानीय निकायों (नगर पालिका/नगर निगम) द्वारा सीधा सहयोग'
    ],
    targetBeneficiaries: [
      'Urban Poor, Micro-Entrepreneurs in Municipalities, Towns, and Sub-Towns',
      'Urban Women Self Help Groups (SHGs), Slum Dwellers, Street Artisans',
      'Open to all social categories living in urban statutory areas'
    ],
    jurisdictionLevel: 'town_municipal',
    applicableState: 'All',
    applicableDistricts: ['All'],
    isOpenToAllCategories: true,
    coverageBadge: 'Urban & Sub-Town Municipalities (Interest Subvention above 7%)',
    subsidyType: 'interest_subvention',
    eligibility: {
      allowedCategories: ['ALL', 'General', 'SC', 'ST', 'OBC', 'EBC', 'DNT', 'SafaiKaramchari', 'Divyangjan', 'Minority', 'General_EWS'],
      maxAnnualFamilyIncome: 300000,
      incomeCeilingNotes: 'Urban poor families identified under ULB poverty register or family income under ₹3.00 Lakhs.',
      minAge: 18,
      maxAge: 65,
      allowedPurposes: ['start_business', 'micro_project', 'expand_business', 'working_capital'],
      minProjectCost: 20000,
      maxProjectCost: 200000,
      maxFinancingPercentage: 95,
      promoterContributionMinPct: 5,
      genderPreference: 'all',
      specialTargetGroups: ['Urban Informal Workers', 'Sub-Town Vendors', 'Women SHG Members']
    },
    financialTerms: {
      minLoanAmount: 20000,
      maxLoanAmount: 200000,
      interestRateStandard: 7.0,
      interestRateConcessionalWomen: 4.0,
      rebateOnPromptRepaymentPct: 3.0,
      maxMoratoriumMonths: 6,
      maxTenureYears: 5,
      subsidyDetails: 'Interest subvention over 7% p.a. Additional 3% subvention for women beneficiaries on prompt repayment.'
    },
    requiredDocuments: [
      { id: 'aadhaar_id', name: 'Aadhaar Card', hindiName: 'आधार कार्ड', required: true, category: 'identity', description: 'Proof of identity.' },
      { id: 'address_proof', name: 'Urban Resident Proof / Municipal Ward Certificate', hindiName: 'शहरी निवास प्रमाण / नगर पालिका वार्ड पत्र', required: true, category: 'identity', description: 'Proof of residence in statutory town/city.' },
      { id: 'project_brief', name: 'Micro-Enterprise Proposal / Application Form', hindiName: 'सूक्ष्म व्यवसाय प्रस्ताव पत्र', required: true, category: 'project', description: 'Brief statement of business trade.' }
    ],
    channelPartnerTypes: ['PSB', 'RRB', 'SCA'],
    applicationPathway: 'Submit application to the Community Organizer (CO) or City Mission Management Unit (CMMU) at your local Municipal Corporation / Municipality Nagar Palika office.',
    officialSourceUrl: 'https://nulm.gov.in/',
    gazetteNotificationRef: 'MoHUA/NULM/SEP/2023-R2',
    lastVerifiedDate: '2026-01-20',
    isDemoData: false
  },
  {
    id: 'day-nrlm-aajeevika',
    code: 'DAY-NRLM-07',
    name: 'DAY-NRLM (Deendayal Antyodaya Yojana - National Rural Livelihoods Mission)',
    hindiName: 'दीनदयाल अंत्योदय योजना - राष्ट्रीय ग्रामीण आजीविका मिशन (आजीविका)',
    issuingAgency: 'MoRD',
    agencyFullName: 'Ministry of Rural Development, Government of India',
    schemeType: 'women_empowerment',
    description: 'Empowers rural women entrepreneurs through Self-Help Groups (SHGs) and Village Organizations. Provides subsidized institutional credit linkage up to ₹3,00,000 at 7% p.a., with an extra 3% prompt repayment subvention bringing effective interest down to 4% p.a. for micro-enterprises, dairy, tailoring, and agro-processing.',
    hindiDescription: 'ग्रामीण और कस्बाई महिलाओं के स्वयं सहायता समूहों (एसएचजी) के लिए ₹3 लाख तक का बैंक ऋण केवल 7% ब्याज पर, तथा समय पर भुगतान पर 3% अतिरिक्त छूट (शुद्ध ब्याज 4%)।',
    keyBenefits: [
      'SHG enterprise loan with interest subvention up to ₹3,00,000 at 7% p.a.',
      'Prompt repayment incentive: 3% additional interest subvention reducing net interest to just 4% p.a.',
      'Community Investment Fund (CIF) revolving support up to ₹1,50,000 per SHG',
      'No collateral or third-party guarantee required for loans up to ₹20 Lakhs to SHGs under RBI guidelines',
      'Special priority for women, SC, ST, minority, and single women households'
    ],
    hindiKeyBenefits: [
      '₹3 लाख तक का ऋण केवल 7% ब्याज पर (समय पर भुगतान पर शुद्ध ब्याज 4%)',
      'एसएचजी को ₹20 लाख तक के ऋण पर किसी संपत्ति को बंधक रखने की आवश्यकता नहीं',
      'ग्राम संगठन एवं आजीविका मिशन द्वारा प्रत्यक्ष मार्गदर्शन',
      'कृषि, डेयरी, सिलाई, हस्तशिल्प और ग्रामीण खुदरा व्यापार हेतु विशेष सहायता'
    ],
    targetBeneficiaries: [
      'Rural Women Entrepreneurs & Micro Artisans',
      'Women Self Help Groups (SHGs) and Enterprise Collectives',
      'Open to all rural households with prioritization for marginalized women'
    ],
    jurisdictionLevel: 'district',
    applicableState: 'All',
    applicableDistricts: ['All'],
    isOpenToAllCategories: true,
    coverageBadge: 'Rural & Sub-Town Women Enterprise (Net 4% Concession)',
    subsidyType: 'interest_subvention',
    eligibility: {
      allowedCategories: ['ALL', 'General', 'SC', 'ST', 'OBC', 'EBC', 'DNT', 'SafaiKaramchari', 'Divyangjan', 'Minority', 'General_EWS'],
      maxAnnualFamilyIncome: null,
      incomeCeilingNotes: 'Participatory Identification of Poor (PIP) process used by Gram Sabha; no formal income certificate required.',
      minAge: 18,
      maxAge: 65,
      allowedPurposes: ['start_business', 'micro_project', 'expand_business'],
      minProjectCost: 15000,
      maxProjectCost: 300000,
      maxFinancingPercentage: 100,
      promoterContributionMinPct: 0,
      genderPreference: 'female_only',
      specialTargetGroups: ['Rural Women', 'SHG Members', 'Artisans & Dairy Workers']
    },
    financialTerms: {
      minLoanAmount: 15000,
      maxLoanAmount: 300000,
      interestRateStandard: 7.0,
      interestRateConcessionalWomen: 4.0,
      rebateOnPromptRepaymentPct: 3.0,
      maxMoratoriumMonths: 6,
      maxTenureYears: 5,
      subsidyDetails: 'Interest subvention down to 7%, plus 3% prompt repayment rebate. Revolving Fund & CIF grants also accessible.'
    },
    requiredDocuments: [
      { id: 'aadhaar_id', name: 'Aadhaar Card', hindiName: 'आधार कार्ड', required: true, category: 'identity', description: 'Aadhaar ID proof.' },
      { id: 'shg_passbook', name: 'SHG Membership Passbook & Resolution', hindiName: 'एसएचजी सदस्यता पासबुक एवं प्रस्ताव', required: true, category: 'bank', description: 'Proof of active membership in recognized SHG.' },
      { id: 'bank_statement', name: 'Bank Account Details', hindiName: 'बैंक खाता विवरण', required: true, category: 'bank', description: 'Account linked with SHG bank credit linkage.' }
    ],
    channelPartnerTypes: ['PSB', 'RRB', 'NBFC_MFI'],
    applicationPathway: 'Apply through your Village Organization (VO), Gram Panchayat Level Federation, or District Mission Management Unit (DMMU).',
    officialSourceUrl: 'https://aajeevika.gov.in/',
    gazetteNotificationRef: 'MoRD/DAY-NRLM/Guidelines/2023-26',
    lastVerifiedDate: '2026-02-16',
    isDemoData: false
  },
  {
    id: 'pmfme-food-processing',
    code: 'PMFME-ODOP-08',
    name: 'PM Formalisation of Micro food processing Enterprises (PMFME)',
    hindiName: 'प्रधानमंत्री सूक्ष्म खाद्य उद्योग उन्नयन योजना (पीएमएफएमई)',
    issuingAgency: 'MoFPI',
    agencyFullName: 'Ministry of Food Processing Industries, Government of India',
    schemeType: 'subsidy_grant',
    description: 'Credit-linked capital subsidy scheme providing 35% subsidy up to ₹10 Lakhs for micro food processing enterprises (spices, flour milling, bakery, pickles, dairy, millet processing, edible oils) based on the One District One Product (ODOP) strategy across all districts of India.',
    hindiDescription: 'खाद्य प्रसंस्करण इकाइयों (मसाले, बेकरी, अचार, आटा चक्की, तेल घानी, बाजरा/मिलेट उत्पाद आदि) के लिए 35% क्रेडिट-लिंक्ड पूंजी सब्सिडी (अधिकतम ₹10 लाख)।',
    keyBenefits: [
      '35% credit-linked capital subsidy on eligible project cost with maximum ceiling of ₹10 Lakhs per enterprise',
      'Special seed capital of ₹40,000 per SHG member for working capital and small tools',
      'Common Facility Centre (CFC) and incubation center support for packaging, branding, and testing',
      'Branding and marketing support of 50% for ODOP products in domestic and retail markets',
      'Free technical training and handholding support through District Resource Persons (DRPs)'
    ],
    hindiKeyBenefits: [
      'पात्र परियोजना लागत पर 35% पूंजी सब्सिडी (अधिकतम ₹10 लाख प्रति इकाई)',
      'एसएचजी सदस्यों को ₹40,000 की बीज पूंजी (सीड कैपिटल) कार्यशील पूंजी हेतु',
      'ब्रांडिंग, एफएसएसएआई (FSSAI) लाइसेंस और पैकेजिंग में 50% सरकारी मदद',
      'जिला संसाधन व्यक्तियों (डीआरपी) द्वारा डीपीआर बनाने में मुफ्त सहयोग'
    ],
    targetBeneficiaries: [
      'Micro Food Processors, Bakery Operators, Oil Mills, Spice Grinders',
      'Farmer Producer Organizations (FPOs), Producer Cooperatives, SHGs',
      'Open to all individual entrepreneurs and groups across all districts'
    ],
    jurisdictionLevel: 'district',
    applicableState: 'All',
    applicableDistricts: ['All'],
    isOpenToAllCategories: true,
    coverageBadge: 'District ODOP Food Processing (35% Subsidy up to ₹10L)',
    subsidyType: 'capital_subsidy',
    eligibility: {
      allowedCategories: ['ALL', 'General', 'SC', 'ST', 'OBC', 'EBC', 'DNT', 'SafaiKaramchari', 'Divyangjan', 'Minority', 'General_EWS'],
      maxAnnualFamilyIncome: null,
      incomeCeilingNotes: 'No income ceiling; existing or new micro food manufacturing units.',
      minAge: 18,
      maxAge: 65,
      allowedPurposes: ['start_business', 'expand_business', 'food_processing', 'equipment_purchase'],
      minProjectCost: 100000,
      maxProjectCost: 3000000,
      maxFinancingPercentage: 90,
      promoterContributionMinPct: 10,
      genderPreference: 'all',
      specialTargetGroups: ['Food Processing Entrepreneurs', 'ODOP District Applicants', 'Rural Agri-Enterprises']
    },
    financialTerms: {
      minLoanAmount: 100000,
      maxLoanAmount: 2500000,
      interestRateStandard: 8.5,
      interestRateConcessionalWomen: 8.0,
      rebateOnPromptRepaymentPct: 0.5,
      maxMoratoriumMonths: 12,
      maxTenureYears: 7,
      subsidyDetails: '35% credit-linked capital subsidy up to ₹10 Lakhs credited directly to bank loan account.'
    },
    requiredDocuments: [
      { id: 'aadhaar_pan', name: 'Aadhaar Card and PAN Card', hindiName: 'आधार एवं पैन कार्ड', required: true, category: 'identity', description: 'Identity proof.' },
      { id: 'fssai_or_udyam', name: 'FSSAI Registration / Udyam Certificate (or willingness to apply)', hindiName: 'एफएसएसएआई या उद्यम पंजीकरण', required: false, category: 'project', description: 'Food safety registration.' },
      { id: 'dpr_food', name: 'Detailed Project Report with Machinery Quotations', hindiName: 'मशीनरी कोटेशन एवं विस्तृत प्रोजेक्ट रिपोर्ट', required: true, category: 'project', description: 'Cost of processing machinery and civil works.' },
      { id: 'bank_statement', name: 'Last 6 Months Bank Statement', hindiName: 'बैंक खाता विवरण', required: true, category: 'bank', description: 'Financial verification.' }
    ],
    channelPartnerTypes: ['PSB', 'RRB'],
    applicationPathway: 'Apply online through the PMFME Portal (pmfme.mofpi.gov.in) with assistance from District Resource Persons (DRP) assigned to every district.',
    officialSourceUrl: 'https://pmfme.mofpi.gov.in/',
    gazetteNotificationRef: 'MoFPI/PMFME/Guidelines/2020-2026',
    lastVerifiedDate: '2026-02-11',
    isDemoData: false
  },
  {
    id: 'cgtmse-credit-guarantee',
    code: 'CGTMSE-MSE-09',
    name: 'Credit Guarantee Scheme for Micro & Small Enterprises (CGTMSE)',
    hindiName: 'सूक्ष्म एवं लघु उद्यम क्रेडिट गारंटी ट्रस्ट (सीजीटीएमएसई)',
    issuingAgency: 'Ministry of MSME & SIDBI',
    agencyFullName: 'Credit Guarantee Fund Trust for Micro and Small Enterprises',
    schemeType: 'working_capital',
    description: 'Enables micro and small entrepreneurs to secure collateral-free credit (both term loan and working capital) up to ₹5 Crores from commercial banks and financial institutions without providing land, building, or third-party collateral.',
    hindiDescription: 'बैंकों से बिना किसी अचल संपत्ति को गिरवी रखे ₹5 करोड़ तक का संपार्श्विक-मुक्त (कोलैटरल-फ्री) व्यापार ऋण प्राप्त करने की राष्ट्रीय गारंटी योजना।',
    keyBenefits: [
      'Collateral-free loans up to ₹5 Crores (guarantee coverage up to 85% for micro units and women)',
      'Covers both term loans (machinery/premises) and working capital/cash credit facilities',
      'Reduced annual guarantee fee of 0.37% for loans up to ₹1 Crore for women, SC/ST, and aspirational districts',
      'Accepted by all Public Sector Banks, Private Banks, RRBs, and NBFCs',
      'No mortgage charges or legal search charges for third-party property'
    ],
    hindiKeyBenefits: [
      'बिना किसी संपत्ति को गिरवी रखे ₹5 करोड़ तक बैंक ऋण',
      'महिलाओं और एससी/एसटी उद्यमियों के लिए 85% तक की गारंटी कवरेज',
      'रियायती वार्षिक गारंटी शुल्क (0.37%)',
      'टर्म लोन एवं कार्यशील पूंजी (कैश क्रेडिट) दोनों पर लागू'
    ],
    targetBeneficiaries: [
      'First-Generation Entrepreneurs lacking physical collateral / real estate',
      'Micro and Small Enterprises in Manufacturing, Services, and Trading',
      'Open to all categories across India'
    ],
    jurisdictionLevel: 'national',
    applicableState: 'All',
    applicableDistricts: ['All'],
    isOpenToAllCategories: true,
    coverageBadge: 'National Collateral-Free Bank Guarantee (Up to ₹5 Cr)',
    subsidyType: 'concessional_loan',
    eligibility: {
      allowedCategories: ['ALL', 'General', 'SC', 'ST', 'OBC', 'EBC', 'DNT', 'SafaiKaramchari', 'Divyangjan', 'Minority', 'General_EWS'],
      maxAnnualFamilyIncome: null,
      incomeCeilingNotes: 'No income ceiling; commercially viable project proposal required.',
      minAge: 18,
      maxAge: 70,
      allowedPurposes: ['start_business', 'expand_business', 'large_project', 'working_capital', 'equipment_purchase'],
      minProjectCost: 200000,
      maxProjectCost: 50000000,
      maxFinancingPercentage: 85,
      promoterContributionMinPct: 15,
      genderPreference: 'all',
      specialTargetGroups: ['First-Generation Entrepreneurs', 'Women MSEs', 'SC/ST MSEs']
    },
    financialTerms: {
      minLoanAmount: 200000,
      maxLoanAmount: 50000000,
      interestRateStandard: 9.0,
      interestRateConcessionalWomen: 8.5,
      rebateOnPromptRepaymentPct: 0.5,
      maxMoratoriumMonths: 12,
      maxTenureYears: 7,
      subsidyDetails: 'Guarantee coverage up to 85% with concessional guarantee fees for women, SC/ST, and micro-borrowers.'
    },
    requiredDocuments: [
      { id: 'udyam_cert', name: 'Udyam Registration Certificate', hindiName: 'उद्यम पंजीकरण प्रमाण पत्र', required: true, category: 'project', description: 'Mandatory MSME registration.' },
      { id: 'pan_aadhaar', name: 'PAN Card and Aadhaar Card', hindiName: 'पैन कार्ड एवं आधार कार्ड', required: true, category: 'identity', description: 'Entity and promoter KYC.' },
      { id: 'dpr_bankable', name: 'Bankable Detailed Project Report (DPR)', hindiName: 'बैंक योग्य परियोजना रिपोर्ट', required: true, category: 'project', description: 'Cashflow forecasts, quotations, and profitability analysis.' },
      { id: 'it_returns', name: 'ITR / Financial Statements (for existing units)', hindiName: 'आयकर रिटर्न / वित्तीय विवरण', required: false, category: 'bank', description: 'Last 1-2 years statements if applicable.' }
    ],
    channelPartnerTypes: ['PSB', 'RRB', 'NBFC_MFI'],
    applicationPathway: 'Approach any scheduled commercial bank or apply online through the JanSamarth Portal requesting coverage under CGTMSE.',
    officialSourceUrl: 'https://www.cgtmse.in/',
    gazetteNotificationRef: 'CGTMSE/Circular/2023-2025/Coverage-5Cr',
    lastVerifiedDate: '2026-02-05',
    isDemoData: false
  },
  {
    id: 'startup-india-seed-fund',
    code: 'SISFS-DPIIT-10',
    name: 'Startup India Seed Fund Scheme (SISFS)',
    hindiName: 'स्टार्टअप इंडिया सीड फंड योजना (एसआईएसएफएस)',
    issuingAgency: 'DPIIT',
    agencyFullName: 'Department for Promotion of Industry and Internal Trade, Ministry of Commerce and Industry',
    schemeType: 'subsidy_grant',
    description: 'Provides financial assistance to early-stage innovative startups for proof of concept, prototype development, product trials, market entry, and commercialization. Grants up to ₹20 Lakhs and convertible debentures/debt up to ₹50 Lakhs.',
    hindiDescription: 'नवाचार (इनोवेशन) आधारित नए स्टार्टअप्स के लिए प्रोटोटाइप विकास हेतु ₹20 लाख तक का अनुदान (ग्रांट) एवं बाजार में विस्तार हेतु ₹50 लाख तक का निवेश ऋण।',
    keyBenefits: [
      'Up to ₹20 Lakhs non-repayable grant for validation of proof of concept or prototype development',
      'Up to ₹50 Lakhs investment through convertible debentures or debt for market entry and scaling up',
      'Disbursed through accredited incubators across all states and tier-2/3 cities',
      'No personal collateral required',
      'Applications open online year-round on the official Seed Fund portal'
    ],
    hindiKeyBenefits: [
      'प्रोटोटाइप विकास हेतु ₹20 लाख तक का गैर-वापसी योग्य अनुदान',
      'उत्पाद के व्यावसायीकरण हेतु ₹50 लाख तक का परिवर्तनीय ऋण',
      'मान्यता प्राप्त इनक्यूबेटरों के माध्यम से सीधा सहयोग',
      'किसी व्यक्तिगत संपत्ति को गिरवी रखने की आवश्यकता नहीं'
    ],
    targetBeneficiaries: [
      'DPIIT-recognized Startups incorporated within last 2 years',
      'Innovative founders in waste management, agritech, healthcare, AI, green transport',
      'Open to all founders across India'
    ],
    jurisdictionLevel: 'national',
    applicableState: 'All',
    applicableDistricts: ['All'],
    isOpenToAllCategories: true,
    coverageBadge: 'National Startup Innovation Grant (Up to ₹50 Lakhs)',
    subsidyType: 'toolkit_grant',
    eligibility: {
      allowedCategories: ['ALL', 'General', 'SC', 'ST', 'OBC', 'EBC', 'DNT', 'SafaiKaramchari', 'Divyangjan', 'Minority', 'General_EWS'],
      maxAnnualFamilyIncome: null,
      incomeCeilingNotes: 'No personal income ceiling; startup must have a viable commercial innovation.',
      minAge: 18,
      maxAge: 65,
      allowedPurposes: ['start_business', 'large_project', 'transport_green', 'equipment_purchase'],
      minProjectCost: 200000,
      maxProjectCost: 10000000,
      maxFinancingPercentage: 90,
      promoterContributionMinPct: 10,
      genderPreference: 'all',
      specialTargetGroups: ['Tech & Innovative Startups', 'Social Impact Founders', 'Sub-Town Innovators']
    },
    financialTerms: {
      minLoanAmount: 200000,
      maxLoanAmount: 5000000,
      interestRateStandard: 6.0,
      interestRateConcessionalWomen: 5.0,
      rebateOnPromptRepaymentPct: 1.0,
      maxMoratoriumMonths: 12,
      maxTenureYears: 5,
      subsidyDetails: 'Up to ₹20 Lakhs grant + up to ₹50 Lakhs low-interest convertible debt via approved incubators.'
    },
    requiredDocuments: [
      { id: 'dpiit_cert', name: 'DPIIT Startup Recognition Certificate', hindiName: 'डीपीआईआईटी स्टार्टअप मान्यता प्रमाण पत्र', required: true, category: 'project', description: 'Obtained via startupindia.gov.in.' },
      { id: 'pitch_deck', name: 'Pitch Deck & Business Plan', hindiName: 'बिजनेस प्लान एवं पिच डेक', required: true, category: 'project', description: 'Product architecture and milestones.' },
      { id: 'company_pan', name: 'Company Certificate of Incorporation & PAN', hindiName: 'कंपनी निगमन प्रमाण पत्र एवं पैन', required: true, category: 'identity', description: 'LLP or Private Limited KYC.' }
    ],
    channelPartnerTypes: ['PSB', 'SCA'],
    applicationPathway: 'Apply directly online via the Startup India Seed Fund Portal (seedfund.startupindia.gov.in) and select up to 3 preferred incubators.',
    officialSourceUrl: 'https://seedfund.startupindia.gov.in/',
    gazetteNotificationRef: 'DPIIT/SISFS/Guidelines/2021-2026',
    lastVerifiedDate: '2026-02-14',
    isDemoData: false
  },
  {
    id: 'stand-up-india-scheme',
    code: 'SUI-DFS-11',
    name: 'Stand-Up India Scheme',
    hindiName: 'स्टैंड-अप इंडिया योजना',
    issuingAgency: 'DFS / SIDBI',
    agencyFullName: 'Department of Financial Services, Ministry of Finance, Government of India',
    schemeType: 'stand_up',
    description: 'Facilitates bank loans between ₹10 Lakhs and ₹1 Crore to at least one Scheduled Caste (SC) or Scheduled Tribe (ST) borrower and at least one woman borrower per bank branch for setting up greenfield enterprises in manufacturing, services, agri-allied, or trading.',
    hindiDescription: 'महिला एवं एससी/एसटी उद्यमियों के लिए विनिर्माण, सेवा, व्यापार और कृषि-संबद्ध क्षेत्रों में नए उद्यम (ग्रीनफील्ड) की स्थापना हेतु ₹10 लाख से ₹1 करोड़ तक का बैंक ऋण।',
    keyBenefits: [
      'Substantial credit between ₹10 Lakhs and ₹1 Crore covering up to 85% of project cost',
      'Promoter contribution requirement only 15% (can be supplemented with state subsidies)',
      'Mandatory per-branch sanction target across all scheduled commercial banks',
      'Covered under Credit Guarantee Fund for Stand-Up India (CGFSI)',
      'Handholding support provided through SIDBI Stand-Up Mitra network'
    ],
    hindiKeyBenefits: [
      '₹10 लाख से ₹1 करोड़ तक का बड़ा संस्थागत बैंक ऋण',
      'प्रत्येक बैंक शाखा द्वारा कम से कम 1 महिला एवं 1 एससी/एसटी को ऋण देना अनिवार्य',
      'प्रमोटर योगदान केवल 15% अनिवार्य',
      'सिडबी स्टैंड-अप मित्र पोर्टल द्वारा हैंडहोल्डिंग सहायता'
    ],
    targetBeneficiaries: [
      'Scheduled Caste (SC) Entrepreneurs',
      'Scheduled Tribe (ST) Entrepreneurs',
      'Women Entrepreneurs (Open to women of ALL social categories)'
    ],
    jurisdictionLevel: 'national',
    applicableState: 'All',
    applicableDistricts: ['All'],
    isOpenToAllCategories: false,
    coverageBadge: 'National Priority: SC/ST & Women (₹10L to ₹1 Crore)',
    subsidyType: 'concessional_loan',
    eligibility: {
      allowedCategories: ['SC', 'ST', 'ALL', 'General', 'OBC', 'EBC', 'DNT', 'SafaiKaramchari', 'Divyangjan', 'Minority', 'General_EWS'],
      maxAnnualFamilyIncome: null,
      incomeCeilingNotes: 'No personal income ceiling; requires a bankable greenfield proposal.',
      minAge: 18,
      maxAge: 65,
      allowedPurposes: ['start_business', 'large_project', 'transport_green', 'equipment_purchase'],
      minProjectCost: 1100000,
      maxProjectCost: 12000000,
      maxFinancingPercentage: 85,
      promoterContributionMinPct: 15,
      genderPreference: 'female_priority',
      specialTargetGroups: ['SC/ST Entrepreneurs', 'Women Enterprise Founders of Any Category']
    },
    financialTerms: {
      minLoanAmount: 1000000,
      maxLoanAmount: 10000000,
      interestRateStandard: 8.5,
      interestRateConcessionalWomen: 7.75,
      rebateOnPromptRepaymentPct: 0.5,
      maxMoratoriumMonths: 18,
      maxTenureYears: 7,
      subsidyDetails: 'Margin money support can be converged with eligible central/state subsidies so borrower equity is reduced to 10%.'
    },
    requiredDocuments: [
      { id: 'caste_cert', name: 'SC/ST Certificate (if applying under SC/ST category)', hindiName: 'जाति प्रमाण पत्र (एससी/एसटी वर्ग हेतु)', required: false, category: 'caste', description: 'Not required for women applicants of general/open category.' },
      { id: 'aadhaar_pan', name: 'Aadhaar Card and PAN Card', hindiName: 'आधार और पैन कार्ड', required: true, category: 'identity', description: 'Promoter KYC.' },
      { id: 'dpr_bankable', name: 'Detailed Bankable Project Report (DPR)', hindiName: 'विस्तृत बैंक योग्य डीपीआर', required: true, category: 'project', description: 'Financial model, cash flows, and machinery quotes.' },
      { id: 'premises_proof', name: 'Proof of Business Premises / Lease Agreement', hindiName: 'कार्यालय/कारखाना परिसर प्रमाण', required: true, category: 'project', description: 'Greenfield location proof.' }
    ],
    channelPartnerTypes: ['PSB', 'RRB'],
    applicationPathway: 'Apply directly at any commercial bank branch or online through the Stand-Up Mitra portal (standupmitra.in).',
    officialSourceUrl: 'https://www.standupmitra.in/',
    gazetteNotificationRef: 'DFS/StandUpIndia/Extended-Guidelines/2025-2030',
    lastVerifiedDate: '2026-02-17',
    isDemoData: false
  },

  // ==============================================================================
  // SECTION 2: APEX CORPORATIONS (MoSJE / MoTA / MoMA / DEPwD TARGETED SCHEMES)
  // ==============================================================================
  {
    id: 'nsfdc-term-loan',
    code: 'NSFDC-TL-12',
    name: 'NSFDC Term Loan Scheme',
    hindiName: 'एनएसएफडीसी सावधि ऋण योजना',
    issuingAgency: 'NSFDC',
    agencyFullName: 'National Scheduled Castes Finance and Development Corporation (MoSJE)',
    schemeType: 'term_loan',
    description: 'Provides concessional financial assistance for income-generating viable business, industrial, agricultural, and service projects for Scheduled Caste entrepreneurs.',
    hindiDescription: 'अनुसूचित जाति के उद्यमियों के लिए आय सृजन, व्यापार, उद्योग, कृषि और सेवा क्षेत्र की परियोजनाओं के लिए 6% (महिलाओं हेतु 5%) की रियायती ब्याज दर पर ऋण।',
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
      'मोरेटोरियम सहित 10 वर्ष तक की लचीली पुनर्भुगतान अवधि'
    ],
    targetBeneficiaries: [
      'Scheduled Caste (SC) individuals',
      'Small and Medium Business Aspirants',
      'Agricultural & Allied Service Providers'
    ],
    jurisdictionLevel: 'national',
    applicableState: 'All',
    applicableDistricts: ['All'],
    isOpenToAllCategories: false,
    coverageBadge: 'National SC Concession (Up to ₹50 Lakhs at 6%)',
    subsidyType: 'concessional_loan',
    eligibility: {
      allowedCategories: ['SC'],
      maxAnnualFamilyIncome: 300000,
      incomeCeilingNotes: 'Family annual income must not exceed ₹3,00,000 as per MoSJE revised guidelines.',
      minAge: 18,
      maxAge: 55,
      allowedPurposes: ['start_business', 'expand_business', 'large_project', 'transport_green', 'equipment_purchase'],
      minProjectCost: 100000,
      maxProjectCost: 5000000,
      maxFinancingPercentage: 90,
      promoterContributionMinPct: 10,
      genderPreference: 'all',
      specialTargetGroups: ['Scheduled Castes', 'Rural & Urban SC Youth']
    },
    financialTerms: {
      minLoanAmount: 50000,
      maxLoanAmount: 4500000,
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
    lastVerifiedDate: '2026-02-15',
    isDemoData: false
  },
  {
    id: 'nsfdc-mahila-samriddhi',
    code: 'NSFDC-MSY-13',
    name: 'NSFDC Mahila Samriddhi Yojana (MSY)',
    hindiName: 'महिला समृद्धि योजना (एमएसवाई)',
    issuingAgency: 'NSFDC',
    agencyFullName: 'National Scheduled Castes Finance and Development Corporation',
    schemeType: 'women_empowerment',
    description: 'Exclusive micro-finance scheme providing concessional loans and skill support to Scheduled Caste women entrepreneurs for petty business, tailoring, poultry, dairy, and rural crafts at an ultra-low 4% p.a. rate.',
    hindiDescription: 'अनुसूचित जाति की महिला उद्यमियों को सिलाई, डेयरी, कुक्कुट पालन, लघु व्यापार और शिल्प के लिए विशेष रियायती 4% ब्याज पर सूक्ष्म ऋण।',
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
      '3 से 6 महीने की प्रारंभिक छूट अवधि'
    ],
    targetBeneficiaries: [
      'Scheduled Caste Women Entrepreneurs',
      'SC Women Self-Help Groups (SHGs)',
      'Rural & Peri-urban Micro Artisans'
    ],
    jurisdictionLevel: 'national',
    applicableState: 'All',
    applicableDistricts: ['All'],
    isOpenToAllCategories: false,
    coverageBadge: 'National SC Women Concession (4% Micro-Finance)',
    subsidyType: 'concessional_loan',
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
      maxTenureYears: 4,
      subsidyDetails: 'Concessional credit routed via State Channelizing Agencies and RRBs.'
    },
    requiredDocuments: [
      { id: 'caste_cert', name: 'SC Certificate', hindiName: 'जाति प्रमाण पत्र', required: true, category: 'caste', description: 'Valid SC caste certificate.' },
      { id: 'income_cert', name: 'Family Income Proof / BPL Ration Card', hindiName: 'आय प्रमाण / राशन कार्ड', required: true, category: 'income', description: 'Income statement or BPL card.' },
      { id: 'aadhaar_id', name: 'Aadhaar Card', hindiName: 'आधार कार्ड', required: true, category: 'identity', description: 'Identity and address proof.' },
      { id: 'bank_statement', name: 'Individual / SHG Bank Passbook', hindiName: 'बैंक पासबुक', required: true, category: 'bank', description: 'Active bank account details.' }
    ],
    channelPartnerTypes: ['SCA', 'RRB', 'NBFC_MFI'],
    applicationPathway: 'Apply through District SCA office, designated Regional Rural Bank branch, or registered Women SHG federation.',
    officialSourceUrl: 'https://nsfdc.nic.in/en/mahila-samriddhi-yojana',
    gazetteNotificationRef: 'MoSJE/NSFDC/MSY/2023-24',
    lastVerifiedDate: '2026-02-12',
    isDemoData: false
  },
  {
    id: 'nsfdc-laghu-vyavsay',
    code: 'NSFDC-LVY-14',
    name: 'NSFDC Laghu Vyavsay Yojana (LVY)',
    hindiName: 'लघु व्यवसाय योजना (एलवीवाई)',
    issuingAgency: 'NSFDC',
    agencyFullName: 'National Scheduled Castes Finance and Development Corporation',
    schemeType: 'micro_credit',
    description: 'Special small business credit scheme providing concessional loans up to ₹5 Lakhs for Scheduled Caste youth setting up kirana stores, electronics repair, mobile accessories, cloth shops, small workshops, and eateries.',
    hindiDescription: 'अनुसूचित जाति के युवाओं के लिए किराना, इलेक्ट्रॉनिक्स मरम्मत, कपड़ा दुकान और लघु कार्यशालाओं हेतु ₹5 लाख तक का रियायती 6% ब्याज ऋण।',
    keyBenefits: [
      'Financial assistance up to ₹5,00,000 for retail, trading, and service enterprises',
      'Concessional interest rate of 6% p.a. (5% for women)',
      'Financing up to 90% of project cost (Promoter share 10%)',
      'Tenure up to 6 years with 6 months moratorium',
      'Quick sanction through designated district SCAs and Regional Rural Banks'
    ],
    hindiKeyBenefits: [
      'खुदरा, सेवा और व्यापारिक गतिविधियों हेतु ₹5 लाख तक का ऋण',
      '6% प्रति वर्ष की रियायती ब्याज दर (महिला उद्यमियों हेतु 5%)',
      'परियोजना लागत का 90% तक वित्तपोषण',
      '6 वर्ष तक की आसान पुनर्भुगतान अवधि'
    ],
    targetBeneficiaries: [
      'Scheduled Caste Small Business Owners',
      'Rural & Sub-Town SC Youth',
      'Petty Retailers and Service Kiosks'
    ],
    jurisdictionLevel: 'national',
    applicableState: 'All',
    applicableDistricts: ['All'],
    isOpenToAllCategories: false,
    coverageBadge: 'National SC Small Business (Up to ₹5 Lakhs)',
    subsidyType: 'concessional_loan',
    eligibility: {
      allowedCategories: ['SC'],
      maxAnnualFamilyIncome: 300000,
      incomeCeilingNotes: 'Annual family income under ₹3.00 Lakhs.',
      minAge: 18,
      maxAge: 55,
      allowedPurposes: ['start_business', 'micro_project', 'expand_business', 'working_capital'],
      minProjectCost: 50000,
      maxProjectCost: 500000,
      maxFinancingPercentage: 90,
      promoterContributionMinPct: 10,
      genderPreference: 'all',
      specialTargetGroups: ['SC Youth', 'Retailers', 'Small Service Providers']
    },
    financialTerms: {
      minLoanAmount: 50000,
      maxLoanAmount: 450000,
      interestRateStandard: 6.0,
      interestRateConcessionalWomen: 5.0,
      rebateOnPromptRepaymentPct: 1.0,
      maxMoratoriumMonths: 6,
      maxTenureYears: 6,
      subsidyDetails: 'Margin money assistance provided through State Channelizing Agencies.'
    },
    requiredDocuments: [
      { id: 'caste_cert', name: 'Valid SC Caste Certificate', hindiName: 'वैध जाति प्रमाण पत्र', required: true, category: 'caste', description: 'Issued by competent authority.' },
      { id: 'income_cert', name: 'Annual Family Income Certificate', hindiName: 'आय प्रमाण पत्र', required: true, category: 'income', description: 'Under ₹3 Lakhs.' },
      { id: 'aadhaar_id', name: 'Aadhaar Card', hindiName: 'आधार कार्ड', required: true, category: 'identity', description: 'Identity proof.' },
      { id: 'quotation', name: 'Machinery/Stock Quotation & Rent Agreement', hindiName: 'सामान कोटेशन / दुकान किराया पत्र', required: true, category: 'project', description: 'Cost estimate.' }
    ],
    channelPartnerTypes: ['SCA', 'RRB', 'PSB'],
    applicationPathway: 'Apply at your District State Channelizing Agency (SCA) office or local Regional Rural Bank branch.',
    officialSourceUrl: 'https://nsfdc.nic.in/',
    gazetteNotificationRef: 'MoSJE/NSFDC/LVY/2023-R2',
    lastVerifiedDate: '2026-02-12',
    isDemoData: false
  },
  {
    id: 'nbcfdc-general-term-loan',
    code: 'NBCFDC-TL-15',
    name: 'NBCFDC General Term Loan Scheme',
    hindiName: 'एनबीसीएफडीसी सामान्य सावधि ऋण योजना',
    issuingAgency: 'NBCFDC',
    agencyFullName: 'National Backward Classes Finance & Development Corporation (MoSJE)',
    schemeType: 'term_loan',
    description: 'Provides term loans for self-employment ventures to backward class individuals (OBC, EBC, DNT) living below double the poverty line in agriculture, small industry, transport, and service sectors.',
    hindiDescription: 'अन्य पिछड़ा वर्ग (ओबीसी), आर्थिक रूप से पिछड़े (ईबीसी) एवं विमुक्त जनजातियों (डीएनटी) के लिए उद्योग, सेवा और व्यापार हेतु ₹15 लाख तक का रियायती 6% ऋण।',
    keyBenefits: [
      'Term loan assistance up to ₹15 Lakhs for viable commercial projects',
      'Low interest rate of 6% p.a. (5% for women borrowers)',
      'NBCFDC financing up to 85% of project cost',
      'Repayment tenure up to 8 years including moratorium',
      'Accessible through SCAs and participating public sector banks'
    ],
    hindiKeyBenefits: [
      'परियोजनाओं हेतु ₹15 लाख तक की सावधि ऋण सहायता',
      '6% प्रति वर्ष की रियायती ब्याज दर (महिलाओं हेतु 5%)',
      'परियोजना लागत का 85% तक एनबीसीएफडीसी वित्तपोषण',
      '8 वर्ष तक की लचीली पुनर्भुगतान अवधि'
    ],
    targetBeneficiaries: [
      'Other Backward Classes (OBC - Non-Creamy Layer)',
      'Economically Backward Classes (EBC)',
      'De-notified, Nomadic & Semi-Nomadic Tribes (DNT)'
    ],
    jurisdictionLevel: 'national',
    applicableState: 'All',
    applicableDistricts: ['All'],
    isOpenToAllCategories: false,
    coverageBadge: 'National OBC/EBC/DNT Concession (Up to ₹15 Lakhs at 6%)',
    subsidyType: 'concessional_loan',
    eligibility: {
      allowedCategories: ['OBC', 'EBC', 'DNT'],
      maxAnnualFamilyIncome: 300000,
      incomeCeilingNotes: 'Annual family income must not exceed ₹3,00,000 per annum.',
      minAge: 18,
      maxAge: 60,
      allowedPurposes: ['start_business', 'expand_business', 'large_project', 'transport_green', 'equipment_purchase'],
      minProjectCost: 100000,
      maxProjectCost: 1750000,
      maxFinancingPercentage: 85,
      promoterContributionMinPct: 15,
      genderPreference: 'all',
      specialTargetGroups: ['OBC Artisans', 'EBC Small Traders', 'DNT Youth']
    },
    financialTerms: {
      minLoanAmount: 50000,
      maxLoanAmount: 1500000,
      interestRateStandard: 6.0,
      interestRateConcessionalWomen: 5.0,
      rebateOnPromptRepaymentPct: 1.0,
      maxMoratoriumMonths: 6,
      maxTenureYears: 8,
      subsidyDetails: 'Subsidized loan assistance routed through State Channelizing Agencies (SCAs).'
    },
    requiredDocuments: [
      { id: 'caste_cert', name: 'OBC (Non-Creamy Layer) / EBC / DNT Certificate', hindiName: 'ओबीसी / ईबीसी / डीएनटी प्रमाण पत्र', required: true, category: 'caste', description: 'Issued by designated State Revenue Authority.' },
      { id: 'income_cert', name: 'Family Income Certificate', hindiName: 'आय प्रमाण पत्र', required: true, category: 'income', description: 'Income below ₹3,00,000 p.a.' },
      { id: 'aadhaar_id', name: 'Aadhaar Card', hindiName: 'आधार कार्ड', required: true, category: 'identity', description: 'Identification and residential verification.' },
      { id: 'project_report', name: 'Project Proposal / Business Profile', hindiName: 'परियोजना प्रस्ताव', required: true, category: 'project', description: 'Cost estimate, revenue projections, location details.' },
      { id: 'bank_statement', name: 'Bank Statement (6 Months)', hindiName: 'बैंक खाता विवरण', required: true, category: 'bank', description: 'Valid active savings account.' }
    ],
    channelPartnerTypes: ['SCA', 'PSB', 'RRB'],
    applicationPathway: 'Submit application to the State Backward Classes Development Corporation (SCA) in your state capital or district office.',
    officialSourceUrl: 'https://nbcfdc.gov.in/',
    gazetteNotificationRef: 'MoSJE/NBCFDC/TL/2023-R2',
    lastVerifiedDate: '2026-02-14',
    isDemoData: false
  },
  {
    id: 'nbcfdc-new-swarnima',
    code: 'NBCFDC-SWARNIMA-16',
    name: 'NBCFDC New Swarnima Scheme for Women',
    hindiName: 'न्यू स्वर्णिमा विशेष महिला ऋण योजना',
    issuingAgency: 'NBCFDC',
    agencyFullName: 'National Backward Classes Finance & Development Corporation',
    schemeType: 'women_empowerment',
    description: 'Exclusive term loan and micro-finance scheme empowering women entrepreneurs from Backward Classes with loans up to ₹2,00,000 at a subsidized 5% interest rate with zero personal collateral.',
    hindiDescription: 'पिछड़ा वर्ग की महिला उद्यमियों के लिए ₹2,00,000 तक का विशेष रियायती 5% ब्याज ऋण। किसी संपत्ति गारंटी की आवश्यकता नहीं।',
    keyBenefits: [
      'Loan assistance up to ₹2,00,000 per woman entrepreneur',
      'Subsidized 5% annual interest rate',
      'No collateral security or mortgaged assets required',
      'Repayment tenure up to 5 years',
      'Promoter contribution only 5% of project cost'
    ],
    hindiKeyBenefits: [
      'प्रति महिला उद्यमी ₹2,00,000 तक का ऋण',
      '5% प्रति वर्ष की अत्यधिक रियायती ब्याज दर',
      'किसी भी संपत्ति गारंटी की आवश्यकता नहीं',
      '5 वर्ष तक की आसान पुनर्भुगतान अवधि'
    ],
    targetBeneficiaries: [
      'OBC / EBC / DNT Women Entrepreneurs',
      'Women running Home-based Businesses or Micro-Shops',
      'Rural & Semi-Urban Artisans and Service Providers'
    ],
    jurisdictionLevel: 'national',
    applicableState: 'All',
    applicableDistricts: ['All'],
    isOpenToAllCategories: false,
    coverageBadge: 'National OBC Women Concession (Up to ₹2L at 5%)',
    subsidyType: 'concessional_loan',
    eligibility: {
      allowedCategories: ['OBC', 'EBC', 'DNT'],
      maxAnnualFamilyIncome: 300000,
      incomeCeilingNotes: 'Family annual income under ₹3.00 Lakhs.',
      minAge: 18,
      maxAge: 55,
      allowedPurposes: ['start_business', 'micro_project', 'expand_business', 'working_capital'],
      minProjectCost: 20000,
      maxProjectCost: 200000,
      maxFinancingPercentage: 95,
      promoterContributionMinPct: 5,
      genderPreference: 'female_only',
      specialTargetGroups: ['OBC Women', 'Self-Employed Women']
    },
    financialTerms: {
      minLoanAmount: 20000,
      maxLoanAmount: 200000,
      interestRateStandard: 5.0,
      interestRateConcessionalWomen: 5.0,
      rebateOnPromptRepaymentPct: 0.5,
      maxMoratoriumMonths: 6,
      maxTenureYears: 5,
      subsidyDetails: 'Direct channelizing via state SCAs with zero processing fees.'
    },
    requiredDocuments: [
      { id: 'caste_cert', name: 'OBC / EBC / DNT Certificate', hindiName: 'जाति प्रमाण पत्र', required: true, category: 'caste', description: 'Category proof issued by Tehsildar.' },
      { id: 'income_cert', name: 'Income Certificate', hindiName: 'आय प्रमाण पत्र', required: true, category: 'income', description: 'Under ₹3 Lakhs family income.' },
      { id: 'aadhaar_id', name: 'Aadhaar Card', hindiName: 'आधार कार्ड', required: true, category: 'identity', description: 'Proof of identity.' },
      { id: 'project_report', name: 'Simple Business Plan', hindiName: 'व्यापार योजना विवरण', required: true, category: 'project', description: 'Basic description of proposed income activity.' }
    ],
    channelPartnerTypes: ['SCA', 'RRB'],
    applicationPathway: 'Apply via State Channelizing Agency (SCA) district coordinator or designated Regional Rural Bank branch.',
    officialSourceUrl: 'https://nbcfdc.gov.in/',
    gazetteNotificationRef: 'MoSJE/NBCFDC/Swarnima/2023-R1',
    lastVerifiedDate: '2026-02-12',
    isDemoData: false
  },
  {
    id: 'nskfdc-swachhta-udyami',
    code: 'NSKFDC-SUY-17',
    name: 'NSKFDC Swachhta Udyami Yojana (SUY)',
    hindiName: 'स्वच्छता उद्यमी योजना (एसयूवाई)',
    issuingAgency: 'NSKFDC',
    agencyFullName: 'National Safai Karamcharis Finance & Development Corporation (MoSJE)',
    schemeType: 'sanitation_tech',
    description: 'Promotes mechanized sanitation, safety equipment, and sewer cleaning vehicles for Safai Karamcharis, manual scavengers, and their dependents to eliminate hazardous manual cleaning. Provides loans up to ₹50 Lakhs with capital subsidies up to 50% (max ₹5 Lakhs).',
    hindiDescription: 'सफाई कर्मचारियों और स्वच्छकारों के लिए सीवर सफाई मशीनों, सक्शन एवं जेटिंग वाहनों हेतु ₹50 लाख तक का ऋण एवं 50% तक पूंजी सब्सिडी (अधिकतम ₹5 लाख)।',
    keyBenefits: [
      'Project financing up to ₹50 Lakhs for modern mechanized sanitation vehicles',
      'Capital subsidy of 50% on project cost up to ₹5 Lakhs for manual scavengers',
      'Ultra-concessional interest rate of 4% p.a. (3.5% for women beneficiaries)',
      'Moratorium period up to 12 months for vehicle delivery and licensing',
      'Direct convergence with Municipal Corporations and Urban Local Bodies for guaranteed service contracts'
    ],
    hindiKeyBenefits: [
      'सफाई मशीनों एवं सक्शन वाहनों के लिए ₹50 लाख तक का ऋण',
      'स्वच्छकारों को ₹5 लाख तक की परियोजना पर 50% सरकारी पूंजी सब्सिडी',
      'केवल 4% की रियायती ब्याज दर (महिलाओं हेतु 3.5%)',
      'नगर निगमों और स्थानीय निकायों से सफाई अनुबंध दिलाने में सहायता'
    ],
    targetBeneficiaries: [
      'Safai Karamcharis and Manual Scavengers identified by Local Bodies',
      'Sanitation Workers, Sewer Cleaning Technicians',
      'Sanitation Worker Cooperatives and SHGs'
    ],
    jurisdictionLevel: 'national',
    applicableState: 'All',
    applicableDistricts: ['All'],
    isOpenToAllCategories: false,
    coverageBadge: 'National Safai Karamchari Mechanization (50% Subsidy)',
    subsidyType: 'capital_subsidy',
    eligibility: {
      allowedCategories: ['SafaiKaramchari', 'SC'],
      maxAnnualFamilyIncome: null,
      incomeCeilingNotes: 'No restrictive income limit for identified manual scavengers; valid identification certificate applies.',
      minAge: 18,
      maxAge: 60,
      allowedPurposes: ['start_business', 'sanitation_tech', 'large_project', 'equipment_purchase'],
      minProjectCost: 200000,
      maxProjectCost: 5000000,
      maxFinancingPercentage: 90,
      promoterContributionMinPct: 10,
      genderPreference: 'all',
      specialTargetGroups: ['Manual Scavengers', 'Safai Karamcharis', 'Sanitation Technicians']
    },
    financialTerms: {
      minLoanAmount: 200000,
      maxLoanAmount: 4500000,
      interestRateStandard: 4.0,
      interestRateConcessionalWomen: 3.5,
      rebateOnPromptRepaymentPct: 0.5,
      maxMoratoriumMonths: 12,
      maxTenureYears: 10,
      subsidyDetails: '50% capital subsidy on project cost up to ₹5 Lakhs, plus 3.5%-4% interest concession.'
    },
    requiredDocuments: [
      { id: 'safai_cert', name: 'Safai Karamchari / Manual Scavenger Identification Certificate', hindiName: 'सफाई कर्मचारी पहचान प्रमाण पत्र', required: true, category: 'caste', description: 'Issued by Municipal Corporation/Local Body/Gram Panchayat.' },
      { id: 'aadhaar_id', name: 'Aadhaar Card', hindiName: 'आधार कार्ड', required: true, category: 'identity', description: 'Proof of identity.' },
      { id: 'project_report', name: 'Sanitation Equipment / Vehicle Quotation & DPR', hindiName: 'उपकरण कोटेशन और प्रोजेक्ट रिपोर्ट', required: true, category: 'project', description: 'Authorized vendor quotation and operating plan.' },
      { id: 'bank_statement', name: 'Bank Passbook Copy', hindiName: 'बैंक पासबुक', required: true, category: 'bank', description: 'Active bank account details for subsidy credit.' }
    ],
    channelPartnerTypes: ['SCA', 'PSB', 'RRB'],
    applicationPathway: 'Apply through your local Municipal Corporation, Urban Local Body (ULB), or State Safai Karamcharis Development Corporation.',
    officialSourceUrl: 'https://nskfdc.nic.in/',
    gazetteNotificationRef: 'MoSJE/NSKFDC/SUY/2023-R3',
    lastVerifiedDate: '2026-02-14',
    isDemoData: false
  },
  {
    id: 'nmdfc-term-loan',
    code: 'NMDFC-TL-18',
    name: 'NMDFC Term Loan Scheme',
    hindiName: 'एनएमडीएफसी सावधि ऋण योजना',
    issuingAgency: 'NMDFC',
    agencyFullName: 'National Minorities Development and Finance Corporation (MoMA)',
    schemeType: 'term_loan',
    description: 'Provides concessional institutional finance for commercially viable income-generating activities to individuals belonging to notified religious minority communities (Muslim, Christian, Sikh, Buddhist, Jain, Parsi) living below double the poverty line.',
    hindiDescription: 'अल्पसंख्यक समुदायों (मुस्लिम, ईसाई, सिख, बौद्ध, जैन, पारसी) के उद्यमियों के लिए 6% (महिलाओं हेतु 5%) की रियायती ब्याज दर पर ₹30 लाख तक का ऋण।',
    keyBenefits: [
      'Credit limit up to ₹30 Lakhs for individual projects (manufacturing, service, trade)',
      'Subsidized 6% annual interest rate (5% for women entrepreneurs)',
      'NMDFC contributes up to 90% of project cost',
      'Promoter contribution only 5% for projects up to ₹5 Lakhs',
      'Repayment tenure up to 7 years with 6 months moratorium'
    ],
    hindiKeyBenefits: [
      'व्यक्तिगत परियोजनाओं हेतु ₹30 लाख तक की रियायती ऋण सीमा',
      '6% प्रति वर्ष की रियायती ब्याज दर (महिलाओं हेतु 5%)',
      'परियोजना लागत का 90% तक एनएमडीएफसी वित्तपोषण',
      '7 वर्ष तक की आसान पुनर्भुगतान अवधि'
    ],
    targetBeneficiaries: [
      'Notified Minority Communities (Muslims, Christians, Sikhs, Buddhists, Jains, Parsis)',
      'Minority Artisans, Small Traders, Service Providers',
      'Micro Enterprises in Minority Concentrated Blocks'
    ],
    jurisdictionLevel: 'national',
    applicableState: 'All',
    applicableDistricts: ['All'],
    isOpenToAllCategories: false,
    coverageBadge: 'National Minority Concession (Up to ₹30 Lakhs at 6%)',
    subsidyType: 'concessional_loan',
    eligibility: {
      allowedCategories: ['Minority'],
      maxAnnualFamilyIncome: 300000,
      incomeCeilingNotes: 'Annual family income under ₹3.00 Lakhs.',
      minAge: 18,
      maxAge: 55,
      allowedPurposes: ['start_business', 'expand_business', 'large_project', 'working_capital', 'equipment_purchase'],
      minProjectCost: 100000,
      maxProjectCost: 3000000,
      maxFinancingPercentage: 90,
      promoterContributionMinPct: 10,
      genderPreference: 'all',
      specialTargetGroups: ['Notified Minorities', 'Artisans in Minority Pockets']
    },
    financialTerms: {
      minLoanAmount: 50000,
      maxLoanAmount: 2700000,
      interestRateStandard: 6.0,
      interestRateConcessionalWomen: 5.0,
      rebateOnPromptRepaymentPct: 1.0,
      maxMoratoriumMonths: 6,
      maxTenureYears: 7,
      subsidyDetails: 'Concessional margin money loans through State Channelizing Agencies (SCAs).'
    },
    requiredDocuments: [
      { id: 'minority_cert', name: 'Minority Declaration / Certificate', hindiName: 'अल्पसंख्यक प्रमाण पत्र', required: true, category: 'caste', description: 'Self-declaration affidavit or minority certificate.' },
      { id: 'income_cert', name: 'Family Income Certificate', hindiName: 'आय प्रमाण पत्र', required: true, category: 'income', description: 'Issued by competent Revenue Authority.' },
      { id: 'aadhaar_id', name: 'Aadhaar Card', hindiName: 'आधार कार्ड', required: true, category: 'identity', description: 'Proof of identity.' },
      { id: 'project_report', name: 'Project Proposal', hindiName: 'परियोजना प्रस्ताव', required: true, category: 'project', description: 'Brief statement of business plan.' }
    ],
    channelPartnerTypes: ['SCA', 'PSB', 'RRB'],
    applicationPathway: 'Apply through State Minority Financial Corporation (SCA) office in your state or designated regional banks.',
    officialSourceUrl: 'https://nmdfc.org/',
    gazetteNotificationRef: 'MoMA/NMDFC/TL/2023-R1',
    lastVerifiedDate: '2026-02-12',
    isDemoData: false
  },
  {
    id: 'nmdfc-virasat',
    code: 'NMDFC-VIRASAT-19',
    name: 'NMDFC Virasat Scheme for Craftspersons & Artisans',
    hindiName: 'विरासत योजना (दस्तकारों एवं शिल्पकारों हेतु)',
    issuingAgency: 'NMDFC',
    agencyFullName: 'National Minorities Development and Finance Corporation',
    schemeType: 'artisan_craft',
    description: 'Dedicated concessional credit scheme for traditional minority craftspersons and artisans to upgrade tools, purchase bulk raw materials, and set up artisan workshops or craft showrooms with loans up to ₹10 Lakhs at 5% interest (4% for women).',
    hindiDescription: 'अल्पसंख्यक कारीगरों, बुनकरों और दस्तकारों के लिए आधुनिक औजारों एवं कार्यशालाओं हेतु 5% (महिलाओं हेतु 4%) की रियायती ब्याज दर पर ₹10 लाख तक का ऋण।',
    keyBenefits: [
      'Credit assistance up to ₹10 Lakhs for traditional artisans and craftspersons',
      'Ultra-concessional interest rate of 5% p.a. (4% for women artisans)',
      'High financing up to 90% of project cost',
      'Interest rebate of 1% on prompt repayment',
      'Direct linkage with Hunar Haat and national craft marketing exhibitions'
    ],
    hindiKeyBenefits: [
      'परंपरागत दस्तकारों एवं शिल्पकारों के लिए ₹10 लाख तक का ऋण',
      '5% प्रति वर्ष की ब्याज दर (महिला दस्तकारों के लिए मात्र 4%)',
      'परियोजना लागत का 90% तक वित्तपोषण',
      'हुनर हाट एवं शिल्प मेलों में स्टॉल लगाने का सीधा अवसर'
    ],
    targetBeneficiaries: [
      'Minority Artisans, Handloom Weavers, Woodcraft Carvers, Metalworkers, Zari Artisans',
      'Craftspersons holding Pehchan Card issued by Ministry of Textiles'
    ],
    jurisdictionLevel: 'national',
    applicableState: 'All',
    applicableDistricts: ['All'],
    isOpenToAllCategories: false,
    coverageBadge: 'National Minority Artisans (4%–5% Craft Credit)',
    subsidyType: 'concessional_loan',
    eligibility: {
      allowedCategories: ['Minority'],
      maxAnnualFamilyIncome: 300000,
      incomeCeilingNotes: 'Family annual income under ₹3.00 Lakhs.',
      minAge: 18,
      maxAge: 65,
      allowedPurposes: ['start_business', 'micro_project', 'artisan_toolkit', 'working_capital', 'equipment_purchase'],
      minProjectCost: 25000,
      maxProjectCost: 1000000,
      maxFinancingPercentage: 90,
      promoterContributionMinPct: 10,
      genderPreference: 'all',
      specialTargetGroups: ['Minority Artisans', 'Handloom Weavers', 'Handicraftsmen']
    },
    financialTerms: {
      minLoanAmount: 25000,
      maxLoanAmount: 900000,
      interestRateStandard: 5.0,
      interestRateConcessionalWomen: 4.0,
      rebateOnPromptRepaymentPct: 1.0,
      maxMoratoriumMonths: 6,
      maxTenureYears: 5,
      subsidyDetails: 'Special concessional interest with Hunar Haat exhibition fee waiver.'
    },
    requiredDocuments: [
      { id: 'minority_cert', name: 'Minority Certificate / Self-Declaration', hindiName: 'अल्पसंख्यक प्रमाण पत्र', required: true, category: 'caste', description: 'Proof of community.' },
      { id: 'artisan_card', name: 'Pehchan Artisan Card / Craft Photo Proof', hindiName: 'पहचान दस्तकार कार्ड या शिल्प फोटो', required: true, category: 'project', description: 'Issued by Development Commissioner (Handicrafts).' },
      { id: 'aadhaar_id', name: 'Aadhaar Card', hindiName: 'आधार कार्ड', required: true, category: 'identity', description: 'Identity verification.' }
    ],
    channelPartnerTypes: ['SCA', 'PSB', 'RRB'],
    applicationPathway: 'Apply through State Minority Development Corporation or through registered Craft Cluster Artisans Cooperatives.',
    officialSourceUrl: 'https://nmdfc.org/',
    gazetteNotificationRef: 'MoMA/NMDFC/Virasat/2023-R2',
    lastVerifiedDate: '2026-02-12',
    isDemoData: false
  },
  {
    id: 'nstfdc-term-loan',
    code: 'NSTFDC-TL-20',
    name: 'NSTFDC Term Loan Scheme for Scheduled Tribes',
    hindiName: 'एनएसटीएफडीसी सावधि ऋण योजना (अनुसूचित जनजाति)',
    issuingAgency: 'NSTFDC',
    agencyFullName: 'National Scheduled Tribes Finance and Development Corporation (MoTA)',
    schemeType: 'term_loan',
    description: 'Provides concessional financial assistance to Scheduled Tribe (ST) individuals and enterprise groups for undertaking viable income-generating projects in agriculture, forest produce, handlooms, food processing, transport, and trading.',
    hindiDescription: 'अनुसूचित जनजाति (एसटी) के उद्यमियों के लिए कृषि, वनोपज, हस्तशिल्प, परिवहन और व्यापार हेतु 6% की रियायती ब्याज दर पर ₹50 लाख तक का ऋण।',
    keyBenefits: [
      'Financial assistance up to ₹50 Lakhs per viable enterprise project',
      'Low interest rate of 6% p.a. (4% for tribal women under AMSY)',
      'NSTFDC finances up to 90% of total project cost',
      'Promoter contribution only 5% to 10%',
      'Flexible repayment tenure up to 10 years including moratorium'
    ],
    hindiKeyBenefits: [
      'जनजातीय उद्यमियों के लिए ₹50 लाख तक का दीर्घकालिक ऋण',
      '6% प्रति वर्ष की रियायती ब्याज दर (महिलाओं हेतु 4%)',
      'परियोजना लागत का 90% तक वित्तपोषण',
      '10 वर्ष तक की आसान पुनर्भुगतान अवधि'
    ],
    targetBeneficiaries: [
      'Scheduled Tribe (ST) Entrepreneurs & Youth',
      'Tribal SHGs, Forest Produce Processing Units, Handloom Weavers'
    ],
    jurisdictionLevel: 'national',
    applicableState: 'All',
    applicableDistricts: ['All'],
    isOpenToAllCategories: false,
    coverageBadge: 'National ST Concession (Up to ₹50 Lakhs at 6%)',
    subsidyType: 'concessional_loan',
    eligibility: {
      allowedCategories: ['ST'],
      maxAnnualFamilyIncome: 300000,
      incomeCeilingNotes: 'Annual family income under ₹3.00 Lakhs.',
      minAge: 18,
      maxAge: 60,
      allowedPurposes: ['start_business', 'expand_business', 'large_project', 'transport_green', 'equipment_purchase'],
      minProjectCost: 100000,
      maxProjectCost: 5000000,
      maxFinancingPercentage: 90,
      promoterContributionMinPct: 10,
      genderPreference: 'all',
      specialTargetGroups: ['Scheduled Tribes', 'Tribal Forest Gatherers', 'ST Youth']
    },
    financialTerms: {
      minLoanAmount: 50000,
      maxLoanAmount: 4500000,
      interestRateStandard: 6.0,
      interestRateConcessionalWomen: 4.0,
      rebateOnPromptRepaymentPct: 1.0,
      maxMoratoriumMonths: 12,
      maxTenureYears: 10,
      subsidyDetails: 'Margin money assistance provided through State Tribal Development Corporations.'
    },
    requiredDocuments: [
      { id: 'st_cert', name: 'Valid ST Caste Certificate', hindiName: 'वैध अनुसूचित जनजाति प्रमाण पत्र', required: true, category: 'caste', description: 'Issued by competent Revenue Authority.' },
      { id: 'income_cert', name: 'Family Income Certificate', hindiName: 'आय प्रमाण पत्र', required: true, category: 'income', description: 'Annual family income under ₹3.00 Lakhs.' },
      { id: 'aadhaar_id', name: 'Aadhaar Card', hindiName: 'आधार कार्ड', required: true, category: 'identity', description: 'Proof of identity.' },
      { id: 'project_report', name: 'Detailed Project Report (DPR)', hindiName: 'परियोजना रिपोर्ट', required: true, category: 'project', description: 'Cost estimates and feasibility study.' }
    ],
    channelPartnerTypes: ['SCA', 'PSB', 'RRB'],
    applicationPathway: 'Apply through your State Scheduled Tribes Finance and Development Corporation (SCA) or District Tribal Welfare Officer.',
    officialSourceUrl: 'https://nstfdc.tribal.gov.in/',
    gazetteNotificationRef: 'MoTA/NSTFDC/TL/2023-R2',
    lastVerifiedDate: '2026-02-14',
    isDemoData: false
  },
  {
    id: 'nstfdc-amsy',
    code: 'NSTFDC-AMSY-21',
    name: 'NSTFDC Adivasi Mahila Sashaktikaran Yojana (AMSY)',
    hindiName: 'आदिवासी महिला सशक्तिकरण योजना (एएमएसवाई)',
    issuingAgency: 'NSTFDC',
    agencyFullName: 'National Scheduled Tribes Finance and Development Corporation (MoTA)',
    schemeType: 'women_empowerment',
    description: 'Exclusive micro-finance scheme empowering Scheduled Tribe women with loans up to ₹2,00,000 at a highly concessional interest rate of 4% p.a. for small business, weaving, forest produce, and poultry.',
    hindiDescription: 'जनजातीय (एसटी) महिलाओं के सशक्तिकरण हेतु 4% ब्याज दर पर ₹2,00,000 तक का विशेष सूक्ष्म ऋण।',
    keyBenefits: [
      'Concessional loan up to ₹2,00,000 per tribal woman beneficiary',
      'Ultra-low interest rate of 4% per annum',
      'High financing up to 90% of project cost (Promoter share only 10%)',
      'Moratorium period of 6 months',
      'Disbursement through Tribal SHGs, SCAs, and Regional Rural Banks'
    ],
    hindiKeyBenefits: [
      'प्रति जनजातीय महिला ₹2,00,000 तक का रियायती ऋण',
      '4% प्रति वर्ष की बेहद कम ब्याज दर',
      'परियोजना लागत का 90% तक वित्तपोषण',
      'एसटी महिलाओं के स्वयं सहायता समूहों को प्राथमिकता'
    ],
    targetBeneficiaries: [
      'Scheduled Tribe (ST) Women Entrepreneurs',
      'Tribal Women Self-Help Groups (SHGs)',
      'Forest Gatherers and Rural Micro Artisans'
    ],
    jurisdictionLevel: 'national',
    applicableState: 'All',
    applicableDistricts: ['All'],
    isOpenToAllCategories: false,
    coverageBadge: 'National ST Women Concession (4% Micro-Finance)',
    subsidyType: 'concessional_loan',
    eligibility: {
      allowedCategories: ['ST'],
      maxAnnualFamilyIncome: 300000,
      incomeCeilingNotes: 'Family annual income under ₹3.00 Lakhs.',
      minAge: 18,
      maxAge: 60,
      allowedPurposes: ['start_business', 'micro_project', 'expand_business'],
      minProjectCost: 20000,
      maxProjectCost: 200000,
      maxFinancingPercentage: 90,
      promoterContributionMinPct: 10,
      genderPreference: 'female_only',
      specialTargetGroups: ['ST Women', 'Tribal SHG Members']
    },
    financialTerms: {
      minLoanAmount: 20000,
      maxLoanAmount: 180000,
      interestRateStandard: 4.0,
      interestRateConcessionalWomen: 4.0,
      rebateOnPromptRepaymentPct: 0.5,
      maxMoratoriumMonths: 6,
      maxTenureYears: 5,
      subsidyDetails: 'Concessional credit routed via State Tribal SCAs.'
    },
    requiredDocuments: [
      { id: 'st_cert', name: 'ST Caste Certificate', hindiName: 'जनजाति प्रमाण पत्र', required: true, category: 'caste', description: 'Valid ST certificate.' },
      { id: 'income_cert', name: 'Family Income Certificate', hindiName: 'आय प्रमाण पत्र', required: true, category: 'income', description: 'Income under ₹3 Lakhs.' },
      { id: 'aadhaar_id', name: 'Aadhaar Card', hindiName: 'आधार कार्ड', required: true, category: 'identity', description: 'Identity proof.' },
      { id: 'bank_statement', name: 'Individual / SHG Bank Passbook', hindiName: 'बैंक पासबुक', required: true, category: 'bank', description: 'Active bank account details.' }
    ],
    channelPartnerTypes: ['SCA', 'RRB'],
    applicationPathway: 'Apply through your District Tribal Welfare Officer or State Tribal Development Corporation.',
    officialSourceUrl: 'https://nstfdc.tribal.gov.in/',
    gazetteNotificationRef: 'MoTA/NSTFDC/AMSY/2023-R1',
    lastVerifiedDate: '2026-02-14',
    isDemoData: false
  },
  {
    id: 'nhfdc-divyangjan-term-loan',
    code: 'NHFDC-TL-22',
    name: 'National Divyangjan Finance Term Loan Scheme (NDFDC / NHFDC)',
    hindiName: 'राष्ट्रीय दिव्यांगजन वित्त एवं विकास निगम सावधि ऋण योजना',
    issuingAgency: 'DEPwD / NDFDC',
    agencyFullName: 'National Divyangjan Finance and Development Corporation, Ministry of Social Justice and Empowerment',
    schemeType: 'term_loan',
    description: 'Provides concessional financial assistance to Persons with Disabilities (Divyangjan - 40% or more disability) for setting up self-employment ventures, commercial kiosks, service units, and accessible enterprises with loans up to ₹50 Lakhs at 5% to 6% interest.',
    hindiDescription: 'दिव्यांगजनों (40% या अधिक दिव्यांगता) के लिए स्वरोजगार, दुकान, वर्कशॉप और सेवा इकाइयों हेतु 5% से 6% ब्याज दर पर ₹50 लाख तक का रियायती ऋण।',
    keyBenefits: [
      'Concessional credit up to ₹50 Lakhs for manufacturing, service, and trading ventures',
      'Low interest rates: 5% p.a. for loans up to ₹5 Lakhs (4.5% for women with disabilities); 6% for loans above ₹5 Lakhs',
      'Rebate of 0.5% for prompt and regular repayment',
      'NDFDC finances up to 90% of project cost',
      'Promoter contribution only 5% to 10%'
    ],
    hindiKeyBenefits: [
      'दिव्यांग उद्यमियों के लिए ₹50 लाख तक का संस्थागत ऋण',
      '₹5 लाख तक के ऋण पर मात्र 5% ब्याज दर (दिव्यांग महिलाओं हेतु 4.5%)',
      'नियमित भुगतान पर 0.5% की अतिरिक्त छूट',
      'परियोजना लागत का 90% तक वित्तपोषण'
    ],
    targetBeneficiaries: [
      'Persons with Disabilities (Divyangjan - 40% or more certified disability)',
      'Parents/Guardians of Persons with Intellectual Disabilities',
      'Divyangjan Cooperatives and Self-Help Groups'
    ],
    jurisdictionLevel: 'national',
    applicableState: 'All',
    applicableDistricts: ['All'],
    isOpenToAllCategories: false,
    coverageBadge: 'National Divyangjan Concession (5%–6% Interest up to ₹50L)',
    subsidyType: 'concessional_loan',
    eligibility: {
      allowedCategories: ['Divyangjan'],
      maxAnnualFamilyIncome: null,
      incomeCeilingNotes: 'No restrictive income ceiling; preferential terms for annual income under ₹3.00 Lakhs.',
      minAge: 18,
      maxAge: 65,
      allowedPurposes: ['start_business', 'expand_business', 'large_project', 'micro_project', 'equipment_purchase'],
      minProjectCost: 50000,
      maxProjectCost: 5000000,
      maxFinancingPercentage: 90,
      promoterContributionMinPct: 10,
      genderPreference: 'all',
      specialTargetGroups: ['Persons with Disabilities', 'Women with Disabilities']
    },
    financialTerms: {
      minLoanAmount: 50000,
      maxLoanAmount: 4500000,
      interestRateStandard: 5.0,
      interestRateConcessionalWomen: 4.5,
      rebateOnPromptRepaymentPct: 0.5,
      maxMoratoriumMonths: 12,
      maxTenureYears: 10,
      subsidyDetails: 'Special interest rebate and assistance for assistive devices.'
    },
    requiredDocuments: [
      { id: 'disability_cert', name: 'Unique Disability ID (UDID) / Disability Certificate (40%+)', hindiName: 'यूडीआईडी कार्ड / 40%+ दिव्यांगता प्रमाण पत्र', required: true, category: 'caste', description: 'Issued by competent medical board.' },
      { id: 'aadhaar_id', name: 'Aadhaar Card', hindiName: 'आधार कार्ड', required: true, category: 'identity', description: 'Proof of identity.' },
      { id: 'project_report', name: 'Project Proposal / Quotations', hindiName: 'परियोजना प्रस्ताव एवं कोटेशन', required: true, category: 'project', description: 'Cost estimate of planned venture.' },
      { id: 'bank_statement', name: 'Active Bank Account Passbook', hindiName: 'बैंक पासबुक', required: true, category: 'bank', description: 'Bank details.' }
    ],
    channelPartnerTypes: ['SCA', 'PSB', 'RRB'],
    applicationPathway: 'Apply through State Channelizing Agency for Divyangjan, District Social Welfare Officer, or designated Public Sector Bank branches.',
    officialSourceUrl: 'https://www.nhfdc.nic.in/',
    gazetteNotificationRef: 'DEPwD/NDFDC/Guidelines/2023-2026',
    lastVerifiedDate: '2026-02-14',
    isDemoData: false
  },

  // ==============================================================================
  // SECTION 3: STATE-SPECIFIC, DISTRICT & SUB-TOWN LEVEL OPEN & TARGETED SCHEMES
  // ==============================================================================
  {
    id: 'maha-annasaheb-patil',
    code: 'MAHA-APAVM-23',
    name: 'Maharashtra - Annasaheb Patil Arthik Vikas Mahamandal (IRYS Scheme)',
    hindiName: 'महाराष्ट्र - अण्णासाहेब पाटील आर्थिक विकास महामंडळ (व्यक्तिगत कर्ज व्याज परतावा योजना)',
    issuingAgency: 'Govt of Maharashtra',
    agencyFullName: 'Annasaheb Patil Arthik-mahaswayam Vikas Mahamandal Maryadit, Government of Maharashtra',
    schemeType: 'subsidy_grant',
    description: 'Flagship state initiative in Maharashtra providing 100% interest reimbursement on bank loans up to ₹15 Lakhs (up to 12% interest per annum for 5 years or ₹3 Lakhs total interest) for youth and general/economically weaker entrepreneurs across all 36 districts of Maharashtra.',
    hindiDescription: 'महाराष्ट्र के सभी 36 जिलों में युवाओं एवं सामान्य वर्ग के उद्यमियों के लिए ₹15 लाख तक के बैंक ऋण पर 100% ब्याज परतावा (अधिकतम 12% प्रति वर्ष / ₹3 लाख कुल ब्याज वापसी)।',
    keyBenefits: [
      '100% interest reimbursement by Maharashtra State Govt on bank loans up to ₹15 Lakhs for 5 years',
      'Maximum interest reimbursement of ₹3,00,000 paid directly into borrower bank account via DBT',
      'Open to all candidates (including General category youth) with family income up to ₹8 Lakhs',
      'Tie-up with all Public Sector and Scheduled Commercial Banks in Maharashtra',
      'Digital LOI (Letter of Intent) issued within 7 days of online application'
    ],
    hindiKeyBenefits: [
      '₹15 लाख तक के बैंक ऋण पर 5 वर्षों तक 12% तक का पूरा ब्याज सरकार द्वारा वापस',
      'अधिकतम ₹3,00,000 तक की सीधी ब्याज सहायता (डीबीटी)',
      'सामान्य वर्ग सहित ₹8 लाख तक की वार्षिक आय वाले सभी उम्मीदवारों के लिए खुला',
      'महाराष्ट्र के सभी 36 जिलों में लागू'
    ],
    targetBeneficiaries: [
      'Resident Youth of Maharashtra (Any category meeting income norms)',
      'First-Generation Entrepreneurs in Trade, Industry, Transport, and Services',
      'Sub-Town and Rural Youth setting up new businesses in Maharashtra'
    ],
    jurisdictionLevel: 'state',
    applicableState: 'Maharashtra',
    applicableDistricts: ['All'],
    isOpenToAllCategories: true,
    coverageBadge: 'Maharashtra State Open Scheme (100% Interest Reimbursement)',
    subsidyType: 'interest_subvention',
    eligibility: {
      allowedCategories: ['ALL', 'General', 'General_EWS', 'OBC', 'EBC', 'SC', 'ST', 'Minority'],
      maxAnnualFamilyIncome: 800000,
      incomeCeilingNotes: 'Family annual income must be under ₹8,00,000 as per state guidelines.',
      minAge: 18,
      maxAge: 45,
      allowedPurposes: ['start_business', 'expand_business', 'large_project', 'transport_green', 'working_capital', 'equipment_purchase'],
      minProjectCost: 100000,
      maxProjectCost: 1500000,
      maxFinancingPercentage: 90,
      promoterContributionMinPct: 10,
      genderPreference: 'all',
      specialTargetGroups: ['Maharashtra Resident Youth', 'General & EWS Entrepreneurs']
    },
    financialTerms: {
      minLoanAmount: 100000,
      maxLoanAmount: 1500000,
      interestRateStandard: 0.0,
      interestRateConcessionalWomen: 0.0,
      rebateOnPromptRepaymentPct: 12.0,
      maxMoratoriumMonths: 6,
      maxTenureYears: 5,
      subsidyDetails: '100% of interest charged by bank (up to 12% p.a.) reimbursed directly via monthly DBT on prompt EMI payment.'
    },
    requiredDocuments: [
      { id: 'maha_domicile', name: 'Maharashtra Domicile Certificate', hindiName: 'महाराष्ट्र अधिवास प्रमाण पत्र', required: true, category: 'identity', description: 'Proof of Maharashtra residency.' },
      { id: 'income_cert', name: 'Income Certificate (under ₹8 Lakhs)', hindiName: 'आय प्रमाण पत्र (₹8 लाख के अंदर)', required: true, category: 'income', description: 'Issued by competent Tehsildar.' },
      { id: 'aadhaar_pan', name: 'Aadhaar Card and PAN Card', hindiName: 'आधार एवं पैन कार्ड', required: true, category: 'identity', description: 'Standard KYC.' },
      { id: 'bank_sanction', name: 'Bank Loan Sanction Letter', hindiName: 'बैंक ऋण स्वीकृति पत्र', required: true, category: 'bank', description: 'Sanction letter from scheduled bank.' }
    ],
    channelPartnerTypes: ['PSB', 'SCA', 'RRB'],
    applicationPathway: 'Register online on the Mahaswayam Portal (rojgar.mahaswayam.gov.in) to generate LOI, submit to bank, and upload sanction letter for automated DBT.',
    officialSourceUrl: 'https://rojgar.mahaswayam.gov.in/',
    gazetteNotificationRef: 'GoM/Skill-Dev/APAVM-IRYS/2023-26',
    lastVerifiedDate: '2026-02-18',
    isDemoData: false
  },
  {
    id: 'maha-mpbcdc-margin',
    code: 'MAHA-MPBCDC-24',
    name: 'Maharashtra - MPBCDC Special Margin Money Subsidy Scheme',
    hindiName: 'महाराष्ट्र - महात्मा फुले मागासवर्ग विकास महामंडळ (थेट कर्ज व 50% अनुदान योजना)',
    issuingAgency: 'Govt of Maharashtra',
    agencyFullName: 'Mahatma Phule Backward Classes Development Corporation, Government of Maharashtra',
    schemeType: 'subsidy_grant',
    description: 'Provides direct loans and 50% capital subsidy (up to ₹50,000) plus bank loan at 4% concessional interest for Scheduled Caste entrepreneurs in Maharashtra setting up grocery shops, light commercial vehicles, tailoring, and micro-enterprises.',
    hindiDescription: 'महाराष्ट्र के अनुसूचित जाति के उद्यमियों के लिए 50% सरकारी अनुदान (अधिकतम ₹50,000) एवं 4% रियायती ब्याज दर पर मार्जिन मनी ऋण।',
    keyBenefits: [
      '50% capital subsidy up to ₹50,000 on project cost up to ₹1,00,000',
      'Low interest margin money loan at only 4% p.a. for project cost up to ₹5 Lakhs',
      'Active in all 36 district offices across Maharashtra',
      'Direct convergence with public sector and regional rural banks',
      'Special priority for educated unemployed SC youth and women'
    ],
    hindiKeyBenefits: [
      '₹1 लाख तक की परियोजना पर 50% (अधिकतम ₹50,000) गैर-वापसी योग्य अनुदान',
      '₹5 लाख तक की परियोजनाओं पर मात्र 4% ब्याज पर मार्जिन मनी ऋण',
      'महाराष्ट्र के सभी 36 जिलों के जिला कार्यालयों में उपलब्ध'
    ],
    targetBeneficiaries: [
      'Scheduled Caste (SC) Residents of Maharashtra',
      'Unemployed SC Youth, Artisans, Small Vendors in Maharashtra'
    ],
    jurisdictionLevel: 'state',
    applicableState: 'Maharashtra',
    applicableDistricts: ['All'],
    isOpenToAllCategories: false,
    coverageBadge: 'Maharashtra SC Priority (50% Subsidy up to ₹50k)',
    subsidyType: 'capital_subsidy',
    eligibility: {
      allowedCategories: ['SC'],
      maxAnnualFamilyIncome: 300000,
      incomeCeilingNotes: 'Annual family income under ₹3.00 Lakhs.',
      minAge: 18,
      maxAge: 50,
      allowedPurposes: ['start_business', 'micro_project', 'expand_business'],
      minProjectCost: 25000,
      maxProjectCost: 500000,
      maxFinancingPercentage: 95,
      promoterContributionMinPct: 5,
      genderPreference: 'all',
      specialTargetGroups: ['Maharashtra SC Youth', 'Rural Artisans']
    },
    financialTerms: {
      minLoanAmount: 25000,
      maxLoanAmount: 450000,
      interestRateStandard: 4.0,
      interestRateConcessionalWomen: 4.0,
      rebateOnPromptRepaymentPct: 0.5,
      maxMoratoriumMonths: 6,
      maxTenureYears: 5,
      subsidyDetails: '50% government subsidy (up to ₹50,000) credited directly to project loan account.'
    },
    requiredDocuments: [
      { id: 'maha_caste', name: 'Maharashtra SC Caste Certificate & Validity', hindiName: 'जाति प्रमाण पत्र एवं वैधता (Caste Validity)', required: true, category: 'caste', description: 'Issued by Competent Scrutiny Committee.' },
      { id: 'maha_domicile', name: 'Maharashtra Domicile Certificate', hindiName: 'अधिवास प्रमाण पत्र', required: true, category: 'identity', description: 'Proof of residency.' },
      { id: 'income_cert', name: 'Income Certificate (under ₹3 Lakhs)', hindiName: 'आय प्रमाण पत्र', required: true, category: 'income', description: 'Tehsildar issued.' }
    ],
    channelPartnerTypes: ['SCA', 'PSB', 'RRB'],
    applicationPathway: 'Apply online through the MPBCDC Portal (sjsa.maharashtra.gov.in) or at the District MPBCDC office.',
    officialSourceUrl: 'https://sjsa.maharashtra.gov.in/',
    gazetteNotificationRef: 'GoM/SJSA/MPBCDC/Guidelines/2023-R2',
    lastVerifiedDate: '2026-02-15',
    isDemoData: false
  },
  {
    id: 'kar-udyogini-women',
    code: 'KAR-UDYOGINI-25',
    name: 'Karnataka - Udyogini Scheme for Women Entrepreneurs',
    hindiName: 'कर्नाटक - उद्योगिनी महिला उद्यमिता योजना',
    issuingAgency: 'Govt of Karnataka',
    agencyFullName: 'Karnataka State Women’s Development Corporation (KSWDC), Government of Karnataka',
    schemeType: 'women_empowerment',
    description: 'Open to women entrepreneurs across all 31 districts of Karnataka for setting up small business in 88 approved micro-business trades (catering, beauty parlour, tailoring, printing, retail shops, agro-products). Offers up to ₹3,00,000 loan with 30% subsidy for General/OBC women and up to 50% subsidy for SC/ST women.',
    hindiDescription: 'कर्नाटक की महिला उद्यमियों के लिए 88 स्वीकृत व्यवसायों हेतु ₹3 लाख तक का बैंक ऋण। सामान्य/ओबीसी महिलाओं को 30% एवं एससी/एसटी महिलाओं को 50% तक सरकारी अनुदान।',
    keyBenefits: [
      'Subsidized loan assistance up to ₹3,00,000 for 88 approved business trades',
      '30% capital subsidy (up to ₹90,000) for General and OBC women',
      '50% capital subsidy (up to ₹1,50,000) for SC and ST women entrepreneurs',
      'No collateral requirement; subsidized through commercial, cooperative, and rural banks',
      'Active across all talukas and sub-towns in Karnataka'
    ],
    hindiKeyBenefits: [
      '88 विभिन्न लघु व्यवसायों हेतु ₹3 लाख तक का ऋण',
      'सामान्य एवं ओबीसी महिलाओं को 30% सब्सिडी (अधिकतम ₹90,000)',
      'एससी एवं एसटी महिलाओं को 50% सब्सिडी (अधिकतम ₹1,50,000)',
      'कर्नाटक के सभी तालुकों और कस्बों में उपलब्ध'
    ],
    targetBeneficiaries: [
      'Women Entrepreneurs resident in Karnataka (Open to ALL categories)',
      'Special elevated subsidy for SC/ST and Divyangjan women in Karnataka'
    ],
    jurisdictionLevel: 'state',
    applicableState: 'Karnataka',
    applicableDistricts: ['All'],
    isOpenToAllCategories: true,
    coverageBadge: 'Karnataka Women Open Scheme (30%–50% Subsidy)',
    subsidyType: 'capital_subsidy',
    eligibility: {
      allowedCategories: ['ALL', 'General', 'OBC', 'SC', 'ST', 'Minority', 'Divyangjan', 'General_EWS'],
      maxAnnualFamilyIncome: 150000,
      incomeCeilingNotes: 'Annual family income under ₹1.50 Lakhs for General/OBC; no income limit for SC/ST women.',
      minAge: 18,
      maxAge: 55,
      allowedPurposes: ['start_business', 'micro_project', 'expand_business'],
      minProjectCost: 25000,
      maxProjectCost: 300000,
      maxFinancingPercentage: 95,
      promoterContributionMinPct: 5,
      genderPreference: 'female_only',
      specialTargetGroups: ['Karnataka Women', 'Taluka-Level Micro Business Owners']
    },
    financialTerms: {
      minLoanAmount: 25000,
      maxLoanAmount: 300000,
      interestRateStandard: 7.0,
      interestRateConcessionalWomen: 7.0,
      rebateOnPromptRepaymentPct: 1.0,
      maxMoratoriumMonths: 6,
      maxTenureYears: 5,
      subsidyDetails: '30% subsidy for General/OBC (max ₹90,000) and 50% subsidy for SC/ST (max ₹1,50,000) directly released to bank loan account.'
    },
    requiredDocuments: [
      { id: 'kar_domicile', name: 'Karnataka Domicile / Ration Card', hindiName: 'कर्नाटक निवास प्रमाण / राशन कार्ड', required: true, category: 'identity', description: 'Proof of residence in Karnataka.' },
      { id: 'income_cert', name: 'Income Certificate (under ₹1.5L for General/OBC)', hindiName: 'आय प्रमाण पत्र', required: false, category: 'income', description: 'Not required for SC/ST applicants.' },
      { id: 'caste_cert', name: 'Caste Certificate (for claiming 50% SC/ST subsidy)', hindiName: 'जाति प्रमाण पत्र', required: false, category: 'caste', description: 'For SC/ST subsidy rate.' },
      { id: 'project_quotation', name: 'Project Proposal & Equipment Quotation', hindiName: 'परियोजना प्रस्ताव एवं कोटेशन', required: true, category: 'project', description: 'For one of 88 approved trades.' }
    ],
    channelPartnerTypes: ['SCA', 'PSB', 'RRB'],
    applicationPathway: 'Apply through the Karnataka State Women Development Corporation (KSWDC) office in your district or through the Seva Sindhu Portal.',
    officialSourceUrl: 'https://kswdc.karnataka.gov.in/',
    gazetteNotificationRef: 'GoK/KSWDC/Udyogini-Guidelines/2023-26',
    lastVerifiedDate: '2026-02-16',
    isDemoData: false
  },
  {
    id: 'tn-uyegp-youth',
    code: 'TN-UYEGP-26',
    name: 'Tamil Nadu - Unemployed Youth Employment Generation Programme (UYEGP)',
    hindiName: 'तमिलनाडु - बेरोजगार युवा रोजगार सृजन कार्यक्रम (यूवाईईजीपी)',
    issuingAgency: 'Govt of Tamil Nadu',
    agencyFullName: 'Department of Industries and Commerce, Government of Tamil Nadu',
    schemeType: 'subsidy_grant',
    description: 'Open to all categories of unemployed youth across all 38 districts of Tamil Nadu through District Industries Centres (DIC). Provides 25% government subsidy (up to ₹2.5 Lakhs) for manufacturing units up to ₹15 Lakhs, service units up to ₹5 Lakhs, and business units up to ₹5 Lakhs.',
    hindiDescription: 'तमिलनाडु के सभी जिलों में बेरोजगार युवाओं के लिए उद्योग (₹15 लाख तक) एवं सेवा/व्यापार (₹5 लाख तक) हेतु 25% सरकारी सब्सिडी (मार्जिन मनी)।',
    keyBenefits: [
      '25% government subsidy on project cost (up to ₹2,50,000) released by State Government',
      'Project loans up to ₹15 Lakhs for manufacturing and up to ₹5 Lakhs for service/business',
      'Low promoter contribution: only 5% for Special Categories (SC/ST/BC/MBC/Minority/Women/Divyangjan) and 10% for General',
      'Implemented in every district through the General Manager, District Industries Centre (DIC)',
      'Free 7-day EDP training provided by MSME Development Institute'
    ],
    hindiKeyBenefits: [
      'परियोजना लागत पर 25% सरकारी पूंजीगत सब्सिडी (अधिकतम ₹2.5 लाख)',
      'विनिर्माण हेतु ₹15 लाख तक और सेवा/व्यापार हेतु ₹5 लाख तक का ऋण',
      'विशेष श्रेणियों हेतु प्रमोटर हिस्सा केवल 5%',
      'प्रत्येक जिले के जिला उद्योग केंद्र (डीआईसी) द्वारा क्रियान्वित'
    ],
    targetBeneficiaries: [
      'Unemployed Youth residing in Tamil Nadu (Open to ALL categories)',
      'First-Generation Entrepreneurs, Women, SC, ST, BC, MBC Candidates'
    ],
    jurisdictionLevel: 'district',
    applicableState: 'Tamil Nadu',
    applicableDistricts: ['All'],
    isOpenToAllCategories: true,
    coverageBadge: 'Tamil Nadu DIC Open Scheme (25% Subsidy up to ₹2.5L)',
    subsidyType: 'capital_subsidy',
    eligibility: {
      allowedCategories: ['ALL', 'General', 'OBC', 'SC', 'ST', 'Minority', 'Divyangjan', 'General_EWS'],
      maxAnnualFamilyIncome: 500000,
      incomeCeilingNotes: 'Annual family income under ₹5.00 Lakhs.',
      minAge: 18,
      maxAge: 45,
      allowedPurposes: ['start_business', 'large_project', 'equipment_purchase'],
      minProjectCost: 100000,
      maxProjectCost: 1500000,
      maxFinancingPercentage: 95,
      promoterContributionMinPct: 5,
      genderPreference: 'all',
      specialTargetGroups: ['Tamil Nadu Resident Youth', 'Educated Unemployed']
    },
    financialTerms: {
      minLoanAmount: 100000,
      maxLoanAmount: 1425000,
      interestRateStandard: 8.5,
      interestRateConcessionalWomen: 8.0,
      rebateOnPromptRepaymentPct: 0.5,
      maxMoratoriumMonths: 6,
      maxTenureYears: 5,
      subsidyDetails: '25% front-end capital subsidy deposited in TDR for 3 years, then adjusted against the loan balance.'
    },
    requiredDocuments: [
      { id: 'tn_domicile', name: 'Tamil Nadu Nativity / Domicile Certificate', hindiName: 'तमिलनाडु निवास प्रमाण पत्र', required: true, category: 'identity', description: 'Proof of residency.' },
      { id: 'edu_cert', name: '8th Pass / SSLC / Diploma Marksheet', hindiName: 'शैक्षणिक अंकतालिका (न्यूनतम 8वीं पास)', required: true, category: 'education', description: 'Minimum educational requirement.' },
      { id: 'dpr_project', name: 'Detailed Project Report (DPR)', hindiName: 'परियोजना रिपोर्ट', required: true, category: 'project', description: 'Detailed budget and cost breakdown.' },
      { id: 'aadhaar_id', name: 'Aadhaar Card', hindiName: 'आधार कार्ड', required: true, category: 'identity', description: 'KYC proof.' }
    ],
    channelPartnerTypes: ['PSB', 'RRB', 'SCA'],
    applicationPathway: 'Apply 100% online through the Tamil Nadu MSME Online Portal (msmeonline.tn.gov.in/uyegp/). Applications are screened by the District Task Force Committee.',
    officialSourceUrl: 'https://www.msmeonline.tn.gov.in/uyegp/',
    gazetteNotificationRef: 'GoTN/MSME/UYEGP/Guidelines/2023-26',
    lastVerifiedDate: '2026-02-15',
    isDemoData: false
  },
  {
    id: 'up-odop-margin',
    code: 'UP-ODOP-27',
    name: 'Uttar Pradesh - One District One Product (ODOP) Margin Money Scheme',
    hindiName: 'उत्तर प्रदेश - एक जिला एक उत्पाद (ओडीओपी) मार्जिन मनी योजना',
    issuingAgency: 'Govt of Uttar Pradesh',
    agencyFullName: 'Directorate of Industries, Department of MSME & Export Promotion, Government of Uttar Pradesh',
    schemeType: 'subsidy_grant',
    description: 'Open to entrepreneurs across all 75 districts of Uttar Pradesh setting up or modernizing traditional craft and product clusters assigned to their district (e.g., Lucknow Chikan, Varanasi Silk, Moradabad Brass, Agra Leather, Bhadohi Carpets). Provides 25% margin money subsidy up to ₹20 Lakhs.',
    hindiDescription: 'उत्तर प्रदेश के सभी 75 जिलों में चिन्हित ओडीओपी उत्पादों (जैसे लखनऊ चिकनकारी, वाराणसी रेशम, मुरादाबाद पीतल, आगरा चमड़ा आदि) के लिए 25% मार्जिन मनी सब्सिडी (अधिकतम ₹20 लाख)।',
    keyBenefits: [
      'Project cost up to ₹25 Lakhs: 25% margin money subsidy (max ₹6.25 Lakhs)',
      'Project cost ₹25L to ₹50L: ₹6.25 Lakhs or 20% subsidy (whichever is higher)',
      'Project cost ₹50L to ₹1.5 Cr: ₹10 Lakhs or 10% subsidy (whichever is higher)',
      'Project cost above ₹1.5 Cr: 10% subsidy up to maximum ₹20 Lakhs',
      'Open to all citizens residing in the respective district of Uttar Pradesh'
    ],
    hindiKeyBenefits: [
      'ओडीओपी उद्योग लगाने पर 25% तक मार्जिन मनी सब्सिडी (अधिकतम ₹20 लाख)',
      'उत्तर प्रदेश के सभी 75 जिलों में लागू',
      'मुफ्त टूलकिट एवं आधुनिक प्रशिक्षण का भी प्रावधान',
      'राष्ट्रीय एवं अंतरराष्ट्रीय प्रदर्शनियों में स्टॉल सहायता'
    ],
    targetBeneficiaries: [
      'Artisans, Fabricators, Manufacturers of notified District ODOP products',
      'Residents of Uttar Pradesh across all 75 districts (Open to ALL categories)'
    ],
    jurisdictionLevel: 'district',
    applicableState: 'Uttar Pradesh',
    applicableDistricts: ['All'],
    isOpenToAllCategories: true,
    coverageBadge: 'UP 75 Districts ODOP Open Scheme (25% Subsidy up to ₹20L)',
    subsidyType: 'margin_money',
    eligibility: {
      allowedCategories: ['ALL', 'General', 'SC', 'ST', 'OBC', 'EBC', 'DNT', 'Minority', 'General_EWS'],
      maxAnnualFamilyIncome: null,
      incomeCeilingNotes: 'No formal income ceiling; unit must manufacture or trade in the notified ODOP product of the district.',
      minAge: 18,
      maxAge: 65,
      allowedPurposes: ['start_business', 'expand_business', 'large_project', 'equipment_purchase'],
      minProjectCost: 100000,
      maxProjectCost: 20000000,
      maxFinancingPercentage: 90,
      promoterContributionMinPct: 10,
      genderPreference: 'all',
      specialTargetGroups: ['UP District Artisans', 'ODOP Cluster Manufacturers']
    },
    financialTerms: {
      minLoanAmount: 100000,
      maxLoanAmount: 18000000,
      interestRateStandard: 8.5,
      interestRateConcessionalWomen: 8.0,
      rebateOnPromptRepaymentPct: 0.5,
      maxMoratoriumMonths: 12,
      maxTenureYears: 7,
      subsidyDetails: '25% margin money subsidy (up to ₹20 Lakhs) deposited into borrower TDR account.'
    },
    requiredDocuments: [
      { id: 'up_domicile', name: 'Uttar Pradesh Domicile / Resident Certificate', hindiName: 'उत्तर प्रदेश निवास प्रमाण पत्र', required: true, category: 'identity', description: 'Proof of UP residency.' },
      { id: 'aadhaar_pan', name: 'Aadhaar Card and PAN Card', hindiName: 'आधार एवं पैन कार्ड', required: true, category: 'identity', description: 'Promoter KYC.' },
      { id: 'odop_dpr', name: 'DPR aligned with District ODOP product', hindiName: 'ओडीओपी उत्पाद विस्तृत परियोजना रिपोर्ट', required: true, category: 'project', description: 'Machinery details and product description.' }
    ],
    channelPartnerTypes: ['PSB', 'RRB', 'SCA'],
    applicationPathway: 'Apply online through the UP DIUP MSME Portal (diupmsme.upsdc.gov.in) and track application with your District Industries Centre (DIC).',
    officialSourceUrl: 'https://diupmsme.upsdc.gov.in/',
    gazetteNotificationRef: 'GoUP/MSME/ODOP-MarginMoney/2023-26',
    lastVerifiedDate: '2026-02-15',
    isDemoData: false
  },
  {
    id: 'up-mmysy-youth',
    code: 'UP-MMYSY-28',
    name: 'Uttar Pradesh - Mukhyamantri Yuva Swarojgar Yojana (MMYSY)',
    hindiName: 'उत्तर प्रदेश - मुख्यमंत्री युवा स्वरोजगार योजना',
    issuingAgency: 'Govt of Uttar Pradesh',
    agencyFullName: 'Department of Micro, Small & Medium Enterprises, Government of Uttar Pradesh',
    schemeType: 'subsidy_grant',
    description: 'Open to educated resident youth across all 75 districts of Uttar Pradesh for setting up industry projects up to ₹25 Lakhs or service projects up to ₹10 Lakhs, with a 25% margin money capital subsidy (up to ₹6.25 Lakhs for industry and ₹2.5 Lakhs for service).',
    hindiDescription: 'उत्तर प्रदेश के 10वीं पास युवाओं के लिए उद्योग (₹25 लाख तक) एवं सेवा (₹10 लाख तक) स्थापना हेतु 25% मार्जिन मनी सरकारी अनुदान (अधिकतम ₹6.25 लाख)।',
    keyBenefits: [
      'Industry sector loans up to ₹25 Lakhs with 25% margin money subsidy (max ₹6.25 Lakhs)',
      'Service sector loans up to ₹10 Lakhs with 25% margin money subsidy (max ₹2.50 Lakhs)',
      'Margin money subsidy converts into a non-refundable grant after 2 years of successful unit operation',
      'Available to all categories of resident youth (General, OBC, SC, ST, Minorities)',
      'District Task Force Committee chaired by District Magistrate oversees fast-track sanctions'
    ],
    hindiKeyBenefits: [
      'उद्योग क्षेत्र में ₹25 लाख तक और सेवा क्षेत्र में ₹10 लाख तक का ऋण',
      '25% सरकारी मार्जिन मनी अनुदान (उद्योग हेतु ₹6.25 लाख, सेवा हेतु ₹2.5 लाख)',
      'इकाई के 2 वर्ष सफल संचालन के बाद अनुदान स्थायी रूप से माफ',
      'उत्तर प्रदेश के सभी 75 जिलों में उपलब्ध'
    ],
    targetBeneficiaries: [
      'Educated Unemployed Youth (10th Pass) of Uttar Pradesh',
      'Open to all social categories across all districts and sub-towns of UP'
    ],
    jurisdictionLevel: 'district',
    applicableState: 'Uttar Pradesh',
    applicableDistricts: ['All'],
    isOpenToAllCategories: true,
    coverageBadge: 'UP Youth Open Scheme (25% Subsidy up to ₹6.25L)',
    subsidyType: 'margin_money',
    eligibility: {
      allowedCategories: ['ALL', 'General', 'SC', 'ST', 'OBC', 'EBC', 'DNT', 'Minority', 'General_EWS'],
      maxAnnualFamilyIncome: null,
      incomeCeilingNotes: 'No formal family income ceiling; high school (10th pass) qualification mandatory.',
      minAge: 18,
      maxAge: 40,
      allowedPurposes: ['start_business', 'large_project', 'equipment_purchase'],
      minProjectCost: 100000,
      maxProjectCost: 2500000,
      maxFinancingPercentage: 90,
      promoterContributionMinPct: 10,
      genderPreference: 'all',
      specialTargetGroups: ['UP Educated Youth', 'First-Time Entrepreneurs']
    },
    financialTerms: {
      minLoanAmount: 100000,
      maxLoanAmount: 2250000,
      interestRateStandard: 8.5,
      interestRateConcessionalWomen: 8.0,
      rebateOnPromptRepaymentPct: 0.5,
      maxMoratoriumMonths: 6,
      maxTenureYears: 5,
      subsidyDetails: '25% margin money subsidy (max ₹6.25 Lakhs) converted into grant after 2 years of successful business operation.'
    },
    requiredDocuments: [
      { id: 'up_domicile', name: 'UP Domicile Certificate', hindiName: 'उत्तर प्रदेश निवास प्रमाण पत्र', required: true, category: 'identity', description: 'Proof of state residency.' },
      { id: 'highschool_cert', name: 'High School (10th Pass) Marksheet & Certificate', hindiName: 'हाईस्कूल (10वीं पास) अंकतालिका', required: true, category: 'education', description: 'Educational qualification.' },
      { id: 'dpr_project', name: 'Detailed Project Report (DPR)', hindiName: 'परियोजना रिपोर्ट', required: true, category: 'project', description: 'Cost analysis and machinery details.' }
    ],
    channelPartnerTypes: ['PSB', 'RRB'],
    applicationPathway: 'Apply online through the UP DIUP Portal (diupmsme.upsdc.gov.in).',
    officialSourceUrl: 'https://diupmsme.upsdc.gov.in/',
    gazetteNotificationRef: 'GoUP/MSME/MMYSY/2023-26',
    lastVerifiedDate: '2026-02-15',
    isDemoData: false
  },
  {
    id: 'raj-mlupy-scheme',
    code: 'RAJ-MLUPY-29',
    name: 'Rajasthan - Mukhyamantri Laghu Udyog Protsahan Yojana (MLUPY)',
    hindiName: 'राजस्थान - मुख्यमंत्री लघु उद्योग प्रोत्साहन योजना (एमएलयूपीवाई)',
    issuingAgency: 'Govt of Rajasthan',
    agencyFullName: 'Commissionerate of Industries & Commerce, Government of Rajasthan',
    schemeType: 'subsidy_grant',
    description: 'Premier state scheme in Rajasthan providing subsidized loans up to ₹10 Crores for manufacturing, service, and trading enterprises across all districts and sub-towns. Provides 8% interest subsidy on loans up to ₹25 Lakhs, 6% on loans up to ₹5 Crores, and 5% on loans up to ₹10 Crores. Open to all entrepreneurs.',
    hindiDescription: 'राजस्थान के सभी जिलों में उद्योग, सेवा और व्यापार हेतु ₹10 करोड़ तक के बैंक ऋण पर 5% से 8% की भारी ब्याज सब्सिडी। ₹25 लाख तक के ऋण पर 8% ब्याज छूट।',
    keyBenefits: [
      '8% interest subsidy per annum on loans up to ₹25 Lakhs (effective net interest rate only 1% to 2%)',
      '6% interest subsidy per annum on loans from ₹25 Lakhs to ₹5 Crores',
      '5% interest subsidy per annum on loans from ₹5 Crores to ₹10 Crores',
      'Interest subsidy paid by Rajasthan State Govt for a period of 5 years directly via DBT',
      'Open to all categories across all district headquarters, sub-towns, and villages in Rajasthan'
    ],
    hindiKeyBenefits: [
      '₹25 लाख तक के ऋण पर 8% वार्षिक ब्याज सब्सिडी (शुद्ध ब्याज मात्र 1% से 2%)',
      '₹5 करोड़ तक के ऋण पर 6% और ₹10 करोड़ तक 5% ब्याज सब्सिडी',
      '5 वर्षों तक सरकार द्वारा सीधे खाते में ब्याज सब्सिडी का भुगतान',
      'राजस्थान के सभी नागरिकों और सभी श्रेणियों के लिए खुला'
    ],
    targetBeneficiaries: [
      'Entrepreneurs setting up New or Expanding Existing units in Rajasthan',
      'Open to all social categories (General, OBC, SC, ST, Minorities, Women)'
    ],
    jurisdictionLevel: 'state',
    applicableState: 'Rajasthan',
    applicableDistricts: ['All'],
    isOpenToAllCategories: true,
    coverageBadge: 'Rajasthan Open Scheme (Up to 8% Interest Subsidy on ₹10 Cr)',
    subsidyType: 'interest_subvention',
    eligibility: {
      allowedCategories: ['ALL', 'General', 'SC', 'ST', 'OBC', 'EBC', 'DNT', 'Minority', 'General_EWS'],
      maxAnnualFamilyIncome: null,
      incomeCeilingNotes: 'No restrictive income ceiling; project viability verified by financial institution.',
      minAge: 18,
      maxAge: 70,
      allowedPurposes: ['start_business', 'expand_business', 'large_project', 'working_capital', 'equipment_purchase'],
      minProjectCost: 100000,
      maxProjectCost: 100000000,
      maxFinancingPercentage: 90,
      promoterContributionMinPct: 10,
      genderPreference: 'all',
      specialTargetGroups: ['Rajasthan Entrepreneurs', 'Micro & Small Units']
    },
    financialTerms: {
      minLoanAmount: 100000,
      maxLoanAmount: 100000000,
      interestRateStandard: 1.5,
      interestRateConcessionalWomen: 1.0,
      rebateOnPromptRepaymentPct: 8.0,
      maxMoratoriumMonths: 12,
      maxTenureYears: 5,
      subsidyDetails: '8% interest subsidy on loans up to ₹25L; 6% up to ₹5 Cr; 5% up to ₹10 Cr paid directly by State Govt for 5 years.'
    },
    requiredDocuments: [
      { id: 'raj_aadhaar_bhamashah', name: 'Jan Aadhaar Card / Aadhaar Card', hindiName: 'जन आधार कार्ड / आधार कार्ड', required: true, category: 'identity', description: 'Rajasthan resident ID.' },
      { id: 'dpr_project', name: 'Detailed Project Report (DPR)', hindiName: 'विस्तृत परियोजना रिपोर्ट', required: true, category: 'project', description: 'Project cost and revenue projections.' },
      { id: 'bank_consent', name: 'Bank Consent / Application Receipt', hindiName: 'बैंक सहमति पत्र', required: true, category: 'bank', description: 'Consent from lending bank in Rajasthan.' }
    ],
    channelPartnerTypes: ['PSB', 'RRB', 'SCA'],
    applicationPathway: 'Apply online through Rajasthan Single Sign-On (SSO Portal - sso.rajasthan.gov.in) under the MLUPY application tab.',
    officialSourceUrl: 'https://industries.rajasthan.gov.in/',
    gazetteNotificationRef: 'GoR/Industries/MLUPY/Revised-2023-2026',
    lastVerifiedDate: '2026-02-17',
    isDemoData: false
  },
  {
    id: 'guj-manav-kalyan',
    code: 'GUJ-MKY-30',
    name: 'Gujarat - Manav Kalyan Yojana (Artisan Equipment & Toolkit Grant)',
    hindiName: 'गुजरात - मानव कल्याण योजना (कारीगर टूलकिट एवं उपकरण अनुदान)',
    issuingAgency: 'Govt of Gujarat',
    agencyFullName: 'Commissionerate of Cottage and Rural Industries, Government of Gujarat',
    schemeType: 'equipment_toolkit',
    description: 'Provides 100% free modernized toolkits and technical equipment (worth up to ₹25,000) to sub-town, rural, and urban artisans, cottage workers, and laborers across 28 recognized trades (tailoring, masonry, plumbing, vehicle mechanics, pottery, carpentry, embroidery, barber, etc.) in all talukas of Gujarat.',
    hindiDescription: 'गुजरात के सभी तालुकों और कस्बों में 28 व्यवसायों (सिलाई, बढ़ई, प्लंबर, मिस्त्री, ब्यूटी पार्लर, लोहार आदि) के कारीगरों को ₹25,000 तक के 100% मुफ्त आधुनिक टूलकिट और उपकरण।',
    keyBenefits: [
      '100% free technical toolkits and machinery (worth up to ₹25,000) with zero borrower contribution',
      'Covers 28 traditional and modern cottage professions and artisan trades',
      'Implemented across all 250+ talukas and municipalities in Gujarat',
      'Direct distribution at taluka level through District Cottage Industry Centres',
      'No bank loan or repayment obligation — 100% state equipment grant'
    ],
    hindiKeyBenefits: [
      '28 व्यवसायों के लिए ₹25,000 तक का 100% मुफ्त आधुनिक टूलकिट',
      'कोई बैंक ऋण नहीं, कोई किस्त चुकाने की जरूरत नहीं — पूर्णतः सरकारी अनुदान',
      'गुजरात के सभी 250+ तालुकों में सीधा वितरण',
      'ग्रामीण एवं कस्बाई कारीगरों के लिए अत्यंत लाभकारी'
    ],
    targetBeneficiaries: [
      'Rural & Sub-Town Artisans, Cottage Workers, Masons, Tailors, Barbers in Gujarat',
      'Economically weaker families and informal sector workers across Gujarat'
    ],
    jurisdictionLevel: 'town_municipal',
    applicableState: 'Gujarat',
    applicableDistricts: ['All'],
    isOpenToAllCategories: true,
    coverageBadge: 'Gujarat Taluka & Sub-Town Open Scheme (100% Free Toolkit)',
    subsidyType: 'toolkit_grant',
    eligibility: {
      allowedCategories: ['ALL', 'General', 'SC', 'ST', 'OBC', 'EBC', 'DNT', 'Minority', 'General_EWS'],
      maxAnnualFamilyIncome: 150000,
      incomeCeilingNotes: 'Annual family income up to ₹1,20,000 for rural areas and ₹1,50,000 for urban/sub-town areas.',
      minAge: 16,
      maxAge: 60,
      allowedPurposes: ['start_business', 'micro_project', 'artisan_toolkit', 'equipment_purchase'],
      minProjectCost: 5000,
      maxProjectCost: 25000,
      maxFinancingPercentage: 100,
      promoterContributionMinPct: 0,
      genderPreference: 'all',
      specialTargetGroups: ['Gujarat Artisans', 'Taluka Cottage Workers']
    },
    financialTerms: {
      minLoanAmount: 5000,
      maxLoanAmount: 25000,
      interestRateStandard: 0.0,
      interestRateConcessionalWomen: 0.0,
      rebateOnPromptRepaymentPct: 0.0,
      maxMoratoriumMonths: 0,
      maxTenureYears: 0,
      subsidyDetails: '100% non-repayable toolkit grant provided by the Government of Gujarat.'
    },
    requiredDocuments: [
      { id: 'guj_ration', name: 'Gujarat Ration Card & Domicile Proof', hindiName: 'गुजरात राशन कार्ड एवं निवास प्रमाण', required: true, category: 'identity', description: 'Proof of Gujarat residence.' },
      { id: 'income_cert', name: 'Income Certificate (under ₹1.2L rural / ₹1.5L urban)', hindiName: 'आय प्रमाण पत्र', required: true, category: 'income', description: 'Issued by Taluka Mamlatdar / TDO.' },
      { id: 'trade_proof', name: 'Experience / Training Certificate in Applied Trade', hindiName: 'संबंधित व्यवसाय अनुभव प्रमाण पत्र', required: true, category: 'project', description: 'Certificate or practical experience proof in trade.' }
    ],
    channelPartnerTypes: ['SCA'],
    applicationPathway: 'Apply online through Gujarat e-Kutir Portal (e-kutir.gujarat.gov.in) and collect toolkit from Taluka Cottage Industry Centre.',
    officialSourceUrl: 'https://e-kutir.gujarat.gov.in/',
    gazetteNotificationRef: 'GoG/Cottage-Ind/MKY-Guidelines/2023-26',
    lastVerifiedDate: '2026-02-14',
    isDemoData: false
  },
  {
    id: 'wb-karmasathi-prakalpa',
    code: 'WB-KSP-31',
    name: 'West Bengal - Karma Sathi Prakalpa Scheme',
    hindiName: 'पश्चिम बंगाल - कर्म साथी प्रकल्प योजना',
    issuingAgency: 'Govt of West Bengal',
    agencyFullName: 'Department of Micro, Small & Medium Enterprises and Textiles, Government of West Bengal',
    schemeType: 'subsidy_grant',
    description: 'Open to unemployed youth across all municipal wards, blocks, and sub-towns in West Bengal for setting up manufacturing, service, or retail business ventures. Provides bank loans up to ₹2 Lakhs with 15% state government subsidy and soft loan margin money assistance.',
    hindiDescription: 'पश्चिम बंगाल के सभी ब्लॉकों और नगर पालिका वार्डों में बेरोजगार युवाओं के लिए ₹2 लाख तक का ऋण, 15% राज्य सब्सिडी एवं सॉफ्ट लोन मार्जिन मनी सहायता।',
    keyBenefits: [
      'Project cost up to ₹2,00,000 for manufacturing, service, or retail trading',
      '15% capital subsidy (up to ₹25,000) provided directly by West Bengal Government',
      'Soft loan assistance for promoter contribution at nominal 0.5% interest',
      'Covered under state credit guarantee arrangement',
      'Implemented across every block development office (BDO) and municipality in West Bengal'
    ],
    hindiKeyBenefits: [
      '₹2 लाख तक का ऋण 15% सरकारी सब्सिडी के साथ',
      'प्रमोटर हिस्से के लिए 0.5% ब्याज पर सॉफ्ट लोन सहायता',
      'पश्चिम बंगाल के सभी नगर पालिकाओं और ब्लॉकों में लागू'
    ],
    targetBeneficiaries: [
      'Unemployed Youth residing in West Bengal (Open to ALL categories)',
      'Sub-Town and Rural Youth setting up micro-shops or artisan units'
    ],
    jurisdictionLevel: 'district',
    applicableState: 'West Bengal',
    applicableDistricts: ['All'],
    isOpenToAllCategories: true,
    coverageBadge: 'West Bengal Block & Municipal Open Scheme (15% Subsidy)',
    subsidyType: 'capital_subsidy',
    eligibility: {
      allowedCategories: ['ALL', 'General', 'SC', 'ST', 'OBC', 'Minority', 'General_EWS'],
      maxAnnualFamilyIncome: null,
      incomeCeilingNotes: 'No formal income ceiling; applicant must be registered unemployed youth.',
      minAge: 18,
      maxAge: 50,
      allowedPurposes: ['start_business', 'micro_project', 'expand_business', 'working_capital'],
      minProjectCost: 25000,
      maxProjectCost: 200000,
      maxFinancingPercentage: 95,
      promoterContributionMinPct: 5,
      genderPreference: 'all',
      specialTargetGroups: ['West Bengal Youth', 'Rural & Municipal Micro-Borrowers']
    },
    financialTerms: {
      minLoanAmount: 25000,
      maxLoanAmount: 190000,
      interestRateStandard: 7.5,
      interestRateConcessionalWomen: 7.0,
      rebateOnPromptRepaymentPct: 0.5,
      maxMoratoriumMonths: 6,
      maxTenureYears: 5,
      subsidyDetails: '15% project subsidy credited directly by State Government.'
    },
    requiredDocuments: [
      { id: 'wb_residence', name: 'West Bengal Resident Proof / Voter ID', hindiName: 'पश्चिम बंगाल निवास प्रमाण पत्र', required: true, category: 'identity', description: 'Proof of residence in WB.' },
      { id: 'edu_proof', name: '8th Pass / Madhyamik Pass Marksheet', hindiName: 'माध्यमिक या 8वीं पास अंकतालिका', required: true, category: 'education', description: 'Minimum education proof.' },
      { id: 'project_cost', name: 'Business Scheme Profile & Cost Estimate', hindiName: 'व्यवसाय योजना एवं लागत विवरण', required: true, category: 'project', description: 'Cost breakdown.' }
    ],
    channelPartnerTypes: ['PSB', 'RRB', 'SCA'],
    applicationPathway: 'Apply online through the Karma Sathi Portal (karmasathi.wb.gov.in) or submit application at your local BDO or Municipality office.',
    officialSourceUrl: 'https://karmasathi.wb.gov.in/',
    gazetteNotificationRef: 'GoWB/MSME-Textiles/KSP/2023-26',
    lastVerifiedDate: '2026-02-14',
    isDemoData: false
  },
  {
    id: 'bihar-udyami-yojana',
    code: 'BIHAR-UDYAMI-32',
    name: 'Bihar - Mukhyamantri Udyami Yojana (Youth / Women / SC-ST / EBC / Minority)',
    hindiName: 'बिहार - मुख्यमंत्री उद्यमी योजना (युवा, महिला, एससी-एसटी, ईबीसी एवं अल्पसंख्यक)',
    issuingAgency: 'Govt of Bihar',
    agencyFullName: 'Department of Industries, Government of Bihar',
    schemeType: 'subsidy_grant',
    description: 'Transformational entrepreneurship scheme in Bihar providing direct financial assistance of ₹10 Lakhs: ₹5 Lakhs non-refundable grant (50% subsidy) plus ₹5 Lakhs loan at 0% interest (for women, SC, ST) or 1% interest (for general youth and EBC) in 84 monthly installments for setting up micro-manufacturing units.',
    hindiDescription: 'बिहार में नई विनिर्माण इकाई लगाने हेतु ₹10 लाख की कुल सहायता: ₹5 लाख का गैर-वापसी योग्य 50% अनुदान + ₹5 लाख का ब्याज-मुक्त (महिलाओं/एससी/एसटी हेतु 0% एवं अन्य हेतु 1%) आसान ऋण।',
    keyBenefits: [
      '₹10,00,000 total project assistance: ₹5,00,000 free non-refundable capital grant + ₹5,00,000 soft loan',
      '0% interest loan for Women entrepreneurs and SC/ST beneficiaries',
      'Nominal 1% simple interest loan for General Youth and EBC candidates',
      'Repayment in 84 easy monthly installments starting after 1-year moratorium',
      '₹25,000 per beneficiary provided for enterprise training at designated institutions'
    ],
    hindiKeyBenefits: [
      'कुल ₹10 लाख की सहायता: ₹5 लाख का शत-प्रतिशत मुफ्त अनुदान + ₹5 लाख का ऋण',
      'महिला, एससी एवं एसटी उद्यमियों के लिए 0% ब्याज दर (पूरी तरह ब्याज मुक्त)',
      'सामान्य युवा एवं ईबीसी हेतु मात्र 1% साधारण ब्याज',
      '1 वर्ष के मोरेटोरियम के बाद 84 आसान मासिक किस्तों में पुनर्भुगतान'
    ],
    targetBeneficiaries: [
      'Permanent Residents of Bihar with Intermediate (12th Pass) or ITI/Polytechnic qualification',
      'Dedicated sub-schemes for Women, SC/ST, EBC, Minority, and General Youth'
    ],
    jurisdictionLevel: 'state',
    applicableState: 'Bihar',
    applicableDistricts: ['All'],
    isOpenToAllCategories: true,
    coverageBadge: 'Bihar Open Scheme (₹5 Lakhs Free Grant + ₹5L 0% Loan)',
    subsidyType: 'capital_subsidy',
    eligibility: {
      allowedCategories: ['ALL', 'General', 'SC', 'ST', 'OBC', 'EBC', 'Minority', 'General_EWS'],
      maxAnnualFamilyIncome: null,
      incomeCeilingNotes: 'No formal income ceiling; 10+2 / Intermediate or ITI/Polytechnic qualification required.',
      minAge: 18,
      maxAge: 50,
      allowedPurposes: ['start_business', 'large_project', 'equipment_purchase'],
      minProjectCost: 500000,
      maxProjectCost: 1000000,
      maxFinancingPercentage: 100,
      promoterContributionMinPct: 0,
      genderPreference: 'all',
      specialTargetGroups: ['Bihar Youth', 'Bihar Women Entrepreneurs', 'Manufacturing Startups']
    },
    financialTerms: {
      minLoanAmount: 500000,
      maxLoanAmount: 500000,
      interestRateStandard: 1.0,
      interestRateConcessionalWomen: 0.0,
      rebateOnPromptRepaymentPct: 0.0,
      maxMoratoriumMonths: 12,
      maxTenureYears: 7,
      subsidyDetails: '₹5,00,000 non-refundable capital subsidy + 0% to 1% loan assistance disbursed in 3 tranches.'
    },
    requiredDocuments: [
      { id: 'bihar_domicile', name: 'Bihar Permanent Resident / Domicile Certificate', hindiName: 'बिहार स्थायी निवास प्रमाण पत्र', required: true, category: 'identity', description: 'Proof of Bihar residency.' },
      { id: 'intermediate_cert', name: 'Intermediate (10+2) / ITI / Polytechnic Certificate', hindiName: 'इंटरमीडिएट (12वीं) या आईटीआई/पॉलिटेक्निक प्रमाण पत्र', required: true, category: 'education', description: 'Educational proof.' },
      { id: 'caste_cert', name: 'Caste Certificate (for Women, SC/ST, EBC sub-schemes)', hindiName: 'जाति प्रमाण पत्र', required: false, category: 'caste', description: 'For category-specific quota.' },
      { id: 'current_acc', name: 'Personal/Enterprise Current Account Passbook & Cancelled Cheque', hindiName: 'बैंक चालू खाता एवं रद्द चेक', required: true, category: 'bank', description: 'For direct DBT installment credit.' }
    ],
    channelPartnerTypes: ['SCA', 'PSB'],
    applicationPathway: 'Apply 100% online during open application windows on the official Bihar Udyami Portal (udyami.bihar.gov.in). Selection made via randomized computer lottery system.',
    officialSourceUrl: 'https://udyami.bihar.gov.in/',
    gazetteNotificationRef: 'GoB/Industries/MMUY-Revised/2023-2026',
    lastVerifiedDate: '2026-02-18',
    isDemoData: false
  },
  {
    id: 'tg-tpride-dalit',
    code: 'TG-TPRIDE-33',
    name: 'Telangana - T-PRIDE (Telangana Program for Rapid Incubation of Dalit Entrepreneurs)',
    hindiName: 'तेलंगाना - टी-प्राइड (दलित उद्यमी संवर्धन कार्यक्रम)',
    issuingAgency: 'Govt of Telangana',
    agencyFullName: 'Department of Industries & Commerce, Government of Telangana',
    schemeType: 'subsidy_grant',
    description: 'Special targeted industrial incentive program in Telangana for SC and ST entrepreneurs. Offers 35% investment subsidy on fixed capital (up to ₹75 Lakhs), additional 10% for women entrepreneurs, 100% stamp duty reimbursement, power cost subsidies, and VAT/SGST reimbursement.',
    hindiDescription: 'तेलंगाना के एससी एवं एसटी उद्यमियों के लिए 35% पूंजीगत सब्सिडी (अधिकतम ₹75 लाख), महिला उद्यमियों को 10% अतिरिक्त सब्सिडी और 100% स्टांप शुल्क छूट।',
    keyBenefits: [
      '35% investment subsidy on fixed capital investment in plant and machinery (up to ₹75 Lakhs)',
      'Additional 10% subsidy for women SC/ST entrepreneurs (total 45% capital subsidy)',
      '100% reimbursement of stamp duty and transfer duty paid on purchase of land/sheds',
      'Power tariff subsidy of ₹1.50 per unit for 5 years from date of commercial production',
      'Reimbursement of 100% Net SGST for micro and small enterprises for 5 years'
    ],
    hindiKeyBenefits: [
      'संयंत्र और मशीनरी पर 35% पूंजी सब्सिडी (अधिकतम ₹75 लाख)',
      'महिला एससी/एसटी उद्यमियों के लिए 10% अतिरिक्त सब्सिडी (कुल 45%)',
      'भूमि और शेड खरीद पर 100% स्टांप शुल्क वापसी',
      'बिजली बिलों पर ₹1.50 प्रति यूनिट की छूट'
    ],
    targetBeneficiaries: [
      'Scheduled Caste (SC) and Scheduled Tribe (ST) Entrepreneurs in Telangana',
      'SC/ST Women Enterprise Founders and Cooperatives'
    ],
    jurisdictionLevel: 'state',
    applicableState: 'Telangana',
    applicableDistricts: ['All'],
    isOpenToAllCategories: false,
    coverageBadge: 'Telangana SC/ST Priority (Up to 45% Capital Subsidy)',
    subsidyType: 'capital_subsidy',
    eligibility: {
      allowedCategories: ['SC', 'ST'],
      maxAnnualFamilyIncome: null,
      incomeCeilingNotes: 'No income ceiling; investment subsidy applies to micro, small, and medium manufacturing units.',
      minAge: 18,
      maxAge: 65,
      allowedPurposes: ['start_business', 'large_project', 'expand_business', 'equipment_purchase'],
      minProjectCost: 200000,
      maxProjectCost: 20000000,
      maxFinancingPercentage: 90,
      promoterContributionMinPct: 10,
      genderPreference: 'all',
      specialTargetGroups: ['Telangana SC/ST Founders', 'Dalit Women Entrepreneurs']
    },
    financialTerms: {
      minLoanAmount: 200000,
      maxLoanAmount: 18000000,
      interestRateStandard: 7.5,
      interestRateConcessionalWomen: 7.0,
      rebateOnPromptRepaymentPct: 1.0,
      maxMoratoriumMonths: 12,
      maxTenureYears: 8,
      subsidyDetails: '35% to 45% capital investment subsidy up to ₹75 Lakhs released directly to bank account.'
    },
    requiredDocuments: [
      { id: 'tg_caste', name: 'Telangana SC/ST Caste Certificate', hindiName: 'तेलंगाना एससी/एसटी प्रमाण पत्र', required: true, category: 'caste', description: 'Issued by competent Tehsildar via MeeSeva.' },
      { id: 'tg_tsipass', name: 'TS-iPASS Industrial Clearance Approval', hindiName: 'टीएस-आईपास औद्योगिक स्वीकृति', required: true, category: 'project', description: 'Single window clearance.' },
      { id: 'dpr_project', name: 'Bank Loan Sanction & Machinery Invoices', hindiName: 'बैंक स्वीकृति एवं मशीनरी इनवॉइस', required: true, category: 'bank', description: 'Proof of commercial investment.' }
    ],
    channelPartnerTypes: ['SCA', 'PSB', 'RRB'],
    applicationPathway: 'Apply online through TS-iPASS Portal (ipass.telangana.gov.in) under T-PRIDE incentive claims.',
    officialSourceUrl: 'https://industries.telangana.gov.in/',
    gazetteNotificationRef: 'GoTG/Ind-Comm/T-PRIDE/2023-26',
    lastVerifiedDate: '2026-02-15',
    isDemoData: false
  },
  {
    id: 'ap-sunna-vaddi',
    code: 'AP-SV-34',
    name: 'Andhra Pradesh - YSR Sunna Vaddi (Zero Interest SHG Loans)',
    hindiName: 'आंध्र प्रदेश - वाईएसआर सुन्ना वड्डी (शून्य ब्याज ऋण योजना)',
    issuingAgency: 'Govt of Andhra Pradesh',
    agencyFullName: 'SERP & MEPMA, Government of Andhra Pradesh',
    schemeType: 'women_empowerment',
    description: 'Provides 100% interest subvention (0% effective interest) on bank loans up to ₹3,00,000 for rural and urban women Self-Help Groups (SHGs) across all mandals, towns, and municipalities of Andhra Pradesh to promote micro-enterprises, dairy, and handlooms.',
    hindiDescription: 'आंध्र प्रदेश की महिला स्वयं सहायता समूहों (एसएचजी) के लिए ₹3 लाख तक के बैंक ऋण पर शत-प्रतिशत ब्याज सबवेंशन (0% प्रभावी ब्याज दर)।',
    keyBenefits: [
      'Complete 100% interest reimbursement by State Government on bank loans up to ₹3,00,000',
      'Borrower women pay 0% net interest on prompt repayment',
      'Benefits over 80 lakh women across rural and urban Self-Help Groups in Andhra Pradesh',
      'No collateral required; credit linkage directly through public and regional rural banks',
      'Reimbursed interest deposited directly into SHG bank accounts annually via DBT'
    ],
    hindiKeyBenefits: [
      '₹3 लाख तक के ऋण पर 0% ब्याज दर (पूरा ब्याज राज्य सरकार द्वारा वहन)',
      'ग्रामीण एवं शहरी सभी महिला स्वयं सहायता समूहों के लिए उपलब्ध',
      'किसी संपत्ति गारंटी की आवश्यकता नहीं',
      'डीबीटी के माध्यम से सीधे समूह के बैंक खाते में ब्याज राशि का भुगतान'
    ],
    targetBeneficiaries: [
      'Rural & Urban Women SHGs in Andhra Pradesh (DWCRA Members)',
      'Women Micro-Entrepreneurs in Andhra Pradesh across all communities'
    ],
    jurisdictionLevel: 'state',
    applicableState: 'Andhra Pradesh',
    applicableDistricts: ['All'],
    isOpenToAllCategories: true,
    coverageBadge: 'Andhra Pradesh Women Open Scheme (0% Zero Interest Loans)',
    subsidyType: 'interest_subvention',
    eligibility: {
      allowedCategories: ['ALL', 'General', 'SC', 'ST', 'OBC', 'Minority', 'General_EWS'],
      maxAnnualFamilyIncome: null,
      incomeCeilingNotes: 'Member of an active registered SHG in Andhra Pradesh.',
      minAge: 18,
      maxAge: 60,
      allowedPurposes: ['start_business', 'micro_project', 'expand_business'],
      minProjectCost: 20000,
      maxProjectCost: 300000,
      maxFinancingPercentage: 100,
      promoterContributionMinPct: 0,
      genderPreference: 'female_only',
      specialTargetGroups: ['AP Women SHGs', 'DWCRA Groups']
    },
    financialTerms: {
      minLoanAmount: 20000,
      maxLoanAmount: 300000,
      interestRateStandard: 0.0,
      interestRateConcessionalWomen: 0.0,
      rebateOnPromptRepaymentPct: 7.0,
      maxMoratoriumMonths: 3,
      maxTenureYears: 3,
      subsidyDetails: '100% interest subvention paid directly to bank account via DBT upon prompt monthly EMI payments.'
    },
    requiredDocuments: [
      { id: 'ap_shg_passbook', name: 'AP SHG Passbook & DWCRA Registration', hindiName: 'डीडब्ल्यूसीआरए (DWCRA) समूह पासबुक', required: true, category: 'bank', description: 'Proof of active SHG membership.' },
      { id: 'aadhaar_id', name: 'Aadhaar Card', hindiName: 'आधार कार्ड', required: true, category: 'identity', description: 'Aadhaar identification.' },
      { id: 'bank_statement', name: 'Bank Loan Account Statement', hindiName: 'बैंक ऋण खाता विवरण', required: true, category: 'bank', description: 'Showing regular EMI repayment history.' }
    ],
    channelPartnerTypes: ['PSB', 'RRB'],
    applicationPathway: 'Facilitated automatically by the Village/Ward Secretariat (Grama/Ward Sachivalayam) and SERP/MEPMA community coordinators.',
    officialSourceUrl: 'https://navasakam.ap.gov.in/',
    gazetteNotificationRef: 'GoAP/SERP/SunnaVaddi/2023-26',
    lastVerifiedDate: '2026-02-14',
    isDemoData: false
  },
  {
    id: 'mp-udyam-kranti',
    code: 'MP-MMUKY-35',
    name: 'Madhya Pradesh - Mukhyamantri Udyam Kranti Yojana',
    hindiName: 'मध्य प्रदेश - मुख्यमंत्री उद्यम क्रांति योजना',
    issuingAgency: 'Govt of Madhya Pradesh',
    agencyFullName: 'Department of Micro, Small & Medium Enterprises, Government of Madhya Pradesh',
    schemeType: 'subsidy_grant',
    description: 'Open to all 12th pass resident youth of Madhya Pradesh. Provides bank loans up to ₹50 Lakhs for manufacturing units and up to ₹25 Lakhs for service/retail enterprises, along with a 3% annual interest subsidy for 7 years and 100% state credit guarantee coverage.',
    hindiDescription: 'मध्य प्रदेश के 12वीं पास युवाओं के लिए विनिर्माण (₹50 लाख तक) एवं सेवा/व्यापार (₹25 लाख तक) हेतु 3% वार्षिक ब्याज अनुदान एवं 100% राज्य क्रेडिट गारंटी कवरेज।',
    keyBenefits: [
      'Manufacturing projects: bank loans from ₹1 Lakh up to ₹50 Lakhs',
      'Service and Retail projects: bank loans from ₹1 Lakh up to ₹25 Lakhs',
      '3% interest subsidy per annum for up to 7 years paid directly to borrower account',
      '100% bank loan guarantee covered under state credit guarantee (no private collateral required)',
      'Open to all categories of resident youth across all 55 districts of MP'
    ],
    hindiKeyBenefits: [
      'विनिर्माण इकाइयों के लिए ₹50 लाख और सेवा/खुदरा व्यापार हेतु ₹25 लाख तक का ऋण',
      '7 वर्षों तक 3% वार्षिक ब्याज अनुदान (सब्सिडी)',
      'बैंक ऋण पर 100% सरकारी क्रेडिट गारंटी (बिना गारंटी ऋण)',
      'मध्य प्रदेश के सभी 55 जिलों के युवाओं के लिए खुला'
    ],
    targetBeneficiaries: [
      'Educated Unemployed Youth (12th Pass) of Madhya Pradesh',
      'Open to all social categories across all districts and towns of MP'
    ],
    jurisdictionLevel: 'state',
    applicableState: 'Madhya Pradesh',
    applicableDistricts: ['All'],
    isOpenToAllCategories: true,
    coverageBadge: 'Madhya Pradesh Youth Open Scheme (Up to ₹50L with 3% Subsidy)',
    subsidyType: 'interest_subvention',
    eligibility: {
      allowedCategories: ['ALL', 'General', 'SC', 'ST', 'OBC', 'EBC', 'DNT', 'Minority', 'General_EWS'],
      maxAnnualFamilyIncome: 1200000,
      incomeCeilingNotes: 'Annual family income under ₹12.00 Lakhs.',
      minAge: 18,
      maxAge: 40,
      allowedPurposes: ['start_business', 'large_project', 'working_capital', 'equipment_purchase'],
      minProjectCost: 100000,
      maxProjectCost: 5000000,
      maxFinancingPercentage: 90,
      promoterContributionMinPct: 10,
      genderPreference: 'all',
      specialTargetGroups: ['MP Resident Youth', 'Educated Entrepreneurs']
    },
    financialTerms: {
      minLoanAmount: 100000,
      maxLoanAmount: 5000000,
      interestRateStandard: 6.0,
      interestRateConcessionalWomen: 5.5,
      rebateOnPromptRepaymentPct: 3.0,
      maxMoratoriumMonths: 12,
      maxTenureYears: 7,
      subsidyDetails: '3% interest subsidy paid directly to loan account quarterly + state guarantee fee reimbursement.'
    },
    requiredDocuments: [
      { id: 'mp_domicile', name: 'Madhya Pradesh Domicile Certificate', hindiName: 'मध्य प्रदेश मूल निवासी प्रमाण पत्र', required: true, category: 'identity', description: 'Proof of MP residency.' },
      { id: 'twelfth_cert', name: '12th Standard (Higher Secondary) Pass Certificate', hindiName: '12वीं कक्षा उत्तीर्ण अंकतालिका', required: true, category: 'education', description: 'Educational qualification.' },
      { id: 'project_report', name: 'Detailed Project Report (DPR)', hindiName: 'विस्तृत परियोजना रिपोर्ट', required: true, category: 'project', description: 'Machinery and budget details.' }
    ],
    channelPartnerTypes: ['PSB', 'RRB'],
    applicationPathway: 'Apply online on the MP SAMAST Portal (samast.mponline.gov.in). Applications are routed digitally to designated bank branches.',
    officialSourceUrl: 'https://samast.mponline.gov.in/',
    gazetteNotificationRef: 'GoMP/MSME/MMUKY/2023-26',
    lastVerifiedDate: '2026-02-15',
    isDemoData: false
  },
  {
    id: 'delhi-dsfdc-transport',
    code: 'DELHI-DSFDC-36',
    name: 'Delhi - DSFDC Commercial Vehicle & Micro-Enterprise Scheme',
    hindiName: 'दिल्ली - डीएसएफडीसी वाणिज्यिक वाहन एवं स्वरोजगार योजना',
    issuingAgency: 'Govt of NCT of Delhi',
    agencyFullName: 'Delhi SC/ST/OBC/Minorities/Handicapped Financial & Development Corporation, Govt. of NCT of Delhi',
    schemeType: 'micro_credit',
    description: 'Provides concessional loans up to ₹10 Lakhs for purchasing eco-friendly commercial vehicles (E-rickshaw, commercial light trucks, delivery cabs) and setting up micro-business units for marginalized youth residing in the National Capital Territory of Delhi.',
    hindiDescription: 'राष्ट्रीय राजधानी क्षेत्र दिल्ली के अनुसूचित जाति, जनजाति, ओबीसी, दिव्यांग एवं अल्पसंख्यक युवाओं के लिए ई-रिक्शा, वाणिज्यिक वाहन एवं लघु व्यापार हेतु ₹10 लाख तक का रियायती ऋण।',
    keyBenefits: [
      'Concessional vehicle and enterprise loans up to ₹10 Lakhs',
      'Low interest rates: 4% to 6% per annum',
      'Special incentive and charging subsidy for battery-operated electric commercial vehicles (EVs)',
      'Promoter contribution only 5% to 10%',
      'Direct doorstep processing across all 11 districts of NCT of Delhi'
    ],
    hindiKeyBenefits: [
      'ई-रिक्शा, वाणिज्यिक वाहन एवं लघु व्यापार हेतु ₹10 लाख तक का ऋण',
      '4% से 6% प्रति वर्ष की कम ब्याज दर',
      'इलेक्ट्रिक वाहनों (EV) पर विशेष प्रोत्साहन',
      'दिल्ली के सभी 11 जिलों में उपलब्ध'
    ],
    targetBeneficiaries: [
      'Marginalized Residents of NCT Delhi (SC, ST, OBC, Minorities, Divyangjan)',
      'Commercial Drivers, Small Logistics Operators, Petty Shopkeepers in Delhi'
    ],
    jurisdictionLevel: 'state',
    applicableState: 'Delhi',
    applicableDistricts: ['All'],
    isOpenToAllCategories: false,
    coverageBadge: 'NCT Delhi Commercial Transport & Micro Loan (4%–6%)',
    subsidyType: 'concessional_loan',
    eligibility: {
      allowedCategories: ['SC', 'ST', 'OBC', 'Minority', 'Divyangjan', 'SafaiKaramchari'],
      maxAnnualFamilyIncome: 300000,
      incomeCeilingNotes: 'Family annual income under ₹3.00 Lakhs for NCT of Delhi.',
      minAge: 18,
      maxAge: 55,
      allowedPurposes: ['start_business', 'transport_green', 'micro_project', 'equipment_purchase'],
      minProjectCost: 50000,
      maxProjectCost: 1000000,
      maxFinancingPercentage: 90,
      promoterContributionMinPct: 10,
      genderPreference: 'all',
      specialTargetGroups: ['Delhi Drivers', 'Urban Delivery Entrepreneurs']
    },
    financialTerms: {
      minLoanAmount: 50000,
      maxLoanAmount: 900000,
      interestRateStandard: 6.0,
      interestRateConcessionalWomen: 4.0,
      rebateOnPromptRepaymentPct: 1.0,
      maxMoratoriumMonths: 3,
      maxTenureYears: 5,
      subsidyDetails: 'Concessional interest loan with Delhi EV subsidy convergence.'
    },
    requiredDocuments: [
      { id: 'delhi_voter', name: 'Delhi Voter ID / Ration Card (3 Years Resident)', hindiName: 'दिल्ली मतदाता पहचान पत्र / राशन कार्ड', required: true, category: 'identity', description: 'Proof of Delhi residency.' },
      { id: 'driving_license', name: 'Commercial Driving License (for transport vehicles)', hindiName: 'वाणिज्यिक ड्राइविंग लाइसेंस', required: false, category: 'identity', description: 'For transport schemes.' },
      { id: 'caste_income', name: 'Caste & Income Certificates', hindiName: 'जाति एवं आय प्रमाण पत्र', required: true, category: 'caste', description: 'Issued by SDM / Revenue Dept of Delhi.' }
    ],
    channelPartnerTypes: ['SCA', 'PSB'],
    applicationPathway: 'Apply online via the e-District Delhi Portal (edistrict.delhigovt.nic.in) or visit the DSFDC Head Office at Ambedkar Bhawan, Sector 16, Rohini, Delhi.',
    officialSourceUrl: 'https://dsfdc.delhi.gov.in/',
    gazetteNotificationRef: 'GNCTD/DSFDC/Guidelines/2023-26',
    lastVerifiedDate: '2026-02-14',
    isDemoData: false
  }
];

export const VERIFIED_SCHEMES: SchemeDefinition[] = [
  ...BASE_VERIFIED_SCHEMES,
  ...ADDITIONAL_SCHEMES,
  ...MASSIVE_SCHEMES
];
