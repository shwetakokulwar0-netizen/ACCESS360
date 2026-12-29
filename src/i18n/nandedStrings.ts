import { Language } from '../types';

export interface NandedExtraStrings {
  notYetAudited: string;
  approximatePin: string;
  confirmedPin: string;
  pinLocationTitle: string;
  pinInstructions: string;
  confirmPinBtn: string;
  pinConfirmedToast: string;
  findOnMapLabel: string;
  findOnMapPlaceholder: string;
  findOnMapBtn: string;
  findingOnMap: string;
  mapFoundPrefix: string;
  mapNotFound: string;
  mapError: string;
  applyFoundPin: string;
  addPhotoHint: string;
  addPhotoTitle: string;
  captionLabel: string;
  captionPlaceholder: string;
  altTextLabel: string;
  altTextPlaceholder: string;
  choosePhotoBtn: string;
  savePhotoBtn: string;
  photoMissingFile: string;
  photoMissingAlt: string;
  photoSavedToast: string;
  noPhotosYet: string;
  demoSampleBadge: string;
  auditBtn: string;
  closeAuditBtn: string;
  auditTitle: string;
  auditSubtitle: string;
  measurementLabel: string;
  measurementPlaceholder: string;
  auditDateLabel: string;
  auditNoteLabel: string;
  auditNotePlaceholder: string;
  facilityPhotoLabel: string;
  saveAuditBtn: string;
  auditSavedToast: string;
  measurementPrefix: string;
  unauditedCardNote: string;
  addStepBtn: string;
  addStepTitle: string;
  stepPlaceLabel: string;
  stepTitleLabel: string;
  stepTitlePlaceholder: string;
  stepDescLabel: string;
  stepDescPlaceholder: string;
  stepTipLabel: string;
  stepTipPlaceholder: string;
  stepFacilitiesLabel: string;
  saveStepBtn: string;
  stepAddedToast: string;
  stepMissingFields: string;
  customJourneyBadge: string;
  journeyNotAuditedHint: string;
  managerUnauditedNote: string;
  movePinToast: string;
}

