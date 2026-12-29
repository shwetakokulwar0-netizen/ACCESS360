import { Language } from '../types';

export interface SimpleUiStrings {
  illustrationLabel: string;
  viewBtn: string;
  navHome: string;
  navPlaces: string;
  navCheck: string;
  navReport: string;
  navHelp: string;
  navManager: string;
  homeBadge: string;
  homeTitle: string;
  homeSubtitle: string;
  bigFindTitle: string;
  bigFindDesc: string;
  bigCheckTitle: string;
  bigCheckDesc: string;
  bigReportTitle: string;
  bigReportDesc: string;
  bigHelpTitle: string;
  bigHelpDesc: string;
  quickToolsLabel: string;
  welcomeReplay: string;
  managerHintUser: string;
  photoPreviewLabel: string;
  publicFolderLabel: string;
  publicFolderHint: string;
  readAloudBtn: string;
  stopReadingBtn: string;
  voiceNotSupported: string;
  playBtn: string;
  pauseBtn: string;
  prevBtn: string;
  nextBtn: string;
  restartBtn: string;
  stepOf: string;
  helpTitle: string;
  helpSubtitle: string;
  animatedGuidesTitle: string;
  animatedGuidesHint: string;
  ownVideosTitle: string;
  ownVideosHint: string;
  videoDropHint: string;
  videoReadyBadge: string;
  videoMissingNote: string;
  guideFindTitle: string;
  guidePassportTitle: string;
  guideReportTitle: string;
  guideRampTitle: string;
  welcomeSkip: string;
  welcomeNext: string;
  welcomeStart: string;
  welcomeBack: string;
  welcomeStep1Title: string;
  welcomeStep1Body: string;
  welcomeStep2Title: string;
  welcomeStep2Body: string;
  welcomeStep3Title: string;
  welcomeStep3Body: string;
  welcomeStep3Note: string;
  exploreMapHint: string;
  showListAndMap: string;
}

