/**
 * Complete Dataset of Republic of India: 28 States and 8 Union Territories
 * with official Administrative Districts and Comprehensive Cities / Sub-Towns.
 * Used for dynamic state-to-city and state-to-district auto-population across SahayAI.
 */

export const ALL_INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal'
] as const;

export const ALL_UNION_TERRITORIES = [
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry'
] as const;

export const ALL_STATES_AND_UTS = [
  ...ALL_INDIAN_STATES,
  ...ALL_UNION_TERRITORIES
] as const;

export type IndianStateName = typeof ALL_STATES_AND_UTS[number];

/**
 * Mapping of each State / UT to its primary commercial cities, industrial clusters, and sub-towns.
 */
export const INDIAN_STATE_CITIES: Record<string, string[]> = {
  'Delhi': [
    'New Delhi',
    'Central Delhi',
    'Connaught Place',
    'Karol Bagh',
    'Chandni Chowk',
    'Rohini',
    'Dwarka',
    'Saket',
    'Vasant Kunj',
    'Lajpat Nagar',
    'Hauz Khas',
    'Janakpuri',
    'Pitampura',
    'Shahdara',
    'Mayur Vihar',
    'Okhla Industrial Area',
    'Narela',
    'Najafgarh',
    'Mehrauli',
    'Paschim Vihar',
    'Patel Nagar',
    'Model Town',
    'Civil Lines',
    'Daryaganj',
    'Paharganj',
    'Greater Kailash',
    'Kalkaji',
    'Sarita Vihar',
    'Preet Vihar',
    'Laxmi Nagar',
    'Badarpur',
    'Alipur',
    'Bawana',
    'Mundka',
    'Kotla Mubarakpur',
    'Kondli',
    'Seelampur',
    'Timarpur',
    'Ashok Vihar',
    'Mangolpuri',
    'Sultanpuri',
    'Uttam Nagar',
    'Delhi Cantt',
    'Defence Colony',
    'Chanakyapuri',
    'Rajouri Garden',
    'Punjabi Bagh',
    'Tilak Nagar',
    'Vikas Puri',
    'Kirti Nagar',
    'Naraina',
    'Wazirpur',
    'Shastri Nagar',
    'Kashmiri Gate'
  ],

  'Maharashtra': [
    'Mumbai',
    'Pune',
    'Nagpur',
    'Thane',
    'Nashik',
    'Aurangabad (Chhatrapati Sambhajinagar)',
    'Solapur',
    'Amravati',
    'Kolhapur',
    'Navi Mumbai',
    'Akola',
    'Jalgaon',
    'Latur',
    'Dhule',
    'Ahmednagar',
    'Chandrapur',
    'Parbhani',
    'Jalna',
    'Panvel',
    'Satara',
    'Sangli',
    'Malegaon',
    'Ichalkaranji',
    'Kalyan-Dombivli',
    'Mira-Bhayandar',
    'Bhiwandi',
    'Vasai-Virar',
    'Ulhasnagar',
    'Nanded',
    'Gondia',
    'Baramati',
    'Wardha',
    'Yavatmal',
    'Ratnagiri',
    'Sindhudurg',
    'Chiplun',
    'Karad',
    'Pandharpur',
    'Shirdi',
    'Alibaug',
    'Mahad',
    'Khopoli',
    'Daund',
    'Bhosari',
    'Chakan',
    'Talegaon',
    'Hinjewadi',
    'Pimpri-Chinchwad'
  ],

  'Uttar Pradesh': [
    'Lucknow',
    'Kanpur',
    'Varanasi',
    'Agra',
    'Prayagraj (Allahabad)',
    'Meerut',
    'Noida',
    'Greater Noida',
    'Ghaziabad',
    'Aligarh',
    'Bareilly',
    'Moradabad',
    'Gorakhpur',
    'Saharanpur',
    'Jhansi',
    'Muzaffarnagar',
    'Mathura',
    'Ayodhya',
    'Firozabad',
    'Mirzapur',
    'Rampur',
    'Shahjahanpur',
    'Farrukhabad',
    'Hapur',
    'Etawah',
    'Sambhal',
    'Amroha',
    'Hardoi',
    'Fatehpur',
    'Raebareli',
    'Orai',
    'Sitapur',
    'Bahraich',
    'Unnao',
    'Jaunpur',
    'Lakhimpur',
    'Hathras',
    'Banda',
    'Pilibhit',
    'Barabanki',
    'Modinagar',
    'Badaun',
    'Deoria',
    'Lalitpur',
    'Shamli',
    'Mainpuri',
    'Ballia',
    'Azamgarh',
    'Basti',
    'Sultanpur',
    'Vrindavan'
  ],

  'Karnataka': [
    'Bengaluru',
    'Mysuru',
    'Hubballi-Dharwad',
    'Mangaluru',
    'Belagavi',
    'Kalaburagi',
    'Davanagere',
    'Ballari',
    'Vijayapura',
    'Shivamogga',
    'Tumakuru',
    'Raichur',
    'Bidar',
    'Hosapete',
    'Gadag',
    'Hassan',
    'Udupi',
    'Robertsonpet',
    'Bhadravati',
    'Chitradurga',
    'Kolar',
    'Mandya',
    'Chikkamagaluru',
    'Gangavati',
    'Bagalkot',
    'Ranebennur',
    'Dandeli',
    'Karwar',
    'Sirsi',
    'Madikeri',
    'Ramanagara',
    'Chintamani',
    'Doddaballapura',
    'Gokak',
    'Nipani',
    'Whitefield',
    'Electronic City',
    'Peenya',
    'Yelahanka'
  ],

  'Tamil Nadu': [
    'Chennai',
    'Coimbatore',
    'Madurai',
    'Tiruchirappalli',
    'Salem',
    'Tirunelveli',
    'Tiruppur',
    'Vellore',
    'Erode',
    'Thoothukudi',
    'Dindigul',
    'Thanjavur',
    'Ranipet',
    'Sivakasi',
    'Karur',
    'Udhagamandalam (Ooty)',
    'Hosur',
    'Nagercoil',
    'Kanchipuram',
    'Kumbakonam',
    'Cuddalore',
    'Neyveli',
    'Nagapattinam',
    'Rajapalayam',
    'Pudukkottai',
    'Vaniyambadi',
    'Ambur',
    'Pollachi',
    'Tiruvannamalai',
    'Karaikudi',
    'Namakkal',
    'Dharmapuri',
    'Krishnagiri',
    'Tambaram',
    'Avadi',
    'Sriperumbudur'
  ],

  'Gujarat': [
    'Ahmedabad',
    'Surat',
    'Vadodara',
    'Rajkot',
    'Bhavnagar',
    'Jamnagar',
    'Junagadh',
    'Gandhinagar',
    'Anand',
    'Navsari',
    'Morbi',
    'Nadiad',
    'Surendranagar',
    'Bharuch',
    'Mehsana',
    'Bhuj',
    'Porbandar',
    'Vapi',
    'Valsad',
    'Godhra',
    'Palanpur',
    'Ankleshwar',
    'Veraval',
    'Patan',
    'Dahod',
    'Botad',
    'Amreli',
    'Deesa',
    'Jetpur',
    'Kalol',
    'Gondal',
    'Dhrangadhra',
    'Mandvi',
    'Sanand',
    'Gandhidham',
    'Dahej'
  ],

  'Rajasthan': [
    'Jaipur',
    'Jodhpur',
    'Kota',
    'Bikaner',
    'Ajmer',
    'Udaipur',
    'Bhilwara',
    'Alwar',
    'Bharatpur',
    'Sikar',
    'Pali',
    'Sri Ganganagar',
    'Chittorgarh',
    'Beawar',
    'Hanumangarh',
    'Dholpur',
    'Tonk',
    'Sawai Madhopur',
    'Churu',
    'Barmer',
    'Kishangarh',
    'Makrana',
    'Sujangarh',
    'Hindaun',
    'Gangapur',
    'Jhunjhunu',
    'Nagaur',
    'Bundi',
    'Banswara',
    'Jaisalmer',
    'Mount Abu',
    'Nimbahera',
    'Bhiwadi',
    'Neemrana'
  ],

  'West Bengal': [
    'Kolkata',
    'Howrah',
    'Asansol',
    'Siliguri',
    'Durgapur',
    'Bardhaman',
    'Malda',
    'Baharampur',
    'Habra',
    'Kharagpur',
    'Shantipur',
    'Dankuni',
    'Dhulian',
    'Ranaghat',
    'Haldia',
    'Raiganj',
    'Krishnanagar',
    'Nabadwip',
    'Midnapore',
    'Jalpaiguri',
    'Balurghat',
    'Basirhat',
    'Bankura',
    'Darjeeling',
    'Kalimpong',
    'Alipurduar',
    'Cooch Behar',
    'Purulia',
    'Tamluk',
    'Diamond Harbour',
    'Bongaon',
    'Bolpur',
    'Rampurhat'
  ],

  'Bihar': [
    'Patna',
    'Gaya',
    'Bhagalpur',
    'Muzaffarpur',
    'Purnia',
    'Darbhanga',
    'Bihar Sharif',
    'Arrah',
    'Begusarai',
    'Katihar',
    'Munger',
    'Chhapra',
    'Danapur',
    'Saharsa',
    'Sasaram',
    'Hajipur',
    'Dehri',
    'Bettiah',
    'Motihari',
    'Siwan',
    'Kishanganj',
    'Jamalpur',
    'Buxar',
    'Jehanabad',
    'Aurangabad',
    'Nawada',
    'Madhubani',
    'Samastipur',
    'Sitamarhi',
    'Gopalganj',
    'Supaul'
  ],

  'Telangana': [
    'Hyderabad',
    'Warangal',
    'Nizamabad',
    'Karimnagar',
    'Ramagundam',
    'Khammam',
    'Mahbubnagar',
    'Nalgonda',
    'Adilabad',
    'Suryapet',
    'Miryalaguda',
    'Siddipet',
    'Jagtial',
    'Nirmal',
    'Sircilla',
    'Kamareddy',
    'Kothagudem',
    'Bodhan',
    'Palwancha',
    'Mandamarri',
    'Bellampalli',
    'Wanaparthy',
    'Gadwal',
    'Vikarabad',
    'Jangaon',
    'Bhongir',
    'Medak',
    'Tandur'
  ],

  'Andhra Pradesh': [
    'Visakhapatnam',
    'Vijayawada',
    'Guntur',
    'Nellore',
    'Kurnool',
    'Kakinada',
    'Rajamahendravaram (Rajahmundry)',
    'Tirupati',
    'Kadapa',
    'Anantapur',
    'Vizianagaram',
    'Eluru',
    'Ongole',
    'Nandyal',
    'Machilipatnam',
    'Adoni',
    'Tenali',
    'Proddatur',
    'Chittoor',
    'Hindupur',
    'Bhimavaram',
    'Madanapalle',
    'Guntakal',
    'Srikakulam',
    'Tadepalligudem',
    'Dharmavaram',
    'Gudivada',
    'Narasaraopet',
    'Mangalagiri'
  ],

  'Madhya Pradesh': [
    'Indore',
    'Bhopal',
    'Jabalpur',
    'Gwalior',
    'Ujjain',
    'Sagar',
    'Dewas',
    'Satna',
    'Ratlam',
    'Rewa',
    'Murwara (Katni)',
    'Singrauli',
    'Burhanpur',
    'Khandwa',
    'Bhind',
    'Chhindwara',
    'Guna',
    'Shivpuri',
    'Vidisha',
    'Damoh',
    'Mandsaur',
    'Khargone',
    'Neemuch',
    'Pithampur',
    'Hoshangabad (Narmadapuram)',
    'Itarsi',
    'Sehore',
    'Betul',
    'Datia',
    'Nagda',
    'Mandideep'
  ],

  'Punjab': [
    'Ludhiana',
    'Amritsar',
    'Jalandhar',
    'Patiala',
    'Bathinda',
    'Mohali (SAS Nagar)',
    'Hoshiarpur',
    'Batala',
    'Pathankot',
    'Moga',
    'Abohar',
    'Malerkotla',
    'Khanna',
    'Muktsar',
    'Barnala',
    'Firozpur',
    'Kapurthala',
    'Phagwara',
    'Rajpura',
    'Sangrur',
    'Fazilka',
    'Mansa',
    'Gurdaspur',
    'Nawanshahr',
    'Tarn Taran',
    'Ropar',
    'Zirakpur',
    'Kharar'
  ],

  'Haryana': [
    'Faridabad',
    'Gurugram',
    'Panipat',
    'Ambala',
    'Yamunanagar',
    'Rohtak',
    'Hisar',
    'Karnal',
    'Sonipat',
    'Panchkula',
    'Bhiwani',
    'Sirsa',
    'Bahadurgarh',
    'Jind',
    'Thanesar (Kurukshetra)',
    'Kaithal',
    'Rewari',
    'Palwal',
    'Hansi',
    'Narnaul',
    'Fatehabad',
    'Gohana',
    'Manesar',
    'Charkhi Dadri'
  ],

  'Kerala': [
    'Thiruvananthapuram',
    'Kochi (Ernakulam)',
    'Kozhikode',
    'Kollam',
    'Thrissur',
    'Kannur',
    'Alappuzha',
    'Kottayam',
    'Palakkad',
    'Manjeri',
    'Thalassery',
    'Ponnani',
    'Vatakara',
    'Kanhangad',
    'Payyanur',
    'Malappuram',
    'Kothamangalam',
    'Kasaragod',
    'Perinthalmanna',
    'Tirur',
    'Cherthala',
    'Neyyattinkara'
  ],

  'Assam': [
    'Guwahati',
    'Silchar',
    'Dibrugarh',
    'Jorhat',
    'Nagaon',
    'Tinsukia',
    'Tezpur',
    'Bongaigaon',
    'Diphu',
    'Dhubri',
    'North Lakhimpur',
    'Karimganj',
    'Sivasagar',
    'Goalpara',
    'Barpeta',
    'Golaghat',
    'Haflong',
    'Mangaldai',
    'Nalbari',
    'Kokrajhar',
    'Hojai'
  ],

  'Odisha': [
    'Bhubaneswar',
    'Cuttack',
    'Rourkela',
    'Berhampur',
    'Sambalpur',
    'Puri',
    'Balasore',
    'Bhadrak',
    'Baripada',
    'Jharsuguda',
    'Jeypore',
    'Bargarh',
    'Rayagada',
    'Angul',
    'Dhenkanal',
    'Paradip',
    'Kendujhar',
    'Balangir',
    'Bhawanipatna',
    'Jatani',
    'Koraput'
  ],

  'Jharkhand': [
    'Ranchi',
    'Jamshedpur',
    'Dhanbad',
    'Bokaro Steel City',
    'Deoghar',
    'Phusro',
    'Hazaribagh',
    'Giridih',
    'Ramgarh',
    'Medininagar (Daltonganj)',
    'Chirkunda',
    'Chaibasa',
    'Gumla',
    'Dumka',
    'Sahebganj',
    'Simdega',
    'Khunti',
    'Lohardaga',
    'Chatra',
    'Godda',
    'Koderma'
  ],

  'Chhattisgarh': [
    'Raipur',
    'Bhilai',
    'Bilaspur',
    'Korba',
    'Rajnandgaon',
    'Jagdalpur',
    'Raigarh',
    'Ambikapur',
    'Durg',
    'Dhamtari',
    'Mahasamund',
    'Chirmiri',
    'Bhatapara',
    'Kanker',
    'Kawardha',
    'Janjgir',
    'Champa',
    'Bemetara',
    'Balod'
  ],

  'Uttarakhand': [
    'Dehradun',
    'Haridwar',
    'Roorkee',
    'Haldwani',
    'Rudrapur',
    'Kashipur',
    'Rishikesh',
    'Nainital',
    'Almora',
    'Pithoragarh',
    'Mussoorie',
    'Kotdwar',
    'Ramnagar',
    'Manglaur',
    'Kichha',
    'Tehri',
    'Pauri',
    'Uttarkashi'
  ],

  'Himachal Pradesh': [
    'Shimla',
    'Dharamshala',
    'Solan',
    'Mandi',
    'Kullu',
    'Manali',
    'Baddi',
    'Bilaspur',
    'Chamba',
    'Hamirpur',
    'Nahan',
    'Una',
    'Paonta Sahib',
    'Kangra',
    'Palampur',
    'Sundernagar',
    'Nalagarh',
    'Parwanoo'
  ],

  'Goa': [
    'Panaji',
    'Margao',
    'Vasco da Gama',
    'Mapusa',
    'Ponda',
    'Bicholim',
    'Curchorem',
    'Cuncolim',
    'Quepem',
    'Canacona',
    'Pernem',
    'Valpoi',
    'Sanquelim'
  ],

  'Jammu and Kashmir': [
    'Srinagar',
    'Jammu',
    'Anantnag',
    'Baramulla',
    'Kathua',
    'Udhampur',
    'Sopore',
    'Rajouri',
    'Pulwama',
    'Kupwara',
    'Poonch',
    'Ganderbal',
    'Budgam',
    'Bandipora',
    'Samba',
    'Kulgam',
    'Doda'
  ],

  'Ladakh': [
    'Leh',
    'Kargil',
    'Diskit',
    'Dras',
    'Padum',
    'Khaltsi',
    'Nyoma'
  ],

  'Chandigarh': [
    'Chandigarh',
    'Manimajra',
    'Sector 17',
    'Industrial Area Phase 1',
    'Industrial Area Phase 2'
  ],

  'Puducherry': [
    'Puducherry',
    'Ozhukarai',
    'Karaikal',
    'Yanam',
    'Mahe'
  ],

  'Andaman and Nicobar Islands': [
    'Port Blair',
    'Diglipur',
    'Mayabunder',
    'Rangat',
    'Garacharma',
    'Bambooflat',
    'Car Nicobar'
  ],

  'Dadra and Nagar Haveli and Daman and Diu': [
    'Daman',
    'Diu',
    'Silvassa',
    'Amli',
    'Dadra'
  ],

  'Lakshadweep': [
    'Kavaratti',
    'Agatti',
    'Amini',
    'Andrott',
    'Minicoy',
    'Kadmat'
  ],

  'Sikkim': [
    'Gangtok',
    'Namchi',
    'Geyzing',
    'Mangan',
    'Jorethang',
    'Singtam',
    'Rangpo',
    'Ravangla'
  ],

  'Tripura': [
    'Agartala',
    'Dharmanagar',
    'Udaipur',
    'Kailashahar',
    'Teliamura',
    'Khowai',
    'Belonia',
    'Melaghar',
    'Ambassa'
  ],

  'Meghalaya': [
    'Shillong',
    'Tura',
    'Jowai',
    'Nongstoin',
    'Williamnagar',
    'Baghmara',
    'Resubelpara',
    'Nongpoh',
    'Cherrapunji'
  ],

  'Manipur': [
    'Imphal',
    'Thoubal',
    'Kakching',
    'Ukhrul',
    'Churachandpur',
    'Bishnupur',
    'Senapati',
    'Tamenglong',
    'Jiribam'
  ],

  'Nagaland': [
    'Kohima',
    'Dimapur',
    'Mokokchung',
    'Tuensang',
    'Wokha',
    'Zunheboto',
    'Mon',
    'Phek',
    'Kiphire',
    'Chumoukedima'
  ],

  'Mizoram': [
    'Aizawl',
    'Lunglei',
    'Saiha',
    'Champhai',
    'Kolasib',
    'Serchhip',
    'Lawngtlai',
    'Mamit'
  ],

  'Arunachal Pradesh': [
    'Itanagar',
    'Naharlagun',
    'Pasighat',
    'Namsai',
    'Tawang',
    'Ziro',
    'Bomdila',
    'Tezu',
    'Aalo',
    'Roing'
  ]
};

