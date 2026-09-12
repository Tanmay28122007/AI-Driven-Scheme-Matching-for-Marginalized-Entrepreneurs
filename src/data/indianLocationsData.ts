/**
 * Complete Dataset of Republic of India: 28 States and 8 Union Territories
 * with official Administrative Districts and Comprehensive Cities / Sub-Towns.
 * Used for dynamic state-to-city and state-to-district auto-population across ArthSetu.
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

/**
 * Default / Capital PIN Codes for each State and Union Territory of India.
 * Used when a city is selected or when falling back from an unmapped village.
 */
export const STATE_DEFAULT_PINCODES: Record<string, string> = {
  'Delhi': '110001',
  'Maharashtra': '400001',
  'Karnataka': '560001',
  'Tamil Nadu': '600001',
  'Uttar Pradesh': '226001',
  'Gujarat': '380001',
  'West Bengal': '700001',
  'Rajasthan': '302001',
  'Telangana': '500001',
  'Andhra Pradesh': '520001',
  'Bihar': '800001',
  'Madhya Pradesh': '462001',
  'Haryana': '122001',
  'Punjab': '141001',
  'Kerala': '695001',
  'Odisha': '751001',
  'Jharkhand': '834001',
  'Chhattisgarh': '492001',
  'Assam': '781001',
  'Uttarakhand': '248001',
  'Himachal Pradesh': '171001',
  'Goa': '403001',
  'Chandigarh': '160017',
  'Jammu and Kashmir': '190001',
  'Ladakh': '194101',
  'Puducherry': '605001',
  'Andaman and Nicobar Islands': '744101',
  'Dadra and Nagar Haveli and Daman and Diu': '396210',
  'Lakshadweep': '682555',
  'Sikkim': '737101',
  'Tripura': '799001',
  'Meghalaya': '793001',
  'Manipur': '795001',
  'Nagaland': '797001',
  'Mizoram': '796001',
  'Arunachal Pradesh': '791111'
};

/**
 * Comprehensive mapping of Cities, Hubs, and Localities to 6-digit Postal PIN Codes.
 * Normalized to lowercase alphanumeric for robust instant lookup.
 */
