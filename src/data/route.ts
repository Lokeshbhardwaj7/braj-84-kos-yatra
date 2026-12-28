export type StopSource = 'playlist' | 'heritage';

export interface YatraStop {
  seq: number;
  day: number;
  nameEn: string;
  nameHi: string;
  regionEn: string;
  regionHi: string;
  vanTag?: string;
  source: StopSource;
  leelaEn: string;
  leelaHi: string;
  // Coordinates on antique Braj Mandal SVG map (viewBox 0 0 800 680)
  x: number;
  y: number;
  placeSlug: string;
}

export interface YatraDay {
  day: number;
  titleEn: string;
  titleHi: string;
  sectorEn: string;
  sectorHi: string;
  nightHaltEn: string;
  nightHaltHi: string;
  placeSlug: string;
  hubX: number;
  hubY: number;
  summaryEn: string;
  summaryHi: string;
}

export const YATRA_DAYS: YatraDay[] = [
  {
    day: 1,
    titleEn: 'Govardhan & Parasoli',
    titleHi: 'गोवर्धन एवं परासौली (शुभारंभ व संकल्प)',
    sectorEn: 'South-West Braj • Start & Sankalp',
    sectorHi: 'दक्षिण-पश्चिम बृज • आरंभ व संकल्प',
    nightHaltEn: 'Govardhan / Parasoli',
    nightHaltHi: 'गोवर्धन / परासौली',
    placeSlug: 'chandra-sarovar-parasoli',
    hubX: 300,
    hubY: 472,
    summaryEn:
      'Reporting and sankalp at Adhyatm Peeth Chandra Sarovar, Parasoli (sacred Raas & Surdas seat), followed by Giriraj Govardhan landmarks, Kusum Sarovar, Radha Kund, Paitha & Gulal Kund.',
    summaryHi:
      'अध्यात्म पीठ चन्द्र सरोवर, परासौली में स्वागत व संकल्प; तदुपरांत गिरिराज गोवर्धन, कुसुम सरोवर, राधा कुण्ड, पैंठा, श्याम ढाक एवं गुलाल कुण्ड दर्शन।',
  },
  {
    day: 2,
    titleEn: 'Kamyavan (Deeg & Kaman)',
    titleHi: 'काम्यवन (डीग एवं कामां, राजस्थान)',
    sectorEn: 'Far West Braj • Rajasthan Sector',
    sectorHi: 'पश्चिम बृज • राजस्थान क्षेत्र',
    nightHaltEn: 'Kaman / Barsana Road',
    nightHaltHi: 'कामां / बरसाना मार्ग',
    placeSlug: 'kamyavan-kaman',
    hubX: 145,
    hubY: 365,
    summaryEn:
      'Crossing into the largest of the 12 sacred forests — Kamyavan. Darshan of Deeg Hanuman Ji, Adi Badri, Braj Char Dham, Charan Pahari, Bhojan Thali, Madan Mohan Ji, Vimal Kund & Kameshwar Mahadev.',
    summaryHi:
      'द्वादश वनों में सबसे विशाल काम्यवन क्षेत्र — डीग हनुमान जी, आदि बद्री, बृज चार धाम, चरण पहाड़ी, भोजन थाली, मदन मोहन जी, विमल कुण्ड एवं कामेश्वर महादेव।',
  },
  {
    day: 3,
    titleEn: 'Barsana & Nandgaon',
    titleHi: 'बरसाना एवं नन्दगाँव',
    sectorEn: 'North-West Braj • Radha–Krishna Hills',
    sectorHi: 'उत्तर-पश्चिम बृज • राधा-कृष्ण लीला स्थल',
    nightHaltEn: 'Nandgaon / Kosi',
    nightHaltHi: 'नन्दगाँव / कोसी',
    placeSlug: 'barsana',
    hubX: 222,
    hubY: 222,
    summaryEn:
      'Ascending Shri Radha Rani’s home in Barsana (Kirti Mandir, Ladli Ji, Maan Mandir, Mor Kuti) and flowing through Sanket Van to Nand Bhawan, Ter Kadamb, Ksheersagar Sheshshayi & Kokila Van.',
    summaryHi:
      'श्री राधा रानी की नगरी बरसाना (कीर्ति मंदिर, लाड़ली जी, मोर कुटी, प्रिया-प्रेम सरोवर) से संकेत वन होते हुए नन्द भवन, टेर कदम्ब, शेषशाई एवं कोकिला वन।',
  },
  {
    day: 4,
    titleEn: 'Kosi, Shergarh & Yamuna North',
    titleHi: 'कोसी, शेरगढ़ एवं यमुना उत्तरी तट',
    sectorEn: 'Northern Braj • Ancient Forests & Ghats',
    sectorHi: 'उत्तरी बृज • प्राचीन वन एवं घाट',
    nightHaltEn: 'Shergarh / Vrindavan Road',
    nightHaltHi: 'शेरगढ़ / वृंदावन मार्ग',
    placeSlug: 'shergarh-bhandirvan',
    hubX: 430,
    hubY: 138,
    summaryEn:
      'Serene forest loop tracing Krishna’s grazing and childhood pastimes: Garud Govind, ancient Akshay Vat, Tapo Van, Khelan Van, Encha Dauji, Cheer Ghat & Maghera Hanuman Ji.',
    summaryHi:
      'यमुना के उत्तरी शांत अंचल में गरुड़ गोविंद, अक्षय वट, तपो वन, खेलन वन, एंचा दाऊजी, चीर घाट, मनसा देवी एवं मघेरा हनुमान जी दर्शन।',
  },
  {
    day: 5,
    titleEn: 'Vrindavan & Across-Yamuna Vans',
    titleHi: 'वृंदावन एवं यमुना पार के पावन वन',
    sectorEn: 'North-East Braj • Core Raas & Marriage Vans',
    sectorHi: 'उत्तर-पूर्व बृज • रास एवं दिव्य विवाह वन',
    nightHaltEn: 'Vrindavan',
    nightHaltHi: 'वृंदावन',
    placeSlug: 'vrindavan',
    hubX: 556,
    hubY: 262,
    summaryEn:
      'Heart of Bhakti: Banke Bihari, Radha Vallabh, Radha Raman, Radha Damodar, Seva Kunj, Nidhivan & Prem Mandir — crossing Yamuna to Man Sarovar, Bhandirvan, Banshivat, Bhadravan & Belvan.',
    summaryHi:
      'बांके बिहारी, राधा वल्लभ, राधा रमण, राधा दामोदर, सेवा कुंज, निधिवन एवं प्रेम मंदिर के साथ यमुना पार मान सरोवर, भाण्डीर वन, वंशीवट, भद्रवन व बेलवन।',
  },
  {
    day: 6,
    titleEn: 'Raval, Dauji & Gokul–Mahavan',
    titleHi: 'रावल, दाऊजी एवं गोकुल–महावन',
    sectorEn: 'South-East Braj • Eastern Yamuna Bank',
    sectorHi: 'दक्षिण-पूर्व बृज • यमुना पूर्वी तट',
    nightHaltEn: 'Gokul / Mathura',
    nightHaltHi: 'गोकुल / मथुरा',
    placeSlug: 'gokul-mahavan-mathura',
    hubX: 576,
    hubY: 468,
    summaryEn:
      'Eastern bank treasures: Raval (Radha Rani’s birthplace), Lohavan, Baldeo Dauji Maharaj, Chinta Haran Mahadev, Brahmand Ghat, Ukhal Bandhan, Chaurasi Khamba, Raman Reti & Raskhan Samadhi.',
    summaryHi:
      'रावल, लोहवन, बलदेव दाऊजी महाराज, चिंता हरण महादेव, ब्रह्माण्ड घाट, ऊखल बंधन, चौरासी खम्बा, रमण रेती, रसखान समाधि एवं चंद्रावली माता दर्शन।',
  },
  {
    day: 7,
    titleEn: 'Mathura Heritage & Purnahuti',
    titleHi: 'मथुरा दर्शन एवं पूर्णाहुति',
    sectorEn: 'Center-East Braj • Completion Loop',
    sectorHi: 'मध्य-पूर्व बृज • यात्रा समापन व महाआरती',
    nightHaltEn: 'Departure after Purnahuti',
    nightHaltHi: 'पूर्णाहुति उपरांत प्रस्थान',
    placeSlug: 'gokul-mahavan-mathura',
    hubX: 438,
    hubY: 416,
    summaryEn:
      'Closing the sacred 84 Kos circle via Shantanu Kund (Satoha), Shri Krishna Janmabhoomi, Dwarkadhish Mandir, and final Yamuna Pujan, Sankalp Purnahuti & Maha Aarti at Vishram Ghat.',
    summaryHi:
      'शान्तनु कुण्ड (सतोहा), श्रीकृष्ण जन्मभूमि, द्वारिकाधीश मंदिर दर्शन तथा विश्राम घाट पर यमुना पूजन, संकल्प पूर्णाहुति व महाआरती के साथ पावन यात्रा समापन।',
  },
];

