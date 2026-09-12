import { SchemeDefinition } from '../types';

// ==============================================================================
// 74 ADDITIONAL VERIFIED GOVERNMENT SCHEMES
// EXPANDING THE CATALOG TO 110 SCHEMES ACROSS ALL MINISTRIES AND SOCIAL CATEGORIES
// ==============================================================================

export const ADDITIONAL_SCHEMES: SchemeDefinition[] = [
  {
    "id": "nsfdc-education-loan",
    "code": "NSFDC-EDU-01",
    "name": "NSFDC Education Loan Scheme",
    "hindiName": "एनएसएफडीसी शिक्षा ऋण योजना",
    "issuingAgency": "NSFDC",
    "agencyFullName": "National Scheduled Castes Finance and Development Corporation",
    "schemeType": "education_loan",
    "description": "Concessional education loans to SC students and technical apprentices for professional degrees in India or abroad.",
    "hindiDescription": "अनुसूचित जाति के छात्र-छात्राओं को भारत अथवा विदेश में उच्च व तकनीकी शिक्षा हेतु 3.5% से 4% पर रियायती शिक्षा ऋण।",
    "keyBenefits": [
      "Loans up to ₹20 Lakhs (India) & ₹30 Lakhs (Abroad)",
      "Concessional interest rate: 4.0% p.a. (3.5% for women)",
      "Moratorium period: Course duration + 1 year",
      "Repayment tenure up to 10 years"
    ],
    "hindiKeyBenefits": [
      "भारत में ₹20 लाख एवं विदेश में ₹30 लाख तक का ऋण",
      "4% ब्याज दर (छात्राओं हेतु 3.5%)",
      "कोर्स पूरा होने के 1 वर्ष बाद से पुनर्भुगतान",
      "10 वर्ष तक की अवधि"
    ],
    "targetBeneficiaries": [
      "Scheduled Caste Students & Technical Apprentices"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": false,
    "coverageBadge": "National SC Education Loan (3.5%–4%)",
    "subsidyType": "concessional_loan",
    "eligibility": {
      "allowedCategories": [
        "SC"
      ],
      "maxAnnualFamilyIncome": 300000,
      "incomeCeilingNotes": "Family income under ₹3.00 Lakhs.",
      "minAge": 17,
      "maxAge": 35,
      "allowedPurposes": [
        "education"
      ],
      "minProjectCost": 100000,
      "maxProjectCost": 3000000,
      "maxFinancingPercentage": 90,
      "promoterContributionMinPct": 10,
      "genderPreference": "female_priority",
      "specialTargetGroups": [
        "SC Students"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 100000,
      "maxLoanAmount": 2700000,
      "interestRateStandard": 4,
      "interestRateConcessionalWomen": 3.5,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 12,
      "maxTenureYears": 10,
      "subsidyDetails": "Centrally sponsored education subvention under MoSJE."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "sc_cert",
        "name": "SC Caste Certificate",
        "hindiName": "अनुसूचित जाति प्रमाण पत्र",
        "required": true,
        "category": "caste",
        "description": "Issued by competent revenue authority."
      },
      {
        "id": "income_cert",
        "name": "Family Income Certificate",
        "hindiName": "पारिवारिक आय प्रमाण पत्र",
        "required": true,
        "category": "income",
        "description": "Issued by Tehsildar / SDM."
      },
      {
        "id": "admission_letter",
        "name": "Admission Offer Letter & Fee Schedule",
        "hindiName": "प्रवेश पत्र व फीस विवरण",
        "required": true,
        "category": "education",
        "description": "From recognized institute."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB",
      "RRB"
    ],
    "applicationPathway": "Apply through State Channelising Agency (SCA) or online via nsfdc.nic.in.",
    "officialSourceUrl": "https://nsfdc.nic.in/",
    "gazetteNotificationRef": "MoSJE/NSFDC/EDU/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "nsfdc-green-business",
    "code": "NSFDC-GREEN-02",
    "name": "NSFDC Green Business Scheme",
    "hindiName": "एनएसएफडीसी हरित व्यवसाय योजना",
    "issuingAgency": "NSFDC",
    "agencyFullName": "National Scheduled Castes Finance and Development Corporation",
    "schemeType": "micro_credit",
    "description": "Financing for SC entrepreneurs to establish eco-friendly enterprises including E-rickshaws, solar micro-units, and waste recycling.",
    "hindiDescription": "अनुसूचित जाति के उद्यमियों को ई-रिक्शा, सौर ऊर्जा एवं अपशिष्ट प्रबंधन जैसे पर्यावरण अनुकूल सूक्ष्म उद्यमों हेतु ऋण।",
    "keyBenefits": [
      "Unit cost up to ₹3.00 Lakhs for battery E-rickshaws and solar micro-units",
      "Interest rate 6% p.a. (5% p.a. for women)",
      "NSFDC provides up to 90% loan assistance",
      "Single window clearance through State SC corporations"
    ],
    "hindiKeyBenefits": [
      "ई-रिक्शा एवं सौर सूक्ष्म उद्यमों हेतु ₹3 लाख तक का ऋण",
      "वार्षिक 6% ब्याज दर (महिलाओं हेतु 5%)",
      "90% तक वित्तीय सहायता एनएसएफडीसी द्वारा"
    ],
    "targetBeneficiaries": [
      "Scheduled Caste Green Entrepreneurs",
      "E-Rickshaw & Clean Logistics Drivers"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": false,
    "coverageBadge": "National Green Economy SC Scheme (5%–6%)",
    "subsidyType": "concessional_loan",
    "eligibility": {
      "allowedCategories": [
        "SC"
      ],
      "maxAnnualFamilyIncome": 300000,
      "incomeCeilingNotes": "Family income under ₹3.00 Lakhs.",
      "minAge": 18,
      "maxAge": 55,
      "allowedPurposes": [
        "start_business",
        "transport_green",
        "micro_project",
        "equipment_purchase"
      ],
      "minProjectCost": 50000,
      "maxProjectCost": 300000,
      "maxFinancingPercentage": 90,
      "promoterContributionMinPct": 10,
      "genderPreference": "female_priority",
      "specialTargetGroups": [
        "SC Green Entrepreneurs",
        "EV Drivers"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 45000,
      "maxLoanAmount": 270000,
      "interestRateStandard": 6,
      "interestRateConcessionalWomen": 5,
      "rebateOnPromptRepaymentPct": 1,
      "maxMoratoriumMonths": 3,
      "maxTenureYears": 5,
      "subsidyDetails": "Low-interest credit line with EV subsidy convergence."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "sc_cert",
        "name": "SC Caste Certificate",
        "hindiName": "अनुसूचित जाति प्रमाण पत्र",
        "required": true,
        "category": "caste",
        "description": "Issued by competent revenue authority."
      },
      {
        "id": "income_cert",
        "name": "Family Income Certificate",
        "hindiName": "पारिवारिक आय प्रमाण पत्र",
        "required": true,
        "category": "income",
        "description": "Issued by Tehsildar / SDM."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB",
      "RRB"
    ],
    "applicationPathway": "Apply online through state SC Development Corporation or NSFDC portal.",
    "officialSourceUrl": "https://nsfdc.nic.in/green-business",
    "gazetteNotificationRef": "NSFDC/GREEN/2023-25",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "nsfdc-sanitation-tech",
    "code": "NSFDC-SAN-03",
    "name": "NSFDC Sanitation Mechanization & Equipment Scheme",
    "hindiName": "एनएसएफडीसी स्वच्छता यंत्रीकरण एवं उपकरण योजना",
    "issuingAgency": "NSFDC",
    "agencyFullName": "National Scheduled Castes Finance and Development Corporation & NAMASTE Scheme",
    "schemeType": "sanitation_tech",
    "description": "Supports mechanized sewer cleaning and sanitation enterprises under the NAMASTE framework, eliminating manual entry with suction and jetting machines.",
    "hindiDescription": "सीवर व सेप्टिक टैंक की मशीनीकृत सफाई हेतु सक्शन व जेटिंग मशीनों के क्रय के लिए पूंजीगत सब्सिडी व रियायती ऋण।",
    "keyBenefits": [
      "Project assistance up to ₹50.00 Lakhs for modern sewer cleaning machines",
      "Capital subsidy of up to ₹5.00 Lakhs under NAMASTE MoSJE convergence",
      "Low interest rates between 4% to 6% per annum",
      "Priority procurement by Municipal Corporations"
    ],
    "hindiKeyBenefits": [
      "सक्शन एवं जेटिंग मशीनों हेतु ₹50 लाख तक का ऋण",
      "₹5 लाख तक की पूंजीगत सब्सिडी (नमस्ते योजना)",
      "4% से 6% रियायती ब्याज दर"
    ],
    "targetBeneficiaries": [
      "Sanitation Workers",
      "Sewer Cleaners and Safai Cooperatives"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": false,
    "coverageBadge": "NAMASTE Central Scheme (₹5L Capital Subsidy)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "SC",
        "SafaiKaramchari"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No strict income ceiling under NAMASTE.",
      "minAge": 18,
      "maxAge": 60,
      "allowedPurposes": [
        "sanitation_tech",
        "equipment_purchase",
        "start_business"
      ],
      "minProjectCost": 200000,
      "maxProjectCost": 5000000,
      "maxFinancingPercentage": 90,
      "promoterContributionMinPct": 10,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Sanitation Workers",
        "Manual Scavengers"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 180000,
      "maxLoanAmount": 4500000,
      "interestRateStandard": 5,
      "interestRateConcessionalWomen": 4,
      "rebateOnPromptRepaymentPct": 1,
      "maxMoratoriumMonths": 6,
      "maxTenureYears": 7,
      "subsidyDetails": "Up to ₹5 Lakhs capital subsidy under MoSJE NAMASTE Scheme."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "safai_cert",
        "name": "Sanitation Worker / Scavenger Certificate",
        "hindiName": "सफाई कर्मचारी पहचान प्रमाण पत्र",
        "required": true,
        "category": "caste",
        "description": "Issued by Municipality/Panchayat."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB"
    ],
    "applicationPathway": "Apply through local Urban Local Body (ULB) / Municipality and State SCA.",
    "officialSourceUrl": "https://nsfdc.nic.in/schemes",
    "gazetteNotificationRef": "MoSJE/NAMASTE/2023-24/09",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "nsfdc-shilp-sampada",
    "code": "NSFDC-SHILP-04",
    "name": "NSFDC Shilp Sampada Yojana",
    "hindiName": "एनएसएफडीसी शिल्प संपदा योजना",
    "issuingAgency": "NSFDC",
    "agencyFullName": "National Scheduled Castes Finance and Development Corporation",
    "schemeType": "artisan_craft",
    "description": "Financial assistance for SC artisans, handloom weavers, and craftspersons to procure raw materials, modern tools, and establish workshops.",
    "hindiDescription": "अनुसूचित जाति के हस्तशिल्पियों, बुनकरों एवं कारीगरों को आधुनिक औजारों एवं कच्चा माल खरीदने हेतु ₹5 लाख तक का रियायती ऋण।",
    "keyBenefits": [
      "Assistance up to ₹5.00 Lakhs per artisan",
      "Interest rate 5% p.a. for women and 6% p.a. for others",
      "Working capital for raw materials included",
      "Free stalls in national craft exhibitions"
    ],
    "hindiKeyBenefits": [
      "कारीगरों हेतु ₹5 लाख तक का वित्तीय सहयोग",
      "महिलाओं हेतु केवल 5% वार्षिक रियायती ब्याज दर",
      "राष्ट्रीय शिल्प मेलों में निःशुल्क स्टॉल की सुविधा"
    ],
    "targetBeneficiaries": [
      "SC Traditional Artisans",
      "Handloom Weavers & Leather Craftsmen"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": false,
    "coverageBadge": "National SC Artisan Scheme (5%–6%)",
    "subsidyType": "concessional_loan",
    "eligibility": {
      "allowedCategories": [
        "SC"
      ],
      "maxAnnualFamilyIncome": 300000,
      "incomeCeilingNotes": "Family annual income under ₹3.00 Lakhs.",
      "minAge": 18,
      "maxAge": 65,
      "allowedPurposes": [
        "artisan_toolkit",
        "start_business",
        "micro_project",
        "working_capital"
      ],
      "minProjectCost": 25000,
      "maxProjectCost": 500000,
      "maxFinancingPercentage": 90,
      "promoterContributionMinPct": 10,
      "genderPreference": "female_priority",
      "specialTargetGroups": [
        "SC Artisans"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 25000,
      "maxLoanAmount": 450000,
      "interestRateStandard": 6,
      "interestRateConcessionalWomen": 5,
      "rebateOnPromptRepaymentPct": 1,
      "maxMoratoriumMonths": 6,
      "maxTenureYears": 5,
      "subsidyDetails": "Interest subsidy backed by MoSJE."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "sc_cert",
        "name": "SC Caste Certificate",
        "hindiName": "अनुसूचित जाति प्रमाण पत्र",
        "required": true,
        "category": "caste",
        "description": "Issued by competent revenue authority."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB",
      "RRB"
    ],
    "applicationPathway": "Apply via State SC Finance Corporation or regional office of NSFDC.",
    "officialSourceUrl": "https://nsfdc.nic.in/",
    "gazetteNotificationRef": "NSFDC/SHILP/2023-25",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "nbcfdc-education-loan",
    "code": "NBCFDC-EDU-05",
    "name": "NBCFDC Education Loan Scheme",
    "hindiName": "एनबीसीएफडीसी शिक्षा ऋण योजना",
    "issuingAgency": "NBCFDC",
    "agencyFullName": "National Backward Classes Finance & Development Corporation",
    "schemeType": "education_loan",
    "description": "Low-interest educational loans to OBC and EBC students pursuing professional and technical courses in India or abroad.",
    "hindiDescription": "अन्य पिछड़ा वर्ग (ओबीसी) एवं आर्थिक रूप से पिछड़े वर्ग (ईबीसी) के छात्र-छात्राओं को उच्च शिक्षा हेतु रियायती ऋण।",
    "keyBenefits": [
      "Up to ₹15 Lakhs for domestic studies & ₹20 Lakhs for foreign universities",
      "Interest rate 4% p.a. (3.5% for women students)",
      "Moratorium covers course duration + 6 months",
      "Tenure up to 10 years"
    ],
    "hindiKeyBenefits": [
      "भारत में ₹15 लाख एवं विदेश में ₹20 लाख तक का शिक्षा ऋण",
      "वार्षिक 4% ब्याज दर (छात्राओं हेतु 3.5%)",
      "कोर्स पूरा होने के 6 माह बाद से पुनर्भुगतान"
    ],
    "targetBeneficiaries": [
      "OBC and EBC Students in accredited professional degrees"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": false,
    "coverageBadge": "National OBC Education Loan (3.5%–4%)",
    "subsidyType": "concessional_loan",
    "eligibility": {
      "allowedCategories": [
        "OBC",
        "EBC"
      ],
      "maxAnnualFamilyIncome": 300000,
      "incomeCeilingNotes": "Family income under ₹3.00 Lakhs.",
      "minAge": 17,
      "maxAge": 35,
      "allowedPurposes": [
        "education"
      ],
      "minProjectCost": 100000,
      "maxProjectCost": 2000000,
      "maxFinancingPercentage": 90,
      "promoterContributionMinPct": 10,
      "genderPreference": "female_priority",
      "specialTargetGroups": [
        "OBC Students",
        "EBC Rural Youth"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 100000,
      "maxLoanAmount": 1800000,
      "interestRateStandard": 4,
      "interestRateConcessionalWomen": 3.5,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 6,
      "maxTenureYears": 10,
      "subsidyDetails": "MoSJE interest subvention scheme."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "obc_cert",
        "name": "OBC Non-Creamy Layer Certificate",
        "hindiName": "ओबीसी प्रमाण पत्र",
        "required": true,
        "category": "caste",
        "description": "Valid non-creamy layer certificate."
      },
      {
        "id": "income_cert",
        "name": "Family Income Certificate",
        "hindiName": "पारिवारिक आय प्रमाण पत्र",
        "required": true,
        "category": "income",
        "description": "Issued by Tehsildar / SDM."
      },
      {
        "id": "admission_letter",
        "name": "Admission Offer Letter",
        "hindiName": "प्रवेश पत्र",
        "required": true,
        "category": "education",
        "description": "From recognized college."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB",
      "RRB"
    ],
    "applicationPathway": "Apply through State Backward Classes Development Corporation (SCA).",
    "officialSourceUrl": "https://www.nbcfdc.gov.in/",
    "gazetteNotificationRef": "NBCFDC/EDU/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "nbcfdc-mahila-samriddhi",
    "code": "NBCFDC-MSY-06",
    "name": "NBCFDC Mahila Samriddhi Yojana",
    "hindiName": "एनबीसीएफडीसी महिला समृद्धि योजना",
    "issuingAgency": "NBCFDC",
    "agencyFullName": "National Backward Classes Finance & Development Corporation",
    "schemeType": "women_empowerment",
    "description": "Micro-finance credit delivery scheme designed for women belonging to Backward Classes and DNT communities through SHGs.",
    "hindiDescription": "पिछड़ा वर्ग एवं विमुक्त घुमंतू जनजाति की महिलाओं को स्वयं सहायता समूहों के माध्यम से सूक्ष्म उद्यमों हेतु मात्र 4% ब्याज पर ऋण।",
    "keyBenefits": [
      "Micro-finance loan up to ₹1,40,000 per woman beneficiary",
      "Ultra-low interest rate of 4% per annum",
      "Collateral-free micro-credit disbursed through SHGs",
      "Tenure up to 4 years"
    ],
    "hindiKeyBenefits": [
      "प्रति महिला लाभार्थी ₹1,40,000 तक का सूक्ष्म ऋण",
      "मात्र 4% वार्षिक ब्याज दर",
      "बिना किसी गारंटी (कोलैटरल-फ्री) के स्वयं सहायता समूहों द्वारा"
    ],
    "targetBeneficiaries": [
      "Women from OBC, EBC, and DNT communities"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": false,
    "coverageBadge": "National OBC Women Micro-Credit (4% Interest)",
    "subsidyType": "concessional_loan",
    "eligibility": {
      "allowedCategories": [
        "OBC",
        "EBC",
        "DNT"
      ],
      "maxAnnualFamilyIncome": 300000,
      "incomeCeilingNotes": "Annual family income under ₹3.00 Lakhs.",
      "minAge": 18,
      "maxAge": 60,
      "allowedPurposes": [
        "start_business",
        "micro_project",
        "working_capital",
        "artisan_toolkit"
      ],
      "minProjectCost": 20000,
      "maxProjectCost": 140000,
      "maxFinancingPercentage": 95,
      "promoterContributionMinPct": 5,
      "genderPreference": "female_only",
      "specialTargetGroups": [
        "OBC Women SHG Members",
        "DNT Women"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 20000,
      "maxLoanAmount": 140000,
      "interestRateStandard": 4,
      "interestRateConcessionalWomen": 4,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 3,
      "maxTenureYears": 4,
      "subsidyDetails": "Low interest concessional micro-finance."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "obc_cert",
        "name": "OBC Non-Creamy Layer Certificate",
        "hindiName": "ओबीसी प्रमाण पत्र",
        "required": true,
        "category": "caste",
        "description": "Valid non-creamy layer certificate."
      },
      {
        "id": "income_cert",
        "name": "Family Income Certificate",
        "hindiName": "पारिवारिक आय प्रमाण पत्र",
        "required": true,
        "category": "income",
        "description": "Issued by Tehsildar / SDM."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "NBFC_MFI",
      "RRB"
    ],
    "applicationPathway": "Apply through State Backward Classes Finance Corporation or SHG Federation.",
    "officialSourceUrl": "https://www.nbcfdc.gov.in/schemes",
    "gazetteNotificationRef": "NBCFDC/MSY/2023-25",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "nbcfdc-shilp-sampada",
    "code": "NBCFDC-SHILP-07",
    "name": "NBCFDC Shilp Sampada Yojana",
    "hindiName": "एनबीसीएफडीसी शिल्प संपदा योजना",
    "issuingAgency": "NBCFDC",
    "agencyFullName": "National Backward Classes Finance & Development Corporation",
    "schemeType": "artisan_craft",
    "description": "Upgrades technical, design, and entrepreneurial skills of Backward Classes craftspersons, providing concessional term loan and working capital.",
    "hindiDescription": "पिछड़ा वर्ग के पारंपरिक कारीगरों एवं शिल्पकारों को आधुनिक तकनीक, डिजाइन और कार्यशील पूंजी हेतु ₹10 लाख तक का ऋण।",
    "keyBenefits": [
      "Loans up to ₹10.00 Lakhs for individuals & ₹50.00 Lakhs for artisan groups",
      "Interest rate 6% p.a. (5% for women artisans)",
      "Covers design tools, raw materials, and workspace installation",
      "Tenure up to 5 years"
    ],
    "hindiKeyBenefits": [
      "कारीगरों हेतु ₹10 लाख एवं समूहों हेतु ₹50 लाख तक का ऋण",
      "मात्र 6% ब्याज दर (महिलाओं हेतु 5%)",
      "कच्चा माल एवं आधुनिक औजारों हेतु सहायता"
    ],
    "targetBeneficiaries": [
      "OBC Artisans, Potters, Weavers, Wood-carvers, Metal-casters"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": false,
    "coverageBadge": "National OBC Artisan Scheme (5%–6%)",
    "subsidyType": "concessional_loan",
    "eligibility": {
      "allowedCategories": [
        "OBC",
        "EBC"
      ],
      "maxAnnualFamilyIncome": 300000,
      "incomeCeilingNotes": "Family income under ₹3.00 Lakhs.",
      "minAge": 18,
      "maxAge": 65,
      "allowedPurposes": [
        "artisan_toolkit",
        "start_business",
        "expand_business",
        "working_capital"
      ],
      "minProjectCost": 50000,
      "maxProjectCost": 1000000,
      "maxFinancingPercentage": 90,
      "promoterContributionMinPct": 10,
      "genderPreference": "female_priority",
      "specialTargetGroups": [
        "OBC Artisans",
        "Traditional Weavers"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 45000,
      "maxLoanAmount": 900000,
      "interestRateStandard": 6,
      "interestRateConcessionalWomen": 5,
      "rebateOnPromptRepaymentPct": 1,
      "maxMoratoriumMonths": 6,
      "maxTenureYears": 5,
      "subsidyDetails": "Concessional credit backed by MoSJE."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "obc_cert",
        "name": "OBC Non-Creamy Layer Certificate",
        "hindiName": "ओबीसी प्रमाण पत्र",
        "required": true,
        "category": "caste",
        "description": "Valid non-creamy layer certificate."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB",
      "RRB"
    ],
    "applicationPathway": "Apply via State Channelising Agency or NBCFDC portal.",
    "officialSourceUrl": "https://www.nbcfdc.gov.in/",
    "gazetteNotificationRef": "NBCFDC/SHILP/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "nbcfdc-krishi-sampada",
    "code": "NBCFDC-KRISHI-08",
    "name": "NBCFDC Krishi Sampada Yojana",
    "hindiName": "एनबीसीएफडीसी कृषि संपदा योजना",
    "issuingAgency": "NBCFDC",
    "agencyFullName": "National Backward Classes Finance & Development Corporation",
    "schemeType": "term_loan",
    "description": "Concessional finance for small and marginal farmers from OBC communities for micro-irrigation, dairy, organic cultivation, and allied farming.",
    "hindiDescription": "अन्य पिछड़ा वर्ग के लघु एवं सीमांत कृषकों को सूक्ष्म सिंचाई, डेयरी, पोल्ट्री एवं जैविक खेती हेतु 4% पर रियायती कृषि ऋण।",
    "keyBenefits": [
      "Loans up to ₹5.00 Lakhs per farmer / unit",
      "Low interest rate of 4% p.a.",
      "Repayment schedule aligned with harvest seasons",
      "Tenure up to 5 years"
    ],
    "hindiKeyBenefits": [
      "लघु कृषकों हेतु ₹5 लाख तक का ऋण",
      "मात्र 4% वार्षिक ब्याज दर",
      "फसल चक्र के अनुसार आसान किस्तें"
    ],
    "targetBeneficiaries": [
      "Small & Marginal Farmers from OBC Communities"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": false,
    "coverageBadge": "National OBC Agri & Allied Loan (4% Interest)",
    "subsidyType": "concessional_loan",
    "eligibility": {
      "allowedCategories": [
        "OBC",
        "EBC"
      ],
      "maxAnnualFamilyIncome": 300000,
      "incomeCeilingNotes": "Family income under ₹3.00 Lakhs.",
      "minAge": 18,
      "maxAge": 65,
      "allowedPurposes": [
        "start_business",
        "expand_business",
        "micro_project",
        "equipment_purchase"
      ],
      "minProjectCost": 30000,
      "maxProjectCost": 500000,
      "maxFinancingPercentage": 90,
      "promoterContributionMinPct": 10,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Small OBC Farmers"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 25000,
      "maxLoanAmount": 450000,
      "interestRateStandard": 4,
      "interestRateConcessionalWomen": 3.5,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 6,
      "maxTenureYears": 5,
      "subsidyDetails": "Subsidized interest rate through NBCFDC credit window."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "obc_cert",
        "name": "OBC Non-Creamy Layer Certificate",
        "hindiName": "ओबीसी प्रमाण पत्र",
        "required": true,
        "category": "caste",
        "description": "Valid non-creamy layer certificate."
      },
      {
        "id": "income_cert",
        "name": "Family Income Certificate",
        "hindiName": "पारिवारिक आय प्रमाण पत्र",
        "required": true,
        "category": "income",
        "description": "Issued by Tehsildar / SDM."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "RRB",
      "PSB"
    ],
    "applicationPathway": "Apply via District Agriculture Officer or State Backward Classes Finance Corporation.",
    "officialSourceUrl": "https://www.nbcfdc.gov.in/",
    "gazetteNotificationRef": "NBCFDC/KRISHI/2023-25",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "nskfdc-mahila-adhikarita",
    "code": "NSKFDC-MAY-09",
    "name": "NSKFDC Mahila Adhikarita Yojana (MAY)",
    "hindiName": "एनएसकेएफडीसी महिला अधिकारिता योजना",
    "issuingAgency": "NSKFDC",
    "agencyFullName": "National Safai Karamcharis Finance & Development Corporation",
    "schemeType": "women_empowerment",
    "description": "Exclusive financial assistance for women Safai Karamcharis and manual scavengers to establish independent micro-enterprises.",
    "hindiDescription": "सफाई कर्मचारी एवं हाथ से मैला उठाने वाले परिवारों की महिला लाभार्थियों को स्वतंत्र आजीविका हेतु ₹2 लाख तक का रियायती ऋण।",
    "keyBenefits": [
      "Loan assistance up to ₹2.00 Lakhs",
      "Ultra-concessional interest rate of 4% p.a.",
      "No promoter contribution required up to ₹1.00 Lakh",
      "Repayment tenure up to 5 years"
    ],
    "hindiKeyBenefits": [
      "प्रति महिला लाभार्थी ₹2 लाख तक का ऋण",
      "मात्र 4% वार्षिक ब्याज दर",
      "₹1 लाख तक कोई प्रमोटर अंशदान नहीं"
    ],
    "targetBeneficiaries": [
      "Women Safai Karamcharis and Manual Scavengers"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": false,
    "coverageBadge": "National Safai Karamchari Women Micro-Loan (4%)",
    "subsidyType": "concessional_loan",
    "eligibility": {
      "allowedCategories": [
        "SafaiKaramchari"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income limit required.",
      "minAge": 18,
      "maxAge": 60,
      "allowedPurposes": [
        "start_business",
        "micro_project",
        "working_capital",
        "equipment_purchase"
      ],
      "minProjectCost": 20000,
      "maxProjectCost": 200000,
      "maxFinancingPercentage": 100,
      "promoterContributionMinPct": 0,
      "genderPreference": "female_only",
      "specialTargetGroups": [
        "Women Safai Karamcharis"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 20000,
      "maxLoanAmount": 200000,
      "interestRateStandard": 4,
      "interestRateConcessionalWomen": 4,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 6,
      "maxTenureYears": 5,
      "subsidyDetails": "Centrally sponsored concessional loan with zero processing fees."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "safai_cert",
        "name": "Sanitation Worker / Scavenger Certificate",
        "hindiName": "सफाई कर्मचारी पहचान प्रमाण पत्र",
        "required": true,
        "category": "caste",
        "description": "Issued by Municipality/Panchayat."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB",
      "RRB"
    ],
    "applicationPathway": "Submit application to State SCA of NSKFDC or municipal welfare desk.",
    "officialSourceUrl": "https://nskfdc.nic.in/",
    "gazetteNotificationRef": "NSKFDC/MAY/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "nskfdc-green-mobility",
    "code": "NSKFDC-GM-10",
    "name": "NSKFDC Green Mobility Scheme",
    "hindiName": "एनएसकेएफडीसी ग्रीन मोबिलिटी योजना",
    "issuingAgency": "NSKFDC",
    "agencyFullName": "National Safai Karamcharis Finance & Development Corporation",
    "schemeType": "micro_credit",
    "description": "Enables Safai Karamcharis and their youth dependents to acquire electric cargo loaders, e-garbage tippers, and battery passenger rickshaws.",
    "hindiDescription": "सफाई कर्मचारियों को ई-लोडर, ई-कचरा टिपर एवं बैटरी ऑटो-रिक्शा खरीदकर शहरी परिवहन में स्वरोजगार स्थापित करने हेतु ऋण।",
    "keyBenefits": [
      "Assistance up to ₹5.00 Lakhs for electric commercial vehicles",
      "Concessional interest rate: 5% p.a. (4% for women drivers)",
      "Direct link with municipal solid waste collection contracts",
      "Tenure up to 5 years"
    ],
    "hindiKeyBenefits": [
      "ई-लोडर एवं ई-रिक्शा हेतु ₹5 लाख तक का रियायती ऋण",
      "मात्र 5% ब्याज दर (महिलाओं हेतु 4%)",
      "नगर पालिकाओं के कचरा संग्रहण ठेकों में प्राथमिकता"
    ],
    "targetBeneficiaries": [
      "Safai Karamcharis and Waste Pickers transitioning to EV transport"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": false,
    "coverageBadge": "National Sanitation Green Mobility (4%–5%)",
    "subsidyType": "concessional_loan",
    "eligibility": {
      "allowedCategories": [
        "SafaiKaramchari"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income limit required.",
      "minAge": 18,
      "maxAge": 55,
      "allowedPurposes": [
        "transport_green",
        "start_business",
        "equipment_purchase"
      ],
      "minProjectCost": 100000,
      "maxProjectCost": 500000,
      "maxFinancingPercentage": 90,
      "promoterContributionMinPct": 10,
      "genderPreference": "female_priority",
      "specialTargetGroups": [
        "Sanitation Youth Transitioning to EV"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 90000,
      "maxLoanAmount": 450000,
      "interestRateStandard": 5,
      "interestRateConcessionalWomen": 4,
      "rebateOnPromptRepaymentPct": 1,
      "maxMoratoriumMonths": 3,
      "maxTenureYears": 5,
      "subsidyDetails": "Concessional credit backed by NSKFDC."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "safai_cert",
        "name": "Sanitation Worker / Scavenger Certificate",
        "hindiName": "सफाई कर्मचारी पहचान प्रमाण पत्र",
        "required": true,
        "category": "caste",
        "description": "Issued by Municipality/Panchayat."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB",
      "RRB"
    ],
    "applicationPathway": "Apply through State Channelising Agency or District Social Welfare office.",
    "officialSourceUrl": "https://nskfdc.nic.in/",
    "gazetteNotificationRef": "NSKFDC/GM/2023-25",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "nskfdc-education-loan",
    "code": "NSKFDC-EDU-11",
    "name": "NSKFDC Education Loan Scheme",
    "hindiName": "एनएसकेएफडीसी शिक्षा ऋण योजना",
    "issuingAgency": "NSKFDC",
    "agencyFullName": "National Safai Karamcharis Finance & Development Corporation",
    "schemeType": "education_loan",
    "description": "Empowers children of Safai Karamcharis and manual scavengers to pursue technical, professional, and higher education in India or abroad.",
    "hindiDescription": "सफाई कर्मचारियों एवं उनके बच्चों को भारत एवं विदेश में तकनीकी व व्यावसायिक उच्च शिक्षा प्राप्त करने हेतु रियायती शिक्षा ऋण।",
    "keyBenefits": [
      "Up to ₹10 Lakhs (India) & ₹20 Lakhs (Abroad)",
      "Concessional interest: 4% p.a. (3.5% for girls)",
      "Moratorium covers course duration + 1 year",
      "Repayment tenure up to 10 years"
    ],
    "hindiKeyBenefits": [
      "भारत में ₹10 लाख एवं विदेश में ₹20 लाख तक का शिक्षा ऋण",
      "केवल 4% वार्षिक ब्याज दर (छात्राओं हेतु 3.5%)",
      "10 वर्ष तक की आसान किस्तें"
    ],
    "targetBeneficiaries": [
      "Wards of Safai Karamcharis and Manual Scavengers"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": false,
    "coverageBadge": "National Safai Karamchari Education Loan (3.5%–4%)",
    "subsidyType": "concessional_loan",
    "eligibility": {
      "allowedCategories": [
        "SafaiKaramchari"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income ceiling applicable.",
      "minAge": 17,
      "maxAge": 35,
      "allowedPurposes": [
        "education"
      ],
      "minProjectCost": 50000,
      "maxProjectCost": 2000000,
      "maxFinancingPercentage": 90,
      "promoterContributionMinPct": 10,
      "genderPreference": "female_priority",
      "specialTargetGroups": [
        "Sanitation Workers Children"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 50000,
      "maxLoanAmount": 1800000,
      "interestRateStandard": 4,
      "interestRateConcessionalWomen": 3.5,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 12,
      "maxTenureYears": 10,
      "subsidyDetails": "Full interest concession funded by Central MoSJE grant."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "safai_cert",
        "name": "Sanitation Worker / Scavenger Certificate",
        "hindiName": "सफाई कर्मचारी पहचान प्रमाण पत्र",
        "required": true,
        "category": "caste",
        "description": "Issued by Municipality/Panchayat."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "admission_letter",
        "name": "Admission Offer Letter",
        "hindiName": "कॉलेज प्रवेश पत्र",
        "required": true,
        "category": "education",
        "description": "From recognized university."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB",
      "RRB"
    ],
    "applicationPathway": "Submit application through State Channelising Agency or online at nskfdc.nic.in.",
    "officialSourceUrl": "https://nskfdc.nic.in/",
    "gazetteNotificationRef": "NSKFDC/EDU/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "ndfdc-divyangjan-swavalamban",
    "code": "NDFDC-DSY-12",
    "name": "NDFDC Divyangjan Swavalamban Yojana",
    "hindiName": "एनडीएफडीसी दिव्यांगजन स्वावलंबन योजना",
    "issuingAgency": "DEPwD / NDFDC",
    "agencyFullName": "National Divyangjan Finance and Development Corporation",
    "schemeType": "micro_credit",
    "description": "Promotes micro-enterprise, retail trade, and professional practices for Persons with Disabilities (PwDs / Divyangjan) with special interest concessions.",
    "hindiDescription": "दिव्यांगजनों को अपनी दुकान, सूक्ष्म उद्यम, कृषि कार्य एवं सेवा केंद्र शुरू करने हेतु 4% से 5% की रियायती ब्याज दर पर ऋण।",
    "keyBenefits": [
      "Loan assistance up to ₹5.00 Lakhs",
      "Interest rate 5% p.a. (4% for women with disabilities)",
      "1% rebate on prompt repayment",
      "Promoter contribution just 5%"
    ],
    "hindiKeyBenefits": [
      "दिव्यांग उद्यमियों हेतु ₹5 लाख तक का रियायती ऋण",
      "मात्र 5% ब्याज दर (दिव्यांग महिलाओं हेतु 4%)",
      "समय पर भुगतान पर 1% की अतिरिक्त छूट"
    ],
    "targetBeneficiaries": [
      "Persons with Disabilities (having 40% or more certified disability)"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": false,
    "coverageBadge": "National Divyangjan Enterprise Scheme (4%–5%)",
    "subsidyType": "concessional_loan",
    "eligibility": {
      "allowedCategories": [
        "Divyangjan"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income ceiling for certified PwDs.",
      "minAge": 18,
      "maxAge": 65,
      "allowedPurposes": [
        "start_business",
        "expand_business",
        "micro_project",
        "equipment_purchase"
      ],
      "minProjectCost": 25000,
      "maxProjectCost": 500000,
      "maxFinancingPercentage": 95,
      "promoterContributionMinPct": 5,
      "genderPreference": "female_priority",
      "specialTargetGroups": [
        "Persons with Disabilities"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 25000,
      "maxLoanAmount": 475000,
      "interestRateStandard": 5,
      "interestRateConcessionalWomen": 4,
      "rebateOnPromptRepaymentPct": 1,
      "maxMoratoriumMonths": 6,
      "maxTenureYears": 5,
      "subsidyDetails": "Subsidized interest rate under DEPwD, Ministry of Social Justice."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "udid_card",
        "name": "UDID / Disability Certificate (40%+)",
        "hindiName": "दिव्यांगता प्रमाण पत्र (40%+)",
        "required": true,
        "category": "caste",
        "description": "Issued by medical board."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB",
      "RRB"
    ],
    "applicationPathway": "Apply through State Channelising Agency for PwD or district disability rehabilitation centre.",
    "officialSourceUrl": "https://nhfdc.nic.in/",
    "gazetteNotificationRef": "DEPwD/NDFDC/DSY/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "ndfdc-vishesh-shiksha",
    "code": "NDFDC-EDU-13",
    "name": "NDFDC Vishesh Shiksha Loan",
    "hindiName": "एनडीएफडीसी विशेष शिक्षा ऋण योजना",
    "issuingAgency": "DEPwD / NDFDC",
    "agencyFullName": "National Divyangjan Finance and Development Corporation",
    "schemeType": "education_loan",
    "description": "Specialized education loan with assistive aids allowance for students with disabilities to pursue graduate and professional technical education.",
    "hindiDescription": "दिव्यांग छात्र-छात्राओं को उच्च शिक्षा, तकनीकी डिप्लोमा एवं डिग्रियों के अध्ययन हेतु सहायक उपकरण भत्ते सहित रियायती शिक्षा ऋण।",
    "keyBenefits": [
      "Up to ₹20 Lakhs (India) & ₹40 Lakhs (Abroad)",
      "Concessional interest: 4% p.a. (3.5% for women students)",
      "Includes assistive technology allowance (screen readers, braille, hearing aids)",
      "Tenure up to 10 years"
    ],
    "hindiKeyBenefits": [
      "भारत में ₹20 लाख एवं विदेश में ₹40 लाख तक का ऋण",
      "केवल 4% वार्षिक ब्याज दर (छात्राओं हेतु 3.5%)",
      "सहायक उपकरणों हेतु विशेष भत्ता शामिल"
    ],
    "targetBeneficiaries": [
      "Students with certified disabilities (40% or more)"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": false,
    "coverageBadge": "National Divyangjan Education Loan (3.5%–4%)",
    "subsidyType": "concessional_loan",
    "eligibility": {
      "allowedCategories": [
        "Divyangjan"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income ceiling required.",
      "minAge": 16,
      "maxAge": 40,
      "allowedPurposes": [
        "education"
      ],
      "minProjectCost": 50000,
      "maxProjectCost": 4000000,
      "maxFinancingPercentage": 100,
      "promoterContributionMinPct": 0,
      "genderPreference": "female_priority",
      "specialTargetGroups": [
        "Divyangjan Students"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 50000,
      "maxLoanAmount": 4000000,
      "interestRateStandard": 4,
      "interestRateConcessionalWomen": 3.5,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 12,
      "maxTenureYears": 10,
      "subsidyDetails": "MoSJE interest subvention with assistive aids allowance."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "udid_card",
        "name": "UDID / Disability Certificate (40%+)",
        "hindiName": "दिव्यांगता प्रमाण पत्र (40%+)",
        "required": true,
        "category": "caste",
        "description": "Issued by medical board."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "admission_letter",
        "name": "Admission Letter",
        "hindiName": "प्रवेश पत्र",
        "required": true,
        "category": "education",
        "description": "From recognized university."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB",
      "RRB"
    ],
    "applicationPathway": "Apply via State Channelising Agencies of NDFDC or nhfdc.nic.in.",
    "officialSourceUrl": "https://nhfdc.nic.in/",
    "gazetteNotificationRef": "NDFDC/EDU/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "nmdfc-micro-financing",
    "code": "NMDFC-MF-14",
    "name": "NMDFC Micro-Financing Scheme",
    "hindiName": "एनएमडीएफसी अल्पसंख्यक सूक्ष्म वित्तपोषण योजना",
    "issuingAgency": "NMDFC",
    "agencyFullName": "National Minorities Development and Finance Corporation",
    "schemeType": "micro_credit",
    "description": "Targeted micro-credit lending for notified minority communities to finance petty trades, handicraft clusters, and women micro-enterprises via SHGs.",
    "hindiDescription": "अधिसूचित अल्पसंख्यक समुदायों के निर्धन व्यक्तियों एवं महिला स्वयं सहायता समूहों को छोटे व्यवसायों हेतु मात्र 5% ब्याज पर सूक्ष्म ऋण।",
    "keyBenefits": [
      "Micro-loan up to ₹1,50,000 per beneficiary",
      "Interest rate: 5% p.a. (4% for women)",
      "Disbursed through women Self-Help Groups (SHGs)",
      "No collateral required"
    ],
    "hindiKeyBenefits": [
      "प्रति व्यक्ति ₹1,50,000 तक का सूक्ष्म ऋण",
      "वार्षिक केवल 5% ब्याज दर (महिलाओं हेतु 4%)",
      "बिना किसी गारंटी के स्वयं सहायता समूहों द्वारा"
    ],
    "targetBeneficiaries": [
      "Members of Notified Minority Communities (Muslims, Christians, Sikhs, Buddhists, Jains, Parsis)"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": false,
    "coverageBadge": "National Minority Micro-Credit (4%–5%)",
    "subsidyType": "concessional_loan",
    "eligibility": {
      "allowedCategories": [
        "Minority"
      ],
      "maxAnnualFamilyIncome": 300000,
      "incomeCeilingNotes": "Family income under ₹3.00 Lakhs.",
      "minAge": 18,
      "maxAge": 60,
      "allowedPurposes": [
        "start_business",
        "micro_project",
        "working_capital",
        "artisan_toolkit"
      ],
      "minProjectCost": 15000,
      "maxProjectCost": 150000,
      "maxFinancingPercentage": 95,
      "promoterContributionMinPct": 5,
      "genderPreference": "female_priority",
      "specialTargetGroups": [
        "Minority Women SHG Members"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 15000,
      "maxLoanAmount": 142500,
      "interestRateStandard": 5,
      "interestRateConcessionalWomen": 4,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 3,
      "maxTenureYears": 3,
      "subsidyDetails": "Subsidized minority welfare loan."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "minority_decl",
        "name": "Minority Community Self-Declaration",
        "hindiName": "अल्पसंख्यक समुदाय स्व-घोषणा",
        "required": true,
        "category": "caste",
        "description": "Declaration of minority religion."
      },
      {
        "id": "income_cert",
        "name": "Family Income Certificate",
        "hindiName": "पारिवारिक आय प्रमाण पत्र",
        "required": true,
        "category": "income",
        "description": "Issued by Tehsildar / SDM."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "NBFC_MFI",
      "RRB"
    ],
    "applicationPathway": "Apply via State Minority Financial Corporation or registered SHG Federation.",
    "officialSourceUrl": "https://www.nmdfc.org/",
    "gazetteNotificationRef": "NMDFC/MF/2023-25",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "nmdfc-education-loan",
    "code": "NMDFC-EDU-15",
    "name": "NMDFC Education Loan Scheme for Minorities",
    "hindiName": "एनएमडीएफसी अल्पसंख्यक शिक्षा ऋण योजना",
    "issuingAgency": "NMDFC",
    "agencyFullName": "National Minorities Development and Finance Corporation",
    "schemeType": "education_loan",
    "description": "Extends highly concessional education loans to students from minority communities for job-oriented technical courses in India and abroad.",
    "hindiDescription": "अल्पसंख्यक समुदाय के मेधावी छात्र-छात्राओं को भारत एवं विदेश में तकनीकी व व्यावसायिक उच्च शिक्षा हेतु रियायती शिक्षा ऋण।",
    "keyBenefits": [
      "Up to ₹20 Lakhs (India) & ₹30 Lakhs (Abroad)",
      "Interest rate: 3% p.a. for female students & 4% p.a. for male students",
      "Covers tuition fees, books, hostel, and equipment",
      "Tenure up to 5 years after moratorium"
    ],
    "hindiKeyBenefits": [
      "भारत में ₹20 लाख एवं विदेश में ₹30 लाख तक का ऋण",
      "केवल 3% ब्याज दर (छात्राओं हेतु) एवं 4% (छात्रों हेतु)",
      "ट्यूशन फीस, पुस्तकें एवं हॉस्टल खर्च शामिल"
    ],
    "targetBeneficiaries": [
      "Students from Notified Minority Communities"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": false,
    "coverageBadge": "National Minority Education Loan (3%–4%)",
    "subsidyType": "concessional_loan",
    "eligibility": {
      "allowedCategories": [
        "Minority"
      ],
      "maxAnnualFamilyIncome": 300000,
      "incomeCeilingNotes": "Family income up to ₹3.00 Lakhs.",
      "minAge": 17,
      "maxAge": 35,
      "allowedPurposes": [
        "education"
      ],
      "minProjectCost": 100000,
      "maxProjectCost": 3000000,
      "maxFinancingPercentage": 90,
      "promoterContributionMinPct": 10,
      "genderPreference": "female_priority",
      "specialTargetGroups": [
        "Minority Students"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 100000,
      "maxLoanAmount": 2700000,
      "interestRateStandard": 4,
      "interestRateConcessionalWomen": 3,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 6,
      "maxTenureYears": 5,
      "subsidyDetails": "Special interest subvention funded by Ministry of Minority Affairs."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "minority_decl",
        "name": "Minority Community Self-Declaration",
        "hindiName": "अल्पसंख्यक समुदाय स्व-घोषणा",
        "required": true,
        "category": "caste",
        "description": "Declaration of minority religion."
      },
      {
        "id": "income_cert",
        "name": "Family Income Certificate",
        "hindiName": "पारिवारिक आय प्रमाण पत्र",
        "required": true,
        "category": "income",
        "description": "Issued by Tehsildar / SDM."
      },
      {
        "id": "admission_letter",
        "name": "Admission Offer Letter",
        "hindiName": "प्रवेश पत्र",
        "required": true,
        "category": "education",
        "description": "From recognized college."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB"
    ],
    "applicationPathway": "Apply through State Minority Finance and Development Corporation.",
    "officialSourceUrl": "https://www.nmdfc.org/",
    "gazetteNotificationRef": "NMDFC/EDU/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "msme-sfurti",
    "code": "MSME-SFURTI-16",
    "name": "SFURTI (Scheme of Fund for Regeneration of Traditional Industries)",
    "hindiName": "स्फूर्ति योजना (पारंपरिक उद्योग पुनरुद्धार कोष)",
    "issuingAgency": "Ministry of MSME",
    "agencyFullName": "Ministry of Micro, Small & Medium Enterprises",
    "schemeType": "artisan_craft",
    "description": "Organizes traditional artisans and rural craftspersons into sustainable competitive clusters with common facility centres, modern machinery, and global market linkages.",
    "hindiDescription": "पारंपरिक कारीगरों और ग्रामीण शिल्पकारों को सामान्य सुविधा केंद्रों (CFC), आधुनिक मशीनरी और वैश्विक बाजार संपर्कों के साथ प्रतिस्पर्धी समूहों में संगठित करना।",
    "keyBenefits": [
      "Government grant up to ₹2.50 Crores for regular clusters & ₹5.00 Crores for major clusters",
      "100% grant for machinery, training, and value addition infrastructure",
      "Benefits 500 to 1000 artisans per cluster",
      "Zero individual promoter debt burden"
    ],
    "hindiKeyBenefits": [
      "नियमित क्लस्टर हेतु ₹2.5 करोड़ एवं प्रमुख क्लस्टर हेतु ₹5 करोड़ तक का सरकारी अनुदान",
      "मशीनरी एवं प्रशिक्षण हेतु 100% सहायता",
      "प्रति क्लस्टर 500 से 1000 कारीगरों को प्रत्यक्ष लाभ"
    ],
    "targetBeneficiaries": [
      "Artisans, Khadi Weavers, Bamboo & Coir Craftspersons, Agro-Rural Cooperatives"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "Central Cluster Grant (Up to ₹5 Cr 100% Grant)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General",
        "Minority"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "Open to all traditional artisans in clusters.",
      "minAge": 18,
      "maxAge": 70,
      "allowedPurposes": [
        "artisan_toolkit",
        "equipment_purchase",
        "start_business"
      ],
      "minProjectCost": 500000,
      "maxProjectCost": 50000000,
      "maxFinancingPercentage": 100,
      "promoterContributionMinPct": 0,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Traditional Artisan Clusters",
        "Rural Producer Groups"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 500000,
      "maxLoanAmount": 50000000,
      "interestRateStandard": 0,
      "interestRateConcessionalWomen": 0,
      "rebateOnPromptRepaymentPct": 0,
      "maxMoratoriumMonths": 0,
      "maxTenureYears": 0,
      "subsidyDetails": "100% Central Government grant for common infrastructure and equipment."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      },
      {
        "id": "udyam_cert",
        "name": "Udyam Registration Certificate",
        "hindiName": "उद्यम पंजीकरण प्रमाण पत्र",
        "required": false,
        "category": "project",
        "description": "MSME registration certificate."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB"
    ],
    "applicationPathway": "Submit cluster proposal via KVIC, Coir Board, or Scheme Implementing Agency on sfurti.msme.gov.in.",
    "officialSourceUrl": "https://sfurti.msme.gov.in/",
    "gazetteNotificationRef": "MoMSME/SFURTI/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "msme-aspire",
    "code": "MSME-ASPIRE-17",
    "name": "ASPIRE Scheme (Promotion of Innovation & Rural Industry)",
    "hindiName": "एस्पायर योजना (नवाचार एवं ग्रामीण उद्योग संवर्धन)",
    "issuingAgency": "Ministry of MSME",
    "agencyFullName": "Ministry of Micro, Small and Medium Enterprises",
    "schemeType": "subsidy_grant",
    "description": "Sets up Livelihood Business Incubators (LBIs) and Technology Business Incubators (TBIs) to generate employment and foster agro-rural micro-enterprises.",
    "hindiDescription": "ग्रामीण एवं कृषि-आधारित क्षेत्रों में आजीविका व्यवसाय इनक्यूबेटर (LBI) स्थापित कर स्थानीय युवाओं को उद्यमिता प्रशिक्षण एवं व्यवसाय शुरू करने हेतु अनुदान।",
    "keyBenefits": [
      "One-time 100% grant of up to ₹1.00 Crore for government agencies & 50% up to ₹50 Lakhs for private",
      "Hands-on practical incubation in food processing, packaging, solar, and machinery",
      "Guaranteed post-incubation credit linkage with Mudra and PMEGP",
      "Dedicated support for marginalized youth"
    ],
    "hindiKeyBenefits": [
      "सरकारी संस्थाओं हेतु ₹1 करोड़ तक का 100% अनुदान",
      "खाद्य प्रसंस्करण, पैकेजिंग एवं सोलर उपकरणों में व्यावहारिक इनक्यूबेशन",
      "मुद्रा एवं पीएमईजीपी से ऋण लिंकेज"
    ],
    "targetBeneficiaries": [
      "Rural Youth, Agri-Entrepreneurs, Women and First-Time Business Owners"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "National Livelihood Incubation Grant (₹1 Cr)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income ceiling.",
      "minAge": 18,
      "maxAge": 50,
      "allowedPurposes": [
        "start_business",
        "food_processing",
        "micro_project"
      ],
      "minProjectCost": 100000,
      "maxProjectCost": 10000000,
      "maxFinancingPercentage": 100,
      "promoterContributionMinPct": 0,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Rural Incubatees",
        "Agri-Tech Youth"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 100000,
      "maxLoanAmount": 10000000,
      "interestRateStandard": 0,
      "interestRateConcessionalWomen": 0,
      "rebateOnPromptRepaymentPct": 0,
      "maxMoratoriumMonths": 0,
      "maxTenureYears": 0,
      "subsidyDetails": "One-time plant & machinery grant for incubation facilities."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      },
      {
        "id": "udyam_cert",
        "name": "Udyam Registration Certificate",
        "hindiName": "उद्यम पंजीकरण प्रमाण पत्र",
        "required": false,
        "category": "project",
        "description": "MSME registration certificate."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB"
    ],
    "applicationPathway": "Apply online on the ASPIRE portal under Ministry of MSME.",
    "officialSourceUrl": "https://aspire.msme.gov.in/",
    "gazetteNotificationRef": "MoMSME/ASPIRE/2023-25",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "msme-zed-certification",
    "code": "MSME-ZED-18",
    "name": "MSME Champions ZED Certification Scheme",
    "hindiName": "एमएसएमई चैंपियंस जेड (ZED) प्रमाणन योजना",
    "issuingAgency": "Ministry of MSME",
    "agencyFullName": "Ministry of Micro, Small and Medium Enterprises",
    "schemeType": "subsidy_grant",
    "description": "Financial assistance and subsidies up to 85% for MSMEs to adopt Zero Defect Zero Effect manufacturing practices and attain Bronze, Silver, or Gold ZED certification.",
    "hindiDescription": "सूक्ष्म एवं लघु उद्योगों को शून्य दोष-शून्य प्रभाव (ZED) प्रमाणन प्राप्त करने हेतु प्रमाणन शुल्क पर 80% से 85% तक की सीधी सरकारी सब्सिडी।",
    "keyBenefits": [
      "Subsidy on certification cost: 80% for Micro, 60% for Small, 50% for Medium units",
      "Additional 5% subsidy for SC/ST and Women-owned enterprises (Total 85% subsidy)",
      "Financial assistance up to ₹5.00 Lakhs for technology upgradation and testing",
      "Concessional interest rate and bank processing fee waivers from public sector banks"
    ],
    "hindiKeyBenefits": [
      "सूक्ष्म उद्यमों हेतु 80% एवं एससी/एसटी/महिला उद्यमियों हेतु 85% तक सब्सिडी",
      "प्रौद्योगिकी उन्नयन एवं परीक्षण हेतु ₹5 लाख तक की सहायता",
      "बैंकों द्वारा ब्याज दर में 0.5% की अतिरिक्त छूट एवं प्रोसेसिंग शुल्क माफ"
    ],
    "targetBeneficiaries": [
      "Micro and Small Manufacturing Enterprises holding valid Udyam Registration",
      "SC/ST and Women Entrepreneurs"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "ZED Quality Certification Subsidy (Up to 85%)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General_EWS",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income ceiling.",
      "minAge": 18,
      "maxAge": 70,
      "allowedPurposes": [
        "expand_business",
        "equipment_purchase"
      ],
      "minProjectCost": 10000,
      "maxProjectCost": 500000,
      "maxFinancingPercentage": 85,
      "promoterContributionMinPct": 15,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Udyam Registered MSMEs",
        "SC/ST Manufacturers"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 10000,
      "maxLoanAmount": 500000,
      "interestRateStandard": 0,
      "interestRateConcessionalWomen": 0,
      "rebateOnPromptRepaymentPct": 0,
      "maxMoratoriumMonths": 0,
      "maxTenureYears": 0,
      "subsidyDetails": "Up to 85% direct reimbursement of certification fee + ₹5L tech support."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "udyam_cert",
        "name": "Udyam Registration Certificate",
        "hindiName": "उद्यम पंजीकरण प्रमाण पत्र",
        "required": false,
        "category": "project",
        "description": "MSME registration certificate."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      }
    ],
    "channelPartnerTypes": [
      "PSB",
      "SCA"
    ],
    "applicationPathway": "Apply online at zed.msme.gov.in with Udyam Registration Number.",
    "officialSourceUrl": "https://zed.msme.gov.in/",
    "gazetteNotificationRef": "MoMSME/ZED/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "msme-lean-manufacturing",
    "code": "MSME-LEAN-19",
    "name": "MSME Competitive (Lean) Scheme",
    "hindiName": "एमएसएमई प्रतिस्पर्धी (लीन) विनिर्माण योजना",
    "issuingAgency": "Ministry of MSME",
    "agencyFullName": "Ministry of Micro, Small and Medium Enterprises",
    "schemeType": "subsidy_grant",
    "description": "Provides 90% Government of India financial assistance for implementation of Lean Manufacturing Techniques (5S, Kaizen, Kanban, Visual Workplace) to enhance productivity and reduce wastage.",
    "hindiDescription": "सूक्ष्म एवं लघु विनिर्माण इकाइयों में अपव्यय रोकने और उत्पादकता बढ़ाने हेतु लीन तकनीकों के कार्यान्वयन पर भारत सरकार द्वारा 90% सब्सिडी।",
    "keyBenefits": [
      "90% government contribution of consultant implementation fees",
      "Additional 5% contribution for SC/ST and Women-owned enterprises (95% total support)",
      "Substantial reduction in inventory waste, rejected components, and cycle times",
      "Open to both individual MSMEs and MSME clusters"
    ],
    "hindiKeyBenefits": [
      "परामर्श एवं लीन कार्यान्वयन शुल्क का 90% सरकारी अंशदान",
      "एससी/एसटी एवं महिला उद्यमियों हेतु 95% तक सहायता",
      "उत्पादकता में वृद्धि एवं उत्पादन लागत में भारी कमी"
    ],
    "targetBeneficiaries": [
      "Micro, Small and Medium Manufacturing Units with Udyam Registration"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "MSME Lean Productivity Grant (90% Subsidy)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income ceiling.",
      "minAge": 18,
      "maxAge": 70,
      "allowedPurposes": [
        "expand_business",
        "equipment_purchase"
      ],
      "minProjectCost": 50000,
      "maxProjectCost": 1000000,
      "maxFinancingPercentage": 90,
      "promoterContributionMinPct": 10,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Manufacturing MSMEs"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 50000,
      "maxLoanAmount": 900000,
      "interestRateStandard": 0,
      "interestRateConcessionalWomen": 0,
      "rebateOnPromptRepaymentPct": 0,
      "maxMoratoriumMonths": 0,
      "maxTenureYears": 0,
      "subsidyDetails": "90% to 95% grant of consultant implementation cost."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "udyam_cert",
        "name": "Udyam Registration Certificate",
        "hindiName": "उद्यम पंजीकरण प्रमाण पत्र",
        "required": false,
        "category": "project",
        "description": "MSME registration certificate."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      }
    ],
    "channelPartnerTypes": [
      "PSB",
      "SCA"
    ],
    "applicationPathway": "Register online on the MSME Champions portal (champions.gov.in).",
    "officialSourceUrl": "https://champions.gov.in/",
    "gazetteNotificationRef": "MoMSME/LEAN/2023-25",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "msme-design-scheme",
    "code": "MSME-DESIGN-20",
    "name": "MSME Design Clinic Scheme",
    "hindiName": "एमएसएमई डिजाइन विशेषज्ञता योजना",
    "issuingAgency": "Ministry of MSME",
    "agencyFullName": "Ministry of Micro, Small and Medium Enterprises",
    "schemeType": "subsidy_grant",
    "description": "Offers grants to micro and small enterprises to engage certified industrial designers, prototype developers, and fashion/product experts to improve product aesthetics and functional engineering.",
    "hindiDescription": "सूक्ष्म एवं लघु उद्यमियों को अपने उत्पादों के डिजाइन, पैकेजिंग एवं प्रोटोटाइप विकास हेतु 75% सरकारी सहायता अनुदान।",
    "keyBenefits": [
      "Up to ₹40.00 Lakhs for design project assistance (75% grant for Micro, 60% for others)",
      "Up to ₹2.50 Lakhs for student design projects linking NID/IIT design students",
      "Expert advisory on ergonomic design, sustainable packaging, and branding",
      "Boosts export readiness and retail shelf appeal"
    ],
    "hindiKeyBenefits": [
      "डिजाइन परियोजनाओं हेतु ₹40 लाख तक की 75% सरकारी अनुदान सहायता",
      "छात्र डिजाइन परियोजनाओं हेतु ₹2.5 लाख तक की सहायता",
      "उत्पाद की गुणवत्ता एवं निर्यात क्षमता में सुधार"
    ],
    "targetBeneficiaries": [
      "MSME Manufacturers, Artisanal Designers, Packaging Units"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "MSME Design Innovation Grant (75% Grant)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income limit.",
      "minAge": 18,
      "maxAge": 70,
      "allowedPurposes": [
        "expand_business",
        "artisan_toolkit",
        "equipment_purchase"
      ],
      "minProjectCost": 50000,
      "maxProjectCost": 4000000,
      "maxFinancingPercentage": 75,
      "promoterContributionMinPct": 25,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Design-driven MSMEs"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 50000,
      "maxLoanAmount": 3000000,
      "interestRateStandard": 0,
      "interestRateConcessionalWomen": 0,
      "rebateOnPromptRepaymentPct": 0,
      "maxMoratoriumMonths": 0,
      "maxTenureYears": 0,
      "subsidyDetails": "Up to 75% grant reimbursement of designer consultancy and prototype costs."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "udyam_cert",
        "name": "Udyam Registration Certificate",
        "hindiName": "उद्यम पंजीकरण प्रमाण पत्र",
        "required": false,
        "category": "project",
        "description": "MSME registration certificate."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      }
    ],
    "channelPartnerTypes": [
      "PSB",
      "SCA"
    ],
    "applicationPathway": "Apply online via the MSME Design Scheme portal or through nominated Design Centres.",
    "officialSourceUrl": "https://design.msme.gov.in/",
    "gazetteNotificationRef": "MoMSME/DESIGN/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "msme-ipr-scheme",
    "code": "MSME-IPR-21",
    "name": "MSME Intellectual Property Rights (IPR) Scheme",
    "hindiName": "एमएसएमई बौद्धिक संपदा अधिकार (आईपीआर) योजना",
    "issuingAgency": "Ministry of MSME",
    "agencyFullName": "Ministry of Micro, Small and Medium Enterprises",
    "schemeType": "subsidy_grant",
    "description": "Reimburses legal, application, and patent attorney fees incurred by MSMEs for registering Domestic Patents, International Patents, Trademarks, and Geographical Indications (GI).",
    "hindiDescription": "सूक्ष्म एवं लघु उद्यमियों को पेटेंट, ट्रेडमार्क और भौगोलिक उपदर्शन (जीआई) पंजीकरण पर होने वाले खर्च का 100% तक पुनर्भुगतान।",
    "keyBenefits": [
      "Reimbursement up to ₹1.00 Lakh for Indian Patent & ₹5.00 Lakhs for Foreign Patent",
      "Reimbursement up to ₹10,000 for Trademark registration",
      "Reimbursement up to ₹2.00 Lakhs for Geographical Indication (GI) registration",
      "Protects inventions of grassroots innovators and traditional craft communities"
    ],
    "hindiKeyBenefits": [
      "भारतीय पेटेंट पर ₹1 लाख एवं विदेशी पेटेंट पर ₹5 लाख तक का पुनर्भुगतान",
      "ट्रेडमार्क पंजीकरण पर ₹10,000 तक की सहायता",
      "जीआई (भौगोलिक उपदर्शन) पर ₹2 लाख तक का अनुदान"
    ],
    "targetBeneficiaries": [
      "Grassroots Innovators, Tech MSMEs, Traditional Craft Communities"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "MSME Patent & Trademark Grant (Up to ₹5 Lakhs)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income ceiling.",
      "minAge": 18,
      "maxAge": 70,
      "allowedPurposes": [
        "start_business",
        "expand_business"
      ],
      "minProjectCost": 10000,
      "maxProjectCost": 500000,
      "maxFinancingPercentage": 100,
      "promoterContributionMinPct": 0,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Patent Seekers",
        "Traditional GI Cooperatives"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 10000,
      "maxLoanAmount": 500000,
      "interestRateStandard": 0,
      "interestRateConcessionalWomen": 0,
      "rebateOnPromptRepaymentPct": 0,
      "maxMoratoriumMonths": 0,
      "maxTenureYears": 0,
      "subsidyDetails": "Direct reimbursement of government and attorney fees."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "udyam_cert",
        "name": "Udyam Registration Certificate",
        "hindiName": "उद्यम पंजीकरण प्रमाण पत्र",
        "required": false,
        "category": "project",
        "description": "MSME registration certificate."
      },
      {
        "id": "patent_receipt",
        "name": "Patent / Trademark Application Filing Receipt",
        "hindiName": "पेटेंट / ट्रेडमार्क रसीद",
        "required": true,
        "category": "project",
        "description": "From Indian Patent Office."
      }
    ],
    "channelPartnerTypes": [
      "PSB",
      "SCA"
    ],
    "applicationPathway": "Submit reimbursement claims through champions.gov.in or MSME-DFO offices.",
    "officialSourceUrl": "https://innovative.msme.gov.in/",
    "gazetteNotificationRef": "MoMSME/IPR/2023-25",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "msme-procurement-vendor",
    "code": "MSME-PROC-22",
    "name": "MSME Public Procurement Policy - SC/ST & Women Special Scheme",
    "hindiName": "सार्वजनिक खरीद नीति - एससी/एसटी एवं महिला विक्रेता योजना",
    "issuingAgency": "Ministry of MSME",
    "agencyFullName": "Ministry of Micro, Small and Medium Enterprises & GeM Portal",
    "schemeType": "working_capital",
    "description": "Mandates 25% annual procurement by all Central Ministries and CPSEs from MSEs, with special sub-targets of 4% exclusively for SC/ST-owned MSEs and 3% for Women-owned MSEs.",
    "hindiDescription": "केंद्रीय मंत्रालयों एवं सरकारी कंपनियों में 25% वार्षिक खरीद में से 4% अनुसूचित जाति/जनजाति एवं 3% महिला उद्यमियों से अनिवार्य खरीद व शून्य धरोहर राशि (ईएमडी) छूट।",
    "keyBenefits": [
      "Zero Tender Fee and 100% Earnest Money Deposit (EMD) exemption",
      "Price preference mechanism up to L1+15% in government tenders",
      "Guaranteed payment within 45 days through SAMADHAAN portal",
      "Special fast-track vendor onboarding on Government e-Marketplace (GeM)"
    ],
    "hindiKeyBenefits": [
      "सरकारी टेंडरों में शून्य टेंडर फीस एवं धरोहर राशि (EMD) से 100% छूट",
      "एल-1 + 15% तक मूल्य प्राथमिकता की सुविधा",
      "45 दिनों के भीतर अनिवार्य भुगतान का वैधानिक अधिकार"
    ],
    "targetBeneficiaries": [
      "SC/ST and Women Entrepreneurs running micro and small enterprises",
      "Suppliers on GeM portal"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "Govt Tender Exemption (100% EMD Waiver + 4% Quota)",
    "subsidyType": "concessional_loan",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "Udyam registered MSEs.",
      "minAge": 18,
      "maxAge": 70,
      "allowedPurposes": [
        "expand_business",
        "working_capital"
      ],
      "minProjectCost": 50000,
      "maxProjectCost": 5000000,
      "maxFinancingPercentage": 90,
      "promoterContributionMinPct": 10,
      "genderPreference": "all",
      "specialTargetGroups": [
        "SC/ST GeM Vendors",
        "Women Suppliers"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 50000,
      "maxLoanAmount": 4500000,
      "interestRateStandard": 7.5,
      "interestRateConcessionalWomen": 7,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 0,
      "maxTenureYears": 3,
      "subsidyDetails": "Tender credit facility linked with CPSE work orders."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "udyam_cert",
        "name": "Udyam Registration Certificate",
        "hindiName": "उद्यम पंजीकरण प्रमाण पत्र",
        "required": false,
        "category": "project",
        "description": "MSME registration certificate."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      }
    ],
    "channelPartnerTypes": [
      "PSB",
      "SCA"
    ],
    "applicationPathway": "Register on Government e-Marketplace (gem.gov.in) with verified Udyam certificate.",
    "officialSourceUrl": "https://gem.gov.in/",
    "gazetteNotificationRef": "MoMSME/PPP-MSE/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "msme-esdp",
    "code": "MSME-ESDP-23",
    "name": "Entrepreneurship and Skill Development Programme (ESDP)",
    "hindiName": "उद्यमिता एवं कौशल विकास कार्यक्रम (ईएसडीपी)",
    "issuingAgency": "Ministry of MSME",
    "agencyFullName": "Ministry of Micro, Small and Medium Enterprises",
    "schemeType": "subsidy_grant",
    "description": "Conducts comprehensive entrepreneurship awareness, motivation, and specialized management/technical skill training for marginalized youth to launch self-employment ventures.",
    "hindiDescription": "युवाओं, महिलाओं और वंचित वर्गों को अपना व्यवसाय शुरू करने हेतु निःशुल्क व्यावहारिक तकनीकी प्रशिक्षण, स्टाइपेंड एवं टूलकिट सहायता।",
    "keyBenefits": [
      "100% free residential/non-residential training in certified technical trades",
      "Dedicated 20% seats reserved for SC/ST and 20% for women participants",
      "Comprehensive project report preparation and bank loan facilitation included",
      "Free certification accredited by National Institute for MSME (ni-msme)"
    ],
    "hindiKeyBenefits": [
      "100% निःशुल्क तकनीकी एवं उद्यम प्रबंधन प्रशिक्षण",
      "एससी/एसटी एवं महिला प्रतिभागियों हेतु 20-20% विशेष आरक्षण",
      "प्रशिक्षण के बाद बैंक ऋण लिंकेज एवं डीपीआर निर्माण में पूर्ण सहायता"
    ],
    "targetBeneficiaries": [
      "Unemployed Youth, Women, SC/ST, and Rural Aspirants aiming to start business"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "National Free Entrepreneurship Training & Incubation",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General_EWS",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "Open to all aspiring entrepreneurs.",
      "minAge": 18,
      "maxAge": 45,
      "allowedPurposes": [
        "start_business",
        "micro_project"
      ],
      "minProjectCost": 10000,
      "maxProjectCost": 500000,
      "maxFinancingPercentage": 100,
      "promoterContributionMinPct": 0,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Aspiring Youth Entrepreneurs"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 10000,
      "maxLoanAmount": 500000,
      "interestRateStandard": 0,
      "interestRateConcessionalWomen": 0,
      "rebateOnPromptRepaymentPct": 0,
      "maxMoratoriumMonths": 0,
      "maxTenureYears": 0,
      "subsidyDetails": "100% Government funded skill training programme."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB"
    ],
    "applicationPathway": "Enroll at local MSME Development and Facilitation Office (MSME-DFO) or online on msme.gov.in.",
    "officialSourceUrl": "https://www.msme.gov.in/",
    "gazetteNotificationRef": "MoMSME/ESDP/2023-25",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "kvic-gramodyog-vikas",
    "code": "KVIC-GVY-24",
    "name": "KVIC Gramodyog Vikas Yojana (Honey Mission & Agarbatti)",
    "hindiName": "केवीआईसी ग्रामोद्योग विकास योजना (हनी मिशन एवं अगरबत्ती)",
    "issuingAgency": "Ministry of MSME & KVIC",
    "agencyFullName": "Khadi and Village Industries Commission",
    "schemeType": "equipment_toolkit",
    "description": "Promotes village industries and agro-based livelihoods by providing 10 bee-boxes with bee colonies to beekeepers and automatic pedal-operated agarbatti/dhoop machines.",
    "hindiDescription": "ग्रामीण कारीगरों और किसानों को निःशुल्क 10 बी-बॉक्स (मधुमक्खी कॉलोनी) एवं अगरबत्ती निर्माण मशीनें प्रदान कर स्थायी आजीविका का निर्माण।",
    "keyBenefits": [
      "80% to 100% subsidized distribution of 10 modern Bee Boxes with live bee colonies",
      "Complete beekeeping toolkits, extractor machines, and protective suits provided",
      "Guaranteed buy-back of raw honey by KVIC retail stores across India",
      "Generates ₹50,000 to ₹1,00,000 additional seasonal income per household"
    ],
    "hindiKeyBenefits": [
      "10 आधुनिक मधुमक्खी बॉक्स एवं कॉलोनी का 80% से 100% तक अनुदानित वितरण",
      "केवीआईसी द्वारा शहद की न्यूनतम समर्थन मूल्य पर शत-प्रतिशत खरीद की गारंटी",
      "प्रति परिवार ₹50,000 से ₹1,00,000 तक की अतिरिक्त वार्षिक आय"
    ],
    "targetBeneficiaries": [
      "Farmers, Rural Youth, Forest Dwellers, Beekeepers and Women Self-Help Groups"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "KVIC Honey Mission (Free Bee-Boxes & Guaranteed Buyback)",
    "subsidyType": "toolkit_grant",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income limit.",
      "minAge": 18,
      "maxAge": 65,
      "allowedPurposes": [
        "equipment_purchase",
        "artisan_toolkit",
        "start_business"
      ],
      "minProjectCost": 15000,
      "maxProjectCost": 100000,
      "maxFinancingPercentage": 100,
      "promoterContributionMinPct": 0,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Rural Beekeepers",
        "Honey Collectors"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 15000,
      "maxLoanAmount": 100000,
      "interestRateStandard": 0,
      "interestRateConcessionalWomen": 0,
      "rebateOnPromptRepaymentPct": 0,
      "maxMoratoriumMonths": 0,
      "maxTenureYears": 0,
      "subsidyDetails": "100% toolkit and equipment grant by KVIC."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB"
    ],
    "applicationPathway": "Apply through local KVIC State/Divisional Director Office or via kviconline.gov.in.",
    "officialSourceUrl": "https://www.kviconline.gov.in/",
    "gazetteNotificationRef": "KVIC/HONEY/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "kvic-kumbhar-sashaktikaran",
    "code": "KVIC-KSY-25",
    "name": "KVIC Kumbhar Sashaktikaran Yojana",
    "hindiName": "केवीआईसी कुम्हार सशक्तिकरण योजना",
    "issuingAgency": "Ministry of MSME & KVIC",
    "agencyFullName": "Khadi and Village Industries Commission",
    "schemeType": "equipment_toolkit",
    "description": "Replaces traditional manual pottery wheels with modern electric motorized pottery wheels (chaak), pug mills, and blungers to elevate potters out of drudgery and triple daily output.",
    "hindiDescription": "पारंपरिक कुम्हारों को शारीरिक श्रम से मुक्ति दिलाने एवं उत्पादन तीन गुना करने हेतु आधुनिक इलेक्ट्रिक मोटर चाक एवं मिट्टी गूंथने की मशीन का निःशुल्क वितरण।",
    "keyBenefits": [
      "100% free electric motorized pottery wheel (chaak) with speed control",
      "Pug-mill machinery provided to pottery clusters to process smooth clay efficiently",
      "10 days specialized modern pottery, terracotta jewelry, and glazing training",
      "Direct market linkages with Indian Railways for kulhad tea-cup procurement"
    ],
    "hindiKeyBenefits": [
      "100% निःशुल्क इलेक्ट्रिक मोटर चाक (पॉटर व्हील) का वितरण",
      "मिट्टी तैयार करने हेतु पग-मिल मशीनरी की सुविधा",
      "भारतीय रेलवे के स्टेशनों पर कुल्हड़ आपूर्ति हेतु सीधा अनुबंध"
    ],
    "targetBeneficiaries": [
      "Traditional Potters, Clay Artisans, Terracotta Craftsmen, and Rural Kumbhar Families"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "KVIC Electric Potter Wheel Grant (100% Free)",
    "subsidyType": "toolkit_grant",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "Traditional potter family.",
      "minAge": 18,
      "maxAge": 65,
      "allowedPurposes": [
        "artisan_toolkit",
        "equipment_purchase"
      ],
      "minProjectCost": 15000,
      "maxProjectCost": 150000,
      "maxFinancingPercentage": 100,
      "promoterContributionMinPct": 0,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Traditional Potters",
        "Clay Craftsmen"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 15000,
      "maxLoanAmount": 150000,
      "interestRateStandard": 0,
      "interestRateConcessionalWomen": 0,
      "rebateOnPromptRepaymentPct": 0,
      "maxMoratoriumMonths": 0,
      "maxTenureYears": 0,
      "subsidyDetails": "100% free electric pottery wheel and clay processing support."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "potter_declaration",
        "name": "Self-Declaration of Traditional Pottery Profession",
        "hindiName": "पारंपरिक कुम्हार व्यवसाय स्व-घोषणा",
        "required": true,
        "category": "project",
        "description": "Gram Panchayat/Municipality certification."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB"
    ],
    "applicationPathway": "Apply at nearest KVIC Divisional Office or State Khadi & Village Industries Board.",
    "officialSourceUrl": "https://www.kviconline.gov.in/",
    "gazetteNotificationRef": "KVIC/KSY/2023-25",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "coir-vikas-yojana",
    "code": "COIR-CVY-26",
    "name": "Coir Vikas Yojana (Skill & Technology Upgradation)",
    "hindiName": "कॉयर विकास योजना (कौशल एवं प्रौद्योगिकी उन्नयन)",
    "issuingAgency": "Ministry of MSME & Coir Board",
    "agencyFullName": "Coir Board, Government of India",
    "schemeType": "subsidy_grant",
    "description": "Supports coconut husk processors, women yarn spinners, and coir geo-textile artisans with modern motorized coir spinning rats and 75% subsidized processing machinery.",
    "hindiDescription": "नारियल जटा (कॉयर) प्रसंस्करण, धागा कताई एवं कॉयर उत्पादों के निर्माण हेतु आधुनिक मोटरयुक्त चरखा एवं 75% अनुदानित मशीनरी।",
    "keyBenefits": [
      "Motorized traditional ratt provided with 75% government subsidy",
      "Stipend of ₹3,000 to ₹5,000 per month during coir spinning training",
      "Assistance for setting up coir pith composting and coir geo-textile units",
      "Priority procurement for highway erosion control and green landscaping"
    ],
    "hindiKeyBenefits": [
      "आधुनिक कॉयर चरखे पर 75% तक की सीधी सरकारी सब्सिडी",
      "प्रशिक्षण के दौरान ₹3,000 से ₹5,000 तक का मासिक वजीफा",
      "कॉयर कम्पोस्ट एवं जूट-कॉयर उत्पादों हेतु उत्कृष्ट अवसर"
    ],
    "targetBeneficiaries": [
      "Women Coir Spinners, Coconut Belt Artisans in Coastal States (TN, KL, AP, KA, OR, MH, WB)"
    ],
    "jurisdictionLevel": "state",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "Coir Board Coastal Enterprise Grant (75% Subsidy)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income limit.",
      "minAge": 18,
      "maxAge": 60,
      "allowedPurposes": [
        "equipment_purchase",
        "artisan_toolkit",
        "start_business"
      ],
      "minProjectCost": 20000,
      "maxProjectCost": 500000,
      "maxFinancingPercentage": 75,
      "promoterContributionMinPct": 25,
      "genderPreference": "female_priority",
      "specialTargetGroups": [
        "Coir Spinners",
        "Coastal Women SHGs"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 20000,
      "maxLoanAmount": 375000,
      "interestRateStandard": 0,
      "interestRateConcessionalWomen": 0,
      "rebateOnPromptRepaymentPct": 0,
      "maxMoratoriumMonths": 0,
      "maxTenureYears": 0,
      "subsidyDetails": "75% subsidy on motorized coir spinning equipment."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB"
    ],
    "applicationPathway": "Apply online on the Coir Board portal (coirboard.gov.in) or sub-regional offices.",
    "officialSourceUrl": "https://coirboard.gov.in/",
    "gazetteNotificationRef": "COIR/CVY/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "coir-udyami-yojana",
    "code": "COIR-CUY-27",
    "name": "Coir Udyami Yojana",
    "hindiName": "कॉयर उद्यमी योजना",
    "issuingAgency": "Ministry of MSME & Coir Board",
    "agencyFullName": "Coir Board, Government of India",
    "schemeType": "term_loan",
    "description": "Credit-linked subsidy scheme for establishing coir manufacturing units, composite coir board mills, and coir geo-textile units up to ₹10.00 Lakhs.",
    "hindiDescription": "कॉयर उत्पाद विनिर्माण इकाइयों की स्थापना हेतु ₹10 लाख तक की परियोजना लागत पर 40% पूंजीगत सरकारी सब्सिडी एवं बैंक ऋण।",
    "keyBenefits": [
      "Project assistance up to ₹10.00 Lakhs plus working capital",
      "40% capital investment subsidy paid directly by Coir Board",
      "Bank loan covers 55% of project cost with only 5% promoter margin",
      "Repayment tenure up to 7 years"
    ],
    "hindiKeyBenefits": [
      "₹10 लाख तक की परियोजना लागत पर 40% पूंजीगत सब्सिडी",
      "बैंक द्वारा 55% ऋण सहायता, मात्र 5% प्रमोटर अंशदान",
      "7 वर्ष की आसान पुनर्भुगतान अवधि"
    ],
    "targetBeneficiaries": [
      "Entrepreneurs setting up Coir Fiber, Yarn, Mattings, and Mattress Units"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "Coir Manufacturing Capital Subsidy (40% Govt Subsidy)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income limit.",
      "minAge": 18,
      "maxAge": 65,
      "allowedPurposes": [
        "start_business",
        "equipment_purchase",
        "expand_business"
      ],
      "minProjectCost": 100000,
      "maxProjectCost": 1000000,
      "maxFinancingPercentage": 95,
      "promoterContributionMinPct": 5,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Coir Entrepreneurs"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 95000,
      "maxLoanAmount": 950000,
      "interestRateStandard": 8.5,
      "interestRateConcessionalWomen": 8,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 6,
      "maxTenureYears": 7,
      "subsidyDetails": "40% capital subsidy from Central Coir Board."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "udyam_cert",
        "name": "Udyam Registration Certificate",
        "hindiName": "उद्यम पंजीकरण प्रमाण पत्र",
        "required": false,
        "category": "project",
        "description": "MSME registration certificate."
      }
    ],
    "channelPartnerTypes": [
      "PSB",
      "RRB"
    ],
    "applicationPathway": "Apply via Coir Board online portal or through designated nodal banks.",
    "officialSourceUrl": "https://coirboard.gov.in/",
    "gazetteNotificationRef": "COIR/CUY/2023-25",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "pmjdy-overdraft",
    "code": "PMJDY-OD-28",
    "name": "PMJDY Overdraft Facility",
    "hindiName": "प्रधानमंत्री जन धन योजना (पीएमजेडीवाई) ओवरड्राफ्ट सुविधा",
    "issuingAgency": "DFS / Ministry of Finance",
    "agencyFullName": "Department of Financial Services",
    "schemeType": "working_capital",
    "description": "Provides collateral-free hassle-free overdraft facility of up to ₹10,000 on active operational Jan Dhan accounts for emergency working capital and petty micro-trading.",
    "hindiDescription": "सक्रिय जन धन बैंक खातों पर बिना किसी गारंटी के ₹10,000 तक की तत्काल ओवरड्राफ्ट सुविधा, विशेष रूप से परिवार की महिला मुखिया हेतु।",
    "keyBenefits": [
      "Instant overdraft limit up to ₹10,000 without any security or guarantor",
      "No conditions attached for overdraft up to ₹2,000 (instant approval)",
      "Preferential granting to female head of household",
      "Nominal interest charged only on utilized amount on daily reducing balance"
    ],
    "hindiKeyBenefits": [
      "बिना किसी गारंटी के ₹10,000 तक की तत्काल ओवरड्राफ्ट सीमा",
      "₹2,000 तक के ओवरड्राफ्ट पर कोई पूर्व-शर्त नहीं",
      "परिवार की महिला सदस्य को प्राथमिकता"
    ],
    "targetBeneficiaries": [
      "PMJDY Account Holders, Street Hawkers, Petty Rural Traders"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "Instant Micro-Overdraft (Up to ₹10,000 No Collateral)",
    "subsidyType": "concessional_loan",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General_EWS",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "Operative PMJDY account.",
      "minAge": 18,
      "maxAge": 65,
      "allowedPurposes": [
        "working_capital",
        "micro_project"
      ],
      "minProjectCost": 2000,
      "maxProjectCost": 10000,
      "maxFinancingPercentage": 100,
      "promoterContributionMinPct": 0,
      "genderPreference": "female_priority",
      "specialTargetGroups": [
        "PMJDY Account Holders"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 2000,
      "maxLoanAmount": 10000,
      "interestRateStandard": 9,
      "interestRateConcessionalWomen": 8.5,
      "rebateOnPromptRepaymentPct": 0,
      "maxMoratoriumMonths": 0,
      "maxTenureYears": 1,
      "subsidyDetails": "Nominal base rate lending on active account."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "pmjdy_passbook",
        "name": "Operative PMJDY Bank Passbook (6 Months Active)",
        "hindiName": "जन धन खाता पासबुक (6 माह सक्रिय)",
        "required": true,
        "category": "bank",
        "description": "Showing regular satisfactory transactions."
      }
    ],
    "channelPartnerTypes": [
      "PSB",
      "RRB"
    ],
    "applicationPathway": "Request overdraft activation at your bank branch where PMJDY account is maintained.",
    "officialSourceUrl": "https://pmjdy.gov.in/",
    "gazetteNotificationRef": "DFS/PMJDY/OD/2023-25",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "tread-women",
    "code": "TREAD-WOMEN-29",
    "name": "Trade Related Entrepreneurship Assistance and Development (TREAD)",
    "hindiName": "ट्रेड (TREAD) महिला उद्यमिता सहायता एवं विकास योजना",
    "issuingAgency": "Ministry of MSME",
    "agencyFullName": "Ministry of Micro, Small and Medium Enterprises",
    "schemeType": "women_empowerment",
    "description": "Provides 30% government grant and 70% bank credit to non-farm women entrepreneur groups through registered NGOs to promote self-reliant women enterprises.",
    "hindiDescription": "गैर-कृषि क्षेत्रों में महिला उद्यमियों को स्वयं सहायता समूहों/एनजीओ के माध्यम से 30% सरकारी अनुदान एवं 70% बैंक ऋण सहायता।",
    "keyBenefits": [
      "Government grant up to 30% of total project cost (up to ₹30 Lakhs per group project)",
      "Remaining 70% financed as term loan/working capital by scheduled commercial banks",
      "Extensive capacity building, packaging, and digital marketing training funded 100%",
      "Helps underprivileged women transition into formal business ownership"
    ],
    "hindiKeyBenefits": [
      "कुल परियोजना लागत पर 30% का सीधा सरकारी अनुदान",
      "शेष 70% बैंक ऋण की आसान सुविधा",
      "डिजिटल मार्केटिंग एवं पैकेजिंग का शत-प्रतिशत निःशुल्क प्रशिक्षण"
    ],
    "targetBeneficiaries": [
      "Underprivileged Women Entrepreneurs, Women SHG Federations, Artisan Collectives"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "Women Enterprise Grant (30% Govt Grant + 70% Loan)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General_EWS",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "Non-farm rural/urban women.",
      "minAge": 18,
      "maxAge": 60,
      "allowedPurposes": [
        "start_business",
        "micro_project",
        "expand_business"
      ],
      "minProjectCost": 50000,
      "maxProjectCost": 1000000,
      "maxFinancingPercentage": 100,
      "promoterContributionMinPct": 0,
      "genderPreference": "female_only",
      "specialTargetGroups": [
        "Women Producer Collectives",
        "Rural Women SHGs"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 50000,
      "maxLoanAmount": 700000,
      "interestRateStandard": 7.5,
      "interestRateConcessionalWomen": 7,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 6,
      "maxTenureYears": 5,
      "subsidyDetails": "30% non-repayable Government of India grant."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      }
    ],
    "channelPartnerTypes": [
      "PSB",
      "RRB",
      "SCA"
    ],
    "applicationPathway": "Apply through registered NGO/SHG federation to Ministry of MSME or nominated public sector bank.",
    "officialSourceUrl": "https://www.msme.gov.in/",
    "gazetteNotificationRef": "MoMSME/TREAD/2023-25",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "udyogini-national",
    "code": "UDYOGINI-NAT-30",
    "name": "National Udyogini Scheme for Women Micro-Enterprises",
    "hindiName": "राष्ट्रीय उद्योगिनी महिला सूक्ष्म उद्यम योजना",
    "issuingAgency": "Ministry of MSME & Public Sector Banks",
    "agencyFullName": "Ministry of Women and Child Development & Public Sector Banks",
    "schemeType": "women_empowerment",
    "description": "Fosters self-employment among aspiring women entrepreneurs in 88 recognized small business trades with up to 30% capital subsidy and concessional bank loans.",
    "hindiDescription": "88 चिन्हित लघु व्यापारों में महिलाओं को आत्मनिर्भर बनाने हेतु ₹3 लाख तक का ऋण एवं 30% तक की पूंजीगत सब्सिडी।",
    "keyBenefits": [
      "Loan assistance up to ₹3.00 Lakhs for micro-enterprises, beauty salons, and food processing",
      "Capital subsidy of 30% for SC/ST women (up to ₹90,000) and 20% for General/OBC women",
      "Zero processing fee and no collateral/third-party guarantor required",
      "Tenure up to 5 years with 3 months initial moratorium"
    ],
    "hindiKeyBenefits": [
      "सूक्ष्म उद्यमों हेतु ₹3 लाख तक का ऋण",
      "एससी/एसटी महिलाओं को 30% तक (₹90,000) एवं अन्य महिलाओं को 20% पूंजीगत सब्सिडी",
      "बिना किसी संपत्ति गारंटी (नो कोलैटरल) के उपलब्ध"
    ],
    "targetBeneficiaries": [
      "Women Entrepreneurs aged 18-55 across 88 small commercial trades"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "National Women Business Subsidy (Up to 30% Subsidy)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General_EWS",
        "General"
      ],
      "maxAnnualFamilyIncome": 150000,
      "incomeCeilingNotes": "Income under ₹1.5L for General; no limit for SC/ST.",
      "minAge": 18,
      "maxAge": 55,
      "allowedPurposes": [
        "start_business",
        "micro_project",
        "working_capital"
      ],
      "minProjectCost": 25000,
      "maxProjectCost": 300000,
      "maxFinancingPercentage": 95,
      "promoterContributionMinPct": 5,
      "genderPreference": "female_only",
      "specialTargetGroups": [
        "Aspiring Women Business Owners"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 25000,
      "maxLoanAmount": 270000,
      "interestRateStandard": 7.5,
      "interestRateConcessionalWomen": 7,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 3,
      "maxTenureYears": 5,
      "subsidyDetails": "Up to 30% direct subsidy credited to loan account."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "income_cert",
        "name": "Family Income Certificate",
        "hindiName": "पारिवारिक आय प्रमाण पत्र",
        "required": true,
        "category": "income",
        "description": "Issued by Tehsildar / SDM."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      }
    ],
    "channelPartnerTypes": [
      "PSB",
      "RRB"
    ],
    "applicationPathway": "Apply through public sector bank branches (Canara Bank, PNB, SBI) or District Industries Centre.",
    "officialSourceUrl": "https://www.msme.gov.in/",
    "gazetteNotificationRef": "MWCD/UDYOGINI/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "stree-shakti-package",
    "code": "SBI-SSP-31",
    "name": "SBI Stree Shakti Micro-Enterprise Package",
    "hindiName": "एसबीआई स्त्री शक्ति महिला व्यवसाय ऋण योजना",
    "issuingAgency": "State Bank of India",
    "agencyFullName": "State Bank of India (PSB)",
    "schemeType": "women_empowerment",
    "description": "Concessional credit package by SBI for micro and small enterprises where woman entrepreneur holds 51% or more equity ownership.",
    "hindiDescription": "उन सभी सूक्ष्म एवं लघु उद्यमों हेतु एसबीआई की विशेष रियायती ऋण योजना जिसमें महिला उद्यमी की हिस्सेदारी 51% या अधिक हो।",
    "keyBenefits": [
      "Concessional interest rate: 0.50% (50 bps) lower than prevailing bank standard rate",
      "No collateral required for loans up to ₹10.00 Lakhs covered under CGTMSE",
      "Margin requirement reduced by 5% compared to standard commercial loans",
      "Working capital and term loan limits up to ₹50.00 Lakhs"
    ],
    "hindiKeyBenefits": [
      "मानक ब्याज दर में 0.50% (50 बेसिस पॉइंट) की स्थायी छूट",
      "₹10 लाख तक के ऋण पर कोई संपत्ति गारंटी नहीं",
      "मार्जिन मनी में 5% की विशेष छूट"
    ],
    "targetBeneficiaries": [
      "Women-owned Enterprises (Minimum 51% female equity / partnership)"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "SBI Women Enterprise Package (0.50% Interest Rebate)",
    "subsidyType": "concessional_loan",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income limit.",
      "minAge": 18,
      "maxAge": 65,
      "allowedPurposes": [
        "start_business",
        "expand_business",
        "working_capital",
        "equipment_purchase"
      ],
      "minProjectCost": 50000,
      "maxProjectCost": 5000000,
      "maxFinancingPercentage": 85,
      "promoterContributionMinPct": 15,
      "genderPreference": "female_only",
      "specialTargetGroups": [
        "Women Business Owners"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 50000,
      "maxLoanAmount": 4250000,
      "interestRateStandard": 8.25,
      "interestRateConcessionalWomen": 7.75,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 6,
      "maxTenureYears": 7,
      "subsidyDetails": "0.50% interest rate rebate on standard bank lending rate."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "udyam_cert",
        "name": "Udyam Registration Certificate",
        "hindiName": "उद्यम पंजीकरण प्रमाण पत्र",
        "required": false,
        "category": "project",
        "description": "MSME registration certificate."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      }
    ],
    "channelPartnerTypes": [
      "PSB"
    ],
    "applicationPathway": "Walk into any State Bank of India (SBI) branch or apply via sbi.co.in SME portal.",
    "officialSourceUrl": "https://sbi.co.in/",
    "gazetteNotificationRef": "SBI/SME/STREE-SHAKTI/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "cent-kalyani-scheme",
    "code": "CBI-CKS-32",
    "name": "Cent Kalyani Women Business Scheme",
    "hindiName": "सेंट कल्याणी महिला व्यवसाय योजना (सेंट्रल बैंक ऑफ इंडिया)",
    "issuingAgency": "Central Bank of India",
    "agencyFullName": "Central Bank of India (PSB)",
    "schemeType": "women_empowerment",
    "description": "Empowers women entrepreneurs in manufacturing, services, village industries, and retail enterprises with zero processing fee and concession on interest.",
    "hindiDescription": "महिला उद्यमियों को विनिर्माण, सेवा क्षेत्र, खुदरा व्यापार एवं ग्रामोद्योग स्थापित करने हेतु ₹1 करोड़ तक का ऋण, शून्य प्रोसेसिंग शुल्क के साथ।",
    "keyBenefits": [
      "Loans up to ₹1.00 Crore for manufacturing and services enterprises",
      "Zero processing fee and zero inspection charges",
      "No third-party guarantor or collateral up to ₹10.00 Lakhs",
      "0.25% to 0.50% interest concession for women entrepreneurs"
    ],
    "hindiKeyBenefits": [
      "₹1 करोड़ तक का व्यवसाय ऋण बिना किसी प्रोसेसिंग शुल्क के",
      "₹10 लाख तक कोई कोलैटरल या थर्ड-पार्टी गारंटर नहीं",
      "ब्याज दर में 0.25% से 0.50% तक की विशेष छूट"
    ],
    "targetBeneficiaries": [
      "Women Micro & Small Business Owners, Doctors, Artisans, Boutique Owners"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "Central Bank Women Scheme (Zero Processing Fee)",
    "subsidyType": "concessional_loan",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income ceiling.",
      "minAge": 18,
      "maxAge": 65,
      "allowedPurposes": [
        "start_business",
        "expand_business",
        "working_capital",
        "equipment_purchase"
      ],
      "minProjectCost": 50000,
      "maxProjectCost": 10000000,
      "maxFinancingPercentage": 80,
      "promoterContributionMinPct": 20,
      "genderPreference": "female_only",
      "specialTargetGroups": [
        "Women MSME Owners"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 50000,
      "maxLoanAmount": 8000000,
      "interestRateStandard": 8.15,
      "interestRateConcessionalWomen": 7.9,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 6,
      "maxTenureYears": 7,
      "subsidyDetails": "0.25% to 0.50% concessional interest rate."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "udyam_cert",
        "name": "Udyam Registration Certificate",
        "hindiName": "उद्यम पंजीकरण प्रमाण पत्र",
        "required": false,
        "category": "project",
        "description": "MSME registration certificate."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      }
    ],
    "channelPartnerTypes": [
      "PSB"
    ],
    "applicationPathway": "Apply at any Central Bank of India branch across India.",
    "officialSourceUrl": "https://centralbankofindia.co.in/",
    "gazetteNotificationRef": "CBI/CENT-KALYANI/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "dena-shakti-scheme",
    "code": "BOB-DSS-33",
    "name": "Dena Shakti Concessional Loan for Women",
    "hindiName": "देना शक्ति महिला रियायती व्यवसाय ऋण योजना (बैंक ऑफ बड़ौदा)",
    "issuingAgency": "Bank of Baroda",
    "agencyFullName": "Bank of Baroda (PSB)",
    "schemeType": "women_empowerment",
    "description": "Tailored financial support for women entrepreneurs across agriculture, manufacturing, retail trade, and micro-credit with a 0.25% interest concession.",
    "hindiDescription": "कृषि, विनिर्माण, खुदरा व्यापार एवं सूक्ष्म क्रेडिट में महिला उद्यमियों को 0.25% ब्याज छूट एवं कम मार्जिन पर ऋण सहायता।",
    "keyBenefits": [
      "Financing up to ₹20.00 Lakhs for retail and ₹50.00 Lakhs for manufacturing",
      "0.25% concession on interest rate for all women-managed enterprises",
      "Micro-credit up to ₹50,000 disbursed under simplified documentation",
      "Flexible repayment schedules"
    ],
    "hindiKeyBenefits": [
      "खुदरा व्यापार हेतु ₹20 लाख एवं विनिर्माण हेतु ₹50 लाख तक का ऋण",
      "ब्याज दर में 0.25% की छूट",
      "₹50,000 तक का सूक्ष्म ऋण सरलीकृत प्रक्रिया द्वारा"
    ],
    "targetBeneficiaries": [
      "Women in Agriculture, Retail Stores, Cottage Crafts, and Small Manufacturing"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "Bank of Baroda Women Scheme (0.25% Interest Concession)",
    "subsidyType": "concessional_loan",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income ceiling.",
      "minAge": 18,
      "maxAge": 65,
      "allowedPurposes": [
        "start_business",
        "expand_business",
        "working_capital"
      ],
      "minProjectCost": 25000,
      "maxProjectCost": 5000000,
      "maxFinancingPercentage": 85,
      "promoterContributionMinPct": 15,
      "genderPreference": "female_only",
      "specialTargetGroups": [
        "Women Micro Traders"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 25000,
      "maxLoanAmount": 4250000,
      "interestRateStandard": 8.5,
      "interestRateConcessionalWomen": 8.25,
      "rebateOnPromptRepaymentPct": 0.25,
      "maxMoratoriumMonths": 3,
      "maxTenureYears": 7,
      "subsidyDetails": "0.25% interest rate discount."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      }
    ],
    "channelPartnerTypes": [
      "PSB"
    ],
    "applicationPathway": "Visit any Bank of Baroda branch or apply via bankofbaroda.in.",
    "officialSourceUrl": "https://www.bankofbaroda.in/",
    "gazetteNotificationRef": "BOB/DENA-SHAKTI/2023-25",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "mahila-udyam-nidhi",
    "code": "SIDBI-MUN-34",
    "name": "Mahila Udyam Nidhi Scheme (SIDBI)",
    "hindiName": "महिला उद्यम निधि योजना (सिडबी)",
    "issuingAgency": "SIDBI",
    "agencyFullName": "Small Industries Development Bank of India",
    "schemeType": "women_empowerment",
    "description": "Provides soft loan assistance as quasi-equity to women entrepreneurs to set up new micro and small industrial and service projects up to ₹10.00 Lakhs.",
    "hindiDescription": "महिला उद्यमियों को नए सूक्ष्म व लघु उद्योग स्थापित करने हेतु नाममात्र 1% सेवा शुल्क पर ₹2.5 लाख तक का सॉफ्ट लोन (मार्जिन मनी सहायता)।",
    "keyBenefits": [
      "Soft loan assistance up to 25% of project cost (Maximum ₹2.50 Lakhs) as equity assistance",
      "Ultra-low service charge of only 1% per annum on soft loan portion",
      "Moratorium up to 5 years for soft loan repayment",
      "Enables women with low seed capital to meet bank equity margin requirements"
    ],
    "hindiKeyBenefits": [
      "परियोजना लागत का 25% (अधिकतम ₹2.5 लाख) सॉफ्ट लोन के रूप में",
      "सॉफ्ट लोन पर केवल 1% वार्षिक सेवा शुल्क",
      "5 वर्ष तक का लंबा मोराटोरियम"
    ],
    "targetBeneficiaries": [
      "Women Entrepreneurs starting new industrial manufacturing and service projects"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "SIDBI Women Quasi-Equity (1% Soft Loan Assistance)",
    "subsidyType": "concessional_loan",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income limit.",
      "minAge": 18,
      "maxAge": 60,
      "allowedPurposes": [
        "start_business",
        "equipment_purchase"
      ],
      "minProjectCost": 50000,
      "maxProjectCost": 1000000,
      "maxFinancingPercentage": 90,
      "promoterContributionMinPct": 10,
      "genderPreference": "female_only",
      "specialTargetGroups": [
        "New Women Entrepreneurs"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 50000,
      "maxLoanAmount": 900000,
      "interestRateStandard": 1,
      "interestRateConcessionalWomen": 1,
      "rebateOnPromptRepaymentPct": 0,
      "maxMoratoriumMonths": 60,
      "maxTenureYears": 10,
      "subsidyDetails": "Soft loan @ 1% service charge per annum."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "udyam_cert",
        "name": "Udyam Registration Certificate",
        "hindiName": "उद्यम पंजीकरण प्रमाण पत्र",
        "required": false,
        "category": "project",
        "description": "MSME registration certificate."
      }
    ],
    "channelPartnerTypes": [
      "PSB",
      "SCA"
    ],
    "applicationPathway": "Apply through SIDBI partner State Financial Corporations (SFCs) or commercial banks.",
    "officialSourceUrl": "https://www.sidbi.in/",
    "gazetteNotificationRef": "SIDBI/MUN/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "annapurna-scheme",
    "code": "BOI-ANNAPURNA-35",
    "name": "Annapurna Scheme for Women Food Catering",
    "hindiName": "अन्नपूर्णा महिला खाद्य प्रसंस्करण एवं कैटरिंग योजना",
    "issuingAgency": "Bank of India",
    "agencyFullName": "Bank of India (PSB)",
    "schemeType": "women_empowerment",
    "description": "Loans up to ₹50,000 for women entrepreneurs in food processing, tiffin services, packaged snacks, and small eateries to buy kitchen utensils, gas connections, and equipment.",
    "hindiDescription": "महिला उद्यमियों को टिफिन सेवा, खानपान, पैक्ड स्नैक्स एवं भोजनालय शुरू करने हेतु रसोई उपकरण व गैस कनेक्शन खरीदने के लिए ₹50,000 तक का ऋण।",
    "keyBenefits": [
      "Credit assistance up to ₹50,000 for kitchen equipment, utensils, water filters, and gas stoves",
      "No interest charged during 1-month moratorium period",
      "Affordable 36 monthly instalments",
      "A collateral-free loan guaranteed by a third-party guarantor"
    ],
    "hindiKeyBenefits": [
      "रसोई उपकरण एवं गैस कनेक्शन हेतु ₹50,000 तक का ऋण",
      "1 माह का मोराटोरियम (किस्त स्थगन)",
      "36 महीनों की आसान किस्तों में पुनर्भुगतान"
    ],
    "targetBeneficiaries": [
      "Women Starting Tiffin Centers, Packaged Snacks, Canteens, and Food Kiosks"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "Women Catering & Tiffin Loan (Up to ₹50,000)",
    "subsidyType": "concessional_loan",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income limit.",
      "minAge": 18,
      "maxAge": 60,
      "allowedPurposes": [
        "start_business",
        "micro_project",
        "working_capital"
      ],
      "minProjectCost": 15000,
      "maxProjectCost": 50000,
      "maxFinancingPercentage": 90,
      "promoterContributionMinPct": 10,
      "genderPreference": "female_only",
      "specialTargetGroups": [
        "Women Food Entrepreneurs"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 15000,
      "maxLoanAmount": 45000,
      "interestRateStandard": 8.5,
      "interestRateConcessionalWomen": 8,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 1,
      "maxTenureYears": 3,
      "subsidyDetails": "Concessional food catering credit line."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "equipment_list",
        "name": "Kitchen Equipment Purchase Estimation",
        "hindiName": "रसोई उपकरण क्रय अनुमान सूची",
        "required": true,
        "category": "project",
        "description": "Itemized list of utensils and equipment."
      }
    ],
    "channelPartnerTypes": [
      "PSB"
    ],
    "applicationPathway": "Apply at nearest Bank of India (BOI) or State Bank of India branch.",
    "officialSourceUrl": "https://www.bankofindia.co.in/",
    "gazetteNotificationRef": "BOI/ANNAPURNA/2023-25",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "bmb-shringaar",
    "code": "BMB-SHRINGAAR-36",
    "name": "Bharatiya Mahila Bank Shringaar Scheme",
    "hindiName": "भारतीय महिला बैंक शृंगार ब्यूटी पार्लर योजना",
    "issuingAgency": "SBI / BMB Cell",
    "agencyFullName": "State Bank of India (BMB Division)",
    "schemeType": "women_empowerment",
    "description": "Dedicated loan facility for women to set up modern beauty salons, wellness clinics, day spas, and cosmetology studios without collateral.",
    "hindiDescription": "महिला उद्यमियों को ब्यूटी पार्लर, वेलनेस क्लीनिक, स्पा एवं कॉस्मेटोलॉजी स्टूडियो स्थापित करने हेतु बिना गारंटी आसान व्यवसाय ऋण।",
    "keyBenefits": [
      "Financing up to ₹10.00 Lakhs for beauty equipment, salon chairs, hair dryers, and cosmetics stock",
      "Zero collateral security required for loans up to ₹10.00 Lakhs",
      "Low interest rate with customized repayment up to 7 years",
      "Moratorium up to 6 months during interior setup and grand opening"
    ],
    "hindiKeyBenefits": [
      "ब्यूटी पार्लर एवं उपकरण खरीदने हेतु ₹10 लाख तक का ऋण",
      "बिना किसी संपत्ति गारंटी (नो कोलैटरल) के उपलब्ध",
      "7 वर्ष तक की आसान पुनर्भुगतान अवधि"
    ],
    "targetBeneficiaries": [
      "Women Beauticians, Cosmetologists, Wellness Entrepreneurs"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "Women Salon & Beauty Studio Loan (No Collateral)",
    "subsidyType": "concessional_loan",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income limit.",
      "minAge": 18,
      "maxAge": 55,
      "allowedPurposes": [
        "start_business",
        "expand_business",
        "equipment_purchase"
      ],
      "minProjectCost": 25000,
      "maxProjectCost": 1000000,
      "maxFinancingPercentage": 85,
      "promoterContributionMinPct": 15,
      "genderPreference": "female_only",
      "specialTargetGroups": [
        "Women Beauticians"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 25000,
      "maxLoanAmount": 850000,
      "interestRateStandard": 8.25,
      "interestRateConcessionalWomen": 8,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 6,
      "maxTenureYears": 7,
      "subsidyDetails": "Concessional interest rate for women wellness businesses."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      },
      {
        "id": "beautician_cert",
        "name": "Beautician Course Certificate / Experience Proof",
        "hindiName": "ब्यूटीशियन कोर्स प्रमाण पत्र",
        "required": false,
        "category": "education",
        "description": "From certified beauty institute."
      }
    ],
    "channelPartnerTypes": [
      "PSB"
    ],
    "applicationPathway": "Apply through any State Bank of India branch under the BMB cell.",
    "officialSourceUrl": "https://sbi.co.in/",
    "gazetteNotificationRef": "SBI/BMB/SHRINGAAR/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "mudra-tarun-plus",
    "code": "MUDRA-TARUN-PLUS-37",
    "name": "PMMY Tarun Plus Scheme (₹10L to ₹20L)",
    "hindiName": "प्रधानमंत्री मुद्रा योजना (तरुण प्लस श्रेणी ₹10 लाख से ₹20 लाख)",
    "issuingAgency": "DFS / MUDRA",
    "agencyFullName": "Department of Financial Services, Ministry of Finance",
    "schemeType": "term_loan",
    "description": "Newly notified Union Budget category of Pradhan Mantri Mudra Yojana for entrepreneurs who have successfully repaid previous Tarun loans, offering credit from ₹10 Lakhs to ₹20 Lakhs.",
    "hindiDescription": "उन उद्यमियों के लिए केंद्रीय बजट में घोषित नई मुद्रा श्रेणी जिन्होंने पूर्व तरुण ऋण का सफलतापूर्वक भुगतान किया है, ₹10 लाख से ₹20 लाख तक का संपार्श्विक-मुक्त ऋण।",
    "keyBenefits": [
      "Collateral-free loan from ₹10.00 Lakhs up to ₹20.00 Lakhs",
      "100% guarantee coverage under Credit Guarantee Fund for Micro Units (CGFMU)",
      "For graduating entrepreneurs to scale up machinery, retail space, and workforce",
      "Repayment tenure up to 7 years with reasonable moratorium"
    ],
    "hindiKeyBenefits": [
      "बिना किसी गारंटी के ₹10 लाख से ₹20 लाख तक का ऋण",
      "सीजीएफएमयू द्वारा शत-प्रतिशत क्रेडिट गारंटी सुरक्षा",
      "पूर्व ऋण का सफल भुगतान करने वाले उद्यमियों हेतु विशेष प्रोत्साहन"
    ],
    "targetBeneficiaries": [
      "Graduating Micro Entrepreneurs, Small Manufacturers, Tech Service Providers"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "MUDRA Tarun Plus (₹10L–₹20L Collateral-Free)",
    "subsidyType": "concessional_loan",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General_EWS",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "Satisfactory track record on previous Tarun loan.",
      "minAge": 18,
      "maxAge": 65,
      "allowedPurposes": [
        "expand_business",
        "equipment_purchase",
        "large_project"
      ],
      "minProjectCost": 1000000,
      "maxProjectCost": 2000000,
      "maxFinancingPercentage": 90,
      "promoterContributionMinPct": 10,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Scaling MSE Entrepreneurs"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 1000000,
      "maxLoanAmount": 1800000,
      "interestRateStandard": 8.5,
      "interestRateConcessionalWomen": 8,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 6,
      "maxTenureYears": 7,
      "subsidyDetails": "Backed by Central CGFMU Guarantee Cover."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "udyam_cert",
        "name": "Udyam Registration Certificate",
        "hindiName": "उद्यम पंजीकरण प्रमाण पत्र",
        "required": false,
        "category": "project",
        "description": "MSME registration certificate."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      },
      {
        "id": "previous_mudra_noc",
        "name": "Previous Tarun MUDRA Repayment Track Record / NOC",
        "hindiName": "पूर्व तरुण ऋण भुगतान प्रमाण / एनओसी",
        "required": true,
        "category": "bank",
        "description": "Showing on-time closure of prior loan."
      }
    ],
    "channelPartnerTypes": [
      "PSB",
      "RRB",
      "NBFC_MFI"
    ],
    "applicationPathway": "Apply online via UdyamiMitra portal (udyamimitra.in) or any commercial bank.",
    "officialSourceUrl": "https://www.mudra.org.in/",
    "gazetteNotificationRef": "DFS/PMMY/TARUN-PLUS/2024-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "pmmsy-fisheries",
    "code": "PMMSY-FISH-38",
    "name": "Pradhan Mantri Matsya Sampada Yojana (PMMSY)",
    "hindiName": "प्रधानमंत्री मत्स्य संपदा योजना (पीएमएमएसवाई)",
    "issuingAgency": "Department of Fisheries",
    "agencyFullName": "Ministry of Fisheries, Animal Husbandry and Dairying",
    "schemeType": "subsidy_grant",
    "description": "Revolutionizes fish farming and processing with 40% to 60% capital subsidy for biofloc systems, aquaculture ponds, insulated ice boxes, and motorized fishing boats.",
    "hindiDescription": "मत्स्य पालन, बायोफ्लॉक यूनिट, मछली तालाब निर्माण एवं कोल्ड चेन वाहनों हेतु 40% से 60% तक की भारी सरकारी सब्सिडी।",
    "keyBenefits": [
      "60% capital subsidy for SC, ST, and Women beneficiaries",
      "40% capital subsidy for General and OBC beneficiaries",
      "Assistance for modern Biofloc tanks, RAS, feed mills, and refrigerated three-wheelers",
      "Credit-linked bank loans with interest subvention"
    ],
    "hindiKeyBenefits": [
      "एससी, एसटी एवं महिला लाभार्थियों को 60% की सीधी सरकारी सब्सिडी",
      "अन्य लाभार्थियों को 40% तक पूंजीगत सब्सिडी",
      "बायोफ्लॉक, मछली चारा मिल एवं शीत गृह वाहनों हेतु अनुदान"
    ],
    "targetBeneficiaries": [
      "Fishers, Fish Farmers, Self-Help Groups, Coastal & Inland Aquaculture Entrepreneurs"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "Fisheries Mega Subsidy (Up to 60% Govt Subsidy)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General_EWS",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income limit.",
      "minAge": 18,
      "maxAge": 65,
      "allowedPurposes": [
        "start_business",
        "equipment_purchase",
        "food_processing"
      ],
      "minProjectCost": 50000,
      "maxProjectCost": 5000000,
      "maxFinancingPercentage": 90,
      "promoterContributionMinPct": 10,
      "genderPreference": "female_priority",
      "specialTargetGroups": [
        "Fish Farmers",
        "Coastal Fisherwomen"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 50000,
      "maxLoanAmount": 4500000,
      "interestRateStandard": 7,
      "interestRateConcessionalWomen": 6.5,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 6,
      "maxTenureYears": 7,
      "subsidyDetails": "Up to 60% non-repayable Central Government grant."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      },
      {
        "id": "fisheries_card",
        "name": "Fisherman ID / Lease of Water Body",
        "hindiName": "मछुवारा पहचान पत्र / तालाब पट्टा",
        "required": true,
        "category": "project",
        "description": "Proof of fishing trade or water lease."
      }
    ],
    "channelPartnerTypes": [
      "PSB",
      "RRB",
      "SCA"
    ],
    "applicationPathway": "Apply through District Fisheries Officer or online at pmmsy.dof.gov.in.",
    "officialSourceUrl": "https://pmmsy.dof.gov.in/",
    "gazetteNotificationRef": "DoF/PMMSY/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "ahidf-livestock",
    "code": "AHIDF-ANIMAL-39",
    "name": "Animal Husbandry Infrastructure Development Fund (AHIDF)",
    "hindiName": "पशुपालन अवसंरचना विकास निधि (एएचआईडीएफ)",
    "issuingAgency": "DAHD",
    "agencyFullName": "Department of Animal Husbandry & Dairying, Ministry of Fisheries",
    "schemeType": "term_loan",
    "description": "Offers 3% interest subvention and 25% credit guarantee for establishing meat processing units, animal feed plants, and breed multiplication farms.",
    "hindiDescription": "डेयरी प्रसंस्करण, मांस प्रसंस्करण, पशु आहार संयंत्र एवं नस्ल सुधार फार्म स्थापित करने हेतु 3% ब्याज छूट एवं ₹750 करोड़ क्रेडिट गारंटी।",
    "keyBenefits": [
      "3% interest rate subvention on bank loan for up to 8 years",
      "25% credit guarantee cover under Credit Guarantee Fund Trust",
      "Up to 90% bank loan financing from scheduled banks",
      "Moratorium up to 2 years on principal repayment"
    ],
    "hindiKeyBenefits": [
      "बैंक ऋण पर 8 वर्षों तक 3% की वार्षिक ब्याज सबवेंशन",
      "क्रेडिट गारंटी फंड ट्रस्ट द्वारा 25% गारंटी सुरक्षा",
      "2 वर्ष तक का मूलधन मोराटोरियम"
    ],
    "targetBeneficiaries": [
      "Individual Entrepreneurs, FPOs, Dairy Cooperatives, Micro Enterprises"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "AHIDF Animal Infrastructure (3% Interest Subvention)",
    "subsidyType": "concessional_loan",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income ceiling.",
      "minAge": 18,
      "maxAge": 65,
      "allowedPurposes": [
        "large_project",
        "start_business",
        "equipment_purchase"
      ],
      "minProjectCost": 500000,
      "maxProjectCost": 50000000,
      "maxFinancingPercentage": 90,
      "promoterContributionMinPct": 10,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Livestock Entrepreneurs",
        "Dairy FPOs"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 500000,
      "maxLoanAmount": 45000000,
      "interestRateStandard": 6.5,
      "interestRateConcessionalWomen": 6,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 24,
      "maxTenureYears": 8,
      "subsidyDetails": "3% annual interest subvention paid by DAHD."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "udyam_cert",
        "name": "Udyam Registration Certificate",
        "hindiName": "उद्यम पंजीकरण प्रमाण पत्र",
        "required": false,
        "category": "project",
        "description": "MSME registration certificate."
      }
    ],
    "channelPartnerTypes": [
      "PSB",
      "RRB"
    ],
    "applicationPathway": "Apply online on the AHIDF portal (ahidf.udyamimitra.in).",
    "officialSourceUrl": "https://ahidf.udyamimitra.in/",
    "gazetteNotificationRef": "DAHD/AHIDF/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "nlm-poultry-piggery",
    "code": "NLM-POULTRY-40",
    "name": "National Livestock Mission (NLM) - Rural Poultry & Piggery",
    "hindiName": "राष्ट्रीय पशुधन मिशन (एनएलएम) - ग्रामीण कुक्कुट एवं शूकर पालन",
    "issuingAgency": "DAHD",
    "agencyFullName": "Department of Animal Husbandry and Dairying",
    "schemeType": "subsidy_grant",
    "description": "Provides 50% capital subsidy directly into bank loan accounts for establishing parent poultry breeding farms, hatcheries, and piggery breeding units.",
    "hindiDescription": "ग्रामीण कुक्कुट (मुर्गी पालन) एवं शूकर पालन प्रजनन फार्म स्थापित करने हेतु 50% सीधी पूंजीगत सरकारी सब्सिडी (अधिकतम ₹25 लाख)।",
    "keyBenefits": [
      "50% one-time capital subsidy up to ₹25.00 Lakhs for poultry units",
      "50% capital subsidy up to ₹30.00 Lakhs for piggery breeding units",
      "Remaining 50% financed via bank loan and 10% entrepreneur equity",
      "Training and health certification provided by District Veterinary Officer"
    ],
    "hindiKeyBenefits": [
      "कुक्कुट फार्म हेतु ₹25 लाख एवं शूकर फार्म हेतु ₹30 लाख तक 50% सीधी सब्सिडी",
      "मात्र 10% उद्यमी अंशदान, शेष बैंक ऋण",
      "जिला पशुपालन विभाग द्वारा निःशुल्क तकनीकी प्रशिक्षण"
    ],
    "targetBeneficiaries": [
      "Rural Youth, Women Self-Help Groups, Small Farmers, Tribal Breeders"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "NLM Poultry/Piggery Grant (50% Direct Subsidy)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income ceiling.",
      "minAge": 18,
      "maxAge": 60,
      "allowedPurposes": [
        "start_business",
        "equipment_purchase",
        "micro_project"
      ],
      "minProjectCost": 100000,
      "maxProjectCost": 5000000,
      "maxFinancingPercentage": 90,
      "promoterContributionMinPct": 10,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Poultry Breeders",
        "Livestock Farmers"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 100000,
      "maxLoanAmount": 4500000,
      "interestRateStandard": 7.5,
      "interestRateConcessionalWomen": 7,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 6,
      "maxTenureYears": 7,
      "subsidyDetails": "50% capital subsidy credited directly into loan account."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      },
      {
        "id": "land_possession",
        "name": "Land Ownership / Lease Agreement (Minimum 1 Acre)",
        "hindiName": "भूमि स्वामित्व / पट्टा विलेख",
        "required": true,
        "category": "project",
        "description": "For housing shed."
      }
    ],
    "channelPartnerTypes": [
      "PSB",
      "RRB"
    ],
    "applicationPathway": "Apply online via the NLM portal (nlm.udyamimitra.in).",
    "officialSourceUrl": "https://nlm.udyamimitra.in/",
    "gazetteNotificationRef": "DAHD/NLM/2023-25",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "aif-agri-infra",
    "code": "AIF-AGRI-41",
    "name": "Agriculture Infrastructure Fund (AIF)",
    "hindiName": "कृषि अवसंरचना कोष (एआईएफ)",
    "issuingAgency": "Ministry of Agriculture",
    "agencyFullName": "Department of Agriculture & Farmers Welfare",
    "schemeType": "term_loan",
    "description": "Medium to long-term debt financing for post-harvest management infrastructure, cold stores, silos, assaying units, and sorting-grading packhouses.",
    "hindiDescription": "फसल कटाई के बाद प्रबंधन, कोल्ड स्टोरेज, साइलो, सॉर्टिंग-ग्रेडिंग इकाइयों एवं प्राथमिक प्रसंस्करण हेतु 3% ब्याज सबवेंशन पर ₹2 करोड़ तक का ऋण।",
    "keyBenefits": [
      "3% annual interest subvention on loans up to ₹2.00 Crores for up to 7 years",
      "Credit guarantee fee paid by government under CGTMSE",
      "Project cost coverage up to 90%",
      "Fast-track clearance through integrated portal with public sector banks"
    ],
    "hindiKeyBenefits": [
      "₹2 करोड़ तक के ऋण पर 7 वर्षों तक 3% ब्याज सबवेंशन",
      "सीजीटीएमएसई के तहत गारंटी शुल्क सरकार द्वारा देय",
      "कोल्ड स्टोरेज एवं प्राथमिक प्रसंस्करण हेतु सर्वश्रेष्ठ"
    ],
    "targetBeneficiaries": [
      "Agri-Entrepreneurs, Startups, FPOs, Primary Agricultural Credit Societies (PACS)"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "AIF Post-Harvest Fund (3% Subvention Up to ₹2 Cr)",
    "subsidyType": "concessional_loan",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income ceiling.",
      "minAge": 18,
      "maxAge": 70,
      "allowedPurposes": [
        "large_project",
        "equipment_purchase",
        "food_processing"
      ],
      "minProjectCost": 500000,
      "maxProjectCost": 20000000,
      "maxFinancingPercentage": 90,
      "promoterContributionMinPct": 10,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Post-Harvest Agri Entrepreneurs"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 500000,
      "maxLoanAmount": 18000000,
      "interestRateStandard": 6,
      "interestRateConcessionalWomen": 5.5,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 12,
      "maxTenureYears": 7,
      "subsidyDetails": "3% interest subvention for 7 years."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "udyam_cert",
        "name": "Udyam Registration Certificate",
        "hindiName": "उद्यम पंजीकरण प्रमाण पत्र",
        "required": false,
        "category": "project",
        "description": "MSME registration certificate."
      }
    ],
    "channelPartnerTypes": [
      "PSB",
      "RRB"
    ],
    "applicationPathway": "Apply online on the national AIF portal (agriinfra.dac.gov.in).",
    "officialSourceUrl": "https://agriinfra.dac.gov.in/",
    "gazetteNotificationRef": "MoA&FW/AIF/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "acabc-agri-clinic",
    "code": "ACABC-SCHEME-42",
    "name": "Agri-Clinics and Agri-Business Centres (ACABC) Scheme",
    "hindiName": "कृषि क्लिनिक एवं कृषि व्यवसाय केंद्र (एसीएबीसी) योजना",
    "issuingAgency": "Ministry of Agriculture & NABARD",
    "agencyFullName": "National Institute of Agricultural Extension Management (MANAGE) & NABARD",
    "schemeType": "subsidy_grant",
    "description": "Enables agricultural graduates, diploma holders, and biological science professionals to set up clinical testing labs, custom hiring centres, and input retail hubs with 36% to 44% capital subsidy.",
    "hindiDescription": "कृषि स्नातकों एवं डिप्लोमा धारकों को मृदा परीक्षण लैब, कस्टम हायरिंग सेंटर एवं कृषि इनपुट केंद्र स्थापित करने हेतु 36% से 44% तक पूंजीगत सब्सिडी।",
    "keyBenefits": [
      "44% composite subsidy for Women, SC, ST, and NE/Hilly areas entrepreneurs",
      "36% composite subsidy for all other male general categories",
      "Free 45-day residential training at MANAGE nodal training institutes",
      "Project cost ceiling up to ₹20.00 Lakhs for individuals & ₹1.00 Crore for groups"
    ],
    "hindiKeyBenefits": [
      "महिलाओं, एससी एवं एसटी को 44% तक की पूंजीगत सब्सिडी",
      "अन्य सामान्य श्रेणियों को 36% तक कंपोजिट सब्सिडी",
      "मैनेज (MANAGE) द्वारा 45 दिन का निःशुल्क आवासीय प्रशिक्षण"
    ],
    "targetBeneficiaries": [
      "Agriculture Graduates, Agri Diploma Holders, Science Graduates in Botany/Zoology"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "Agri-Clinic Venture Subsidy (Up to 44% Subsidy)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General_EWS",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "Agricultural qualification.",
      "minAge": 18,
      "maxAge": 55,
      "allowedPurposes": [
        "start_business",
        "equipment_purchase",
        "micro_project"
      ],
      "minProjectCost": 100000,
      "maxProjectCost": 2000000,
      "maxFinancingPercentage": 85,
      "promoterContributionMinPct": 15,
      "genderPreference": "female_priority",
      "specialTargetGroups": [
        "Agri Graduates",
        "Custom Hiring Operators"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 100000,
      "maxLoanAmount": 1700000,
      "interestRateStandard": 7.5,
      "interestRateConcessionalWomen": 7,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 6,
      "maxTenureYears": 7,
      "subsidyDetails": "Up to 44% composite subsidy back-ended by NABARD."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      },
      {
        "id": "degree_cert",
        "name": "Degree / Diploma Certificate in Agriculture or Allied Sciences",
        "hindiName": "कृषि डिग्री / डिप्लोमा प्रमाण पत्र",
        "required": true,
        "category": "education",
        "description": "From ICAR/UGC approved university."
      }
    ],
    "channelPartnerTypes": [
      "PSB",
      "RRB"
    ],
    "applicationPathway": "Enroll for MANAGE training and submit DPR through partner commercial bank.",
    "officialSourceUrl": "https://www.agriclinics.net/",
    "gazetteNotificationRef": "MoA/ACABC/2023-25",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "pm-kusum-component-c",
    "code": "PM-KUSUM-SOLAR-43",
    "name": "PM-KUSUM (Component-C Feeder Solarization)",
    "hindiName": "पीएम-कुसुम योजना (घटक-सी सोलर फीडर एवं कृषि सूक्ष्म संयंत्र)",
    "issuingAgency": "MNRE",
    "agencyFullName": "Ministry of New and Renewable Energy",
    "schemeType": "subsidy_grant",
    "description": "Subsidizes grid-connected solar power plants on barren agricultural land, enabling farmers and rural entrepreneurs to sell clean solar electricity to DISCOMs.",
    "hindiDescription": "बंजर कृषि भूमि पर 500 किलोवाट से 2 मेगावाट तक के सोलर पावर प्लांट स्थापित कर डिस्कॉम को बिजली बेचकर नियमित आय अर्जित करने हेतु 30% सब्सिडी।",
    "keyBenefits": [
      "Central Financial Assistance (CFA) up to 30% of benchmark cost",
      "Guaranteed 25-year Power Purchase Agreement (PPA) with State Electricity DISCOMs",
      "Bank loans available for 70% of project cost under Priority Sector Lending",
      "Steady recurring revenue of ₹4.00 to ₹6.00 Lakhs per MW annually"
    ],
    "hindiKeyBenefits": [
      "बेंचमार्क लागत का 30% तक केंद्रीय वित्तीय अनुदान (CFA)",
      "राज्य डिस्कॉम के साथ 25 वर्षों का सुरक्षित बिजली खरीद अनुबंध (PPA)",
      "बंजर जमीन पर सौर ऊर्जा से नियमित मासिक कमाई"
    ],
    "targetBeneficiaries": [
      "Farmers, Groups of Farmers, Cooperatives, Panchayats, Rural Clean-Energy Startups"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "PM-KUSUM Solar Feeder Plant (30% Central Subsidy)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income limit.",
      "minAge": 18,
      "maxAge": 70,
      "allowedPurposes": [
        "large_project",
        "equipment_purchase",
        "transport_green"
      ],
      "minProjectCost": 500000,
      "maxProjectCost": 20000000,
      "maxFinancingPercentage": 90,
      "promoterContributionMinPct": 10,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Rural Solar Entrepreneurs"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 500000,
      "maxLoanAmount": 18000000,
      "interestRateStandard": 7.5,
      "interestRateConcessionalWomen": 7,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 12,
      "maxTenureYears": 10,
      "subsidyDetails": "30% Central CFA + 30% State Subsidy in priority states."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      },
      {
        "id": "land_revenue_712",
        "name": "Land Ownership Records (7/12 / Jamabandi)",
        "hindiName": "भूमि जमाबंदी / खतौनी नकल",
        "required": true,
        "category": "project",
        "description": "Clear title non-cultivable/cultivable land."
      }
    ],
    "channelPartnerTypes": [
      "PSB",
      "RRB"
    ],
    "applicationPathway": "Apply through State Nodal Renewable Energy Agency (e.g. MEDA, RREC, UPNEDA).",
    "officialSourceUrl": "https://pmkusum.mnre.gov.in/",
    "gazetteNotificationRef": "MNRE/KUSUM/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "rkvy-raftaar-agri",
    "code": "RKVY-RAFTAAR-44",
    "name": "RKVY-RAFTAAR Agri-Entrepreneurship Incubation",
    "hindiName": "आरकेवीवाई-रफ्तार कृषि उद्यमिता इनक्यूबेशन योजना",
    "issuingAgency": "Ministry of Agriculture",
    "agencyFullName": "Department of Agriculture, Cooperation & Farmers Welfare",
    "schemeType": "subsidy_grant",
    "description": "Provides ₹5.00 Lakhs grant-in-aid to idea-stage innovators and ₹25.00 Lakhs grant to early-stage agritech startups for prototype development, packaging, and commercial pilot runs.",
    "hindiDescription": "कृषि-स्टार्टअप्स को प्रोटोटाइप विकास हेतु ₹5 लाख एवं प्रारंभिक चरण के कृषि उद्यमों को ₹25 लाख का 100% गैर-वापसी योग्य सरकारी अनुदान।",
    "keyBenefits": [
      "Idea Stage (Pre-Seed): 100% grant-in-aid up to ₹5.00 Lakhs with ₹10,000/month stipend",
      "Seed Stage: Grant-in-aid up to ₹25.00 Lakhs (85% grant, 15% startup equity)",
      "Intensive 2-month incubation at IARI, MANAGE, or partner Agri-Business Incubators",
      "Zero debt burden, pure equity-free grant"
    ],
    "hindiKeyBenefits": [
      "विचार चरण में ₹5 लाख तक का 100% सरकारी अनुदान एवं ₹10,000 मासिक वजीफा",
      "स्टार्टअप चरण में ₹25 लाख तक की वित्तीय सहायता",
      "बिना किसी कर्ज (इक्विटी-फ्री ग्रांट) के उपलब्ध"
    ],
    "targetBeneficiaries": [
      "Agri-Tech Innovators, Rural Students, Post-Harvest Startups, Organic Food Formulators"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "RKVY Agri-Tech Grant (Up to ₹25 Lakhs 100% Grant)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income limit.",
      "minAge": 18,
      "maxAge": 45,
      "allowedPurposes": [
        "start_business",
        "micro_project",
        "food_processing"
      ],
      "minProjectCost": 100000,
      "maxProjectCost": 2500000,
      "maxFinancingPercentage": 100,
      "promoterContributionMinPct": 0,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Agri-Tech Innovators"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 100000,
      "maxLoanAmount": 2500000,
      "interestRateStandard": 0,
      "interestRateConcessionalWomen": 0,
      "rebateOnPromptRepaymentPct": 0,
      "maxMoratoriumMonths": 0,
      "maxTenureYears": 0,
      "subsidyDetails": "Pure grant-in-aid funded by Ministry of Agriculture."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "pitch_deck",
        "name": "Agri-Business Prototype Pitch Deck & Financial Forecast",
        "hindiName": "बिजनेस प्लान एवं पिच डेक",
        "required": true,
        "category": "project",
        "description": "Outlining value proposition."
      }
    ],
    "channelPartnerTypes": [
      "PSB",
      "SCA"
    ],
    "applicationPathway": "Apply online at rkvy.nic.in or through partner Knowledge Partners (IARI, MANAGE, CCS HAU).",
    "officialSourceUrl": "https://rkvy.nic.in/",
    "gazetteNotificationRef": "MoA/RKVY-RAFTAAR/2023-25",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "midh-horticulture",
    "code": "MIDH-HORTI-45",
    "name": "Mission for Integrated Development of Horticulture (MIDH)",
    "hindiName": "एकीकृत बागवानी विकास मिशन (एमआईडीएच)",
    "issuingAgency": "Ministry of Agriculture",
    "agencyFullName": "Department of Agriculture & Farmers Welfare",
    "schemeType": "subsidy_grant",
    "description": "Offers 35% to 50% capital investment subsidy for constructing green shade net houses, polyhouses, mushrooms production units, and cold storage packhouses.",
    "hindiDescription": "पॉलीहाउस, शेडनेट हाउस, मशरूम उत्पादन इकाइयों एवं हॉर्टिकल्चर पैकहाउस निर्माण हेतु 35% से 50% तक पूंजीगत सब्सिडी।",
    "keyBenefits": [
      "50% subsidy for protected cultivation (Polyhouse & Shade-net structures)",
      "50% subsidy up to ₹8.00 Lakhs for specialized mushroom spawn production",
      "35% to 50% subsidy on integrated packhouses with sorting, grading, and washing lines",
      "High return on investment for small landholders"
    ],
    "hindiKeyBenefits": [
      "पॉलीहाउस एवं शेडनेट हाउस निर्माण पर 50% तक की भारी सब्सिडी",
      "मशरूम उत्पादन एवं स्पॉन लैब हेतु 50% तक अनुदान",
      "सॉर्टिंग-ग्रेडिंग पैकहाउस पर 35% से 50% सहायता"
    ],
    "targetBeneficiaries": [
      "Horticulture Farmers, Floriculture Growers, Mushroom Cultivators, Rural Youth"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "Horticulture Protected Farming (Up to 50% Subsidy)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income ceiling.",
      "minAge": 18,
      "maxAge": 65,
      "allowedPurposes": [
        "start_business",
        "expand_business",
        "equipment_purchase"
      ],
      "minProjectCost": 50000,
      "maxProjectCost": 5000000,
      "maxFinancingPercentage": 85,
      "promoterContributionMinPct": 15,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Polyhouse Farmers",
        "Mushroom Growers"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 50000,
      "maxLoanAmount": 4250000,
      "interestRateStandard": 7.5,
      "interestRateConcessionalWomen": 7,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 6,
      "maxTenureYears": 7,
      "subsidyDetails": "35% to 50% back-ended capital investment subsidy."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      },
      {
        "id": "income_cert",
        "name": "Family Income Certificate",
        "hindiName": "पारिवारिक आय प्रमाण पत्र",
        "required": true,
        "category": "income",
        "description": "Issued by Tehsildar / SDM."
      }
    ],
    "channelPartnerTypes": [
      "PSB",
      "RRB"
    ],
    "applicationPathway": "Apply through District Horticulture Officer (DHO) or state horticulture portal.",
    "officialSourceUrl": "https://midh.gov.in/",
    "gazetteNotificationRef": "MoA/MIDH/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "pmksy-food-parks",
    "code": "PMKSY-AGRO-46",
    "name": "Pradhan Mantri Kisan Sampada Yojana (PMKSY)",
    "hindiName": "प्रधानमंत्री किसान संपदा योजना (पीएमकेएसवाई)",
    "issuingAgency": "MoFPI",
    "agencyFullName": "Ministry of Food Processing Industries",
    "schemeType": "subsidy_grant",
    "description": "Provides 35% to 50% grant-in-aid for creating agro-processing clusters, preservation infrastructure, and modern food manufacturing factories.",
    "hindiDescription": "एग्रो-प्रोसेसिंग क्लस्टर एवं आधुनिक खाद्य प्रसंस्करण कारखाने स्थापित करने हेतु 35% से 50% तक का गैर-वापसी योग्य सरकारी सहायता अनुदान।",
    "keyBenefits": [
      "Grant-in-aid up to 35% of eligible project cost for general areas (Up to ₹5.00 Crores)",
      "Grant-in-aid up to 50% for SC/ST and Difficult/Hilly areas",
      "Covers processing machinery, cold chain, ripening chambers, and quality testing labs",
      "Directly links farm gates with high-value retail supermarket chains"
    ],
    "hindiKeyBenefits": [
      "सामान्य क्षेत्रों में 35% एवं एससी/एसटी/पहाड़ी क्षेत्रों में 50% तक सीधा सरकारी अनुदान",
      "अधिकतम ₹5 करोड़ तक का सहायता अनुदान",
      "मशीनरी, कोल्ड चेन एवं पैकेजिंग लाइन पर लागू"
    ],
    "targetBeneficiaries": [
      "Food Processors, Agro-Entrepreneurs, Farmer Producer Companies (FPCs)"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "Food Factory Cluster Grant (Up to 50% / ₹5 Cr Grant)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income ceiling.",
      "minAge": 18,
      "maxAge": 70,
      "allowedPurposes": [
        "food_processing",
        "large_project",
        "equipment_purchase"
      ],
      "minProjectCost": 1000000,
      "maxProjectCost": 50000000,
      "maxFinancingPercentage": 85,
      "promoterContributionMinPct": 15,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Food Processing Factory Promoters"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 1000000,
      "maxLoanAmount": 42500000,
      "interestRateStandard": 7.5,
      "interestRateConcessionalWomen": 7,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 12,
      "maxTenureYears": 10,
      "subsidyDetails": "35% to 50% capital grant funded by MoFPI."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "udyam_cert",
        "name": "Udyam Registration Certificate",
        "hindiName": "उद्यम पंजीकरण प्रमाण पत्र",
        "required": false,
        "category": "project",
        "description": "MSME registration certificate."
      }
    ],
    "channelPartnerTypes": [
      "PSB"
    ],
    "applicationPathway": "Submit proposal online through SAMPADA portal (mofpi.gov.in) against active Expression of Interest.",
    "officialSourceUrl": "https://mofpi.gov.in/",
    "gazetteNotificationRef": "MoFPI/PMKSY/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "dairy-didf",
    "code": "DIDF-DAIRY-47",
    "name": "Dairy Processing and Infrastructure Development Fund (DIDF)",
    "hindiName": "डेयरी प्रसंस्करण एवं अवसंरचना विकास निधि (डीआईडीएफ)",
    "issuingAgency": "DAHD & NDDB / NABARD",
    "agencyFullName": "National Dairy Development Board & NABARD",
    "schemeType": "term_loan",
    "description": "Concessional loan assistance with 2.5% interest subvention for setting up bulk milk coolers, milk chilling centres, ghee/cheese plants, and electronic milk testing units.",
    "hindiDescription": "डेयरी संयंत्रों, बल्क मिल्क कूलर, घी-पनीर विनिर्माण एवं इलेक्ट्रॉनिक दुग्ध परीक्षण केंद्रों हेतु 2.5% ब्याज सबवेंशन पर रियायती ऋण।",
    "keyBenefits": [
      "2.5% interest rate subvention on loan for up to 10 years",
      "Funding covers up to 80% of project cost",
      "Includes modern automated milk chilling, aseptic packaging, and refrigerated transport vans",
      "Transforms raw milk into high-margin curd, paneer, and probiotic beverages"
    ],
    "hindiKeyBenefits": [
      "10 वर्षों तक 2.5% की ब्याज सबवेंशन",
      "कुल लागत का 80% तक ऋण सहायता",
      "बल्क मिल्क कूलर एवं पैकेजिंग संयंत्रों हेतु आदर्श"
    ],
    "targetBeneficiaries": [
      "Dairy Entrepreneurs, Milk Producer Cooperatives, Village Women Milk SHGs"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "Dairy Processing Infrastructure (2.5% Subvention)",
    "subsidyType": "concessional_loan",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income limit.",
      "minAge": 18,
      "maxAge": 65,
      "allowedPurposes": [
        "start_business",
        "food_processing",
        "equipment_purchase"
      ],
      "minProjectCost": 200000,
      "maxProjectCost": 20000000,
      "maxFinancingPercentage": 80,
      "promoterContributionMinPct": 20,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Dairy Plant Operators"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 200000,
      "maxLoanAmount": 16000000,
      "interestRateStandard": 6.5,
      "interestRateConcessionalWomen": 6,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 12,
      "maxTenureYears": 10,
      "subsidyDetails": "2.5% interest subvention funded by DAHD through NABARD."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "udyam_cert",
        "name": "Udyam Registration Certificate",
        "hindiName": "उद्यम पंजीकरण प्रमाण पत्र",
        "required": false,
        "category": "project",
        "description": "MSME registration certificate."
      }
    ],
    "channelPartnerTypes": [
      "PSB",
      "RRB"
    ],
    "applicationPathway": "Apply through NDDB or designated commercial partner bank under DIDF guidelines.",
    "officialSourceUrl": "https://www.nddb.coop/",
    "gazetteNotificationRef": "DAHD/DIDF/2023-25",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "nhdp-weavers-mudra",
    "code": "NHDP-MUDRA-48",
    "name": "National Handloom Development Programme - Weavers Mudra",
    "hindiName": "राष्ट्रीय हथकरघा विकास कार्यक्रम - बुनकर मुद्रा योजना",
    "issuingAgency": "Ministry of Textiles",
    "agencyFullName": "Office of the Development Commissioner for Handlooms",
    "schemeType": "subsidy_grant",
    "description": "Provides concessional working capital and term loans to handloom weavers with 6% interest subvention and margin money assistance up to ₹25,000.",
    "hindiDescription": "हथकरघा बुनकरों को मात्र 6% रियायती ब्याज दर पर ऋण, 3 वर्षों तक ब्याज छूट एवं ₹25,000 तक की सीधी मार्जिन मनी सहायता।",
    "keyBenefits": [
      "Margin money assistance of ₹10,000 to ₹25,000 credited upfront into weaver bank account",
      "Concessional interest rate of 6% p.a. with remaining interest subvention paid by Ministry of Textiles",
      "Collateral-free loan guaranteed under Credit Guarantee Scheme for Handloom Weavers",
      "Flexible working capital limit up to ₹2.00 Lakhs via RuPay Weavers Credit Card"
    ],
    "hindiKeyBenefits": [
      "₹25,000 तक की सीधी मार्जिन मनी सरकारी सहायता",
      "मात्र 6% वार्षिक रियायती ब्याज दर (3 वर्ष तक ब्याज सबवेंशन)",
      "रुपे बुनकर क्रेडिट कार्ड के माध्यम से आसान कार्यशील पूंजी"
    ],
    "targetBeneficiaries": [
      "Handloom Weavers, Master Weavers, Handloom Cooperative Society Members"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "Weavers Mudra Scheme (6% Interest + ₹25k Margin Money)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "Weaver passbook holder.",
      "minAge": 18,
      "maxAge": 65,
      "allowedPurposes": [
        "artisan_toolkit",
        "working_capital",
        "micro_project"
      ],
      "minProjectCost": 25000,
      "maxProjectCost": 200000,
      "maxFinancingPercentage": 100,
      "promoterContributionMinPct": 0,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Handloom Weavers"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 25000,
      "maxLoanAmount": 200000,
      "interestRateStandard": 6,
      "interestRateConcessionalWomen": 6,
      "rebateOnPromptRepaymentPct": 0,
      "maxMoratoriumMonths": 0,
      "maxTenureYears": 3,
      "subsidyDetails": "Interest subvention of difference over 6% + ₹25,000 margin money grant."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "weaver_id",
        "name": "Weaver Pehchan Card / Yarn Passbook",
        "hindiName": "बुनकर पहचान कार्ड / यार्न पासबुक",
        "required": true,
        "category": "project",
        "description": "Issued by DC (Handlooms)."
      }
    ],
    "channelPartnerTypes": [
      "PSB",
      "RRB",
      "SCA"
    ],
    "applicationPathway": "Apply at Weavers Service Centre (WSC) or nearest nationalized bank branch.",
    "officialSourceUrl": "https://handlooms.nic.in/",
    "gazetteNotificationRef": "MoT/NHDP/MUDRA/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "samarth-textile-skill",
    "code": "SAMARTH-TEX-49",
    "name": "SAMARTH Scheme for Capacity Building in Textile Sector",
    "hindiName": "समर्थ (SAMARTH) वस्त्र क्षेत्र क्षमता निर्माण एवं कौशल योजना",
    "issuingAgency": "Ministry of Textiles",
    "agencyFullName": "Ministry of Textiles, Government of India",
    "schemeType": "subsidy_grant",
    "description": "Provides 100% government-funded skill certification and guaranteed wage/self-employment placement in spinning, weaving, garment stitching, and computerized embroidery.",
    "hindiDescription": "वस्त्र उद्योग, परिधान सिलाई एवं कंप्यूटर कढ़ाई में 100% निःशुल्क प्रमाणन प्रशिक्षण एवं न्यूनतम 70% रोजगार/स्वरोजगार गारंटी।",
    "keyBenefits": [
      "100% free biometric-verified training adhering to National Skill Qualification Framework (NSQF)",
      "Guaranteed post-training bank credit linkages under Mudra/Stand-Up India for self-employment",
      "Daily transportation/food allowance for marginalized and rural participants",
      "Assessment and certification by accredited Textile Sector Skill Councils"
    ],
    "hindiKeyBenefits": [
      "100% निःशुल्क एनएसक्यूएफ स्तर का तकनीकी वस्त्र प्रशिक्षण",
      "प्रशिक्षण उपरांत मुद्रा योजना के अंतर्गत बैंक ऋण एवं सिलाई मशीन सहायता",
      "प्रशिक्षार्थियों को दैनिक भोजन व यात्रा भत्ता"
    ],
    "targetBeneficiaries": [
      "Women, Traditional Weavers, Unemployed Rural Youth, SC/ST Tailors"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "SAMARTH Textile Skill & Self-Employment (100% Free)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income limit.",
      "minAge": 18,
      "maxAge": 45,
      "allowedPurposes": [
        "start_business",
        "artisan_toolkit"
      ],
      "minProjectCost": 10000,
      "maxProjectCost": 200000,
      "maxFinancingPercentage": 100,
      "promoterContributionMinPct": 0,
      "genderPreference": "female_priority",
      "specialTargetGroups": [
        "Women Garment Workers",
        "Youth Tailors"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 10000,
      "maxLoanAmount": 200000,
      "interestRateStandard": 0,
      "interestRateConcessionalWomen": 0,
      "rebateOnPromptRepaymentPct": 0,
      "maxMoratoriumMonths": 0,
      "maxTenureYears": 0,
      "subsidyDetails": "100% centrally sponsored capacity building grant."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB"
    ],
    "applicationPathway": "Register online on the official SAMARTH portal (samarth-textiles.gov.in).",
    "officialSourceUrl": "https://samarth-textiles.gov.in/",
    "gazetteNotificationRef": "MoT/SAMARTH/2023-25",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "chcds-handloom-cluster",
    "code": "CHCDS-MEGA-50",
    "name": "Comprehensive Handloom Cluster Development Scheme (CHCDS)",
    "hindiName": "व्यापक हथकरघा क्लस्टर विकास योजना (मेगा क्लस्टर)",
    "issuingAgency": "Ministry of Textiles",
    "agencyFullName": "Office of the Development Commissioner for Handlooms",
    "schemeType": "subsidy_grant",
    "description": "Develops mega handloom clusters with investment up to ₹40.00 Crores, creating centralized dye houses, design testing labs, jacquard loom installations, and export marts.",
    "hindiDescription": "मेगा हथकरघा क्लस्टरों में ₹40 करोड़ तक का केंद्रीय निवेश, साझा रंगाई घर, कम्प्यूटरीकृत जैक्वार्ड करघे एवं निर्यात सहायता।",
    "keyBenefits": [
      "Up to ₹40.00 Crores central investment per mega cluster",
      "Individual weaver components include 80% subsidy on computerized pneumatic/jacquard looms",
      "Free eco-friendly chemical and vegetable dyes supplied through raw material banks",
      "Direct connection with international textile brands and national fashion councils"
    ],
    "hindiKeyBenefits": [
      "प्रति मेगा क्लस्टर ₹40 करोड़ तक की भारी सरकारी सहायता",
      "आधुनिक जैक्वार्ड करघे खरीदने पर 80% तक अनुदान",
      "कच्चा माल डिपो से रियायती दर पर धागा एवं रंग उपलब्ध"
    ],
    "targetBeneficiaries": [
      "Traditional Handloom Weavers and Cooperative Societies in Notified Mega Clusters (Varanasi, Sivasagar, Virudhunagar, Murshidabad, Prakasam, Godda)"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "Mega Handloom Cluster Scheme (Up to ₹40 Cr)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "Cluster residency.",
      "minAge": 18,
      "maxAge": 70,
      "allowedPurposes": [
        "artisan_toolkit",
        "equipment_purchase",
        "large_project"
      ],
      "minProjectCost": 100000,
      "maxProjectCost": 40000000,
      "maxFinancingPercentage": 80,
      "promoterContributionMinPct": 20,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Handloom Weavers"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 100000,
      "maxLoanAmount": 32000000,
      "interestRateStandard": 0,
      "interestRateConcessionalWomen": 0,
      "rebateOnPromptRepaymentPct": 0,
      "maxMoratoriumMonths": 0,
      "maxTenureYears": 0,
      "subsidyDetails": "80% grant for common infrastructure and modern looms."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB"
    ],
    "applicationPathway": "Apply through Weavers Service Centre or Cluster Implementing Agency.",
    "officialSourceUrl": "https://handlooms.nic.in/",
    "gazetteNotificationRef": "MoT/CHCDS/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "ahvy-handicrafts",
    "code": "AHVY-HANDI-51",
    "name": "Ambedkar Hastshilp Vikas Yojana (AHVY)",
    "hindiName": "अम्बेडकर हस्तशिल्प विकास योजना (एएचवीवाई)",
    "issuingAgency": "Ministry of Textiles",
    "agencyFullName": "Office of the Development Commissioner (Handicrafts)",
    "schemeType": "subsidy_grant",
    "description": "Mobilizes marginalized handicraft artisans into Self-Help Groups and Producer Enterprises, providing technology upgradation, design clinics, and toolkits up to ₹25,000.",
    "hindiDescription": "शिल्पकारों को स्वयं सहायता समूहों में संगठित कर आधुनिक औजार किट, डिजाइन कार्यशाला एवं हस्तशिल्प क्लस्टर विकास हेतु शत-प्रतिशत सहायता।",
    "keyBenefits": [
      "100% grant for modern artisanal toolkits up to ₹25,000 per artisan",
      "Design workshop and sample product development funded up to ₹10.00 Lakhs per cluster",
      "Participation in national craft bazaars and Dilli Haat with daily travel stipend",
      "Pehchan identity cards linked with national social security schemes"
    ],
    "hindiKeyBenefits": [
      "प्रति शिल्पकार ₹25,000 तक की आधुनिक टूलकिट शत-प्रतिशत निःशुल्क",
      "क्लस्टर हेतु ₹10 लाख तक की डिजाइन विकास कार्यशाला",
      "शिल्प मेलों में भाग लेने हेतु दैनिक यात्रा भत्ता"
    ],
    "targetBeneficiaries": [
      "Handicraft Artisans across Wood, Stone, Metal, Zari, Pottery, Cane and Bamboo Crafts"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "Ambedkar Handicraft Cluster Grant (100% Free Toolkits)",
    "subsidyType": "toolkit_grant",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "Practicing artisan.",
      "minAge": 18,
      "maxAge": 65,
      "allowedPurposes": [
        "artisan_toolkit",
        "start_business",
        "micro_project"
      ],
      "minProjectCost": 10000,
      "maxProjectCost": 500000,
      "maxFinancingPercentage": 100,
      "promoterContributionMinPct": 0,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Handicraft Artisans"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 10000,
      "maxLoanAmount": 500000,
      "interestRateStandard": 0,
      "interestRateConcessionalWomen": 0,
      "rebateOnPromptRepaymentPct": 0,
      "maxMoratoriumMonths": 0,
      "maxTenureYears": 0,
      "subsidyDetails": "100% Central grant for tools and cluster mobilization."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "pehchan_card",
        "name": "Pehchan Artisan ID Card",
        "hindiName": "पहचान शिल्पकार कार्ड",
        "required": true,
        "category": "project",
        "description": "Issued by DC Handicrafts."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB"
    ],
    "applicationPathway": "Apply through Assistant Director, Handicrafts Service Centre (HSC) or via handicrafts.nic.in.",
    "officialSourceUrl": "https://handicrafts.nic.in/",
    "gazetteNotificationRef": "MoT/AHVY/2023-25",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "silk-samagra-2",
    "code": "SILK-SAMAGRA-52",
    "name": "Silk Samagra 2 (Integrated Scheme for Development of Silk Industry)",
    "hindiName": "सिल्क समग्र-2 (रेशम उद्योग विकास एकीकृत योजना)",
    "issuingAgency": "Ministry of Textiles & Central Silk Board",
    "agencyFullName": "Central Silk Board",
    "schemeType": "subsidy_grant",
    "description": "Develops Mulberry, Tasar, Muga, and Eri sericulture enterprises with 50% to 75% capital subsidy for mulberry plantations, silkworm rearing sheds, and automatic reeling machines.",
    "hindiDescription": "शहतूत, तसर, मूगा एवं एरी रेशम कीट पालन, रियरिंग शेड निर्माण एवं स्वचालित रीलिंग मशीनों हेतु 50% से 75% तक सरकारी सब्सिडी।",
    "keyBenefits": [
      "75% subsidy for SC and ST sericulturists (50% for others)",
      "Subsidy up to ₹1.75 Lakhs for construction of scientifically ventilated rearing houses",
      "Assistance up to ₹35.00 Lakhs for automatic and semi-automatic silk reeling machine units",
      "Central Silk Board provides high-yielding disease-free silkworm seeds (Dfls)"
    ],
    "hindiKeyBenefits": [
      "एससी एवं एसटी रेशम पालकों को 75% तक सीधी पूंजीगत सब्सिडी",
      "वैज्ञानिक रेशम कीट पालन शेड निर्माण हेतु ₹1.75 लाख तक अनुदान",
      "स्वचालित रेशम रीलिंग मशीनों पर ₹35 लाख तक की सहायता"
    ],
    "targetBeneficiaries": [
      "Tribal and Rural Farmers in Sericulture Belts (KA, AP, TN, WB, AS, JH, OD, JK)"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "Central Silk Board Sericulture Subsidy (Up to 75%)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income limit.",
      "minAge": 18,
      "maxAge": 65,
      "allowedPurposes": [
        "start_business",
        "equipment_purchase",
        "artisan_toolkit"
      ],
      "minProjectCost": 25000,
      "maxProjectCost": 3500000,
      "maxFinancingPercentage": 85,
      "promoterContributionMinPct": 15,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Sericulturists",
        "Silk Reelers"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 25000,
      "maxLoanAmount": 2975000,
      "interestRateStandard": 7,
      "interestRateConcessionalWomen": 6.5,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 6,
      "maxTenureYears": 7,
      "subsidyDetails": "50% to 75% capital subsidy by Central Silk Board."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB",
      "RRB"
    ],
    "applicationPathway": "Apply through District Sericulture Officer or Central Silk Board regional office.",
    "officialSourceUrl": "https://csb.gov.in/",
    "gazetteNotificationRef": "CSB/SILK-SAMAGRA/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "jute-jrap",
    "code": "JUTE-JRAP-53",
    "name": "National Jute Board Resource & Artisan Support Scheme",
    "hindiName": "राष्ट्रीय जूट बोर्ड संसाधन एवं शिल्पकार प्रोत्साहन योजना",
    "issuingAgency": "Ministry of Textiles & National Jute Board",
    "agencyFullName": "National Jute Board",
    "schemeType": "equipment_toolkit",
    "description": "Provides modern specialized stitching machinery, lamination equipment, and raw jute fiber subsidies to women and micro-entrepreneurs producing eco-friendly jute bags and handicrafts.",
    "hindiDescription": "पर्यावरण-अनुकूल जूट बैग एवं हस्तशिल्प उत्पादकों को आधुनिक सिलाई मशीन, लैमिनेशन उपकरण एवं कच्चा जूट अनुदान (75% सहायता)।",
    "keyBenefits": [
      "Up to ₹1.50 Lakhs assistance for high-speed industrial sewing machines and cutting tables",
      "75% subsidy on advanced eco-friendly design training and branding",
      "Free retail kiosks at airport lounges, railway stations, and national exhibitions",
      "Enables substitution of banned single-use plastic bags"
    ],
    "hindiKeyBenefits": [
      "औद्योगिक सिलाई मशीन एवं कटर हेतु ₹1.5 लाख तक की सहायता",
      "डिजाइन प्रशिक्षण एवं ब्रांडिंग पर 75% तक सरकारी अनुदान",
      "हवाई अड्डों एवं रेलवे स्टेशनों पर निःशुल्क बिक्री कियोस्क"
    ],
    "targetBeneficiaries": [
      "Women Entrepreneurs, SHG Collectives, Eco-Friendly Diversified Jute Product Makers"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "Eco Jute Diversified Enterprise Grant (75% Support)",
    "subsidyType": "toolkit_grant",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income limit.",
      "minAge": 18,
      "maxAge": 60,
      "allowedPurposes": [
        "artisan_toolkit",
        "start_business",
        "micro_project"
      ],
      "minProjectCost": 15000,
      "maxProjectCost": 300000,
      "maxFinancingPercentage": 80,
      "promoterContributionMinPct": 20,
      "genderPreference": "female_priority",
      "specialTargetGroups": [
        "Jute Bag Makers",
        "Eco-Packaging Artisans"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 15000,
      "maxLoanAmount": 240000,
      "interestRateStandard": 0,
      "interestRateConcessionalWomen": 0,
      "rebateOnPromptRepaymentPct": 0,
      "maxMoratoriumMonths": 0,
      "maxTenureYears": 0,
      "subsidyDetails": "Capital equipment and training grant."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB"
    ],
    "applicationPathway": "Apply online at juteseva.gov.in or through local Jute Service Centres (JSC).",
    "officialSourceUrl": "https://www.juteseva.gov.in/",
    "gazetteNotificationRef": "NJB/JRAP/2023-25",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "textile-atufs",
    "code": "ATUFS-TEX-54",
    "name": "Amended Technology Upgradation Fund Scheme (ATUFS)",
    "hindiName": "संशोधित प्रौद्योगिकी उन्नयन कोष योजना (एटीयूएफएस)",
    "issuingAgency": "Ministry of Textiles",
    "agencyFullName": "Ministry of Textiles, Government of India",
    "schemeType": "subsidy_grant",
    "description": "Provides 15% capital investment subsidy for micro weaving and garmenting units purchasing benchmarked modern shuttleless looms and computerized embroidery machines.",
    "hindiDescription": "वस्त्र विनिर्माण, परिधान एवं आधुनिक शटललेस करघे स्थापित करने हेतु 15% पूंजीगत निवेश सब्सिडी (अधिकतम ₹30 लाख)।",
    "keyBenefits": [
      "Capital Investment Subsidy of 15% on benchmarked machinery (Up to ₹30.00 Lakhs)",
      "Direct benefit transfer through online i-TUFS tracking portal",
      "Covers shuttleless rapier looms, airjet looms, and computerized garment machinery",
      "Enhances fabric quality, speed, and export competitiveness"
    ],
    "hindiKeyBenefits": [
      "मानकीकृत आधुनिक मशीनरी पर 15% पूंजीगत सब्सिडी (अधिकतम ₹30 लाख)",
      "सीधे बैंक खाते में डीबीटी द्वारा भुगतान",
      "शटललेस करघे एवं आधुनिक परिधान निर्माण हेतु उपयुक्त"
    ],
    "targetBeneficiaries": [
      "Micro Weaving Units, Powerloom Upgraders, Small Garment Manufacturers"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "ATUFS Modern Textile Machinery Subsidy (15% Subsidy)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income ceiling.",
      "minAge": 18,
      "maxAge": 70,
      "allowedPurposes": [
        "equipment_purchase",
        "large_project"
      ],
      "minProjectCost": 200000,
      "maxProjectCost": 20000000,
      "maxFinancingPercentage": 85,
      "promoterContributionMinPct": 15,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Textile Entrepreneurs"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 200000,
      "maxLoanAmount": 17000000,
      "interestRateStandard": 7.5,
      "interestRateConcessionalWomen": 7,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 6,
      "maxTenureYears": 7,
      "subsidyDetails": "15% Capital Investment Subsidy (CIS) under Ministry of Textiles."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "udyam_cert",
        "name": "Udyam Registration Certificate",
        "hindiName": "उद्यम पंजीकरण प्रमाण पत्र",
        "required": false,
        "category": "project",
        "description": "MSME registration certificate."
      }
    ],
    "channelPartnerTypes": [
      "PSB"
    ],
    "applicationPathway": "Register on the i-TUFS portal (itufs.gov.in) with UID machine verification.",
    "officialSourceUrl": "https://itufs.gov.in/",
    "gazetteNotificationRef": "MoT/ATUFS/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "maha-cmegp",
    "code": "MAHA-CMEGP-55",
    "name": "Maharashtra Chief Minister Employment Generation Programme (CMEGP)",
    "hindiName": "महाराष्ट्र मुख्यमंत्री रोजगार निर्मिती कार्यक्रम (सीएमईजीपी)",
    "issuingAgency": "Govt of Maharashtra",
    "agencyFullName": "Industries Department, Government of Maharashtra",
    "schemeType": "subsidy_grant",
    "description": "Flagship credit-linked subsidy scheme offering up to 35% margin money subsidy for manufacturing projects up to ₹50 Lakhs and service units up to ₹20 Lakhs in Maharashtra.",
    "hindiDescription": "महाराष्ट्र में विनिर्माण हेतु ₹50 लाख एवं सेवा उद्योग हेतु ₹20 लाख तक के ऋण पर 25% से 35% तक की सीधी मार्जिन मनी सब्सिडी।",
    "keyBenefits": [
      "Up to 35% subsidy for SC, ST, Women, and Divyangjan in rural areas (25% in urban)",
      "Up to 25% subsidy for General/OBC category in rural areas (15% in urban)",
      "Covers projects up to ₹50.00 Lakhs (Manufacturing) and ₹20.00 Lakhs (Services)",
      "Only 5% to 10% promoter contribution required"
    ],
    "hindiKeyBenefits": [
      "ग्रामीण क्षेत्रों में एससी, एसटी, महिलाओं एवं दिव्यांगों को 35% सीधी सब्सिडी",
      "विनिर्माण हेतु ₹50 लाख एवं सेवा क्षेत्र हेतु ₹20 लाख तक ऋण",
      "मात्र 5% से 10% प्रमोटर अंशदान"
    ],
    "targetBeneficiaries": [
      "Unemployed Youth, Women, SC/ST, and Rural Entrepreneurs residing in Maharashtra"
    ],
    "jurisdictionLevel": "state",
    "applicableState": "Maharashtra",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "Maharashtra CMEGP (Up to 35% Govt Subsidy)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General_EWS",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "Domicile of Maharashtra.",
      "minAge": 18,
      "maxAge": 45,
      "allowedPurposes": [
        "start_business",
        "expand_business",
        "equipment_purchase"
      ],
      "minProjectCost": 100000,
      "maxProjectCost": 5000000,
      "maxFinancingPercentage": 95,
      "promoterContributionMinPct": 5,
      "genderPreference": "female_priority",
      "specialTargetGroups": [
        "Maharashtra Youth"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 100000,
      "maxLoanAmount": 4500000,
      "interestRateStandard": 7.5,
      "interestRateConcessionalWomen": 7,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 6,
      "maxTenureYears": 7,
      "subsidyDetails": "Up to 35% non-repayable margin money subsidy from Govt of Maharashtra."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      },
      {
        "id": "maha_domicile",
        "name": "Maharashtra Domicile Certificate",
        "hindiName": "महाराष्ट्र अधिवास प्रमाण पत्र",
        "required": true,
        "category": "identity",
        "description": "Proof of Maharashtra residence."
      }
    ],
    "channelPartnerTypes": [
      "PSB",
      "RRB",
      "SCA"
    ],
    "applicationPathway": "Apply online at maha-cmegp.gov.in and select nearest implementing bank branch.",
    "officialSourceUrl": "https://maha-cmegp.gov.in/",
    "gazetteNotificationRef": "GoM/CMEGP/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "maha-sant-rohidas",
    "code": "MAHA-LIDCOM-56",
    "name": "Maharashtra Sant Rohidas Leather Industries (LIDCOM) Scheme",
    "hindiName": "महाराष्ट्र संत रोहिदास चर्मोद्योग महामंडळ (लिडकॉम) योजना",
    "issuingAgency": "Govt of Maharashtra",
    "agencyFullName": "Sant Rohidas Leather Industries & Charmakar Development Corp (LIDCOM)",
    "schemeType": "micro_credit",
    "description": "Provides footwear kiosks, stitching machinery, and 50% capital subsidy to traditional Charmakar (leather-working) community members in Maharashtra.",
    "hindiDescription": "महाराष्ट्र के चर्मकार समुदाय के पारंपरिक कारीगरों को आधुनिक जूता-चप्पल सिलाई मशीन, फुटवियर कियोस्क एवं 50% पूंजीगत अनुदान।",
    "keyBenefits": [
      "50% government subsidy (Up to ₹50,000) for traditional leather artisans",
      "Readymade tin footwear kiosk allotted free of cost in municipal markets",
      "Working capital loan up to ₹1.00 Lakh at nominal 4% interest rate",
      "Comprehensive raw leather supply linkage"
    ],
    "hindiKeyBenefits": [
      "पारंपरिक चर्मकारों को 50% तक (₹50,000) का सीधा सरकारी अनुदान",
      "नगर पालिकाओं में निःशुल्क जूता-चप्पल मरम्मत/बिक्री कियोस्क",
      "मात्र 4% ब्याज दर पर कार्यशील पूंजी"
    ],
    "targetBeneficiaries": [
      "Charmakar Community Artisans (Cobblers, Footwear Craftsmen) in Maharashtra"
    ],
    "jurisdictionLevel": "state",
    "applicableState": "Maharashtra",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": false,
    "coverageBadge": "Maharashtra LIDCOM Leather Artisan Grant (50% Subsidy)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "SC"
      ],
      "maxAnnualFamilyIncome": 300000,
      "incomeCeilingNotes": "Income under ₹3.00 Lakhs.",
      "minAge": 18,
      "maxAge": 60,
      "allowedPurposes": [
        "artisan_toolkit",
        "start_business",
        "micro_project"
      ],
      "minProjectCost": 20000,
      "maxProjectCost": 200000,
      "maxFinancingPercentage": 100,
      "promoterContributionMinPct": 0,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Charmakar Artisans"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 20000,
      "maxLoanAmount": 150000,
      "interestRateStandard": 4,
      "interestRateConcessionalWomen": 4,
      "rebateOnPromptRepaymentPct": 0,
      "maxMoratoriumMonths": 3,
      "maxTenureYears": 3,
      "subsidyDetails": "50% state capital subsidy + 50% soft loan."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "sc_cert",
        "name": "SC Caste Certificate",
        "hindiName": "अनुसूचित जाति प्रमाण पत्र",
        "required": true,
        "category": "caste",
        "description": "Issued by competent revenue authority."
      },
      {
        "id": "income_cert",
        "name": "Family Income Certificate",
        "hindiName": "पारिवारिक आय प्रमाण पत्र",
        "required": true,
        "category": "income",
        "description": "Issued by Tehsildar / SDM."
      }
    ],
    "channelPartnerTypes": [
      "SCA"
    ],
    "applicationPathway": "Apply at District Office of LIDCOM or online on lidcom.gov.in.",
    "officialSourceUrl": "https://lidcom.gov.in/",
    "gazetteNotificationRef": "GoM/LIDCOM/2023-25",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "tn-needs",
    "code": "TN-NEEDS-57",
    "name": "Tamil Nadu New Entrepreneur-cum-Enterprise Development Scheme (NEEDS)",
    "hindiName": "तमिलनाडु नीड्स (NEEDS) शिक्षित युवा उद्यमी योजना",
    "issuingAgency": "Govt of Tamil Nadu",
    "agencyFullName": "Department of Industries and Commerce, Govt. of Tamil Nadu",
    "schemeType": "subsidy_grant",
    "description": "Assists first-generation educated youth in Tamil Nadu to establish manufacturing or service enterprises with 25% capital subsidy up to ₹75 Lakhs and 3% interest rebate.",
    "hindiDescription": "तमिलनाडु के शिक्षित युवाओं को नया उद्योग या सेवा केंद्र स्थापित करने हेतु 25% पूंजीगत सब्सिडी (अधिकतम ₹75 लाख) एवं 3% ब्याज छूट।",
    "keyBenefits": [
      "25% capital subsidy on project cost up to ₹75.00 Lakhs",
      "3% interest subvention for the entire repayment tenure",
      "Covers project cost from ₹10.00 Lakhs up to ₹5.00 Crores",
      "Mandatory EDP training conducted by Entrepreneurship Development Institute of Tamil Nadu (EDII)"
    ],
    "hindiKeyBenefits": [
      "परियोजना लागत पर 25% की पूंजीगत सब्सिडी (अधिकतम ₹75 लाख)",
      "पूरे ऋण कार्यकाल के दौरान 3% की ब्याज सबवेंशन",
      "₹10 लाख से ₹5 करोड़ तक की बड़ी परियोजनाओं हेतु आदर्श"
    ],
    "targetBeneficiaries": [
      "First-Generation Educated Entrepreneurs (Degree/Diploma holders) residing in Tamil Nadu"
    ],
    "jurisdictionLevel": "state",
    "applicableState": "Tamil Nadu",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "Tamil Nadu NEEDS Mega Subsidy (25% / Up to ₹75 Lakhs)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "Tamil Nadu resident.",
      "minAge": 21,
      "maxAge": 45,
      "allowedPurposes": [
        "start_business",
        "large_project",
        "equipment_purchase"
      ],
      "minProjectCost": 1000000,
      "maxProjectCost": 50000000,
      "maxFinancingPercentage": 90,
      "promoterContributionMinPct": 10,
      "genderPreference": "female_priority",
      "specialTargetGroups": [
        "First-Generation Graduates in TN"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 1000000,
      "maxLoanAmount": 45000000,
      "interestRateStandard": 6.5,
      "interestRateConcessionalWomen": 6,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 12,
      "maxTenureYears": 7,
      "subsidyDetails": "25% capital subsidy (up to ₹75L) + 3% interest rebate."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "tn_degree",
        "name": "Degree / Diploma Certificate",
        "hindiName": "डिग्री / डिप्लोमा प्रमाण पत्र",
        "required": true,
        "category": "education",
        "description": "Proof of graduation."
      }
    ],
    "channelPartnerTypes": [
      "PSB",
      "SCA"
    ],
    "applicationPathway": "Apply online on msmeonline.tn.gov.in through General Manager, District Industries Centre (DIC).",
    "officialSourceUrl": "https://msmeonline.tn.gov.in/needs/",
    "gazetteNotificationRef": "GoTN/MSME/NEEDS/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "tn-tahdco-sc-st",
    "code": "TN-TAHDCO-58",
    "name": "Tamil Nadu TAHDCO Economic Assistance Scheme for SC/ST",
    "hindiName": "तमिलनाडु ताडको (TAHDCO) एससी/एसटी आर्थिक सहायता योजना",
    "issuingAgency": "Govt of Tamil Nadu",
    "agencyFullName": "Tamil Nadu Adi Dravidar Housing & Development Corporation (TAHDCO)",
    "schemeType": "subsidy_grant",
    "description": "Provides 30% to 50% capital subsidy (up to ₹2.25 Lakhs) for Scheduled Caste and Scheduled Tribe individuals to set up clinics, commercial transport, and retail shops in Tamil Nadu.",
    "hindiDescription": "तमिलनाडु के अनुसूचित जाति व जनजाति के उद्यमियों को क्लिनिक, वाणिज्यिक वाहन, मेडिकल स्टोर एवं दुकान हेतु 30% से 50% तक पूंजीगत सब्सिडी।",
    "keyBenefits": [
      "30% front-ended capital subsidy up to ₹2.25 Lakhs for enterprise projects",
      "50% subsidy for commercial transport vehicle purchases by SC/ST drivers",
      "Zero interest loan option via state apex cooperatives",
      "Assistance for setting up diagnostic clinics, pharmacies, and agro-centres"
    ],
    "hindiKeyBenefits": [
      "व्यवसाय हेतु ₹2.25 लाख तक की 30% सीधी पूंजीगत सब्सिडी",
      "वाणिज्यिक वाहनों (टैक्सी/पिकअप) पर 50% तक सब्सिडी",
      "तमिलनाडु के एससी/एसटी युवाओं हेतु प्राथमिकता"
    ],
    "targetBeneficiaries": [
      "Scheduled Caste (Adi Dravidar) and Scheduled Tribe Residents of Tamil Nadu"
    ],
    "jurisdictionLevel": "state",
    "applicableState": "Tamil Nadu",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": false,
    "coverageBadge": "Tamil Nadu TAHDCO SC/ST Subsidy (Up to 50% Subsidy)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "SC",
        "ST"
      ],
      "maxAnnualFamilyIncome": 300000,
      "incomeCeilingNotes": "Family income under ₹3.00 Lakhs.",
      "minAge": 18,
      "maxAge": 55,
      "allowedPurposes": [
        "start_business",
        "transport_green",
        "equipment_purchase"
      ],
      "minProjectCost": 50000,
      "maxProjectCost": 1500000,
      "maxFinancingPercentage": 95,
      "promoterContributionMinPct": 5,
      "genderPreference": "female_priority",
      "specialTargetGroups": [
        "TN Adi Dravidar Entrepreneurs"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 50000,
      "maxLoanAmount": 1275000,
      "interestRateStandard": 5,
      "interestRateConcessionalWomen": 4.5,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 6,
      "maxTenureYears": 5,
      "subsidyDetails": "Up to 50% direct capital subsidy from TAHDCO."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "sc_cert",
        "name": "SC Caste Certificate",
        "hindiName": "अनुसूचित जाति प्रमाण पत्र",
        "required": true,
        "category": "caste",
        "description": "Issued by competent revenue authority."
      },
      {
        "id": "income_cert",
        "name": "Family Income Certificate",
        "hindiName": "पारिवारिक आय प्रमाण पत्र",
        "required": true,
        "category": "income",
        "description": "Issued by Tehsildar / SDM."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB"
    ],
    "applicationPathway": "Apply online at tahdco.tn.gov.in or through District TAHDCO Manager.",
    "officialSourceUrl": "https://tahdco.tn.gov.in/",
    "gazetteNotificationRef": "GoTN/TAHDCO/2023-25",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "kar-samruddhi",
    "code": "KAR-SAMRUDDHI-59",
    "name": "Karnataka Samruddhi Scheme for SC/ST Retail Outlets",
    "hindiName": "कर्नाटक समृद्धि योजना (एससी/एसटी रिटेल फ्रेंचाइजी आउटलेट)",
    "issuingAgency": "Govt of Karnataka",
    "agencyFullName": "Social Welfare Department, Government of Karnataka",
    "schemeType": "subsidy_grant",
    "description": "Subsidizes franchise setup and retail shop ownership for SC/ST youth in partnership with top retail brands (Nandini Milk, Bata, Apollo Pharmacy, Bakery brands) up to ₹10 Lakhs.",
    "hindiDescription": "अनुसूचित जाति/जनजाति के युवाओं को नंदिनी डेयरी, बाटा, अपोलो फार्मेसी जैसे प्रतिष्ठित ब्रांड्स के रिटेल आउटलेट खोलने हेतु ₹10 लाख तक 50% सरकारी अनुदान।",
    "keyBenefits": [
      "Up to ₹5.00 Lakhs 100% government grant towards brand franchise fees and shop interiors",
      "Remaining project cost supported through concessional bank loan up to ₹10.00 Lakhs",
      "Tie-ups with Nandini (KMF), Patanjali, Khadi, and fast-moving retail brands",
      "Comprehensive store manager and billing software training provided"
    ],
    "hindiKeyBenefits": [
      "फ्रेंचाइजी फीस एवं दुकान सजावट हेतु ₹5 लाख तक का 100% सरकारी अनुदान",
      "नंदिनी डेयरी एवं नामी ब्रांड्स के आउटलेट खोलने की गारंटी",
      "शेष राशि पर रियायती बैंक ऋण की सुविधा"
    ],
    "targetBeneficiaries": [
      "SC and ST Youth residing in Karnataka aiming for retail trade ownership"
    ],
    "jurisdictionLevel": "state",
    "applicableState": "Karnataka",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": false,
    "coverageBadge": "Karnataka Samruddhi Franchise Grant (₹5L 100% Grant)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "SC",
        "ST"
      ],
      "maxAnnualFamilyIncome": 300000,
      "incomeCeilingNotes": "Income under ₹3.00 Lakhs.",
      "minAge": 18,
      "maxAge": 45,
      "allowedPurposes": [
        "start_business",
        "micro_project",
        "expand_business"
      ],
      "minProjectCost": 100000,
      "maxProjectCost": 1000000,
      "maxFinancingPercentage": 100,
      "promoterContributionMinPct": 0,
      "genderPreference": "female_priority",
      "specialTargetGroups": [
        "SC/ST Retail Franchisees in KA"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 100000,
      "maxLoanAmount": 500000,
      "interestRateStandard": 4,
      "interestRateConcessionalWomen": 4,
      "rebateOnPromptRepaymentPct": 0,
      "maxMoratoriumMonths": 3,
      "maxTenureYears": 5,
      "subsidyDetails": "₹5.00 Lakhs grant from Karnataka Social Welfare Department."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "sc_cert",
        "name": "SC Caste Certificate",
        "hindiName": "अनुसूचित जाति प्रमाण पत्र",
        "required": true,
        "category": "caste",
        "description": "Issued by competent revenue authority."
      },
      {
        "id": "income_cert",
        "name": "Family Income Certificate",
        "hindiName": "पारिवारिक आय प्रमाण पत्र",
        "required": true,
        "category": "income",
        "description": "Issued by Tehsildar / SDM."
      },
      {
        "id": "kar_domicile",
        "name": "Karnataka Domicile Certificate",
        "hindiName": "कर्नाटक अधिवास प्रमाण पत्र",
        "required": true,
        "category": "identity",
        "description": "Proof of Karnataka residence."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB"
    ],
    "applicationPathway": "Apply through Karnataka Dr. B.R. Ambedkar Development Corporation portal.",
    "officialSourceUrl": "https://adcl.karnataka.gov.in/",
    "gazetteNotificationRef": "GoK/SWD/SAMRUDDHI/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "kar-dr-ambedkar-swarojgar",
    "code": "KAR-AMBEDKAR-60",
    "name": "Karnataka Dr. B.R. Ambedkar Swarojgar Yojana",
    "hindiName": "कर्नाटक डॉ. बी.आर. अम्बेडकर स्वरोजगार योजना",
    "issuingAgency": "Govt of Karnataka",
    "agencyFullName": "Dr. B.R. Ambedkar Development Corporation Limited",
    "schemeType": "subsidy_grant",
    "description": "Extends up to 50% capital subsidy (up to ₹2.50 Lakhs) for micro-enterprises, poultry units, and commercial logistics passenger vehicles for SC youth in Karnataka.",
    "hindiDescription": "कर्नाटक के अनुसूचित जाति के उद्यमियों को व्यावसायिक वाहन, लघु उद्योग एवं पोल्ट्री शेड हेतु 50% तक (अधिकतम ₹2.5 लाख) पूंजीगत सब्सिडी।",
    "keyBenefits": [
      "50% capital subsidy up to ₹2.50 Lakhs credited directly to loan account",
      "Concessional margin loan at only 4% interest rate",
      "Assistance for auto-rickshaws, commercial goods pickup vans, and retail stores",
      "Simple application processing through Seva Sindhu portal"
    ],
    "hindiKeyBenefits": [
      "परियोजना लागत पर 50% तक (₹2.5 लाख) की सीधी सरकारी सब्सिडी",
      "मात्र 4% ब्याज दर पर मार्जिन लोन",
      "सेवा सिंधु पोर्टल पर ऑनलाइन आवेदन की सुविधा"
    ],
    "targetBeneficiaries": [
      "Scheduled Caste Citizens residing in Karnataka"
    ],
    "jurisdictionLevel": "state",
    "applicableState": "Karnataka",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": false,
    "coverageBadge": "Karnataka Ambedkar Swarojgar (50% Direct Subsidy)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "SC"
      ],
      "maxAnnualFamilyIncome": 300000,
      "incomeCeilingNotes": "Income under ₹3.00 Lakhs.",
      "minAge": 18,
      "maxAge": 55,
      "allowedPurposes": [
        "start_business",
        "transport_green",
        "micro_project"
      ],
      "minProjectCost": 50000,
      "maxProjectCost": 500000,
      "maxFinancingPercentage": 95,
      "promoterContributionMinPct": 5,
      "genderPreference": "female_priority",
      "specialTargetGroups": [
        "Karnataka SC Youth"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 50000,
      "maxLoanAmount": 475000,
      "interestRateStandard": 4,
      "interestRateConcessionalWomen": 4,
      "rebateOnPromptRepaymentPct": 0,
      "maxMoratoriumMonths": 3,
      "maxTenureYears": 5,
      "subsidyDetails": "Up to 50% subsidy funded by GoK."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "sc_cert",
        "name": "SC Caste Certificate",
        "hindiName": "अनुसूचित जाति प्रमाण पत्र",
        "required": true,
        "category": "caste",
        "description": "Issued by competent revenue authority."
      },
      {
        "id": "income_cert",
        "name": "Family Income Certificate",
        "hindiName": "पारिवारिक आय प्रमाण पत्र",
        "required": true,
        "category": "income",
        "description": "Issued by Tehsildar / SDM."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB",
      "RRB"
    ],
    "applicationPathway": "Apply online on Seva Sindhu (sevasindhu.karnataka.gov.in) or Ambedkar Corporation.",
    "officialSourceUrl": "https://adcl.karnataka.gov.in/",
    "gazetteNotificationRef": "GoK/ADCL/2023-25",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "tg-tidea-industrial",
    "code": "TG-TIDEA-61",
    "name": "Telangana State Industrial Development (T-IDEA) for Micro Units",
    "hindiName": "तेलंगाना राज्य औद्योगिक विकास योजना (टी-आइडिया)",
    "issuingAgency": "Govt of Telangana",
    "agencyFullName": "Industries & Commerce Department, Government of Telangana",
    "schemeType": "subsidy_grant",
    "description": "Provides 15% investment subsidy on fixed capital investment (up to ₹20 Lakhs) and 100% stamp duty and electricity duty reimbursement for micro-enterprises in Telangana.",
    "hindiDescription": "तेलंगाना में सूक्ष्म विनिर्माण इकाइयों को 15% पूंजीगत निवेश सब्सिडी (अधिकतम ₹20 लाख), 100% स्टांप शुल्क छूट एवं बिजली शुल्क प्रतिपूर्ति।",
    "keyBenefits": [
      "15% investment subsidy on plant and machinery up to ₹20.00 Lakhs",
      "100% reimbursement of stamp duty on land purchase or lease",
      "Power tariff rebate of ₹1.00 per unit for 5 years",
      "Approval within 15 days via TS-iPASS single window system"
    ],
    "hindiKeyBenefits": [
      "मशीनरी पर 15% की पूंजीगत सब्सिडी (अधिकतम ₹20 लाख)",
      "भूमि क्रय/पट्टा पर स्टांप शुल्क की शत-प्रतिशत प्रतिपूर्ति",
      "5 वर्षों तक ₹1 प्रति यूनिट बिजली दर में छूट"
    ],
    "targetBeneficiaries": [
      "Micro and Small Enterprises established in Telangana State"
    ],
    "jurisdictionLevel": "state",
    "applicableState": "Telangana",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "Telangana T-IDEA Enterprise Subsidy (15% Subsidy)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income limit.",
      "minAge": 18,
      "maxAge": 65,
      "allowedPurposes": [
        "start_business",
        "expand_business",
        "equipment_purchase"
      ],
      "minProjectCost": 200000,
      "maxProjectCost": 10000000,
      "maxFinancingPercentage": 85,
      "promoterContributionMinPct": 15,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Telangana Micro Units"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 200000,
      "maxLoanAmount": 8500000,
      "interestRateStandard": 7.5,
      "interestRateConcessionalWomen": 7,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 6,
      "maxTenureYears": 7,
      "subsidyDetails": "15% investment subsidy funded by Government of Telangana."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "udyam_cert",
        "name": "Udyam Registration Certificate",
        "hindiName": "उद्यम पंजीकरण प्रमाण पत्र",
        "required": false,
        "category": "project",
        "description": "MSME registration certificate."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      }
    ],
    "channelPartnerTypes": [
      "PSB",
      "SCA"
    ],
    "applicationPathway": "Apply online through TS-iPASS portal (ipass.telangana.gov.in).",
    "officialSourceUrl": "https://ipass.telangana.gov.in/",
    "gazetteNotificationRef": "GoTG/IND/T-IDEA/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "ap-ysr-cheyutha",
    "code": "AP-YSR-CHEYUTHA-62",
    "name": "Andhra Pradesh YSR Cheyutha Scheme for Marginalized Women",
    "hindiName": "आंध्र प्रदेश वाईएसआर चेयुता महिला आर्थिक संबल योजना",
    "issuingAgency": "Govt of Andhra Pradesh",
    "agencyFullName": "Department of Social Welfare, Government of Andhra Pradesh",
    "schemeType": "subsidy_grant",
    "description": "Provides direct financial assistance of ₹75,000 in 4 annual tranches (₹18,750/year) to women aged 45-60 from SC, ST, BC, and Minority categories for grocery stores, dairy, and livestock.",
    "hindiDescription": "आंध्र प्रदेश की 45-60 आयु वर्ग की एससी, एसटी, बीसी एवं अल्पसंख्यक महिलाओं को किराना, डेयरी व पशुपालन हेतु ₹75,000 की सीधी वित्तीय सहायता।",
    "keyBenefits": [
      "Direct grant of ₹18,750 per year for 4 continuous years (Total ₹75,000 cash grant)",
      "Bank tie-ups for additional micro-loans up to ₹1.50 Lakhs at concessional rate",
      "Corporate partnerships with Amul, ITC, and HUL for retail business stock",
      "Zero repayment obligation on the ₹75,000 government grant portion"
    ],
    "hindiKeyBenefits": [
      "4 वर्षों में ₹75,000 का शत-प्रतिशत निःशुल्क नकद अनुदान (डीबीटी)",
      "अमूल एवं आईटीसी के साथ किराना व डेयरी व्यवसाय लिंकेज",
      "ऋण पर शून्य ब्याज अथवा अत्यधिक रियायती ब्याज"
    ],
    "targetBeneficiaries": [
      "Women aged 45 to 60 belonging to SC, ST, BC, and Minority communities in AP"
    ],
    "jurisdictionLevel": "state",
    "applicableState": "Andhra Pradesh",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": false,
    "coverageBadge": "AP YSR Cheyutha (₹75,000 Direct Cash Grant)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "SC",
        "ST",
        "OBC",
        "Minority"
      ],
      "maxAnnualFamilyIncome": 144000,
      "incomeCeilingNotes": "Rural income under ₹1.2L; urban under ₹1.44L.",
      "minAge": 45,
      "maxAge": 60,
      "allowedPurposes": [
        "start_business",
        "micro_project",
        "working_capital"
      ],
      "minProjectCost": 15000,
      "maxProjectCost": 150000,
      "maxFinancingPercentage": 100,
      "promoterContributionMinPct": 0,
      "genderPreference": "female_only",
      "specialTargetGroups": [
        "AP Backward Class Women"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 15000,
      "maxLoanAmount": 150000,
      "interestRateStandard": 0,
      "interestRateConcessionalWomen": 0,
      "rebateOnPromptRepaymentPct": 0,
      "maxMoratoriumMonths": 0,
      "maxTenureYears": 0,
      "subsidyDetails": "Direct DBT grant from Andhra Pradesh State Government."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "ap_ration_card",
        "name": "AP Rice Card / Ration Card",
        "hindiName": "आंध्र प्रदेश राशन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Household verification."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "RRB"
    ],
    "applicationPathway": "Apply through Grama/Ward Sachivalayam or Navasakam portal.",
    "officialSourceUrl": "https://navasakam.ap.gov.in/",
    "gazetteNotificationRef": "GoAP/SWD/CHEYUTHA/2023-25",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "raj-indira-shahari-credit",
    "code": "RAJ-ISCCY-63",
    "name": "Rajasthan Indira Gandhi Shahari Credit Card Yojana",
    "hindiName": "राजस्थान इंदिरा गांधी शहरी क्रेडिट कार्ड योजना",
    "issuingAgency": "Govt of Rajasthan",
    "agencyFullName": "Department of Local Self Government, Government of Rajasthan",
    "schemeType": "term_loan",
    "description": "Provides interest-free loans of up to ₹50,000 to street vendors, hawkers, service workers, and unemployed youth in statutory urban areas of Rajasthan.",
    "hindiDescription": "राजस्थान के शहरी रेहड़ी-पटरी विक्रेताओं, सेवा प्रदाताओं एवं युवाओं को ₹50,000 तक का शत-प्रतिशत ब्याज-मुक्त (0% ब्याज) ऋण।",
    "keyBenefits": [
      "Interest-free loan up to ₹50,000 without any collateral or guarantor",
      "100% interest subvention borne entirely by the Government of Rajasthan",
      "Repayment over 12 monthly instalments after initial 3-month moratorium",
      "Over 5 Lakh urban street vendors and domestic mechanics benefitted"
    ],
    "hindiKeyBenefits": [
      "₹50,000 तक का पूरी तरह ब्याज-मुक्त (0% ब्याज) ऋण",
      "कोई गारंटी या संपत्ति बंधक नहीं",
      "12 महीनों की आसान मासिक किस्तों में भुगतान"
    ],
    "targetBeneficiaries": [
      "Urban Street Vendors, Hawkers, Electricians, Plumbers, Tailors in Rajasthan"
    ],
    "jurisdictionLevel": "state",
    "applicableState": "Rajasthan",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "Rajasthan Zero Interest Loan (0% Interest Up to ₹50k)",
    "subsidyType": "concessional_loan",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General_EWS",
        "General"
      ],
      "maxAnnualFamilyIncome": 150000,
      "incomeCeilingNotes": "Monthly income under ₹15,000.",
      "minAge": 18,
      "maxAge": 55,
      "allowedPurposes": [
        "micro_project",
        "working_capital",
        "start_business"
      ],
      "minProjectCost": 10000,
      "maxProjectCost": 50000,
      "maxFinancingPercentage": 100,
      "promoterContributionMinPct": 0,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Rajasthan Urban Hawkers"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 10000,
      "maxLoanAmount": 50000,
      "interestRateStandard": 0,
      "interestRateConcessionalWomen": 0,
      "rebateOnPromptRepaymentPct": 0,
      "maxMoratoriumMonths": 3,
      "maxTenureYears": 1,
      "subsidyDetails": "100% interest subvention paid directly to bank by GoR."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "jan_aadhaar",
        "name": "Rajasthan Jan Aadhaar Card",
        "hindiName": "राजस्थान जन आधार कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory Rajasthan identity proof."
      }
    ],
    "channelPartnerTypes": [
      "PSB",
      "RRB"
    ],
    "applicationPathway": "Apply online on SSO Rajasthan portal (sso.rajasthan.gov.in) under urban services.",
    "officialSourceUrl": "https://urban.rajasthan.gov.in/",
    "gazetteNotificationRef": "GoR/LSG/ISCCY/2023-25",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "guj-dattopant-thengadi",
    "code": "GUJ-DTT-64",
    "name": "Gujarat Dattopant Thengadi Artisan Interest Subsidy Scheme",
    "hindiName": "गुजरात दत्तोपंत ठेंगड़ी कारीगर ब्याज सहायता योजना",
    "issuingAgency": "Govt of Gujarat",
    "agencyFullName": "Cottage and Rural Industries Department, Government of Gujarat",
    "schemeType": "term_loan",
    "description": "Provides interest subsidy of 7% for SC/ST/Women artisans (6% for others) on bank loans up to ₹1.00 Lakh for purchasing raw materials and artisanal tools in Gujarat.",
    "hindiDescription": "गुजरात के हस्तशिल्पियों एवं कारीगरों को ₹1 लाख तक के बैंक ऋण पर 7% वार्षिक ब्याज सब्सिडी (महिलाओं/एससी/एसटी हेतु) एवं मार्जिन मनी सहायता।",
    "keyBenefits": [
      "7% annual interest subsidy for SC, ST, and Women artisans (6% for General)",
      "Maximum loan limit up to ₹1.00 Lakh with zero collateral security",
      "Tenure up to 3 years with simplified district cottage industries approval",
      "Encourages traditional Gujarati crafts (Bandhani, Patola, Pottery, Woodcraft)"
    ],
    "hindiKeyBenefits": [
      "एससी, एसटी एवं महिला शिल्पकारों को 7% की सीधी ब्याज सब्सिडी",
      "₹1 लाख तक का बिना गारंटी आसान बैंक ऋण",
      "बांधनी, पटोला एवं हस्तकला कारीगरों हेतु वरदान"
    ],
    "targetBeneficiaries": [
      "Handicraft Artisans, Handloom Weavers, Cottage Workers in Gujarat"
    ],
    "jurisdictionLevel": "state",
    "applicableState": "Gujarat",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "Gujarat Artisan Subsidy (7% Interest Subsidy)",
    "subsidyType": "concessional_loan",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "Artisan in Gujarat.",
      "minAge": 18,
      "maxAge": 65,
      "allowedPurposes": [
        "artisan_toolkit",
        "working_capital",
        "micro_project"
      ],
      "minProjectCost": 15000,
      "maxProjectCost": 100000,
      "maxFinancingPercentage": 100,
      "promoterContributionMinPct": 0,
      "genderPreference": "female_priority",
      "specialTargetGroups": [
        "Gujarat Traditional Artisans"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 15000,
      "maxLoanAmount": 100000,
      "interestRateStandard": 4,
      "interestRateConcessionalWomen": 3,
      "rebateOnPromptRepaymentPct": 1,
      "maxMoratoriumMonths": 3,
      "maxTenureYears": 3,
      "subsidyDetails": "Up to 7% interest subvention paid by Govt of Gujarat."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "artisan_proof",
        "name": "Artisan Pehchan Card / DIC Certificate",
        "hindiName": "कारीगर पहचान पत्र",
        "required": true,
        "category": "project",
        "description": "Proof of artisan profession."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB",
      "RRB"
    ],
    "applicationPathway": "Apply online via Kutir Gujarat portal or through District Cottage Industries Centre.",
    "officialSourceUrl": "https://cottage.gujarat.gov.in/",
    "gazetteNotificationRef": "GoG/IND/DTT/2023-25",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "guj-dr-ambedkar-antyasht",
    "code": "GUJ-AMBEDKAR-65",
    "name": "Gujarat Dr. Ambedkar Antyodaya Swarojgar Yojana",
    "hindiName": "गुजरात डॉ. अम्बेडकर अंत्योदय स्वरोजगार योजना",
    "issuingAgency": "Govt of Gujarat",
    "agencyFullName": "Gujarat Scheduled Castes Development Corporation (GSCDC)",
    "schemeType": "subsidy_grant",
    "description": "Provides up to 50% capital subsidy (up to ₹50,000) and soft loan at 4% interest rate to Scheduled Caste youth in Gujarat for setting up grocery, electronics, and repair shops.",
    "hindiDescription": "गुजरात के अनुसूचित जाति के युवाओं को परचून दुकान, रिपेयरिंग सेंटर एवं लघु व्यापार हेतु 50% तक (₹50,000) सब्सिडी एवं 4% पर सॉफ्ट लोन।",
    "keyBenefits": [
      "50% capital subsidy up to ₹50,000 credited directly into loan account",
      "Soft loan covers balance cost at concessional 4% interest rate",
      "Zero third-party guarantor requirement for micro enterprises",
      "Special priority for rural landless SC families"
    ],
    "hindiKeyBenefits": [
      "परियोजना पर 50% तक (₹50,000) की सीधी पूंजीगत सब्सिडी",
      "मात्र 4% ब्याज दर पर आसान सॉफ्ट लोन",
      "किराना, मोबाइल रिपेयरिंग एवं छोटे व्यापार हेतु उत्तम"
    ],
    "targetBeneficiaries": [
      "Scheduled Caste Residents of Gujarat holding caste certificates"
    ],
    "jurisdictionLevel": "state",
    "applicableState": "Gujarat",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": false,
    "coverageBadge": "Gujarat Ambedkar Antyodaya (50% Subsidy)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "SC"
      ],
      "maxAnnualFamilyIncome": 300000,
      "incomeCeilingNotes": "Income under ₹3.00 Lakhs.",
      "minAge": 18,
      "maxAge": 55,
      "allowedPurposes": [
        "start_business",
        "micro_project",
        "working_capital"
      ],
      "minProjectCost": 25000,
      "maxProjectCost": 200000,
      "maxFinancingPercentage": 100,
      "promoterContributionMinPct": 0,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Gujarat SC Youth"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 25000,
      "maxLoanAmount": 150000,
      "interestRateStandard": 4,
      "interestRateConcessionalWomen": 4,
      "rebateOnPromptRepaymentPct": 0,
      "maxMoratoriumMonths": 3,
      "maxTenureYears": 5,
      "subsidyDetails": "50% state capital subsidy from GSCDC."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "sc_cert",
        "name": "SC Caste Certificate",
        "hindiName": "अनुसूचित जाति प्रमाण पत्र",
        "required": true,
        "category": "caste",
        "description": "Issued by competent revenue authority."
      },
      {
        "id": "income_cert",
        "name": "Family Income Certificate",
        "hindiName": "पारिवारिक आय प्रमाण पत्र",
        "required": true,
        "category": "income",
        "description": "Issued by Tehsildar / SDM."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB"
    ],
    "applicationPathway": "Apply online on e-Samaj Kalyan portal (esamajkalyan.gujarat.gov.in).",
    "officialSourceUrl": "https://esamajkalyan.gujarat.gov.in/",
    "gazetteNotificationRef": "GoG/GSCDC/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "up-sc-st-swarojgar",
    "code": "UP-SC-SWAROJGAR-66",
    "name": "Uttar Pradesh SC/ST Development Corporation Special Scheme",
    "hindiName": "उत्तर प्रदेश अनुसूचित जाति वित्त एवं विकास निगम स्वरोजगार योजना",
    "issuingAgency": "Govt of Uttar Pradesh",
    "agencyFullName": "UP Scheduled Castes Finance & Development Corporation Ltd (UPSCFDC)",
    "schemeType": "subsidy_grant",
    "description": "Offers up to ₹50,000 or 50% margin money subsidy with zero interest margin loans for Scheduled Caste beneficiaries to set up small enterprise ventures in Uttar Pradesh.",
    "hindiDescription": "उत्तर प्रदेश के अनुसूचित जाति के परिवारों को डेयरी, परचून, सिलाई एवं लघु उद्योग हेतु ₹50,000 तक 50% अनुदान एवं शून्य ब्याज मार्जिन ऋण।",
    "keyBenefits": [
      "50% capital subsidy up to ₹50,000 credited directly to applicant bank account",
      "Margin money loan of 25% provided at zero percent (0%) interest rate",
      "Remaining balance financed as concessional bank loan",
      "Doorstep verification via District Social Welfare Officer (DSWO)"
    ],
    "hindiKeyBenefits": [
      "₹50,000 तक 50% सीधा सरकारी अनुदान",
      "25% मार्जिन मनी ऋण 0% (शून्य ब्याज) पर उपलब्ध",
      "डेयरी, सिलाई केंद्र एवं दुकान स्थापना हेतु सर्वोत्तम"
    ],
    "targetBeneficiaries": [
      "Scheduled Caste families residing in Uttar Pradesh with valid income proofs"
    ],
    "jurisdictionLevel": "state",
    "applicableState": "Uttar Pradesh",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": false,
    "coverageBadge": "UP SC Swarojgar Subsidy (50% Subsidy + 0% Margin Loan)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "SC"
      ],
      "maxAnnualFamilyIncome": 300000,
      "incomeCeilingNotes": "Family income under ₹3.00 Lakhs.",
      "minAge": 18,
      "maxAge": 55,
      "allowedPurposes": [
        "start_business",
        "micro_project",
        "equipment_purchase"
      ],
      "minProjectCost": 20000,
      "maxProjectCost": 200000,
      "maxFinancingPercentage": 100,
      "promoterContributionMinPct": 0,
      "genderPreference": "female_priority",
      "specialTargetGroups": [
        "UP SC Entrepreneurs"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 20000,
      "maxLoanAmount": 150000,
      "interestRateStandard": 4,
      "interestRateConcessionalWomen": 4,
      "rebateOnPromptRepaymentPct": 0,
      "maxMoratoriumMonths": 3,
      "maxTenureYears": 5,
      "subsidyDetails": "50% state subsidy + 25% interest-free margin loan."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "sc_cert",
        "name": "SC Caste Certificate",
        "hindiName": "अनुसूचित जाति प्रमाण पत्र",
        "required": true,
        "category": "caste",
        "description": "Issued by competent revenue authority."
      },
      {
        "id": "income_cert",
        "name": "Family Income Certificate",
        "hindiName": "पारिवारिक आय प्रमाण पत्र",
        "required": true,
        "category": "income",
        "description": "Issued by Tehsildar / SDM."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB",
      "RRB"
    ],
    "applicationPathway": "Apply online on the UPSCFDC portal (upscfdc.up.gov.in) or through DSWO.",
    "officialSourceUrl": "https://upscfdc.up.gov.in/",
    "gazetteNotificationRef": "GoUP/UPSCFDC/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "mp-sant-ravidas",
    "code": "MP-RAVIDAS-67",
    "name": "Madhya Pradesh Sant Ravidas Swarojgar Yojana for SC Youth",
    "hindiName": "मध्य प्रदेश संत रविदास स्वरोजगार योजना",
    "issuingAgency": "Govt of Madhya Pradesh",
    "agencyFullName": "MP State Cooperative Scheduled Castes Finance & Development Corporation",
    "schemeType": "subsidy_grant",
    "description": "Provides 5% annual interest subsidy and 100% bank loan guarantee for projects from ₹1 Lakh up to ₹50 Lakhs for Scheduled Caste youth in Madhya Pradesh.",
    "hindiDescription": "मध्य प्रदेश के अनुसूचित जाति के युवाओं को विनिर्माण हेतु ₹50 लाख एवं सेवा उद्योग हेतु ₹25 लाख तक के ऋण पर 5% ब्याज अनुदान एवं शत-प्रतिशत बैंक गारंटी।",
    "keyBenefits": [
      "5% annual interest subvention for a continuous period of 5 years",
      "100% loan guarantee coverage under MP Credit Guarantee Scheme (Zero collateral)",
      "Covers manufacturing up to ₹50.00 Lakhs & services up to ₹25.00 Lakhs",
      "EDP training and marketing assistance included"
    ],
    "hindiKeyBenefits": [
      "5 वर्षों तक 5% की वार्षिक ब्याज सब्सिडी",
      "शत-प्रतिशत बैंक गारंटी (बिना किसी संपत्ति बंधक के)",
      "विनिर्माण हेतु ₹50 लाख एवं सेवा हेतु ₹25 लाख तक ऋण"
    ],
    "targetBeneficiaries": [
      "Scheduled Caste Youth aged 18-40 residing in Madhya Pradesh"
    ],
    "jurisdictionLevel": "state",
    "applicableState": "Madhya Pradesh",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": false,
    "coverageBadge": "MP Sant Ravidas Scheme (5% Interest Subsidy + Bank Guarantee)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "SC"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No strict income ceiling.",
      "minAge": 18,
      "maxAge": 45,
      "allowedPurposes": [
        "start_business",
        "expand_business",
        "large_project"
      ],
      "minProjectCost": 100000,
      "maxProjectCost": 5000000,
      "maxFinancingPercentage": 95,
      "promoterContributionMinPct": 5,
      "genderPreference": "all",
      "specialTargetGroups": [
        "MP SC Youth Entrepreneurs"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 100000,
      "maxLoanAmount": 4750000,
      "interestRateStandard": 5,
      "interestRateConcessionalWomen": 4.5,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 6,
      "maxTenureYears": 7,
      "subsidyDetails": "5% interest subvention for 5 years from Govt of MP."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "sc_cert",
        "name": "SC Caste Certificate",
        "hindiName": "अनुसूचित जाति प्रमाण पत्र",
        "required": true,
        "category": "caste",
        "description": "Issued by competent revenue authority."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      },
      {
        "id": "mp_domicile",
        "name": "Madhya Pradesh Mool Niwas Praman Patra",
        "hindiName": "मध्य प्रदेश मूल निवास प्रमाण पत्र",
        "required": true,
        "category": "identity",
        "description": "MP state domicile."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB",
      "RRB"
    ],
    "applicationPathway": "Apply online on the MP MSME / Samast portal (msme.mponline.gov.in).",
    "officialSourceUrl": "https://msme.mponline.gov.in/",
    "gazetteNotificationRef": "GoMP/SCW/RAVIDAS/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "mp-birsa-munda",
    "code": "MP-BIRSA-68",
    "name": "Madhya Pradesh Birsa Munda Swarojgar Yojana for ST",
    "hindiName": "मध्य प्रदेश भगवान बिरसा मुंडा स्वरोजगार योजना",
    "issuingAgency": "Govt of Madhya Pradesh",
    "agencyFullName": "MP Tribal Finance and Development Corporation",
    "schemeType": "subsidy_grant",
    "description": "Offers 5% annual interest subvention for 5 years and 100% government guarantee for Scheduled Tribe entrepreneurs setting up enterprises in Madhya Pradesh.",
    "hindiDescription": "मध्य प्रदेश के अनुसूचित जनजाति (एसटी) के युवाओं को उद्योग हेतु ₹50 लाख तक ऋण, 5% ब्याज अनुदान एवं शत-प्रतिशत सरकारी ऋण गारंटी।",
    "keyBenefits": [
      "5% interest subvention per annum for 5 years on prompt repayment",
      "100% state credit guarantee cover (no collateral property required)",
      "Projects up to ₹50.00 Lakhs (Manufacturing) and ₹25.00 Lakhs (Services)",
      "Special incubation and handholding by District Tribal Welfare Offices"
    ],
    "hindiKeyBenefits": [
      "5 वर्षों तक 5% की ब्याज सबवेंशन",
      "बिना किसी गारंटी (नो कोलैटरल) के शत-प्रतिशत सरकारी सुरक्षा",
      "जनजातीय युवाओं हेतु विशेष उद्यम इनक्यूबेशन"
    ],
    "targetBeneficiaries": [
      "Scheduled Tribe (ST) Residents of Madhya Pradesh aged 18-45"
    ],
    "jurisdictionLevel": "state",
    "applicableState": "Madhya Pradesh",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": false,
    "coverageBadge": "MP Birsa Munda ST Scheme (5% Interest Subsidy)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "ST"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "ST community resident.",
      "minAge": 18,
      "maxAge": 45,
      "allowedPurposes": [
        "start_business",
        "expand_business",
        "equipment_purchase"
      ],
      "minProjectCost": 100000,
      "maxProjectCost": 5000000,
      "maxFinancingPercentage": 95,
      "promoterContributionMinPct": 5,
      "genderPreference": "all",
      "specialTargetGroups": [
        "MP Tribal Entrepreneurs"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 100000,
      "maxLoanAmount": 4750000,
      "interestRateStandard": 5,
      "interestRateConcessionalWomen": 4.5,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 6,
      "maxTenureYears": 7,
      "subsidyDetails": "5% annual interest subvention paid by Tribal Welfare Dept."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "st_cert",
        "name": "ST Caste Certificate",
        "hindiName": "अनुसूचित जनजाति प्रमाण पत्र",
        "required": true,
        "category": "caste",
        "description": "Issued by competent authority."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB",
      "RRB"
    ],
    "applicationPathway": "Apply on the MP Online Swarojgar portal (msme.mponline.gov.in).",
    "officialSourceUrl": "https://msme.mponline.gov.in/",
    "gazetteNotificationRef": "GoMP/TRIBAL/BIRSA/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "bihar-sc-st-udyami",
    "code": "BIHAR-SC-UDYAMI-69",
    "name": "Bihar Mukhyamantri SC/ST Udyami Yojana",
    "hindiName": "बिहार मुख्यमंत्री अनुसूचित जाति एवं अनुसूचित जनजाति उद्यमी योजना",
    "issuingAgency": "Govt of Bihar",
    "agencyFullName": "Department of Industries, Government of Bihar",
    "schemeType": "subsidy_grant",
    "description": "Groundbreaking industrial promotion scheme providing ₹10 Lakhs financial assistance (50% grant up to ₹5 Lakhs + 50% interest-free loan) to SC/ST entrepreneurs in Bihar.",
    "hindiDescription": "बिहार के एससी/एसटी युवाओं को नए उद्योग स्थापित करने हेतु ₹10 लाख की सहायता (₹5 लाख का सीधा सरकारी अनुदान + ₹5 लाख का ब्याज-मुक्त ऋण)।",
    "keyBenefits": [
      "50% non-repayable grant up to ₹5.00 Lakhs",
      "Remaining 50% (₹5.00 Lakhs) as completely INTEREST-FREE (0% interest) loan",
      "Repayment of loan portion in 84 easy monthly instalments (7 years)",
      "Free 15-day technical and entrepreneurial training at leading engineering institutes"
    ],
    "hindiKeyBenefits": [
      "₹5 लाख का शत-प्रतिशत निःशुल्क सरकारी अनुदान (50% सब्सिडी)",
      "₹5 लाख का पूरी तरह ब्याज-मुक्त (0% ब्याज) ऋण",
      "7 वर्षों (84 किस्तों) में आसान पुनर्भुगतान"
    ],
    "targetBeneficiaries": [
      "Scheduled Caste and Scheduled Tribe Citizens residing in Bihar (10+2 / ITI / Diploma / Degree pass)"
    ],
    "jurisdictionLevel": "state",
    "applicableState": "Bihar",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": false,
    "coverageBadge": "Bihar SC/ST Udyami (50% Grant + 50% Interest-Free Loan)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "SC",
        "ST"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income limit.",
      "minAge": 18,
      "maxAge": 50,
      "allowedPurposes": [
        "start_business",
        "equipment_purchase",
        "large_project"
      ],
      "minProjectCost": 200000,
      "maxProjectCost": 1000000,
      "maxFinancingPercentage": 100,
      "promoterContributionMinPct": 0,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Bihar SC/ST Industrialists"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 200000,
      "maxLoanAmount": 500000,
      "interestRateStandard": 0,
      "interestRateConcessionalWomen": 0,
      "rebateOnPromptRepaymentPct": 0,
      "maxMoratoriumMonths": 6,
      "maxTenureYears": 7,
      "subsidyDetails": "50% direct grant + 50% 0% interest loan from Government of Bihar."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "sc_cert",
        "name": "SC Caste Certificate",
        "hindiName": "अनुसूचित जाति प्रमाण पत्र",
        "required": true,
        "category": "caste",
        "description": "Issued by competent revenue authority."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "bihar_12th_pass",
        "name": "Intermediate (10+2) / ITI / Polytechnic Certificate",
        "hindiName": "इंटरमीडिएट / आईटीआई / डिप्लोमा अंकतालिका",
        "required": true,
        "category": "education",
        "description": "Minimum education qualification."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB"
    ],
    "applicationPathway": "Apply online through the official Udyami portal (udyami.bihar.gov.in).",
    "officialSourceUrl": "https://udyami.bihar.gov.in/",
    "gazetteNotificationRef": "GoB/IND/UDYAMI/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "pm-surya-ghar-vendor",
    "code": "PM-SURYA-VENDOR-70",
    "name": "PM Surya Ghar Muft Bijli Yojana - Solar Installer & Vendor Financing",
    "hindiName": "पीएम सूर्य घर मुफ्त बिजली योजना - सोलर वेंडर एवं इंस्टॉलर ऋण",
    "issuingAgency": "MNRE",
    "agencyFullName": "Ministry of New and Renewable Energy & IREDA",
    "schemeType": "term_loan",
    "description": "Collateral-free working capital and project loans for registered rooftop solar installers, electricians, and rooftop EPC micro-enterprises with 100% guarantee under CGTMSE.",
    "hindiDescription": "पीएम सूर्य घर योजना के पंजीकृत सोलर रूफटॉप वेंडरों, तकनीशियनों एवं फैब्रिकेटरों को इन्वेंट्री व कार्यशील पूंजी हेतु बिना गारंटी ऋण।",
    "keyBenefits": [
      "Loans up to ₹25.00 Lakhs for inventory of solar PV modules, inverters, and mounting structures",
      "Concessional interest rate at RE repo-linked rate (7%–7.5% p.a.)",
      "Zero collateral security required under CGTMSE clean energy window",
      "Massive customer demand backed by Central subsidies up to ₹78,000 per home"
    ],
    "hindiKeyBenefits": [
      "सोलर पैनल, इन्वर्टर स्टॉक एवं इंस्टॉलेशन हेतु ₹25 लाख तक का ऋण",
      "बिना किसी संपत्ति गारंटी (नो कोलैटरल) के उपलब्ध",
      "छतों पर सोलर प्लांट लगाने के राष्ट्रीय अभियान से सीधा व्यापार"
    ],
    "targetBeneficiaries": [
      "Registered Solar Vendors, Certified Electricians, Micro Green-Tech Contractors"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "PM Surya Ghar Vendor Credit (No Collateral Up to ₹25L)",
    "subsidyType": "concessional_loan",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "Registered rooftop solar vendor.",
      "minAge": 18,
      "maxAge": 60,
      "allowedPurposes": [
        "working_capital",
        "equipment_purchase",
        "start_business"
      ],
      "minProjectCost": 100000,
      "maxProjectCost": 2500000,
      "maxFinancingPercentage": 90,
      "promoterContributionMinPct": 10,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Rooftop Solar Vendors",
        "Green Energy Technicians"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 100000,
      "maxLoanAmount": 2250000,
      "interestRateStandard": 7.5,
      "interestRateConcessionalWomen": 7,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 3,
      "maxTenureYears": 5,
      "subsidyDetails": "IREDA / CGTMSE backed clean energy credit window."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "udyam_cert",
        "name": "Udyam Registration Certificate",
        "hindiName": "उद्यम पंजीकरण प्रमाण पत्र",
        "required": false,
        "category": "project",
        "description": "MSME registration certificate."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "vendor_registration",
        "name": "PM Surya Ghar National Portal Vendor Emทanelment Certificate",
        "hindiName": "पीएम सूर्य घर वेंडर पंजीकरण प्रमाण पत्र",
        "required": true,
        "category": "project",
        "description": "Empaneled on pmsuryaghar.gov.in."
      }
    ],
    "channelPartnerTypes": [
      "PSB",
      "RRB"
    ],
    "applicationPathway": "Apply via National Rooftop Solar Portal or partner scheduled banks (SBI, Canara Bank, PNB).",
    "officialSourceUrl": "https://pmsuryaghar.gov.in/",
    "gazetteNotificationRef": "MNRE/SURYA-GHAR/2024-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "satat-cbg-plants",
    "code": "SATAT-CBG-71",
    "name": "SATAT Initiative (Sustainable Alternative Towards Affordable Transportation)",
    "hindiName": "सतत (SATAT) संपीड़ित बायो-गैस (CBG) संयंत्र उद्यमी योजना",
    "issuingAgency": "MoPNG",
    "agencyFullName": "Ministry of Petroleum and Natural Gas & Public Sector OMCs",
    "schemeType": "subsidy_grant",
    "description": "Promotes entrepreneurs to set up commercial Compressed Bio-Gas (CBG) plants using agri-residue, cow dung, and press mud, with long-term commercial offtake guarantee by IOCL, BPCL, and HPCL.",
    "hindiDescription": "कृषि अपशिष्ट, पराली एवं गोबर से सीबीजी (बायो-गैस) संयंत्र स्थापित करने हेतु ₹4 करोड़ तक की केंद्रीय वित्तीय सहायता एवं तेल कंपनियों द्वारा गैस खरीद गारंटी।",
    "keyBenefits": [
      "Central Financial Assistance (CFA) up to ₹4.00 Crores per plant from MNRE/MoPNG",
      "Guaranteed 15-year Commercial Offtake Agreement at lucrative benchmark price by IOCL, BPCL, HPCL",
      "Commercial priority sector lending covered up to ₹25.00 Crores",
      "Solves crop stubble burning and generates nutrient-rich organic fermented manure"
    ],
    "hindiKeyBenefits": [
      "संयंत्र हेतु ₹4 करोड़ तक का केंद्रीय वित्तीय अनुदान",
      "सरकारी तेल कंपनियों (IOCL, BPCL, HPCL) द्वारा 15 वर्ष की शत-प्रतिशत गैस खरीद गारंटी",
      "पराली एवं गोबर से स्वच्छ ईंधन एवं जैविक खाद उत्पादन"
    ],
    "targetBeneficiaries": [
      "Agri-Waste Entrepreneurs, Dairy Farm Federations, Clean Tech Startups"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "SATAT CBG Bio-Fuel Plant (Up to ₹4 Cr Govt Grant)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income limit.",
      "minAge": 21,
      "maxAge": 65,
      "allowedPurposes": [
        "large_project",
        "transport_green",
        "equipment_purchase"
      ],
      "minProjectCost": 1000000,
      "maxProjectCost": 50000000,
      "maxFinancingPercentage": 80,
      "promoterContributionMinPct": 20,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Bio-Gas Plant Operators"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 1000000,
      "maxLoanAmount": 40000000,
      "interestRateStandard": 7.5,
      "interestRateConcessionalWomen": 7,
      "rebateOnPromptRepaymentPct": 0.5,
      "maxMoratoriumMonths": 12,
      "maxTenureYears": 10,
      "subsidyDetails": "Central financial assistance up to ₹4 Crores by MNRE."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "project_report",
        "name": "Detailed Project Report (DPR) / Quotations",
        "hindiName": "परियोजना रिपोर्ट एवं कोटेशन",
        "required": true,
        "category": "project",
        "description": "Cost of equipment and financial viability."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "udyam_cert",
        "name": "Udyam Registration Certificate",
        "hindiName": "उद्यम पंजीकरण प्रमाण पत्र",
        "required": false,
        "category": "project",
        "description": "MSME registration certificate."
      }
    ],
    "channelPartnerTypes": [
      "PSB"
    ],
    "applicationPathway": "Submit Letter of Intent (LOI) to Public Sector OMCs on satat.co.in.",
    "officialSourceUrl": "https://satat.co.in/",
    "gazetteNotificationRef": "MoPNG/SATAT/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "birac-big-biotech",
    "code": "BIRAC-BIG-72",
    "name": "BIRAC Biotechnology Ignition Grant (BIG)",
    "hindiName": "बिराक बायोटेक्नोलॉजी इग्निशन ग्रांट (बीआईजी)",
    "issuingAgency": "DBT / BIRAC",
    "agencyFullName": "Biotechnology Industry Research Assistance Council, Department of Biotechnology",
    "schemeType": "subsidy_grant",
    "description": "Provides ₹50.00 Lakhs 100% equity-free grant-in-aid to individual biotech entrepreneurs, students, and healthcare innovators to establish proof-of-concept and commercial functional prototypes.",
    "hindiDescription": "बायोटेक, स्वास्थ्य सेवा, कृषि एवं मेडिकल डिवाइस स्टार्ट-अप्स को प्रूफ-ऑफ-कॉन्सेप्ट एवं प्रोटोटाइप विकास हेतु ₹50 लाख का 100% इक्विटी-मुक्त सरकारी अनुदान।",
    "keyBenefits": [
      "100% equity-free grant-in-aid up to ₹50.00 Lakhs for 18 months",
      "Zero repayment and zero equity dilution for the innovator",
      "Mentorship and laboratory incubator access at prestigious IIT/IISc biotech parks",
      "Covers medical devices, diagnostic kits, bio-fertilizers, and clean fermentation"
    ],
    "hindiKeyBenefits": [
      "₹50 लाख का 100% इक्विटी-मुक्त (बिना किसी हिस्सेदारी के) सरकारी अनुदान",
      "18 महीनों के लिए पूर्ण प्रयोगशाला एवं प्रोटोटाइप वित्तीय सहायता",
      "आईआईटी एवं आईआईएससी इनक्यूबेटरों में मार्गदर्शन"
    ],
    "targetBeneficiaries": [
      "Biotech Researchers, Medical Device Innovators, Healthcare Startups, Bio-Agri Inventors"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "BIRAC Biotech Ignition Grant (₹50 Lakhs 100% Grant)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "Innovative biotech proposal.",
      "minAge": 21,
      "maxAge": 50,
      "allowedPurposes": [
        "start_business",
        "micro_project",
        "large_project"
      ],
      "minProjectCost": 500000,
      "maxProjectCost": 5000000,
      "maxFinancingPercentage": 100,
      "promoterContributionMinPct": 0,
      "genderPreference": "female_priority",
      "specialTargetGroups": [
        "Biotech Startups",
        "Medical Device Innovators"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 500000,
      "maxLoanAmount": 5000000,
      "interestRateStandard": 0,
      "interestRateConcessionalWomen": 0,
      "rebateOnPromptRepaymentPct": 0,
      "maxMoratoriumMonths": 0,
      "maxTenureYears": 0,
      "subsidyDetails": "100% non-repayable grant-in-aid from BIRAC."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "biotech_proposal",
        "name": "Biotech Technical Proposal & Experimental Protocol",
        "hindiName": "बायोटेक अनुसंधान प्रस्ताव एवं कार्ययोजना",
        "required": true,
        "category": "project",
        "description": "Proof of innovative concept."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB"
    ],
    "applicationPathway": "Apply online on birac.nic.in during active call for proposals (January & July).",
    "officialSourceUrl": "https://birac.nic.in/",
    "gazetteNotificationRef": "DBT/BIRAC/BIG/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "nidhi-prayas-dst",
    "code": "NIDHI-PRAYAS-73",
    "name": "NIDHI-PRAYAS Hardware Prototyping Grant",
    "hindiName": "निधि-प्रयास (NIDHI-PRAYAS) हार्डवेयर प्रोटोटाइप नवाचार अनुदान",
    "issuingAgency": "DST",
    "agencyFullName": "Department of Science and Technology, Government of India",
    "schemeType": "subsidy_grant",
    "description": "Extends up to ₹10.00 Lakhs in 100% proof-of-concept grants to hardware, robotics, IoT, and mechanical innovators to convert innovative ideas into physical market-ready prototypes.",
    "hindiDescription": "हार्डवेयर, रोबोटिक्स, इंटरनेट ऑफ थिंग्स (IoT) एवं इलेक्ट्रॉनिक्स नवप्रवर्तकों को प्रोटोटाइप बनाने हेतु ₹10 लाख का 100% निःशुल्क सरकारी अनुदान।",
    "keyBenefits": [
      "Grant-in-aid up to ₹10.00 Lakhs for physical prototype development",
      "Access to state-of-the-art PRAYAS fabrication labs (Fab Labs) with 3D printers and CNC machines",
      "100% grant — no equity, no collateral, no repayment",
      "Technical co-working workspace and patent filing advisory provided free"
    ],
    "hindiKeyBenefits": [
      "भौतिक प्रोटोटाइप विकास हेतु ₹10 लाख का शत-प्रतिशत सरकारी अनुदान",
      "3डी प्रिंटर एवं सीएनसी मशीनों से सुसज्जित फैब-लैब का निःशुल्क उपयोग",
      "शून्य कर्ज एवं बिना किसी इक्विटी के उपलब्ध"
    ],
    "targetBeneficiaries": [
      "Grassroots Innovators, Engineering Students, Hardware Hackers, Rural Problem Solvers"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "DST Hardware Prototype Grant (₹10 Lakhs 100% Free)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income limit.",
      "minAge": 18,
      "maxAge": 45,
      "allowedPurposes": [
        "start_business",
        "micro_project",
        "equipment_purchase"
      ],
      "minProjectCost": 50000,
      "maxProjectCost": 1000000,
      "maxFinancingPercentage": 100,
      "promoterContributionMinPct": 0,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Hardware Innovators",
        "IoT Developers"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 50000,
      "maxLoanAmount": 1000000,
      "interestRateStandard": 0,
      "interestRateConcessionalWomen": 0,
      "rebateOnPromptRepaymentPct": 0,
      "maxMoratoriumMonths": 0,
      "maxTenureYears": 0,
      "subsidyDetails": "100% non-repayable grant from Department of Science & Technology."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "prototype_doc",
        "name": "Detailed Hardware Architecture & CAD/BOM Schema",
        "hindiName": "हार्डवेयर डिजाइन एवं बीओएम विवरण",
        "required": true,
        "category": "project",
        "description": "Bill of materials and proof of feasibility."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB"
    ],
    "applicationPathway": "Apply through nominated PRAYAS centres (DST approved TBI incubators across India).",
    "officialSourceUrl": "https://www.nidhi-prayas.org/",
    "gazetteNotificationRef": "DST/NIDHI-PRAYAS/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  },
  {
    "id": "tide-meity-tech",
    "code": "TIDE-MEITY-74",
    "name": "TIDE 2.0 (Technology Incubation Scheme - MeitY)",
    "hindiName": "टाइड 2.0 (प्रौद्योगिकी इनक्यूबेशन एवं विकास योजना - MeitY)",
    "issuingAgency": "MeitY",
    "agencyFullName": "Ministry of Electronics and Information Technology",
    "schemeType": "subsidy_grant",
    "description": "Financial support up to ₹4.00 Lakhs (Entrepreneur-in-Residence) and ₹7.00 Lakhs (Grant) for ICT, AI, Fintech, and software startups addressing societal challenges in education, health, and agriculture.",
    "hindiDescription": "सॉफ्टवेयर, एआई, फिनटेक एवं मोबाइल ऐप स्टार्टअप्स को प्रोटोटाइप निर्माण एवं कंपनी निगमन हेतु ₹7 लाख तक का सरकारी अनुदान।",
    "keyBenefits": [
      "Entrepreneur-in-Residence (EiR) fellowship of ₹4.00 Lakhs (up to ₹30,000/month stipend)",
      "Grant support up to ₹7.00 Lakhs for software prototype and cloud server infrastructure",
      "Mentorship across 51 premier incubation centres (IITs, NITs, IIITs)",
      "Direct fast-track bridge into angel investor and seed funding networks"
    ],
    "hindiKeyBenefits": [
      "ईआईआर फेलोशिप के अंतर्गत ₹30,000 मासिक वजीफा (कुल ₹4 लाख)",
      "क्लाउड सर्वर एवं सॉफ्टवेयर प्रोटोटाइप हेतु ₹7 लाख तक का अनुदान",
      "आईआईटी एवं एनआईटी इनक्यूबेटरों में तकनीकी मेंटरशिप"
    ],
    "targetBeneficiaries": [
      "Software Developers, AI Innovators, College Tech Founders, Rural Digi-Entrepreneurs"
    ],
    "jurisdictionLevel": "national",
    "applicableState": "All",
    "applicableDistricts": [
      "All"
    ],
    "isOpenToAllCategories": true,
    "coverageBadge": "MeitY Tech Startup Grant (Up to ₹7 Lakhs Grant + Stipend)",
    "subsidyType": "capital_subsidy",
    "eligibility": {
      "allowedCategories": [
        "ALL",
        "SC",
        "ST",
        "OBC",
        "General"
      ],
      "maxAnnualFamilyIncome": null,
      "incomeCeilingNotes": "No income ceiling.",
      "minAge": 18,
      "maxAge": 40,
      "allowedPurposes": [
        "start_business",
        "micro_project"
      ],
      "minProjectCost": 50000,
      "maxProjectCost": 700000,
      "maxFinancingPercentage": 100,
      "promoterContributionMinPct": 0,
      "genderPreference": "all",
      "specialTargetGroups": [
        "Software Founders",
        "AI Developers"
      ]
    },
    "financialTerms": {
      "minLoanAmount": 50000,
      "maxLoanAmount": 700000,
      "interestRateStandard": 0,
      "interestRateConcessionalWomen": 0,
      "rebateOnPromptRepaymentPct": 0,
      "maxMoratoriumMonths": 0,
      "maxTenureYears": 0,
      "subsidyDetails": "100% grant funded by Ministry of Electronics and IT."
    },
    "requiredDocuments": [
      {
        "id": "aadhaar_pan",
        "name": "Aadhaar Card and PAN Card",
        "hindiName": "आधार एवं पैन कार्ड",
        "required": true,
        "category": "identity",
        "description": "Mandatory identity and address proof."
      },
      {
        "id": "bank_statement",
        "name": "Bank Account Passbook / Statement",
        "hindiName": "बैंक पासबुक / विवरण",
        "required": true,
        "category": "bank",
        "description": "Active bank account details for DBT."
      },
      {
        "id": "software_wireframes",
        "name": "Software Product Concept / Wireframes / Code Repository",
        "hindiName": "सॉफ्टवेयर आर्किटेक्चर एवं वायरफ्रेम",
        "required": true,
        "category": "project",
        "description": "Tech roadmap description."
      }
    ],
    "channelPartnerTypes": [
      "SCA",
      "PSB"
    ],
    "applicationPathway": "Apply through MeitY Startup Hub (meitystartuphub.in) or partner TIDE 2.0 incubators.",
    "officialSourceUrl": "https://meitystartuphub.in/",
    "gazetteNotificationRef": "MeitY/TIDE-2.0/2023-26",
    "lastVerifiedDate": "2026-02-15",
    "isDemoData": false
  }
];