export const CITY_PINCODES: Record<string, string> = {
  // --- DELHI LOCALITIES & HUBS ---
  'new delhi': '110001',
  'central delhi': '110001',
  'connaught place': '110001',
  'daryaganj': '110002',
  'kotla mubarakpur': '110003',
  'karol bagh': '110005',
  'chandni chowk': '110006',
  'kashmiri gate': '110006',
  'patel nagar': '110008',
  'model town': '110009',
  'delhi cantt': '110010',
  'kirti nagar': '110015',
  'hauz khas': '110016',
  'saket': '110017',
  'tilak nagar': '110018',
  'vikas puri': '110018',
  'kalkaji': '110019',
  'okhla': '110020',
  'okhla industrial area': '110020',
  'chanakyapuri': '110021',
  'defence colony': '110024',
  'lajpat nagar': '110024',
  'punjabi bagh': '110026',
  'rajouri garden': '110027',
  'naraina': '110028',
  'mehrauli': '110030',
  'shahdara': '110032',
  'jahangirpuri': '110033',
  'pitampura': '110034',
  'alipur': '110036',
  'bawana': '110039',
  'narela': '110040',
  'mundka': '110041',
  'najafgarh': '110043',
  'badarpur': '110044',
  'greater kailash': '110048',
  'ashok vihar': '110052',
  'shastri nagar': '110052',
  'wazirpur': '110052',
  'seelampur': '110053',
  'civil lines': '110054',
  'timarpur': '110054',
  'paharganj': '110055',
  'janakpuri': '110058',
  'uttam nagar': '110059',
  'paschim vihar': '110063',
  'vasant kunj': '110070',
  'dwarka': '110075',
  'sarita vihar': '110076',
  'mangolpuri': '110083',
  'rohini': '110085',
  'sultanpuri': '110086',
  'sultanpur majra': '110086',
  'mayur vihar': '110091',
  'laxmi nagar': '110092',
  'preet vihar': '110092',
  'kondli': '110096',

  // --- MAHARASHTRA ---
  'mumbai': '400001',
  'south mumbai': '400001',
  'fort': '400001',
  'colaba': '400005',
  'dadar': '400014',
  'bandra': '400050',
  'bandra kurla complex': '400051',
  'bkc': '400051',
  'andheri': '400053',
  'andheri east': '400069',
  'borivali': '400066',
  'kandivali': '400067',
  'malad': '400064',
  'goregaon': '400063',
  'chembur': '400071',
  'ghatkopar': '400075',
  'mulund': '400080',
  'thane': '400601',
  'navi mumbai': '400703',
  'vashi': '400703',
  'belapur': '400614',
  'kharghar': '410210',
  'panvel': '410206',
  'kalyan': '421301',
  'dombivli': '421201',
  'kalyan-dombivli': '421301',
  'mira road': '401107',
  'mira-bhayandar': '401107',
  'bhiwandi': '421302',
  'vasai': '401201',
  'virar': '401303',
  'vasai-virar': '401201',
  'ulhasnagar': '421001',
  'pune': '411001',
  'shivajinagar': '411005',
  'kothrud': '411038',
  'hinjewadi': '411057',
  'hadapsar': '411028',
  'vimannagar': '411014',
  'wakad': '411057',
  'baner': '411045',
  'pimpri': '411018',
  'chinchwad': '411019',
  'pimpri-chinchwad': '411018',
  'bhosari': '411026',
  'chakan': '410501',
  'talegaon': '410507',
  'baramati': '413102',
  'nagpur': '440001',
  'nashik': '422001',
  'aurangabad': '431001',
  'chhatrapati sambhajinagar': '431001',
  'aurangabad (chhatrapati sambhajinagar)': '431001',
  'solapur': '413001',
  'kolhapur': '416001',
  'amravati': '444601',
  'nanded': '431601',
  'jalgaon': '425001',
  'akola': '444001',
  'latur': '413512',
  'dhule': '424001',
  'ahmednagar': '414001',
  'chandrapur': '442401',
  'parbhani': '431401',
  'jalna': '431203',
  'satara': '415001',
  'sangli': '416416',
  'malegaon': '423203',
  'ichalkaranji': '416115',
  'ratnagiri': '415612',
  'sindhudurg': '416812',
  'wardha': '442001',
  'yavatmal': '445001',
  'gondia': '441601',
  'karad': '415110',
  'pandharpur': '413304',
  'shirdi': '423109',
  'alibaug': '402201',

  // --- KARNATAKA ---
  'bengaluru': '560001',
  'bangalore': '560001',
  'whitefield': '560066',
  'electronic city': '560100',
  'koramangala': '560034',
  'indiranagar': '560038',
  'jayanagar': '560011',
  'marathahalli': '560037',
  'hsr layout': '560102',
  'hebbal': '560024',
  'mysore': '570001',
  'mysuru': '570001',
  'hubli': '580020',
  'dharwad': '580001',
  'hubli-dharwad': '580020',
  'mangalore': '575001',
  'mangaluru': '575001',
  'belgaum': '590001',
  'belagavi': '590001',
  'gulbarga': '585101',
  'kalaburagi': '585101',
  'davanagere': '577001',
  'bellary': '583101',
  'ballari': '583101',
  'shimoga': '577201',
  'shivamogga': '577201',
  'tumkur': '572101',
  'tumakuru': '572101',
  'bidar': '585401',
  'raichur': '584101',
  'hospet': '583201',
  'hosapete': '583201',
  'gadag': '582101',
  'robertsonpet': '563122',
  'hassan': '573201',
  'bhadravati': '577301',
  'chitradurga': '577501',
  'udupi': '576101',
  'kolar': '563101',
  'mandya': '571401',
  'chikmagalur': '577101',
  'bagalkot': '587101',
  'karwar': '581301',

  // --- UTTAR PRADESH ---
  'lucknow': '226001',
  'hazratganj': '226001',
  'gomtinagar': '226010',
  'gomti nagar': '226010',
  'aliganj': '226024',
  'kanpur': '208001',
  'varanasi': '221001',
  'kashi': '221001',
  'bhu': '221005',
  'agra': '282001',
  'prayagraj': '211001',
  'allahabad': '211001',
  'prayagraj (allahabad)': '211001',
  'meerut': '250001',
  'noida': '201301',
  'sector 62 noida': '201309',
  'greater noida': '201308',
  'ghaziabad': '201001',
  'indirapuram': '201014',
  'vaishali': '201010',
  'aligarh': '202001',
  'bareilly': '243001',
  'moradabad': '244001',
  'gorakhpur': '273001',
  'saharanpur': '247001',
  'jhansi': '284001',
  'muzaffarnagar': '251001',
  'mathura': '281001',
  'ayodhya': '224001',
  'faizabad': '224001',
  'firozabad': '283203',
  'mirzapur': '231001',
  'rampur': '244901',
  'shahjahanpur': '242001',
  'farrukhabad': '209625',
  'hapur': '245101',
  'etawah': '206001',
  'sambhal': '244302',
  'amroha': '244221',
  'hardoi': '241001',
  'fatehpur': '212601',
  'raebareli': '229001',
  'sitapur': '261001',
  'bulandshahr': '203001',
  'jaunpur': '222001',

  // --- TAMIL NADU ---
  'chennai': '600001',
  'guindy': '600032',
  't nagar': '600017',
  'velachery': '600042',
  'adyar': '600020',
  'anna nagar': '600040',
  'mylapore': '600004',
  'coimbatore': '641001',
  'madurai': '625001',
  'tiruchirappalli': '620001',
  'trichy': '620001',
  'salem': '636001',
  'tirunelveli': '627001',
  'tiruppur': '641601',
  'erode': '638001',
  'vellore': '632001',
  'thoothukudi': '628001',
  'tuticorin': '628001',
  'dindigul': '624001',
  'thanjavur': '613001',
  'ranipet': '632401',
  'sivakasi': '626123',
  'karur': '639001',
  'udhagamandalam': '643001',
  'ooty': '643001',
  'kanchipuram': '631501',
  'nagercoil': '629001',
  'hosur': '635109',
  'kumbakonam': '612001',
  'cuddalore': '607001',

  // --- GUJARAT ---
  'ahmedabad': '380001',
  'surat': '395001',
  'vadodara': '390001',
  'baroda': '390001',
  'rajkot': '360001',
  'bhavnagar': '364001',
  'jamnagar': '361001',
  'gandhinagar': '382010',
  'junagadh': '362001',
  'anand': '388001',
  'navsari': '396445',
  'morbi': '363641',
  'nadiad': '387001',
  'surendranagar': '363001',
  'bharuch': '392001',
  'mehsana': '384001',
  'bhuj': '370001',
  'porbandar': '360575',
  'palanpur': '385001',
  'valsad': '396001',
  'vapi': '396191',
  'gandhidham': '370201',
  'ankleshwar': '393002',

  // --- WEST BENGAL ---
  'kolkata': '700001',
  'calcutta': '700001',
  'salt lake': '700064',
  'salt lake city': '700064',
  'new town': '700156',
  'howrah': '711101',
  'asansol': '713301',
  'siliguri': '734001',
  'durgapur': '713201',
  'bardhaman': '713101',
  'burdwan': '713101',
  'malda': '732101',
  'baharampur': '742101',
  'habra': '743263',
  'kharagpur': '721301',
  'shantipur': '741404',
  'dankuni': '712311',
  'dhulian': '742202',
  'ranaghat': '741201',
  'haldia': '721607',
  'raiganj': '733134',
  'krishnanagar': '741101',
  'darjeeling': '734101',
  'jalpaiguri': '735101',
  'cooch behar': '736101',

  // --- RAJASTHAN ---
  'jaipur': '302001',
  'mansarovar': '302020',
  'malviya nagar jaipur': '302017',
  'jodhpur': '342001',
  'kota': '324001',
  'bikaner': '334001',
  'ajmer': '305001',
  'udaipur': '313001',
  'bhilwara': '311001',
  'alwar': '301001',
  'bharatpur': '321001',
  'sikar': '332001',
  'pali': '306401',
  'sri ganganagar': '335001',
  'kishangarh': '305801',
  'baran': '325205',
  'dhaulpur': '328001',
  'chittorgarh': '312001',
  'beawar': '305901',
  'hanumangarh': '335512',

  // --- TELANGANA ---
  'hyderabad': '500001',
  'secunderabad': '500003',
  'hitec city': '500081',
  'gachibowli': '500032',
  'madhapur': '500081',
  'jubilee hills': '500033',
  'banjara hills': '500034',
  'kukarpally': '500072',
  'warangal': '506001',
  'nizamabad': '503001',
  'karimnagar': '505001',
  'ramagundam': '505208',
  'khammam': '507001',
  'mahbubnagar': '509001',
  'nalgonda': '508001',
  'adilabad': '504001',
  'suryapet': '508213',
  'miryalaguda': '508207',
  'siddipet': '502103',

  // --- ANDHRA PRADESH ---
  'visakhapatnam': '530001',
  'vizag': '530001',
  'vijayawada': '520001',
  'guntur': '522001',
  'nellore': '524001',
  'kurnool': '518001',
  'rajahmundry': '533101',
  'tirupati': '517501',
  'kakinada': '533001',
  'kadapa': '516001',
  'anantapur': '515001',
  'vizianagaram': '535001',
  'eluru': '534001',
  'ongole': '523001',
  'nandyal': '518501',
  'machilipatnam': '521001',
  'tenali': '522201',
  'chittoor': '517001',
  'hindupur': '515201',
  'bhimavaram': '534201',
  'srikakulam': '532001',

  // --- BIHAR ---
  'patna': '800001',
  'kankarbagh': '800020',
  'gaya': '823001',
  'bhagalpur': '812001',
  'muzaffarpur': '842001',
  'purnia': '854301',
  'darbhanga': '846001',
  'bihar sharif': '803101',
  'arrah': '802301',
  'begusarai': '851101',
  'katihar': '854105',
  'munger': '811201',
  'chhapra': '841301',
  'danapur': '801503',
  'bettiah': '845438',
  'saharsa': '852201',
  'sasaram': '821115',
  'hajipur': '844101',
  'dehri': '821307',
  'siwan': '841226',
  'motihari': '845401',

  // --- MADHYA PRADESH ---
  'indore': '452001',
  'bhopal': '462001',
  'jabalpur': '482001',
  'gwalior': '474001',
  'ujjain': '456001',
  'sagar': '470001',
  'dewas': '455001',
  'satna': '485001',
  'ratlam': '457001',
  'rewa': '486001',
  'katni': '483501',
  'singrauli': '486889',
  'burhanpur': '450331',
  'khandwa': '450001',
  'bhind': '477001',
  'chhindwara': '480001',
  'guna': '473001',
  'shivpuri': '473551',
  'vidisha': '464001',

  // --- HARYANA ---
  'gurugram': '122001',
  'gurgaon': '122001',
  'cyber city': '122002',
  'dlf phase': '122002',
  'faridabad': '121001',
  'panipat': '132103',
  'ambala': '133001',
  'yamunanagar': '135001',
  'rohtak': '124001',
  'hisar': '125001',
  'karnal': '132001',
  'sonipat': '131001',
  'panchkula': '134109',
  'bhiwani': '127021',
  'sirsa': '125055',
  'bahadurgarh': '124507',
  'jind': '126102',
  'thanesar': '136118',
  'kurukshetra': '136118',
  'kaithal': '136027',
  'rewari': '123401',
  'palwal': '121102',

  // --- PUNJAB ---
  'ludhiana': '141001',
  'amritsar': '143001',
  'jalandhar': '144001',
  'patiala': '147001',
  'bathinda': '151001',
  'mohali': '160055',
  'sas nagar': '160055',
  'hoshiarpur': '146001',
  'batala': '143505',
  'pathankot': '145001',
  'moga': '142001',
  'abohar': '152116',
  'malerkotla': '148023',
  'khanna': '141401',
  'phagwara': '144401',
  'muktsar': '152026',
  'barnala': '148101',
  'rajpura': '140401',
  'firozpur': '152002',
  'kapurthala': '144601',

  // --- KERALA ---
  'thiruvananthapuram': '695001',
  'trivandrum': '695001',
  'kochi': '682001',
  'cochin': '682001',
  'ernakulam': '682011',
  'kozhikode': '673001',
  'calicut': '673001',
  'kollam': '691001',
  'quilon': '691001',
  'thrissur': '680001',
  'kannur': '670001',
  'alappuzha': '688001',
  'alleppey': '688001',
  'kottayam': '686001',
  'palakkad': '678001',
  'manjeri': '676121',
  'thalassery': '670101',
  'ponnani': '679577',
  'malappuram': '676505',
  'kanhangad': '671315',
  'payyanur': '670307',

  // --- ODISHA ---
  'bhubaneswar': '751001',
  'cuttack': '753001',
  'rourkela': '769001',
  'berhampur': '760001',
  'sambalpur': '768001',
  'puri': '752001',
  'balasore': '756001',
  'bhadrak': '756100',
  'baripada': '757001',
  'jharsuguda': '768201',
  'jeypore': '764001',

  // --- JHARKHAND ---
  'ranchi': '834001',
  'jamshedpur': '831001',
  'dhanbad': '826001',
  'bokaro': '827001',
  'bokaro steel city': '827001',
  'deoghar': '814112',
  'phusro': '829144',
  'hazaribagh': '825301',
  'giridih': '815301',
  'ramgarh': '829122',
  'medininagar': '822101',
  'daltonganj': '822101',

  // --- CHHATTISGARH ---
  'raipur': '492001',
  'bhilai': '490001',
  'bilaspur': '495001',
  'korba': '495677',
  'rajnandgaon': '491441',
  'durg': '491001',
  'jagdalpur': '494001',
  'raigarh': '496001',
  'ambikapur': '497001',

  // --- ASSAM ---
  'guwahati': '781001',
  'dispur': '781006',
  'silchar': '788001',
  'dibrugarh': '786001',
  'jorhat': '785001',
  'nagaon': '782001',
  'tinsukia': '786125',
  'tezpur': '784001',
  'bongaigaon': '783380',

  // --- UTTARAKHAND ---
  'dehradun': '248001',
  'haridwar': '249401',
  'roorkee': '247667',
  'haldwani': '263139',
  'rudrapur': '263153',
  'kashipur': '244713',
  'rishikesh': '249201',
  'nainital': '263001',
  'mussoorie': '248179',

  // --- HIMACHAL PRADESH ---
  'shimla': '171001',
  'dharamshala': '176215',
  'solan': '173212',
  'mandi': '175001',
  'baddi': '173205',
  'kullu': '175101',
  'manali': '175131',

  // --- GOA ---
  'panaji': '403001',
  'margao': '403601',
  'vasco da gama': '403802',
  'mapusa': '403507',
  'ponda': '403401',

  // --- UNION TERRITORIES & NORTHEAST ---
  'chandigarh': '160017',
  'srinagar': '190001',
  'jammu': '180001',
  'anantnag': '192101',
  'leh': '194101',
  'kargil': '194103',
  'puducherry': '605001',
  'pondicherry': '605001',
  'karaikal': '609602',
  'port blair': '744101',
  'daman': '396210',
  'diu': '362520',
  'silvassa': '396230',
  'kavaratti': '682555',
  'gangtok': '737101',
  'agartala': '799001',
  'shillong': '793001',
  'imphal': '795001',
  'kohima': '797001',
  'dimapur': '797112',
  'aizawl': '796001',
  'itanagar': '791111'
};