// Complete 58-stop clockwise geographic sequence merging Maharaj Ji's playlist + researched 84 Kos landmarks
export const YATRA_STOPS: YatraStop[] = [
  // DAY 1 — Govardhan & Parasoli
  { seq: 1, day: 1, nameEn: 'Thakur Shri BrajVallabh Lalji Mandir (Parasoli)', nameHi: 'ठाकुर श्री बृज वल्लभ लालजी मंदिर (चन्द्र सरोवर, परासौली)', regionEn: 'Govardhan • Start Pin', regionHi: 'गोवर्धन • शुभारंभ स्थल', vanTag: 'Adhyatm Peeth', source: 'playlist', leelaEn: 'Exact starting & sankalp temple (27.4794° N, 77.4698° E) beside Chandra Sarovar — sacred Raas & Surdas sthali.', leelaHi: 'अध्यात्म पीठ की पावन स्थली व यात्रा का मुख्य शुभारंभ एवं संकल्प मंदिर (चन्द्र सरोवर, परासौली)।', x: 298, y: 492, placeSlug: 'chandra-sarovar-parasoli' },
  { seq: 2, day: 1, nameEn: 'Jatipura & Poonchri ka Lautha', nameHi: 'जतीपुरा एवं पूँछरी का लौठा', regionEn: 'Govardhan', regionHi: 'गोवर्धन', source: 'heritage', leelaEn: 'Southern edge of Giriraj Ji where Krishna’s devoted friend Lautha still awaits Him since Dwapara Yuga.', leelaHi: 'गिरिराज तलहटी में जहाँ सखा लौठा आज भी श्री कृष्ण की प्रतीक्षा में विराजमान माने जाते हैं।', x: 270, y: 505, placeSlug: 'govardhan-radha-kund' },
  { seq: 3, day: 1, nameEn: 'Daan Ghati & Mansi Ganga', nameHi: 'दान घाटी एवं मानसी गंगा', regionEn: 'Govardhan', regionHi: 'गोवर्धन', source: 'heritage', leelaEn: 'Heart of Govardhan town; Mansi Ganga was manifested by Lord Krishna’s mind for Nanda Baba’s holy bath.', leelaHi: 'श्री गिरिराज का प्रमुख केंद्र जहाँ प्रभु ने नन्द बाबा हेतु मानस से गंगा प्रकट की थी।', x: 306, y: 458, placeSlug: 'govardhan-radha-kund' },
  { seq: 4, day: 1, nameEn: 'Kusum Sarovar', nameHi: 'कुसुम सरोवर', regionEn: 'Govardhan', regionHi: 'गोवर्धन', source: 'heritage', leelaEn: 'Exquisite sandstone reservoir surrounded by kadamba groves where gopis gathered flowers for Radha-Krishna.', leelaHi: 'ऐतिहासिक बलुआ पत्थर से निर्मित कुण्ड जहाँ गोपियाँ राधा-कृष्ण हेतु पुष्प चयन करती थीं।', x: 332, y: 432, placeSlug: 'govardhan-radha-kund' },
  { seq: 5, day: 1, nameEn: 'Radha Kund & Shyam Kund', nameHi: 'राधा कुण्ड एवं श्याम कुण्ड', regionEn: 'Govardhan', regionHi: 'गोवर्धन', vanTag: 'Arishtavan', source: 'heritage', leelaEn: 'Revered twin sacred ponds considered the supreme pilgrimage site in Gaudiya & Braj Vaishnava tradition.', leelaHi: 'बृज मंडल के सर्वोच्च पावन युगल कुण्ड जो अरिष्टवन उपवन क्षेत्र में स्थित हैं।', x: 356, y: 416, placeSlug: 'govardhan-radha-kund' },
  { seq: 6, day: 1, nameEn: 'Paitha (Paith Gram)', nameHi: 'पैंठा ग्राम', regionEn: 'Govardhan', regionHi: 'गोवर्धन', source: 'playlist', leelaEn: 'Ancient shelter cave site where villagers took refuge when Lord Krishna lifted Mount Govardhan.', leelaHi: 'वह पावन ग्राम जहाँ गिरिराज धारण के समय ब्रजवासियों ने शरण ली थी।', x: 256, y: 468, placeSlug: 'govardhan-radha-kund' },
  { seq: 7, day: 1, nameEn: 'Shyam Dhak', nameHi: 'श्याम ढाक', regionEn: 'Govardhan', regionHi: 'गोवर्धन', source: 'playlist', leelaEn: 'Sacred forest grove of palash/dhak trees on the western Govardhan approach associated with Krishna’s plays.', leelaHi: 'गोवर्धन पश्चिम मार्ग का शांत ढाक वन जो प्रभु की लीलाओं से पवित्र है।', x: 226, y: 454, placeSlug: 'govardhan-radha-kund' },
  { seq: 8, day: 1, nameEn: 'Gulal Kund', nameHi: 'गुलाल कुण्ड', regionEn: 'Govardhan', regionHi: 'गोवर्धन', source: 'playlist', leelaEn: 'Peaceful historic pond near Gantholi where Radha-Krishna played joyful spring Holi with gulal colors.', leelaHi: 'गाँठौली के समीप पावन कुण्ड जहाँ युगल सरकार ने गुलाल के साथ होली खेली।', x: 204, y: 432, placeSlug: 'govardhan-radha-kund' },

  // DAY 2 — Kamyavan (Rajasthan)
  { seq: 9, day: 2, nameEn: 'Deeg Hanuman Ji', nameHi: 'डीग हनुमान जी', regionEn: 'Deeg, Rajasthan', regionHi: 'डीग, राजस्थान', source: 'playlist', leelaEn: 'Gateway darshan entering the Rajasthan leg of Braj Mandal near historic Deeg.', leelaHi: 'राजस्थान बृज क्षेत्र के प्रवेश पर पावन हनुमान जी दर्शन।', x: 170, y: 422, placeSlug: 'kamyavan-kaman' },
  { seq: 10, day: 2, nameEn: 'Adi Badri', nameHi: 'आदि बद्री', regionEn: 'Kaman, Rajasthan', regionHi: 'कामां, राजस्थान', vanTag: 'Kamyavan', source: 'playlist', leelaEn: 'Ancient hilltop shrine manifested by Krishna so Nanda & Yashoda could have Badrinath darshan right in Braj.', leelaHi: 'माता यशोदा व नन्द बाबा के दर्शनार्थ प्रभु द्वारा बृज में ही प्रकट किए गए बद्रीनाथ धाम।', x: 122, y: 400, placeSlug: 'kamyavan-kaman' },
  { seq: 11, day: 2, nameEn: 'Braj Char Dham (Gangotri, Yamunotri, Har Ki Pauri, Kedarnath)', nameHi: 'गंगोत्री, यमुनोत्री, हरकी पौड़ी व केदारनाथ', regionEn: 'Kaman, Rajasthan', regionHi: 'कामां, राजस्थान', vanTag: 'Kamyavan', source: 'playlist', leelaEn: 'Sacred Braj hill sites where all major Himalayan tirthas reside for the elders of Braj.', leelaHi: 'बृज भूमि में ही संपूर्ण चार धाम के पावन दर्शन व पुण्य लाभ।', x: 106, y: 368, placeSlug: 'kamyavan-kaman' },
  { seq: 12, day: 2, nameEn: 'Charan Pahari', nameHi: 'चरण पहाड़ी', regionEn: 'Kaman, Rajasthan', regionHi: 'कामां, राजस्थान', vanTag: 'Kamyavan', source: 'playlist', leelaEn: 'Rocky ridge bearing divine footprints impressed when rocks melted at the sound of Krishna’s flute.', leelaHi: 'पवित्र शिलाएँ जहाँ मुरली की मधुर तान सुनकर पाषाण पिघल गए और प्रभु के चरण अंकित हो गए।', x: 120, y: 336, placeSlug: 'kamyavan-kaman' },
  { seq: 13, day: 2, nameEn: 'Bhojan Thali & Phisalni Shila', nameHi: 'भोजन थाली एवं फिसलनी शिला', regionEn: 'Kaman, Rajasthan', regionHi: 'कामां, राजस्थान', vanTag: 'Kamyavan', source: 'playlist', leelaEn: 'Where Krishna shared midday feasts with cowherd friends and slid playfully down smooth rock slopes.', leelaHi: 'सखाओं संग बाल गोपाल की भोजन लीला व फिसलनी शिला क्रीड़ा स्थली।', x: 138, y: 312, placeSlug: 'kamyavan-kaman' },
  { seq: 14, day: 2, nameEn: 'Vrinda Devi & Chandra Mohan Ji', nameHi: 'वृंदा देवी एवं चन्द्र मोहन जी', regionEn: 'Kaman, Rajasthan', regionHi: 'कामां, राजस्थान', vanTag: 'Kamyavan', source: 'playlist', leelaEn: 'Revered shrines in Kamyavan honoring Vrinda Devi, guardian of Vrindavan’s groves, and Chandra Mohan Ji.', leelaHi: 'काम्यवन में माँ वृंदा देवी एवं श्री चन्द्र मोहन जी के प्राचीन दर्शन।', x: 158, y: 328, placeSlug: 'kamyavan-kaman' },
  { seq: 15, day: 2, nameEn: 'Madan Mohan Ji (Kaman)', nameHi: 'मदन मोहन जी (कामां)', regionEn: 'Kaman, Rajasthan', regionHi: 'कामां, राजस्थान', vanTag: 'Kamyavan', source: 'playlist', leelaEn: 'Historic temple in the heart of Kaman town treasured in Pushtimarg and Vaishnava heritage.', leelaHi: 'कामां नगर का अत्यंत प्रसिद्ध एवं प्राचीन श्री मदन मोहन जी मंदिर।', x: 168, y: 356, placeSlug: 'kamyavan-kaman' },
  { seq: 16, day: 2, nameEn: 'Vimal Kund & Kameshwar Mahadev', nameHi: 'विमल कुण्ड एवं कामेश्वर महादेव', regionEn: 'Kaman, Rajasthan', regionHi: 'कामां, राजस्थान', vanTag: 'Kamyavan', source: 'playlist', leelaEn: 'Sacred bathing pond of Kamyavan flanked by Kameshwar Mahadev, one of Braj’s four guardian Shiva shrines.', leelaHi: 'काम्यवन का पावन विमल कुण्ड व बृज के चार दिग्पाल शिव मंदिरों में एक कामेश्वर महादेव।', x: 184, y: 332, placeSlug: 'kamyavan-kaman' },
  { seq: 17, day: 2, nameEn: 'Naga Baba Kadam Khandi', nameHi: 'नागा बाबा कदम खण्डी', regionEn: 'Kaman–Barsana', regionHi: 'कामां–बरसाना', source: 'playlist', leelaEn: 'Serene kadamba forest hermitage known for saints’ penance and peaceful atmosphere.', leelaHi: 'संतों की तपस्थली व कदम वृक्षों से आच्छादित अत्यंत शांत स्थान।', x: 196, y: 298, placeSlug: 'kamyavan-kaman' },

  // DAY 3 — Barsana & Nandgaon
  { seq: 18, day: 3, nameEn: 'Kirti Mandir (Barsana)', nameHi: 'कीर्ति मंदिर (बरसाना)', regionEn: 'Barsana', regionHi: 'बरसाना', source: 'playlist', leelaEn: 'Grand marble shrine dedicated to Mother Kirti holding baby Radha Rani.', leelaHi: 'माता कीर्ति एवं बाल राधा रानी को समर्पित भव्य व आकर्षक मंदिर।', x: 208, y: 266, placeSlug: 'barsana' },
  { seq: 19, day: 3, nameEn: 'Shri Radha Rani (Ladli Ji) Mandir', nameHi: 'श्री राधा रानी (लाड़ली जी) मंदिर', regionEn: 'Barsana', regionHi: 'बरसाना', vanTag: 'Barsana Upavan', source: 'playlist', leelaEn: 'Iconic hilltop palace temple of Shri Radha Rani overlooking the whole town of Barsana.', leelaHi: 'ब्रह्मगिरि पर्वत पर विराजमान बृज की अधिष्ठात्री श्री राधा रानी का भव्य मुख्य मंदिर।', x: 222, y: 236, placeSlug: 'barsana' },
  { seq: 20, day: 3, nameEn: 'Maan Mandir & Sankhari Khor', nameHi: 'मान मंदिर एवं सांकरी खोर', regionEn: 'Barsana', regionHi: 'बरसाना', source: 'heritage', leelaEn: 'Sacred ridge of Radha’s playful maan and the storied narrow lane of Barsana’s spring pastimes.', leelaHi: 'मान लीला की स्थली और बृज की प्रसिद्ध होली लीला की संकरी गली।', x: 236, y: 218, placeSlug: 'barsana' },
  { seq: 21, day: 3, nameEn: 'Mor Kuti', nameHi: 'मोर कुटी', regionEn: 'Barsana', regionHi: 'बरसाना', source: 'playlist', leelaEn: 'Where Lord Krishna danced like a peacock to please Shri Radha Rani on the sunlit ridge.', leelaHi: 'जहाँ श्री राधा रानी को प्रसन्न करने हेतु श्यामसुंदर ने मोर रूप धारण कर नृत्य किया।', x: 250, y: 236, placeSlug: 'barsana' },
  { seq: 22, day: 3, nameEn: 'Deh Kund', nameHi: 'देह कुण्ड', regionEn: 'Barsana', regionHi: 'बरसाना', source: 'playlist', leelaEn: 'Peaceful historic kund linked with deep devotional traditions near Barsana hills.', leelaHi: 'बरसाना पहाड़ी के समीप अत्यंत शांत एवं प्राचीन पावन कुण्ड।', x: 258, y: 254, placeSlug: 'barsana' },
  { seq: 23, day: 3, nameEn: 'Priya Sarovar & Prem Sarovar', nameHi: 'प्रिया सरोवर एवं प्रेम सरोवर', regionEn: 'Barsana–Nandgaon', regionHi: 'बरसाना–नन्दगाँव', source: 'playlist', leelaEn: 'Beloved pond said to have sprung from the tears of divine love between Radha and Krishna.', leelaHi: 'राधा-कृष्ण के अद्वितीय प्रेम की अश्रुधारा से प्रकट हुआ अत्यंत भावमय सरोवर।', x: 274, y: 224, placeSlug: 'barsana' },
  { seq: 24, day: 3, nameEn: 'Sanket Van & Yogmaya Mandir', nameHi: 'संकेत वन एवं योगमाया मंदिर', regionEn: 'Sanket', regionHi: 'संकेत', vanTag: 'Sanket Upavan', source: 'playlist', leelaEn: 'Midway grove between Barsana and Nandgaon where the divine couple met by secret signal.', leelaHi: 'बरसाना व नन्दगाँव के मध्य वह उपवन जहाँ युगल सरकार की संकेत से भेंट होती थी।', x: 290, y: 204, placeSlug: 'nandgaon-kokilavan' },
  { seq: 25, day: 3, nameEn: 'Nand Bhawan (Nandgaon)', nameHi: 'नन्द भवन (नन्दगाँव)', regionEn: 'Nandgaon', regionHi: 'नन्दगाँव', vanTag: 'Nandgaon Upavan', source: 'playlist', leelaEn: 'Revered hill temple of Nanda Baba, Mother Yashoda, Krishna & Balarama.', leelaHi: 'नंदीश्वर पर्वत पर स्थित बाबा नन्द, मैया यशोदा, कृष्ण व बलराम का मुख्य मंदिर।', x: 308, y: 184, placeSlug: 'nandgaon-kokilavan' },
  { seq: 26, day: 3, nameEn: 'Pavan Sarovar', nameHi: 'पावन सरोवर', regionEn: 'Nandgaon', regionHi: 'नन्दगाँव', source: 'playlist', leelaEn: 'Large sacred pond at the foot of Nandishwar Hill where Nanda Baba bathed daily.', leelaHi: 'नन्दगाँव के नीचे स्थित विशाल सरोवर जहाँ नन्द बाबा प्रतिदिन स्नान करते थे।', x: 320, y: 196, placeSlug: 'nandgaon-kokilavan' },
  { seq: 27, day: 3, nameEn: 'Ter Kadamb & Asheshwar Mahadev', nameHi: 'टेर कदम्ब एवं आशेश्वर महादेव', regionEn: 'Nandgaon', regionHi: 'नन्दगाँव', source: 'playlist', leelaEn: 'Where Krishna stood on a kadamba tree calling His cows back home at dusk.', leelaHi: 'जहाँ कदम्ब वृक्ष से श्री कृष्ण गोधूलि बेला में गायों को पुकारा करते थे।', x: 334, y: 170, placeSlug: 'nandgaon-kokilavan' },
  { seq: 28, day: 3, nameEn: 'Ksheersagar Sheshshayi', nameHi: 'क्षीरसागर शेषशाई', regionEn: 'Kosi Sector', regionHi: 'कोसी क्षेत्र', source: 'playlist', leelaEn: 'Unique pond & reclining deity symbolizing Lord Vishnu resting on Sheshanaga in Braj.', leelaHi: 'क्षीरसागर में शेषनाग पर शयन करते प्रभु श्री नारायण के दुर्लभ दर्शन।', x: 344, y: 146, placeSlug: 'nandgaon-kokilavan' },
  { seq: 29, day: 3, nameEn: 'Kokila Van (Shani Dev)', nameHi: 'कोकिला वन (शनिदेव मंदिर)', regionEn: 'Kosi Kalan', regionHi: 'कोसीकलां', vanTag: 'Kokilavan', source: 'playlist', leelaEn: 'Renowned forest shrine where Krishna blessed Shani Dev in the form of a cuckoo (kokila).', leelaHi: 'जहाँ प्रभु श्री कृष्ण ने कोयल रूप धारण कर श्री शनिदेव को दर्शन व आशीर्वाद दिया।', x: 326, y: 120, placeSlug: 'nandgaon-kokilavan' },

  // DAY 4 — Kosi, Shergarh & Yamuna North
  { seq: 30, day: 4, nameEn: 'Garud Govind', nameHi: 'गरुड़ गोविंद', regionEn: 'Shergarh Sector', regionHi: 'शेरगढ़ क्षेत्र', vanTag: 'Kumudvan link', source: 'playlist', leelaEn: 'Temple recalling the playful moment when cowherd boys rode on Krishna & Garuda offered darshan.', leelaHi: 'वह पावन स्थल जहाँ गरुड़ जी ने श्री गोविंद के बाल रूप का साक्षात दर्शन किया।', x: 374, y: 112, placeSlug: 'shergarh-bhandirvan' },
  { seq: 31, day: 4, nameEn: 'Akshay Vat', nameHi: 'अक्षय वट', regionEn: 'Shergarh', regionHi: 'शेरगढ़', vanTag: 'Khadirvan link', source: 'playlist', leelaEn: 'Ancient eternal banyan tree linked to Balarama & Krishna’s victorious forest pastimes.', leelaHi: 'शेरगढ़ के समीप प्राचीन अविनाशी वट वृक्ष जो बाल लीलाओं का साक्षी है।', x: 408, y: 116, placeSlug: 'shergarh-bhandirvan' },
  { seq: 32, day: 4, nameEn: 'Tapo Van', nameHi: 'तपो वन', regionEn: 'Shergarh', regionHi: 'शेरगढ़', source: 'playlist', leelaEn: 'Serene meditation grove where sages performed deep penance seeking darshan of the Lord.', leelaHi: 'प्राचीन ऋषि-मुनियों की शांत तपोभूमि जहाँ भगवत् प्राप्ति हेतु साधना की गई।', x: 432, y: 134, placeSlug: 'shergarh-bhandirvan' },
  { seq: 33, day: 4, nameEn: 'Khelan Van & Vihar Van', nameHi: 'खेलन वन एवं विहार वन', regionEn: 'Shergarh', regionHi: 'शेरगढ़', source: 'playlist', leelaEn: 'Joyful forest meadows along the Yamuna bend where Krishna played with friends.', leelaHi: 'यमुना तट के वे सुरम्य वन जहाँ श्री कृष्ण ने सखाओं संग दिव्य क्रीड़ाएं कीं।', x: 454, y: 150, placeSlug: 'shergarh-bhandirvan' },
  { seq: 34, day: 4, nameEn: 'Encha Dauji', nameHi: 'एंचा दाऊजी', regionEn: 'North Braj', regionHi: 'उत्तरी बृज', source: 'playlist', leelaEn: 'Beloved rural temple dedicated to Lord Balarama (Dauji Maharaj) along the northern parikrama path.', leelaHi: 'उत्तरी बृज मार्ग पर भगवान बलराम जी को समर्पित प्रसिद्ध प्राचीन मंदिर।', x: 472, y: 132, placeSlug: 'shergarh-bhandirvan' },
  { seq: 35, day: 4, nameEn: 'Cheer Ghat', nameHi: 'चीर घाट', regionEn: 'Yamuna Bank', regionHi: 'यमुना तट', source: 'playlist', leelaEn: 'Storied Yamuna riverbank associated with the gopis’ Katyayani Vrat & Cheer Haran leela.', leelaHi: 'यमुना तट का वह ऐतिहासिक घाट जहाँ गोपियों ने कात्यायनी व्रत पूर्ण किया था।', x: 492, y: 162, placeSlug: 'shergarh-bhandirvan' },
  { seq: 36, day: 4, nameEn: 'Mansa Devi & Vaishno Devi Mandir', nameHi: 'मनसा देवी एवं वैष्णो देवी मंदिर', regionEn: 'North-East Approach', regionHi: 'उत्तर-पूर्व मार्ग', source: 'playlist', leelaEn: 'Revered Devi shrines visited along the serene northern route toward Vrindavan.', leelaHi: 'वृंदावन की ओर बढ़ते मार्ग पर स्थित पूजनीय देवी मंदिर दर्शन।', x: 516, y: 186, placeSlug: 'shergarh-bhandirvan' },
  { seq: 37, day: 4, nameEn: 'Maghera Hanuman Ji', nameHi: 'मघेरा हनुमान जी', regionEn: 'Chhata–Vrindavan', regionHi: 'छाता–वृंदावन मार्ग', source: 'playlist', leelaEn: 'Devotional Hanuman Ji shrine marking the protective threshold before Vrindavan.', leelaHi: 'वृंदावन प्रवेश से पूर्व आस्था के केंद्र श्री मघेरा हनुमान जी।', x: 528, y: 212, placeSlug: 'shergarh-bhandirvan' },

  // DAY 5 — Vrindavan & Across-Yamuna Vans
  { seq: 38, day: 5, nameEn: 'Banke Bihari Ji & Radha Vallabh Ji', nameHi: 'बांके बिहारी जी एवं राधा वल्लभ जी', regionEn: 'Vrindavan', regionHi: 'वृंदावन', vanTag: 'Vrindavan (12 Van)', source: 'playlist', leelaEn: 'Two of the most beloved eternal shrines of old Vrindavan bathed in centuries of bhajan.', leelaHi: 'प्राचीन वृंदावन की आत्मा — श्री बांके बिहारी जी एवं श्री राधा वल्लभ लालजी के दिव्य दर्शन।', x: 542, y: 256, placeSlug: 'vrindavan' },
  { seq: 39, day: 5, nameEn: 'Radha Raman Ji & Radha Damodar Ji', nameHi: 'राधा रमण जी एवं राधा दामोदर जी', regionEn: 'Vrindavan', regionHi: 'वृंदावन', vanTag: 'Vrindavan (12 Van)', source: 'playlist', leelaEn: 'Self-manifested Shaligram deity of Radha Raman & the heritage Goswami seat of Radha Damodar.', leelaHi: 'शालिग्राम शिला से स्वयं प्रकट श्री राधा रमण जी एवं गोस्वामी परम्परा का प्रमुख मंदिर।', x: 558, y: 274, placeSlug: 'vrindavan' },
  { seq: 40, day: 5, nameEn: 'Seva Kunj & Nidhivan', nameHi: 'सेवा कुंज एवं निधिवन', regionEn: 'Vrindavan', regionHi: 'वृंदावन', vanTag: 'Vrindavan (12 Van)', source: 'playlist', leelaEn: 'Mystic tulsi groves believed to host the eternal nightly Raas Leela of Shri Radha-Krishna.', leelaHi: 'पावन तुलसी कुंज जहाँ रात्रि में युगल सरकार की नित्य रासलीला होने की अटूट मान्यता है।', x: 574, y: 256, placeSlug: 'vrindavan' },
  { seq: 41, day: 5, nameEn: 'Prem Mandir', nameHi: 'प्रेम मंदिर', regionEn: 'Vrindavan', regionHi: 'वृंदावन', source: 'playlist', leelaEn: 'Carved white Italian marble shrine celebrating Radha-Krishna’s divine love pastimes.', leelaHi: 'श्वेत संगमरमर पर उकेरी गई राधा-कृष्ण लीलाओं से सुसज्जित भव्य मंदिर।', x: 516, y: 278, placeSlug: 'vrindavan' },
  { seq: 42, day: 5, nameEn: 'Man Sarovar', nameHi: 'मान सरोवर', regionEn: 'Across Yamuna', regionHi: 'यमुना पार', vanTag: 'Mansarovar Upavan', source: 'playlist', leelaEn: 'Tranquil lotus lake across the Yamuna where Krishna appeased Radha Rani’s loving sulk.', leelaHi: 'यमुना पार शांत सरोवर जहाँ श्री कृष्ण ने राधा रानी का मान मनाया था।', x: 598, y: 222, placeSlug: 'shergarh-bhandirvan' },
  { seq: 43, day: 5, nameEn: 'Bhandirvan & Banshivat', nameHi: 'भाण्डीर वन एवं वंशीवट', regionEn: 'Mant Sector', regionHi: 'मांट क्षेत्र', vanTag: 'Bhandirvan (12 Van)', source: 'playlist', leelaEn: 'Sacred eastern forest banyan where Lord Brahma solemnized the celestial marriage of Radha & Krishna.', leelaHi: 'पूर्वी यमुना तट का वह महावन जहाँ श्री राधा-कृष्ण का दिव्य गंधर्व विवाह संपन्न हुआ।', x: 618, y: 204, placeSlug: 'shergarh-bhandirvan' },
  { seq: 44, day: 5, nameEn: 'Bhadravan', nameHi: 'भद्रवन', regionEn: 'Mant Sector', regionHi: 'मांट क्षेत्र', vanTag: 'Bhadravan (12 Van)', source: 'heritage', leelaEn: 'One of the 12 sacred forests on the peaceful eastern bank of Yamuna.', leelaHi: 'यमुना के पूर्वी तट पर स्थित द्वादश वनों में से एक शांत व पवित्र वन।', x: 634, y: 248, placeSlug: 'shergarh-bhandirvan' },
  { seq: 45, day: 5, nameEn: 'Belvan (Bilvavan)', nameHi: 'बेलवन (बिल्ववन)', regionEn: 'Mant Sector', regionHi: 'मांट क्षेत्र', vanTag: 'Belvan (12 Van)', source: 'playlist', leelaEn: 'Sacred wood-apple grove where Goddess Lakshmi performed penance to join the Maha Raas.', leelaHi: 'द्वादश वनों में प्रमुख जहाँ माता लक्ष्मी ने महारास दर्शन हेतु तपस्या की थी।', x: 604, y: 314, placeSlug: 'vrindavan' },

  // DAY 6 — Raval, Dauji & Gokul–Mahavan
  { seq: 46, day: 6, nameEn: 'Raval', nameHi: 'रावल (श्री राधा रानी जन्मस्थली)', regionEn: 'East Yamuna', regionHi: 'यमुना पूर्वी तट', source: 'playlist', leelaEn: 'Village opposite Mathura revered as the divine birthplace of Srimati Radharani.', leelaHi: 'यमुना पार स्थित वह परम पावन ग्राम जो श्री राधा रानी की जन्मस्थली माना जाता है।', x: 562, y: 398, placeSlug: 'gokul-mahavan-mathura' },
  { seq: 47, day: 6, nameEn: 'Lohavan', nameHi: 'लोहवन', regionEn: 'East Yamuna', regionHi: 'यमुना पूर्वी तट', vanTag: 'Lohavan (12 Van)', source: 'playlist', leelaEn: 'One of the 12 principal forests of Braj linked to the deliverance of Lohajanghasura.', leelaHi: 'द्वादश वनों में सम्मिलित पावन वन जहाँ लोहाजंघासुर का उद्धार हुआ।', x: 598, y: 422, placeSlug: 'gokul-mahavan-mathura' },
  { seq: 48, day: 6, nameEn: 'Dauji Maharaj (Baldeo) & Ksheer Sagar', nameHi: 'दाऊजी महाराज (बलदेव) एवं क्षीरसागर', regionEn: 'Baldeo', regionHi: 'बलदेव', source: 'playlist', leelaEn: 'Historic grand temple of Lord Balarama & Goddess Revati alongside the sacred Ksheer Sagar.', leelaHi: 'भगवान श्री बलराम जी एवं माता रेवती का भव्य मुख्य मंदिर व पावन क्षीरसागर कुण्ड।', x: 634, y: 492, placeSlug: 'gokul-mahavan-mathura' },
  { seq: 49, day: 6, nameEn: 'Chinta Haran Mahadev', nameHi: 'चिंता हरण महादेव', regionEn: 'Mahavan', regionHi: 'महावन', source: 'playlist', leelaEn: 'Ancient Shiva shrine removing devotees’ anxieties before entering infant Krishna’s abode.', leelaHi: 'महावन क्षेत्र में स्थित वे महादेव जो भक्तों की समस्त चिंताओं का हरण करते हैं।', x: 592, y: 504, placeSlug: 'gokul-mahavan-mathura' },
  { seq: 50, day: 6, nameEn: 'Brahmand Ghat', nameHi: 'ब्रह्माण्ड घाट', regionEn: 'Mahavan', regionHi: 'महावन', source: 'playlist', leelaEn: 'Yamuna riverbank where infant Krishna revealed the entire cosmos inside His tiny mouth to Yashoda.', leelaHi: 'वह अद्भुत घाट जहाँ बाल कृष्ण ने माँ यशोदा को मुख में संपूर्ण ब्रह्माण्ड के दर्शन कराए।', x: 548, y: 512, placeSlug: 'gokul-mahavan-mathura' },
  { seq: 51, day: 6, nameEn: 'Ukhal Bandhan & Chaurasi Khamba', nameHi: 'ऊखल बंधन एवं चौरासी खम्बा', regionEn: 'Gokul–Mahavan', regionHi: 'गोकुल–महावन', vanTag: 'Mahavan (12 Van)', source: 'playlist', leelaEn: '84-pillared Nand Bhavan palace of Gokul–Mahavan where Damodar Leela (mortar binding) unfolded.', leelaHi: 'नन्द बाबा का 84 स्तंभों वाला प्राचीन भवन एवं माँ यशोदा की वात्सल्यपूर्ण दामोदर लीला स्थली।', x: 526, y: 486, placeSlug: 'gokul-mahavan-mathura' },
  { seq: 52, day: 6, nameEn: 'Raman Reti & Raskhan Samadhi', nameHi: 'रमण रेती एवं रसखान समाधि', regionEn: 'Gokul', regionHi: 'गोकुल', source: 'playlist', leelaEn: 'Soft golden sands where Krishna played barefoot, beside the samadhi of devotee-poet Raskhan.', leelaHi: 'बाल गोपाल की क्रीड़ा वाली पवित्र स्वर्णिम रेत व अनन्य कृष्ण-भक्त रसखान जी की समाधि।', x: 504, y: 468, placeSlug: 'gokul-mahavan-mathura' },
  { seq: 53, day: 6, nameEn: 'Chandrawali Mata', nameHi: 'चंद्रावली माता', regionEn: 'Gokul–Raval', regionHi: 'गोकुल–रावल', source: 'playlist', leelaEn: 'Devotional shrine honoring Chandrawali Ji, beloved sakhi of Braj heritage.', leelaHi: 'बृज भाव परंपरा में पूजनीय चंद्रावली माता के पावन दर्शन।', x: 492, y: 446, placeSlug: 'gokul-mahavan-mathura' },

  // DAY 7 — Mathura Heritage & Purnahuti
  { seq: 54, day: 7, nameEn: 'Shantanu Kund (Satoha)', nameHi: 'शान्तनु कुण्ड (सतोहा)', regionEn: 'Mathura–Govardhan', regionHi: 'मथुरा–गोवर्धन', vanTag: 'Upavan', source: 'playlist', leelaEn: 'Sacred pond associated with King Shantanu’s penance on the ancient Mathura–Govardhan road.', leelaHi: 'मथुरा–गोवर्धन मार्ग स्थित राजा शान्तनु की तपस्थली एवं प्राचीन कुण्ड।', x: 392, y: 438, placeSlug: 'gokul-mahavan-mathura' },
  { seq: 55, day: 7, nameEn: 'Madhuvan & Talvan Sector', nameHi: 'मधुबन एवं तालवन क्षेत्र', regionEn: 'South Mathura', regionHi: 'दक्षिण मथुरा', vanTag: 'Madhuvan / Talvan (12 Van)', source: 'heritage', leelaEn: 'Site of child-devotee Dhruva’s tapasya (Madhuvan) and Balarama’s Dhenukasura pastime (Talvan).', leelaHi: 'भक्त ध्रुव की तपस्थली (मधुबन) व बलराम जी की धेनुकासुर उद्धार स्थली (तालवन)।', x: 416, y: 462, placeSlug: 'gokul-mahavan-mathura' },
  { seq: 56, day: 7, nameEn: 'Shri Krishna Janmabhoomi', nameHi: 'श्रीकृष्ण जन्मभूमि एवं केशवदेव', regionEn: 'Mathura', regionHi: 'मथुरा', source: 'playlist', leelaEn: 'The eternal birthplace of Bhagwan Shri Krishna and ancient Keshavdev temple heritage.', leelaHi: 'भगवान श्री कृष्ण का परम पावन जन्मस्थान एवं प्राचीन केशवदेव मंदिर।', x: 438, y: 392, placeSlug: 'gokul-mahavan-mathura' },
  { seq: 57, day: 7, nameEn: 'Dwarkadhish Mandir', nameHi: 'द्वारिकाधीश मंदिर', regionEn: 'Mathura', regionHi: 'मथुरा', source: 'playlist', leelaEn: '19th-century Pushtimarg architectural jewel renowned for intricate Rajasthani paintings & vibrant aartis.', leelaHi: 'मथुरा का सुप्रसिद्ध ऐतिहासिक पुष्टिमार्गीय मंदिर जो अपनी कला और आरती हेतु विश्वविख्यात है।', x: 462, y: 384, placeSlug: 'gokul-mahavan-mathura' },
  { seq: 58, day: 7, nameEn: 'Vishram Ghat (Purnahuti)', nameHi: 'विश्राम घाट (पूर्णाहुति एवं महाआरती)', regionEn: 'Mathura', regionHi: 'मथुरा', source: 'playlist', leelaEn: 'Where Krishna rested after liberating Mathura; final Yamuna Pujan, Sankalp Purnahuti & Maha Aarti closes the 84 Kos circle.', leelaHi: 'कंस वध उपरांत प्रभु के विश्राम की स्थली — यमुना पूजन, संकल्प पूर्णाहुति व महाआरती के साथ चौरासी कोस परिक्रमा पूर्ण।', x: 472, y: 414, placeSlug: 'gokul-mahavan-mathura' },
];