/**
 * Mapping of each State / UT to its official administrative districts.
 */
export const INDIAN_STATE_DISTRICTS: Record<string, string[]> = {
  'Delhi': [
    'Central Delhi',
    'East Delhi',
    'New Delhi',
    'North Delhi',
    'North East Delhi',
    'North West Delhi',
    'Shahdara',
    'South Delhi',
    'South East Delhi',
    'South West Delhi',
    'West Delhi'
  ],
  'Maharashtra': [
    'Ahmednagar', 'Akola', 'Amravati', 'Chhatrapati Sambhajinagar', 'Bhandara', 'Buldhana',
    'Chandrapur', 'Dhule', 'Gadchiroli', 'Gondia', 'Hingoli', 'Jalgaon', 'Jalna', 'Kolhapur',
    'Latur', 'Mumbai City', 'Mumbai Suburban', 'Nagpur', 'Nanded', 'Nandurbar', 'Nashik',
    'Dharashiv', 'Palghar', 'Parbhani', 'Pune', 'Raigad', 'Ratnagiri', 'Sangli', 'Satara',
    'Sindhudurg', 'Solapur', 'Thane', 'Wardha', 'Washim', 'Yavatmal'
  ],
  'Uttar Pradesh': [
    'Agra', 'Aligarh', 'Ambedkar Nagar', 'Amethi', 'Amroha', 'Auraiya', 'Ayodhya', 'Azamgarh',
    'Baghpat', 'Bahraich', 'Ballia', 'Balrampur', 'Banda', 'Barabanki', 'Bareilly', 'Basti',
    'Bhadohi', 'Bijnor', 'Budaun', 'Bulandshahr', 'Chandauli', 'Chitrakoot', 'Deoria', 'Etah',
    'Etawah', 'Farrukhabad', 'Fatehpur', 'Firozabad', 'Gautam Buddha Nagar', 'Ghaziabad',
    'Ghazipur', 'Gonda', 'Gorakhpur', 'Hamirpur', 'Hapur', 'Hardoi', 'Hathras', 'Jalaun',
    'Jaunpur', 'Jhansi', 'Kannauj', 'Kanpur Dehat', 'Kanpur Nagar', 'Kasganj', 'Kaushambi',
    'Kheri', 'Kushinagar', 'Lalitpur', 'Lucknow', 'Maharajganj', 'Mahoba', 'Mainpuri', 'Mathura',
    'Mau', 'Meerut', 'Mirzapur', 'Moradabad', 'Muzaffarnagar', 'Pilibhit', 'Pratapgarh',
    'Prayagraj', 'Raebareli', 'Rampur', 'Saharanpur', 'Sambhal', 'Sant Kabir Nagar', 'Shahjahanpur',
    'Shamli', 'Shrawasti', 'Siddharthnagar', 'Sitapur', 'Sonbhadra', 'Sultanpur', 'Unnao', 'Varanasi'
  ],
  'Karnataka': [
    'Bagalkot', 'Ballari', 'Belagavi', 'Bengaluru Rural', 'Bengaluru Urban', 'Bidar', 'Chamarajanagar',
    'Chikkaballapur', 'Chikkamagaluru', 'Chitradurga', 'Dakshina Kannada', 'Davanagere', 'Dharwad',
    'Gadag', 'Hassan', 'Haveri', 'Kalaburagi', 'Kodagu', 'Kolar', 'Koppal', 'Mandya', 'Mysuru',
    'Raichur', 'Ramanagara', 'Shivamogga', 'Tumakuru', 'Udupi', 'Uttara Kannada', 'Vijayapura',
    'Yadgir', 'Vijayanagara'
  ],
  'Tamil Nadu': [
    'Ariyalur', 'Chengalpattu', 'Chennai', 'Coimbatore', 'Cuddalore', 'Dharmapuri', 'Dindigul',
    'Erode', 'Kallakurichi', 'Kanchipuram', 'Kanniyakumari', 'Karur', 'Krishnagiri', 'Madurai',
    'Mayiladuthurai', 'Nagapattinam', 'Namakkal', 'Nilgiris', 'Perambalur', 'Pudukkottai',
    'Ramanathapuram', 'Ranipet', 'Salem', 'Sivaganga', 'Tenkasi', 'Thanjavur', 'Theni', 'Thoothukudi',
    'Tiruchirappalli', 'Tirunelveli', 'Tirupathur', 'Tiruppur', 'Tiruvallur', 'Tiruvannamalai',
    'Tiruvarur', 'Vellore', 'Viluppuram', 'Virudhunagar'
  ],
  'Gujarat': [
    'Ahmedabad', 'Amreli', 'Anand', 'Aravalli', 'Banaskantha', 'Bharuch', 'Bhavnagar', 'Botad',
    'Chhota Udaipur', 'Dahod', 'Dang', 'Devbhumi Dwarka', 'Gandhinagar', 'Gir Somnath', 'Jamnagar',
    'Junagadh', 'Kheda', 'Kutch', 'Mahisagar', 'Mehsana', 'Morbi', 'Narmada', 'Navsari', 'Panchmahal',
    'Patan', 'Porbandar', 'Rajkot', 'Sabarkantha', 'Surat', 'Surendranagar', 'Tapi', 'Vadodara', 'Valsad'
  ],
  'Rajasthan': [
    'Ajmer', 'Alwar', 'Banswara', 'Baran', 'Barmer', 'Bharatpur', 'Bhilwara', 'Bikaner', 'Bundi',
    'Chittorgarh', 'Churu', 'Dausa', 'Dholpur', 'Dungarpur', 'Hanumangarh', 'Jaipur', 'Jaisalmer',
    'Jalore', 'Jhalawar', 'Jhunjhunu', 'Jodhpur', 'Karauli', 'Kota', 'Nagaur', 'Pali', 'Pratapgarh',
    'Rajsamand', 'Sawai Madhopur', 'Sikar', 'Sirohi', 'Sri Ganganagar', 'Tonk', 'Udaipur'
  ],
  'West Bengal': [
    'Alipurduar', 'Bankura', 'Birbhum', 'Cooch Behar', 'Dakshin Dinajpur', 'Darjeeling', 'Hooghly',
    'Howrah', 'Jalpaiguri', 'Jhargram', 'Kalimpong', 'Kolkata', 'Malda', 'Murshidabad', 'Nadia',
    'North 24 Parganas', 'Paschim Bardhaman', 'Paschim Medinipur', 'Purba Bardhaman', 'Purba Medinipur',
    'Purulia', 'South 24 Parganas', 'Uttar Dinajpur'
  ],
  'Bihar': [
    'Araria', 'Arwal', 'Aurangabad', 'Banka', 'Begusarai', 'Bhagalpur', 'Bhojpur', 'Buxar',
    'Darbhanga', 'East Champaran', 'Gaya', 'Gopalganj', 'Jamui', 'Jehanabad', 'Kaimur', 'Katihar',
    'Khagaria', 'Kishanganj', 'Lakhisarai', 'Madhepura', 'Madhubani', 'Munger', 'Muzaffarpur',
    'Nalanda', 'Nawada', 'Patna', 'Purnia', 'Rohtas', 'Saharsa', 'Samastipur', 'Saran', 'Sheikhpura',
    'Sheohar', 'Sitamarhi', 'Siwan', 'Supaul', 'Vaishali', 'West Champaran'
  ],
  'Telangana': [
    'Adilabad', 'Bhadradri Kothagudem', 'Hyderabad', 'Jagtial', 'Jangaon', 'Jayashankar Bhupalpally',
    'Jogulamba Gadwal', 'Kamareddy', 'Karimnagar', 'Khammam', 'Kumuram Bheem Asifabad', 'Mahabubabad',
    'Mahabubnagar', 'Mancherial', 'Medak', 'Medchal-Malkajgiri', 'Mulugu', 'Nagarkurnool', 'Nalgonda',
    'Narayanpet', 'Nirmal', 'Nizamabad', 'Peddapalli', 'Rajanna Sircilla', 'Rangareddy', 'Sangareddy',
    'Siddipet', 'Suryapet', 'Vikarabad', 'Wanaparthy', 'Warangal', 'Hanamkonda', 'Yadadri Bhuvanagiri'
  ],
  'Andhra Pradesh': [
    'Alluri Sitharama Raju', 'Anakapalli', 'Ananthapuramu', 'Annamayya', 'Bapatla', 'Chittoor',
    'Dr. B.R. Ambedkar Konaseema', 'East Godavari', 'Eluru', 'Guntur', 'Kakinada', 'Krishna',
    'Kurnool', 'Nandyal', 'NTR', 'Palnadu', 'Parvathipuram Manyam', 'Prakasam', 'Srikakulam',
    'Sri Potti Sriramulu Nellore', 'Sri Sathya Sai', 'Tirupati', 'Visakhapatnam', 'Vizianagaram',
    'West Godavari', 'YSR Kadapa'
  ],
  'Madhya Pradesh': [
    'Agar Malwa', 'Alirajpur', 'Anuppur', 'Ashoknagar', 'Balaghat', 'Barwani', 'Betul', 'Bhind',
    'Bhopal', 'Burhanpur', 'Chhatarpur', 'Chhindwara', 'Damoh', 'Datia', 'Dewas', 'Dhar', 'Dindori',
    'Guna', 'Gwalior', 'Harda', 'Narmadapuram', 'Jabalpur', 'Jhabua', 'Katni', 'Khandwa', 'Khargone',
    'Mandla', 'Mandsaur', 'Morena', 'Narsinghpur', 'Neemuch', 'Niwar', 'Panna', 'Raisen', 'Rajgarh',
    'Ratlam', 'Rewa', 'Sagar', 'Satna', 'Sehore', 'Seoni', 'Shahdol', 'Shajapur', 'Sheopur', 'Shivpuri',
    'Sidhi', 'Singrauli', 'Tikamgarh', 'Ujjain', 'Umaria', 'Vidisha'
  ],
  'Punjab': [
    'Amritsar', 'Barnala', 'Bathinda', 'Faridkot', 'Fatehgarh Sahib', 'Fazilka', 'Ferozepur',
    'Gurdaspur', 'Hoshiarpur', 'Jalandhar', 'Kapurthala', 'Ludhiana', 'Malerkotla', 'Mansa',
    'Moga', 'Sri Muktsar Sahib', 'Pathankot', 'Patiala', 'Rupnagar', 'Sahibzada Ajit Singh Nagar',
    'Sangrur', 'Shahid Bhagat Singh Nagar', 'Tarn Taran'
  ],
  'Haryana': [
    'Ambala', 'Bhiwani', 'Charkhi Dadri', 'Faridabad', 'Fatehabad', 'Gurugram', 'Hisar',
    'Jhajjar', 'Jind', 'Kaithal', 'Karnal', 'Kurukshetra', 'Mahendragarh', 'Nuh', 'Palwal',
    'Panchkula', 'Panipat', 'Rewari', 'Rohtak', 'Sirsa', 'Sonipat', 'Yamunanagar'
  ],
  'Kerala': [
    'Alappuzha', 'Ernakulam', 'Idukki', 'Kannur', 'Kasaragod', 'Kollam', 'Kottayam', 'Kozhikode',
    'Malappuram', 'Palakkad', 'Pathanamthitta', 'Thiruvananthapuram', 'Thrissur', 'Wayanad'
  ],
  'Assam': [
    'Baksa', 'Barpeta', 'Biswanath', 'Bongaigaon', 'Cachar', 'Charaideo', 'Chirang', 'Darrang',
    'Dhemaji', 'Dhubri', 'Dibrugarh', 'Dima Hasao', 'Goalpara', 'Golaghat', 'Hailakandi', 'Hojai',
    'Jorhat', 'Kamrup', 'Kamrup Metropolitan', 'Karbi Anglong', 'Karimganj', 'Kokrajhar', 'Lakhimpur',
    'Majuli', 'Morigaon', 'Nagaon', 'Nalbari', 'Sivasagar', 'Sonitpur', 'South Salmara-Mankachar',
    'Tinsukia', 'Udalguri', 'West Karbi Anglong'
  ],
  'Odisha': [
    'Angul', 'Balangir', 'Balasore', 'Bargarh', 'Bhadrak', 'Boudh', 'Cuttack', 'Deogarh',
    'Dhenkanal', 'Gajapati', 'Ganjam', 'Jagatsinghpur', 'Jajpur', 'Jharsuguda', 'Kalahandi',
    'Kandhamal', 'Kendrapara', 'Kendujhar', 'Khordha', 'Koraput', 'Malkangiri', 'Mayurbhanj',
    'Nabarangpur', 'Nayagarh', 'Nuapada', 'Puri', 'Rayagada', 'Sambalpur', 'Subarnapur', 'Sundargarh'
  ],
  'Jharkhand': [
    'Bokaro', 'Chatra', 'Deoghar', 'Dhanbad', 'Dumka', 'East Singhbhum', 'Garhwa', 'Giridih',
    'Godda', 'Gumla', 'Hazaribagh', 'Jamtara', 'Khunti', 'Koderma', 'Latehar', 'Lohardaga',
    'Pakur', 'Palamu', 'Ramgarh', 'Ranchi', 'Sahebganj', 'Seraikela Kharsawan', 'Simdega', 'West Singhbhum'
  ],
  'Chhattisgarh': [
    'Balod', 'Baloda Bazar', 'Balrampur', 'Bastar', 'Bemetara', 'Bijapur', 'Bilaspur', 'Dantewada',
    'Dhamtari', 'Durg', 'Gariaband', 'Gaurela-Pendra-Marwahi', 'Janjgir-Champa', 'Jashpur',
    'Kabirdham', 'Kanker', 'Kondagaon', 'Korba', 'Koriya', 'Mahasamund', 'Mungeli', 'Narayanpur',
    'Raigarh', 'Raipur', 'Rajnandgaon', 'Sukma', 'Surajpur', 'Surguja'
  ],
  'Uttarakhand': [
    'Almora', 'Bageshwar', 'Chamoli', 'Champawat', 'Dehradun', 'Haridwar', 'Nainital',
    'Pauri Garhwal', 'Pithoragarh', 'Rudraprayag', 'Tehri Garhwal', 'Udham Singh Nagar', 'Uttarkashi'
  ],
  'Himachal Pradesh': [
    'Bilaspur', 'Chamba', 'Hamirpur', 'Kangra', 'Kinnaur', 'Kullu', 'Lahaul and Spiti',
    'Mandi', 'Shimla', 'Sirmaur', 'Solan', 'Una'
  ],
  'Goa': [
    'North Goa', 'South Goa'
  ],
  'Jammu and Kashmir': [
    'Anantnag', 'Bandipora', 'Baramulla', 'Budgam', 'Doda', 'Ganderbal', 'Jammu', 'Kathua',
    'Kishtwar', 'Kulgam', 'Kupwara', 'Poonch', 'Pulwama', 'Rajouri', 'Ramban', 'Reasi',
    'Samba', 'Shopian', 'Srinagar', 'Udhampur'
  ],
  'Ladakh': [
    'Leh', 'Kargil'
  ],
  'Chandigarh': [
    'Chandigarh'
  ],
  'Puducherry': [
    'Karaikal', 'Mahe', 'Puducherry', 'Yanam'
  ],
  'Andaman and Nicobar Islands': [
    'Nicobar', 'North and Middle Andaman', 'South Andaman'
  ],
  'Dadra and Nagar Haveli and Daman and Diu': [
    'Dadra and Nagar Haveli', 'Daman', 'Diu'
  ],
  'Lakshadweep': [
    'Lakshadweep'
  ],
  'Sikkim': [
    'East Sikkim', 'North Sikkim', 'South Sikkim', 'West Sikkim', 'Pakyong', 'Soreng'
  ],
  'Tripura': [
    'Dhalai', 'Gomati', 'Khowai', 'North Tripura', 'Sepahijala', 'South Tripura', 'Unakoti', 'West Tripura'
  ],
  'Meghalaya': [
    'East Garo Hills', 'East Jaintia Hills', 'East Khasi Hills', 'North Garo Hills', 'Ri-Bhoi',
    'South Garo Hills', 'South West Garo Hills', 'South West Khasi Hills', 'West Garo Hills',
    'West Jaintia Hills', 'West Khasi Hills', 'Eastern West Khasi Hills'
  ],
  'Manipur': [
    'Bishnupur', 'Chandel', 'Churachandpur', 'Imphal East', 'Imphal West', 'Jiribam', 'Kakching',
    'Kamjong', 'Kangpokpi', 'Noney', 'Pherzawl', 'Senapati', 'Tamenglong', 'Tengnoupal', 'Thoubal', 'Ukhrul'
  ],
  'Nagaland': [
    'Chumoukedima', 'Dimapur', 'Kiphire', 'Kohima', 'Longleng', 'Mokokchung', 'Mon', 'Niuland',
    'Noklak', 'Peren', 'Phek', 'Shamator', 'Tseminyu', 'Tuensang', 'Wokha', 'Zunheboto'
  ],
  'Mizoram': [
    'Aizawl', 'Champhai', 'Hnahthial', 'Khawzawl', 'Kolasib', 'Lawngtlai', 'Lunglei',
    'Mamit', 'Saiha', 'Saitual', 'Serchhip'
  ],
  'Arunachal Pradesh': [
    'Anjaw', 'Changlang', 'Dibang Valley', 'East Kameng', 'East Siang', 'Kamle', 'Kra Daadi',
    'Kurung Kumey', 'Lepa Rada', 'Lohit', 'Longding', 'Lower Dibang Valley', 'Lower Siang',
    'Lower Subansiri', 'Namsai', 'Pakke Kessang', 'Papum Pare', 'Shi Yomi', 'Siang', 'Tawang',
    'Tirap', 'Upper Siang', 'Upper Subansiri', 'West Kameng', 'West Siang'
  ]
};