export const nandedStrings: Record<Language, NandedExtraStrings> = {
  en: {
    notYetAudited: 'Not yet audited',
    approximatePin: 'Approximate pin',
    confirmedPin: 'Confirmed pin',
    pinLocationTitle: 'Map pin location',
    pinInstructions: 'Switch to Map view in Explore to drag the pin directly, or search OpenStreetMap below. Each click sends one search request.',
    confirmPinBtn: 'Confirm pin',
    pinConfirmedToast: 'Pin location marked as confirmed.',
    findOnMapLabel: 'Find on map (OpenStreetMap)',
    findOnMapPlaceholder: 'Search place name in Nanded',
    findOnMapBtn: 'Find on map',
    findingOnMap: 'Searching…',
    mapFoundPrefix: 'Found on map',
    mapNotFound: 'No matching location found in Nanded. Try dragging the pin manually.',
    mapError: 'Could not reach OpenStreetMap right now. You can drag the pin manually.',
    applyFoundPin: 'Move pin here',
    addPhotoHint: 'Add photo',
    addPhotoTitle: 'Add photo to gallery',
    captionLabel: 'Photo caption',
    captionPlaceholder: 'e.g., Main entrance ramp from street side',
    altTextLabel: 'Alt text (for screen readers)',
    altTextPlaceholder: 'Describe what is visible in the photo',
    choosePhotoBtn: 'Choose image',
    savePhotoBtn: 'Save photo',
    photoMissingFile: 'Please select an image file first.',
    photoMissingAlt: 'Please add short alt text so screen reader users understand this photo.',
    photoSavedToast: 'Photo saved locally on this device.',
    noPhotosYet: 'No real photos added yet. Upload a photo with a caption and alt text.',
    demoSampleBadge: 'Demo sample',
    auditBtn: 'Audit this place',
    closeAuditBtn: 'Close audit form',
    auditTitle: 'Audit this place',
    auditSubtitle: 'Record real observations with status, measurements, date, notes, and a photo. Saved locally on this device.',
    measurementLabel: 'Measurement (optional)',
    measurementPlaceholder: 'e.g., Width 120 cm, Slope 4.5°',
    auditDateLabel: 'Audit date',
    auditNoteLabel: 'Notes',
    auditNotePlaceholder: 'Describe exact condition, surface, or access tip',
    facilityPhotoLabel: 'Evidence photo (optional)',
    saveAuditBtn: 'Save audit entry',
    auditSavedToast: 'Audit saved — passport and score updated.',
    measurementPrefix: 'Measured',
    unauditedCardNote: 'No accessibility details invented. Audit this place to add real data.',
    addStepBtn: 'Add step for real place',
    addStepTitle: 'Add step for a real Nanded place',
    stepPlaceLabel: 'Place',
    stepTitleLabel: 'Step title',
    stepTitlePlaceholder: 'e.g., Enter through main gate',
    stepDescLabel: 'Step description',
    stepDescPlaceholder: 'Describe what the visitor needs to do here',
    stepTipLabel: 'Help tip (optional)',
    stepTipPlaceholder: 'e.g., Security desk is 10 m to the left',
    stepFacilitiesLabel: 'Facilities checked in this step',
    saveStepBtn: 'Add step',
    stepAddedToast: 'Step added and evaluated against saved audit data.',
    stepMissingFields: 'Please enter a step title and select at least one facility.',
    customJourneyBadge: 'Custom journey from audits',
    journeyNotAuditedHint: 'This real place has not yet been audited for these facilities. Audit its passport to get a real verdict.',
    managerUnauditedNote: 'No audit recorded yet',
    movePinToast: 'Pin moved (still marked approximate until you confirm).',
  },
  hi: {
    notYetAudited: 'अभी ऑडिट नहीं हुआ',
    approximatePin: 'अनुमानित पिन',
    confirmedPin: 'पुष्ट पिन',
    pinLocationTitle: 'मानचित्र पिन स्थान',
    pinInstructions: 'पिन को सीधे खींचने के लिए एक्सप्लोर मानचित्र देखें, या नीचे OpenStreetMap से खोजें। एक क्लिक में केवल एक खोज भेजी जाती है।',
    confirmPinBtn: 'पिन की पुष्टि करें',
    pinConfirmedToast: 'पिन स्थान की पुष्टि हो गई।',
    findOnMapLabel: 'मानचित्र पर खोजें (OpenStreetMap)',
    findOnMapPlaceholder: 'नांदेड़ में स्थान का नाम खोजें',
    findOnMapBtn: 'मानचित्र पर खोजें',
    findingOnMap: 'खोज रहे हैं…',
    mapFoundPrefix: 'मानचित्र पर मिला',
    mapNotFound: 'नांदेड़ में कोई मिलान नहीं मिला। पिन को हाथ से खींचें।',
    mapError: 'अभी OpenStreetMap से संपर्क नहीं हो सका। आप पिन को हाथ से खींच सकते हैं।',
    applyFoundPin: 'पिन यहाँ ले जाएँ',
    addPhotoHint: 'फ़ोटो जोड़ें',
    addPhotoTitle: 'गैलरी में फ़ोटो जोड़ें',
    captionLabel: 'फ़ोटो कैप्शन',
    captionPlaceholder: 'उदा., सड़क की ओर से मुख्य प्रवेश रैंप',
    altTextLabel: 'Alt टेक्स्ट (स्क्रीन रीडर के लिए)',
    altTextPlaceholder: 'फ़ोटो में क्या दिख रहा है, संक्षेप में लिखें',
    choosePhotoBtn: 'इमेज चुनें',
    savePhotoBtn: 'फ़ोटो सहेजें',
    photoMissingFile: 'कृपया पहले एक इमेज चुनें।',
    photoMissingAlt: 'स्क्रीन रीडर के लिए छोटा alt टेक्स्ट लिखें।',
    photoSavedToast: 'फ़ोटो इस डिवाइस पर सहेजी गई।',
    noPhotosYet: 'अभी कोई वास्तविक फ़ोटो नहीं जोड़ी गई। कैप्शन और alt टेक्स्ट के साथ जोड़ें।',
    demoSampleBadge: 'डेमो नमूना',
    auditBtn: 'इस स्थान का ऑडिट करें',
    closeAuditBtn: 'ऑडिट फ़ॉर्म बंद करें',
    auditTitle: 'इस स्थान का ऑडिट करें',
    auditSubtitle: 'स्थिति, माप, तारीख, नोट्स और फ़ोटो के साथ वास्तविक जानकारी दर्ज करें। यह इस डिवाइस पर सहेजी जाती है।',
    measurementLabel: 'माप (वैकल्पिक)',
    measurementPlaceholder: 'उदा., चौड़ाई 120 सेमी, ढलान 4.5°',
    auditDateLabel: 'ऑडिट तारीख',
    auditNoteLabel: 'नोट्स',
    auditNotePlaceholder: 'सही स्थिति या पहुंच सुझाव लिखें',
    facilityPhotoLabel: 'प्रमाण फ़ोटो (वैकल्पिक)',
    saveAuditBtn: 'ऑडिट सहेजें',
    auditSavedToast: 'ऑडिट सहेजा गया — पासपोर्ट और स्कोर अपडेट हुए।',
    measurementPrefix: 'माप',
    unauditedCardNote: 'कोई नकली जानकारी नहीं। वास्तविक डेटा जोड़ने के लिए ऑडिट करें।',
    addStepBtn: 'असली स्थान के लिए चरण जोड़ें',
    addStepTitle: 'नांदेड़ के वास्तविक स्थान के लिए चरण जोड़ें',
    stepPlaceLabel: 'स्थान',
    stepTitleLabel: 'चरण शीर्षक',
    stepTitlePlaceholder: 'उदा., मुख्य गेट से प्रवेश करें',
    stepDescLabel: 'विवरण',
    stepDescPlaceholder: 'यहाँ विज़िटर को क्या करना है',
    stepTipLabel: 'सहायता सुझाव (वैकल्पिक)',
    stepTipPlaceholder: 'उदा., सुरक्षा डेस्क बाएँ 10 मी पर है',
    stepFacilitiesLabel: 'जाँची जाने वाली सुविधाएँ',
    saveStepBtn: 'चरण जोड़ें',
    stepAddedToast: 'चरण जोड़ा गया और सहेजे गए ऑडिट से जाँचा गया।',
    stepMissingFields: 'कृपया शीर्षक लिखें और कम से कम एक सुविधा चुनें।',
    customJourneyBadge: 'ऑडिट से बनी कस्टम यात्रा',
    journeyNotAuditedHint: 'इन सुविधाओं के लिए इस स्थान का अभी ऑडिट नहीं हुआ है। वास्तविक परिणाम के लिए ऑडिट करें।',
    managerUnauditedNote: 'अभी कोई ऑडिट दर्ज नहीं',
    movePinToast: 'पिन हिलाया गया (पुष्टि तक अनुमानित रहेगा)।',
  },
  mr: {
    notYetAudited: 'अद्याप ऑडिट झालेले नाही',
    approximatePin: 'अंदाजे पिन',
    confirmedPin: 'निश्चित पिन',
    pinLocationTitle: 'नकाशा पिन स्थान',
    pinInstructions: 'पिन थेट हलवण्यासाठी एक्सप्लोर नकाशा वापरा किंवा खाली OpenStreetMap वर शोधा. प्रत्येक क्लिकला एकच शोध पाठवला जातो.',
    confirmPinBtn: 'पिन निश्चित करा',
    pinConfirmedToast: 'पिन स्थान निश्चित केले.',
    findOnMapLabel: 'नकाशावर शोधा (OpenStreetMap)',
    findOnMapPlaceholder: 'नांदेडमधील ठिकाणाचे नाव शोधा',
    findOnMapBtn: 'नकाशावर शोधा',
    findingOnMap: 'शोधत आहे…',
    mapFoundPrefix: 'नकाशावर सापडले',
    mapNotFound: 'नांदेडमध्ये जुळणारे ठिकाण सापडले नाही. पिन हाताने हलवा.',
    mapError: 'सध्या OpenStreetMap शी संपर्क होऊ शकला नाही. पिन हाताने हलवू शकता.',
    applyFoundPin: 'पिन इथे हलवा',
    addPhotoHint: 'फोटो जोडा',
    addPhotoTitle: 'गॅलरीत फोटो जोडा',
    captionLabel: 'फोटो कॅप्शन',
    captionPlaceholder: 'उदा., रस्त्याकडील मुख्य प्रवेश रॅम्प',
    altTextLabel: 'Alt मजकूर (स्क्रीन रीडरसाठी)',
    altTextPlaceholder: 'फोटोत काय दिसते ते थोडक्यात लिहा',
    choosePhotoBtn: 'फोटो निवडा',
    savePhotoBtn: 'फोटो जतन करा',
    photoMissingFile: 'कृपया आधी एक फोटो निवडा.',
    photoMissingAlt: 'स्क्रीन रीडरसाठी लहान alt मजकूर लिहा.',
    photoSavedToast: 'फोटो या डिव्हाइसवर जतन झाला.',
    noPhotosYet: 'अद्याप कोणताही खरा फोटो जोडलेला नाही. कॅप्शन आणि alt मजकुरासह जोडा.',
    demoSampleBadge: 'डेमो नमुना',
    auditBtn: 'या ठिकाणाचे ऑडिट करा',
    closeAuditBtn: 'ऑडिट फॉर्म बंद करा',
    auditTitle: 'या ठिकाणाचे ऑडिट करा',
    auditSubtitle: 'स्थिती, मोजमाप, तारीख, नोंदी आणि फोटोसह खरी माहिती नोंदवा. ही माहिती या डिव्हाइसवर जतन होते.',
    measurementLabel: 'मोजमाप (ऐच्छिक)',
    measurementPlaceholder: 'उदा., रुंदी 120 सेमी, उतार 4.5°',
    auditDateLabel: 'ऑडिट तारीख',
    auditNoteLabel: 'नोंदी',
    auditNotePlaceholder: 'नेमकी स्थिती किंवा उपयुक्त टीप लिहा',
    facilityPhotoLabel: 'पुरावा फोटो (ऐच्छिक)',
    saveAuditBtn: 'ऑडिट जतन करा',
    auditSavedToast: 'ऑडिट जतन झाले — पासपोर्ट आणि गुण अपडेट झाले.',
    measurementPrefix: 'मोजमाप',
    unauditedCardNote: 'कोणतीही काल्पनिक माहिती नाही. खरी माहिती जोडण्यासाठी ऑडिट करा.',
    addStepBtn: 'खऱ्या ठिकाणासाठी टप्पा जोडा',
    addStepTitle: 'नांदेडमधील खऱ्या ठिकाणासाठी टप्पा जोडा',
    stepPlaceLabel: 'ठिकाण',
    stepTitleLabel: 'टप्प्याचे शीर्षक',
    stepTitlePlaceholder: 'उदा., मुख्य गेटमधून प्रवेश करा',
    stepDescLabel: 'वर्णन',
    stepDescPlaceholder: 'इथे काय करावे ते लिहा',
    stepTipLabel: 'मदत टीप (ऐच्छिक)',
    stepTipPlaceholder: 'उदा., सुरक्षा डेस्क डावीकडे 10 मी वर आहे',
    stepFacilitiesLabel: 'तपासण्याच्या सुविधा',
    saveStepBtn: 'टप्पा जोडा',
    stepAddedToast: 'टप्पा जोडला आणि जतन केलेल्या ऑडिटवरून तपासला.',
    stepMissingFields: 'कृपया शीर्षक लिहा आणि किमान एक सुविधा निवडा.',
    customJourneyBadge: 'ऑडिटवरून बनलेला प्रवास',
    journeyNotAuditedHint: 'या सुविधांसाठी या ठिकाणाचे अद्याप ऑडिट झालेले नाही. खऱ्या निकालासाठी ऑडिट करा.',
    managerUnauditedNote: 'अद्याप ऑडिट नाही',
    movePinToast: 'पिन हलवला (निश्चित करेपर्यंत अंदाजे राहील).',
  },
};