/**
 * City-to-District mapping for popular localities and sub-towns
 * to auto-populate administrative District when a city/sub-town is selected.
 */
export const CITY_DISTRICT_MAP: Record<string, string> = {
  // Delhi
  'karol bagh': 'Central Delhi',
  'connaught place': 'New Delhi',
  'new delhi': 'New Delhi',
  'central delhi': 'Central Delhi',
  'daryaganj': 'Central Delhi',
  'kotla mubarakpur': 'South Delhi',
  'chandni chowk': 'North Delhi',
  'kashmiri gate': 'North Delhi',
  'civil lines': 'North Delhi',
  'timarpur': 'North Delhi',
  'model town': 'North Delhi',
  'rohini': 'North West Delhi',
  'pitampura': 'North West Delhi',
  'mangolpuri': 'North West Delhi',
  'sultanpuri': 'North West Delhi',
  'sultanpur majra': 'North West Delhi',
  'narela': 'North Delhi',
  'alipur': 'North Delhi',
  'bawana': 'North Delhi',
  'dwarka': 'South West Delhi',
  'najafgarh': 'South West Delhi',
  'delhi cantt': 'South West Delhi',
  'janakpuri': 'West Delhi',
  'uttam nagar': 'West Delhi',
  'vikas puri': 'West Delhi',
  'tilak nagar': 'West Delhi',
  'rajouri garden': 'West Delhi',
  'punjabi bagh': 'West Delhi',
  'patel nagar': 'West Delhi',
  'paschim vihar': 'West Delhi',
  'kirti nagar': 'West Delhi',
  'saket': 'South Delhi',
  'hauz khas': 'South Delhi',
  'greater kailash': 'South Delhi',
  'defence colony': 'South Delhi',
  'mehrauli': 'South Delhi',
  'vasant kunj': 'South West Delhi',
  'chanakyapuri': 'New Delhi',
  'lajpat nagar': 'South East Delhi',
  'kalkaji': 'South East Delhi',
  'okhla': 'South East Delhi',
  'okhla industrial area': 'South East Delhi',
  'badarpur': 'South East Delhi',
  'sarita vihar': 'South East Delhi',
  'shahdara': 'Shahdara',
  'seelampur': 'North East Delhi',
  'mayur vihar': 'East Delhi',
  'laxmi nagar': 'East Delhi',
  'preet vihar': 'East Delhi',
  'kondli': 'East Delhi',

  // UP
  'noida': 'Gautam Buddha Nagar',
  'greater noida': 'Gautam Buddha Nagar',
  'indirapuram': 'Ghaziabad',
  'vaishali': 'Ghaziabad',

  // Maharashtra
  'bandra': 'Mumbai Suburban',
  'andheri': 'Mumbai Suburban',
  'borivali': 'Mumbai Suburban',
  'malad': 'Mumbai Suburban',
  'kandivali': 'Mumbai Suburban',
  'goregaon': 'Mumbai Suburban',
  'chembur': 'Mumbai Suburban',
  'ghatkopar': 'Mumbai Suburban',
  'mulund': 'Mumbai Suburban',
  'vashi': 'Thane',
  'belapur': 'Thane',
  'kharghar': 'Raigad',
  'panvel': 'Raigad',
  'kalyan': 'Thane',
  'dombivli': 'Thane',
  'kalyan-dombivli': 'Thane',
  'mira-bhayandar': 'Thane',
  'bhiwandi': 'Thane',
  'vasai': 'Palghar',
  'virar': 'Palghar',
  'vasai-virar': 'Palghar',
  'ulhasnagar': 'Thane',
  'hinjewadi': 'Pune',
  'pimpri-chinchwad': 'Pune',
  'bhosari': 'Pune',
  'chakan': 'Pune',

  // Karnataka
  'whitefield': 'Bengaluru Urban',
  'electronic city': 'Bengaluru Urban',
  'koramangala': 'Bengaluru Urban',
  'indiranagar': 'Bengaluru Urban',
  'jayanagar': 'Bengaluru Urban',
  'marathahalli': 'Bengaluru Urban',
  'hsr layout': 'Bengaluru Urban',
  'hebbal': 'Bengaluru Urban',

  // Haryana
  'cyber city': 'Gurugram',
  'dlf phase': 'Gurugram',
  'bahadurgarh': 'Jhajjar'
};

