import illuAirport from '../assets/images/illu_nanded_airport_1798555364384.jpg';
import illuNsbCollege from '../assets/images/illu_nsb_college_1798555366765.jpg';
import illuNandedMall from '../assets/images/illu_nanded_mall_1798555366178.jpg';
import illuHospital from '../assets/images/place_hospital_1798551913368.jpg';
import illuGovOffice from '../assets/images/place_gov_office_1798551914209.jpg';

export const PLACE_SLUGS: Record<string, string> = {
  'place-demo-campus': 'demo-campus',
  'place-nanded-railway': 'hazur-sahib-railway-station',
  'place-nanded-airport': 'shri-guru-gobind-singh-ji-airport',
  'place-nanded-bus': 'msrtc-central-bus-stand',
  'place-gramin-campus': 'gramin-technical-campus',
  'place-sggs': 'sggs-institute',
  'place-mgm-coe': 'mgm-college-of-engineering',
  'place-nes-science': 'nes-science-college',
  'place-peoples-college': 'peoples-college',
  'place-nsb-college': 'nsb-college-vazirabad',
  'place-oxford-school': 'oxford-international-school',
  'place-wellington-school': 'wellington-international-school',
  'place-godavari-school': 'godavari-international-school',
  'place-hazur-sahib': 'takhat-sachkhand-hazur-sahib',
  'place-nagina-ghat': 'gurudwara-nagina-ghat',
  'place-kaleshwar-mandir': 'kaleshwar-mandir-vishnupuri',
  'place-dmart-taroda': 'dmart-taroda',
  'place-dmart-vasarni': 'dmart-vasarni',
  'place-nanded-square-mall': 'nanded-square-mall',
  'place-gmc-hospital': 'gmc-hospital-nanded',
  'place-womens-hospital': 'government-womens-hospital',
  'place-collector-office': 'district-collector-office',
  'place-nwcmc': 'nwcmc-office',
};

export interface BundledPhotoEntry {
  url: string;
  caption: { en: string; hi: string; mr: string };
  alt: { en: string; hi: string; mr: string };
}

/**
 * Shared real photos supplied by the user, referenced directly from
 * /assets/aistudio/ so every visitor sees them immediately.
 */