/**
 * Helper to get all cities for a given state (case-insensitive with fallback normalization).
 */
export function getCitiesForState(stateName?: string): string[] {
  if (!stateName || !stateName.trim()) return [];
  const query = stateName.trim().toLowerCase();

  // Direct match or normalized match
  for (const [key, cities] of Object.entries(INDIAN_STATE_CITIES)) {
    if (key.toLowerCase() === query) {
      return cities;
    }
  }

  // Synonym matching (e.g. 'NCT of Delhi' -> 'Delhi', 'Pondicherry' -> 'Puducherry', 'Orissa' -> 'Odisha')
  if (query.includes('delhi')) return INDIAN_STATE_CITIES['Delhi'] || [];
  if (query.includes('odisha') || query.includes('orissa')) return INDIAN_STATE_CITIES['Odisha'] || [];
  if (query.includes('pondicherry') || query.includes('puducherry')) return INDIAN_STATE_CITIES['Puducherry'] || [];
  if (query.includes('jammu') || query.includes('kashmir')) return INDIAN_STATE_CITIES['Jammu and Kashmir'] || [];
  if (query.includes('andaman')) return INDIAN_STATE_CITIES['Andaman and Nicobar Islands'] || [];

  return [];
}

/**
 * Helper to get all administrative districts for a given state.
 */
export function getDistrictsForState(stateName?: string): string[] {
  if (!stateName || !stateName.trim()) return [];
  const query = stateName.trim().toLowerCase();

  for (const [key, districts] of Object.entries(INDIAN_STATE_DISTRICTS)) {
    if (key.toLowerCase() === query) {
      return districts;
    }
  }

  if (query.includes('delhi')) return INDIAN_STATE_DISTRICTS['Delhi'] || [];
  if (query.includes('odisha') || query.includes('orissa')) return INDIAN_STATE_DISTRICTS['Odisha'] || [];
  if (query.includes('pondicherry') || query.includes('puducherry')) return INDIAN_STATE_DISTRICTS['Puducherry'] || [];
  if (query.includes('jammu') || query.includes('kashmir')) return INDIAN_STATE_DISTRICTS['Jammu and Kashmir'] || [];
  if (query.includes('andaman')) return INDIAN_STATE_DISTRICTS['Andaman and Nicobar Islands'] || [];

  return [];
}