/**
 * Automatically detects and returns the 6-digit postal PIN Code
 * for a given city and state.
 */
export function getPincodeForCity(stateName?: string, cityName?: string): string | null {
  if (!cityName && !stateName) return null;

  const cleanCity = (cityName || '').trim().toLowerCase().replace(/[^a-z0-9\s]/g, '');

  // 1. Direct exact lookup in CITY_PINCODES
  if (cleanCity && CITY_PINCODES[cleanCity]) {
    return CITY_PINCODES[cleanCity];
  }

  // 2. Substring matching in CITY_PINCODES (e.g. "Karol Bagh West" -> "karol bagh")
  if (cleanCity) {
    for (const [key, pin] of Object.entries(CITY_PINCODES)) {
      if (cleanCity.includes(key) || key.includes(cleanCity)) {
        return pin;
      }
    }
  }

  // 3. Fallback to state default PIN code
  if (stateName && stateName.trim()) {
    const qState = stateName.trim().toLowerCase();
    for (const [sKey, sPin] of Object.entries(STATE_DEFAULT_PINCODES)) {
      if (sKey.toLowerCase() === qState || qState.includes(sKey.toLowerCase())) {
        return sPin;
      }
    }
    // Check known state synonyms
    if (qState.includes('delhi')) return STATE_DEFAULT_PINCODES['Delhi'];
    if (qState.includes('odisha') || qState.includes('orissa')) return STATE_DEFAULT_PINCODES['Odisha'];
    if (qState.includes('pondicherry') || qState.includes('puducherry')) return STATE_DEFAULT_PINCODES['Puducherry'];
  }

  return null;
}