export const PLACE_BUNDLED_PHOTOS: Record<string, BundledPhotoEntry[]> = {
  'place-nanded-railway': [
    {
      url: '/assets/aistudio/Nanded_railway_station_b84ab1e1.jpg',
      caption: {
        en: 'Hazur Sahib Nanded Railway Station exterior',
        hi: 'हुज़ूर साहिब नांदेड़ रेलवे स्टेशन बाहरी दृश्य',
        mr: 'हुजूर साहिब नांदेड रेल्वे स्थानक बाहेरील दृश्य',
      },
      alt: {
        en: 'Front entrance building of Hazur Sahib Nanded Railway Station with golden dome',
        hi: 'सुनहरे गुंबद के साथ हुज़ूर साहिब नांदेड़ रेलवे स्टेशन का मुख्य द्वार',
        mr: 'सोनेरी घुमटासह हुजूर साहिब नांदेड रेल्वे स्थानकाचे मुख्य प्रवेशद्वार',
      },
    },
  ],
  'place-nanded-bus': [
    {
      url: '/assets/aistudio/busstand_24ff529d.webp',
      caption: {
        en: 'MSRTC Central Bus Stand, Nanded exterior bays',
        hi: 'एमएसआरटीसी केंद्रीय बस स्टैंड, नांदेड़ बाहरी दृश्य',
        mr: 'एमएसआरटीसी मध्यवर्ती बस स्थानक, नांदेड बाहेरील दृश्य',
      },
      alt: {
        en: 'Front exterior of MSRTC Central Bus Stand Nanded showing covered boarding bays with route signage',
        hi: 'रूट बोर्ड के साथ एमएसआरटीसी केंद्रीय बस स्टैंड नांदेड़ के ढके हुए प्लेटफ़ॉर्म का बाहरी दृश्य',
        mr: 'मार्ग फलकांसह एमएसआरटीसी मध्यवर्ती बस स्थानक नांदेडच्या छताच्या फलाटांचे बाहेरील दृश्य',
      },
    },
  ],
  'place-sggs': [
    {
      url: '/assets/aistudio/sggsclg_79292082.webp',
      caption: {
        en: 'SGGS Institute of Engineering & Technology main building',
        hi: 'एसजीजीएस अभियांत्रिकी एवं प्रौद्योगिकी संस्थान मुख्य भवन',
        mr: 'एसजीजीएस अभियांत्रिकी व तंत्रज्ञान संस्था मुख्य इमारत',
      },
      alt: {
        en: 'Aerial exterior view of the white domed main building and red-tiled forecourt at SGGS Institute, Vishnupuri',
        hi: 'विष्णुपुरी स्थित एसजीजीएस संस्थान के सफेद गुंबद वाले मुख्य भवन और प्रवेश प्रांगण का दृश्य',
        mr: 'विष्णुपुरी येथील एसजीजीएस संस्थेची पांढऱ्या घुमटाची मुख्य इमारत आणि प्रवेश प्रांगणाचे दृश्य',
      },
    },
  ],
  'place-gramin-campus': [
    {
      url: '/assets/aistudio/gramin_2d383e93.webp',
      caption: {
        en: 'Gramin Technical & Management Campus entrance gate',
        hi: 'ग्रामीण टेक्निकल एंड मैनेजमेंट कैंपस प्रवेश द्वार',
        mr: 'ग्रामीण टेक्निकल अँड मॅनेजमेंट कॅम्पस प्रवेशद्वार',
      },
      alt: {
        en: 'Entrance arch of Gramin Technical and Management Campus in Nanded',
        hi: 'नांदेड़ में ग्रामीण टेक्निकल एंड मैनेजमेंट कैंपस का प्रवेश द्वार',
        mr: 'नांदेडमधील ग्रामीण टेक्निकल अँड मॅनेजमेंट कॅम्पसचे प्रवेशद्वार',
      },
    },
  ],
  'place-mgm-coe': [
    {
      url: '/assets/aistudio/mgmcen-nanded-3a787d4a39_1b70cf65.jpg',
      caption: {
        en: "MGM's College of Engineering main campus building",
        hi: 'एमजीएम कॉलेज ऑफ इंजीनियरिंग मुख्य भवन',
        mr: 'एमजीएम कॉलेज ऑफ इंजिनिअरिंग मुख्य इमारत',
      },
      alt: {
        en: "Front courtyard and fountain of MGM's College of Engineering, Nanded",
        hi: 'एमजीएम कॉलेज ऑफ इंजीनियरिंग नांदेड़ का मुख्य परिसर और फव्वारा',
        mr: 'एमजीएम कॉलेज ऑफ इंजिनिअरिंग नांदेडचा मुख्य परिसर व कारंजे',
      },
    },
  ],
  'place-nes-science': [
    {
      url: '/assets/aistudio/nes-science-college-nanded-89726_38be3cf9.webp',
      caption: {
        en: 'NES Science College main entrance and garden',
        hi: 'एनईएस साइंस कॉलेज मुख्य प्रवेश द्वार और उद्यान',
        mr: 'एनईएस सायन्स कॉलेज मुख्य प्रवेशद्वार व बाग',
      },
      alt: {
        en: 'Yellow entrance building of NES Science College, Nanded behind a front lawn',
        hi: 'नांदेड़ के एनईएस साइंस कॉलेज का मुख्य भवन और सामने का बगीचा',
        mr: 'नांदेडच्या एनईएस सायन्स कॉलेजची मुख्य इमारत व समोरील बाग',
      },
    },
  ],
  'place-peoples-college': [
    {
      url: '/assets/aistudio/people_sclg_950b7b72.jpg',
      caption: {
        en: "Nanded Education Society's People's College gate",
        hi: 'पीपल्स कॉलेज नांदेड़ का प्रवेश द्वार',
        mr: 'पीपल्स कॉलेज नांदेडचे प्रवेशद्वार',
      },
      alt: {
        en: "Main entrance gate of Nanded Education Society's People's College, Nanded",
        hi: 'नांदेड़ एजुकेशन सोसाइटी के पीपल्स कॉलेज का मुख्य द्वार',
        mr: 'नांदेड एज्युकेशन सोसायटीच्या पीपल्स कॉलेजचे मुख्य प्रवेशद्वार',
      },
    },
  ],
  'place-oxford-school': [
    {
      url: '/assets/aistudio/oxford_2fdee0e6.png',
      caption: {
        en: 'Oxford The Global School building and buses',
        hi: 'ऑक्सफोर्ड द ग्लोबल स्कूल भवन',
        mr: 'ऑक्सफर्ड द ग्लोबल स्कूल इमारत',
      },
      alt: {
        en: 'Front facade of Oxford The Global School with yellow school buses parked outside',
        hi: 'पीली स्कूल बसों के साथ ऑक्सफोर्ड द ग्लोबल स्कूल का मुख्य भवन',
        mr: 'पिवळ्या स्कूल बसेससह ऑक्सफर्ड द ग्लोबल स्कूलची मुख्य इमारत',
      },
    },
  ],
  'place-wellington-school': [
    {
      url: '/assets/aistudio/wschool_e237ab2b.webp',
      caption: {
        en: 'Wellington International School main gate',
        hi: 'वेलिंगटन इंटरनेशनल स्कूल मुख्य द्वार',
        mr: 'वेलिंग्टन इंटरनॅशनल स्कूल मुख्य प्रवेशद्वार',
      },
      alt: {
        en: 'Main entrance gate of Wellington International School, Nanded',
        hi: 'नांदेड़ के वेलिंगटन इंटरनेशनल स्कूल का मुख्य गेट',
        mr: 'नांदेडमधील वेलिंग्टन इंटरनॅशनल स्कूलचे मुख्य गेट',
      },
    },
  ],
  'place-godavari-school': [
    {
      url: '/assets/aistudio/godavari_cc43729b.jpg',
      caption: {
        en: 'Godavari International Public School courtyard',
        hi: 'गोदावरी इंटरनेशनल पब्लिक स्कूल परिसर',
        mr: 'गोदावरी इंटरनॅशनल पब्लिक स्कूल आवार',
      },
      alt: {
        en: 'Multi-storey courtyard building of Godavari International Public School, Nanded',
        hi: 'गोदावरी इंटरनेशनल पब्लिक स्कूल नांदेड़ का बहुमंजिला परिसर',
        mr: 'गोदावरी इंटरनॅशनल पब्लिक स्कूल नांदेडची बहुमजली इमारत',
      },
    },
  ],
  'place-hazur-sahib': [
    {
      url: '/assets/aistudio/hazur-sahib-takht-sachkhand-sri-hazur-abchal-nagar-sahib-sachkhand-F762EJ_09ffecac.jpg',
      caption: {
        en: 'Takhat Sachkhand Sri Hazur Sahib complex',
        hi: 'तख्त सचखंड श्री हुज़ूर साहिब परिसर',
        mr: 'तख्त सचखंड श्री हुजूर साहिब परिसर',
      },
      alt: {
        en: 'White marble complex with golden dome at Takhat Sachkhand Sri Hazur Sahib, Nanded',
        hi: 'तख्त सचखंड श्री हुज़ूर साहिब नांदेड़ का संगमरमर परिसर और सुनहरा गुंबद',
        mr: 'तख्त सचखंड श्री हुजूर साहिब नांदेडचा संगमरवरी परिसर व सोनेरी घुमट',
      },
    },
  ],
  'place-nagina-ghat': [
    {
      url: '/assets/aistudio/OIP_f3ae9fae.webp',
      caption: {
        en: 'Gurudwara Nagina Ghat Sahib by the Godavari',
        hi: 'गोदावरी तट पर गुरुद्वारा नगीना घाट साहिब',
        mr: 'गोदावरी काठावरील गुरुद्वारा नगीना घाट साहिब',
      },
      alt: {
        en: 'White Gurudwara Nagina Ghat Sahib beside the river in Nanded',
        hi: 'नांदेड़ में नदी किनारे स्थित गुरुद्वारा नगीना घाट साहिब',
        mr: 'नांदेडमध्ये नदीकाठी असलेले गुरुद्वारा नगीना घाट साहिब',
      },
    },
  ],
  'place-kaleshwar-mandir': [
    {
      url: '/assets/aistudio/________-_____-__________-______-2_104308a4.jpeg',
      caption: {
        en: 'Kaleshwar Mandir, Vishnupuri exterior and steps',
        hi: 'कालेश्वर मंदिर, विष्णुपुरी बाहरी दृश्य',
        mr: 'काळेश्वर मंदिर, विष्णुपुरी बाहेरील दृश्य',
      },
      alt: {
        en: 'Temple courtyard and entrance steps of Kaleshwar Mandir, Vishnupuri, Nanded',
        hi: 'नांदेड़ विष्णुपुरी स्थित कालेश्वर मंदिर का आंगन और प्रवेश सीढ़ियाँ',
        mr: 'नांदेड विष्णुपुरी येथील काळेश्वर मंदिराचे आवार व प्रवेश पायऱ्या',
      },
    },
  ],
  'place-dmart-taroda': [
    {
      url: '/assets/aistudio/DMartNanded-Nanded-MH_2e7df709.jpeg',
      caption: {
        en: 'DMart Nanded storefront (day view)',
        hi: 'डी मार्ट नांदेड़ बाहरी दृश्य (दिन)',
        mr: 'डी मार्ट नांदेड बाहेरील दृश्य (दिवस)',
      },
      alt: {
        en: 'Exterior facade and parking area of DMart store in Nanded',
        hi: 'नांदेड़ में डी मार्ट स्टोर का बाहरी हिस्सा और पार्किंग क्षेत्र',
        mr: 'नांदेडमधील डी मार्ट स्टोअरचा बाहेरील भाग व पार्किंग क्षेत्र',
      },
    },
  ],
  'place-dmart-vasarni': [
    {
      url: '/assets/aistudio/maxresdefault_f16f9731.jpg',
      caption: {
        en: 'DMart Nanded entrance ramp (evening view)',
        hi: 'डी मार्ट नांदेड़ प्रवेश रैंप (शाम का दृश्य)',
        mr: 'डी मार्ट नांदेड प्रवेश रॅम्प (सायंकाळचे दृश्य)',
      },
      alt: {
        en: 'Evening view of DMart entrance with shopping trolleys and railed walkway',
        hi: 'शाम के समय डी मार्ट प्रवेश द्वार और रेलिंग वाला मार्ग',
        mr: 'सायंकाळी डी मार्टचे प्रवेशद्वार व रेलिंग असलेला मार्ग',
      },
    },
  ],
  'place-gmc-hospital': [
    {
      url: '/assets/aistudio/OIP__1__4727fb67.webp',
      caption: {
        en: 'Dr. Shankarrao Chavan GMC Hospital main gate',
        hi: 'डॉ. शंकरराव चव्हाण शासकीय वैद्यकीय महाविद्यालय एवं अस्पताल मुख्य द्वार',
        mr: 'डॉ. शंकरराव चव्हाण शासकीय वैद्यकीय महाविद्यालय व रुग्णालय मुख्य प्रवेशद्वार',
      },
      alt: {
        en: 'Main entrance arch of Dr. Shankarrao Chavan Government Medical College and Hospital, Vishnupuri',
        hi: 'विष्णुपुरी में शासकीय मेडिकल कॉलेज एवं अस्पताल का मुख्य गेट',
        mr: 'विष्णुपुरी येथील शासकीय वैद्यकीय महाविद्यालय व रुग्णालयाचे मुख्य गेट',
      },
    },
  ],
  'place-nwcmc': [
    {
      url: '/assets/aistudio/OIP__2__23be8448.webp',
      caption: {
        en: 'Nanded Waghala City Municipal Corporation building',
        hi: 'नांदेड़ वाघाळा शहर महानगरपालिका भवन',
        mr: 'नांदेड वाघाळा शहर महानगरपालिका इमारत',
      },
      alt: {
        en: 'Curved white and grey exterior of Nanded Waghala City Municipal Corporation building',
        hi: 'नांदेड़ वाघाळा शहर महानगरपालिका का मुख्य भवन',
        mr: 'नांदेड वाघाळा शहर महानगरपालिकेची मुख्य इमारत',
      },
    },
  ],
};

