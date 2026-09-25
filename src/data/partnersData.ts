import { ChannelPartner } from '../types';
import saarthiDemoData from './saarthi-demo-data.json';

export const CHANNEL_PARTNERS: ChannelPartner[] = [
  {
    "id": "sca-delhi-dscfdc",
    "name": "Delhi SC/ST/OBC/Minorities/Handicapped Financial & Development Corp (DSFDC)",
    "nameHi": "दिल्ली एससी/एसटी/ओबीसी वित्त एवं विकास निगम (डीएसएफडीसी)",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Delhi",
    "district": "Central",
    "city": "New Delhi",
    "address": "Ambedkar Bhawan, Sector 16, Rohini, New Delhi",
    "pincode": "110085",
    "contactPhone": "+91 11 2788 2855",
    "email": "md-dsfdc@delhi.gov.in",
    "nodalOfficer": "Shri R. K. Meena (General Manager - Credit)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "nsfdc-mahila-samriddhi",
      "nbcfdc-general-term-loan",
      "nbcfdc-new-swarnima",
      "nskfdc-swachhta-udyami",
      "nhfdc-divyangjan-term",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NSFDC",
      "NBCFDC",
      "NSKFDC",
      "NHFDC",
      "MoSJE"
    ],
    "lat": 28.7324,
    "lng": 77.1147,
    "statusVerified": true,
    "statusNote": "Apex Delhi State SCA for marginalized enterprise finance.",
    "onlinePortalUrl": "https://dsfdc.delhi.gov.in",
    "categories": [
      "SC",
      "ST",
      "OBC",
      "Divyangjan",
      "Minority",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 42,
    "overdueBlocked": false
  },
  {
    "id": "psb-delhi-sbi-cp",
    "name": "State Bank of India (SBI) - Specialized MSME Branch, Connaught Place",
    "nameHi": "भारतीय स्टेट बैंक (एसबीआई) - विशिष्ट एमएसएमई शाखा, कनॉट प्लेस",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Delhi",
    "district": "Central",
    "city": "New Delhi",
    "address": "11, Parliament Street, Connaught Circus, New Delhi",
    "pincode": "110001",
    "contactPhone": "+91 11 2337 4100",
    "email": "sme.cpdelhi@sbi.co.in",
    "nodalOfficer": "Mr. Arvind Aggarwal (Assistant General Manager - SME)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmmy-mudra-kishore-tarun",
      "nsfdc-term-loan",
      "pmegp",
      "cgtmse",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "SIDBI",
      "DFS",
      "MUDRA",
      "NSFDC"
    ],
    "lat": 28.6289,
    "lng": 77.2154,
    "statusVerified": true,
    "statusNote": "Prime central hub for Stand-Up India and Mudra sanctions in NCR.",
    "onlinePortalUrl": "https://bank.sbi",
    "categories": [
      "SC",
      "ST",
      "OBC",
      "General",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 55,
    "overdueBlocked": false
  },
  {
    "id": "sca-delhi-dsiidc-cp",
    "name": "Delhi State Industrial & Infrastructure Dev. Corp. (DSIIDC) - MSME Nodal Center",
    "nameHi": "दिल्ली राज्य औद्योगिक एवं अवसंरचना विकास निगम (DSIIDC)",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Delhi",
    "district": "New Delhi",
    "city": "New Delhi",
    "address": "N-36, Bombay Life Building, Connaught Circus, New Delhi",
    "pincode": "110001",
    "contactPhone": "+91 11 2331 4231",
    "email": "msme.cell@dsiidc.org",
    "nodalOfficer": "Smt. Sunita Sharma (Chief Project Officer)",
    "supportedSchemes": [
      "pmegp",
      "nsfdc-term-loan",
      "stand-up-india-scheme",
      "cgtmse"
    ],
    "supportedAgencies": [
      "MoSJE",
      "MSME",
      "DSIIDC"
    ],
    "lat": 28.6328,
    "lng": 77.2197,
    "statusVerified": true,
    "statusNote": "Direct state single-window industrial subsidy & shed allotment desk.",
    "onlinePortalUrl": "https://dsiidc.org",
    "categories": [
      "SC",
      "ST",
      "OBC",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 38,
    "overdueBlocked": false
  },
  {
    "id": "sca-delhi-kvib-rouse",
    "name": "Delhi Khadi and Village Industries Board (KVIB) - Central Artisan Hub",
    "nameHi": "दिल्ली खादी एवं ग्रामोद्योग बोर्ड (KVIB)",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Delhi",
    "district": "Central",
    "city": "New Delhi",
    "address": "Udyog Sadan, 419, F.I.E. Patparganj / Rouse Avenue, New Delhi",
    "pincode": "110002",
    "contactPhone": "+91 11 2323 1184",
    "email": "director-kvib@delhi.gov.in",
    "nodalOfficer": "Shri Manoj Kumar (Director - Village Industries)",
    "supportedSchemes": [
      "pmegp",
      "pm-vishwakarma",
      "nbcfdc-micro-credit",
      "nsfdc-mahila-samriddhi"
    ],
    "supportedAgencies": [
      "KVIC",
      "NBCFDC",
      "NSFDC"
    ],
    "lat": 28.6291,
    "lng": 77.2415,
    "statusVerified": true,
    "statusNote": "PMEGP and PM-Vishwakarma primary toolkit nodal facilitation desk.",
    "onlinePortalUrl": "https://delhi.gov.in/kvib",
    "categories": [
      "OBC",
      "SC",
      "SafaiKaramchari",
      "Women",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 48,
    "overdueBlocked": false
  },
  {
    "id": "sca-delhi-nsic-okhla",
    "name": "National Small Industries Corporation (NSIC) - Technical Services Centre",
    "nameHi": "राष्ट्रीय लघु उद्योग निगम (NSIC) - ओखला तकनीकी केंद्र",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Delhi",
    "district": "South",
    "city": "New Delhi",
    "address": "NSIC Bhawan, Okhla Industrial Estate Phase III, New Delhi",
    "pincode": "110020",
    "contactPhone": "+91 11 2692 6270",
    "email": "ntscok@nsic.co.in",
    "nodalOfficer": "Shri O. P. Singh (Senior General Manager)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "cgtmse",
      "nsfdc-term-loan",
      "pmegp"
    ],
    "supportedAgencies": [
      "MSME",
      "MoSJE",
      "NSIC"
    ],
    "lat": 28.5367,
    "lng": 77.2711,
    "statusVerified": true,
    "statusNote": "Bank tie-up scheme and credit facilitation counter for SC/ST and OBC MSMEs.",
    "onlinePortalUrl": "https://nsic.co.in",
    "categories": [
      "SC",
      "ST",
      "OBC",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 52,
    "overdueBlocked": false
  },
  {
    "id": "psb-delhi-pnb-rajendra",
    "name": "Punjab National Bank (PNB) - Specialized MSME Sastra Center, Rajendra Place",
    "nameHi": "पंजाब नेशनल बैंक (पीएनबी) - एमएसएमई शास्त्र केंद्र, राजेंद्र प्लेस",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Delhi",
    "district": "Central",
    "city": "New Delhi",
    "address": "7, Bhikhaiji Cama Place / PNB House, Rajendra Place, New Delhi",
    "pincode": "110008",
    "contactPhone": "+91 11 2574 3822",
    "email": "sastradelhi@pnb.co.in",
    "nodalOfficer": "Mr. Vivek Chawla (Chief Manager - Priority Credit)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmmy-mudra-kishore-tarun",
      "nsfdc-term-loan",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "DFS",
      "NSFDC",
      "MUDRA"
    ],
    "lat": 28.6438,
    "lng": 77.1784,
    "statusVerified": true,
    "statusNote": "Priority sanctioning desk for SC/ST Stand-Up India applicants.",
    "onlinePortalUrl": "https://pnbindia.in",
    "categories": [
      "SC",
      "ST",
      "Women",
      "OBC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 60,
    "overdueBlocked": false
  },
  {
    "id": "psb-delhi-canara-chandni",
    "name": "Canara Bank - Lead District Bank Office, Chandni Chowk",
    "nameHi": "केनरा बैंक - लीड जिला बैंक कार्यालय, चांदनी चौक",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Delhi",
    "district": "North",
    "city": "Delhi",
    "address": "Chandni Chowk Main Road, Near Fatehpuri, Delhi",
    "pincode": "110006",
    "contactPhone": "+91 11 2396 5410",
    "email": "ldodelhi@canarabank.com",
    "nodalOfficer": "Smt. Radhika Iyer (Divisional Manager)",
    "supportedSchemes": [
      "pmmy-mudra-kishore-tarun",
      "stand-up-india-scheme",
      "nbcfdc-micro-credit",
      "pmegp"
    ],
    "supportedAgencies": [
      "MUDRA",
      "NBCFDC",
      "SIDBI"
    ],
    "lat": 28.6562,
    "lng": 77.2275,
    "statusVerified": true,
    "statusNote": "Lead district coordination office for old Delhi commercial and artisan loans.",
    "onlinePortalUrl": "https://canarabank.com",
    "categories": [
      "OBC",
      "General",
      "Minority",
      "SC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 45,
    "overdueBlocked": false
  },
  {
    "id": "psb-delhi-bob-nehru",
    "name": "Bank of Baroda - Specialized SME Lending Branch, Nehru Place",
    "nameHi": "बैंक ऑफ बड़ौदा - विशिष्ट एसएमई ऋण शाखा, नेहरू प्लेस",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Delhi",
    "district": "South",
    "city": "New Delhi",
    "address": "Eros Corporate Tower, 3rd Floor, Nehru Place, New Delhi",
    "pincode": "110019",
    "contactPhone": "+91 11 2642 9811",
    "email": "sme.nehruplace@bankofbaroda.com",
    "nodalOfficer": "Mr. Pradeep Tandon (Assistant General Manager)",
    "supportedSchemes": [
      "cgtmse",
      "stand-up-india-scheme",
      "pmmy-mudra-kishore-tarun",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "MUDRA",
      "SIDBI",
      "MoSJE"
    ],
    "lat": 28.5494,
    "lng": 77.2536,
    "statusVerified": true,
    "statusNote": "Fast-track collateral-free lending counter under CGTMSE and Stand-Up India.",
    "onlinePortalUrl": "https://bankofbaroda.in",
    "categories": [
      "General",
      "SC",
      "ST",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 50,
    "overdueBlocked": false
  },
  {
    "id": "psb-delhi-union-karol",
    "name": "Union Bank of India - Mid Corporate & SME Center, Karol Bagh",
    "nameHi": "यूनियन बैंक ऑफ इंडिया - मध्यम कॉर्पोरेट एवं एसएमई केंद्र, करोल बाग",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Delhi",
    "district": "Central",
    "city": "New Delhi",
    "address": "Pusa Road, Opposite Metro Pillar 84, Karol Bagh, New Delhi",
    "pincode": "110005",
    "contactPhone": "+91 11 2578 4591",
    "email": "smec.karolbagh@unionbankofindia.bank",
    "nodalOfficer": "Shri Amit Narang (Chief Manager - SME)",
    "supportedSchemes": [
      "pmmy-mudra-kishore-tarun",
      "nsfdc-term-loan",
      "nbcfdc-general-term-loan"
    ],
    "supportedAgencies": [
      "NSFDC",
      "NBCFDC",
      "MUDRA"
    ],
    "lat": 28.6469,
    "lng": 77.1895,
    "statusVerified": true,
    "statusNote": "Trade and retail concessional working capital desk.",
    "onlinePortalUrl": "https://unionbankofindia.co.in",
    "categories": [
      "SC",
      "OBC",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 44,
    "overdueBlocked": false
  },
  {
    "id": "psb-delhi-cbi-parliament",
    "name": "Central Bank of India - Nodal Priority Desk, Parliament Street",
    "nameHi": "सेंट्रल बैंक ऑफ इंडिया - नोडल प्राथमिकता डेस्क, संसद मार्ग",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Delhi",
    "district": "New Delhi",
    "city": "New Delhi",
    "address": "Jeevan Tara Building, 5, Parliament Street, New Delhi",
    "pincode": "110001",
    "contactPhone": "+91 11 2334 2271",
    "email": "nodal.delhi@centralbank.co.in",
    "nodalOfficer": "Mr. Deepak Joshi (Regional Manager)",
    "supportedSchemes": [
      "nsfdc-mahila-samriddhi",
      "nbcfdc-new-swarnima",
      "stand-up-india-scheme"
    ],
    "supportedAgencies": [
      "NSFDC",
      "NBCFDC",
      "DFS"
    ],
    "lat": 28.6258,
    "lng": 77.2133,
    "statusVerified": true,
    "statusNote": "Dedicated women entrepreneurship credit desk.",
    "onlinePortalUrl": "https://centralbankofindia.co.in",
    "categories": [
      "Women",
      "SC",
      "ST",
      "OBC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 35,
    "overdueBlocked": false
  },
  {
    "id": "psb-delhi-indian-janakpuri",
    "name": "Indian Bank - MSME City Center, Janakpuri",
    "nameHi": "इंडियन बैंक - एमएसएमई सिटी सेंटर, जनकपुरी",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Delhi",
    "district": "West",
    "city": "New Delhi",
    "address": "District Centre, Janakpuri, New Delhi",
    "pincode": "110058",
    "contactPhone": "+91 11 2559 1234",
    "email": "msme.janakpuri@indianbank.co.in",
    "nodalOfficer": "Smt. Kavita Pillai (Assistant General Manager)",
    "supportedSchemes": [
      "pmmy-mudra-kishore-tarun",
      "pmegp",
      "nsfdc-term-loan"
    ],
    "supportedAgencies": [
      "MUDRA",
      "NSFDC",
      "MSME"
    ],
    "lat": 28.6288,
    "lng": 77.0818,
    "statusVerified": true,
    "statusNote": "West Delhi priority processing center for service and manufacturing.",
    "onlinePortalUrl": "https://indianbank.in",
    "categories": [
      "SC",
      "ST",
      "OBC",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 49,
    "overdueBlocked": false
  },
  {
    "id": "psb-delhi-boi-pitampura",
    "name": "Bank of India - SME Care Desk, Pitampura Netaji Subhash Place",
    "nameHi": "बैंक ऑफ इंडिया - एसएमई केयर डेस्क, पीतमपुरा",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Delhi",
    "district": "North West",
    "city": "Delhi",
    "address": "Pearls Omaxe Tower, Netaji Subhash Place, Pitampura, Delhi",
    "pincode": "110034",
    "contactPhone": "+91 11 2735 6780",
    "email": "nsp.delhi@bankofindia.co.in",
    "nodalOfficer": "Mr. Rakesh Saxena (Chief Manager)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pm-vishwakarma",
      "nbcfdc-micro-credit"
    ],
    "supportedAgencies": [
      "SIDBI",
      "NBCFDC",
      "MUDRA"
    ],
    "lat": 28.6924,
    "lng": 77.1511,
    "statusVerified": true,
    "statusNote": "Artisan loan verification & direct Mudra disbursement.",
    "onlinePortalUrl": "https://bankofindia.co.in",
    "categories": [
      "OBC",
      "SafaiKaramchari",
      "General",
      "SC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 51,
    "overdueBlocked": false
  },
  {
    "id": "psb-delhi-psb-mayapuri",
    "name": "Punjab & Sind Bank - Priority Lending Hub, Mayapuri Industrial Area",
    "nameHi": "पंजाब एंड सिंध बैंक - प्राथमिकता ऋण केंद्र, मायापुरी",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Delhi",
    "district": "West",
    "city": "New Delhi",
    "address": "B-70, Mayapuri Industrial Area Phase 1, New Delhi",
    "pincode": "110064",
    "contactPhone": "+91 11 2811 4455",
    "email": "mayapuri@psb.co.in",
    "nodalOfficer": "Shri Gurpreet Singh (Senior Manager)",
    "supportedSchemes": [
      "pmegp",
      "nsfdc-term-loan",
      "cgtmse",
      "stand-up-india-scheme"
    ],
    "supportedAgencies": [
      "MSME",
      "NSFDC",
      "SIDBI"
    ],
    "lat": 28.6369,
    "lng": 77.1122,
    "statusVerified": true,
    "statusNote": "Industrial tools, engineering fabrication & machinery term loans.",
    "onlinePortalUrl": "https://punjabandsindbank.co.in",
    "categories": [
      "SC",
      "ST",
      "General",
      "Minority"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 40,
    "overdueBlocked": false
  },
  {
    "id": "psb-delhi-uco-laxmi",
    "name": "UCO Bank - Concessional Credit Branch, Laxmi Nagar",
    "nameHi": "यूको बैंक - रियायती ऋण शाखा, लक्ष्मी नगर",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Delhi",
    "district": "East",
    "city": "Delhi",
    "address": "Vikas Marg, Opposite Metro Pillar 32, Laxmi Nagar, Delhi",
    "pincode": "110092",
    "contactPhone": "+91 11 2244 5566",
    "email": "laxminagar@ucobank.co.in",
    "nodalOfficer": "Smt. Deepa Roy (Branch Head)",
    "supportedSchemes": [
      "nbcfdc-general-term-loan",
      "nsfdc-mahila-samriddhi",
      "pmmy-mudra-kishore-tarun"
    ],
    "supportedAgencies": [
      "NBCFDC",
      "NSFDC",
      "MUDRA"
    ],
    "lat": 28.6304,
    "lng": 77.2772,
    "statusVerified": true,
    "statusNote": "East Delhi retail enterprise & micro credit priority center.",
    "onlinePortalUrl": "https://ucobank.com",
    "categories": [
      "OBC",
      "Women",
      "SC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 37,
    "overdueBlocked": false
  },
  {
    "id": "rrb-delhi-nabard-rajendra",
    "name": "NABARD Delhi Regional Nodal Office & Rural Enterprise Desk",
    "nameHi": "नाबार्ड दिल्ली क्षेत्रीय नोडल कार्यालय एवं ग्रामीण उद्यम डेस्क",
    "typeName": "Regional Rural Bank (RRB)",
    "type": "RRB",
    "state": "Delhi",
    "district": "Central",
    "city": "New Delhi",
    "address": "NABARD Tower, 24, Rajendra Place, New Delhi",
    "pincode": "110008",
    "contactPhone": "+91 11 2573 8911",
    "email": "delhi.ro@nabard.org",
    "nodalOfficer": "Shri B. K. Singhal (Chief General Manager)",
    "supportedSchemes": [
      "pmegp",
      "nbcfdc-micro-credit",
      "nsfdc-mahila-samriddhi",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NABARD",
      "NBCFDC",
      "NSFDC"
    ],
    "lat": 28.6445,
    "lng": 77.1812,
    "statusVerified": true,
    "statusNote": "Apex refinance and micro-enterprise monitoring institution for NCR region.",
    "onlinePortalUrl": "https://nabard.org",
    "categories": [
      "SC",
      "ST",
      "OBC",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 33,
    "overdueBlocked": false
  },
  {
    "id": "rrb-delhi-shgb-najafgarh",
    "name": "Sarva Haryana Gramin Bank (SHGB) - NCR Delhi Boundary Desk",
    "nameHi": "सर्व हरियाणा ग्रामीण बैंक (एसएचजीबी) - नजफगढ़ एक्सटेंशन हब",
    "typeName": "Regional Rural Bank (RRB)",
    "type": "RRB",
    "state": "Delhi",
    "district": "South West",
    "city": "New Delhi",
    "address": "Main Najafgarh-Gurugram Road, Najafgarh, New Delhi",
    "pincode": "110043",
    "contactPhone": "+91 11 2801 7712",
    "email": "najafgarh@shgbank.co.in",
    "nodalOfficer": "Shri Satish Dhull (Senior Branch Manager)",
    "supportedSchemes": [
      "pmmy-mudra-kishore-tarun",
      "nbcfdc-micro-credit",
      "nsfdc-mahila-samriddhi"
    ],
    "supportedAgencies": [
      "NABARD",
      "MUDRA",
      "NBCFDC"
    ],
    "lat": 28.6092,
    "lng": 76.9854,
    "statusVerified": true,
    "statusNote": "Rural peri-urban enterprise credit for Southwest Delhi artisans.",
    "onlinePortalUrl": "https://shgb.co.in",
    "categories": [
      "OBC",
      "SC",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 46,
    "overdueBlocked": false
  },
  {
    "id": "rrb-delhi-sidbi-barakhamba",
    "name": "Small Industries Development Bank of India (SIDBI) - Delhi Regional Office",
    "nameHi": "भारतीय लघु उद्योग विकास बैंक (सिडबी) - दिल्ली क्षेत्रीय कार्यालय",
    "typeName": "Regional Rural Bank (RRB)",
    "type": "RRB",
    "state": "Delhi",
    "district": "New Delhi",
    "city": "New Delhi",
    "address": "Videocon Tower, E-1, Jhandewalan Extension / Barakhamba Road, New Delhi",
    "pincode": "110055",
    "contactPhone": "+91 11 2368 2000",
    "email": "delhiro@sidbi.in",
    "nodalOfficer": "Mr. Hemant Verma (General Manager - Stand-Up India)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "cgtmse",
      "pm-vishwakarma",
      "nsfdc-term-loan"
    ],
    "supportedAgencies": [
      "SIDBI",
      "MoSJE",
      "DFS"
    ],
    "lat": 28.6472,
    "lng": 77.2021,
    "statusVerified": true,
    "statusNote": "Statutory Stand-Up India portal custodian and direct credit window.",
    "onlinePortalUrl": "https://sidbi.in",
    "categories": [
      "SC",
      "ST",
      "Women",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 58,
    "overdueBlocked": false
  },
  {
    "id": "rrb-delhi-prathama-shahdara",
    "name": "Prathama UP Gramin Bank - NCR Boundary Credit Office, Shahdara",
    "nameHi": "प्रथमा यूपी ग्रामीण बैंक - शाहदरा एनसीआर डेस्क",
    "typeName": "Regional Rural Bank (RRB)",
    "type": "RRB",
    "state": "Delhi",
    "district": "Shahdara",
    "city": "Delhi",
    "address": "Main GT Road, Near Shahdara Flyover, Shahdara, Delhi",
    "pincode": "110032",
    "contactPhone": "+91 11 2232 4589",
    "email": "shahdara@prathamaupbank.com",
    "nodalOfficer": "Shri R. P. Verma (Lead Officer)",
    "supportedSchemes": [
      "nbcfdc-micro-credit",
      "nsfdc-term-loan",
      "pmmy-mudra-kishore-tarun"
    ],
    "supportedAgencies": [
      "NABARD",
      "NBCFDC",
      "NSFDC"
    ],
    "lat": 28.6734,
    "lng": 77.2912,
    "statusVerified": true,
    "statusNote": "Trans-Yamuna micro enterprise lending and joint-liability group desk.",
    "onlinePortalUrl": "https://prathamaupbank.com",
    "categories": [
      "SC",
      "OBC",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 41,
    "overdueBlocked": false
  },
  {
    "id": "mfi-delhi-fusion-naraina",
    "name": "Fusion Micro Finance Ltd. - Central NCR Nodal Office, Naraina",
    "nameHi": "फ्यूजन माइक्रो फाइनेंस लिमिटेड - नारायणा",
    "typeName": "NBFC-MFI Accredited Partner",
    "type": "NBFC-MFI",
    "state": "Delhi",
    "district": "South West",
    "city": "New Delhi",
    "address": "Plot No. 100, Naraina Industrial Area Phase 1, New Delhi",
    "pincode": "110028",
    "contactPhone": "+91 11 4664 6600",
    "email": "customercare@fusionmicrofinance.com",
    "nodalOfficer": "Smt. Ananya Sen (Head - Concessional Products)",
    "supportedSchemes": [
      "nbcfdc-micro-credit",
      "nsfdc-mahila-samriddhi",
      "pmmy-mudra-kishore-tarun"
    ],
    "supportedAgencies": [
      "NBCFDC",
      "NSFDC",
      "MUDRA"
    ],
    "lat": 28.6251,
    "lng": 77.1384,
    "statusVerified": true,
    "statusNote": "RBI registered NBFC-MFI delivering door-step credit to marginalized women.",
    "onlinePortalUrl": "https://fusionmicrofinance.com",
    "categories": [
      "Women",
      "SC",
      "ST",
      "OBC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 62,
    "overdueBlocked": false
  },
  {
    "id": "mfi-delhi-satin-peeragarhi",
    "name": "Satin Creditcare Network Ltd. - West Delhi Micro Hub, Peeragarhi",
    "nameHi": "सैटिन क्रेडिटकेयर नेटवर्क लिमिटेड - पीरागढ़ी",
    "typeName": "NBFC-MFI Accredited Partner",
    "type": "NBFC-MFI",
    "state": "Delhi",
    "district": "West",
    "city": "Delhi",
    "address": "Plot No. 12, Udyog Nagar, Near Peeragarhi Metro, Delhi",
    "pincode": "110041",
    "contactPhone": "+91 11 4754 5000",
    "email": "priority@satincreditcare.com",
    "nodalOfficer": "Mr. Saurabh Tyagi (Zonal Micro-Credit Manager)",
    "supportedSchemes": [
      "nbcfdc-micro-credit",
      "nsfdc-mahila-samriddhi",
      "nskfdc-swachhta-udyami"
    ],
    "supportedAgencies": [
      "NBCFDC",
      "NSKFDC",
      "NSFDC"
    ],
    "lat": 28.6791,
    "lng": 77.0945,
    "statusVerified": true,
    "statusNote": "Accredited microfinance channel for sanitation workers and women SHGs.",
    "onlinePortalUrl": "https://satincreditcare.com",
    "categories": [
      "SafaiKaramchari",
      "SC",
      "OBC",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 59,
    "overdueBlocked": false
  },
  {
    "id": "mfi-delhi-satya-okhla",
    "name": "Satya MicroCapital Ltd. - Headquarters & National Inclusion Desk",
    "nameHi": "सत्या माइक्रो-कैपिटल लिमिटेड - ओखला मुख्यालय",
    "typeName": "NBFC-MFI Accredited Partner",
    "type": "NBFC-MFI",
    "state": "Delhi",
    "district": "South",
    "city": "New Delhi",
    "address": "519, 5th Floor, DLF Prime Tower, Okhla Phase 1, New Delhi",
    "pincode": "110020",
    "contactPhone": "+91 11 4980 2600",
    "email": "inclusion@satyamicrocapital.com",
    "nodalOfficer": "Shri Vivek Tiwari (Managing Director & Nodal Lead)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "nbcfdc-micro-credit",
      "pm-vishwakarma",
      "pmmy-mudra-kishore-tarun"
    ],
    "supportedAgencies": [
      "NSFDC",
      "NBCFDC",
      "SIDBI"
    ],
    "lat": 28.5284,
    "lng": 77.2798,
    "statusVerified": true,
    "statusNote": "Digital paperless loan sanctions with prompt repayment 1% interest rebate.",
    "onlinePortalUrl": "https://satyamicrocapital.com",
    "categories": [
      "SC",
      "ST",
      "OBC",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 48,
    "overdueBlocked": false
  },
  {
    "id": "mfi-delhi-muthoot-dwarka",
    "name": "Muthoot Microfin Ltd. - South West Delhi Regional Office, Dwarka",
    "nameHi": "मुथूट माइक्रोफिन लिमिटेड - द्वारका",
    "typeName": "NBFC-MFI Accredited Partner",
    "type": "NBFC-MFI",
    "state": "Delhi",
    "district": "South West",
    "city": "New Delhi",
    "address": "Sector 12 Metro Station Complex, Dwarka, New Delhi",
    "pincode": "110078",
    "contactPhone": "+91 11 2803 8900",
    "email": "dwarka.micro@muthoot.com",
    "nodalOfficer": "Smt. Priya Menon (Regional Manager)",
    "supportedSchemes": [
      "nsfdc-mahila-samriddhi",
      "nbcfdc-new-swarnima",
      "stand-up-india-scheme"
    ],
    "supportedAgencies": [
      "NSFDC",
      "NBCFDC",
      "MUDRA"
    ],
    "lat": 28.5921,
    "lng": 77.0392,
    "statusVerified": true,
    "statusNote": "Doorstep micro-enterprise credit delivery for women entrepreneurs.",
    "onlinePortalUrl": "https://muthootmicrofin.com",
    "categories": [
      "Women",
      "OBC",
      "SC",
      "Minority"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 43,
    "overdueBlocked": false
  },
  {
    "id": "sca-raj-anuprati",
    "name": "Rajasthan SC and ST Finance and Development Cooperative Corp. (Anuja Nigam)",
    "nameHi": "राजस्थान अनुसूचित जाति एवं जनजाति वित्त एवं विकास सहकारी निगम (अनुजा निगम)",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Rajasthan",
    "district": "Jaipur",
    "city": "Jaipur",
    "address": "Nehru Sahakar Bhawan, 4th Floor, 22 Godam Circle, Jaipur",
    "pincode": "302005",
    "contactPhone": "+91 141 274 0846",
    "email": "md.anujanigam@rajasthan.gov.in",
    "nodalOfficer": "Shri B. L. Bairwa (General Manager - Credit)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "nsfdc-mahila-samriddhi",
      "nsfdc-education-loan",
      "stand-up-india-scheme",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NSFDC",
      "MoSJE"
    ],
    "lat": 26.8927,
    "lng": 75.7958,
    "statusVerified": true,
    "statusNote": "State Nodal office directly processing portal applications via Jan Soochna.",
    "onlinePortalUrl": "https://anujanigam.rajasthan.gov.in",
    "categories": [
      "SC",
      "ST",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 45,
    "overdueBlocked": false
  },
  {
    "id": "psb-raj-bob-jodhpur",
    "name": "Bank of Baroda - SME Lead District Office, Jodhpur",
    "nameHi": "बैंक ऑफ बड़ौदा - एसएमई अग्रणी जिला कार्यालय, जोधपुर",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Rajasthan",
    "district": "Jodhpur",
    "city": "Jodhpur",
    "address": "Soleti Gate, High Court Road, Jodhpur",
    "pincode": "342001",
    "contactPhone": "+91 291 263 7100",
    "email": "jodhpur.sme@bankofbaroda.co.in",
    "nodalOfficer": "Mr. Mahendra Singh (Chief Manager)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmmy-mudra-kishore-tarun",
      "pm-vishwakarma",
      "pmegp"
    ],
    "supportedAgencies": [
      "SIDBI",
      "DFS",
      "MUDRA"
    ],
    "lat": 26.2918,
    "lng": 73.0169,
    "statusVerified": true,
    "statusNote": "Specialized handicraft and desert artisan term lending cell.",
    "onlinePortalUrl": "https://bankofbaroda.in",
    "categories": [
      "General",
      "SC",
      "ST",
      "OBC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 52,
    "overdueBlocked": false
  },
  {
    "id": "sca-raj-robcfdc-jaipur",
    "name": "Rajasthan Other Backward Classes Finance & Dev. Corp. (ROBCFDC)",
    "nameHi": "राजस्थान अन्य पिछड़ा वर्ग वित्त एवं विकास निगम",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Rajasthan",
    "district": "Jaipur",
    "city": "Jaipur",
    "address": "Ambedkar Bhawan, Tonk Road, Jaipur",
    "pincode": "302015",
    "contactPhone": "+91 141 270 4589",
    "email": "robcfdc@rajasthan.gov.in",
    "nodalOfficer": "Smt. Anita Meena (Project Officer)",
    "supportedSchemes": [
      "nbcfdc-general-term-loan",
      "nbcfdc-new-swarnima",
      "nbcfdc-micro-credit",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NBCFDC",
      "MoSJE"
    ],
    "lat": 26.8741,
    "lng": 75.8012,
    "statusVerified": true,
    "statusNote": "OBC and traditional artisan concessional loan hub.",
    "onlinePortalUrl": "https://socialjustice.rajasthan.gov.in",
    "categories": [
      "OBC",
      "Women",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 40,
    "overdueBlocked": false
  },
  {
    "id": "sca-raj-minorities-jaipur",
    "name": "Rajasthan Minorities Finance and Development Cooperative Corp. Ltd.",
    "nameHi": "राजस्थान अल्पसंख्यक वित्त एवं विकास सहकारी निगम",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Rajasthan",
    "district": "Jaipur",
    "city": "Jaipur",
    "address": "Karuna Bhawan, Near Gandhi Circle, JLN Marg, Jaipur",
    "pincode": "302004",
    "contactPhone": "+91 141 270 9981",
    "email": "rmfdcc@rajasthan.gov.in",
    "nodalOfficer": "Shri Mohammad Iqbal (Nodal Officer)",
    "supportedSchemes": [
      "pmegp",
      "nbcfdc-micro-credit",
      "stand-up-india-scheme"
    ],
    "supportedAgencies": [
      "NMDFC",
      "MoSJE"
    ],
    "lat": 26.8833,
    "lng": 75.8145,
    "statusVerified": true,
    "statusNote": "Affirmative credit assistance for notified minority artisans.",
    "onlinePortalUrl": "https://minority.rajasthan.gov.in",
    "categories": [
      "Minority",
      "Women",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 38,
    "overdueBlocked": false
  },
  {
    "id": "sca-raj-divyangjan-jaipur",
    "name": "Rajasthan Directorate of Specially Abled Persons (Divyangjan Credit Cell)",
    "nameHi": "राजस्थान विशेष योग्यजन निदेशालय - ऋण प्रकोष्ठ",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Rajasthan",
    "district": "Jaipur",
    "city": "Jaipur",
    "address": "G-3/1, Raj Mahal Residency Area, Civil Lines, Jaipur",
    "pincode": "302006",
    "contactPhone": "+91 141 222 3556",
    "email": "dsap-raj@nic.in",
    "nodalOfficer": "Dr. R. C. Gupta (Director - Concessional Aid)",
    "supportedSchemes": [
      "nhfdc-divyangjan-term",
      "nsfdc-term-loan",
      "pmmy-mudra-kishore-tarun"
    ],
    "supportedAgencies": [
      "NHFDC",
      "MoSJE"
    ],
    "lat": 26.9034,
    "lng": 75.7891,
    "statusVerified": true,
    "statusNote": "Subsidized loan assistance for divyang entrepreneurs (>=40% disability).",
    "onlinePortalUrl": "https://dsap.rajasthan.gov.in",
    "categories": [
      "Divyangjan",
      "General",
      "SC",
      "OBC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 35,
    "overdueBlocked": false
  },
  {
    "id": "psb-raj-sbi-tilak",
    "name": "State Bank of India (SBI) - SME Lead District Branch, Tilak Nagar, Jaipur",
    "nameHi": "भारतीय स्टेट बैंक (एसबीआई) - तिलक नगर, जयपुर",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Rajasthan",
    "district": "Jaipur",
    "city": "Jaipur",
    "address": "A-24, Tilak Nagar, Shanti Path, Jaipur",
    "pincode": "302004",
    "contactPhone": "+91 141 262 1400",
    "email": "sme.jaipur@sbi.co.in",
    "nodalOfficer": "Shri Vikram Rathore (Chief Manager - SME)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmmy-mudra-kishore-tarun",
      "nsfdc-term-loan",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "SIDBI",
      "MUDRA",
      "NSFDC"
    ],
    "lat": 26.8956,
    "lng": 75.8234,
    "statusVerified": true,
    "statusNote": "Prime central Jaipur hub for Mudra & Stand-Up India sanctions.",
    "onlinePortalUrl": "https://bank.sbi",
    "categories": [
      "SC",
      "ST",
      "Women",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 55,
    "overdueBlocked": false
  },
  {
    "id": "psb-raj-bob-miroad",
    "name": "Bank of Baroda - Regional Head Office & MSME Desk, M.I. Road, Jaipur",
    "nameHi": "बैंक ऑफ बड़ौदा - क्षेत्रीय कार्यालय, एम.आई. रोड, जयपुर",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Rajasthan",
    "district": "Jaipur",
    "city": "Jaipur",
    "address": "Anand Bhawan, Sansar Chandra Road / M.I. Road, Jaipur",
    "pincode": "302001",
    "contactPhone": "+91 141 236 4921",
    "email": "rh.jaipur@bankofbaroda.com",
    "nodalOfficer": "Mr. Alok Mathur (Deputy General Manager)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pm-vishwakarma",
      "cgtmse",
      "pmegp"
    ],
    "supportedAgencies": [
      "SIDBI",
      "DFS",
      "MSME"
    ],
    "lat": 26.9189,
    "lng": 75.8012,
    "statusVerified": true,
    "statusNote": "Lead bank coordinating credit flows for micro units across Rajasthan.",
    "onlinePortalUrl": "https://bankofbaroda.in",
    "categories": [
      "General",
      "SC",
      "ST",
      "OBC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 60,
    "overdueBlocked": false
  },
  {
    "id": "psb-raj-pnb-tonk",
    "name": "Punjab National Bank (PNB) - SME Care Center, Tonk Road, Jaipur",
    "nameHi": "पंजाब नेशनल बैंक (पीएनबी) - टोंक रोड, जयपुर",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Rajasthan",
    "district": "Jaipur",
    "city": "Jaipur",
    "address": "PNB House, 2 Nehru Place, Tonk Road, Jaipur",
    "pincode": "302015",
    "contactPhone": "+91 141 274 2200",
    "email": "sme.tonk@pnb.co.in",
    "nodalOfficer": "Smt. Seema Choudhary (Chief Manager)",
    "supportedSchemes": [
      "pmmy-mudra-kishore-tarun",
      "nsfdc-term-loan",
      "pmegp"
    ],
    "supportedAgencies": [
      "MUDRA",
      "NSFDC",
      "MSME"
    ],
    "lat": 26.8856,
    "lng": 75.8045,
    "statusVerified": true,
    "statusNote": "Quick disbursement counter for service enterprise & agro processing.",
    "onlinePortalUrl": "https://pnbindia.in",
    "categories": [
      "SC",
      "OBC",
      "Women",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 48,
    "overdueBlocked": false
  },
  {
    "id": "psb-raj-cbi-cscheme",
    "name": "Central Bank of India - Regional Nodal Branch, C-Scheme, Jaipur",
    "nameHi": "सेंट्रल बैंक ऑफ इंडिया - सी-स्कीम, जयपुर",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Rajasthan",
    "district": "Jaipur",
    "city": "Jaipur",
    "address": "Sanskriti Bhawan, Ashok Marg, C-Scheme, Jaipur",
    "pincode": "302001",
    "contactPhone": "+91 141 237 8912",
    "email": "cscheme@centralbank.co.in",
    "nodalOfficer": "Shri Dinesh Pareek (Lead Officer)",
    "supportedSchemes": [
      "nsfdc-mahila-samriddhi",
      "nbcfdc-new-swarnima",
      "stand-up-india-scheme"
    ],
    "supportedAgencies": [
      "NSFDC",
      "NBCFDC",
      "SIDBI"
    ],
    "lat": 26.9112,
    "lng": 75.8041,
    "statusVerified": true,
    "statusNote": "Dedicated financial inclusion and women entrepreneur loan cell.",
    "onlinePortalUrl": "https://centralbankofindia.co.in",
    "categories": [
      "Women",
      "SC",
      "ST",
      "OBC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 42,
    "overdueBlocked": false
  },
  {
    "id": "psb-raj-canara-sansar",
    "name": "Canara Bank - MSME Sulabh Branch, Sansar Chandra Road, Jaipur",
    "nameHi": "केनरा बैंक - संसार चंद्र रोड, जयपुर",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Rajasthan",
    "district": "Jaipur",
    "city": "Jaipur",
    "address": "Arvind Marg, Sansar Chandra Road, Jaipur",
    "pincode": "302001",
    "contactPhone": "+91 141 236 8810",
    "email": "msme.jaipur@canarabank.com",
    "nodalOfficer": "Mr. Rajendra Meena (Divisional Manager)",
    "supportedSchemes": [
      "pm-vishwakarma",
      "pmmy-mudra-kishore-tarun",
      "cgtmse"
    ],
    "supportedAgencies": [
      "MUDRA",
      "MSME",
      "MoSJE"
    ],
    "lat": 26.9234,
    "lng": 75.8021,
    "statusVerified": true,
    "statusNote": "PM Vishwakarma direct bank account linking & toolkit loan center.",
    "onlinePortalUrl": "https://canarabank.com",
    "categories": [
      "OBC",
      "General",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 50,
    "overdueBlocked": false
  },
  {
    "id": "psb-raj-union-mansarovar",
    "name": "Union Bank of India - Special MSME Center, Mansarovar, Jaipur",
    "nameHi": "यूनियन बैंक ऑफ इंडिया - मानसरोवर, जयपुर",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Rajasthan",
    "district": "Jaipur",
    "city": "Jaipur",
    "address": "Madhyam Marg, Sector 5, Mansarovar, Jaipur",
    "pincode": "302020",
    "contactPhone": "+91 141 278 1144",
    "email": "smec.mansarovar@unionbankofindia.bank",
    "nodalOfficer": "Smt. Manju Sharma (Chief Manager)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "nsfdc-term-loan",
      "pmegp"
    ],
    "supportedAgencies": [
      "SIDBI",
      "NSFDC",
      "MSME"
    ],
    "lat": 26.8532,
    "lng": 75.7689,
    "statusVerified": true,
    "statusNote": "Industrial belt MSME processing center for South Jaipur.",
    "onlinePortalUrl": "https://unionbankofindia.co.in",
    "categories": [
      "SC",
      "ST",
      "General",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 47,
    "overdueBlocked": false
  },
  {
    "id": "psb-raj-uco-vidyadhar",
    "name": "UCO Bank - Priority Sector Lending Office, Vidyadhar Nagar, Jaipur",
    "nameHi": "यूको बैंक - विद्याधर नगर, जयपुर",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Rajasthan",
    "district": "Jaipur",
    "city": "Jaipur",
    "address": "Central Spine, Sector 2, Vidyadhar Nagar, Jaipur",
    "pincode": "302039",
    "contactPhone": "+91 141 223 9901",
    "email": "vidyadhar@ucobank.co.in",
    "nodalOfficer": "Shri Kamal Kishor (Branch Head)",
    "supportedSchemes": [
      "nbcfdc-general-term-loan",
      "pmmy-mudra-kishore-tarun",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NBCFDC",
      "MUDRA"
    ],
    "lat": 26.9612,
    "lng": 75.7789,
    "statusVerified": true,
    "statusNote": "North Jaipur artisan cluster and small trading support desk.",
    "onlinePortalUrl": "https://ucobank.com",
    "categories": [
      "OBC",
      "General",
      "SC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 39,
    "overdueBlocked": false
  },
  {
    "id": "psb-raj-boi-johari",
    "name": "Bank of India - Johari Bazar SME Center, Walled City, Jaipur",
    "nameHi": "बैंक ऑफ इंडिया - जौहरी बाजार, जयपुर",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Rajasthan",
    "district": "Jaipur",
    "city": "Jaipur",
    "address": "Johari Bazar Main Road, Near Badi Chaupar, Jaipur",
    "pincode": "302003",
    "contactPhone": "+91 141 256 1289",
    "email": "joharibazar@bankofindia.co.in",
    "nodalOfficer": "Mr. Sunil Singhal (Senior Manager)",
    "supportedSchemes": [
      "pm-vishwakarma",
      "pmmy-mudra-kishore-tarun",
      "nbcfdc-micro-credit"
    ],
    "supportedAgencies": [
      "MUDRA",
      "MoSJE",
      "NBCFDC"
    ],
    "lat": 26.9234,
    "lng": 75.8278,
    "statusVerified": true,
    "statusNote": "Gems, jewelry, textiles and traditional handicraft artisan credit window.",
    "onlinePortalUrl": "https://bankofindia.co.in",
    "categories": [
      "OBC",
      "SafaiKaramchari",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 53,
    "overdueBlocked": false
  },
  {
    "id": "psb-raj-iob-ajmer",
    "name": "Indian Overseas Bank - Ajmer Road Commercial Branch, Jaipur",
    "nameHi": "इंडियन ओवरसीज बैंक - अजमेर रोड, जयपुर",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Rajasthan",
    "district": "Jaipur",
    "city": "Jaipur",
    "address": "Civil Lines Crossing, Ajmer Road, Jaipur",
    "pincode": "302006",
    "contactPhone": "+91 141 222 7890",
    "email": "jaipur.ajmerrd@iob.in",
    "nodalOfficer": "Smt. S. Lakshmi (Manager)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmegp",
      "nsfdc-term-loan"
    ],
    "supportedAgencies": [
      "SIDBI",
      "MSME",
      "NSFDC"
    ],
    "lat": 26.9045,
    "lng": 75.7782,
    "statusVerified": true,
    "statusNote": "Commercial credit window for SC/ST greenfield ventures.",
    "onlinePortalUrl": "https://iob.in",
    "categories": [
      "SC",
      "ST",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 41,
    "overdueBlocked": false
  },
  {
    "id": "rrb-raj-rmgb-jaipur",
    "name": "Rajasthan Marudhara Gramin Bank (RMGB) - Regional Office, Jaipur",
    "nameHi": "राजस्थान मरुधरा ग्रामीण बैंक (आरएमजीबी) - जयपुर क्षेत्रीय कार्यालय",
    "typeName": "Regional Rural Bank (RRB)",
    "type": "RRB",
    "state": "Rajasthan",
    "district": "Jaipur",
    "city": "Jaipur",
    "address": "D-24, Durlabhji Hospital Road, Bapu Nagar, Jaipur",
    "pincode": "302015",
    "contactPhone": "+91 141 270 2311",
    "email": "rojaipur@rmgb.in",
    "nodalOfficer": "Shri Ramavatar Sharma (Regional Manager)",
    "supportedSchemes": [
      "pmmy-mudra-kishore-tarun",
      "nsfdc-mahila-samriddhi",
      "nbcfdc-micro-credit",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NABARD",
      "NSFDC",
      "NBCFDC"
    ],
    "lat": 26.8891,
    "lng": 75.8078,
    "statusVerified": true,
    "statusNote": "Largest RRB network in Western Rajasthan, priority microcredit desk.",
    "onlinePortalUrl": "https://rmgb.in",
    "categories": [
      "SC",
      "OBC",
      "Women",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 57,
    "overdueBlocked": false
  },
  {
    "id": "rrb-raj-brkgb-vaishali",
    "name": "Baroda Rajasthan Kshetriya Gramin Bank (BRKGB) - Central Desk, Vaishali Nagar",
    "nameHi": "बड़ौदा राजस्थान क्षेत्रीय ग्रामीण बैंक (बीआरकेजीबी) - वैशाली नगर",
    "typeName": "Regional Rural Bank (RRB)",
    "type": "RRB",
    "state": "Rajasthan",
    "district": "Jaipur",
    "city": "Jaipur",
    "address": "Plot No. 18, Queens Road, Vaishali Nagar, Jaipur",
    "pincode": "302021",
    "contactPhone": "+91 141 235 6780",
    "email": "priority.jaipur@brkgb.com",
    "nodalOfficer": "Mr. Surendra Mohan (Chief Manager - Priority Credit)",
    "supportedSchemes": [
      "pmegp",
      "nbcfdc-micro-credit",
      "nsfdc-term-loan",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NABARD",
      "MUDRA",
      "NSFDC"
    ],
    "lat": 26.9124,
    "lng": 75.7489,
    "statusVerified": true,
    "statusNote": "Catering to Eastern and Central Rajasthan rural entrepreneurs.",
    "onlinePortalUrl": "https://brkgb.com",
    "categories": [
      "SC",
      "ST",
      "OBC",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 49,
    "overdueBlocked": false
  },
  {
    "id": "rrb-raj-rmgb-alwar",
    "name": "Rajasthan Marudhara Gramin Bank (RMGB) - Alwar Regional Nodal Office",
    "nameHi": "राजस्थान मरुधरा ग्रामीण बैंक (आरएमजीबी) - अलवर क्षेत्रीय कार्यालय",
    "typeName": "Regional Rural Bank (RRB)",
    "type": "RRB",
    "state": "Rajasthan",
    "district": "Alwar",
    "city": "Alwar",
    "address": "Opposite City Bus Stand, Manu Marg, Alwar",
    "pincode": "301001",
    "contactPhone": "+91 144 233 4567",
    "email": "roalwar@rmgb.in",
    "nodalOfficer": "Shri B. S. Yadav (Senior Manager)",
    "supportedSchemes": [
      "pmmy-mudra-kishore-tarun",
      "nbcfdc-general-term-loan",
      "nsfdc-term-loan"
    ],
    "supportedAgencies": [
      "NABARD",
      "NBCFDC",
      "NSFDC"
    ],
    "lat": 27.553,
    "lng": 76.6346,
    "statusVerified": true,
    "statusNote": "NCR boundary industrial & dairy farming concessional credit hub.",
    "onlinePortalUrl": "https://rmgb.in",
    "categories": [
      "OBC",
      "SC",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 44,
    "overdueBlocked": false
  },
  {
    "id": "rrb-raj-brkgb-kota",
    "name": "Baroda Rajasthan Kshetriya Gramin Bank (BRKGB) - Kota Industrial Desk",
    "nameHi": "बड़ौदा राजस्थान क्षेत्रीय ग्रामीण बैंक (बीआरकेजीबी) - कोटा",
    "typeName": "Regional Rural Bank (RRB)",
    "type": "RRB",
    "state": "Rajasthan",
    "district": "Kota",
    "city": "Kota",
    "address": "Jhalawar Road, Near Aerodrome Circle, Kota",
    "pincode": "324007",
    "contactPhone": "+91 744 236 1122",
    "email": "kota.priority@brkgb.com",
    "nodalOfficer": "Mr. Arvind Saxena (Regional Lead)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmegp",
      "nsfdc-mahila-samriddhi"
    ],
    "supportedAgencies": [
      "SIDBI",
      "NABARD",
      "NSFDC"
    ],
    "lat": 25.18,
    "lng": 75.8648,
    "statusVerified": true,
    "statusNote": "Kota stone, coaching services & small manufacturing credit window.",
    "onlinePortalUrl": "https://brkgb.com",
    "categories": [
      "SC",
      "ST",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 46,
    "overdueBlocked": false
  },
  {
    "id": "mfi-raj-annapurna-sanganer",
    "name": "Annapurna Finance Pvt. Ltd. - Jaipur Regional Hub, Sanganer",
    "nameHi": "अन्नपूर्णा फाइनेंस प्राइवेट लिमिटेड - सांगानेर, जयपुर",
    "typeName": "NBFC-MFI Accredited Partner",
    "type": "NBFC-MFI",
    "state": "Rajasthan",
    "district": "Jaipur",
    "city": "Jaipur",
    "address": "Main Sanganer Bazar, Near Stadium, Sanganer, Jaipur",
    "pincode": "302029",
    "contactPhone": "+91 141 273 1890",
    "email": "jaipur@annapurnafinance.in",
    "nodalOfficer": "Smt. Hemlata Sharma (Branch Manager)",
    "supportedSchemes": [
      "nbcfdc-micro-credit",
      "nsfdc-mahila-samriddhi",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NBCFDC",
      "NSFDC"
    ],
    "lat": 26.8184,
    "lng": 75.7684,
    "statusVerified": true,
    "statusNote": "Block-printing artisans and marginalized women self-help group microfinance.",
    "onlinePortalUrl": "https://annapurnafinance.in",
    "categories": [
      "Women",
      "OBC",
      "SC",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 65,
    "overdueBlocked": false
  },
  {
    "id": "mfi-raj-spandana-malviya",
    "name": "Spandana Sphoorty Financial Ltd. - Malviya Nagar Nodal Branch",
    "nameHi": "स्पंदना स्फूर्ति फाइनेंशियल लिमिटेड - मालवीय नगर, जयपुर",
    "typeName": "NBFC-MFI Accredited Partner",
    "type": "NBFC-MFI",
    "state": "Rajasthan",
    "district": "Jaipur",
    "city": "Jaipur",
    "address": "Calgiri Marg, Malviya Nagar, Jaipur",
    "pincode": "302017",
    "contactPhone": "+91 141 252 8900",
    "email": "customercare@spandanaindia.com",
    "nodalOfficer": "Mr. Girish Sharma (Zonal Manager)",
    "supportedSchemes": [
      "nbcfdc-micro-credit",
      "nsfdc-mahila-samriddhi",
      "pmmy-mudra-kishore-tarun"
    ],
    "supportedAgencies": [
      "NBCFDC",
      "NSFDC",
      "MUDRA"
    ],
    "lat": 26.8532,
    "lng": 75.8194,
    "statusVerified": true,
    "statusNote": "Collateral-free micro loans for first-time women micro-entrepreneurs.",
    "onlinePortalUrl": "https://spandanaindia.com",
    "categories": [
      "Women",
      "SC",
      "OBC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 58,
    "overdueBlocked": false
  },
  {
    "id": "mfi-raj-midland-mansarovar",
    "name": "Midland Microfin Ltd. - Rajasthan Regional Office, Mansarovar",
    "nameHi": "मिडलैंड माइक्रोफिन लिमिटेड - मानसरोवर",
    "typeName": "NBFC-MFI Accredited Partner",
    "type": "NBFC-MFI",
    "state": "Rajasthan",
    "district": "Jaipur",
    "city": "Jaipur",
    "address": "Varun Path, Mansarovar, Jaipur",
    "pincode": "302020",
    "contactPhone": "+91 141 278 4500",
    "email": "jaipur.hub@midlandmicrofin.com",
    "nodalOfficer": "Shri Sandeep Godara (Branch Head)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "nbcfdc-micro-credit",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NSFDC",
      "NBCFDC"
    ],
    "lat": 26.8611,
    "lng": 75.7612,
    "statusVerified": true,
    "statusNote": "Direct credit delivery with biometric e-KYC and doorstep collection.",
    "onlinePortalUrl": "https://midlandmicrofin.com",
    "categories": [
      "SC",
      "ST",
      "OBC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 51,
    "overdueBlocked": false
  },
  {
    "id": "mfi-raj-sonata-vidyadhar",
    "name": "Sonata Finance Pvt. Ltd. - Vidyadhar Nagar Branch",
    "nameHi": "सोनाटा फाइनेंस प्राइवेट लिमिटेड - विद्याधर नगर",
    "typeName": "NBFC-MFI Accredited Partner",
    "type": "NBFC-MFI",
    "state": "Rajasthan",
    "district": "Jaipur",
    "city": "Jaipur",
    "address": "Sector 6, Vidyadhar Nagar, Jaipur",
    "pincode": "302039",
    "contactPhone": "+91 141 223 1189",
    "email": "info@sonataindia.com",
    "nodalOfficer": "Smt. Rekha Kanwar (Credit Officer)",
    "supportedSchemes": [
      "nbcfdc-micro-credit",
      "nsfdc-mahila-samriddhi"
    ],
    "supportedAgencies": [
      "NBCFDC",
      "NSFDC"
    ],
    "lat": 26.9654,
    "lng": 75.7821,
    "statusVerified": true,
    "statusNote": "Micro-credit loans up to ₹1,00,000 for tailoring, handicrafts and dairy.",
    "onlinePortalUrl": "https://sonataindia.com",
    "categories": [
      "Women",
      "OBC",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 47,
    "overdueBlocked": false
  },
  {
    "id": "sca-mah-mpbcdc",
    "name": "Mahatma Phule Backward Class Development Corporation Ltd. (MPBCDC)",
    "nameHi": "महात्मा फुले मागासवर्ग विकास महामंडळ मर्यादित (एमपीबीसीडीसी)",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Maharashtra",
    "district": "Mumbai",
    "city": "Mumbai",
    "address": "Supreme Headquarters, 2nd Floor, Bandra-Kurla Complex, Bandra (East), Mumbai",
    "pincode": "400051",
    "contactPhone": "+91 22 2659 0841",
    "email": "md@mpbcdc.maharashtra.gov.in",
    "nodalOfficer": "Shri A. R. Kamble (General Manager - Credit)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "nsfdc-mahila-samriddhi",
      "nsfdc-education-loan",
      "stand-up-india-scheme",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NSFDC",
      "MoSJE"
    ],
    "lat": 19.0657,
    "lng": 72.8687,
    "statusVerified": true,
    "statusNote": "Active Nodal Office. Accepts applications on working days 10:00 AM - 5:30 PM.",
    "onlinePortalUrl": "https://mpbcdc.maharashtra.gov.in",
    "categories": [
      "SC",
      "SafaiKaramchari",
      "DNT"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 45,
    "overdueBlocked": false
  },
  {
    "id": "sca-mah-obcdc",
    "name": "Maharashtra State Other Backward Class Finance and Development Corporation",
    "nameHi": "महाराष्ट्र राज्य इतर मागासवर्गीय वित्त आणि विकास महामंडळ",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Maharashtra",
    "district": "Pune",
    "city": "Pune",
    "address": "Central Building Compound, Near Pune Station, Pune",
    "pincode": "411001",
    "contactPhone": "+91 20 2612 4589",
    "email": "pune.branch@msobcdc.org",
    "nodalOfficer": "Smt. Vandana Shinde (District Manager)",
    "supportedSchemes": [
      "nbcfdc-general-term-loan",
      "nbcfdc-new-swarnima",
      "nbcfdc-micro-credit",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NBCFDC"
    ],
    "lat": 18.5204,
    "lng": 73.8567,
    "statusVerified": true,
    "statusNote": "Verified Active SCA center. Nodal helpdesk available.",
    "onlinePortalUrl": "https://msobcdc.org",
    "categories": [
      "OBC",
      "Women",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 48,
    "overdueBlocked": false
  },
  {
    "id": "psb-mah-sbi-pune",
    "name": "State Bank of India (SBI) - SME Lead District Branch",
    "nameHi": "स्टेट बँक ऑफ इंडिया - एसएमई शाखा, पुणे",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Maharashtra",
    "district": "Pune",
    "city": "Pune",
    "address": "SBI Building, Shivaji Nagar, Pune",
    "pincode": "411005",
    "contactPhone": "+91 20 2553 4100",
    "email": "sme.pune@sbi.co.in",
    "nodalOfficer": "Mr. Rajesh Verma (Chief Manager - SME Loans)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmmy-mudra-kishore-tarun",
      "nsfdc-term-loan",
      "pmegp"
    ],
    "supportedAgencies": [
      "SIDBI",
      "MoSJE",
      "MUDRA"
    ],
    "lat": 18.5308,
    "lng": 73.8475,
    "statusVerified": true,
    "statusNote": "Stand-Up India and Mudra Helpdesk Operational at Ground Floor.",
    "onlinePortalUrl": "https://bank.sbi",
    "categories": [
      "SC",
      "ST",
      "General",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 52,
    "overdueBlocked": false
  },
  {
    "id": "rrb-mah-mgb",
    "name": "Maharashtra Gramin Bank (MGB) - Regional Nodal Office",
    "nameHi": "महाराष्ट्र ग्रामीण बँक - विभागीय नोडल कार्यालय",
    "typeName": "Regional Rural Bank (RRB)",
    "type": "RRB",
    "state": "Maharashtra",
    "district": "Chhatrapati Sambhaji Nagar",
    "city": "Chhatrapati Sambhaji Nagar",
    "address": "Golwad Plaza, Town Centre, CIDCO, Aurangabad",
    "pincode": "431003",
    "contactPhone": "+91 240 248 5100",
    "email": "priority.mgb@mahagramin.in",
    "nodalOfficer": "Shri Milind Patil (AGM - Priority Sector)",
    "supportedSchemes": [
      "pmmy-mudra-kishore-tarun",
      "nsfdc-mahila-samriddhi",
      "nbcfdc-micro-credit",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NSFDC",
      "NBCFDC",
      "MUDRA"
    ],
    "lat": 19.8762,
    "lng": 75.3433,
    "statusVerified": true,
    "statusNote": "Specializing in rural artisans and SHG micro-credit disbursement.",
    "onlinePortalUrl": "https://mahagramin.in",
    "categories": [
      "SC",
      "OBC",
      "Women",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 42,
    "overdueBlocked": false
  },
  {
    "id": "sca-mah-lidcom-dadar",
    "name": "Sant Rohidas Leather Industries & Charmakar Dev. Corp. (LIDCOM)",
    "nameHi": "संत रोहिदास चर्मोद्योग व चर्मकार विकास महामंडळ (LIDCOM)",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Maharashtra",
    "district": "Mumbai",
    "city": "Mumbai",
    "address": "Bombay Mutual Annexe, 2nd Floor, Rustom Sidhwa Marg, Fort / Dadar, Mumbai",
    "pincode": "400001",
    "contactPhone": "+91 22 2266 1234",
    "email": "md@lidcom.gov.in",
    "nodalOfficer": "Shri Sunil Gaikwad (Managing Director)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "pm-vishwakarma",
      "nbcfdc-micro-credit"
    ],
    "supportedAgencies": [
      "NSFDC",
      "MoSJE"
    ],
    "lat": 18.9345,
    "lng": 72.8356,
    "statusVerified": true,
    "statusNote": "Dedicated state agency for leather artisans, cobblers and footwear micro-enterprises.",
    "onlinePortalUrl": "https://lidcom.gov.in",
    "categories": [
      "SC",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 46,
    "overdueBlocked": false
  },
  {
    "id": "sca-mah-annabhau-fort",
    "name": "Lokshahir Annabhau Sathe Development Corporation Ltd.",
    "nameHi": "लोकशाहीर अण्णाभाऊ साठे विकास महामंडळ",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Maharashtra",
    "district": "Mumbai",
    "city": "Mumbai",
    "address": "Admin Building, 3rd Floor, Ramakrishna Chemburkar Marg, Chembur, Mumbai",
    "pincode": "400071",
    "contactPhone": "+91 22 2528 7890",
    "email": "lasdcmum@gmail.com",
    "nodalOfficer": "Smt. Pradnya Kamble (General Manager)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "nsfdc-mahila-samriddhi",
      "stand-up-india-scheme"
    ],
    "supportedAgencies": [
      "NSFDC",
      "MoSJE"
    ],
    "lat": 19.0612,
    "lng": 72.8987,
    "statusVerified": true,
    "statusNote": "Economic upliftment term loans for Matang and allied scheduled caste communities.",
    "onlinePortalUrl": "https://sjsa.maharashtra.gov.in",
    "categories": [
      "SC",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 41,
    "overdueBlocked": false
  },
  {
    "id": "sca-mah-maulana-nariman",
    "name": "Maulana Azad Minorities Financial Development Corporation Ltd.",
    "nameHi": "मौलाना आझाद अल्पसंख्याक आर्थिक विकास महामंडळ",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Maharashtra",
    "district": "Mumbai",
    "city": "Mumbai",
    "address": "DD Building, Old Custom House, Fort, Mumbai",
    "pincode": "400001",
    "contactPhone": "+91 22 2267 3456",
    "email": "mamfdc@gmail.com",
    "nodalOfficer": "Shri Farooq Patel (Managing Director)",
    "supportedSchemes": [
      "pmegp",
      "nbcfdc-micro-credit",
      "stand-up-india-scheme"
    ],
    "supportedAgencies": [
      "NMDFC",
      "MoSJE"
    ],
    "lat": 18.9287,
    "lng": 72.8341,
    "statusVerified": true,
    "statusNote": "Concessional term loans and education loans for notified minority groups.",
    "onlinePortalUrl": "https://mamfdc.maharashtra.gov.in",
    "categories": [
      "Minority",
      "General",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 50,
    "overdueBlocked": false
  },
  {
    "id": "psb-mah-bom-lokmangal",
    "name": "Bank of Maharashtra - Lokmangal Corporate Nodal Center, Shivajinagar, Pune",
    "nameHi": "बँक ऑफ महाराष्ट्र - लोकमंगल कॉर्पोरेट केंद्र, शिवाजीनगर, पुणे",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Maharashtra",
    "district": "Pune",
    "city": "Pune",
    "address": "1501, Lokmangal, Shivajinagar, Pune",
    "pincode": "411005",
    "contactPhone": "+91 20 2553 2731",
    "email": "sme.pune@mahabank.co.in",
    "nodalOfficer": "Mr. Shrikant Deshmukh (General Manager - MSME)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmmy-mudra-kishore-tarun",
      "pm-vishwakarma",
      "cgtmse"
    ],
    "supportedAgencies": [
      "SIDBI",
      "MUDRA",
      "DFS"
    ],
    "lat": 18.5289,
    "lng": 73.8445,
    "statusVerified": true,
    "statusNote": "Lead state public sector bank with specialized micro-enterprise window.",
    "onlinePortalUrl": "https://bankofmaharashtra.in",
    "categories": [
      "General",
      "SC",
      "ST",
      "OBC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 58,
    "overdueBlocked": false
  },
  {
    "id": "psb-mah-bob-nariman",
    "name": "Bank of Baroda - Nariman Point Specialized SME Branch, Mumbai",
    "nameHi": "बैंक ऑफ बड़ौदा - नरीमन पॉइंट, मुंबई",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Maharashtra",
    "district": "Mumbai",
    "city": "Mumbai",
    "address": "Baroda House, Behind Stock Exchange, Nariman Point, Mumbai",
    "pincode": "400021",
    "contactPhone": "+91 22 6636 5000",
    "email": "nariman.sme@bankofbaroda.com",
    "nodalOfficer": "Shri Vinay Kulkarni (Deputy General Manager)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmegp",
      "cgtmse",
      "nsfdc-term-loan"
    ],
    "supportedAgencies": [
      "SIDBI",
      "MSME",
      "NSFDC"
    ],
    "lat": 18.9256,
    "lng": 72.8234,
    "statusVerified": true,
    "statusNote": "State-wide nodal desk for corporate tie-ups with MSMEs.",
    "onlinePortalUrl": "https://bankofbaroda.in",
    "categories": [
      "SC",
      "ST",
      "General",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 53,
    "overdueBlocked": false
  },
  {
    "id": "psb-mah-union-fort",
    "name": "Union Bank of India - Central Priority Sector Desk, Fort, Mumbai",
    "nameHi": "यूनियन बँक ऑफ इंडिया - फोर्ट, मुंबई",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Maharashtra",
    "district": "Mumbai",
    "city": "Mumbai",
    "address": "Union Bank Bhavan, 239, Vidhan Bhavan Marg, Nariman Point / Fort, Mumbai",
    "pincode": "400021",
    "contactPhone": "+91 22 2289 2000",
    "email": "psd@unionbankofindia.bank",
    "nodalOfficer": "Smt. Anjali Chitnis (Chief Manager)",
    "supportedSchemes": [
      "pmmy-mudra-kishore-tarun",
      "nsfdc-term-loan",
      "nbcfdc-general-term-loan"
    ],
    "supportedAgencies": [
      "MUDRA",
      "NSFDC",
      "NBCFDC"
    ],
    "lat": 18.9298,
    "lng": 72.8289,
    "statusVerified": true,
    "statusNote": "Prime sanctions for SC/ST and OBC young entrepreneurs.",
    "onlinePortalUrl": "https://unionbankofindia.co.in",
    "categories": [
      "SC",
      "OBC",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 49,
    "overdueBlocked": false
  },
  {
    "id": "psb-mah-canara-andheri",
    "name": "Canara Bank - Specialized SME Center, Andheri East, Mumbai",
    "nameHi": "कॅनरा बँक - अंधेरी पूर्व, मुंबई",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Maharashtra",
    "district": "Mumbai Suburban",
    "city": "Mumbai",
    "address": "MIDC Cross Road, Andheri (East), Mumbai",
    "pincode": "400093",
    "contactPhone": "+91 22 2838 4500",
    "email": "sme.andheri@canarabank.com",
    "nodalOfficer": "Mr. K. R. Nambiar (Assistant General Manager)",
    "supportedSchemes": [
      "pm-vishwakarma",
      "stand-up-india-scheme",
      "pmegp"
    ],
    "supportedAgencies": [
      "MSME",
      "MUDRA",
      "SIDBI"
    ],
    "lat": 19.1197,
    "lng": 72.8689,
    "statusVerified": true,
    "statusNote": "Suburban industrial hub for manufacturing and toolkit subsidies.",
    "onlinePortalUrl": "https://canarabank.com",
    "categories": [
      "General",
      "SC",
      "ST",
      "OBC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 55,
    "overdueBlocked": false
  },
  {
    "id": "psb-mah-cbi-chandramukhi",
    "name": "Central Bank of India - Chandramukhi Building Nodal Center, Mumbai",
    "nameHi": "सेंट्रल बँक ऑफ इंडिया - चंद्रमुखी इमारत, मुंबई",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Maharashtra",
    "district": "Mumbai",
    "city": "Mumbai",
    "address": "Chandramukhi, Nariman Point, Mumbai",
    "pincode": "400021",
    "contactPhone": "+91 22 6638 7777",
    "email": "sme.mumbai@centralbank.co.in",
    "nodalOfficer": "Shri Satish Mane (Regional Manager)",
    "supportedSchemes": [
      "nsfdc-mahila-samriddhi",
      "nbcfdc-new-swarnima",
      "stand-up-india-scheme"
    ],
    "supportedAgencies": [
      "NSFDC",
      "NBCFDC",
      "SIDBI"
    ],
    "lat": 18.9278,
    "lng": 72.8245,
    "statusVerified": true,
    "statusNote": "Concessional interest subvention for women entrepreneurs.",
    "onlinePortalUrl": "https://centralbankofindia.co.in",
    "categories": [
      "Women",
      "SC",
      "ST",
      "OBC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 44,
    "overdueBlocked": false
  },
  {
    "id": "psb-mah-pnb-thane",
    "name": "Punjab National Bank (PNB) - Circle SASTRA Center, Thane",
    "nameHi": "पंजाब नॅशनल बँक - ठाणे",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Maharashtra",
    "district": "Thane",
    "city": "Thane",
    "address": "Wagle Industrial Estate, Road No. 16, Thane (West)",
    "pincode": "400604",
    "contactPhone": "+91 22 2582 3411",
    "email": "sastra.thane@pnb.co.in",
    "nodalOfficer": "Mr. Harish Bhatia (Chief Manager)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmmy-mudra-kishore-tarun",
      "cgtmse"
    ],
    "supportedAgencies": [
      "DFS",
      "MUDRA",
      "SIDBI"
    ],
    "lat": 19.1982,
    "lng": 72.9541,
    "statusVerified": true,
    "statusNote": "Industrial belt cluster processing for micro fabricators.",
    "onlinePortalUrl": "https://pnbindia.in",
    "categories": [
      "SC",
      "ST",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 51,
    "overdueBlocked": false
  },
  {
    "id": "psb-mah-indian-nagpur",
    "name": "Indian Bank - SME Center, Civil Lines, Nagpur",
    "nameHi": "इंडियन बँक - सिव्हिल लाइन्स, नागपूर",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Maharashtra",
    "district": "Nagpur",
    "city": "Nagpur",
    "address": "Palm Road, Civil Lines, Nagpur",
    "pincode": "440001",
    "contactPhone": "+91 712 253 4590",
    "email": "nagpur.sme@indianbank.co.in",
    "nodalOfficer": "Shri Nitin Meshram (Assistant General Manager)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "pmegp",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NSFDC",
      "MSME",
      "MUDRA"
    ],
    "lat": 21.1458,
    "lng": 79.0882,
    "statusVerified": true,
    "statusNote": "Vidarbha regional hub for backward class enterprise development.",
    "onlinePortalUrl": "https://indianbank.in",
    "categories": [
      "SC",
      "ST",
      "OBC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 47,
    "overdueBlocked": false
  },
  {
    "id": "psb-mah-boi-aurangabad",
    "name": "Bank of India - SME City Hub, Aurangabad",
    "nameHi": "बँक ऑफ इंडिया - औरंगाबाद",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Maharashtra",
    "district": "Chhatrapati Sambhaji Nagar",
    "city": "Chhatrapati Sambhaji Nagar",
    "address": "Adalat Road, Aurangabad",
    "pincode": "431001",
    "contactPhone": "+91 240 233 4512",
    "email": "aurangabad.sme@bankofindia.co.in",
    "nodalOfficer": "Smt. Smita Salve (Branch Head)",
    "supportedSchemes": [
      "pmmy-mudra-kishore-tarun",
      "nbcfdc-general-term-loan",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "MUDRA",
      "NBCFDC",
      "MoSJE"
    ],
    "lat": 19.8712,
    "lng": 75.3289,
    "statusVerified": true,
    "statusNote": "Marathwada industrial artisans and agro processing credit desk.",
    "onlinePortalUrl": "https://bankofindia.co.in",
    "categories": [
      "OBC",
      "General",
      "SC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 43,
    "overdueBlocked": false
  },
  {
    "id": "rrb-mah-vkgb-nagpur",
    "name": "Vidharbha Konkan Gramin Bank (VKGB) - Head Office & Priority Desk, Nagpur",
    "nameHi": "विदर्भ कोकण ग्रामीण बँक (व्हीकेजीबी) - मुख्यालय, नागपूर",
    "typeName": "Regional Rural Bank (RRB)",
    "type": "RRB",
    "state": "Maharashtra",
    "district": "Nagpur",
    "city": "Nagpur",
    "address": "Chandraprastha Complex, 2nd Floor, Wardha Road, Nagpur",
    "pincode": "440015",
    "contactPhone": "+91 712 225 1200",
    "email": "priority@vkgb.co.in",
    "nodalOfficer": "Mr. P. B. Raut (General Manager - Credit)",
    "supportedSchemes": [
      "pmmy-mudra-kishore-tarun",
      "nbcfdc-micro-credit",
      "nsfdc-mahila-samriddhi"
    ],
    "supportedAgencies": [
      "NABARD",
      "NBCFDC",
      "NSFDC"
    ],
    "lat": 21.1124,
    "lng": 79.0689,
    "statusVerified": true,
    "statusNote": "Extensive rural reach across all Vidarbha districts for marginalized youth.",
    "onlinePortalUrl": "https://vkgb.co.in",
    "categories": [
      "SC",
      "ST",
      "OBC",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 52,
    "overdueBlocked": false
  },
  {
    "id": "rrb-mah-vkgb-kalyan",
    "name": "Vidharbha Konkan Gramin Bank (VKGB) - Kalyan Coastal Office, Thane",
    "nameHi": "विदर्भ कोकण ग्रामीण बँक (व्हीकेजीबी) - कल्याण, ठाणे",
    "typeName": "Regional Rural Bank (RRB)",
    "type": "RRB",
    "state": "Maharashtra",
    "district": "Thane",
    "city": "Kalyan",
    "address": "Shivaji Chowk, Near Station, Kalyan (West), Thane",
    "pincode": "421301",
    "contactPhone": "+91 251 231 4589",
    "email": "kalyan@vkgb.co.in",
    "nodalOfficer": "Shri Ganesh Koli (Branch Manager)",
    "supportedSchemes": [
      "pm-vishwakarma",
      "nbcfdc-micro-credit",
      "pmegp"
    ],
    "supportedAgencies": [
      "NABARD",
      "NBCFDC"
    ],
    "lat": 19.2435,
    "lng": 73.1356,
    "statusVerified": true,
    "statusNote": "Fisheries, boat repair and coastal artisan credit delivery.",
    "onlinePortalUrl": "https://vkgb.co.in",
    "categories": [
      "OBC",
      "SafaiKaramchari",
      "SC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 40,
    "overdueBlocked": false
  },
  {
    "id": "rrb-mah-mgb-nanded",
    "name": "Maharashtra Gramin Bank (MGB) - Nanded Regional Office",
    "nameHi": "महाराष्ट्र ग्रामीण बँक - नांदेड",
    "typeName": "Regional Rural Bank (RRB)",
    "type": "RRB",
    "state": "Maharashtra",
    "district": "Nanded",
    "city": "Nanded",
    "address": "Station Road, Opposite Railway Station, Nanded",
    "pincode": "431601",
    "contactPhone": "+91 2462 234 110",
    "email": "nanded@mahagramin.in",
    "nodalOfficer": "Shri Sanjay Waghmare (Regional Lead)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "pmmy-mudra-kishore-tarun",
      "nbcfdc-new-swarnima"
    ],
    "supportedAgencies": [
      "NABARD",
      "NSFDC",
      "NBCFDC"
    ],
    "lat": 19.1567,
    "lng": 77.3189,
    "statusVerified": true,
    "statusNote": "Cottage industries and self-employed youth priority window.",
    "onlinePortalUrl": "https://mahagramin.in",
    "categories": [
      "SC",
      "Minority",
      "OBC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 45,
    "overdueBlocked": false
  },
  {
    "id": "mfi-mah-creditaccess-hadapsar",
    "name": "CreditAccess Grameen Ltd. - Pune Nodal Hub, Hadapsar",
    "nameHi": "क्रेडिटएक्सेस ग्रामीण लिमिटेड - हडपसर, पुणे",
    "typeName": "NBFC-MFI Accredited Partner",
    "type": "NBFC-MFI",
    "state": "Maharashtra",
    "district": "Pune",
    "city": "Pune",
    "address": "Mega Center, Magarpatta Road, Hadapsar, Pune",
    "pincode": "411028",
    "contactPhone": "+91 20 6721 8900",
    "email": "pune.branch@cagrameen.in",
    "nodalOfficer": "Smt. Manisha More (Area Head)",
    "supportedSchemes": [
      "nbcfdc-micro-credit",
      "nsfdc-mahila-samriddhi",
      "pmmy-mudra-kishore-tarun"
    ],
    "supportedAgencies": [
      "NBCFDC",
      "NSFDC",
      "MUDRA"
    ],
    "lat": 18.5089,
    "lng": 73.9245,
    "statusVerified": true,
    "statusNote": "Nationally accredited microfinance institution supporting women SHGs.",
    "onlinePortalUrl": "https://creditaccessgrameen.in",
    "categories": [
      "Women",
      "SC",
      "OBC",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 68,
    "overdueBlocked": false
  },
  {
    "id": "mfi-mah-satin-nashik",
    "name": "Satin Creditcare Network Ltd. - Nashik City Branch",
    "nameHi": "सॅटिन क्रेडिटकेअर नेटवर्क लिमिटेड - नाशिक",
    "typeName": "NBFC-MFI Accredited Partner",
    "type": "NBFC-MFI",
    "state": "Maharashtra",
    "district": "Nashik",
    "city": "Nashik",
    "address": "Canada Corner, Sharanpur Road, Nashik",
    "pincode": "422002",
    "contactPhone": "+91 253 257 8900",
    "email": "nashik@satincreditcare.com",
    "nodalOfficer": "Mr. Santosh Patil (Branch Manager)",
    "supportedSchemes": [
      "nbcfdc-micro-credit",
      "nsfdc-mahila-samriddhi",
      "nskfdc-swachhta-udyami"
    ],
    "supportedAgencies": [
      "NBCFDC",
      "NSKFDC",
      "NSFDC"
    ],
    "lat": 19.9975,
    "lng": 73.7898,
    "statusVerified": true,
    "statusNote": "Doorstep financial services for rural and semi-urban sanitation workers.",
    "onlinePortalUrl": "https://satincreditcare.com",
    "categories": [
      "SafaiKaramchari",
      "SC",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 54,
    "overdueBlocked": false
  },
  {
    "id": "mfi-mah-arman-nagpur",
    "name": "Arman Financial Services Ltd. - Vidarbha Hub, Nagpur",
    "nameHi": "अरमान फायनान्शियल सर्व्हिसेस लिमिटेड - नागपूर",
    "typeName": "NBFC-MFI Accredited Partner",
    "type": "NBFC-MFI",
    "state": "Maharashtra",
    "district": "Nagpur",
    "city": "Nagpur",
    "address": "Great Nag Road, Reshim Bagh, Nagpur",
    "pincode": "440024",
    "contactPhone": "+91 712 274 5600",
    "email": "nagpur@armanindia.com",
    "nodalOfficer": "Shri Anil Chhabra (Zonal Lead)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "nbcfdc-micro-credit",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NSFDC",
      "NBCFDC"
    ],
    "lat": 21.1345,
    "lng": 79.1023,
    "statusVerified": true,
    "statusNote": "Small enterprise loans for weaver and pottery cooperatives.",
    "onlinePortalUrl": "https://armanindia.com",
    "categories": [
      "SC",
      "ST",
      "OBC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 49,
    "overdueBlocked": false
  },
  {
    "id": "mfi-mah-spandana-kolhapur",
    "name": "Spandana Sphoorty Financial Ltd. - Kolhapur Branch",
    "nameHi": "स्पंदना स्फूर्ती फायनान्शियल लिमिटेड - कोल्हापूर",
    "typeName": "NBFC-MFI Accredited Partner",
    "type": "NBFC-MFI",
    "state": "Maharashtra",
    "district": "Kolhapur",
    "city": "Kolhapur",
    "address": "Shahupuri 3rd Lane, Kolhapur",
    "pincode": "416001",
    "contactPhone": "+91 231 265 8900",
    "email": "kolhapur@spandanaindia.com",
    "nodalOfficer": "Smt. Shaila Jadhav (Credit Officer)",
    "supportedSchemes": [
      "nsfdc-mahila-samriddhi",
      "nbcfdc-new-swarnima",
      "pmmy-mudra-kishore-tarun"
    ],
    "supportedAgencies": [
      "NSFDC",
      "NBCFDC"
    ],
    "lat": 16.705,
    "lng": 74.2433,
    "statusVerified": true,
    "statusNote": "Kolhapuri chappal artisans and leather workers microcredit desk.",
    "onlinePortalUrl": "https://spandanaindia.com",
    "categories": [
      "Women",
      "SC",
      "OBC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 44,
    "overdueBlocked": false
  },
  {
    "id": "sca-up-upfdc",
    "name": "UP Scheduled Castes Finance & Development Corporation Ltd. (UPSFDC)",
    "nameHi": "उत्तर प्रदेश अनुसूचित जाति वित्त एवं विकास निगम लिमिटेड (यूपीएसएफडीसी)",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Uttar Pradesh",
    "district": "Lucknow",
    "city": "Lucknow",
    "address": "B-31, Pragati Deep Building, Vibhuti Khand, Gomti Nagar, Lucknow",
    "pincode": "226010",
    "contactPhone": "+91 522 272 0891",
    "email": "md-upsfdc@up.gov.in",
    "nodalOfficer": "Shri R. P. Maurya (Joint Director - Credit)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "nsfdc-mahila-samriddhi",
      "nskfdc-swachhta-udyami",
      "nsfdc-education-loan",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NSFDC",
      "NSKFDC",
      "MoSJE"
    ],
    "lat": 26.8647,
    "lng": 81.0108,
    "statusVerified": true,
    "statusNote": "Full MoSJE portal integration enabled for UP districts.",
    "onlinePortalUrl": "http://upsfdc.up.gov.in",
    "categories": [
      "SC",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 45,
    "overdueBlocked": false
  },
  {
    "id": "sca-up-pichhra",
    "name": "Uttar Pradesh Backward Classes Finance and Development Corporation",
    "nameHi": "उत्तर प्रदेश पिछड़ा वर्ग वित्त एवं विकास निगम",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Uttar Pradesh",
    "district": "Lucknow",
    "city": "Lucknow",
    "address": "Bapu Bhawan, 4th Floor, Vidhan Sabha Marg, Lucknow",
    "pincode": "226001",
    "contactPhone": "+91 522 223 8847",
    "email": "upbcfdc@gmail.com",
    "nodalOfficer": "Shri Sanjay Yadav (Nodal Officer)",
    "supportedSchemes": [
      "nbcfdc-general-term-loan",
      "nbcfdc-new-swarnima",
      "nbcfdc-micro-credit",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NBCFDC"
    ],
    "lat": 26.8467,
    "lng": 80.9462,
    "statusVerified": true,
    "statusNote": "District level counters active in all 75 UP districts.",
    "onlinePortalUrl": "http://upbcfdc.gov.in",
    "categories": [
      "OBC",
      "Women",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 48,
    "overdueBlocked": false
  },
  {
    "id": "psb-up-pnb-kanpur",
    "name": "Punjab National Bank (PNB) - Circle Sastra Center, Kanpur",
    "nameHi": "पंजाब नेशनल बैंक - सर्कल शास्त्र केंद्र, कानपुर",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Uttar Pradesh",
    "district": "Kanpur Nagar",
    "city": "Kanpur",
    "address": "PNB House, The Mall, Civil Lines, Kanpur",
    "pincode": "208001",
    "contactPhone": "+91 512 230 4591",
    "email": "kanpur.sme@pnb.co.in",
    "nodalOfficer": "Mr. Alok Saxena (Lead District Officer)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmmy-mudra-kishore-tarun",
      "nsfdc-term-loan",
      "pmegp"
    ],
    "supportedAgencies": [
      "SIDBI",
      "DFS",
      "MUDRA"
    ],
    "lat": 26.4499,
    "lng": 80.3319,
    "statusVerified": true,
    "statusNote": "Dedicated MSME desk for SC/ST and women entrepreneurs.",
    "onlinePortalUrl": "https://pnbindia.in",
    "categories": [
      "SC",
      "ST",
      "Women",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 52,
    "overdueBlocked": false
  },
  {
    "id": "rrb-up-baroda-up-bank",
    "name": "Baroda UP Bank - Head Office Priority Desk, Gorakhpur",
    "nameHi": "बड़ौदा यूपी बैंक - प्रधान कार्यालय, गोरखपुर",
    "typeName": "Regional Rural Bank (RRB)",
    "type": "RRB",
    "state": "Uttar Pradesh",
    "district": "Gorakhpur",
    "city": "Gorakhpur",
    "address": "Buddh Vihar Commercial Scheme, Taramandal, Gorakhpur",
    "pincode": "273016",
    "contactPhone": "+91 551 223 0012",
    "email": "priority.ho@barodaupbank.co.in",
    "nodalOfficer": "Shri A. K. Rai (Chief Manager)",
    "supportedSchemes": [
      "pmmy-mudra-kishore-tarun",
      "nbcfdc-micro-credit",
      "nsfdc-mahila-samriddhi",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NABARD",
      "NSFDC",
      "NBCFDC"
    ],
    "lat": 26.7606,
    "lng": 83.3732,
    "statusVerified": true,
    "statusNote": "Largest RRB operating across 31 districts of Eastern and Central UP.",
    "onlinePortalUrl": "https://barodaupbank.in",
    "categories": [
      "SC",
      "OBC",
      "Women",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 55,
    "overdueBlocked": false
  },
  {
    "id": "sca-up-minorities-lucknow",
    "name": "UP Minorities Financial & Development Corp. Ltd.",
    "nameHi": "उत्तर प्रदेश अल्पसंख्यक वित्तीय एवं विकास निगम लिमिटेड",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Uttar Pradesh",
    "district": "Lucknow",
    "city": "Lucknow",
    "address": "742, Indira Bhawan, Ashok Marg, Hazratganj, Lucknow",
    "pincode": "226001",
    "contactPhone": "+91 522 228 6841",
    "email": "upmfdc@yahoo.in",
    "nodalOfficer": "Shri Zafar Alam (General Manager)",
    "supportedSchemes": [
      "pmegp",
      "nbcfdc-micro-credit",
      "stand-up-india-scheme"
    ],
    "supportedAgencies": [
      "NMDFC",
      "MoSJE"
    ],
    "lat": 26.8521,
    "lng": 80.9412,
    "statusVerified": true,
    "statusNote": "Zari, chikan, brassware, and wood carving craft assistance window.",
    "onlinePortalUrl": "https://upmfdc.org",
    "categories": [
      "Minority",
      "General",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 43,
    "overdueBlocked": false
  },
  {
    "id": "sca-up-divyangjan-lucknow",
    "name": "UP Divyangjan Sashaktikaran Vibhag - Self Employment Credit Cell",
    "nameHi": "उत्तर प्रदेश दिव्यांगजन सशक्तिकरण विभाग - स्वरोजगार ऋण प्रकोष्ठ",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Uttar Pradesh",
    "district": "Lucknow",
    "city": "Lucknow",
    "address": "Ground Floor, Indira Bhawan, Lucknow",
    "pincode": "226001",
    "contactPhone": "+91 522 228 7233",
    "email": "divyangjan.up@nic.in",
    "nodalOfficer": "Dr. Satish Chandra (Nodal Officer)",
    "supportedSchemes": [
      "nhfdc-divyangjan-term",
      "nsfdc-term-loan",
      "pmmy-mudra-kishore-tarun"
    ],
    "supportedAgencies": [
      "NHFDC",
      "MoSJE"
    ],
    "lat": 26.8519,
    "lng": 80.9424,
    "statusVerified": true,
    "statusNote": "Shopkeeper, photocopier and small trade loans for disabled entrepreneurs.",
    "onlinePortalUrl": "http://uphwd.gov.in",
    "categories": [
      "Divyangjan",
      "General",
      "SC",
      "OBC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 36,
    "overdueBlocked": false
  },
  {
    "id": "sca-up-mahila-kalyan",
    "name": "UP Mahila Kalyan Nigam Ltd. (Women Self-Reliance Center)",
    "nameHi": "उत्तर प्रदेश महिला कल्याण निगम लिमिटेड",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Uttar Pradesh",
    "district": "Lucknow",
    "city": "Lucknow",
    "address": "Jawahar Bhawan, Ashok Marg, Lucknow",
    "pincode": "226001",
    "contactPhone": "+91 522 228 8890",
    "email": "mkn.lucknow@up.gov.in",
    "nodalOfficer": "Smt. Archana Mishra (Managing Director)",
    "supportedSchemes": [
      "nsfdc-mahila-samriddhi",
      "nbcfdc-new-swarnima",
      "stand-up-india-scheme"
    ],
    "supportedAgencies": [
      "MoSJE",
      "NSFDC",
      "NBCFDC"
    ],
    "lat": 26.8534,
    "lng": 80.9456,
    "statusVerified": true,
    "statusNote": "Targeted self-employment loan disbursement for destitute & rural women.",
    "onlinePortalUrl": "http://mahilakalyan.up.nic.in",
    "categories": [
      "Women",
      "SC",
      "ST",
      "OBC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 46,
    "overdueBlocked": false
  },
  {
    "id": "psb-up-sbi-hazratganj",
    "name": "State Bank of India (SBI) - SME Lead Office, M.G. Marg, Hazratganj, Lucknow",
    "nameHi": "भारतीय स्टेट बैंक (एसबीआई) - हजरतगंज, लखनऊ",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Uttar Pradesh",
    "district": "Lucknow",
    "city": "Lucknow",
    "address": "M.G. Marg, Hazratganj, Lucknow",
    "pincode": "226001",
    "contactPhone": "+91 522 220 1200",
    "email": "sme.lucknow@sbi.co.in",
    "nodalOfficer": "Mr. Pradeep Srivastava (Assistant General Manager)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmmy-mudra-kishore-tarun",
      "nsfdc-term-loan",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "SIDBI",
      "MUDRA",
      "NSFDC"
    ],
    "lat": 26.8489,
    "lng": 80.9421,
    "statusVerified": true,
    "statusNote": "Capital city nodal banking center for Mudra and Stand-Up India sanctions.",
    "onlinePortalUrl": "https://bank.sbi",
    "categories": [
      "SC",
      "ST",
      "Women",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 58,
    "overdueBlocked": false
  },
  {
    "id": "psb-up-bob-vibhuti",
    "name": "Bank of Baroda - Regional Business Office, Vibhuti Khand, Lucknow",
    "nameHi": "बैंक ऑफ बड़ौदा - विभूति खंड, लखनऊ",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Uttar Pradesh",
    "district": "Lucknow",
    "city": "Lucknow",
    "address": "V-4, Vibhuti Khand, Gomti Nagar, Lucknow",
    "pincode": "226010",
    "contactPhone": "+91 522 272 8900",
    "email": "rbo.lucknow@bankofbaroda.com",
    "nodalOfficer": "Shri Manoj Pandey (Chief Manager)",
    "supportedSchemes": [
      "pm-vishwakarma",
      "cgtmse",
      "stand-up-india-scheme",
      "pmegp"
    ],
    "supportedAgencies": [
      "SIDBI",
      "DFS",
      "MSME"
    ],
    "lat": 26.8689,
    "lng": 81.0089,
    "statusVerified": true,
    "statusNote": "Primary sanctioning office for small fabrication and services.",
    "onlinePortalUrl": "https://bankofbaroda.in",
    "categories": [
      "General",
      "SC",
      "ST",
      "OBC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 50,
    "overdueBlocked": false
  },
  {
    "id": "psb-up-union-sanjay-agra",
    "name": "Union Bank of India - MSME First Branch, Sanjay Place, Agra",
    "nameHi": "यूनियन बैंक ऑफ इंडिया - संजय प्लेस, आगरा",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Uttar Pradesh",
    "district": "Agra",
    "city": "Agra",
    "address": "Block 20/4, Sanjay Place, Commercial Complex, Agra",
    "pincode": "282002",
    "contactPhone": "+91 562 252 3411",
    "email": "sme.agra@unionbankofindia.bank",
    "nodalOfficer": "Mr. Sandeep Agarwal (Branch Head)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmmy-mudra-kishore-tarun",
      "nsfdc-term-loan"
    ],
    "supportedAgencies": [
      "SIDBI",
      "NSFDC",
      "MUDRA"
    ],
    "lat": 27.2023,
    "lng": 78.0089,
    "statusVerified": true,
    "statusNote": "Agra footwear cluster and marble handicraft term loan cell.",
    "onlinePortalUrl": "https://unionbankofindia.co.in",
    "categories": [
      "SC",
      "OBC",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 54,
    "overdueBlocked": false
  },
  {
    "id": "psb-up-canara-mall-kanpur",
    "name": "Canara Bank - Circle Office SME Hub, The Mall, Kanpur",
    "nameHi": "केनरा बैंक - द मॉल, कानपुर",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Uttar Pradesh",
    "district": "Kanpur Nagar",
    "city": "Kanpur",
    "address": "15/48, Canara House, The Mall, Kanpur",
    "pincode": "208001",
    "contactPhone": "+91 512 231 6780",
    "email": "msme.kanpur@canarabank.com",
    "nodalOfficer": "Smt. Ritu Verma (Divisional Manager)",
    "supportedSchemes": [
      "pmegp",
      "pm-vishwakarma",
      "cgtmse"
    ],
    "supportedAgencies": [
      "MSME",
      "MUDRA",
      "SIDBI"
    ],
    "lat": 26.4678,
    "lng": 80.3456,
    "statusVerified": true,
    "statusNote": "Industrial belt machinery & raw material finance.",
    "onlinePortalUrl": "https://canarabank.com",
    "categories": [
      "General",
      "OBC",
      "SC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 49,
    "overdueBlocked": false
  },
  {
    "id": "psb-up-indian-varanasi",
    "name": "Indian Bank - Lead Bank Office, Varanasi Cantt",
    "nameHi": "इंडियन बैंक - लीड बैंक कार्यालय, वाराणसी कैंट",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Uttar Pradesh",
    "district": "Varanasi",
    "city": "Varanasi",
    "address": "Kacheri Road, Varanasi Cantt, Varanasi",
    "pincode": "221002",
    "contactPhone": "+91 542 250 8912",
    "email": "ldo.varanasi@indianbank.co.in",
    "nodalOfficer": "Shri R. N. Tripathi (Lead District Manager)",
    "supportedSchemes": [
      "pm-vishwakarma",
      "nsfdc-term-loan",
      "nbcfdc-micro-credit"
    ],
    "supportedAgencies": [
      "MoSJE",
      "NSFDC",
      "MUDRA"
    ],
    "lat": 25.3345,
    "lng": 82.9812,
    "statusVerified": true,
    "statusNote": "Banarasi handloom weavers and zardozi artisans priority center.",
    "onlinePortalUrl": "https://indianbank.in",
    "categories": [
      "OBC",
      "Minority",
      "SC",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 53,
    "overdueBlocked": false
  },
  {
    "id": "psb-up-cbi-civil-prayagraj",
    "name": "Central Bank of India - Civil Lines, Prayagraj (Allahabad)",
    "nameHi": "सेंट्रल बैंक ऑफ इंडिया - सिविल लाइंस, प्रयागराज",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Uttar Pradesh",
    "district": "Prayagraj",
    "city": "Prayagraj",
    "address": "Tashkent Marg, Civil Lines, Prayagraj",
    "pincode": "211001",
    "contactPhone": "+91 532 242 1100",
    "email": "prayagraj@centralbank.co.in",
    "nodalOfficer": "Mr. Akhilesh Kumar (Chief Manager)",
    "supportedSchemes": [
      "nsfdc-mahila-samriddhi",
      "nbcfdc-new-swarnima",
      "stand-up-india-scheme"
    ],
    "supportedAgencies": [
      "NSFDC",
      "NBCFDC",
      "SIDBI"
    ],
    "lat": 25.4523,
    "lng": 81.8345,
    "statusVerified": true,
    "statusNote": "Educational enterprise and small business women concessional loan cell.",
    "onlinePortalUrl": "https://centralbankofindia.co.in",
    "categories": [
      "Women",
      "SC",
      "ST",
      "OBC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 41,
    "overdueBlocked": false
  },
  {
    "id": "psb-up-boi-meerut",
    "name": "Bank of India - Meerut Cantt SME Center, Meerut",
    "nameHi": "बैंक ऑफ इंडिया - मेरठ कैंट",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Uttar Pradesh",
    "district": "Meerut",
    "city": "Meerut",
    "address": "Boundary Road, Meerut Cantt, Meerut",
    "pincode": "250001",
    "contactPhone": "+91 121 264 5600",
    "email": "meerut.sme@bankofindia.co.in",
    "nodalOfficer": "Shri Vipin Rastogi (Branch Head)",
    "supportedSchemes": [
      "pm-vishwakarma",
      "pmmy-mudra-kishore-tarun",
      "stand-up-india-scheme"
    ],
    "supportedAgencies": [
      "MUDRA",
      "SIDBI",
      "MoSJE"
    ],
    "lat": 28.9845,
    "lng": 77.7064,
    "statusVerified": true,
    "statusNote": "Sports goods manufacturing and musical instrument artisan loan desk.",
    "onlinePortalUrl": "https://bankofindia.co.in",
    "categories": [
      "General",
      "OBC",
      "SC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 47,
    "overdueBlocked": false
  },
  {
    "id": "psb-up-uco-gorakhpur",
    "name": "UCO Bank - Regional Office, Golghar, Gorakhpur",
    "nameHi": "यूको बैंक - गोलघर, गोरखपुर",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Uttar Pradesh",
    "district": "Gorakhpur",
    "city": "Gorakhpur",
    "address": "Park Road, Golghar, Gorakhpur",
    "pincode": "273001",
    "contactPhone": "+91 551 233 4590",
    "email": "ro.gorakhpur@ucobank.co.in",
    "nodalOfficer": "Shri A. K. Shukla (Regional Manager)",
    "supportedSchemes": [
      "nbcfdc-general-term-loan",
      "nsfdc-term-loan",
      "pmegp"
    ],
    "supportedAgencies": [
      "NBCFDC",
      "NSFDC",
      "MSME"
    ],
    "lat": 26.7589,
    "lng": 83.3689,
    "statusVerified": true,
    "statusNote": "Terracotta pottery and rural artisan priority credit window.",
    "onlinePortalUrl": "https://ucobank.com",
    "categories": [
      "OBC",
      "SC",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 42,
    "overdueBlocked": false
  },
  {
    "id": "rrb-up-aryavart-lucknow",
    "name": "Aryavart Bank - Head Office & Nodal MSME Center, Gomti Nagar, Lucknow",
    "nameHi": "आर्यावर्त बैंक - प्रधान कार्यालय, गोमती नगर, लखनऊ",
    "typeName": "Regional Rural Bank (RRB)",
    "type": "RRB",
    "state": "Uttar Pradesh",
    "district": "Lucknow",
    "city": "Lucknow",
    "address": "A-2/46, Vijay Khand, Gomti Nagar, Lucknow",
    "pincode": "226010",
    "contactPhone": "+91 522 239 8871",
    "email": "priority.ho@aryavart-rrb.com",
    "nodalOfficer": "Shri V. K. Dubey (General Manager)",
    "supportedSchemes": [
      "pmmy-mudra-kishore-tarun",
      "nbcfdc-micro-credit",
      "nsfdc-mahila-samriddhi",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NABARD",
      "NSFDC",
      "NBCFDC"
    ],
    "lat": 26.8589,
    "lng": 80.9989,
    "statusVerified": true,
    "statusNote": "Leading rural bank across 26 districts of UP for self-help groups & artisans.",
    "onlinePortalUrl": "https://aryavart-rrb.com",
    "categories": [
      "SC",
      "OBC",
      "Women",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 56,
    "overdueBlocked": false
  },
  {
    "id": "rrb-up-prathama-moradabad",
    "name": "Prathama UP Gramin Bank - Head Office, Moradabad",
    "nameHi": "प्रथमा यूपी ग्रामीण बैंक - प्रधान कार्यालय, मुरादाबाद",
    "typeName": "Regional Rural Bank (RRB)",
    "type": "RRB",
    "state": "Uttar Pradesh",
    "district": "Moradabad",
    "city": "Moradabad",
    "address": "Prathama Bhawan, Ram Ganga Vihar Phase 2, Moradabad",
    "pincode": "244001",
    "contactPhone": "+91 591 245 5100",
    "email": "ho@prathamaupbank.com",
    "nodalOfficer": "Mr. Rajiv Mehrotra (General Manager - Credit)",
    "supportedSchemes": [
      "pm-vishwakarma",
      "pmmy-mudra-kishore-tarun",
      "stand-up-india-scheme",
      "pmegp"
    ],
    "supportedAgencies": [
      "NABARD",
      "SIDBI",
      "MoSJE"
    ],
    "lat": 28.8389,
    "lng": 78.7768,
    "statusVerified": true,
    "statusNote": "Brass city metal handicraft and agro loan sanctioning office.",
    "onlinePortalUrl": "https://prathamaupbank.com",
    "categories": [
      "Minority",
      "OBC",
      "SC",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 51,
    "overdueBlocked": false
  },
  {
    "id": "rrb-up-aryavart-aligarh",
    "name": "Aryavart Bank - Aligarh Lock & Hardware Cluster Desk",
    "nameHi": "आर्यावर्त बैंक - अलीगढ़ ताला एवं हार्डवेयर क्लस्टर",
    "typeName": "Regional Rural Bank (RRB)",
    "type": "RRB",
    "state": "Uttar Pradesh",
    "district": "Aligarh",
    "city": "Aligarh",
    "address": "Marris Road, Near ITI, Aligarh",
    "pincode": "202001",
    "contactPhone": "+91 571 274 1234",
    "email": "aligarh@aryavart-rrb.com",
    "nodalOfficer": "Shri Sanjeev Kumar (Branch Manager)",
    "supportedSchemes": [
      "pm-vishwakarma",
      "nbcfdc-micro-credit",
      "nsfdc-term-loan"
    ],
    "supportedAgencies": [
      "NABARD",
      "NBCFDC",
      "NSFDC"
    ],
    "lat": 27.8974,
    "lng": 78.088,
    "statusVerified": true,
    "statusNote": "Metal casting and small hardware workshop working capital desk.",
    "onlinePortalUrl": "https://aryavart-rrb.com",
    "categories": [
      "OBC",
      "SC",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 43,
    "overdueBlocked": false
  },
  {
    "id": "mfi-up-utkarsh-varanasi",
    "name": "Utkarsh Small Finance / Microfinance Nodal Desk, Varanasi",
    "nameHi": "उत्कर्ष माइक्रोफाइनेंस नोडल डेस्क - वाराणसी",
    "typeName": "NBFC-MFI Accredited Partner",
    "type": "NBFC-MFI",
    "state": "Uttar Pradesh",
    "district": "Varanasi",
    "city": "Varanasi",
    "address": "Utkarsh Tower, NH-31, Airport Road, Harhua, Varanasi",
    "pincode": "221105",
    "contactPhone": "+91 542 660 5555",
    "email": "communications@utkarsh.bank",
    "nodalOfficer": "Mr. Govind Singh (Managing Director)",
    "supportedSchemes": [
      "nbcfdc-micro-credit",
      "nsfdc-mahila-samriddhi",
      "pmmy-mudra-kishore-tarun"
    ],
    "supportedAgencies": [
      "NBCFDC",
      "NSFDC",
      "MUDRA"
    ],
    "lat": 25.3989,
    "lng": 82.9123,
    "statusVerified": true,
    "statusNote": "Deep financial inclusion footprint across Eastern UP and Bihar.",
    "onlinePortalUrl": "https://utkarsh.bank",
    "categories": [
      "Women",
      "SC",
      "OBC",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 66,
    "overdueBlocked": false
  },
  {
    "id": "mfi-up-margdarshak-lucknow",
    "name": "Margdarshak Financial Services Ltd. - Lucknow Nodal Center",
    "nameHi": "मार्गदर्शक फाइनेंशियल सर्विसेज लिमिटेड - लखनऊ",
    "typeName": "NBFC-MFI Accredited Partner",
    "type": "NBFC-MFI",
    "state": "Uttar Pradesh",
    "district": "Lucknow",
    "city": "Lucknow",
    "address": "Plot No. 4, Faizabad Road, Indira Nagar, Lucknow",
    "pincode": "226016",
    "contactPhone": "+91 522 402 1200",
    "email": "lucknow@margdarshak.org.in",
    "nodalOfficer": "Smt. Manjula Verma (Head - Women Inclusion)",
    "supportedSchemes": [
      "nbcfdc-micro-credit",
      "nsfdc-mahila-samriddhi",
      "nskfdc-swachhta-udyami"
    ],
    "supportedAgencies": [
      "NBCFDC",
      "NSKFDC",
      "NSFDC"
    ],
    "lat": 26.8791,
    "lng": 80.9924,
    "statusVerified": true,
    "statusNote": "Doorstep microfinance for marginalized women in peri-urban slums.",
    "onlinePortalUrl": "https://margdarshak.org.in",
    "categories": [
      "SafaiKaramchari",
      "SC",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 58,
    "overdueBlocked": false
  },
  {
    "id": "mfi-up-fusion-kanpur",
    "name": "Fusion Micro Finance Ltd. - Kanpur Regional Office",
    "nameHi": "फ्यूजन माइक्रो फाइनेंस लिमिटेड - कानपुर",
    "typeName": "NBFC-MFI Accredited Partner",
    "type": "NBFC-MFI",
    "state": "Uttar Pradesh",
    "district": "Kanpur Nagar",
    "city": "Kanpur",
    "address": "Transport Nagar, Near RTO Office, Kanpur",
    "pincode": "208023",
    "contactPhone": "+91 512 258 9900",
    "email": "kanpur@fusionmicrofinance.com",
    "nodalOfficer": "Shri Rakesh Tiwari (Area Manager)",
    "supportedSchemes": [
      "nbcfdc-micro-credit",
      "nsfdc-mahila-samriddhi",
      "pmmy-mudra-kishore-tarun"
    ],
    "supportedAgencies": [
      "NBCFDC",
      "NSFDC",
      "MUDRA"
    ],
    "lat": 26.4389,
    "lng": 80.3124,
    "statusVerified": true,
    "statusNote": "Direct group lending for leather and textile home-based micro-units.",
    "onlinePortalUrl": "https://fusionmicrofinance.com",
    "categories": [
      "Women",
      "SC",
      "OBC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 50,
    "overdueBlocked": false
  },
  {
    "id": "mfi-up-satya-bareilly",
    "name": "Satya MicroCapital Ltd. - Bareilly Hub",
    "nameHi": "सत्या माइक्रो-कैपिटल लिमिटेड - बरेली",
    "typeName": "NBFC-MFI Accredited Partner",
    "type": "NBFC-MFI",
    "state": "Uttar Pradesh",
    "district": "Bareilly",
    "city": "Bareilly",
    "address": "Civil Lines, Near Ayub Khan Chauraha, Bareilly",
    "pincode": "243001",
    "contactPhone": "+91 581 242 8900",
    "email": "bareilly@satyamicrocapital.com",
    "nodalOfficer": "Mr. Hemant Gangwar (Branch Head)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "nbcfdc-micro-credit",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NSFDC",
      "NBCFDC"
    ],
    "lat": 28.367,
    "lng": 79.4304,
    "statusVerified": true,
    "statusNote": "Zari-zardozi and bamboo cane furniture artisan concessional finance.",
    "onlinePortalUrl": "https://satyamicrocapital.com",
    "categories": [
      "SC",
      "OBC",
      "Minority"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 46,
    "overdueBlocked": false
  },
  {
    "id": "sca-bih-bscfdc",
    "name": "Bihar State Scheduled Castes Co-operative Development Corporation Ltd.",
    "nameHi": "बिहार राज्य अनुसूचित जाति सहकारिता विकास निगम लिमिटेड",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Bihar",
    "district": "Patna",
    "city": "Patna",
    "address": "Malya Nilay, Budh Marg, Patna",
    "pincode": "800001",
    "contactPhone": "+91 612 222 3678",
    "email": "md-bscfdc@bihar.gov.in",
    "nodalOfficer": "Shri Ram Anuj Prasad (Managing Director)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "nsfdc-mahila-samriddhi",
      "nskfdc-swachhta-udyami",
      "stand-up-india-scheme",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NSFDC",
      "NSKFDC",
      "MoSJE"
    ],
    "lat": 25.6093,
    "lng": 85.1376,
    "statusVerified": true,
    "statusNote": "Active Nodal State Desk for Bihar entrepreneurs.",
    "onlinePortalUrl": "http://scdc.bih.nic.in",
    "categories": [
      "SC",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 45,
    "overdueBlocked": false
  },
  {
    "id": "sca-bih-bmbcfdc",
    "name": "Bihar State Backward Classes Finance and Development Corporation",
    "nameHi": "बिहार राज्य पिछड़ा वर्ग वित्त एवं विकास निगम",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Bihar",
    "district": "Patna",
    "city": "Patna",
    "address": "Chhajju Bagh, Near Gandhi Maidan, Patna",
    "pincode": "800001",
    "contactPhone": "+91 612 220 5412",
    "email": "bsbcfdc@bihar.gov.in",
    "nodalOfficer": "Smt. Poonam Kumari (Nodal Officer)",
    "supportedSchemes": [
      "nbcfdc-general-term-loan",
      "nbcfdc-new-swarnima",
      "nbcfdc-micro-credit",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NBCFDC"
    ],
    "lat": 25.6184,
    "lng": 85.1415,
    "statusVerified": true,
    "statusNote": "State desk offering margin money and subsidized interest loans.",
    "onlinePortalUrl": "http://bcfdc.bih.nic.in",
    "categories": [
      "OBC",
      "Women",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 48,
    "overdueBlocked": false
  },
  {
    "id": "psb-bih-canara-gaya",
    "name": "Canara Bank - Lead Bank District Office, Gaya",
    "nameHi": "केनरा बैंक - अग्रणी बैंक कार्यालय, गया",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Bihar",
    "district": "Gaya",
    "city": "Gaya",
    "address": "Canara Bank Building, Rai Kashinath More, Gaya",
    "pincode": "823001",
    "contactPhone": "+91 631 222 0890",
    "email": "ldo.gaya@canarabank.com",
    "nodalOfficer": "Mr. R. K. Choudhary (Lead District Manager)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmmy-mudra-kishore-tarun",
      "pmegp"
    ],
    "supportedAgencies": [
      "SIDBI",
      "DFS",
      "MUDRA"
    ],
    "lat": 24.7955,
    "lng": 85.0002,
    "statusVerified": true,
    "statusNote": "Lead bank office with priority MSME counter for Southern Bihar.",
    "onlinePortalUrl": "https://canarabank.com",
    "categories": [
      "SC",
      "ST",
      "General",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 50,
    "overdueBlocked": false
  },
  {
    "id": "rrb-bih-dakshin-patna",
    "name": "Dakshin Bihar Gramin Bank (DBGB) - Head Office Priority Desk, Patna",
    "nameHi": "दक्षिण बिहार ग्रामीण बैंक - प्रधान कार्यालय, पटना",
    "typeName": "Regional Rural Bank (RRB)",
    "type": "RRB",
    "state": "Bihar",
    "district": "Patna",
    "city": "Patna",
    "address": "Shri Vishnu Commercial Complex, NH-30, Ashiana-Digha Road, Patna",
    "pincode": "800025",
    "contactPhone": "+91 612 256 0011",
    "email": "priority@dbgb.co.in",
    "nodalOfficer": "Shri Alok Kumar (General Manager)",
    "supportedSchemes": [
      "pmmy-mudra-kishore-tarun",
      "nbcfdc-micro-credit",
      "nsfdc-mahila-samriddhi"
    ],
    "supportedAgencies": [
      "NABARD",
      "NBCFDC",
      "NSFDC"
    ],
    "lat": 25.62,
    "lng": 85.09,
    "statusVerified": true,
    "statusNote": "Extensive rural banking coverage across 20 districts of South Bihar.",
    "onlinePortalUrl": "https://dbgb.in",
    "categories": [
      "SC",
      "OBC",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 44,
    "overdueBlocked": false
  },
  {
    "id": "sca-tn-tahdco",
    "name": "Tamil Nadu Adi Dravidar Housing & Dev. Corp. Ltd. (TAHDCO)",
    "nameHi": "तमिलनाडु आदि द्रविड़ आवास एवं विकास निगम (TAHDCO)",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Tamil Nadu",
    "district": "Chennai",
    "city": "Chennai",
    "address": "TAHDCO Building, 31, Cenotaph Road, Teynampet, Chennai",
    "pincode": "600018",
    "contactPhone": "+91 44 2434 2205",
    "email": "md-tahdco@tn.gov.in",
    "nodalOfficer": "Dr. K. S. Palanisamy, IAS (Managing Director)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "nsfdc-mahila-samriddhi",
      "nskfdc-swachhta-udyami",
      "stand-up-india-scheme",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NSFDC",
      "NSKFDC",
      "MoSJE"
    ],
    "lat": 13.0336,
    "lng": 80.2476,
    "statusVerified": true,
    "statusNote": "Flagship SCA with complete subsidy and capital credit integration in Tamil Nadu.",
    "onlinePortalUrl": "https://tahdco.tn.gov.in",
    "categories": [
      "SC",
      "ST",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 52,
    "overdueBlocked": false
  },
  {
    "id": "sca-tn-tabcedco",
    "name": "Tamil Nadu Backward Classes Economic Development Corporation (TABCEDCO)",
    "nameHi": "तमिलनाडु पिछड़ा वर्ग आर्थिक विकास निगम",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Tamil Nadu",
    "district": "Chennai",
    "city": "Chennai",
    "address": "L.L.A. Building, 3rd Floor, 735, Anna Salai, Chennai",
    "pincode": "600002",
    "contactPhone": "+91 44 2851 5450",
    "email": "tabcedco@tn.gov.in",
    "nodalOfficer": "Thiru M. Arumugam (General Manager)",
    "supportedSchemes": [
      "nbcfdc-general-term-loan",
      "nbcfdc-new-swarnima",
      "nbcfdc-micro-credit",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NBCFDC"
    ],
    "lat": 13.0645,
    "lng": 80.2678,
    "statusVerified": true,
    "statusNote": "Operating concessional schemes for OBCs and Denotified Communities.",
    "onlinePortalUrl": "https://tabcedco.tn.gov.in",
    "categories": [
      "OBC",
      "DNT",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 47,
    "overdueBlocked": false
  },
  {
    "id": "psb-tn-iob-madurai",
    "name": "Indian Overseas Bank (IOB) - Lead District Office, Madurai",
    "nameHi": "इंडियन ओवरसीज बैंक - अग्रणी जिला कार्यालय, मदुरै",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Tamil Nadu",
    "district": "Madurai",
    "city": "Madurai",
    "address": "IOB Complex, 82/85, Goods Shed Street, Madurai",
    "pincode": "625001",
    "contactPhone": "+91 452 234 1800",
    "email": "madurai.sme@iob.in",
    "nodalOfficer": "Mr. S. Sundaram (Chief Regional Manager)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmmy-mudra-kishore-tarun",
      "pmegp"
    ],
    "supportedAgencies": [
      "SIDBI",
      "DFS",
      "MUDRA"
    ],
    "lat": 9.9195,
    "lng": 78.1194,
    "statusVerified": true,
    "statusNote": "Southern Tamil Nadu cluster hub for manufacturing and service MSMEs.",
    "onlinePortalUrl": "https://iob.in",
    "categories": [
      "SC",
      "ST",
      "General",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 51,
    "overdueBlocked": false
  },
  {
    "id": "rrb-tn-tngb-salem",
    "name": "Tamil Nadu Grama Bank (TNGB) - Head Office Priority Desk, Salem",
    "nameHi": "तमिलनाडु ग्राम बैंक - सलेम",
    "typeName": "Regional Rural Bank (RRB)",
    "type": "RRB",
    "state": "Tamil Nadu",
    "district": "Salem",
    "city": "Salem",
    "address": "No. 6, Yercaud Road, Hasthampatti, Salem",
    "pincode": "636007",
    "contactPhone": "+91 427 252 2900",
    "email": "priority@tngb.co.in",
    "nodalOfficer": "Thiru C. Natarajan (General Manager)",
    "supportedSchemes": [
      "pmmy-mudra-kishore-tarun",
      "nbcfdc-micro-credit",
      "nsfdc-mahila-samriddhi"
    ],
    "supportedAgencies": [
      "NABARD",
      "NBCFDC",
      "NSFDC"
    ],
    "lat": 11.6643,
    "lng": 78.146,
    "statusVerified": true,
    "statusNote": "Sole RRB across Tamil Nadu serving handloom weavers and rural artisans.",
    "onlinePortalUrl": "https://tamilnadugramabank.com",
    "categories": [
      "SC",
      "OBC",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 46,
    "overdueBlocked": false
  },
  {
    "id": "sca-ka-dradc",
    "name": "Dr. B. R. Ambedkar Development Corporation Ltd. (Karnataka)",
    "nameHi": "डॉ. बी. आर. अम्बेडकर विकास निगम लिमिटेड (कर्नाटक)",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Karnataka",
    "district": "Bengaluru Urban",
    "city": "Bengaluru",
    "address": "9th Floor, Visvesvaraya Mini Tower, Dr. B. R. Ambedkar Veedhi, Bengaluru",
    "pincode": "560001",
    "contactPhone": "+91 80 2286 4841",
    "email": "md-ambedkar@karnataka.gov.in",
    "nodalOfficer": "Shri Manjunath K. (General Manager)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "nsfdc-mahila-samriddhi",
      "stand-up-india-scheme",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NSFDC",
      "MoSJE"
    ],
    "lat": 12.9791,
    "lng": 77.5913,
    "statusVerified": true,
    "statusNote": "Direct state single window for SC enterprise subsidies and term loans.",
    "onlinePortalUrl": "https://adcl.karnataka.gov.in",
    "categories": [
      "SC",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 54,
    "overdueBlocked": false
  },
  {
    "id": "sca-ka-ddevraj",
    "name": "D. Devaraj Urs Backward Classes Development Corporation Ltd.",
    "nameHi": "डी. देवराज अर्स पिछड़ा वर्ग विकास निगम लिमिटेड",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Karnataka",
    "district": "Bengaluru Urban",
    "city": "Bengaluru",
    "address": "No. 16-D, 4th Floor, Devaraj Urs Bhavan, Millers Tank Bed Area, Vasanth Nagar, Bengaluru",
    "pincode": "560052",
    "contactPhone": "+91 80 2237 4832",
    "email": "md-dbcdc@karnataka.gov.in",
    "nodalOfficer": "Smt. Roopa K. S. (Project Officer)",
    "supportedSchemes": [
      "nbcfdc-general-term-loan",
      "nbcfdc-new-swarnima",
      "nbcfdc-micro-credit",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NBCFDC"
    ],
    "lat": 12.9922,
    "lng": 77.5928,
    "statusVerified": true,
    "statusNote": "Nodal channel for Chaitanya and Swarnima schemes in Karnataka.",
    "onlinePortalUrl": "https://dbcdc.karnataka.gov.in",
    "categories": [
      "OBC",
      "Women",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 49,
    "overdueBlocked": false
  },
  {
    "id": "psb-ka-canara-mysuru",
    "name": "Canara Bank - Specialized SME Sulabh Branch, Mysuru",
    "nameHi": "केनरा बैंक - मैसूरू",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Karnataka",
    "district": "Mysuru",
    "city": "Mysuru",
    "address": "Canara Bank Circle Office, Nazarbad, Mysuru",
    "pincode": "570010",
    "contactPhone": "+91 821 244 3200",
    "email": "sme.mysuru@canarabank.com",
    "nodalOfficer": "Mr. B. V. Hegde (Assistant General Manager)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmmy-mudra-kishore-tarun",
      "pmegp"
    ],
    "supportedAgencies": [
      "SIDBI",
      "DFS",
      "MUDRA"
    ],
    "lat": 12.3082,
    "lng": 76.6653,
    "statusVerified": true,
    "statusNote": "Heritage craft, silk weaving and food processing credit hub.",
    "onlinePortalUrl": "https://canarabank.com",
    "categories": [
      "General",
      "SC",
      "ST",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 53,
    "overdueBlocked": false
  },
  {
    "id": "rrb-ka-kvgb-dharwad",
    "name": "Karnataka Vikas Grameena Bank (KVGB) - Head Office Priority Desk, Dharwad",
    "nameHi": "कर्नाटक विकास ग्रामीण बैंक - धारवाड़",
    "typeName": "Regional Rural Bank (RRB)",
    "type": "RRB",
    "state": "Karnataka",
    "district": "Dharwad",
    "city": "Dharwad",
    "address": "Belgaum Road, PB No. 111, Dharwad",
    "pincode": "580008",
    "contactPhone": "+91 836 244 8625",
    "email": "priority@kvgbank.com",
    "nodalOfficer": "Shri Shrikant Joshi (General Manager)",
    "supportedSchemes": [
      "pmmy-mudra-kishore-tarun",
      "nbcfdc-micro-credit",
      "nsfdc-term-loan"
    ],
    "supportedAgencies": [
      "NABARD",
      "NBCFDC",
      "NSFDC"
    ],
    "lat": 15.4589,
    "lng": 75.0078,
    "statusVerified": true,
    "statusNote": "Northern Karnataka rural enterprise & agro processing credit window.",
    "onlinePortalUrl": "https://kvgbank.com",
    "categories": [
      "SC",
      "OBC",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 45,
    "overdueBlocked": false
  },
  {
    "id": "sca-mp-mpscfdc",
    "name": "MP State Co-operative Scheduled Castes Finance & Dev. Corp. Ltd.",
    "nameHi": "म.प्र. राज्य सहकारी अनुसूचित जाति वित्त एवं विकास निगम मर्यादित",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Madhya Pradesh",
    "district": "Bhopal",
    "city": "Bhopal",
    "address": "Rajiv Gandhi Bhawan, 35, Shyamala Hills, Bhopal",
    "pincode": "462002",
    "contactPhone": "+91 755 266 1421",
    "email": "md-mpscfdc@mp.gov.in",
    "nodalOfficer": "Shri R. S. Solanki (General Manager)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "nsfdc-mahila-samriddhi",
      "nskfdc-swachhta-udyami",
      "stand-up-india-scheme",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NSFDC",
      "NSKFDC",
      "MoSJE"
    ],
    "lat": 23.2425,
    "lng": 77.3912,
    "statusVerified": true,
    "statusNote": "Sant Ravidas Swarojgar Yojana and NSFDC state nodal agency.",
    "onlinePortalUrl": "http://scdevelopment.mp.gov.in",
    "categories": [
      "SC",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 47,
    "overdueBlocked": false
  },
  {
    "id": "rrb-mp-madhyanchal",
    "name": "Madhyanchal Gramin Bank - Head Office Priority Sector Cell",
    "nameHi": "मध्यांचल ग्रामीण बैंक - प्रधान कार्यालय, सागर",
    "typeName": "Regional Rural Bank (RRB)",
    "type": "RRB",
    "state": "Madhya Pradesh",
    "district": "Sagar",
    "city": "Sagar",
    "address": "Poddar Arcade, Tili Road, Sagar",
    "pincode": "470001",
    "contactPhone": "+91 7582 236 490",
    "email": "priority.mgb@mgbank.co.in",
    "nodalOfficer": "Shri Vinod Sharma (AGM - Priority Sector)",
    "supportedSchemes": [
      "pmmy-mudra-kishore-tarun",
      "nbcfdc-micro-credit",
      "nsfdc-mahila-samriddhi",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NSFDC",
      "NBCFDC",
      "NABARD"
    ],
    "lat": 23.8388,
    "lng": 78.7378,
    "statusVerified": true,
    "statusNote": "Extensive outreach across 13 Central MP districts for tribal and OBC enterprise.",
    "onlinePortalUrl": "https://mgbank.co.in",
    "categories": [
      "ST",
      "SC",
      "OBC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 42,
    "overdueBlocked": false
  },
  {
    "id": "psb-mp-sbi-indore",
    "name": "State Bank of India (SBI) - SME Care Center, Indore",
    "nameHi": "भारतीय स्टेट बैंक (एसबीआई) - इंदौर",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Madhya Pradesh",
    "district": "Indore",
    "city": "Indore",
    "address": "SBI Building, 5, Y.N. Road, Indore",
    "pincode": "452001",
    "contactPhone": "+91 731 254 1120",
    "email": "sme.indore@sbi.co.in",
    "nodalOfficer": "Mr. Sanjay Patidar (Chief Manager)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmegp",
      "cgtmse",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "SIDBI",
      "MSME",
      "MUDRA"
    ],
    "lat": 22.7196,
    "lng": 75.8577,
    "statusVerified": true,
    "statusNote": "Commercial capital of MP, food processing and textile hub.",
    "onlinePortalUrl": "https://bank.sbi",
    "categories": [
      "General",
      "SC",
      "ST",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 55,
    "overdueBlocked": false
  },
  {
    "id": "sca-guj-gsfdc",
    "name": "Gujarat Backward Classes Development Corporation (GBCDC)",
    "nameHi": "गुजरात पिछड़ा वर्ग विकास निगम",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Gujarat",
    "district": "Gandhinagar",
    "city": "Gandhinagar",
    "address": "Block No. 11/1, Dr. Jivraj Mehta Bhawan, Gandhinagar",
    "pincode": "382010",
    "contactPhone": "+91 79 2325 3421",
    "email": "gbcdc-gandhinagar@gujarat.gov.in",
    "nodalOfficer": "Shri B. M. Patel (Joint Director)",
    "supportedSchemes": [
      "nbcfdc-general-term-loan",
      "nbcfdc-new-swarnima",
      "nbcfdc-micro-credit",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NBCFDC"
    ],
    "lat": 23.2156,
    "lng": 72.6369,
    "statusVerified": true,
    "statusNote": "Integrated with Digital Gujarat portal for e-applications.",
    "onlinePortalUrl": "https://gbcdc.gujarat.gov.in",
    "categories": [
      "OBC",
      "Women",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 50,
    "overdueBlocked": false
  },
  {
    "id": "sca-guj-gscdc",
    "name": "Gujarat Scheduled Castes Development Corporation (GSCDC)",
    "nameHi": "गुजरात अनुसूचित जाति विकास निगम",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Gujarat",
    "district": "Ahmedabad",
    "city": "Ahmedabad",
    "address": "Ambedkar Bhawan, Near Income Tax Circle, Ashram Road, Ahmedabad",
    "pincode": "380009",
    "contactPhone": "+91 79 2754 1823",
    "email": "gscdc.ahmedabad@gujarat.gov.in",
    "nodalOfficer": "Shri J. V. Solanki (District Manager)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "nsfdc-mahila-samriddhi",
      "nskfdc-swachhta-udyami",
      "nsfdc-education-loan",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NSFDC",
      "NSKFDC",
      "MoSJE"
    ],
    "lat": 23.0416,
    "lng": 72.5697,
    "statusVerified": true,
    "statusNote": "Nodal verification and DPR support desk operational.",
    "onlinePortalUrl": "https://sje.gujarat.gov.in",
    "categories": [
      "SC",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 48,
    "overdueBlocked": false
  },
  {
    "id": "psb-guj-bob-mandvi",
    "name": "Bank of Baroda - Mandvi Branch, Vadodara",
    "nameHi": "बैंक ऑफ बड़ौदा - मांडवी, वडोदरा",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Gujarat",
    "district": "Vadodara",
    "city": "Vadodara",
    "address": "Mandvi Main Road, Vadodara",
    "pincode": "390001",
    "contactPhone": "+91 265 241 2200",
    "email": "mandvi@bankofbaroda.com",
    "nodalOfficer": "Mr. K. C. Shah (Lead Manager)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmmy-mudra-kishore-tarun",
      "pmegp"
    ],
    "supportedAgencies": [
      "SIDBI",
      "DFS",
      "MUDRA"
    ],
    "lat": 22.3072,
    "lng": 73.1812,
    "statusVerified": true,
    "statusNote": "MSME and artisan priority desk for Central Gujarat.",
    "onlinePortalUrl": "https://bankofbaroda.in",
    "categories": [
      "General",
      "SC",
      "ST",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 52,
    "overdueBlocked": false
  },
  {
    "id": "rrb-guj-bgvb-bharuch",
    "name": "Baroda Gujarat Gramin Bank (BGVB) - Head Office Priority Desk, Bharuch",
    "nameHi": "बड़ौदा गुजरात ग्रामीण बैंक - भरूच",
    "typeName": "Regional Rural Bank (RRB)",
    "type": "RRB",
    "state": "Gujarat",
    "district": "Bharuch",
    "city": "Bharuch",
    "address": "Sky-Line Building, 2nd Floor, Near Railway Station, Bharuch",
    "pincode": "392001",
    "contactPhone": "+91 2642 247 990",
    "email": "priority@bggb.co.in",
    "nodalOfficer": "Shri D. H. Patel (General Manager)",
    "supportedSchemes": [
      "pmmy-mudra-kishore-tarun",
      "nbcfdc-micro-credit",
      "nsfdc-mahila-samriddhi"
    ],
    "supportedAgencies": [
      "NABARD",
      "NBCFDC",
      "NSFDC"
    ],
    "lat": 21.7051,
    "lng": 72.9959,
    "statusVerified": true,
    "statusNote": "Rural artisans, tribal handicrafts & salt-pan worker credit hub.",
    "onlinePortalUrl": "https://bggb.in",
    "categories": [
      "ST",
      "SC",
      "OBC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 44,
    "overdueBlocked": false
  },
  {
    "id": "sca-wb-wbscstobcfdc",
    "name": "West Bengal SC, ST & OBC Development & Finance Corporation",
    "nameHi": "पश्चिम बंगाल एससी, एसटी एवं ओबीसी विकास निगम",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "West Bengal",
    "district": "North 24 Parganas",
    "city": "Kolkata",
    "address": "CF-217/A/1, Sector-I, Salt Lake City, Kolkata",
    "pincode": "700064",
    "contactPhone": "+91 33 2321 0038",
    "email": "wbscstdc@gmail.com",
    "nodalOfficer": "Shri S. K. Mondal (Managing Director)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "nsfdc-mahila-samriddhi",
      "nbcfdc-general-term-loan",
      "nbcfdc-new-swarnima",
      "nskfdc-swachhta-udyami",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NSFDC",
      "NBCFDC",
      "NSKFDC",
      "MoSJE"
    ],
    "lat": 22.5855,
    "lng": 88.4144,
    "statusVerified": true,
    "statusNote": "Linked with West Bengal OASIS and Medhashree portals.",
    "onlinePortalUrl": "https://wbmc.gov.in",
    "categories": [
      "SC",
      "ST",
      "OBC",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 49,
    "overdueBlocked": false
  },
  {
    "id": "psb-wb-pnb-kolkata",
    "name": "Punjab National Bank (PNB) - Specialized SME Branch, Brabourne Road, Kolkata",
    "nameHi": "पंजाब नेशनल बैंक - ब्रेबॉर्न रोड, कोलकाता",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "West Bengal",
    "district": "Kolkata",
    "city": "Kolkata",
    "address": "AGM Office, 18, Brabourne Road, Kolkata",
    "pincode": "700001",
    "contactPhone": "+91 33 2242 1100",
    "email": "kolkata.sme@pnb.co.in",
    "nodalOfficer": "Mr. Anirban Mukherjee (Chief Manager)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmegp",
      "cgtmse"
    ],
    "supportedAgencies": [
      "SIDBI",
      "MSME",
      "MUDRA"
    ],
    "lat": 22.5726,
    "lng": 88.3639,
    "statusVerified": true,
    "statusNote": "Jute, terracotta, leather and light engineering MSME desk.",
    "onlinePortalUrl": "https://pnbindia.in",
    "categories": [
      "General",
      "SC",
      "ST",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 51,
    "overdueBlocked": false
  },
  {
    "id": "rrb-wb-pbgb-howrah",
    "name": "Paschim Banga Gramin Bank (PBGB) - Head Office Priority Desk, Howrah",
    "nameHi": "पश्चिम बंग ग्रामीण बैंक - हावड़ा",
    "typeName": "Regional Rural Bank (RRB)",
    "type": "RRB",
    "state": "West Bengal",
    "district": "Howrah",
    "city": "Howrah",
    "address": "Natabar Paul Road, Chatterjee Para More, Tikiapara, Howrah",
    "pincode": "711101",
    "contactPhone": "+91 33 2667 9800",
    "email": "priority@pbgb.co.in",
    "nodalOfficer": "Shri Subrata Das (General Manager)",
    "supportedSchemes": [
      "pmmy-mudra-kishore-tarun",
      "nbcfdc-micro-credit",
      "nsfdc-mahila-samriddhi"
    ],
    "supportedAgencies": [
      "NABARD",
      "NBCFDC",
      "NSFDC"
    ],
    "lat": 22.5958,
    "lng": 88.2636,
    "statusVerified": true,
    "statusNote": "Rural artisans, handloom weavers & women SHG priority window.",
    "onlinePortalUrl": "https://pbgbank.com",
    "categories": [
      "SC",
      "OBC",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 43,
    "overdueBlocked": false
  },
  {
    "id": "mfi-national-annapurna",
    "name": "Annapurna Finance Pvt. Ltd. (Accredited NBCFDC/NSFDC MFI Channel Partner)",
    "nameHi": "अन्नपूर्णा फाइनेंस प्राइवेट लिमिटेड - भुवनेश्वर",
    "typeName": "NBFC-MFI Accredited Partner",
    "type": "NBFC-MFI",
    "state": "Odisha",
    "district": "Khurda",
    "city": "Bhubaneswar",
    "address": "Plot No. 1215/1401, Khandagiri Bari, Khandagiri, Bhubaneswar",
    "pincode": "751030",
    "contactPhone": "+91 674 238 6580",
    "email": "priority@annapurnafinance.in",
    "nodalOfficer": "Smt. Manjula Mohanty (Head - Concessional Lending)",
    "supportedSchemes": [
      "nbcfdc-micro-credit",
      "nsfdc-mahila-samriddhi",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NBCFDC",
      "NSFDC"
    ],
    "lat": 20.2589,
    "lng": 85.7877,
    "statusVerified": true,
    "statusNote": "Doorstep micro-credit delivery for women SHGs across East and Central India.",
    "onlinePortalUrl": "https://annapurnafinance.in",
    "categories": [
      "Women",
      "SC",
      "ST",
      "OBC",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 58,
    "overdueBlocked": false
  },
  {
    "id": "sca-odi-osfdc-bbsr",
    "name": "Odisha Scheduled Castes & Scheduled Tribes Dev. Finance Coop. Corp. (OSFDC)",
    "nameHi": "ओडिशा अनुसूचित जाति एवं जनजाति विकास वित्त सहकारी निगम",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Odisha",
    "district": "Khurda",
    "city": "Bhubaneswar",
    "address": "Lewis Road, Samantarapur, Bhubaneswar",
    "pincode": "751002",
    "contactPhone": "+91 674 243 0122",
    "email": "md.osfdc@odisha.gov.in",
    "nodalOfficer": "Shri P. K. Nayak (Managing Director)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "nsfdc-mahila-samriddhi",
      "stand-up-india-scheme",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NSFDC",
      "MoSJE"
    ],
    "lat": 20.2412,
    "lng": 85.8456,
    "statusVerified": true,
    "statusNote": "Subsidized term loans for tribal and SC forest/artisan communities in Odisha.",
    "onlinePortalUrl": "https://osfdc.odisha.gov.in",
    "categories": [
      "ST",
      "SC",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 46,
    "overdueBlocked": false
  },
  {
    "id": "rrb-odi-odisha-gramya-bbsr",
    "name": "Odisha Gramya Bank - Head Office Priority Desk, Bhubaneswar",
    "nameHi": "ओडिशा ग्राम्य बैंक - प्रधान कार्यालय, भुवनेश्वर",
    "typeName": "Regional Rural Bank (RRB)",
    "type": "RRB",
    "state": "Odisha",
    "district": "Khurda",
    "city": "Bhubaneswar",
    "address": "Gandamunda, Khandagiri, Bhubaneswar",
    "pincode": "751030",
    "contactPhone": "+91 674 235 3000",
    "email": "priority@odishabank.in",
    "nodalOfficer": "Shri B. B. Sahoo (General Manager)",
    "supportedSchemes": [
      "pmmy-mudra-kishore-tarun",
      "nbcfdc-micro-credit",
      "nsfdc-term-loan"
    ],
    "supportedAgencies": [
      "NABARD",
      "NBCFDC",
      "NSFDC"
    ],
    "lat": 20.2612,
    "lng": 85.7899,
    "statusVerified": true,
    "statusNote": "Rural credit delivery across coastal and central Odisha districts.",
    "onlinePortalUrl": "https://odishabank.in",
    "categories": [
      "SC",
      "ST",
      "OBC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 44,
    "overdueBlocked": false
  },
  {
    "id": "sca-tg-tgscfdc",
    "name": "Telangana SC Co-operative Development Corporation Ltd. (TSSCCDC)",
    "nameHi": "తెలంగాణ ఎస్సీ సహకార అభివృద్ధి సంస్థ",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Telangana",
    "district": "Hyderabad",
    "city": "Hyderabad",
    "address": "DSS Bhavan, 5th Floor, Masab Tank, Hyderabad",
    "pincode": "500028",
    "contactPhone": "+91 40 2339 0081",
    "email": "md.tssccdc@telangana.gov.in",
    "nodalOfficer": "Dr. E. Sridhar, IAS (Managing Director)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "nsfdc-mahila-samriddhi",
      "stand-up-india-scheme",
      "pm-vishwakarma",
      "pmegp"
    ],
    "supportedAgencies": [
      "NSFDC",
      "MoSJE"
    ],
    "lat": 17.3984,
    "lng": 78.4489,
    "statusVerified": true,
    "statusNote": "Apex state nodal desk for Dalit Bandhu tie-ups and NSFDC term loans.",
    "onlinePortalUrl": "https://tssccdc.telangana.gov.in",
    "categories": [
      "SC",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 52,
    "overdueBlocked": false
  },
  {
    "id": "sca-tg-tgobcfdc",
    "name": "Telangana Backward Classes Co-operative Finance Corp. Ltd.",
    "nameHi": "తెలంగాణ బీసీ సహకార ఆర్థిక సంస్థ",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Telangana",
    "district": "Hyderabad",
    "city": "Hyderabad",
    "address": "Samkshema Bhavan, Masab Tank, Hyderabad",
    "pincode": "500028",
    "contactPhone": "+91 40 2339 5612",
    "email": "md.tgbcfc@telangana.gov.in",
    "nodalOfficer": "Smt. B. Swarna (General Manager)",
    "supportedSchemes": [
      "nbcfdc-general-term-loan",
      "nbcfdc-new-swarnima",
      "nbcfdc-micro-credit",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NBCFDC"
    ],
    "lat": 17.3991,
    "lng": 78.4498,
    "statusVerified": true,
    "statusNote": "Subsidized term loans and toolkit assistance for traditional occupational castes.",
    "onlinePortalUrl": "https://tgbcfc.cgg.gov.in",
    "categories": [
      "OBC",
      "Women",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 47,
    "overdueBlocked": false
  },
  {
    "id": "psb-tg-sbi-koti",
    "name": "State Bank of India (SBI) - SME Lead District Branch, Koti, Hyderabad",
    "nameHi": "భారతీయ స్టేట్ బ్యాంక్ - కోటి, హైదరాబాద్",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Telangana",
    "district": "Hyderabad",
    "city": "Hyderabad",
    "address": "Bank Street, Koti, Hyderabad",
    "pincode": "500095",
    "contactPhone": "+91 40 2475 2200",
    "email": "sme.hyderabad@sbi.co.in",
    "nodalOfficer": "Mr. P. V. Ramana (Chief Manager - SME)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmmy-mudra-kishore-tarun",
      "cgtmse",
      "pmegp"
    ],
    "supportedAgencies": [
      "SIDBI",
      "MUDRA",
      "DFS"
    ],
    "lat": 17.385,
    "lng": 78.4867,
    "statusVerified": true,
    "statusNote": "Lead district MSME credit office for Greater Hyderabad region.",
    "onlinePortalUrl": "https://bank.sbi",
    "categories": [
      "General",
      "SC",
      "ST",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 56,
    "overdueBlocked": false
  },
  {
    "id": "rrb-tg-tgb-hyderabad",
    "name": "Telangana Grameena Bank (TGB) - Head Office Priority Desk, Hyderabad",
    "nameHi": "తెలంగాణ గ్రామీణ బ్యాంక్ - హైదరాబాద్",
    "typeName": "Regional Rural Bank (RRB)",
    "type": "RRB",
    "state": "Telangana",
    "district": "Hyderabad",
    "city": "Hyderabad",
    "address": "Near Old MLA Quarters, Himayatnagar, Hyderabad",
    "pincode": "500029",
    "contactPhone": "+91 40 2322 1400",
    "email": "priority@tgbhyd.in",
    "nodalOfficer": "Shri K. Srinivas (General Manager)",
    "supportedSchemes": [
      "pmmy-mudra-kishore-tarun",
      "nbcfdc-micro-credit",
      "nsfdc-mahila-samriddhi",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NABARD",
      "NBCFDC",
      "NSFDC"
    ],
    "lat": 17.4012,
    "lng": 78.4878,
    "statusVerified": true,
    "statusNote": "Extensive rural outreach across 18 districts of Telangana.",
    "onlinePortalUrl": "https://tgbindia.in",
    "categories": [
      "SC",
      "OBC",
      "Women",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 49,
    "overdueBlocked": false
  },
  {
    "id": "mfi-tg-spandana-secunderabad",
    "name": "Spandana Sphoorty Financial Ltd. - Secunderabad Nodal Office",
    "nameHi": "స్పందన స్ఫూర్తి ఫైనాన్షియల్ లిమిటెడ్ - సికింద్రాబాద్",
    "typeName": "NBFC-MFI Accredited Partner",
    "type": "NBFC-MFI",
    "state": "Telangana",
    "district": "Hyderabad",
    "city": "Secunderabad",
    "address": "SD Road, Near Clock Tower, Secunderabad",
    "pincode": "500003",
    "contactPhone": "+91 40 2780 4500",
    "email": "secunderabad@spandanaindia.com",
    "nodalOfficer": "Smt. Lakshmi Prasanna (Regional Lead)",
    "supportedSchemes": [
      "nbcfdc-micro-credit",
      "nsfdc-mahila-samriddhi",
      "pmmy-mudra-kishore-tarun"
    ],
    "supportedAgencies": [
      "NBCFDC",
      "NSFDC"
    ],
    "lat": 17.4399,
    "lng": 78.4983,
    "statusVerified": true,
    "statusNote": "Doorstep micro-credit delivery for women self-help groups and street vendors.",
    "onlinePortalUrl": "https://spandanaindia.com",
    "categories": [
      "Women",
      "OBC",
      "SC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 64,
    "overdueBlocked": false
  },
  {
    "id": "sca-ap-apscfdc",
    "name": "Andhra Pradesh SC Co-operative Finance Corp. Ltd. (APSCCFC)",
    "nameHi": "ఆంధ్రప్రదేశ్ ఎస్సీ సహకార ఆర్థిక సంస్థ",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Andhra Pradesh",
    "district": "Guntur",
    "city": "Vijayawada",
    "address": "Kunchanapalli, Tadepalli Mandal, Amaravati / Vijayawada",
    "pincode": "522501",
    "contactPhone": "+91 866 242 9081",
    "email": "md.apsccfc@ap.gov.in",
    "nodalOfficer": "Shri J. Venkat Rao (General Manager)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "nsfdc-mahila-samriddhi",
      "stand-up-india-scheme",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NSFDC",
      "MoSJE"
    ],
    "lat": 16.4812,
    "lng": 80.6124,
    "statusVerified": true,
    "statusNote": "Apex SC finance corporation managing Navaratnalu credit tie-ups in AP.",
    "onlinePortalUrl": "https://apscfinance.ap.gov.in",
    "categories": [
      "SC",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 50,
    "overdueBlocked": false
  },
  {
    "id": "psb-ap-union-vijayawada",
    "name": "Union Bank of India - Regional SME Care Centre, Governorpet, Vijayawada",
    "nameHi": "యూనియన్ బ్యాంక్ ఆఫ్ ఇండియా - విజయవాడ",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Andhra Pradesh",
    "district": "NTR",
    "city": "Vijayawada",
    "address": "Prakasam Road, Governorpet, Vijayawada",
    "pincode": "520002",
    "contactPhone": "+91 866 257 6611",
    "email": "sme.vijayawada@unionbankofindia.bank",
    "nodalOfficer": "Mr. K. N. Murthy (Chief Manager)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmmy-mudra-kishore-tarun",
      "pmegp",
      "cgtmse"
    ],
    "supportedAgencies": [
      "SIDBI",
      "MUDRA",
      "DFS"
    ],
    "lat": 16.5124,
    "lng": 80.6289,
    "statusVerified": true,
    "statusNote": "Commercial credit window for agricultural implements, tools and trading.",
    "onlinePortalUrl": "https://unionbankofindia.co.in",
    "categories": [
      "General",
      "SC",
      "ST",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 53,
    "overdueBlocked": false
  },
  {
    "id": "rrb-ap-apgb-kadapa",
    "name": "Andhra Pragathi Grameena Bank (APGB) - Head Office Priority Desk, Kadapa",
    "nameHi": "ఆంధ్ర ప్రగతి గ్రామీణ బ్యాంక్ - కడప",
    "typeName": "Regional Rural Bank (RRB)",
    "type": "RRB",
    "state": "Andhra Pradesh",
    "district": "YSR Kadapa",
    "city": "Kadapa",
    "address": "Beside RTC Bus Stand, Mariyapuram, Kadapa",
    "pincode": "516001",
    "contactPhone": "+91 8562 244 110",
    "email": "priority@apgb.in",
    "nodalOfficer": "Shri P. R. Reddy (General Manager)",
    "supportedSchemes": [
      "pmmy-mudra-kishore-tarun",
      "nbcfdc-micro-credit",
      "nsfdc-mahila-samriddhi"
    ],
    "supportedAgencies": [
      "NABARD",
      "NBCFDC",
      "NSFDC"
    ],
    "lat": 14.4673,
    "lng": 78.8242,
    "statusVerified": true,
    "statusNote": "Rayalaseema region premier rural credit institution.",
    "onlinePortalUrl": "https://apgb.in",
    "categories": [
      "SC",
      "OBC",
      "Women",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 46,
    "overdueBlocked": false
  },
  {
    "id": "mfi-ap-asirvad-vijayawada",
    "name": "Asirvad Microfinance Ltd. - Vijayawada Nodal Hub",
    "nameHi": "ఆశీర్వాద్ మైక్రోఫైనాన్స్ - విజయవాడ",
    "typeName": "NBFC-MFI Accredited Partner",
    "type": "NBFC-MFI",
    "state": "Andhra Pradesh",
    "district": "NTR",
    "city": "Vijayawada",
    "address": "Near Benz Circle, MG Road, Vijayawada",
    "pincode": "520010",
    "contactPhone": "+91 866 248 9900",
    "email": "vijayawada@asirvad.in",
    "nodalOfficer": "Smt. D. V. Rani (Branch Head)",
    "supportedSchemes": [
      "nbcfdc-micro-credit",
      "nsfdc-mahila-samriddhi"
    ],
    "supportedAgencies": [
      "NBCFDC",
      "NSFDC"
    ],
    "lat": 16.5012,
    "lng": 80.6489,
    "statusVerified": true,
    "statusNote": "Microfinance assistance for women vegetable vendors and tailoring units.",
    "onlinePortalUrl": "https://asirvadmicrofinance.com",
    "categories": [
      "Women",
      "OBC",
      "SC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 60,
    "overdueBlocked": false
  },
  {
    "id": "sca-pb-pscfdc",
    "name": "Punjab Scheduled Castes Land Dev. & Finance Corp. (PSCFC)",
    "nameHi": "ਪੰਜਾਬ ਅਨੁਸੂਚਿਤ ਜਾਤੀਆਂ ਭੂਮੀ ਵਿਕਾਸ ਅਤੇ ਵਿੱਤ ਨਿਗਮ",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Punjab",
    "district": "SAS Nagar (Mohali)",
    "city": "Chandigarh",
    "address": "SCO 110-111, Sector 17-C, Chandigarh / Phase 8 Mohali",
    "pincode": "160017",
    "contactPhone": "+91 172 270 2381",
    "email": "md.pscfc@punjab.gov.in",
    "nodalOfficer": "Shri Kuldeep Singh (General Manager - Credit)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "nsfdc-mahila-samriddhi",
      "stand-up-india-scheme",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NSFDC",
      "MoSJE"
    ],
    "lat": 30.7398,
    "lng": 76.7827,
    "statusVerified": true,
    "statusNote": "State channelizing agency with highest SC enterprise credit penetration in Punjab.",
    "onlinePortalUrl": "http://scfc.punjab.gov.in",
    "categories": [
      "SC",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 51,
    "overdueBlocked": false
  },
  {
    "id": "psb-pb-pnb-ludhiana",
    "name": "Punjab National Bank (PNB) - Industrial & SME Hub, Ludhiana",
    "nameHi": "ਪੰਜਾਬ ਨੈਸ਼ਨਲ ਬੈਂਕ - ਲੁਧਿਆਣਾ",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Punjab",
    "district": "Ludhiana",
    "city": "Ludhiana",
    "address": "Feroze Gandhi Market, Ludhiana",
    "pincode": "141001",
    "contactPhone": "+91 161 240 1200",
    "email": "ludhiana.sme@pnb.co.in",
    "nodalOfficer": "Mr. Satpal Sharma (Assistant General Manager)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmmy-mudra-kishore-tarun",
      "pmegp",
      "cgtmse"
    ],
    "supportedAgencies": [
      "SIDBI",
      "MUDRA",
      "DFS"
    ],
    "lat": 30.901,
    "lng": 75.8573,
    "statusVerified": true,
    "statusNote": "Manchester of India industrial cluster hub for hosiery, auto parts & cycles.",
    "onlinePortalUrl": "https://pnbindia.in",
    "categories": [
      "General",
      "SC",
      "ST",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 58,
    "overdueBlocked": false
  },
  {
    "id": "rrb-pb-pgb-kapurthala",
    "name": "Punjab Gramin Bank (PGB) - Head Office Priority Desk, Kapurthala",
    "nameHi": "ਪੰਜਾਬ ਗ੍ਰਾਮੀਣ ਬੈਂਕ - ਕਪੂਰਥਲਾ",
    "typeName": "Regional Rural Bank (RRB)",
    "type": "RRB",
    "state": "Punjab",
    "district": "Kapurthala",
    "city": "Kapurthala",
    "address": "Jalandhar Road, Kapurthala",
    "pincode": "144601",
    "contactPhone": "+91 1822 509 800",
    "email": "priority@pgb.co.in",
    "nodalOfficer": "Shri Jagjit Singh (General Manager)",
    "supportedSchemes": [
      "pmmy-mudra-kishore-tarun",
      "nbcfdc-micro-credit",
      "nsfdc-mahila-samriddhi"
    ],
    "supportedAgencies": [
      "NABARD",
      "NBCFDC",
      "NSFDC"
    ],
    "lat": 31.38,
    "lng": 75.38,
    "statusVerified": true,
    "statusNote": "All-Punjab rural bank serving agri-entrepreneurs and border area artisans.",
    "onlinePortalUrl": "https://pgb.org.in",
    "categories": [
      "SC",
      "OBC",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 47,
    "overdueBlocked": false
  },
  {
    "id": "sca-hr-hscfdc",
    "name": "Haryana Scheduled Castes Finance & Dev. Corp. (HSCFD)",
    "nameHi": "हरियाणा अनुसूचित जाति वित्त एवं विकास निगम",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Haryana",
    "district": "Panchkula",
    "city": "Panchkula",
    "address": "Bays No. 49-52, Sector 2, Panchkula",
    "pincode": "134112",
    "contactPhone": "+91 172 256 0411",
    "email": "hscfdc@hry.nic.in",
    "nodalOfficer": "Shri Rameshwar Dayal (Director - Loans)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "nsfdc-mahila-samriddhi",
      "stand-up-india-scheme",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NSFDC",
      "MoSJE"
    ],
    "lat": 30.6942,
    "lng": 76.8606,
    "statusVerified": true,
    "statusNote": "Antyodaya Saral portal integrated channel for Haryana SC youth.",
    "onlinePortalUrl": "https://hscfdc.gov.in",
    "categories": [
      "SC",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 48,
    "overdueBlocked": false
  },
  {
    "id": "psb-hr-sbi-gurugram",
    "name": "State Bank of India (SBI) - Specialized SME Branch, Sector 14, Gurugram",
    "nameHi": "भारतीय स्टेट बैंक - गुरुग्राम",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Haryana",
    "district": "Gurugram",
    "city": "Gurugram",
    "address": "SCO 28-29, Huda Commercial Complex, Sector 14, Gurugram",
    "pincode": "122001",
    "contactPhone": "+91 124 232 4500",
    "email": "sme.gurgaon@sbi.co.in",
    "nodalOfficer": "Mr. Neeraj Singla (Chief Manager)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmmy-mudra-kishore-tarun",
      "cgtmse",
      "pmegp"
    ],
    "supportedAgencies": [
      "SIDBI",
      "MUDRA",
      "DFS"
    ],
    "lat": 28.4724,
    "lng": 77.0392,
    "statusVerified": true,
    "statusNote": "Automobile component, electronics and urban service enterprise loan center.",
    "onlinePortalUrl": "https://bank.sbi",
    "categories": [
      "General",
      "SC",
      "ST",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 55,
    "overdueBlocked": false
  },
  {
    "id": "rrb-hr-shgb-rohtak",
    "name": "Sarva Haryana Gramin Bank (SHGB) - Head Office Priority Desk, Rohtak",
    "nameHi": "सर्व हरियाणा ग्रामीण बैंक - रोहतक",
    "typeName": "Regional Rural Bank (RRB)",
    "type": "RRB",
    "state": "Haryana",
    "district": "Rohtak",
    "city": "Rohtak",
    "address": "SHGB House, Plot No. 1, Sector 3, Rohtak",
    "pincode": "124001",
    "contactPhone": "+91 1262 271 000",
    "email": "priority@shgb.co.in",
    "nodalOfficer": "Shri Anil Chawla (General Manager - Credit)",
    "supportedSchemes": [
      "pmmy-mudra-kishore-tarun",
      "nbcfdc-micro-credit",
      "nsfdc-mahila-samriddhi",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NABARD",
      "NBCFDC",
      "NSFDC"
    ],
    "lat": 28.8955,
    "lng": 76.6066,
    "statusVerified": true,
    "statusNote": "Sole RRB of Haryana with over 650 branches across 22 districts.",
    "onlinePortalUrl": "https://shgb.co.in",
    "categories": [
      "SC",
      "OBC",
      "Women",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 51,
    "overdueBlocked": false
  },
  {
    "id": "sca-kl-kscfdc",
    "name": "Kerala State Dev. Corp. for SC & ST Ltd. (KSDC)",
    "nameHi": "കേരള സംസ്ഥാന പട്ടികജാതി പട്ടികവർഗ്ഗ വികസന കോർപ്പറേഷൻ",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Kerala",
    "district": "Thiruvananthapuram",
    "city": "Thiruvananthapuram",
    "address": "Town Hall Road, Ayyankali Bhavan, Vellayambalam, Thiruvananthapuram",
    "pincode": "695003",
    "contactPhone": "+91 471 231 1018",
    "email": "kscstdcorp@gmail.com",
    "nodalOfficer": "Shri B. Radhakrishnan (General Manager)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "nsfdc-mahila-samriddhi",
      "stand-up-india-scheme",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NSFDC",
      "MoSJE"
    ],
    "lat": 8.5124,
    "lng": 76.9589,
    "statusVerified": true,
    "statusNote": "Self-employment scheme implementer with interest subsidy for SC/ST youth.",
    "onlinePortalUrl": "https://kscstdc.kerala.gov.in",
    "categories": [
      "SC",
      "ST"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 49,
    "overdueBlocked": false
  },
  {
    "id": "psb-kl-canara-kochi",
    "name": "Canara Bank - Specialized MSME Branch, MG Road, Ernakulam, Kochi",
    "nameHi": "കനറ ബാങ്ക് - എറണാകുളം, കൊച്ചി",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Kerala",
    "district": "Ernakulam",
    "city": "Kochi",
    "address": "Canara Bank Building, MG Road, Ernakulam, Kochi",
    "pincode": "682016",
    "contactPhone": "+91 484 235 4100",
    "email": "sme.ernakulam@canarabank.com",
    "nodalOfficer": "Mr. George Varghese (Divisional Manager)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmmy-mudra-kishore-tarun",
      "pmegp",
      "cgtmse"
    ],
    "supportedAgencies": [
      "SIDBI",
      "MUDRA",
      "MSME"
    ],
    "lat": 9.9816,
    "lng": 76.2999,
    "statusVerified": true,
    "statusNote": "Marine export, spice processing and coir micro enterprise lending cell.",
    "onlinePortalUrl": "https://canarabank.com",
    "categories": [
      "General",
      "SC",
      "ST",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 54,
    "overdueBlocked": false
  },
  {
    "id": "rrb-kl-kgb-malappuram",
    "name": "Kerala Gramin Bank (KGB) - Head Office Priority Desk, Malappuram",
    "nameHi": "കേരള ഗ്രാമീൺ ബാങ്ക് - മലപ്പുറം",
    "typeName": "Regional Rural Bank (RRB)",
    "type": "RRB",
    "state": "Kerala",
    "district": "Malappuram",
    "city": "Malappuram",
    "address": "KGB Towers, AKG Road, Malappuram",
    "pincode": "676505",
    "contactPhone": "+91 483 273 4000",
    "email": "priority@keralagbank.com",
    "nodalOfficer": "Shri K. R. Jayaprakash (Chief General Manager)",
    "supportedSchemes": [
      "pmmy-mudra-kishore-tarun",
      "nbcfdc-micro-credit",
      "nsfdc-mahila-samriddhi"
    ],
    "supportedAgencies": [
      "NABARD",
      "NBCFDC",
      "NSFDC"
    ],
    "lat": 11.0734,
    "lng": 76.074,
    "statusVerified": true,
    "statusNote": "Sole RRB in Kerala with 630 branches, Kudumbashree SHG linkage.",
    "onlinePortalUrl": "https://keralagbank.com",
    "categories": [
      "OBC",
      "SC",
      "Women",
      "Minority"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 52,
    "overdueBlocked": false
  },
  {
    "id": "sca-as-asfdc",
    "name": "Assam State Dev. Corp. for Scheduled Castes Ltd. (ASDC)",
    "nameHi": "অসম অনুসূচিত জাতি উন্নয়ন নিগম",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Assam",
    "district": "Kamrup Metropolitan",
    "city": "Guwahati",
    "address": "Dr. B. K. Kakati Road, Sarabhati, Guwahati",
    "pincode": "781007",
    "contactPhone": "+91 361 247 1890",
    "email": "asdcsc@yahoo.com",
    "nodalOfficer": "Shri Bhaben Das (Managing Director)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "nsfdc-mahila-samriddhi",
      "stand-up-india-scheme",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NSFDC",
      "MoSJE"
    ],
    "lat": 26.1645,
    "lng": 91.7456,
    "statusVerified": true,
    "statusNote": "Northeast zonal channel agency for bell metal, cane & bamboo SC entrepreneurs.",
    "onlinePortalUrl": "https://wptbc.assam.gov.in",
    "categories": [
      "SC",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 45,
    "overdueBlocked": false
  },
  {
    "id": "psb-as-sbi-guwahati",
    "name": "State Bank of India (SBI) - Specialized SME Branch, GS Road, Guwahati",
    "nameHi": "ভারতীয় স্টেট ব্যাংক - গুয়াহাটি",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Assam",
    "district": "Kamrup Metropolitan",
    "city": "Guwahati",
    "address": "GS Road, Dispur / Bhangagarh, Guwahati",
    "pincode": "781005",
    "contactPhone": "+91 361 259 8800",
    "email": "sme.guwahati@sbi.co.in",
    "nodalOfficer": "Mr. P. K. Barman (Chief Manager)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmmy-mudra-kishore-tarun",
      "pmegp",
      "cgtmse"
    ],
    "supportedAgencies": [
      "SIDBI",
      "MUDRA",
      "MSME"
    ],
    "lat": 26.1589,
    "lng": 91.7745,
    "statusVerified": true,
    "statusNote": "Gateway to Northeast MSME and Stand-Up India financial sanctions.",
    "onlinePortalUrl": "https://bank.sbi",
    "categories": [
      "General",
      "SC",
      "ST",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 50,
    "overdueBlocked": false
  },
  {
    "id": "rrb-as-agvb-guwahati",
    "name": "Assam Gramin Vikash Bank (AGVB) - Head Office Priority Desk, Guwahati",
    "nameHi": "অসম গ্ৰামীণ বিকাশ বেংক",
    "typeName": "Regional Rural Bank (RRB)",
    "type": "RRB",
    "state": "Assam",
    "district": "Kamrup Metropolitan",
    "city": "Guwahati",
    "address": "Mahapurush Srimanta Sankardev Path, Bhangagarh, Guwahati",
    "pincode": "781005",
    "contactPhone": "+91 361 246 4100",
    "email": "priority@agvbank.co.in",
    "nodalOfficer": "Shri D. K. Sarma (General Manager)",
    "supportedSchemes": [
      "pmmy-mudra-kishore-tarun",
      "nbcfdc-micro-credit",
      "nsfdc-mahila-samriddhi"
    ],
    "supportedAgencies": [
      "NABARD",
      "NBCFDC",
      "NSFDC"
    ],
    "lat": 26.1612,
    "lng": 91.7689,
    "statusVerified": true,
    "statusNote": "Largest RRB in Northeast India supporting rural handloom and tea growers.",
    "onlinePortalUrl": "https://agvbank.co.in",
    "categories": [
      "ST",
      "SC",
      "OBC",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 48,
    "overdueBlocked": false
  },
  {
    "id": "sca-jh-jscfdc",
    "name": "Jharkhand State SC Co-operative Development Corp. Ltd.",
    "nameHi": "झारखंड राज्य अनुसूचित जाति सहकारिता विकास निगम",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Jharkhand",
    "district": "Ranchi",
    "city": "Ranchi",
    "address": "Kalyan Bhawan, Doranda, Ranchi",
    "pincode": "834002",
    "contactPhone": "+91 651 248 1120",
    "email": "md.jscfdc@jharkhandmail.gov.in",
    "nodalOfficer": "Shri Arvind Paswan (General Manager)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "nsfdc-mahila-samriddhi",
      "stand-up-india-scheme",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NSFDC",
      "MoSJE"
    ],
    "lat": 23.3441,
    "lng": 85.3096,
    "statusVerified": true,
    "statusNote": "Tribal and SC self-employment credit window in Jharkhand.",
    "onlinePortalUrl": "https://kalyan.jharkhand.gov.in",
    "categories": [
      "SC",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 44,
    "overdueBlocked": false
  },
  {
    "id": "psb-jh-sbi-ranchi",
    "name": "State Bank of India (SBI) - SME Lead Branch, Court Road, Ranchi",
    "nameHi": "भारतीय स्टेट बैंक - कोर्ट रोड, रांची",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Jharkhand",
    "district": "Ranchi",
    "city": "Ranchi",
    "address": "Kutcherry Road, Ranchi",
    "pincode": "834001",
    "contactPhone": "+91 651 220 5400",
    "email": "sme.ranchi@sbi.co.in",
    "nodalOfficer": "Mr. Sanjeev Sinha (Chief Manager)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmmy-mudra-kishore-tarun",
      "pmegp"
    ],
    "supportedAgencies": [
      "SIDBI",
      "MUDRA",
      "MSME"
    ],
    "lat": 23.3728,
    "lng": 85.3256,
    "statusVerified": true,
    "statusNote": "Mining periphery and small manufacturing term loan window.",
    "onlinePortalUrl": "https://bank.sbi",
    "categories": [
      "General",
      "SC",
      "ST",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 51,
    "overdueBlocked": false
  },
  {
    "id": "sca-cg-antavyasayi",
    "name": "Chhattisgarh Rajya Antavyasayi Sahakari Vitta Evam Vikas Nigam",
    "nameHi": "छत्तीसगढ़ राज्य अंत्यावसायी सहकारी वित्त एवं विकास निगम",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Chhattisgarh",
    "district": "Raipur",
    "city": "Raipur",
    "address": "Paryawas Bhawan, North Block, Sector 19, Nawa Raipur Atal Nagar",
    "pincode": "492002",
    "contactPhone": "+91 771 251 1234",
    "email": "md.cgasvvn@cg.gov.in",
    "nodalOfficer": "Shri Devendra Kumar (Managing Director)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "nsfdc-mahila-samriddhi",
      "stand-up-india-scheme",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NSFDC",
      "MoSJE"
    ],
    "lat": 21.1612,
    "lng": 81.7874,
    "statusVerified": true,
    "statusNote": "Nodal apex corporation for SC, ST and backward class enterprise subsidies.",
    "onlinePortalUrl": "http://cgantavyasayi.gov.in",
    "categories": [
      "SC",
      "ST",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 47,
    "overdueBlocked": false
  },
  {
    "id": "psb-cg-sbi-raipur",
    "name": "State Bank of India (SBI) - SME Center, Fafadih, Raipur",
    "nameHi": "भारतीय स्टेट बैंक - फाफाडीह, रायपुर",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Chhattisgarh",
    "district": "Raipur",
    "city": "Raipur",
    "address": "Station Road, Fafadih, Raipur",
    "pincode": "492009",
    "contactPhone": "+91 771 252 6700",
    "email": "sme.raipur@sbi.co.in",
    "nodalOfficer": "Mr. Anup Mishra (Assistant General Manager)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmmy-mudra-kishore-tarun",
      "pmegp"
    ],
    "supportedAgencies": [
      "SIDBI",
      "MUDRA",
      "MSME"
    ],
    "lat": 21.2589,
    "lng": 81.6389,
    "statusVerified": true,
    "statusNote": "Heavy steel fabrication, bell-metal and rice milling MSME desk.",
    "onlinePortalUrl": "https://bank.sbi",
    "categories": [
      "General",
      "SC",
      "ST",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 52,
    "overdueBlocked": false
  },
  {
    "id": "sca-uk-ukscfdc",
    "name": "Uttarakhand Bahujan Kalyan & SC/ST Dev. Corp. Ltd.",
    "nameHi": "उत्तराखंड बहुजन कल्याण एवं अनुसूचित जाति/जनजाति विकास निगम",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Uttarakhand",
    "district": "Dehradun",
    "city": "Dehradun",
    "address": "Bhagat Singh Colony, Saharanpur Road, Dehradun",
    "pincode": "248001",
    "contactPhone": "+91 135 272 1450",
    "email": "swd-uk@nic.in",
    "nodalOfficer": "Shri M. S. Rawat (Director)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "nsfdc-mahila-samriddhi",
      "stand-up-india-scheme",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NSFDC",
      "MoSJE"
    ],
    "lat": 30.3165,
    "lng": 78.0322,
    "statusVerified": true,
    "statusNote": "Eco-tourism, organic processing & hill artisan concessional finance.",
    "onlinePortalUrl": "https://socialwelfare.uk.gov.in",
    "categories": [
      "SC",
      "ST"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 43,
    "overdueBlocked": false
  },
  {
    "id": "psb-uk-pnb-dehradun",
    "name": "Punjab National Bank (PNB) - SME Center, Paltan Bazar, Dehradun",
    "nameHi": "पंजाब नेशनल बैंक - पलटन बाजार, देहरादून",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Uttarakhand",
    "district": "Dehradun",
    "city": "Dehradun",
    "address": "Paltan Bazar, Clock Tower, Dehradun",
    "pincode": "248001",
    "contactPhone": "+91 135 265 4100",
    "email": "dehradun.sme@pnb.co.in",
    "nodalOfficer": "Mr. R. C. Joshi (Chief Manager)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmmy-mudra-kishore-tarun",
      "pmegp"
    ],
    "supportedAgencies": [
      "SIDBI",
      "MUDRA",
      "DFS"
    ],
    "lat": 30.3245,
    "lng": 78.0412,
    "statusVerified": true,
    "statusNote": "Priority desk for mountain entrepreneurs and hospitality micro-units.",
    "onlinePortalUrl": "https://pnbindia.in",
    "categories": [
      "General",
      "SC",
      "ST",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 49,
    "overdueBlocked": false
  },
  {
    "id": "sca-hp-hpscfdc",
    "name": "HP Scheduled Castes and ST Development Corporation",
    "nameHi": "हि.प्र. अनुसूचित जाति एवं जनजाति विकास निगम",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Himachal Pradesh",
    "district": "Solan",
    "city": "Solan",
    "address": "Himachal Bhawan, The Mall, Solan",
    "pincode": "173212",
    "contactPhone": "+91 1792 223 540",
    "email": "hpscst@hp.gov.in",
    "nodalOfficer": "Shri R. K. Dogra (Managing Director)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "nsfdc-mahila-samriddhi",
      "stand-up-india-scheme",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NSFDC",
      "MoSJE"
    ],
    "lat": 30.9045,
    "lng": 77.0967,
    "statusVerified": true,
    "statusNote": "Horticulture equipment, apple transport & wool craft concessional loans.",
    "onlinePortalUrl": "http://hpscstdc.hp.gov.in",
    "categories": [
      "SC",
      "ST"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 46,
    "overdueBlocked": false
  },
  {
    "id": "psb-hp-sbi-shimla",
    "name": "State Bank of India (SBI) - The Mall Branch, Shimla",
    "nameHi": "भारतीय स्टेट बैंक - द मॉल, शिमला",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Himachal Pradesh",
    "district": "Shimla",
    "city": "Shimla",
    "address": "The Mall, Near Scandal Point, Shimla",
    "pincode": "171001",
    "contactPhone": "+91 177 265 2400",
    "email": "sme.shimla@sbi.co.in",
    "nodalOfficer": "Mr. Vikas Thakur (Branch Head)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmmy-mudra-kishore-tarun",
      "pmegp"
    ],
    "supportedAgencies": [
      "SIDBI",
      "MUDRA"
    ],
    "lat": 31.1048,
    "lng": 77.1734,
    "statusVerified": true,
    "statusNote": "Tourism, handloom shawls and local agro services lending cell.",
    "onlinePortalUrl": "https://bank.sbi",
    "categories": [
      "General",
      "SC",
      "ST",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 48,
    "overdueBlocked": false
  },
  {
    "id": "sca-jk-jkscstobc",
    "name": "J&K SC, ST & Backward Classes Development Corporation Ltd.",
    "nameHi": "जम्मू और कश्मीर अनुसूचित जाति, जनजाति एवं पिछड़ा वर्ग विकास निगम",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Jammu and Kashmir",
    "district": "Jammu",
    "city": "Jammu",
    "address": "Romesh Market, Shastri Nagar, Jammu",
    "pincode": "180004",
    "contactPhone": "+91 191 243 0122",
    "email": "md-jkscstdc@jk.gov.in",
    "nodalOfficer": "Shri Mohammad Ashraf (Managing Director)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "nsfdc-mahila-samriddhi",
      "nbcfdc-general-term-loan",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NSFDC",
      "NBCFDC",
      "MoSJE"
    ],
    "lat": 32.7058,
    "lng": 74.8634,
    "statusVerified": true,
    "statusNote": "Carpet weaving, pashmina shawl, wood carving & saffron micro enterprise loans.",
    "onlinePortalUrl": "http://jkscstobc.jk.gov.in",
    "categories": [
      "SC",
      "ST",
      "OBC",
      "Minority"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 42,
    "overdueBlocked": false
  },
  {
    "id": "psb-jk-sbi-srinagar",
    "name": "State Bank of India (SBI) - Residency Road Commercial Branch, Srinagar",
    "nameHi": "भारतीय स्टेट बैंक - रेजीडेंसी रोड, श्रीनगर",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Jammu and Kashmir",
    "district": "Srinagar",
    "city": "Srinagar",
    "address": "Residency Road, Lal Chowk, Srinagar",
    "pincode": "190001",
    "contactPhone": "+91 194 247 1200",
    "email": "sme.srinagar@sbi.co.in",
    "nodalOfficer": "Mr. Altaf Hussain (Chief Manager)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmmy-mudra-kishore-tarun",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "SIDBI",
      "MUDRA"
    ],
    "lat": 34.0722,
    "lng": 74.8142,
    "statusVerified": true,
    "statusNote": "Artisan cluster financing under PM Vishwakarma and Mudra.",
    "onlinePortalUrl": "https://bank.sbi",
    "categories": [
      "Minority",
      "SC",
      "General",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 50,
    "overdueBlocked": false
  },
  {
    "id": "sca-ga-gscobc",
    "name": "Goa State SC and OBC Finance & Development Corporation Ltd.",
    "nameHi": "गोवा राज्य अनुसूचित जाति एवं अन्य पिछड़ा वर्ग वित्त एवं विकास निगम",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Goa",
    "district": "North Goa",
    "city": "Panaji",
    "address": "4th Floor, EDC House, Dr. Atmaram Borkar Road, Panaji",
    "pincode": "403001",
    "contactPhone": "+91 832 222 6422",
    "email": "md.gscobc@goa.gov.in",
    "nodalOfficer": "Shri P. N. Naik (Managing Director)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "nsfdc-mahila-samriddhi",
      "nbcfdc-general-term-loan",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NSFDC",
      "NBCFDC",
      "MoSJE"
    ],
    "lat": 15.4989,
    "lng": 73.8278,
    "statusVerified": true,
    "statusNote": "Coastal fisheries, food processing and rural tourism enterprise funding.",
    "onlinePortalUrl": "https://scobc.goa.gov.in",
    "categories": [
      "SC",
      "OBC",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 44,
    "overdueBlocked": false
  },
  {
    "id": "psb-ga-sbi-panaji",
    "name": "State Bank of India (SBI) - Dayanand Bandodkar Marg, Panaji",
    "nameHi": "भारतीय स्टेट बैंक - पणजी",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Goa",
    "district": "North Goa",
    "city": "Panaji",
    "address": "Dayanand Bandodkar Marg, Panaji",
    "pincode": "403001",
    "contactPhone": "+91 832 242 1100",
    "email": "sme.panaji@sbi.co.in",
    "nodalOfficer": "Smt. Maria Fernandes (Manager)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmmy-mudra-kishore-tarun",
      "cgtmse"
    ],
    "supportedAgencies": [
      "SIDBI",
      "MUDRA"
    ],
    "lat": 15.4956,
    "lng": 73.8212,
    "statusVerified": true,
    "statusNote": "Hospitality, water sports and small trading MSME desk.",
    "onlinePortalUrl": "https://bank.sbi",
    "categories": [
      "General",
      "SC",
      "ST",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 48,
    "overdueBlocked": false
  },
  {
    "id": "sca-ch-cscfdc",
    "name": "Chandigarh Scheduled Castes Financial & Development Corporation Ltd.",
    "nameHi": "चंडीगढ़ अनुसूचित जाति वित्तीय एवं विकास निगम",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Chandigarh",
    "district": "Chandigarh",
    "city": "Chandigarh",
    "address": "Additional Town Hall Building, Sector 17-C, Chandigarh",
    "pincode": "160017",
    "contactPhone": "+91 172 270 3311",
    "email": "cscfdc@chd.nic.in",
    "nodalOfficer": "Shri Harpreet Singh (General Manager)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "nsfdc-mahila-samriddhi",
      "stand-up-india-scheme",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NSFDC",
      "MoSJE"
    ],
    "lat": 30.7412,
    "lng": 76.7798,
    "statusVerified": true,
    "statusNote": "UT Chandigarh apex channelizing agency for urban slum & artisan self-employment.",
    "onlinePortalUrl": "http://chandigarh.gov.in",
    "categories": [
      "SC",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 46,
    "overdueBlocked": false
  },
  {
    "id": "psb-ch-sbi-sec17",
    "name": "State Bank of India (SBI) - Specialized SME Branch, Bank Square, Sector 17-B",
    "nameHi": "भारतीय स्टेट बैंक - बैंक स्क्वायर, सेक्टर 17, चंडीगढ़",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Chandigarh",
    "district": "Chandigarh",
    "city": "Chandigarh",
    "address": "Bank Square, Sector 17-B, Chandigarh",
    "pincode": "160017",
    "contactPhone": "+91 172 270 4500",
    "email": "sme.chandigarh@sbi.co.in",
    "nodalOfficer": "Mr. Sanjeev Vohra (Chief Manager)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmmy-mudra-kishore-tarun",
      "cgtmse",
      "pmegp"
    ],
    "supportedAgencies": [
      "SIDBI",
      "MUDRA",
      "MSME"
    ],
    "lat": 30.7389,
    "lng": 76.7845,
    "statusVerified": true,
    "statusNote": "Tri-city apex commercial credit window for manufacturing & services.",
    "onlinePortalUrl": "https://bank.sbi",
    "categories": [
      "General",
      "SC",
      "ST",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 56,
    "overdueBlocked": false
  },
  {
    "id": "sca-tg-tgscfdc-abids",
    "name": "Telangana SC Co-operative Development Corporation - Hyderabad District Office",
    "nameHi": "तेलंगाना अनुसूचित जाति सहकारी विकास निगम - हैदराबाद जिला कार्यालय",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Telangana",
    "district": "Hyderabad",
    "city": "Hyderabad",
    "address": "4th Floor, Collectorate Complex, Chirag Ali Lane, Abids, Hyderabad",
    "pincode": "500001",
    "contactPhone": "+91 40 2320 2855",
    "email": "ed-hyd@tssccdc.telangana.gov.in",
    "nodalOfficer": "Smt. K. Saritha (Executive Director)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "nsfdc-mahila-samriddhi",
      "nskfdc-swachhta-udyami"
    ],
    "supportedAgencies": [
      "NSFDC",
      "NSKFDC",
      "MoSJE"
    ],
    "lat": 17.3912,
    "lng": 78.4735,
    "statusVerified": true,
    "statusNote": "District-level concessional sanctioning center for Scheduled Caste entrepreneurs.",
    "onlinePortalUrl": "https://tssccdc.telangana.gov.in",
    "categories": [
      "SC",
      "SafaiKaramchari",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 48,
    "overdueBlocked": false
  },
  {
    "id": "sca-tg-tricor",
    "name": "Telangana Girijan Co-operative Finance Corp. (TRICOR) - Tribal Enterprise Apex Desk",
    "nameHi": "तेलंगाना गिरिंजन सहकारी वित्त निगम (ट्राइकोर) - मुख्यालय",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Telangana",
    "district": "Hyderabad",
    "city": "Hyderabad",
    "address": "DSS Bhavan, 1st Floor, Masab Tank, Hyderabad",
    "pincode": "500028",
    "contactPhone": "+91 40 2339 9672",
    "email": "md-tricor@telangana.gov.in",
    "nodalOfficer": "Dr. E. Naveen Nicholas (Managing Director)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "pm-vishwakarma",
      "stand-up-india-scheme"
    ],
    "supportedAgencies": [
      "NSTFDC",
      "MoSJE",
      "MoTA"
    ],
    "lat": 17.3986,
    "lng": 78.4526,
    "statusVerified": true,
    "statusNote": "Apex statutory channelizer for Scheduled Tribe micro-enterprises and agro-processing units.",
    "onlinePortalUrl": "https://tricor.telangana.gov.in",
    "categories": [
      "ST",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 52,
    "overdueBlocked": false
  },
  {
    "id": "sca-tg-tsmfc",
    "name": "Telangana State Minorities Finance Corporation (TSMFC) - Apex Nodal Centre",
    "nameHi": "तेलंगाना राज्य अल्पसंख्यक वित्त निगम - मुख्यालय",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Telangana",
    "district": "Hyderabad",
    "city": "Hyderabad",
    "address": "Haj House, 5th Floor, Opp. Public Gardens, Nampally, Hyderabad",
    "pincode": "500001",
    "contactPhone": "+91 40 2324 4501",
    "email": "vc-tsmfc@telangana.gov.in",
    "nodalOfficer": "Shri Mohd. Abdul Waheed (General Manager)",
    "supportedSchemes": [
      "nbcfdc-general-term-loan",
      "stand-up-india-scheme",
      "pmmy-mudra-shishu"
    ],
    "supportedAgencies": [
      "NMDFC",
      "MoSJE"
    ],
    "lat": 17.3948,
    "lng": 78.4682,
    "statusVerified": true,
    "statusNote": "Concessional loans, transport vehicle subsidies, and artisan finance for minorities.",
    "onlinePortalUrl": "https://tsmfc.telangana.gov.in",
    "categories": [
      "Minority",
      "Women",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 44,
    "overdueBlocked": false
  },
  {
    "id": "sca-tg-tvcc-pwd",
    "name": "Telangana Vikalangula Co-operative Corporation (TVCC) - Divyangjan Enterprise Hub",
    "nameHi": "तेलंगाना दिव्यांग सहकारी निगम - मुख्य कार्यालय",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Telangana",
    "district": "Hyderabad",
    "city": "Hyderabad",
    "address": "Vikalangula Bhavan, Malakpet Gunj, Malakpet, Hyderabad",
    "pincode": "500036",
    "contactPhone": "+91 40 2455 3110",
    "email": "ed-tvcc@telangana.gov.in",
    "nodalOfficer": "Smt. P. Vanaja (Deputy Director - Credit)",
    "supportedSchemes": [
      "nhfdc-divyangjan-term",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NHFDC",
      "NDFDC",
      "MoSJE"
    ],
    "lat": 17.3752,
    "lng": 78.5021,
    "statusVerified": true,
    "statusNote": "Dedicated apex center for assistive technology loans, motorized tricycle grants, and PwD business setup.",
    "onlinePortalUrl": "https://wdsc.telangana.gov.in",
    "categories": [
      "Divyangjan",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 39,
    "overdueBlocked": false
  },
  {
    "id": "sca-tg-safaikaramchari",
    "name": "Telangana State Safai Karamcharis & Sanitation Workers Credit Cell",
    "nameHi": "तेलंगाना सफाई कर्मचारी एवं स्वच्छता कार्यकर्ता वित्त प्रकोष्ठ",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Telangana",
    "district": "Hyderabad",
    "city": "Hyderabad",
    "address": "Directorate of Municipal Administration, AC Guards, Masab Tank, Hyderabad",
    "pincode": "500004",
    "contactPhone": "+91 40 2330 1888",
    "email": "sanitation-credit@telangana.gov.in",
    "nodalOfficer": "Shri M. Ramesh (Nodal Officer - Rehabilitation)",
    "supportedSchemes": [
      "nskfdc-swachhta-udyami",
      "nskfdc-sanitation-mechanization"
    ],
    "supportedAgencies": [
      "NSKFDC",
      "MoSJE"
    ],
    "lat": 17.4012,
    "lng": 78.4554,
    "statusVerified": true,
    "statusNote": "Sanitation enterprise loans, desludging vehicle financing, and waste management grants.",
    "onlinePortalUrl": "https://cdma.cgg.gov.in",
    "categories": [
      "SafaiKaramchari",
      "SC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 42,
    "overdueBlocked": false
  },
  {
    "id": "sca-tg-women-somajiguda",
    "name": "Telangana Women's Cooperative Finance Corporation Ltd. (Mahila Nidhi)",
    "nameHi": "तेलंगाना महिला सहकारी वित्त निगम (महिला निधि)",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Telangana",
    "district": "Hyderabad",
    "city": "Hyderabad",
    "address": "Parishrama Bhavan, 4th Floor, Basheerbagh / Somajiguda, Hyderabad",
    "pincode": "500004",
    "contactPhone": "+91 40 2323 1555",
    "email": "streenidhi@telangana.gov.in",
    "nodalOfficer": "Smt. G. Sumathi (Chief General Manager)",
    "supportedSchemes": [
      "nbcfdc-new-swarnima",
      "nsfdc-mahila-samriddhi",
      "stand-up-india-scheme"
    ],
    "supportedAgencies": [
      "MoSJE",
      "NBCFDC",
      "SERP"
    ],
    "lat": 17.4025,
    "lng": 78.4746,
    "statusVerified": true,
    "statusNote": "Fast-track micro-credit and working capital loans for women self-help group entrepreneurs.",
    "onlinePortalUrl": "https://streenidhi.telangana.gov.in",
    "categories": [
      "Women",
      "OBC",
      "SC",
      "ST"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 55,
    "overdueBlocked": false
  },
  {
    "id": "sca-tg-tgobcfdc-khairatabad",
    "name": "Telangana Backward Classes Co-operative Finance Corp. - Regional Operations",
    "nameHi": "तेलंगाना पिछड़ा वर्ग सहकारी वित्त निगम - क्षेत्रीय कार्यालय",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Telangana",
    "district": "Hyderabad",
    "city": "Hyderabad",
    "address": "Samkshema Bhavan, 3rd Floor, Masab Tank / Khairatabad, Hyderabad",
    "pincode": "500028",
    "contactPhone": "+91 40 2337 4522",
    "email": "gm-credit@tgbcfc.cgg.gov.in",
    "nodalOfficer": "Shri V. Srinivas Goud (General Manager)",
    "supportedSchemes": [
      "nbcfdc-general-term-loan",
      "nbcfdc-new-swarnima",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NBCFDC",
      "MoSJE"
    ],
    "lat": 17.3995,
    "lng": 78.4518,
    "statusVerified": true,
    "statusNote": "Subsidized capital loans for backward class traditional artisans, trades, and micro-enterprises.",
    "onlinePortalUrl": "https://tgbcfc.cgg.gov.in",
    "categories": [
      "OBC",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 50,
    "overdueBlocked": false
  },
  {
    "id": "sca-tg-tsic-sanathnagar",
    "name": "Telangana State Industrial Infrastructure Corp. (TGIIC) - MSME Facilitation Cell",
    "nameHi": "तेलंगाना राज्य औद्योगिक अवसंरचना निगम - एमएसएमई सेल",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Telangana",
    "district": "Hyderabad",
    "city": "Hyderabad",
    "address": "Parisrama Bhavan, Fateh Maidan Road, Basheerbagh, Hyderabad",
    "pincode": "500004",
    "contactPhone": "+91 40 2323 7380",
    "email": "msme@tgiic.telangana.gov.in",
    "nodalOfficer": "Shri K. Prabhakar (Zonal Manager)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmmy-mudra-kishore-tarun"
    ],
    "supportedAgencies": [
      "MoSJE",
      "MSME"
    ],
    "lat": 17.4031,
    "lng": 78.4751,
    "statusVerified": true,
    "statusNote": "Industrial land allocation, shed allotment, and capital subsidy nodal facilitation for SC/ST units.",
    "onlinePortalUrl": "https://tgiic.telangana.gov.in",
    "categories": [
      "SC",
      "ST",
      "OBC",
      "Women",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 46,
    "overdueBlocked": false
  },
  {
    "id": "rrb-tg-tgb-charminar",
    "name": "Telangana Grameena Bank (TGB) - Charminar Old City Priority Lending Branch",
    "nameHi": "तेलंगाना ग्रामीण बैंक - चारमीनार शाखा",
    "typeName": "Regional Rural Bank (RRB)",
    "type": "RRB",
    "state": "Telangana",
    "district": "Hyderabad",
    "city": "Hyderabad",
    "address": "Door No. 22-7-269, Near Purani Haveli, Charminar, Hyderabad",
    "pincode": "500002",
    "contactPhone": "+91 40 2452 7811",
    "email": "bm.charminar@tgbhyd.in",
    "nodalOfficer": "Shri Syed Farooq Ahmed (Chief Branch Manager)",
    "supportedSchemes": [
      "pmmy-mudra-shishu",
      "pm-vishwakarma",
      "nbcfdc-general-term-loan"
    ],
    "supportedAgencies": [
      "NABARD",
      "NBCFDC",
      "MoSJE"
    ],
    "lat": 17.3616,
    "lng": 78.4747,
    "statusVerified": true,
    "statusNote": "Micro-credit for Old City artisans, pearl traders, lac bangle makers, and zardozi units.",
    "onlinePortalUrl": "https://telanganagrameenabank.org",
    "categories": [
      "SC",
      "ST",
      "OBC",
      "Minority"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 54,
    "overdueBlocked": false
  },
  {
    "id": "rrb-tg-tgb-secunderabad",
    "name": "Telangana Grameena Bank (TGB) - Secunderabad MG Road Branch",
    "nameHi": "तेलंगाना ग्रामीण बैंक - सिकंदराबाद शाखा",
    "typeName": "Regional Rural Bank (RRB)",
    "type": "RRB",
    "state": "Telangana",
    "district": "Hyderabad",
    "city": "Secunderabad",
    "address": "120/A MG Road, Near Ranigunj Cross Road, Secunderabad",
    "pincode": "500003",
    "contactPhone": "+91 40 2771 4980",
    "email": "bm.secunderabad@tgbhyd.in",
    "nodalOfficer": "Smt. M. Anuradha (Senior Branch Manager)",
    "supportedSchemes": [
      "pmmy-mudra-kishore-tarun",
      "pm-svanidhi-scheme",
      "nsfdc-term-loan"
    ],
    "supportedAgencies": [
      "NABARD",
      "MoSJE"
    ],
    "lat": 17.4399,
    "lng": 78.4983,
    "statusVerified": true,
    "statusNote": "Retail trade, transport operators, and small vendor credit sanction desk.",
    "onlinePortalUrl": "https://telanganagrameenabank.org",
    "categories": [
      "SC",
      "ST",
      "OBC",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 49,
    "overdueBlocked": false
  },
  {
    "id": "rrb-tg-apgvb-warangal",
    "name": "Andhra Pradesh Grameena Vikas Bank (APGVB) - Head Office & Regional Credit Hub",
    "nameHi": "आंध्र प्रदेश ग्रामीण विकास बैंक (एपीजीवीबी) - प्रधान कार्यालय, वारंगल",
    "typeName": "Regional Rural Bank (RRB)",
    "type": "RRB",
    "state": "Telangana",
    "district": "Warangal",
    "city": "Warangal",
    "address": "H.No. 2-5-8/1, Near Ambedkar Statue, Nakkalagutta, Hanamkonda, Warangal",
    "pincode": "506001",
    "contactPhone": "+91 870 257 7760",
    "email": "priority@apgvbank.in",
    "nodalOfficer": "Shri K. Sateesh Kumar (General Manager - Credit)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "nbcfdc-general-term-loan",
      "pmmy-mudra-kishore-tarun"
    ],
    "supportedAgencies": [
      "NABARD",
      "NSFDC",
      "NBCFDC"
    ],
    "lat": 17.9784,
    "lng": 79.5941,
    "statusVerified": true,
    "statusNote": "Northern Telangana flagship regional rural credit provider across 8 districts.",
    "onlinePortalUrl": "https://apgvbank.in",
    "categories": [
      "SC",
      "ST",
      "OBC",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 51,
    "overdueBlocked": false
  },
  {
    "id": "rrb-tg-apgvb-hyderabad",
    "name": "Andhra Pradesh Grameena Vikas Bank (APGVB) - Capital Liaison & Social Lending Desk",
    "nameHi": "आंध्र प्रदेश ग्रामीण विकास बैंक - हैदराबाद संपर्क शाखा",
    "typeName": "Regional Rural Bank (RRB)",
    "type": "RRB",
    "state": "Telangana",
    "district": "Hyderabad",
    "city": "Hyderabad",
    "address": "Street No. 3, Himayatnagar, Hyderabad",
    "pincode": "500029",
    "contactPhone": "+91 40 2766 8452",
    "email": "hyd.liaison@apgvbank.in",
    "nodalOfficer": "Shri P. Venkataiah (Deputy General Manager)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmmy-mudra-shishu",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "NABARD",
      "MoSJE"
    ],
    "lat": 17.4042,
    "lng": 78.4891,
    "statusVerified": true,
    "statusNote": "State capital coordinating branch for concessional government guarantee schemes.",
    "onlinePortalUrl": "https://apgvbank.in",
    "categories": [
      "SC",
      "ST",
      "OBC",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 47,
    "overdueBlocked": false
  },
  {
    "id": "rrb-tg-tgb-nizamabad",
    "name": "Telangana Grameena Bank (TGB) - North Telangana Zonal Credit Desk",
    "nameHi": "तेलंगाना ग्रामीण बैंक - निजामाबाद आंचलिक कार्यालय",
    "typeName": "Regional Rural Bank (RRB)",
    "type": "RRB",
    "state": "Telangana",
    "district": "Nizamabad",
    "city": "Nizamabad",
    "address": "Khaleelwadi, Subhash Nagar, Nizamabad",
    "pincode": "503001",
    "contactPhone": "+91 8462 224 810",
    "email": "zm.nizamabad@tgbhyd.in",
    "nodalOfficer": "Shri T. Lingamurthy (Zonal Manager)",
    "supportedSchemes": [
      "pm-vishwakarma",
      "nbcfdc-general-term-loan",
      "nsfdc-term-loan"
    ],
    "supportedAgencies": [
      "NABARD",
      "MoSJE"
    ],
    "lat": 18.6725,
    "lng": 78.0941,
    "statusVerified": true,
    "statusNote": "Turmeric processing, beedi workers alternative employment, and agro-credit.",
    "onlinePortalUrl": "https://telanganagrameenabank.org",
    "categories": [
      "SC",
      "ST",
      "OBC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 45,
    "overdueBlocked": false
  },
  {
    "id": "psb-tg-sbi-banjara",
    "name": "State Bank of India (SBI) - Specialized SME Credit Center (SMECCC) Banjara Hills",
    "nameHi": "भारतीय स्टेट बैंक (एसबीआई) - एसएमई ऋण केंद्र, बंजारा हिल्स",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Telangana",
    "district": "Hyderabad",
    "city": "Hyderabad",
    "address": "Road No. 12, NBT Nagar, Banjara Hills, Hyderabad",
    "pincode": "500034",
    "contactPhone": "+91 40 2338 5210",
    "email": "smeccc.banjara@sbi.co.in",
    "nodalOfficer": "Shri N. Sreenivasa Rao (Assistant General Manager)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmmy-mudra-kishore-tarun",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "MoSJE",
      "SIDBI",
      "MoF"
    ],
    "lat": 17.4156,
    "lng": 78.4354,
    "statusVerified": true,
    "statusNote": "Dedicated high-capacity SME appraisal and sanction hub for tech, healthcare, and manufacturing start-ups.",
    "onlinePortalUrl": "https://bank.sbi",
    "categories": [
      "SC",
      "ST",
      "OBC",
      "Women",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 56,
    "overdueBlocked": false
  },
  {
    "id": "psb-tg-canara-abids",
    "name": "Canara Bank - Specialized MSME & Priority Sector Center Abids",
    "nameHi": "केनरा बैंक - एमएसएमई एवं प्राथमिकता क्षेत्र केंद्र, आबिड्स",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Telangana",
    "district": "Hyderabad",
    "city": "Hyderabad",
    "address": "5-9-234, M.G. Road, Abids, Hyderabad",
    "pincode": "500001",
    "contactPhone": "+91 40 2343 8622",
    "email": "cb0248@canarabank.com",
    "nodalOfficer": "Smt. B. Padmavathi (Divisional Manager)",
    "supportedSchemes": [
      "pm-vishwakarma",
      "stand-up-india-scheme",
      "pmmy-mudra-shishu"
    ],
    "supportedAgencies": [
      "MoSJE",
      "MoMSME"
    ],
    "lat": 17.3897,
    "lng": 78.4764,
    "statusVerified": true,
    "statusNote": "Specialized priority sector desk processing PM Vishwakarma and Stand-Up India files.",
    "onlinePortalUrl": "https://canarabank.com",
    "categories": [
      "SC",
      "ST",
      "OBC",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 49,
    "overdueBlocked": false
  },
  {
    "id": "psb-tg-union-saifabad",
    "name": "Union Bank of India - Nodal Social Inclusion & Priority Lending Center",
    "nameHi": "यूनियन बैंक ऑफ इंडिया - सामाजिक समावेशन एवं प्राथमिकता ऋण केंद्र",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Telangana",
    "district": "Hyderabad",
    "city": "Hyderabad",
    "address": "Andhra Bank Building, 5-9-11, Dr. Pattabhi Bhavan, Saifabad, Hyderabad",
    "pincode": "500004",
    "contactPhone": "+91 40 2346 8800",
    "email": "fgmo.hyderabad@unionbankofindia.bank",
    "nodalOfficer": "Shri G. V. Subrahmanyam (Field General Manager)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "nbcfdc-general-term-loan",
      "stand-up-india-scheme"
    ],
    "supportedAgencies": [
      "MoSJE",
      "NSFDC",
      "NBCFDC"
    ],
    "lat": 17.4055,
    "lng": 78.4688,
    "statusVerified": true,
    "statusNote": "Apex zonal desk for unified social justice corporation refinancing in Telangana.",
    "onlinePortalUrl": "https://unionbankofindia.co.in",
    "categories": [
      "SC",
      "ST",
      "OBC",
      "Divyangjan",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 53,
    "overdueBlocked": false
  },
  {
    "id": "psb-tg-bob-surabhi",
    "name": "Bank of Baroda - Hyderabad Zonal MSME Credit Hub",
    "nameHi": "बैंक ऑफ बड़ौदा - हैदराबाद आंचलिक एमएसएमई केंद्र",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Telangana",
    "district": "Hyderabad",
    "city": "Hyderabad",
    "address": "Surabhi Arcade, 3rd Floor, Bank Street, Koti, Hyderabad",
    "pincode": "500095",
    "contactPhone": "+91 40 2475 9931",
    "email": "msme.hyderabad@bankofbaroda.com",
    "nodalOfficer": "Shri R. Anjaneyulu (Chief Manager)",
    "supportedSchemes": [
      "pmmy-mudra-kishore-tarun",
      "pm-svanidhi-scheme",
      "stand-up-india-scheme"
    ],
    "supportedAgencies": [
      "MoSJE",
      "MoF"
    ],
    "lat": 17.3862,
    "lng": 78.4831,
    "statusVerified": true,
    "statusNote": "Central commercial district hub dedicated to fast-tracked micro-enterprise sanctions.",
    "onlinePortalUrl": "https://bankofbaroda.in",
    "categories": [
      "SC",
      "ST",
      "OBC",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 47,
    "overdueBlocked": false
  },
  {
    "id": "psb-tg-pnb-himayatnagar",
    "name": "Punjab National Bank (PNB) - Hyderabad Circle Office & Marginalized Enterprise Desk",
    "nameHi": "पंजाब नेशनल बैंक (पीएनबी) - मंडल कार्यालय, हिमायतनगर",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Telangana",
    "district": "Hyderabad",
    "city": "Hyderabad",
    "address": "PNB House, 3-6-289, Himayatnagar, Hyderabad",
    "pincode": "500029",
    "contactPhone": "+91 40 2322 0451",
    "email": "cohyd@pnb.co.in",
    "nodalOfficer": "Shri A. K. Sharma (Circle Head)",
    "supportedSchemes": [
      "pm-vishwakarma",
      "stand-up-india-scheme",
      "nsfdc-mahila-samriddhi"
    ],
    "supportedAgencies": [
      "MoSJE",
      "NSFDC"
    ],
    "lat": 17.4019,
    "lng": 78.4883,
    "statusVerified": true,
    "statusNote": "Fast-track processing for SC/ST and women entrepreneurs under Stand-Up India.",
    "onlinePortalUrl": "https://pnbindia.in",
    "categories": [
      "SC",
      "ST",
      "OBC",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 52,
    "overdueBlocked": false
  },
  {
    "id": "psb-tg-iob-basheerbagh",
    "name": "Indian Overseas Bank (IOB) - Regional Priority Lending Desk",
    "nameHi": "इंडियन ओवरसीज बैंक - क्षेत्रीय प्राथमिकता ऋण केंद्र",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Telangana",
    "district": "Hyderabad",
    "city": "Hyderabad",
    "address": "7-1-618/A, Mahesh Nagar, Ameerpet / Basheerbagh, Hyderabad",
    "pincode": "500029",
    "contactPhone": "+91 40 2323 4811",
    "email": "hyderabadro@iobnet.co.in",
    "nodalOfficer": "Smt. C. Jayasree (Senior Regional Manager)",
    "supportedSchemes": [
      "pmmy-mudra-shishu",
      "nhfdc-divyangjan-term",
      "pm-svanidhi-scheme"
    ],
    "supportedAgencies": [
      "MoSJE",
      "NHFDC"
    ],
    "lat": 17.4374,
    "lng": 78.4482,
    "statusVerified": true,
    "statusNote": "Street vendor micro-loans, artisan working capital, and Divyangjan business loans.",
    "onlinePortalUrl": "https://iob.in",
    "categories": [
      "SC",
      "ST",
      "OBC",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 44,
    "overdueBlocked": false
  },
  {
    "id": "psb-tg-indian-lakdikapul",
    "name": "Indian Bank - Zonal MSME Development Center",
    "nameHi": "इंडियन बैंक - जोनल एमएसएमई विकास केंद्र",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Telangana",
    "district": "Hyderabad",
    "city": "Hyderabad",
    "address": "5-9-161, Liberty Plaza, Himayatnagar / Basheerbagh, Hyderabad",
    "pincode": "500029",
    "contactPhone": "+91 40 2322 1762",
    "email": "zohyderabad@indianbank.co.in",
    "nodalOfficer": "Shri M. Venkataramana (Zonal Manager)",
    "supportedSchemes": [
      "pm-vishwakarma",
      "nbcfdc-general-term-loan",
      "stand-up-india-scheme"
    ],
    "supportedAgencies": [
      "MoSJE",
      "NBCFDC"
    ],
    "lat": 17.4045,
    "lng": 78.4812,
    "statusVerified": true,
    "statusNote": "Artisan tool-kit finance and backward class enterprise sanction unit.",
    "onlinePortalUrl": "https://indianbank.in",
    "categories": [
      "SC",
      "ST",
      "OBC",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 50,
    "overdueBlocked": false
  },
  {
    "id": "psb-tg-ubi-warangal",
    "name": "Union Bank of India - Warangal Rural & MSME Hub",
    "nameHi": "यूनियन बैंक ऑफ इंडिया - वारंगल एमएसएमई केंद्र",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Telangana",
    "district": "Warangal",
    "city": "Warangal",
    "address": "H.No. 8-11-89, J.P.N. Road, Mandi Bazar, Warangal",
    "pincode": "506002",
    "contactPhone": "+91 870 242 5611",
    "email": "ro.warangal@unionbankofindia.bank",
    "nodalOfficer": "Shri K. Sudhakar (Regional Manager)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "pm-vishwakarma",
      "pmmy-mudra-kishore-tarun"
    ],
    "supportedAgencies": [
      "MoSJE",
      "NSFDC"
    ],
    "lat": 17.9689,
    "lng": 79.6012,
    "statusVerified": true,
    "statusNote": "Handloom weaver, brass artisan, and rural micro-enterprise lending.",
    "onlinePortalUrl": "https://unionbankofindia.co.in",
    "categories": [
      "SC",
      "ST",
      "OBC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 48,
    "overdueBlocked": false
  },
  {
    "id": "mfi-tg-asmitha-himayatnagar",
    "name": "Asmitha Microfin Ltd. - Central Telangana Operations Hub",
    "nameHi": "अस्मिता माइक्रोफिन लिमिटेड - केंद्रीय परिचालन कार्यालय",
    "typeName": "NBFC-MFI (Microfinance)",
    "type": "NBFC-MFI",
    "state": "Telangana",
    "district": "Hyderabad",
    "city": "Hyderabad",
    "address": "Plot 14, Gagan Mahal Road, Domalguda, Himayatnagar, Hyderabad",
    "pincode": "500029",
    "contactPhone": "+91 40 2767 8990",
    "email": "info@asmithamicrofin.com",
    "nodalOfficer": "Smt. S. Aruna (State Operations Head)",
    "supportedSchemes": [
      "nbcfdc-micro-credit",
      "nsfdc-mahila-samriddhi",
      "pmmy-mudra-shishu"
    ],
    "supportedAgencies": [
      "MoSJE",
      "NBCFDC",
      "NSFDC"
    ],
    "lat": 17.4068,
    "lng": 78.4905,
    "statusVerified": true,
    "statusNote": "Direct doorstep micro-loans for women joint-liability groups and small vendors.",
    "onlinePortalUrl": "https://asmithamicrofin.com",
    "categories": [
      "Women",
      "OBC",
      "SC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 46,
    "overdueBlocked": false
  },
  {
    "id": "mfi-tg-muthoot-dilsukhnagar",
    "name": "Muthoot Microfin Ltd. - East Hyderabad Microcredit Hub",
    "nameHi": "मुथूट माइक्रोफिन - दिलसुखनगर शाखा",
    "typeName": "NBFC-MFI (Microfinance)",
    "type": "NBFC-MFI",
    "state": "Telangana",
    "district": "Hyderabad",
    "city": "Hyderabad",
    "address": "Pillar No. 1530, Main Road, Dilsukhnagar, Hyderabad",
    "pincode": "500060",
    "contactPhone": "+91 40 2404 1288",
    "email": "hyd.dilsukhnagar@muthootmicrofin.com",
    "nodalOfficer": "Shri P. Rajesh (Branch Credit Manager)",
    "supportedSchemes": [
      "nbcfdc-micro-credit",
      "pmmy-mudra-shishu",
      "nsfdc-term-loan"
    ],
    "supportedAgencies": [
      "MoSJE",
      "NBCFDC"
    ],
    "lat": 17.3688,
    "lng": 78.5247,
    "statusVerified": true,
    "statusNote": "Quick collateral-free enterprise loans for women petty traders and tailors.",
    "onlinePortalUrl": "https://muthootmicrofin.com",
    "categories": [
      "Women",
      "SC",
      "OBC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 48,
    "overdueBlocked": false
  },
  {
    "id": "mfi-tg-share-kukatpally",
    "name": "Share Microfin Ltd. - Cyberabad West Nodal Branch",
    "nameHi": "शेयर माइक्रोफिन लिमिटेड - कुकटपल्ली शाखा",
    "typeName": "NBFC-MFI (Microfinance)",
    "type": "NBFC-MFI",
    "state": "Telangana",
    "district": "Medchal-Malkajgiri",
    "city": "Hyderabad",
    "address": "Plot 42, Beside Metro Station, KPHB Colony, Kukatpally, Hyderabad",
    "pincode": "500072",
    "contactPhone": "+91 40 2315 6701",
    "email": "kphb@sharemicrofin.com",
    "nodalOfficer": "Smt. K. Lalitha (Area Manager)",
    "supportedSchemes": [
      "nsfdc-mahila-samriddhi",
      "pmmy-mudra-shishu"
    ],
    "supportedAgencies": [
      "MoSJE",
      "NSFDC"
    ],
    "lat": 17.4934,
    "lng": 78.3982,
    "statusVerified": true,
    "statusNote": "Serving marginalized self-employed women and peri-urban micro-entrepreneurs.",
    "onlinePortalUrl": "https://sharemicrofin.com",
    "categories": [
      "Women",
      "SC",
      "ST",
      "OBC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 43,
    "overdueBlocked": false
  },
  {
    "id": "mfi-tg-annapurna-karimnagar",
    "name": "Annapurna Finance - North Telangana Inclusive Finance Branch",
    "nameHi": "अन्नपूर्णा फाइनेंस - करीमनगर शाखा",
    "typeName": "NBFC-MFI (Microfinance)",
    "type": "NBFC-MFI",
    "state": "Telangana",
    "district": "Karimnagar",
    "city": "Karimnagar",
    "address": "3-1-314, Near Collectorate Complex, Christian Colony, Karimnagar",
    "pincode": "505001",
    "contactPhone": "+91 878 223 9100",
    "email": "karimnagar@annapurnafinance.in",
    "nodalOfficer": "Shri D. Srinivas (Branch Head)",
    "supportedSchemes": [
      "nbcfdc-micro-credit",
      "pmmy-mudra-shishu",
      "nsfdc-term-loan"
    ],
    "supportedAgencies": [
      "MoSJE",
      "NBCFDC"
    ],
    "lat": 18.4386,
    "lng": 79.1288,
    "statusVerified": true,
    "statusNote": "Silver filigree artisans, handloom weavers, and rural women dairy enterprise credit.",
    "onlinePortalUrl": "https://annapurnafinance.in",
    "categories": [
      "Women",
      "SC",
      "ST",
      "OBC"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 50,
    "overdueBlocked": false
  },
  {
    "id": "sca-delhi-dsfdc-karkardooma",
    "name": "Delhi SC/ST/OBC Financial Corp (DSFDC) - East Delhi Zonal Desk",
    "nameHi": "दिल्ली एससी/एसटी/ओबीसी वित्त निगम - पूर्वी दिल्ली आंचलिक डेस्क",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Delhi",
    "district": "East",
    "city": "Delhi",
    "address": "Institutional Area, Vikas Marg Extension, Karkardooma, Delhi",
    "pincode": "110092",
    "contactPhone": "+91 11 2237 8109",
    "email": "eastdesk-dsfdc@delhi.gov.in",
    "nodalOfficer": "Shri O. P. Gautam (Assistant General Manager)",
    "supportedSchemes": [
      "nsfdc-term-loan",
      "nsfdc-mahila-samriddhi",
      "nskfdc-swachhta-udyami"
    ],
    "supportedAgencies": [
      "NSFDC",
      "NSKFDC",
      "MoSJE"
    ],
    "lat": 28.6534,
    "lng": 77.3012,
    "statusVerified": true,
    "statusNote": "Dedicated application receipt and appraisal desk for trans-Yamuna entrepreneurs.",
    "onlinePortalUrl": "https://dsfdc.delhi.gov.in",
    "categories": [
      "SC",
      "ST",
      "OBC",
      "Minority",
      "SafaiKaramchari"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 51,
    "overdueBlocked": false
  },
  {
    "id": "sca-delhi-dsfdc-saket",
    "name": "Delhi SC/ST/OBC Financial Corp (DSFDC) - South Delhi Zonal Desk",
    "nameHi": "दिल्ली एससी/एसटी/ओबीसी वित्त निगम - दक्षिण दिल्ली डेस्क",
    "typeName": "State Channelizing Agency (SCA)",
    "type": "SCA",
    "state": "Delhi",
    "district": "South",
    "city": "New Delhi",
    "address": "District Centre, Sector 6, Pushp Vihar / Saket, New Delhi",
    "pincode": "110017",
    "contactPhone": "+91 11 2956 3411",
    "email": "southdesk-dsfdc@delhi.gov.in",
    "nodalOfficer": "Smt. Sunita Rani (Deputy Manager)",
    "supportedSchemes": [
      "nhfdc-divyangjan-term",
      "nbcfdc-general-term-loan",
      "nsfdc-term-loan"
    ],
    "supportedAgencies": [
      "NHFDC",
      "NBCFDC",
      "NSFDC",
      "MoSJE"
    ],
    "lat": 28.5245,
    "lng": 77.2189,
    "statusVerified": true,
    "statusNote": "Specialized service desk for Divyangjan and women applicants in South & South-East Delhi.",
    "onlinePortalUrl": "https://dsfdc.delhi.gov.in",
    "categories": [
      "SC",
      "ST",
      "OBC",
      "Divyangjan",
      "Women"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 44,
    "overdueBlocked": false
  },
  {
    "id": "psb-delhi-pnb-narela",
    "name": "Punjab National Bank (PNB) - Specialized MSME Branch, Narela Industrial Complex",
    "nameHi": "पंजाब नेशनल बैंक - नरेला औद्योगिक क्षेत्र शाखा",
    "typeName": "Public Sector Bank (PSB)",
    "type": "PSB",
    "state": "Delhi",
    "district": "North",
    "city": "Delhi",
    "address": "DSIIDC Industrial Complex, Main Road, Narela, Delhi",
    "pincode": "110040",
    "contactPhone": "+91 11 2778 1902",
    "email": "bo3481@pnb.co.in",
    "nodalOfficer": "Shri Vivek Saxena (Senior Branch Manager)",
    "supportedSchemes": [
      "stand-up-india-scheme",
      "pmmy-mudra-kishore-tarun",
      "pm-vishwakarma"
    ],
    "supportedAgencies": [
      "MoSJE",
      "SIDBI",
      "MoF"
    ],
    "lat": 28.8524,
    "lng": 77.0912,
    "statusVerified": true,
    "statusNote": "Heavy priority MSME lending center for factory setup, machinery leasing, and rural outskirts.",
    "onlinePortalUrl": "https://pnbindia.in",
    "categories": [
      "SC",
      "ST",
      "OBC",
      "General"
    ],
    "status": "AVAILABLE",
    "fundUtilization": 57,
    "overdueBlocked": false
  }
];

export const DEMO_PARTNERS: ChannelPartner[] = (saarthiDemoData.partners || []).map((p: any) => ({
  id: p.id,
  name: p.name,
  nameHi: p.nameHi,
  typeName: p.type === 'SCA'
    ? 'State Channelizing Agency (Demo)'
    : p.type === 'PSB'
    ? 'Public Sector Bank (Demo)'
    : p.type === 'RRB'
    ? 'Regional Rural Bank (Demo)'
    : 'NBFC-MFI (Demo)',
  type: p.type as any,
  state: p.state,
  district: p.district || '',
  city: p.district || p.state,
  address: p.address,
  pincode: '302001',
  contactPhone: '+91 1800-DEMO-2026',
  email: `nodal.${p.id}@demo-fictional.gov.in`,
  nodalOfficer: p.nameHi ? `${p.name} Nodal Desk` : 'Fictional Demonstration Desk',
  supportedSchemes: p.schemeIds || [],
  schemeIds: p.schemeIds || [],
  supportedAgencies: ['SAARTHI Demo'],
  lat: p.lat,
  lng: p.lng,
  statusVerified: false,
  statusNote: 'Fictional demonstration record. Not a real sanctioning office.',
  isDemo: true,
  dataset: 'demo' as const,
  status: p.status,
  fundUtilization: p.fundUtilization,
  overdueBlocked: p.overdueBlocked,
  statusUpdatedAt: p.statusUpdatedAt,
  categories: p.categories && p.categories.length > 0 ? p.categories : ['SC', 'ST', 'OBC', 'GENERAL', 'EBC', 'DNT', 'SafaiKaramchari'],
}));

export const ALL_PARTNERS: ChannelPartner[] = [
  ...CHANNEL_PARTNERS.map(p => ({
    ...p,
    isDemo: false,
    dataset: 'official' as const,
    schemeIds: p.supportedSchemes,
    status: (p.status || 'AVAILABLE') as 'AVAILABLE' | 'PAUSED' | 'UNKNOWN',
    fundUtilization: p.fundUtilization ?? 45,
    overdueBlocked: p.overdueBlocked ?? false,
    categories: (p.categories && p.categories.length > 0) ? p.categories : ['SC', 'ST', 'OBC', 'GENERAL', 'EBC', 'DNT', 'SafaiKaramchari']
  })),
  ...DEMO_PARTNERS
];
