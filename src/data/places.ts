export interface PlaceGuide {
  slug: string;
  day: number;
  image: string;
  titleEn: string;
  titleHi: string;
  subtitleEn: string;
  subtitleHi: string;
  seoDescription: string;
  highlightsEn: string[];
  highlightsHi: string[];
  bodyEn: string[];
  bodyHi: string[];
  distanceTipEn: string;
  distanceTipHi: string;
}

export const PLACE_GUIDES: PlaceGuide[] = [
  {
    slug: 'chandra-sarovar-parasoli',
    day: 1,
    image: '/images/art/radha-krishna-pichwai.jpg',
    titleEn: 'Chandra Sarovar, Parasoli — Starting Seat of the Yatra',
    titleHi: 'चन्द्र सरोवर, परासौली — यात्रा का पावन शुभारंभ स्थल',
    subtitleEn: 'Adhyatm Peeth • Govardhan, Mathura',
    subtitleHi: 'अध्यात्म पीठ • गोवर्धन, मथुरा',
    seoDescription:
      'Complete guide to Chandra Sarovar, Parasoli near Govardhan (Mathura) — Surdas’s bhajan sthali, Raas Leela heritage, and starting point of the Braj 84 Kos Darshan Yatra.',
    highlightsEn: ['Adhyatm Peeth Reporting & Sankalp', 'Surdas Kuti & Raas Leela Heritage', '1.5–2 km from Govardhan Town'],
    highlightsHi: ['अध्यात्म पीठ संकल्प स्थल', 'महाकवि सूरदास की साधना स्थली', 'गोवर्धन कस्बे से मात्र 1.5–2 किमी'],
    bodyEn: [
      'Nestled peacefully in Village Parasoli beside Anyor on the southern edge of Giriraj Govardhan, Chandra Sarovar holds a singular place in Braj bhakti history. Devotees revere it as the moonlit site where Shri Krishna performed the eternal Sharad Raas, and as the lifelong bhajan sthali of the blind saint-poet Mahakavi Surdas.',
      'For the Braj 84 Kos Darshan Yatra led by Pujya Shri Pooran Prakash Kaushik Ji Maharaj, Adhyatm Peeth Chandra Sarovar serves as the sacred reporting point, Sankalp ground, and spiritual anchor before setting out on the 252-kilometre parikrama loop.',
    ],
    bodyHi: [
      'गिरिराज गोवर्धन के दक्षिणी छोर पर ग्राम परासौली में स्थित चन्द्र सरोवर बृज की रासलीला परंपरा और अष्टछाप भक्ति साहित्य में अद्वितीय स्थान रखता है। यहीं महाकवि सूरदास जी ने आजीवन पद-गान और प्रभु साधना की।',
      'पूज्य श्री पूर्ण प्रकाश कौशिक जी महाराज के पावन सानिध्य में होने वाली इस बृज चौरासी कोस दर्शन यात्रा का शुभारंभ और संकल्प यहीं अध्यात्म पीठ चन्द्र सरोवर से होता है।',
    ],
    distanceTipEn: '22–25 km from Mathura Junction (45–55 min by road) • 26 km from Vrindavan • 2 km from Govardhan Daan Ghati.',
    distanceTipHi: 'मथुरा जंक्शन से 22–25 किमी (45–55 मिनट) • वृंदावन से 26 किमी • गोवर्धन दान घाटी से 2 किमी।',
  },
  {
    slug: 'govardhan-radha-kund',
    day: 1,
    image: '/images/art/govardhan-kusum.jpg',
    titleEn: 'Govardhan Hill, Kusum Sarovar, Radha Kund & Gulal Kund',
    titleHi: 'गोवर्धन पर्वत, कुसुम सरोवर, राधा कुण्ड एवं गुलाल कुण्ड',
    subtitleEn: 'Giriraj Upavan & Arishtavan • Day 1',
    subtitleHi: 'गिरिराज उपवन व अरिष्टवन • प्रथम दिवस',
    seoDescription:
      'Explore Govardhan, Poonchri ka Lautha, Mansi Ganga, Kusum Sarovar, Radha Kund, Shyam Kund, Paitha & Gulal Kund in the Braj 84 Kos Yatra itinerary.',
    highlightsEn: ['Daan Ghati & Mansi Ganga', 'Kusum Sarovar Architecture', 'Radha Kund & Shyam Kund', 'Paitha, Shyam Dhak & Gulal Kund'],
    highlightsHi: ['दान घाटी एवं मानसी गंगा', 'कुसुम सरोवर की स्थापत्य कला', 'राधा कुण्ड एवं श्याम कुण्ड', 'पैंठा, श्याम ढाक व गुलाल कुण्ड'],
    bodyEn: [
      'Govardhan is the living embodiment of Lord Krishna’s loving protection of Braj. On Day 1, the yatra visits key sacred milestones around the hill — from Poonchri ka Lautha and Mansi Ganga to the ornate sandstone pavilions of Kusum Sarovar and the revered twin ponds of Radha Kund and Shyam Kund.',
      'Continuing westward toward Rajasthan, pilgrims experience the quieter heritage villages of Paitha, Shyam Dhak, and Gulal Kund — preserving centuries-old stories of Giriraj Dharan and spring Holi.',
    ],
    bodyHi: [
      'श्री गिरिराज गोवर्धन ब्रजवासियों पर भगवान श्री कृष्ण की असीम कृपा के साक्षात स्वरूप हैं। प्रथम दिवस में पूँछरी का लौठा, दान घाटी, मानसी गंगा, भव्य कुसुम सरोवर तथा युगल राधा-श्याम कुण्ड के दर्शन होते हैं।',
      'इसके पश्चात राजस्थान सीमा की ओर बढ़ते हुए पैंठा, श्याम ढाक और गुलाल कुण्ड जैसे शांत ऐतिहासिक स्थलों का दर्शन कराया जाता है।',
    ],
    distanceTipEn: 'Entire Day 1 belt lies within 10–18 km west and north-east of Parasoli.',
    distanceTipHi: 'प्रथम दिवस के समस्त स्थल परासौली से 10–18 किमी के दायरे में स्थित हैं।',
  },
  {
    slug: 'kamyavan-kaman',
    day: 2,
    image: '/images/art/kamyavan-kund.jpg',
    titleEn: 'Kamyavan (Kaman & Deeg, Rajasthan) — Largest of the 12 Vans',
    titleHi: 'काम्यवन (कामां व डीग, राजस्थान) — द्वादश वनों में विशालतम वन',
    subtitleEn: 'Kamyavan • Day 2',
    subtitleHi: 'काम्यवन • द्वितीय दिवस',
    seoDescription:
      'Detailed itinerary for Kamyavan in Kaman & Deeg, Rajasthan: Adi Badri, Braj Char Dham, Charan Pahari, Bhojan Thali, Madan Mohan Ji, Vimal Kund & Kameshwar Mahadev.',
    highlightsEn: ['Adi Badri & Braj Char Dham', 'Charan Pahari & Bhojan Thali', 'Madan Mohan Ji Temple (Kaman)', 'Vimal Kund & Kameshwar Mahadev'],
    highlightsHi: ['आदि बद्री एवं बृज चार धाम', 'चरण पहाड़ी व भोजन थाली', 'श्री मदन मोहन जी (कामां)', 'विमल कुण्ड व कामेश्वर महादेव'],
    bodyEn: [
      'Many tourists miss the Rajasthan side of Braj — yet Kamyavan (modern Kaman and Deeg) is the largest of the 12 principal forests and home to extraordinary sandstone hills, stepwells, and stories of Krishna’s boyhood.',
      'Here stand Adi Badri, Gangotri, Yamunotri, Har Ki Pauri and Kedarnath — manifested so the elderly parents of Krishna could receive Char Dham darshan without leaving Braj — alongside Charan Pahari, Bhojan Thali, Phisalni Shila, Vrinda Devi, Madan Mohan Ji, Vimal Kund, and guardian deity Kameshwar Mahadev.',
    ],
    bodyHi: [
      'सामान्य पर्यटक केवल मथुरा–वृंदावन घूमकर लौट जाते हैं, जबकि बृज चौरासी कोस की आत्मा काम्यवन (कामां व डीग, राजस्थान) में भी बसती है।',
      'यहाँ आदि बद्री, गंगोत्री, यमुनोत्री, हरकी पौड़ी, केदारनाथ, चरण पहाड़ी, भोजन थाली, फिसलनी शिला, वृंदा देवी, मदन मोहन जी, विमल कुण्ड एवं कामेश्वर महादेव जैसे अत्यंत दुर्लभ दर्शन होते हैं।',
    ],
    distanceTipEn: 'Deeg is ~20 km from Govardhan; Kaman lies ~18 km north of Deeg on smooth rural highways.',
    distanceTipHi: 'गोवर्धन से डीग ~20 किमी तथा डीग से कामां ~18 किमी दूरी पर स्थित है।',
  },
  {
    slug: 'barsana',
    day: 3,
    image: '/images/art/barsana-nandgaon.jpg',
    titleEn: 'Barsana — Eternal Abode of Shri Radha Rani',
    titleHi: 'बरसाना — श्री राधा रानी की दिव्य नगरी',
    subtitleEn: 'Barsana Upavan • Day 3',
    subtitleHi: 'बरसाना उपवन • तृतीय दिवस',
    seoDescription:
      'Visit Kirti Mandir, Ladli Ji (Radha Rani) Mandir, Maan Mandir, Sankhari Khor, Mor Kuti, Deh Kund & Prem Sarovar on Day 3 of the Braj 84 Kos Yatra.',
    highlightsEn: ['Kirti Mandir & Ladli Ji Mandir', 'Maan Mandir & Sankhari Khor', 'Mor Kuti & Deh Kund', 'Priya Sarovar & Prem Sarovar'],
    highlightsHi: ['कीर्ति मंदिर व श्री लाड़ली जी मंदिर', 'मान मंदिर व सांकरी खोर', 'मोर कुटी एवं देह कुण्ड', 'प्रिया व प्रेम सरोवर'],
    bodyEn: [
      'Perched over four gentle hilltops symbolizing Brahma’s four heads, Barsana radiates devotion to Srimati Radharani. Pilgrims begin with Kirti Mandir and climb gently toward Shri Radha Rani (Ladli Ji) Mandir, soaking in sweeping views of Braj plains.',
      'The route then explores Maan Mandir, Sankhari Khor, Mor Kuti, Deh Kund, and the deeply emotional waters of Priya Sarovar and Prem Sarovar.',
    ],
    bodyHi: [
      'ब्रह्मा जी के चार मुखों के प्रतीक पर्वतों पर बसा बरसाना श्री राधा रानी के अद्भुत प्रेम का केंद्र है। कीर्ति मंदिर से आरंभ होकर श्री लाड़ली जी के मुख्य दर्शन होते हैं।',
      'तत्पश्चात मान मंदिर, सांकरी खोर, मोर कुटी, देह कुण्ड, प्रिया सरोवर एवं प्रेम सरोवर की भावमय यात्रा होती है।',
    ],
    distanceTipEn: 'Kaman to Barsana is ~22 km (~40 min); Barsana to Nandgaon is ~9 km.',
    distanceTipHi: 'कामां से बरसाना ~22 किमी एवं बरसाना से नन्दगाँव ~9 किमी।',
  },
  {
    slug: 'nandgaon-kokilavan',
    day: 3,
    image: '/images/art/barsana-nandgaon.jpg',
    titleEn: 'Nandgaon, Sanket Van, Ter Kadamb & Kokila Van',
    titleHi: 'नन्दगाँव, संकेत वन, टेर कदम्ब एवं कोकिला वन',
    subtitleEn: 'Nandgaon & Sanket Upavan • Day 3',
    subtitleHi: 'नन्दगाँव व संकेत उपवन • तृतीय दिवस',
    seoDescription:
      'Discover Sanket Van, Nand Bhawan, Pavan Sarovar, Ter Kadamb, Asheshwar Mahadev, Ksheersagar Sheshshayi and Kokila Van Shani Dev on the Braj 84 Kos route.',
    highlightsEn: ['Sanket Van & Yogmaya Mandir', 'Nand Bhawan & Pavan Sarovar', 'Ter Kadamb & Asheshwar Mahadev', 'Ksheersagar Sheshshayi & Kokila Van'],
    highlightsHi: ['संकेत वन व योगमाया मंदिर', 'नन्द भवन व पावन सरोवर', 'टेर कदम्ब व आशेश्वर महादेव', 'क्षीरसागर शेषशाई व कोकिला वन'],
    bodyEn: [
      'Halfway between Barsana and Nandgaon lies Sanket Van, where Radha and Krishna met under Yogmaya’s blessing. Ascending Nandishwar Hill reveals Nand Bhawan and the expansive Pavan Sarovar below.',
      'Further north sit Ter Kadamb, Asheshwar Mahadev, the serene Sheshshayi pond, and Kokila Van — revered across North India for its Shani Dev shrine amidst peacocks and ancient trees.',
    ],
    bodyHi: [
      'बरसाना और नन्दगाँव के मध्य स्थित संकेत वन युगल सरकार के मिलन की पावन स्थली है। नन्दीश्वर पर्वत पर नन्द भवन व पावन सरोवर के भव्य दर्शन होते हैं।',
      'इसके उत्तर में टेर कदम्ब, आशेश्वर महादेव, क्षीरसागर शेषशाई तथा सुप्रसिद्ध कोकिला वन (शनिदेव मंदिर) स्थित हैं।',
    ],
    distanceTipEn: 'Kokila Van lies near Kosi Kalan, ~12 km north-east of Nandgaon.',
    distanceTipHi: 'कोकिला वन कोसीकलां के पास नन्दगाँव से ~12 किमी दूरी पर है।',
  },
  {
    slug: 'shergarh-bhandirvan',
    day: 4,
    image: '/images/art/kamyavan-kund.jpg',
    titleEn: 'Shergarh, Cheer Ghat, Bhandirvan & Bhadravan',
    titleHi: 'शेरगढ़, चीर घाट, भाण्डीर वन एवं भद्रवन',
    subtitleEn: 'Northern Yamuna Loop • Days 4–5',
    subtitleHi: 'उत्तरी यमुना वन क्षेत्र • दिवस 4–5',
    seoDescription:
      'Explore the serene off-beat groves of Braj: Garud Govind, Akshay Vat, Tapo Van, Khelan Van, Cheer Ghat, Man Sarovar, Bhandirvan & Bhadravan.',
    highlightsEn: ['Garud Govind & Akshay Vat', 'Tapo Van, Khelan Van & Cheer Ghat', 'Man Sarovar & Bhandirvan', 'Banshivat & Bhadravan'],
    highlightsHi: ['गरुड़ गोविंद व अक्षय वट', 'तपो वन, खेलन वन व चीर घाट', 'मान सरोवर व भाण्डीर वन', 'वंशीवट एवं भद्रवन'],
    bodyEn: [
      'Away from busy urban streets, the northern Yamuna loop preserves the quiet pastoral charm of old Braj — ancient banyans, sandbanks, and quiet village shrines like Garud Govind, Akshay Vat, Tapo Van, Khelan Van, Encha Dauji, Cheer Ghat, and Maghera Hanuman Ji.',
      'Across the river stand Man Sarovar, Bhandirvan (where Lord Brahma solemnized Radha-Krishna’s divine wedding beneath the ancient vat tree), Banshivat, and peaceful Bhadravan.',
    ],
    bodyHi: [
      'शहरी कोलाहल से दूर यमुना का उत्तरी किनारा प्राचीन बृज की वास्तविक शांति को संजोए हुए है — गरुड़ गोविंद, अक्षय वट, तपो वन, खेलन वन, एंचा दाऊजी, चीर घाट और मघेरा हनुमान जी।',
      'नदी पार मान सरोवर, भाण्डीर वन (श्री राधा-कृष्ण का दिव्य विवाह स्थल), वंशीवट एवं भद्रवन के अद्वितीय दर्शन होते हैं।',
    ],
    distanceTipEn: 'Connected via Kosi–Shergarh bridge & Mant road toward Vrindavan.',
    distanceTipHi: 'कोसी–शेरगढ़ मार्ग एवं मांट सेतु द्वारा वृंदावन से सुगम रूप से जुड़ा है।',
  },
  {
    slug: 'vrindavan',
    day: 5,
    image: '/images/art/vrindavan-yamuna.jpg',
    titleEn: 'Old Heritage Vrindavan & Belvan',
    titleHi: 'प्राचीन वृंदावन मंदिर दर्शन एवं बेलवन',
    subtitleEn: 'Vrindavan & Belvan • Day 5',
    subtitleHi: 'वृंदावन एवं बेलवन • पंचम दिवस',
    seoDescription:
      'Guided heritage darshan of Banke Bihari, Radha Vallabh, Radha Raman, Radha Damodar, Seva Kunj, Nidhivan, Prem Mandir & Belvan during Braj 84 Kos Yatra.',
    highlightsEn: ['Banke Bihari & Radha Vallabh', 'Radha Raman & Radha Damodar', 'Seva Kunj & Nidhivan', 'Prem Mandir & Belvan'],
    highlightsHi: ['बांके बिहारी व राधा वल्लभ', 'राधा रमण व राधा दामोदर', 'सेवा कुंज व निधिवन', 'प्रेम मंदिर एवं बेलवन'],
    bodyEn: [
      'Rather than rushing solely through outer modern landmarks, our heritage itinerary dives into the soul of old Vrindavan — visiting the revered Sapta Devalaya lineage temples including Banke Bihari, Radha Vallabh, Radha Raman, and Radha Damodar, alongside Seva Kunj and Nidhivan.',
      'Evening light at Prem Mandir complements the peaceful morning forest darshan at Belvan across the Yamuna, where Goddess Lakshmi once performed austerity.',
    ],
    bodyHi: [
      'हमारी यात्रा केवल आधुनिक बाहरी मंदिरों तक सीमित नहीं रहती, बल्कि प्राचीन वृंदावन की आध्यात्मिक आत्मा — बांके बिहारी, राधा वल्लभ, राधा रमण, राधा दामोदर, सेवा कुंज और निधिवन के दर्शन कराती है।',
      'साथ ही भव्य प्रेम मंदिर एवं यमुना पार स्थित बेलवन (बिल्ववन) का पावन दर्शन शामिल है।',
    ],
    distanceTipEn: 'Mathura Junction to Vrindavan is ~12 km; Belvan sits across the Yamuna east bank.',
    distanceTipHi: 'मथुरा जंक्शन से वृंदावन ~12 किमी तथा बेलवन यमुना के पूर्वी तट पर स्थित है।',
  },
  {
    slug: 'gokul-mahavan-mathura',
    day: 6,
    image: '/images/art/mathura-vishram-ghat.jpg',
    titleEn: 'Raval, Dauji, Gokul–Mahavan & Mathura (Vishram Ghat)',
    titleHi: 'रावल, दाऊजी, गोकुल–महावन एवं मथुरा (विश्राम घाट)',
    subtitleEn: 'Eastern Yamuna Bank & Purnahuti • Days 6–7',
    subtitleHi: 'पूर्वी तट एवं यात्रा पूर्णाहुति • दिवस 6–7',
    seoDescription:
      'Complete guide to Raval, Lohavan, Baldeo Dauji, Brahmand Ghat, Chaurasi Khamba, Raman Reti, Krishna Janmabhoomi, Dwarkadhish & Vishram Ghat.',
    highlightsEn: ['Raval, Lohavan & Baldeo Dauji', 'Brahmand Ghat & Chaurasi Khamba', 'Raman Reti & Raskhan Samadhi', 'Janmabhoomi, Dwarkadhish & Vishram Ghat'],
    highlightsHi: ['रावल, लोहवन व बलदेव दाऊजी', 'ब्रह्माण्ड घाट व चौरासी खम्बा', 'रमण रेती व रसखान समाधि', 'जन्मभूमि, द्वारिकाधीश व विश्राम घाट'],
    bodyEn: [
      'Day 6 journeys through the tender childhood realm on the eastern bank of Yamuna: Raval (Radha Rani’s birthplace), Lohavan forest, the monumental Dauji Maharaj temple of Baldeo, Brahmand Ghat, Chaurasi Khamba (84-pillared Nand Bhavan), and the soft golden sands of Raman Reti.',
      'Day 7 completes the full 84 Kos circle in Mathura — pausing at Shantanu Kund, Shri Krishna Janmabhoomi, and Dwarkadhish Mandir before the emotional closing Yamuna Pujan, Sankalp Purnahuti, and Maha Aarti at historic Vishram Ghat.',
    ],
    bodyHi: [
      'छठे दिवस यमुना के पूर्वी तट पर बाल लीलाओं की पावन भूमि — रावल, लोहवन, बलदेव दाऊजी महाराज, चिंता हरण महादेव, ब्रह्माण्ड घाट, ऊखल बंधन, चौरासी खम्बा, रमण रेती एवं रसखान समाधि के दर्शन होते हैं।',
      'सातवें दिन मथुरा में शान्तनु कुण्ड, श्रीकृष्ण जन्मभूमि, द्वारिकाधीश मंदिर दर्शन के पश्चात ऐतिहासिक विश्राम घाट पर यमुना पूजन, संकल्प पूर्णाहुति व महाआरती के साथ चौरासी कोस यात्रा पूर्ण होती है।',
    ],
    distanceTipEn: 'Gokul is ~12 km south-east of Mathura; Baldeo (Dauji) is ~22 km south-east.',
    distanceTipHi: 'गोकुल मथुरा से ~12 किमी तथा बलदेव (दाऊजी) ~22 किमी दूरी पर है।',
  },
];