export const PUBLIC_VIDEO_FILES: Record<string, string> = {
  'vid-find': 'finding-a-place.mp4',
  'vid-passport': 'reading-passport.mp4',
  'vid-report': 'report-problem.mp4',
  'vid-ramp': 'ramp-check.mp4',
};

export function getPlaceSlug(placeId: string): string {
  return PLACE_SLUGS[placeId] || placeId.replace(/^place-/, '');
}

export const PLACE_ILLUSTRATIONS: Record<string, BundledPhotoEntry> = {
  'place-nanded-airport': {
    url: illuAirport,
    caption: {
      en: 'Conceptual airport terminal illustration (not a real photo)',
      hi: 'हवाई अड्डा टर्मिनल काल्पनिक चित्रण (वास्तविक फ़ोटो नहीं)',
      mr: 'विमानतळ टर्मिनलचे काल्पनिक चित्र (खरा फोटो नाही)',
    },
    alt: {
      en: 'Editorial illustration of a sunlit modern regional airport terminal with step-free entrance and tactile paving',
      hi: 'सीढ़ी-रहित प्रवेश और स्पर्श पथ वाले आधुनिक क्षेत्रीय हवाई अड्डे का चित्रण',
      mr: 'पायऱ्यांशिवाय प्रवेश व स्पर्श मार्ग असलेल्या आधुनिक विमानतळाचे चित्र',
    },
  },
  'place-nsb-college': {
    url: illuNsbCollege,
    caption: {
      en: 'Conceptual college entrance illustration (not a real photo)',
      hi: 'कॉलेज प्रवेश काल्पनिक चित्रण (वास्तविक फ़ोटो नहीं)',
      mr: 'महाविद्यालय प्रवेशाचे काल्पनिक चित्र (खरा फोटो नाही)',
    },
    alt: {
      en: 'Editorial illustration of an arched arts and science college entrance with paved garden walkway and ramp',
      hi: 'बगीचे के मार्ग और रैंप वाले कला व विज्ञान कॉलेज का चित्रण',
      mr: 'बागेचा मार्ग व रॅम्प असलेल्या कला आणि विज्ञान महाविद्यालयाचे चित्र',
    },
  },
  'place-nanded-square-mall': {
    url: illuNandedMall,
    caption: {
      en: 'Conceptual shopping mall illustration (not a real photo)',
      hi: 'शॉपिंग मॉल काल्पनिक चित्रण (वास्तविक फ़ोटो नहीं)',
      mr: 'शॉपिंग मॉलचे काल्पनिक चित्र (खरा फोटो नाही)',
    },
    alt: {
      en: 'Editorial illustration of a modern shopping mall entrance plaza with automatic doors and tactile paving',
      hi: 'स्वचालित दरवाज़ों और स्पर्श पथ वाले आधुनिक शॉपिंग मॉल का चित्रण',
      mr: 'स्वयंचलित दरवाजे व स्पर्श मार्ग असलेल्या आधुनिक मॉलचे चित्र',
    },
  },
  'place-womens-hospital': {
    url: illuHospital,
    caption: {
      en: 'Conceptual hospital illustration (not a real photo)',
      hi: 'अस्पताल काल्पनिक चित्रण (वास्तविक फ़ोटो नहीं)',
      mr: 'रुग्णालयाचे काल्पनिक चित्र (खरा फोटो नाही)',
    },
    alt: {
      en: 'Editorial illustration of a welcoming public hospital entrance with accessible drop-off and ramp',
      hi: 'सुगम प्रवेश द्वार और रैंप वाले शासकीय अस्पताल का चित्रण',
      mr: 'सुलभ प्रवेशद्वार व रॅम्प असलेल्या शासकीय रुग्णालयाचे चित्र',
    },
  },
  'place-collector-office': {
    url: illuGovOffice,
    caption: {
      en: 'Conceptual government office illustration (not a real photo)',
      hi: 'शासकीय कार्यालय काल्पनिक चित्रण (वास्तविक फ़ोटो नहीं)',
      mr: 'शासकीय कार्यालयाचे काल्पनिक चित्र (खरा फोटो नाही)',
    },
    alt: {
      en: 'Editorial illustration of a civic district office building with wide paved plaza and gentle entrance ramp',
      hi: 'चौड़े प्रांगण और रैंप वाले शासकीय कार्यालय का चित्रण',
      mr: 'रुंद आवार व रॅम्प असलेल्या शासकीय कार्यालयाचे चित्र',
    },
  },
};

export function getPlaceIllustration(placeId: string): BundledPhotoEntry | null {
  return PLACE_ILLUSTRATIONS[placeId] || null;
}

export function getBundledPlacePhotos(placeId: string): BundledPhotoEntry[] {
  return PLACE_BUNDLED_PHOTOS[placeId] || [];
}

export function getPlacePhotoUrls(placeId: string): string[] {
  const slug = getPlaceSlug(placeId);
  return [1, 2, 3].map((n) => `/photos/${slug}/${n}.jpg`);
}

export function getPlacePhotoFolder(placeId: string): string {
  return `public/photos/${getPlaceSlug(placeId)}/`;
}