export const TWELVE_VANS = [
  { bank: 'West of Yamuna (7)', nameEn: 'Madhuvan', nameHi: 'मधुबन', noteEn: 'Dhruva Ji’s penance near Mathura' },
  { bank: 'West of Yamuna (7)', nameEn: 'Talvan', nameHi: 'तालवन', noteEn: 'Balarama’s Dhenukasura leela' },
  { bank: 'West of Yamuna (7)', nameEn: 'Kumudvan', nameHi: 'कुमुदवन', noteEn: 'Lotus forest of Kapil Muni & Krishna' },
  { bank: 'West of Yamuna (7)', nameEn: 'Bahulavan', nameHi: 'बहुलावन', noteEn: 'Sacred truthful cow Bahula’s story' },
  { bank: 'West of Yamuna (7)', nameEn: 'Kamyavan', nameHi: 'काम्यवन', noteEn: 'Largest forest (Kaman, Rajasthan)' },
  { bank: 'West of Yamuna (7)', nameEn: 'Khadirvan', nameHi: 'खदिरवन', noteEn: 'Near Chhata & Shergarh belt' },
  { bank: 'West of Yamuna (7)', nameEn: 'Vrindavan', nameHi: 'वृंदावन', noteEn: 'Eternal Raas & Bhakti capital' },
  { bank: 'East of Yamuna (5)', nameEn: 'Bhadravan', nameHi: 'भद्रवन', noteEn: 'Peaceful forest near Mant' },
  { bank: 'East of Yamuna (5)', nameEn: 'Bhandirvan', nameHi: 'भाण्डीरवन', noteEn: 'Divine wedding of Radha & Krishna' },
  { bank: 'East of Yamuna (5)', nameEn: 'Belvan (Bilvavan)', nameHi: 'बेलवन', noteEn: 'Goddess Lakshmi’s penance grove' },
  { bank: 'East of Yamuna (5)', nameEn: 'Lohavan', nameHi: 'लोहवन', noteEn: 'Lohajanghasura deliverance site' },
  { bank: 'East of Yamuna (5)', nameEn: 'Mahavan', nameHi: 'महावन', noteEn: 'Infant Krishna & Gokul’s heart' },
];