/**
 * Automatically detects the administrative district for a given city/locality.
 */
export function getDistrictForCity(stateName?: string, cityName?: string): string | null {
  if (!cityName) return null;
  const cleanCity = cityName.trim().toLowerCase().replace(/[^a-z0-9\s]/g, '');

  if (CITY_DISTRICT_MAP[cleanCity]) {
    return CITY_DISTRICT_MAP[cleanCity];
  }

  for (const [key, dist] of Object.entries(CITY_DISTRICT_MAP)) {
    if (cleanCity.includes(key) || key.includes(cleanCity)) {
      return dist;
    }
  }

  // If city name exactly matches a known district in this state, use that!
  if (stateName) {
    const districts = getDistrictsForState(stateName);
    const matched = districts.find(d => d.toLowerCase() === cityName.trim().toLowerCase());
    if (matched) return matched;
  }

  return null;
}

/**
 * Reverse lookup: Given a 6-digit postal PIN Code, detect the State, District, and City.
 */
export function lookupLocationByPincode(pin: string): { state: string; city: string; district?: string } | null {
  if (!pin) return null;
  const cleanPin = pin.trim().replace(/\D/g, '');
  if (cleanPin.length !== 6) return null;

  // 1. Direct match in reverse CITY_PINCODES
  for (const [cityKey, p] of Object.entries(CITY_PINCODES)) {
    if (p === cleanPin) {
      // Find state containing this city
      for (const [state, cities] of Object.entries(INDIAN_STATE_CITIES)) {
        const found = cities.find(c => c.toLowerCase() === cityKey);
        if (found) {
          const district = getDistrictForCity(state, found) || undefined;
          return {
            state,
            city: found,
            district
          };
        }
      }
    }
  }

  // 2. Postal prefix lookup (Postal Circles of India)
  const prefix2 = cleanPin.substring(0, 2);
  const prefix3 = cleanPin.substring(0, 3);

  // Delhi (11)
  if (prefix2 === '11') {
    return { state: 'Delhi', city: 'New Delhi', district: 'Central Delhi' };
  }
  // Haryana (12, 13)
  if (prefix2 === '12' || prefix2 === '13') {
    if (prefix3 === '122') return { state: 'Haryana', city: 'Gurugram', district: 'Gurugram' };
    if (prefix3 === '121') return { state: 'Haryana', city: 'Faridabad', district: 'Faridabad' };
    if (prefix3 === '134') return { state: 'Haryana', city: 'Panchkula', district: 'Panchkula' };
    if (prefix3 === '132') return { state: 'Haryana', city: 'Panipat', district: 'Panipat' };
    return { state: 'Haryana', city: 'Rohtak', district: 'Rohtak' };
  }
  // Punjab (14, 15)
  if (prefix2 === '14' || prefix2 === '15') {
    if (prefix3 === '141') return { state: 'Punjab', city: 'Ludhiana', district: 'Ludhiana' };
    if (prefix3 === '143') return { state: 'Punjab', city: 'Amritsar', district: 'Amritsar' };
    return { state: 'Punjab', city: 'Ludhiana', district: 'Ludhiana' };
  }
  // Chandigarh (16)
  if (prefix2 === '16') {
    return { state: 'Chandigarh', city: 'Chandigarh', district: 'Chandigarh' };
  }
  // Himachal Pradesh (17)
  if (prefix2 === '17') {
    return { state: 'Himachal Pradesh', city: 'Shimla', district: 'Shimla' };
  }
  // Jammu & Kashmir / Ladakh (18, 19)
  if (prefix2 === '18') {
    return { state: 'Jammu and Kashmir', city: 'Jammu', district: 'Jammu' };
  }
  if (prefix2 === '19') {
    if (prefix3 === '194') return { state: 'Ladakh', city: 'Leh', district: 'Leh' };
    return { state: 'Jammu and Kashmir', city: 'Srinagar', district: 'Srinagar' };
  }
  // Uttar Pradesh & Uttarakhand (20 - 28)
  if (prefix2 >= '20' && prefix2 <= '28') {
    if (prefix3 === '201') return { state: 'Uttar Pradesh', city: 'Noida', district: 'Gautam Buddha Nagar' };
    if (prefix3 === '208') return { state: 'Uttar Pradesh', city: 'Kanpur', district: 'Kanpur Nagar' };
    if (prefix3 === '211') return { state: 'Uttar Pradesh', city: 'Prayagraj', district: 'Prayagraj' };
    if (prefix3 === '221') return { state: 'Uttar Pradesh', city: 'Varanasi', district: 'Varanasi' };
    if (prefix3 === '226') return { state: 'Uttar Pradesh', city: 'Lucknow', district: 'Lucknow' };
    if (prefix3 === '248') return { state: 'Uttarakhand', city: 'Dehradun', district: 'Dehradun' };
    if (prefix3 === '249') return { state: 'Uttarakhand', city: 'Haridwar', district: 'Haridwar' };
    if (prefix3 === '250') return { state: 'Uttar Pradesh', city: 'Meerut', district: 'Meerut' };
    if (prefix3 === '282') return { state: 'Uttar Pradesh', city: 'Agra', district: 'Agra' };
    return { state: 'Uttar Pradesh', city: 'Lucknow', district: 'Lucknow' };
  }
  // Rajasthan (30 - 34)
  if (prefix2 >= '30' && prefix2 <= '34') {
    if (prefix3 === '302') return { state: 'Rajasthan', city: 'Jaipur', district: 'Jaipur' };
    if (prefix3 === '342') return { state: 'Rajasthan', city: 'Jodhpur', district: 'Jodhpur' };
    if (prefix3 === '324') return { state: 'Rajasthan', city: 'Kota', district: 'Kota' };
    return { state: 'Rajasthan', city: 'Jaipur', district: 'Jaipur' };
  }
  // Gujarat, DNH, DD (36 - 39)
  if (prefix2 >= '36' && prefix2 <= '39') {
    if (prefix3 === '380') return { state: 'Gujarat', city: 'Ahmedabad', district: 'Ahmedabad' };
    if (prefix3 === '395') return { state: 'Gujarat', city: 'Surat', district: 'Surat' };
    if (prefix3 === '390') return { state: 'Gujarat', city: 'Vadodara', district: 'Vadodara' };
    if (prefix3 === '382') return { state: 'Gujarat', city: 'Gandhinagar', district: 'Gandhinagar' };
    return { state: 'Gujarat', city: 'Ahmedabad', district: 'Ahmedabad' };
  }
  // Maharashtra & Goa (40 - 44)
  if (prefix2 >= '40' && prefix2 <= '44') {
    if (prefix2 === '40' && prefix3 !== '403') return { state: 'Maharashtra', city: 'Mumbai', district: 'Mumbai City' };
    if (prefix3 === '403') return { state: 'Goa', city: 'Panaji', district: 'North Goa' };
    if (prefix3 === '411') return { state: 'Maharashtra', city: 'Pune', district: 'Pune' };
    if (prefix3 === '422') return { state: 'Maharashtra', city: 'Nashik', district: 'Nashik' };
    if (prefix3 === '431') return { state: 'Maharashtra', city: 'Aurangabad (Chhatrapati Sambhajinagar)', district: 'Chhatrapati Sambhajinagar' };
    if (prefix3 === '440') return { state: 'Maharashtra', city: 'Nagpur', district: 'Nagpur' };
    return { state: 'Maharashtra', city: 'Mumbai', district: 'Mumbai City' };
  }
  // Madhya Pradesh & Chhattisgarh (45 - 49)
  if (prefix2 >= '45' && prefix2 <= '49') {
    if (prefix3 === '452') return { state: 'Madhya Pradesh', city: 'Indore', district: 'Indore' };
    if (prefix3 === '462') return { state: 'Madhya Pradesh', city: 'Bhopal', district: 'Bhopal' };
    if (prefix3 === '492') return { state: 'Chhattisgarh', city: 'Raipur', district: 'Raipur' };
    if (prefix3 === '490') return { state: 'Chhattisgarh', city: 'Bhilai', district: 'Durg' };
    return { state: 'Madhya Pradesh', city: 'Bhopal', district: 'Bhopal' };
  }
  // Andhra Pradesh & Telangana (50 - 53)
  if (prefix2 >= '50' && prefix2 <= '53') {
    if (prefix2 === '50') return { state: 'Telangana', city: 'Hyderabad', district: 'Hyderabad' };
    if (prefix3 === '520') return { state: 'Andhra Pradesh', city: 'Vijayawada', district: 'NTR' };
    if (prefix3 === '530') return { state: 'Andhra Pradesh', city: 'Visakhapatnam', district: 'Visakhapatnam' };
    return { state: 'Andhra Pradesh', city: 'Vijayawada', district: 'NTR' };
  }
  // Karnataka (56 - 59)
  if (prefix2 >= '56' && prefix2 <= '59') {
    if (prefix3 === '560') return { state: 'Karnataka', city: 'Bengaluru', district: 'Bengaluru Urban' };
    if (prefix3 === '570') return { state: 'Karnataka', city: 'Mysuru', district: 'Mysuru' };
    if (prefix3 === '575') return { state: 'Karnataka', city: 'Mangaluru', district: 'Dakshina Kannada' };
    return { state: 'Karnataka', city: 'Bengaluru', district: 'Bengaluru Urban' };
  }
  // Tamil Nadu, Kerala, Lakshadweep, Puducherry (60 - 69)
  if (prefix2 >= '60' && prefix2 <= '69') {
    if (prefix3 === '600') return { state: 'Tamil Nadu', city: 'Chennai', district: 'Chennai' };
    if (prefix3 === '641') return { state: 'Tamil Nadu', city: 'Coimbatore', district: 'Coimbatore' };
    if (prefix3 === '625') return { state: 'Tamil Nadu', city: 'Madurai', district: 'Madurai' };
    if (prefix3 === '605') return { state: 'Puducherry', city: 'Puducherry', district: 'Puducherry' };
    if (prefix3 === '682' && cleanPin.startsWith('6825')) return { state: 'Lakshadweep', city: 'Kavaratti', district: 'Lakshadweep' };
    if (prefix3 === '682') return { state: 'Kerala', city: 'Kochi', district: 'Ernakulam' };
    if (prefix3 === '695') return { state: 'Kerala', city: 'Thiruvananthapuram', district: 'Thiruvananthapuram' };
    if (prefix2 >= '67') return { state: 'Kerala', city: 'Kochi', district: 'Ernakulam' };
    return { state: 'Tamil Nadu', city: 'Chennai', district: 'Chennai' };
  }
  // West Bengal, Odisha, North-East, Andaman (70 - 79)
  if (prefix2 >= '70' && prefix2 <= '79') {
    if (prefix3 === '700') return { state: 'West Bengal', city: 'Kolkata', district: 'Kolkata' };
    if (prefix3 === '711') return { state: 'West Bengal', city: 'Howrah', district: 'Howrah' };
    if (prefix3 === '744') return { state: 'Andaman and Nicobar Islands', city: 'Port Blair', district: 'South Andaman' };
    if (prefix3 === '751') return { state: 'Odisha', city: 'Bhubaneswar', district: 'Khurda' };
    if (prefix3 === '781') return { state: 'Assam', city: 'Guwahati', district: 'Kamrup Metropolitan' };
    if (prefix3 === '791') return { state: 'Arunachal Pradesh', city: 'Itanagar', district: 'Papum Pare' };
    if (prefix3 === '793') return { state: 'Meghalaya', city: 'Shillong', district: 'East Khasi Hills' };
    if (prefix3 === '795') return { state: 'Manipur', city: 'Imphal', district: 'Imphal West' };
    if (prefix3 === '796') return { state: 'Mizoram', city: 'Aizawl', district: 'Aizawl' };
    if (prefix3 === '797') return { state: 'Nagaland', city: 'Kohima', district: 'Kohima' };
    if (prefix3 === '799') return { state: 'Tripura', city: 'Agartala', district: 'West Tripura' };
    return { state: 'West Bengal', city: 'Kolkata', district: 'Kolkata' };
  }
  // Bihar & Jharkhand (80 - 85)
  if (prefix2 >= '80' && prefix2 <= '85') {
    if (prefix3 === '800') return { state: 'Bihar', city: 'Patna', district: 'Patna' };
    if (prefix3 === '834') return { state: 'Jharkhand', city: 'Ranchi', district: 'Ranchi' };
    if (prefix3 === '831') return { state: 'Jharkhand', city: 'Jamshedpur', district: 'East Singhbhum' };
    if (prefix3 === '826') return { state: 'Jharkhand', city: 'Dhanbad', district: 'Dhanbad' };
    if (prefix3 === '823') return { state: 'Bihar', city: 'Gaya', district: 'Gaya' };
    if (prefix3 === '842') return { state: 'Bihar', city: 'Muzaffarpur', district: 'Muzaffarpur' };
    return { state: 'Bihar', city: 'Patna', district: 'Patna' };
  }

  return null;
}