export const uiSimple: Record<Language, SimpleUiStrings> = {
  en: {
    illustrationLabel: 'Illustration',
    viewBtn: 'View',
    navHome: 'Home',
    navPlaces: 'Places',
    navCheck: 'Can I Go?',
    navReport: 'Report',
    navHelp: 'Help',
    navManager: 'Manager',
    homeBadge: 'Nanded · Accessibility Guide',
    homeTitle: 'Know the space. Go with confidence.',
    homeSubtitle: 'Simple access checks for public places before you leave home.',
    bigFindTitle: 'Find a Place',
    bigFindDesc: 'Map and simple list of places in Nanded.',
    bigCheckTitle: 'Can I Go There?',
    bigCheckDesc: 'Step-by-step check for your visit.',
    bigReportTitle: 'Report a Problem',
    bigReportDesc: 'Share a blocked ramp, broken lift or issue.',
    bigHelpTitle: 'Help',
    bigHelpDesc: 'Animated guides, videos, Ramp Check & tips.',
    quickToolsLabel: 'Quick tools',
    welcomeReplay: 'Show welcome guide',
    managerHintUser: 'Switch to Manager role in Profile to open the Manager dashboard.',
    photoPreviewLabel: 'Preview',
    publicFolderLabel: 'Shared photo folder',
    publicFolderHint: 'Put 1.jpg, 2.jpg, 3.jpg inside this folder so all visitors see them.',
    readAloudBtn: 'Read aloud',
    stopReadingBtn: 'Stop reading',
    voiceNotSupported: 'Read-aloud is not available in this browser.',
    playBtn: 'Play',
    pauseBtn: 'Pause',
    prevBtn: 'Previous',
    nextBtn: 'Next',
    restartBtn: 'Restart',
    stepOf: 'Step',
    helpTitle: 'Help & Guides',
    helpSubtitle: 'Short step-by-step guides with big captions and voice reading. Nothing autoplays.',
    animatedGuidesTitle: 'Animated How-To Guides',
    animatedGuidesHint: 'Built right inside the app. Press Play or tap Next.',
    ownVideosTitle: 'Your Video Guides',
    ownVideosHint: 'Loads your files from public/videos/ with captions. No external videos used.',
    videoDropHint: 'Place file at',
    videoReadyBadge: 'Loaded',
    videoMissingNote: 'No video file found yet. You can upload one from your device below or add it to public/videos/.',
    guideFindTitle: 'Finding a Place',
    guidePassportTitle: 'Reading the Passport',
    guideReportTitle: 'Reporting a Problem',
    guideRampTitle: 'Ramp Check',
    welcomeSkip: 'Skip',
    welcomeNext: 'Next',
    welcomeStart: 'Get Started',
    welcomeBack: 'Back',
    welcomeStep1Title: 'Welcome to ACCESS360',
    welcomeStep1Body: 'Check if a public place works for you before visiting. Pick your language below.',
    welcomeStep2Title: 'What helps you most?',
    welcomeStep2Body: 'Choose any needs you want us to highlight. You can skip or change this anytime.',
    welcomeStep3Title: '4 simple buttons',
    welcomeStep3Body: 'Use Find a Place, Can I Go There?, Report a Problem, and Help from the home screen or bottom bar.',
    welcomeStep3Note: 'Real Nanded places start honest as "Not yet audited". Only Demo Campus uses sample data.',
    exploreMapHint: 'Tap a pin to view details or drag to adjust location.',
    showListAndMap: 'Map & List',
  },
  hi: {
    illustrationLabel: 'चित्रण',
    viewBtn: 'देखें',
    navHome: 'होम',
    navPlaces: 'स्थान',
    navCheck: 'क्या जा सकते?',
    navReport: 'रिपोर्ट',
    navHelp: 'मदद',
    navManager: 'प्रबंधक',
    homeBadge: 'नांदेड़ · सुगम्यता गाइड',
    homeTitle: 'जगह जानें। भरोसे से जाएँ।',
    homeSubtitle: 'घर से निकलने से पहले सार्वजनिक स्थानों की आसान जाँच।',
    bigFindTitle: 'स्थान खोजें',
    bigFindDesc: 'नांदेड़ के स्थानों का नक्शा और सूची।',
    bigCheckTitle: 'क्या मैं वहाँ जा सकता हूँ?',
    bigCheckDesc: 'आपकी यात्रा की चरण-दर-चरण जाँच।',
    bigReportTitle: 'समस्या रिपोर्ट करें',
    bigReportDesc: 'बंद रैंप, खराब लिफ्ट या बाधा बताएँ।',
    bigHelpTitle: 'मदद',
    bigHelpDesc: 'एनिमेटेड गाइड, वीडियो और रैंप जाँच।',
    quickToolsLabel: 'त्वरित टूल',
    welcomeReplay: 'स्वागत गाइड देखें',
    managerHintUser: 'प्रबंधक डैशबोर्ड के लिए प्रोफ़ाइल में प्रबंधक भूमिका चुनें।',
    photoPreviewLabel: 'पूर्वावलोकन',
    publicFolderLabel: 'फ़ोटो फ़ोल्डर',
    publicFolderHint: 'सभी को दिखाने के लिए इस फ़ोल्डर में 1.jpg, 2.jpg, 3.jpg रखें।',
    readAloudBtn: 'सुनें',
    stopReadingBtn: 'रोकें',
    voiceNotSupported: 'इस ब्राउज़र में पढ़कर सुनाना उपलब्ध नहीं है।',
    playBtn: 'चलाएँ',
    pauseBtn: 'रोकें',
    prevBtn: 'पिछला',
    nextBtn: 'अगला',
    restartBtn: 'फिर से शुरू',
    stepOf: 'चरण',
    helpTitle: 'मदद और गाइड',
    helpSubtitle: 'बड़े कैप्शन और आवाज़ के साथ छोटे आसान गाइड। कुछ भी अपने-आप नहीं चलता।',
    animatedGuidesTitle: 'एनिमेटेड गाइड',
    animatedGuidesHint: 'ऐप के अंदर बने हुए। चलाएँ दबाएँ या अगला चुनें।',
    ownVideosTitle: 'आपके वीडियो गाइड',
    ownVideosHint: 'public/videos/ से आपकी फ़ाइलें कैप्शन सहित चलती हैं। कोई बाहरी वीडियो नहीं।',
    videoDropHint: 'फ़ाइल यहाँ रखें',
    videoReadyBadge: 'तैयार',
    videoMissingNote: 'अभी कोई वीडियो फ़ाइल नहीं मिली। नीचे अपलोड करें या public/videos/ में जोड़ें।',
    guideFindTitle: 'स्थान खोजना',
    guidePassportTitle: 'पासपोर्ट पढ़ना',
    guideReportTitle: 'समस्या रिपोर्ट करना',
    guideRampTitle: 'रैंप जाँच',
    welcomeSkip: 'छोड़ें',
    welcomeNext: 'आगे',
    welcomeStart: 'शुरू करें',
    welcomeBack: 'पीछे',
    welcomeStep1Title: 'ACCESS360 में स्वागत है',
    welcomeStep1Body: 'जाने से पहले देखें कि कोई स्थान आपके लिए सुगम है या नहीं। नीचे भाषा चुनें।',
    welcomeStep2Title: 'आपको क्या मदद चाहिए?',
    welcomeStep2Body: 'अपनी ज़रूरतें चुनें। आप इसे कभी भी छोड़ या बदल सकते हैं।',
    welcomeStep3Title: '4 आसान बटन',
    welcomeStep3Body: 'होम स्क्रीन या नीचे के बार से स्थान खोजें, जाँचें, रिपोर्ट करें और मदद लें।',
    welcomeStep3Note: 'नांदेड़ के वास्तविक स्थान "अभी ऑडिट नहीं हुआ" दिखते हैं। केवल डेमो कैंपस में सैंपल डेटा है।',
    exploreMapHint: 'जानकारी देखने के लिए पिन दबाएँ या स्थान बदलने के लिए खींचें।',
    showListAndMap: 'नक्शा और सूची',
  },
  mr: {
    illustrationLabel: 'चित्र',
    viewBtn: 'पहा',
    navHome: 'होम',
    navPlaces: 'ठिकाणे',
    navCheck: 'जाऊ शकतो?',
    navReport: 'तक्रार',
    navHelp: 'मदत',
    navManager: 'व्यवस्थापक',
    homeBadge: 'नांदेड · सुलभता मार्गदर्शक',
    homeTitle: 'जागा जाणून घ्या. आत्मविश्वासाने जा.',
    homeSubtitle: 'बाहेर पडण्यापूर्वी सार्वजनिक ठिकाणांची सोपी तपासणी.',
    bigFindTitle: 'ठिकाण शोधा',
    bigFindDesc: 'नांदेडमधील ठिकाणांचा नकाशा आणि यादी.',
    bigCheckTitle: 'मी तिथे जाऊ शकतो का?',
    bigCheckDesc: 'तुमच्या भेटीची टप्प्याटप्प्याने तपासणी.',
    bigReportTitle: 'समस्या कळवा',
    bigReportDesc: 'अडवलेला रॅम्प, बंद लिफ्ट किंवा अडचण सांगा.',
    bigHelpTitle: 'मदत',
    bigHelpDesc: 'ॲनिमेटेड गाइड, व्हिडिओ आणि रॅम्प तपासणी.',
    quickToolsLabel: 'झटपट साधने',
    welcomeReplay: 'स्वागत मार्गदर्शक पहा',
    managerHintUser: 'व्यवस्थापक डॅशबोर्डसाठी प्रोफाइलमध्ये व्यवस्थापक भूमिका निवडा.',
    photoPreviewLabel: 'पूर्वावलोकन',
    publicFolderLabel: 'फोटो फोल्डर',
    publicFolderHint: 'सर्वांना दिसण्यासाठी या फोल्डरमध्ये 1.jpg, 2.jpg, 3.jpg ठेवा.',
    readAloudBtn: 'वाचून दाखवा',
    stopReadingBtn: 'थांबवा',
    voiceNotSupported: 'या ब्राउझरमध्ये वाचून दाखवणे उपलब्ध नाही.',
    playBtn: 'सुरू करा',
    pauseBtn: 'थांबवा',
    prevBtn: 'मागील',
    nextBtn: 'पुढील',
    restartBtn: 'पुन्हा सुरू',
    stepOf: 'टप्पा',
    helpTitle: 'मदत आणि मार्गदर्शक',
    helpSubtitle: 'मोठ्या कॅप्शन आणि आवाजासह छोटे सोपे गाइड. काहीही आपोआप सुरू होत नाही.',
    animatedGuidesTitle: 'ॲनिमेटेड मार्गदर्शक',
    animatedGuidesHint: 'ॲपमध्येच तयार केलेले. सुरू करा किंवा पुढील दाबा.',
    ownVideosTitle: 'तुमचे व्हिडिओ मार्गदर्शक',
    ownVideosHint: 'public/videos/ मधून तुमचे व्हिडिओ कॅप्शनसह चालतात. बाहेरचे व्हिडिओ नाहीत.',
    videoDropHint: 'फाइल येथे ठेवा',
    videoReadyBadge: 'तयार',
    videoMissingNote: 'अद्याप व्हिडिओ फाइल नाही. खाली अपलोड करा किंवा public/videos/ मध्ये ठेवा.',
    guideFindTitle: 'ठिकाण शोधणे',
    guidePassportTitle: 'पासपोर्ट वाचणे',
    guideReportTitle: 'समस्या कळवणे',
    guideRampTitle: 'रॅम्प तपासणी',
    welcomeSkip: 'वगळा',
    welcomeNext: 'पुढे',
    welcomeStart: 'सुरू करा',
    welcomeBack: 'मागे',
    welcomeStep1Title: 'ACCESS360 मध्ये स्वागत आहे',
    welcomeStep1Body: 'जाण्यापूर्वी ठिकाण तुमच्यासाठी सोपे आहे का ते तपासा. खाली भाषा निवडा.',
    welcomeStep2Title: 'तुम्हाला काय उपयुक्त आहे?',
    welcomeStep2Body: 'तुमच्या गरजा निवडा. तुम्ही हे कधीही वगळू किंवा बदलू शकता.',
    welcomeStep3Title: '4 सोपी बटणे',
    welcomeStep3Body: 'होम स्क्रीन किंवा खालच्या बारमधून ठिकाण शोधा, तपासा, समस्या कळवा आणि मदत घ्या.',
    welcomeStep3Note: 'नांदेडची खरी ठिकाणे "अद्याप ऑडिट नाही" अशीच दिसतात. फक्त डेमो कॅम्पसमध्ये नमुना माहिती आहे.',
    exploreMapHint: 'माहिती पाहण्यासाठी पिन दाबा किंवा जागा बदलण्यासाठी ओढा.',
    showListAndMap: 'नकाशा आणि यादी',
  },
};
