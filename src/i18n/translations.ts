import {
  AccessNeed,
  BarrierCategory,
  BarrierSeverity,
  FacilityKey,
  FacilityStatus,
  Language,
  PlaceCategory,
  ReportStatus,
} from '../types';

export interface TranslationDict {
  brandTagline: string;
  skipToContent: string;
  demoBanner: string;
  demoBadge: string;
  nav: {
    explore: string;
    journeys: string;
    report: string;
    tools: string;
    manager: string;
    videos: string;
    profile: string;
    guidedDemo: string;
    qrScan: string;
    campusRoute: string;
    rampCheck: string;
    emergency: string;
    home: string;
  };
  common: {
    back: string;
    save: string;
    saved: string;
    cancel: string;
    close: string;
    skip: string;
    next: string;
    previous: string;
    finish: string;
    reset: string;
    resetDemoData: string;
    search: string;
    filter: string;
    all: string;
    unknown: string;
    loading: string;
    noResults: string;
    illustrationLabel: string;
    demoAnalysis: string;
    needsRecheck: string;
    lastVerified: string;
    daysAgo: string;
    today: string;
    openPassport: string;
    print: string;
    uploadPhoto: string;
    uploadVideo: string;
    remove: string;
    viewAll: string;
    edit: string;
    language: string;
    theme: string;
    lightMode: string;
    darkMode: string;
    textSize: string;
    textNormal: string;
    textLarge: string;
    textXL: string;
    notifications: string;
    markAllRead: string;
    noNotifications: string;
    demoUser: string;
    switchUser: string;
    voiceInput: string;
    listening: string;
    voiceNotSupported: string;
    submit: string;
    errorRequired: string;
    estimateOnly: string;
    savedPlaces: string;
    places: string;
    reports: string;
    verified: string;
    fixed: string;
  };
  landing: {
    headline: string;
    subtitle: string;
    ctaExplore: string;
    ctaReport: string;
    ctaStartDemo: string;
    featurePassportTitle: string;
    featurePassportDesc: string;
    featureJourneyTitle: string;
    featureJourneyDesc: string;
    featureVerifyTitle: string;
    featureVerifyDesc: string;
    featureToolsTitle: string;
    featureToolsDesc: string;
    howItWorksTitle: string;
    disclaimer: string;
  };
  onboarding: {
    title: string;
    subtitle: string;
    stepNeeds: string;
    stepRole: string;
    roleUserTitle: string;
    roleUserDesc: string;
    roleManagerTitle: string;
    roleManagerDesc: string;
    selectNeedsHint: string;
    nameLabel: string;
    namePlaceholder: string;
    saveAndContinue: string;
  };
  needs: Record<AccessNeed, { label: string; desc: string }>;
  categories: Record<PlaceCategory, string>;
  facilities: Record<FacilityKey, string>;
  statuses: Record<FacilityStatus, string>;
  barrierCategories: Record<BarrierCategory, string>;
  severities: Record<BarrierSeverity, string>;
  reportStatuses: Record<ReportStatus, string>;
  explore: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    listView: string;
    mapView: string;
    savedOnly: string;
    stepFreeOnly: string;
    needsRecheckOnly: string;
    scanQr: string;
    personalizedFor: string;
    noNeedsHint: string;
    resultsCount: string;
    mapDemoNote: string;
    scoreGood: string;
    scorePartial: string;
    scoreLimited: string;
    scoreInsufficient: string;
    clearFilters: string;
  };
  passport: {
    title: string;
    passportId: string;
    scoreTitle: string;
    howCalculated: string;
    facilityChecklist: string;
    galleryTitle: string;
    addRealPhoto: string;
    qrTitle: string;
    qrDesc: string;
    printPassport: string;
    reportBarrierHere: string;
    planJourneyHere: string;
    liveAlertBanner: string;
    staleWarning: string;
    address: string;
    hours: string;
    contact: string;
    outOf: string;
    facilitiesChecked: string;
    demoNote: string;
    savePlace: string;
    savedPlace: string;
    recentReports: string;
    noReportsHere: string;
    availableCount: string;
    unavailableCount: string;
    unknownCount: string;
    needMatchPrefix: string;
  };
  qr: {
    title: string;
    subtitle: string;
    startCamera: string;
    stopCamera: string;
    uploadImage: string;
    manualEntry: string;
    manualPlaceholder: string;
    openByCode: string;
    notFound: string;
    cameraError: string;
    scanning: string;
    detected: string;
  };
  report: {
    title: string;
    subtitle: string;
    placeLabel: string;
    categoryLabel: string;
    severityLabel: string;
    descLabel: string;
    descPlaceholder: string;
    photoLabel: string;
    photoHint: string;
    blurToolTitle: string;
    blurToolDesc: string;
    blurBrushSize: string;
    blurUndo: string;
    blurReset: string;
    blurDoneBadge: string;
    aiSuggestBtn: string;
    aiSuggestedNote: string;
    aiApplied: string;
    submitReport: string;
    submittedSuccess: string;
    reportIdLabel: string;
    takePhotoCamera: string;
    dateLabel: string;
    timeLabel: string;
    tabSubmit: string;
    tabCommunity: string;
    tabMyReports: string;
    myReportsTitle: string;
    myReportsEmpty: string;
    feedTitle: string;
    verifyPrompt: string;
    voteYes: string;
    voteNo: string;
    voteUnsure: string;
    yourVote: string;
    confirmationsNeeded: string;
    alreadyVotedHint: string;
    switchUserHint: string;
    fixTrackerTitle: string;
    beforePhoto: string;
    afterPhoto: string;
    demoUserNote: string;
    liveStatusImpact: string;
    voiceFallbackNote: string;
  };
  manager: {
    title: string;
    subtitle: string;
    overviewTab: string;
    reportsTab: string;
    facilitiesTab: string;
    analyticsTab: string;
    totalReports: string;
    openVerified: string;
    fixedCount: string;
    recheckNeeded: string;
    replyPlaceholder: string;
    sendReply: string;
    changeStatus: string;
    markSent: string;
    markFixed: string;
    uploadAfterPhoto: string;
    updateFacilitiesTitle: string;
    selectPlace: string;
    range7: string;
    range30: string;
    range90: string;
    reportsOverTime: string;
    byCategory: string;
    heatmapTitle: string;
    heatmapDesc: string;
    liveUpdatedToast: string;
  };
  journey: {
    title: string;
    subtitle: string;
    selectTask: string;
    outcomeYes: string;
    outcomeWithHelp: string;
    outcomeNo: string;
    outcomeUnknown: string;
    verdictLabel: string;
    stepByStep: string;
    whyFailed: string;
    helpTip: string;
    estTime: string;
    minutes: string;
    checkedAgainst: string;
    openPassportForPlace: string;
    reportIssueHere: string;
    allClearStep: string;
    missingInfoStep: string;
  };
  routing: {
    title: string;
    subtitle: string;
    fromLabel: string;
    toLabel: string;
    findRoute: string;
    stepFreeToggle: string;
    accessibleRouteFound: string;
    standardRouteFound: string;
    noAccessibleRoute: string;
    noAccessibleRouteHint: string;
    totalDistance: string;
    meters: string;
    routeSteps: string;
    avoidedNote: string;
    liftStatusLabel: string;
    stairsBadge: string;
    tactileBadge: string;
    liftBrokenAlert: string;
    demoCampusNote: string;
    simulateBreakLift: string;
    simulateFixLift: string;
  };
  ramp: {
    title: string;
    subtitle: string;
    httpsNote: string;
    sensorMode: string;
    manualMode: string;
    requestPermission: string;
    calibrateFlat: string;
    calibratedAt: string;
    measureRamp: string;
    currentAngle: string;
    ratioLabel: string;
    targetStandard: string;
    riseLabel: string;
    lengthLabel: string;
    calculateBtn: string;
    resultPass: string;
    resultBorderline: string;
    resultTooSteep: string;
    sensorUnavailable: string;
    simulateAngleLabel: string;
    disclaimer: string;
  };
  emergency: {
    title: string;
    demoDisclaimer: string;
    bannerTitle: string;
    bannerSub: string;
    neverUseLift: string;
    nearestExitTitle: string;
    safeWaitingTitle: string;
    currentLocationLabel: string;
    stepFreeOnlyNote: string;
    vibrateBtn: string;
    vibrating: string;
    vibrateNotSupported: string;
    flashAlertBtn: string;
    stopFlash: string;
    exitStepsTitle: string;
  };
  videos: {
    title: string;
    subtitle: string;
    noVideoYet: string;
    uploadOwnVideo: string;
    captionsLabel: string;
    showCaptions: string;
    transcriptTitle: string;
    noAutoplayNote: string;
    customUploaded: string;
    resetVideo: string;
  };
  profile: {
    title: string;
    subtitle: string;
    savedPlacesTitle: string;
    noSavedPlaces: string;
    preferencesTitle: string;
    activeDemoUser: string;
    accessibilitySettings: string;
    roleLabel: string;
  };
  chat: {
    title: string;
    subtitle: string;
    placeholder: string;
    send: string;
    demoModeNote: string;
    quickQ1: string;
    quickQ2: string;
    quickQ3: string;
    quickQ4: string;
    welcome: string;
    dontKnow: string;
    openReportAction: string;
    openPassportAction: string;
    openJourneyAction: string;
    openRampAction: string;
    connectorNote: string;
  };
  guidedDemo: {
    title: string;
    stepOf: string;
    startBtn: string;
    exitBtn: string;
    goToStep: string;
    steps: Array<{ title: string; desc: string; actionLabel: string }>;
  };
}

export const translations: Record<Language, TranslationDict> = {
  en: {
    brandTagline: 'Know the space. Navigate with confidence.',
    skipToContent: 'Skip to main content',
    demoBanner: 'Demo data & simulated analysis only — not a certified accessibility audit.',
    demoBadge: 'Demo data',
    nav: {
      explore: 'Explore',
      journeys: 'Journeys',
      report: 'Report',
      tools: 'Tools',
      manager: 'Manager',
      videos: 'Guides',
      profile: 'Profile',
      guidedDemo: 'Guided Demo',
      qrScan: 'QR Scan',
      campusRoute: 'Campus Route',
      rampCheck: 'Ramp Check',
      emergency: 'Emergency Exit',
      home: 'Home',
    },
    common: {
      back: 'Back',
      save: 'Save',
      saved: 'Saved',
      cancel: 'Cancel',
      close: 'Close',
      skip: 'Skip for now',
      next: 'Next',
      previous: 'Previous',
      finish: 'Finish',
      reset: 'Reset',
      resetDemoData: 'Reset demo data',
      search: 'Search',
      filter: 'Filter',
      all: 'All',
      unknown: 'Unknown',
      loading: 'Loading...',
      noResults: 'No matching places found.',
      illustrationLabel: 'Illustration (Demo)',
      demoAnalysis: 'Demo analysis',
      needsRecheck: 'Needs re-check',
      lastVerified: 'Last verified',
      daysAgo: 'days ago',
      today: 'Today',
      openPassport: 'Open passport',
      print: 'Print',
      uploadPhoto: 'Upload photo',
      uploadVideo: 'Upload video',
      remove: 'Remove',
      viewAll: 'View all',
      edit: 'Edit',
      language: 'Language',
      theme: 'Theme',
      lightMode: 'Light',
      darkMode: 'Dark',
      textSize: 'Text size',
      textNormal: 'Standard',
      textLarge: 'Large',
      textXL: 'Extra large',
      notifications: 'Notifications',
      markAllRead: 'Mark all read',
      noNotifications: 'No notifications yet.',
      demoUser: 'Demo user',
      switchUser: 'Switch user',
      voiceInput: 'Voice input',
      listening: 'Listening...',
      voiceNotSupported: 'Voice input is not supported in this browser. Please type instead.',
      submit: 'Submit',
      errorRequired: 'Please fill in this required field.',
      estimateOnly: 'Estimate only',
      savedPlaces: 'Saved places',
      places: 'Places',
      reports: 'Reports',
      verified: 'Verified',
      fixed: 'Fixed',
    },
    landing: {
      headline: 'Know the space. Navigate with confidence.',
      subtitle:
        'Check whether a public place works for your mobility, visual, hearing, or caregiving needs before you step outside. Built with community verification, step-by-step Task Journeys, and practical field tools.',
      ctaExplore: 'Explore places',
      ctaReport: 'Report a barrier',
      ctaStartDemo: 'Start demo',
      featurePassportTitle: 'Accessibility Passports',
      featurePassportDesc: 'Inspect 12 key features per place with verification dates, stale-data warnings, and printable QR codes.',
      featureJourneyTitle: 'Task Journeys',
      featureJourneyDesc: 'Check an entire trip—from main gate to counter to toilet—and see which exact step works or needs help.',
      featureVerifyTitle: 'Community Verification',
      featureVerifyDesc: 'Report barriers with manual face and plate blurring. Three community confirmations update live passports.',
      featureToolsTitle: 'Field & Safety Tools',
      featureToolsDesc: 'Barrier-free campus routing, phone-sensor Ramp Check, and step-free Emergency Exit guidance.',
      howItWorksTitle: 'Built for everyday confidence',
      disclaimer:
        'All places, reports, scores, and AI suggestions in this preview use local demo data and simulated analysis. Always confirm urgent access or emergency routes with on-site staff.',
    },
    onboarding: {
      title: 'Personalize ACCESS360',
      subtitle: 'Tell us what matters most when you visit a place. You can change this anytime or skip for now.',
      stepNeeds: 'Select your access needs',
      stepRole: 'Choose your role',
      roleUserTitle: 'Visitor / Caregiver',
      roleUserDesc: 'Explore places, see personalised scores, plan Task Journeys, and report or verify barriers.',
      roleManagerTitle: 'Facility Manager',
      roleManagerDesc: 'Review verified reports, reply to visitors, mark repairs fixed, and update facility statuses.',
      selectNeedsHint: 'Choose one or more options. Scores and Task Journeys adapt immediately.',
      nameLabel: 'Display name (optional)',
      namePlaceholder: 'e.g., Asha Kulkarni',
      saveAndContinue: 'Save and explore',
    },
    needs: {
      wheelchair: { label: 'Wheelchair / Mobility', desc: 'Ramps, step-free entrances, lifts, wide pathways, accessible toilets.' },
      visual: { label: 'Visual', desc: 'Tactile paving, Braille signage, audio announcements, safe pathways.' },
      hearing: { label: 'Hearing', desc: 'Visual alerts, hearing loops, sign language assistance.' },
      elderly: { label: 'Elderly', desc: 'Gentle ramps, lifts, reliable pathways, accessible parking, toilets.' },
      caregiver: { label: 'Caregiver / Family', desc: 'Drop-off parking, step-free access, toilets, clear wayfinding.' },
    },
    categories: {
      demo: 'Demo Campus',
      transport: 'Transport',
      college: 'Colleges',
      school: 'Schools',
      religious: 'Religious places',
      shopping: 'Shopping',
      public_service: 'Public services',
    },
    facilities: {
      entrance: 'Step-free entrance',
      ramp: 'Ramp',
      lift: 'Lift / Elevator',
      toilet: 'Accessible toilet',
      parking: 'Accessible parking',
      pathway: 'Wide smooth pathway',
      tactilePath: 'Tactile path',
      brailleSigns: 'Braille signs',
      audioAnnouncements: 'Audio announcements',
      visualAlerts: 'Visual alerts',
      hearingLoop: 'Hearing loop',
      signLanguageHelp: 'Sign language help',
    },
    statuses: {
      available: 'Available',
      unavailable: 'Not available',
      unknown: 'Unknown',
    },
    barrierCategories: {
      broken_lift: 'Broken lift',
      blocked_ramp: 'Blocked ramp',
      stairs_no_alt: 'Stairs with no alternative',
      narrow_pathway: 'Narrow pathway',
      parking_blocked: 'Blocked parking',
      missing_signage: 'Missing signage',
      uneven_path: 'Uneven path',
      steep_ramp: 'Steep or unsafe ramp',
      no_tactile: 'Missing / damaged tactile path',
      toilet_issue: 'Accessible toilet issue',
      broken_pathway: 'Broken pathway',
      lighting_issue: 'Poor lighting / visual alert',
      other: 'Other barrier',
    },
    severities: {
      low: 'Low',
      medium: 'Medium',
      high: 'High',
    },
    reportStatuses: {
      reported: 'Reported',
      verified: 'Verified',
      sent: 'Sent to facility',
      fixed: 'Fixed',
    },
    explore: {
      title: 'Explore Nanded places',
      subtitle: '21 real Nanded locations (starting Unknown / Not yet audited) plus 1 fictional Demo Campus for testing.',
      searchPlaceholder: 'Search by place name, area, category, or ID...',
      listView: 'List',
      mapView: 'Map',
      savedOnly: 'Saved only',
      stepFreeOnly: 'Step-free entrance',
      needsRecheckOnly: 'Needs re-check',
      scanQr: 'Scan QR',
      personalizedFor: 'Scored for',
      noNeedsHint: 'All needs weighted equally. Select your needs in Profile for a personalised score.',
      resultsCount: 'places shown',
      mapDemoNote: 'Centered on Nanded, Maharashtra. Real pins start as approximate until dragged & confirmed or matched via OpenStreetMap.',
      scoreGood: 'Good match',
      scorePartial: 'Partial match',
      scoreLimited: 'Limited access',
      scoreInsufficient: 'Not yet audited',
      clearFilters: 'Clear filters',
    },
    passport: {
      title: 'Accessibility Passport',
      passportId: 'Passport ID',
      scoreTitle: 'Personalised score',
      howCalculated: 'How this score was calculated',
      facilityChecklist: 'Facility checklist (12 items)',
      galleryTitle: 'Place gallery',
      addRealPhoto: 'Add your photo',
      qrTitle: 'Passport QR code',
      qrDesc: 'Print and post this QR code at the entrance so visitors can scan it before entering.',
      printPassport: 'Print passport',
      reportBarrierHere: 'Report a barrier here',
      planJourneyHere: 'Plan Task Journey',
      liveAlertBanner: 'Live update: A community-verified barrier is affecting this place.',
      staleWarning: 'Some details were last verified over 30 days ago and are marked Needs re-check.',
      address: 'Address',
      hours: 'Hours',
      contact: 'Contact',
      outOf: 'out of 100',
      facilitiesChecked: 'known features',
      demoNote: 'Demo record — not an official government or certified audit.',
      savePlace: 'Save place',
      savedPlace: 'Saved',
      recentReports: 'Community reports for this place',
      noReportsHere: 'No barrier reports filed for this place yet.',
      availableCount: 'Available',
      unavailableCount: 'Not available',
      unknownCount: 'Unknown',
      needMatchPrefix: 'Weighted for your selected needs',
    },
    qr: {
      title: 'Scan or enter Passport QR',
      subtitle: 'Use your camera, upload a QR image, or enter the Passport ID manually.',
      startCamera: 'Start camera scanner',
      stopCamera: 'Stop camera',
      uploadImage: 'Upload QR image',
      manualEntry: 'Manual Passport ID entry',
      manualPlaceholder: 'e.g., A360-DEMO-01',
      openByCode: 'Open passport',
      notFound: 'No passport found matching that ID. Try A360-DEMO-01 or A360-TRN-01.',
      cameraError: 'Camera access was denied or unavailable. Use manual ID entry or image upload.',
      scanning: 'Point your camera at an ACCESS360 QR code...',
      detected: 'Passport detected! Opening...',
    },
    report: {
      title: 'Report a barrier & verify',
      subtitle: 'Upload a photo, blur faces and number plates before saving, and verify community reports.',
      placeLabel: 'Place',
      categoryLabel: 'Barrier category',
      severityLabel: 'Severity',
      descLabel: 'Description',
      descPlaceholder: 'Describe what is blocked, broken, or missing and exact floor/location...',
      photoLabel: 'Photo (stored locally in your browser)',
      photoHint: 'Optional. After selecting a photo, drag on it to blur faces or vehicle number plates.',
      blurToolTitle: 'Privacy blur tool',
      blurToolDesc: 'Drag across faces, bystanders, or number plates to permanently pixelate/blur them before saving.',
      blurBrushSize: 'Brush size',
      blurUndo: 'Undo',
      blurReset: 'Reset image',
      blurDoneBadge: 'Privacy blur applied',
      aiSuggestBtn: 'Analyze with AI (demo)',
      aiSuggestedNote: 'AI-assisted preliminary analysis, not a certified accessibility assessment. Review and edit freely before submitting.',
      aiApplied: 'Applied suggestion',
      submitReport: 'Submit barrier report',
      submittedSuccess: 'Report saved! Switch demo users below to add 3 community confirmations.',
      reportIdLabel: 'Report ID',
      takePhotoCamera: 'Take photo (Camera)',
      dateLabel: 'Date observed',
      timeLabel: 'Time observed',
      tabSubmit: 'Report a barrier',
      tabCommunity: 'Verify reports',
      tabMyReports: 'My Reports',
      myReportsTitle: 'My Reports & Fix Timeline',
      myReportsEmpty: 'No reports submitted by the active demo user yet. File a report or switch demo users to inspect theirs.',
      feedTitle: 'Community reports & verification',
      verifyPrompt: 'Can you confirm this barrier exists?',
      voteYes: 'Yes',
      voteNo: 'No',
      voteUnsure: 'Not sure',
      yourVote: 'Your vote',
      confirmationsNeeded: 'confirmations to verify',
      alreadyVotedHint: 'One vote per user. Use the demo user switcher to demonstrate 3 confirmations.',
      switchUserHint: 'Switch active demo user to cast another vote:',
      fixTrackerTitle: 'Fix tracker',
      beforePhoto: 'Before photo',
      afterPhoto: 'After-fix photo',
      demoUserNote: 'Demo simulation: switching users lets judges test the 3-confirmation rule.',
      liveStatusImpact: 'Live status: once verified (3 Yes votes), linked passport status, score, and campus routes update automatically.',
      voiceFallbackNote: 'Type directly if voice input is unavailable in your browser.',
    },
    manager: {
      title: 'Facility manager dashboard',
      subtitle: 'Respond to verified barriers, update repair statuses, upload after-fix photos, and review analytics.',
      overviewTab: 'Overview',
      reportsTab: 'Reports queue',
      facilitiesTab: 'Update facilities',
      analyticsTab: 'Heatmap & analytics',
      totalReports: 'Total reports',
      openVerified: 'Verified open',
      fixedCount: 'Marked fixed',
      recheckNeeded: 'Places needing re-check',
      replyPlaceholder: 'Write a response to visitors (e.g., technician scheduled)...',
      sendReply: 'Post reply',
      changeStatus: 'Change status',
      markSent: 'Send to facility (simulated)',
      markFixed: 'Mark fixed',
      uploadAfterPhoto: 'Upload after-fix photo',
      updateFacilitiesTitle: 'Update live place facilities',
      selectPlace: 'Select place',
      range7: '7 days',
      range30: '30 days',
      range90: '90 days',
      reportsOverTime: 'Reports over time',
      byCategory: 'Reports by barrier category',
      heatmapTitle: 'Barrier hotspot heatmap (Demo)',
      heatmapDesc: 'Visualizes report concentration across the 8 demo locations for the selected time window.',
      liveUpdatedToast: 'Passport, score, and campus routes updated live.',
    },
    journey: {
      title: 'Task Journey planner',
      subtitle: 'Check an entire real-life task from the main gate to the counter and toilet against your access needs.',
      selectTask: 'Choose a task',
      outcomeYes: 'Yes — feasible',
      outcomeWithHelp: 'With help',
      outcomeNo: 'No — blocked',
      outcomeUnknown: 'Not enough information',
      verdictLabel: 'Can I complete this?',
      stepByStep: 'Step-by-step check',
      whyFailed: 'What needs attention',
      helpTip: 'Practical tip',
      estTime: 'Est. time',
      minutes: 'min',
      checkedAgainst: 'Checked against',
      openPassportForPlace: 'Open place passport',
      reportIssueHere: 'Report a barrier here',
      allClearStep: 'All required features for your needs are available and up to date.',
      missingInfoStep: 'Some required features are unknown or need re-checking.',
    },
    routing: {
      title: 'Barrier-free campus route',
      subtitle: 'Plan a step-free route across the demo college campus. Automatically avoids stairs and verified broken lifts.',
      fromLabel: 'Start point',
      toLabel: 'Destination',
      findRoute: 'Find route',
      stepFreeToggle: 'Step-free route (avoid stairs & broken lifts)',
      accessibleRouteFound: 'Accessible route available',
      standardRouteFound: 'Standard route (includes stairs)',
      noAccessibleRoute: 'No accessible route exists right now',
      noAccessibleRouteHint: 'The only step-free link to this floor/building is currently unavailable (lift reported broken). Ask campus staff for assistance or ground-floor service.',
      totalDistance: 'Total distance',
      meters: 'm',
      routeSteps: 'Route steps',
      avoidedNote: 'Avoids stairs and out-of-service lifts.',
      liftStatusLabel: 'Academic Block Lift status',
      stairsBadge: 'Has stairs',
      tactileBadge: 'Tactile guide',
      liftBrokenAlert: 'Live alert: Academic Block Lift is currently unavailable. Routes avoid it automatically.',
      demoCampusNote: 'Defined demo campus path network (not live GPS indoor tracking).',
      simulateBreakLift: 'Test: mark lift unavailable',
      simulateFixLift: 'Test: mark lift available',
    },
    ramp: {
      title: 'Ramp Check',
      subtitle: 'Measure ramp slope using your phone tilt sensor or manual rise and run measurements. Estimate only.',
      httpsNote: 'Phone motion sensors require HTTPS and user permission. Manual entry works on every device.',
      sensorMode: 'Phone tilt sensor',
      manualMode: 'Manual rise & length',
      requestPermission: 'Enable tilt sensor',
      calibrateFlat: 'Calibrate on flat ground',
      calibratedAt: 'Calibrated zero offset',
      measureRamp: 'Live slope estimate',
      currentAngle: 'Slope angle',
      ratioLabel: 'Estimated ratio',
      targetStandard: 'Target reference: 1:12 slope (about 4.8°)',
      riseLabel: 'Vertical rise (cm)',
      lengthLabel: 'Horizontal length / run (cm)',
      calculateBtn: 'Calculate slope',
      resultPass: 'Meets 1:12 target (≤ 4.8°)',
      resultBorderline: 'Borderline (4.9° – 6.0°)',
      resultTooSteep: 'Too steep (> 6.0°)',
      sensorUnavailable: 'Device tilt sensor not detected on this browser. Use the manual test slider or enter rise and length.',
      simulateAngleLabel: 'Desktop test slider (simulated angle)',
      disclaimer: 'Estimate only — not a certified engineering or legal compliance measurement.',
    },
    emergency: {
      title: 'Emergency Exit Mode (Demo)',
      demoDisclaimer: 'DEMO ONLY: In a real emergency, always follow fire alarms, local emergency services, and trained on-site staff first.',
      bannerTitle: 'Emergency exit guidance (Demo)',
      bannerSub: 'Shows the nearest step-free exit and safe waiting point. Never suggests using a lift.',
      neverUseLift: 'NEVER use a lift during a fire or emergency evacuation.',
      nearestExitTitle: 'Nearest step-free exit',
      safeWaitingTitle: 'Safe waiting point (refuge area)',
      currentLocationLabel: 'Select your current campus zone',
      stepFreeOnlyNote: 'Routes strictly exclude lifts and steep stairs.',
      vibrateBtn: 'Trigger alert vibration',
      vibrating: 'Vibration pattern sent (if supported)',
      vibrateNotSupported: 'Vibration API not supported on this device.',
      flashAlertBtn: 'Toggle high-contrast visual alert',
      stopFlash: 'Stop visual alert',
      exitStepsTitle: 'Step-free exit instructions',
    },
    videos: {
      title: 'How-to video guides',
      subtitle: 'Short guides for Accessibility Passports, barrier reporting, and Ramp Check. Captions and full transcripts included. No autoplay.',
      noVideoYet: 'Video slot ready — upload your recorded clip below.',
      uploadOwnVideo: 'Upload your video file (MP4/WebM)',
      captionsLabel: 'Captions',
      showCaptions: 'Show captions',
      transcriptTitle: 'Full transcript',
      noAutoplayNote: 'Autoplay is disabled by design.',
      customUploaded: 'Custom video saved locally in browser.',
      resetVideo: 'Remove uploaded video',
    },
    profile: {
      title: 'Your profile & preferences',
      subtitle: 'Manage your access needs, language, role, display settings, and saved places.',
      savedPlacesTitle: 'Saved places',
      noSavedPlaces: 'You have not saved any places yet. Open a place passport to save it.',
      preferencesTitle: 'Needs & display preferences',
      activeDemoUser: 'Active demo user',
      accessibilitySettings: 'Reading & contrast settings',
      roleLabel: 'Role',
    },
    chat: {
      title: 'ACCESS360 Assistant',
      subtitle: 'Data-grounded helper (local demo matching)',
      placeholder: 'Ask about a place, wheelchair access, toilets, or reporting...',
      send: 'Send',
      demoModeNote: 'Demo mode: answers strictly from app data without an API key.',
      quickQ1: 'Can a wheelchair user visit Demo Campus?',
      quickQ2: 'Is Hazur Sahib Railway Station audited yet?',
      quickQ3: 'How do I report a broken lift?',
      quickQ4: 'Is the Demo Campus lift working?',
      welcome: 'Hello! I can check our 21 real Nanded places and the fictional Demo Campus, open Accessibility Passports, or help file a report. I never invent missing data and will say "I don\'t know" if a place has not yet been audited.',
      dontKnow: 'I don\'t know based on the app data available right now. That detail is missing or marked unknown in the passport. Would you like to report or verify it?',
      openReportAction: 'Open report form',
      openPassportAction: 'Open passport',
      openJourneyAction: 'Open Task Journey',
      openRampAction: 'Open Ramp Check',
      connectorNote: 'Ready for an optional server-side LLM connector when an API key is configured on a backend.',
    },
    guidedDemo: {
      title: 'Guided Demo for Judges',
      stepOf: 'Step',
      startBtn: 'Start guided demo',
      exitBtn: 'Exit tour',
      goToStep: 'Go to screen',
      steps: [
        {
          title: '1. Onboarding & Needs',
          desc: 'Choose access needs (for example Wheelchair + Elderly) and language. Personalised scores and Task Journeys adapt instantly.',
          actionLabel: 'Open Onboarding',
        },
        {
          title: '2. Task Journey',
          desc: 'Pick "Pay fees at college" to see step-by-step feasibility from main gate to counter to toilet—showing exactly which step fails or needs help.',
          actionLabel: 'Open Task Journey',
        },
        {
          title: '3. Report a Barrier',
          desc: 'Report a broken lift at Apex College with the privacy blur tool and simulated Demo analysis suggestion.',
          actionLabel: 'Open Report Form',
        },
        {
          title: '4. Three Community Verifications',
          desc: 'Switch demo users and vote "Yes" 3 times on a report. On the 3rd confirmation, the report becomes Verified.',
          actionLabel: 'Verify Reports',
        },
        {
          title: '5. Live Passport & Route Update',
          desc: 'Open Apex College passport and Campus Route—the verified broken lift immediately lowers the score and blocks lift routes.',
          actionLabel: 'Check Passport',
        },
        {
          title: '6. Manager Marks Fixed',
          desc: 'Switch to Facility Manager dashboard, reply to visitors, attach an after-fix photo, and mark the issue Fixed.',
          actionLabel: 'Open Manager',
        },
        {
          title: '7. Passport Recovers Live',
          desc: 'Return to Apex College passport to confirm the lift is marked Available again and scores/routes recover immediately.',
          actionLabel: 'View Updated Passport',
        },
      ],
    },
  },
  hi: {
    brandTagline: 'जगह को जानें। आत्मविश्वास से आगे बढ़ें।',
    skipToContent: 'मुख्य सामग्री पर जाएं',
    demoBanner: 'केवल डेमो डेटा और सिमुलेटेड विश्लेषण — यह प्रमाणित ऑडिट नहीं है।',
    demoBadge: 'डेमो डेटा',
    nav: {
      explore: 'खोजें',
      journeys: 'यात्राएं',
      report: 'रिपोर्ट',
      tools: 'टूल्स',
      manager: 'प्रबंधक',
      videos: 'गाइड',
      profile: 'प्रोफ़ाइल',
      guidedDemo: 'गाइडेड डेमो',
      qrScan: 'QR स्कैन',
      campusRoute: 'कैंपस रूट',
      rampCheck: 'रैंप जांच',
      emergency: 'आपातकालीन निकास',
      home: 'होम',
    },
    common: {
      back: 'वापस',
      save: 'सहेजें',
      saved: 'सहेजा गया',
      cancel: 'रद्द करें',
      close: 'बंद करें',
      skip: 'अभी छोड़ें',
      next: 'अगला',
      previous: 'पिछला',
      finish: 'पूरा करें',
      reset: 'रीसेट',
      resetDemoData: 'डेमो डेटा रीसेट करें',
      search: 'खोजें',
      filter: 'फ़िल्टर',
      all: 'सभी',
      unknown: 'अज्ञात',
      loading: 'लोड हो रहा है...',
      noResults: 'कोई मेल खाने वाली जगह नहीं मिली।',
      illustrationLabel: 'चित्रण (डेमो)',
      demoAnalysis: 'डेमो विश्लेषण',
      needsRecheck: 'पुनः जांच आवश्यक',
      lastVerified: 'अंतिम सत्यापन',
      daysAgo: 'दिन पहले',
      today: 'आज',
      openPassport: 'पासपोर्ट खोलें',
      print: 'प्रिंट करें',
      uploadPhoto: 'फ़ोटो अपलोड करें',
      uploadVideo: 'वीडियो अपलोड करें',
      remove: 'हटाएं',
      viewAll: 'सभी देखें',
      edit: 'बदलें',
      language: 'भाषा',
      theme: 'थीम',
      lightMode: 'लाइट',
      darkMode: 'डार्क',
      textSize: 'फ़ॉन्ट आकार',
      textNormal: 'सामान्य',
      textLarge: 'बड़ा',
      textXL: 'बहुत बड़ा',
      notifications: 'सूचनाएं',
      markAllRead: 'सभी पढ़ा हुआ मानें',
      noNotifications: 'अभी कोई सूचना नहीं है।',
      demoUser: 'डेमो उपयोगकर्ता',
      switchUser: 'उपयोगकर्ता बदलें',
      voiceInput: 'आवाज़ से लिखें',
      listening: 'सुन रहे हैं...',
      voiceNotSupported: 'इस ब्राउज़र में वॉइस इनपुट उपलब्ध नहीं है। कृपया टाइप करें।',
      submit: 'जमा करें',
      errorRequired: 'कृपया यह आवश्यक जानकारी भरें।',
      estimateOnly: 'केवल अनुमान',
      savedPlaces: 'सहेजी गई जगहें',
      places: 'जगहें',
      reports: 'रिपोर्ट्स',
      verified: 'सत्यापित',
      fixed: 'ठीक हुआ',
    },
    landing: {
      headline: 'जगह को जानें। आत्मविश्वास से आगे बढ़ें।',
      subtitle:
        'जाने से पहले जांचें कि कोई सार्वजनिक स्थान आपकी गतिशीलता, दृष्टि, श्रवण या देखभाल आवश्यकताओं के अनुकूल है या नहीं। समुदाय द्वारा सत्यापित पासपोर्ट और व्यावहारिक टूल्स के साथ।',
      ctaExplore: 'जगहें देखें',
      ctaReport: 'बाधा रिपोर्ट करें',
      ctaStartDemo: 'डेमो शुरू करें',
      featurePassportTitle: 'सुगम्यता पासपोर्ट',
      featurePassportDesc: 'प्रत्येक स्थान की 12 प्रमुख सुविधाओं की स्थिति, सत्यापन तिथि और प्रिंट करने योग्य QR कोड देखें।',
      featureJourneyTitle: 'टास्क जर्नी',
      featureJourneyDesc: 'गेट से काउंटर और शौचालय तक पूरे काम की जांच करें और जानें कि कौन-सा चरण बाधित है।',
      featureVerifyTitle: 'सामुदायिक सत्यापन',
      featureVerifyDesc: 'चेहरे और नंबर प्लेट ब्लर करके रिपोर्ट करें। 3 पुष्टि के बाद पासपोर्ट तुरंत अपडेट होता है।',
      featureToolsTitle: 'फ़ील्ड और सुरक्षा टूल्स',
      featureToolsDesc: 'बाधा-मुक्त कैंपस रूट, फोन सेंसर रैंप जांच और आपातकालीन निकास मार्गदर्शन।',
      howItWorksTitle: 'दैनिक आत्मविश्वास के लिए निर्मित',
      disclaimer:
        'इस डेमो की सभी जगहें, रिपोर्ट्स, स्कोर और AI सुझाव स्थानीय डेमो डेटा पर आधारित हैं। किसी भी आपातकालीन स्थिति में स्थानीय कर्मचारियों से संपर्क करें।',
    },
    onboarding: {
      title: 'ACCESS360 को अपने अनुसार सेट करें',
      subtitle: 'बताएं कि आपके लिए सबसे महत्वपूर्ण क्या है। आप इसे कभी भी बदल सकते हैं।',
      stepNeeds: 'अपनी आवश्यकताएं चुनें',
      stepRole: 'अपनी भूमिका चुनें',
      roleUserTitle: 'आगंतुक / देखभालकर्ता',
      roleUserDesc: 'जगहें खोजें, व्यक्तिगत स्कोर देखें, टास्क जर्नी योजना बनाएं और बाधा रिपोर्ट करें।',
      roleManagerTitle: 'सुविधा प्रबंधक',
      roleManagerDesc: 'सत्यापित रिपोर्ट्स देखें, जवाब दें, मरम्मत ठीक चिह्नित करें और सुविधाएं अपडेट करें।',
      selectNeedsHint: 'एक या अधिक विकल्प चुनें। स्कोर और टास्क जर्नी तुरंत बदल जाएंगे।',
      nameLabel: 'नाम (वैकल्पिक)',
      namePlaceholder: 'उदा., आशा कुलकर्णी',
      saveAndContinue: 'सहेजें और आगे बढ़ें',
    },
    needs: {
      wheelchair: { label: 'व्हीलचेयर / गतिशीलता', desc: 'रैंप, समतल प्रवेश, लिफ्ट, चौड़े रास्ते और सुगम शौचालय।' },
      visual: { label: 'दृष्टि सहायता', desc: 'टैक्टाइल पथ, ब्रेल साइन, ऑडियो घोषणाएं, सुरक्षित रास्ते।' },
      hearing: { label: 'श्रवण सहायता', desc: 'दृश्य अलर्ट, हियरिंग लूप, सांकेतिक भाषा सहायता।' },
      elderly: { label: 'वरिष्ठ नागरिक', desc: 'हल्के ढलान वाले रैंप, लिफ्ट, पार्किंग और सुगम शौचालय।' },
      caregiver: { label: 'देखभालकर्ता / परिवार', desc: 'ड्रॉप-ऑफ पार्किंग, सीढ़ी-रहित प्रवेश, स्पष्ट दिशा-निर्देश।' },
    },
    categories: {
      demo: 'डेमो कैंपस',
      transport: 'परिवहन',
      college: 'कॉलेज',
      school: 'स्कूल',
      religious: 'धार्मिक स्थान',
      shopping: 'खरीदारी',
      public_service: 'सार्वजनिक सेवाएं',
    },
    facilities: {
      entrance: 'सीढ़ी-रहित प्रवेश',
      ramp: 'रैंप',
      lift: 'लिफ्ट',
      toilet: 'सुगम शौचालय',
      parking: 'सुगम पार्किंग',
      pathway: 'चौड़ा समतल रास्ता',
      tactilePath: 'टैक्टाइल पथ',
      brailleSigns: 'ब्रेल संकेत',
      audioAnnouncements: 'ऑडियो घोषणाएं',
      visualAlerts: 'दृश्य अलर्ट',
      hearingLoop: 'हियरिंग लूप',
      signLanguageHelp: 'सांकेतिक भाषा सहायता',
    },
    statuses: {
      available: 'उपलब्ध',
      unavailable: 'उपलब्ध नहीं',
      unknown: 'अज्ञात',
    },
    barrierCategories: {
      broken_lift: 'खराब लिफ्ट',
      blocked_ramp: 'अवरुद्ध रैंप',
      stairs_no_alt: 'बिना विकल्प वाली सीढ़ियां',
      narrow_pathway: 'संकरा रास्ता',
      parking_blocked: 'अवरुद्ध पार्किंग',
      missing_signage: 'साइन बोर्ड गायब',
      uneven_path: 'ऊबड़-खाबड़ रास्ता',
      steep_ramp: 'खतरनाक ढलान वाला रैंप',
      no_tactile: 'टैक्टाइल पथ गायब/टूटा',
      toilet_issue: 'सुगम शौचालय समस्या',
      broken_pathway: 'टूटा रास्ता',
      lighting_issue: 'कम रोशनी / दृश्य अलर्ट',
      other: 'अन्य बाधा',
    },
    severities: {
      low: 'कम',
      medium: 'मध्यम',
      high: 'गंभीर',
    },
    reportStatuses: {
      reported: 'रिपोर्ट किया गया',
      verified: 'सत्यापित',
      sent: 'प्रबंधक को भेजा गया',
      fixed: 'ठीक हो गया',
    },
    explore: {
      title: 'नांदेड़ के स्थान खोजें',
      subtitle: 'नांदेड़ के 21 वास्तविक स्थान (ऑडिट से पहले अज्ञात) और परीक्षण के लिए 1 काल्पनिक डेमो कैंपस।',
      searchPlaceholder: 'नाम, क्षेत्र, श्रेणी या आईडी से खोजें...',
      listView: 'सूची',
      mapView: 'नक्शा',
      savedOnly: 'केवल सहेजे गए',
      stepFreeOnly: 'सीढ़ी-रहित प्रवेश',
      needsRecheckOnly: 'पुनः जांच आवश्यक',
      scanQr: 'QR स्कैन',
      personalizedFor: 'स्कोर आधार:',
      noNeedsHint: 'सभी आवश्यकताएं समान मानी गई हैं। प्रोफ़ाइल में अपनी आवश्यकताएं चुनें।',
      resultsCount: 'जगहें दिख रही हैं',
      mapDemoNote: 'नांदेड़, महाराष्ट्र पर केंद्रित। पुष्टि होने तक पिन अनुमानित माने जाते हैं।',
      scoreGood: 'उत्तम अनुकूल',
      scorePartial: 'आंशिक अनुकूल',
      scoreLimited: 'सीमित सुविधा',
      scoreInsufficient: 'अभी ऑडिट नहीं हुआ',
      clearFilters: 'फ़िल्टर हटाएं',
    },
    passport: {
      title: 'सुगम्यता पासपोर्ट',
      passportId: 'पासपोर्ट आईडी',
      scoreTitle: 'व्यक्तिगत स्कोर',
      howCalculated: 'यह स्कोर कैसे गिना गया',
      facilityChecklist: 'सुविधा सूची (12 बिंदु)',
      galleryTitle: 'स्थान गैलरी',
      addRealPhoto: 'अपनी फ़ोटो जोड़ें',
      qrTitle: 'पासपोर्ट QR कोड',
      qrDesc: 'प्रवेश द्वार पर लगाने के लिए इस QR कोड को प्रिंट करें।',
      printPassport: 'पासपोर्ट प्रिंट करें',
      reportBarrierHere: 'यहां बाधा रिपोर्ट करें',
      planJourneyHere: 'टास्क जर्नी देखें',
      liveAlertBanner: 'लाइव अपडेट: एक सत्यापित बाधा इस स्थान को प्रभावित कर रही है।',
      staleWarning: 'कुछ जानकारी 30 दिन से पुरानी है और पुनः जांच आवश्यक के रूप में चिह्नित है।',
      address: 'पता',
      hours: 'समय',
      contact: 'संपर्क',
      outOf: '100 में से',
      facilitiesChecked: 'ज्ञात सुविधाएं',
      demoNote: 'डेमो रिकॉर्ड — यह कोई आधिकारिक ऑडिट नहीं है।',
      savePlace: 'सहेजें',
      savedPlace: 'सहेजा गया',
      recentReports: 'इस स्थान की रिपोर्ट्स',
      noReportsHere: 'इस स्थान के लिए अभी कोई बाधा रिपोर्ट नहीं है।',
      availableCount: 'उपलब्ध',
      unavailableCount: 'उपलब्ध नहीं',
      unknownCount: 'अज्ञात',
      needMatchPrefix: 'आपकी चुनी हुई आवश्यकताओं के अनुसार भारित',
    },
    qr: {
      title: 'पासपोर्ट QR स्कैन या दर्ज करें',
      subtitle: 'कैमरा, छवि अपलोड या मैनुअल आईडी से पासपोर्ट खोलें।',
      startCamera: 'कैमरा स्कैनर शुरू करें',
      stopCamera: 'कैमरा बंद करें',
      uploadImage: 'QR छवि अपलोड करें',
      manualEntry: 'मैनुअल पासपोर्ट आईडी',
      manualPlaceholder: 'उदा., A360-DEMO-01',
      openByCode: 'पासपोर्ट खोलें',
      notFound: 'इस आईडी से कोई पासपोर्ट नहीं मिला। A360-DEMO-01 आज़माएं।',
      cameraError: 'कैमरा उपलब्ध नहीं है। कृपया मैनुअल आईडी दर्ज करें।',
      scanning: 'कैमरा ACCESS360 QR कोड पर रखें...',
      detected: 'पासपोर्ट मिला! खुल रहा है...',
    },
    report: {
      title: 'बाधा रिपोर्ट और सत्यापन',
      subtitle: 'फ़ोटो अपलोड करें, चेहरे व नंबर प्लेट ब्लर करें और समुदाय की रिपोर्ट सत्यापित करें।',
      placeLabel: 'स्थान',
      categoryLabel: 'बाधा श्रेणी',
      severityLabel: 'गंभीरता',
      descLabel: 'विवरण',
      descPlaceholder: 'क्या बंद, टूटा या गायब है और कहां है, इसका विवरण लिखें...',
      photoLabel: 'फ़ोटो (ब्राउज़र में सुरक्षित)',
      photoHint: 'वैकल्पिक। फ़ोटो चुनकर चेहरे या नंबर प्लेट पर उंगली/माउस से ब्लर करें।',
      blurToolTitle: 'प्राइवेसी ब्लर टूल',
      blurToolDesc: 'सहेजने से पहले चेहरे या नंबर प्लेट पर ड्रैग करके ब्लर करें।',
      blurBrushSize: 'ब्रश आकार',
      blurUndo: 'वापस लें',
      blurReset: 'फ़ोटो रीसेट करें',
      blurDoneBadge: 'प्राइवेसी ब्लर लागू',
      aiSuggestBtn: 'श्रेणी सुझाव (डेमो विश्लेषण)',
      aiSuggestedNote: 'AI-सहायता प्राप्त प्रारंभिक विश्लेषण, यह प्रमाणित सुगम्यता मूल्यांकन नहीं है। जमा करने से पहले समीक्षा करें और बदलें।',
      aiApplied: 'सुझाव लागू हुआ',
      submitReport: 'रिपोर्ट जमा करें',
      submittedSuccess: 'रिपोर्ट सहेजी गई! 3 पुष्टि दिखाने के लिए नीचे डेमो उपयोगकर्ता बदलें।',
      reportIdLabel: 'रिपोर्ट आईडी',
      takePhotoCamera: 'फ़ोटो लें (कैमरा)',
      dateLabel: 'देखी गई तिथि',
      timeLabel: 'समय',
      tabSubmit: 'बाधा रिपोर्ट करें',
      tabCommunity: 'सत्यापन करें',
      tabMyReports: 'मेरी रिपोर्ट्स',
      myReportsTitle: 'मेरी रिपोर्ट्स और मरम्मत समयरेखा',
      myReportsEmpty: 'इस डेमो उपयोगकर्ता द्वारा अभी कोई रिपोर्ट जमा नहीं की गई है।',
      feedTitle: 'सामुदायिक रिपोर्ट्स और सत्यापन',
      verifyPrompt: 'क्या आप इस बाधा की पुष्टि करते हैं?',
      voteYes: 'हाँ',
      voteNo: 'नहीं',
      voteUnsure: 'पता नहीं',
      yourVote: 'आपका मत',
      confirmationsNeeded: 'पुष्टि शेष',
      alreadyVotedHint: 'प्रति उपयोगकर्ता एक मत। 3 पुष्टि दिखाने के लिए डेमो उपयोगकर्ता बदलें।',
      switchUserHint: 'अन्य मत देने के लिए डेमो उपयोगकर्ता चुनें:',
      fixTrackerTitle: 'मरम्मत ट्रैकर',
      beforePhoto: 'पहले की फ़ोटो',
      afterPhoto: 'ठीक होने के बाद फ़ोटो',
      demoUserNote: 'डेमो सुविधा: 3-पुष्टि नियम दिखाने के लिए उपयोगकर्ता बदल सकते हैं।',
      liveStatusImpact: 'लाइव अपडेट: 3 "हाँ" मत मिलते ही पासपोर्ट, स्कोर और कैंपस रूट तुरंत बदलते हैं।',
      voiceFallbackNote: 'यदि वॉइस इनपुट उपलब्ध नहीं हो तो सीधे टाइप करें।',
    },
    manager: {
      title: 'सुविधा प्रबंधक डैशबोर्ड',
      subtitle: 'सत्यापित बाधाओं पर जवाब दें, स्थिति बदलें, ठीक होने की फ़ोटो अपलोड करें और विश्लेषण देखें।',
      overviewTab: 'सारांश',
      reportsTab: 'रिपोर्ट्स कतार',
      facilitiesTab: 'सुविधाएं अपडेट करें',
      analyticsTab: 'हीटमैप और विश्लेषण',
      totalReports: 'कुल रिपोर्ट्स',
      openVerified: 'सत्यापित खुली',
      fixedCount: 'ठीक की गईं',
      recheckNeeded: 'पुनः जांच वाले स्थान',
      replyPlaceholder: 'आगंतुकों के लिए संदेश लिखें...',
      sendReply: 'जवाब भेजें',
      changeStatus: 'स्थिति बदलें',
      markSent: 'सुविधा को भेजें (डेमो)',
      markFixed: 'ठीक चिह्नित करें',
      uploadAfterPhoto: 'ठीक होने के बाद फ़ोटो अपलोड करें',
      updateFacilitiesTitle: 'लाइव सुविधाएं अपडेट करें',
      selectPlace: 'स्थान चुनें',
      range7: '7 दिन',
      range30: '30 दिन',
      range90: '90 दिन',
      reportsOverTime: 'समय के साथ रिपोर्ट्स',
      byCategory: 'श्रेणी के अनुसार रिपोर्ट्स',
      heatmapTitle: 'बाधा हीटमैप (डेमो)',
      heatmapDesc: 'चयनित समय अवधि में 8 डेमो स्थानों पर रिपोर्ट की सघनता दिखाता है।',
      liveUpdatedToast: 'पासपोर्ट, स्कोर और कैंपस रूट लाइव अपडेट हो गए।',
    },
    journey: {
      title: 'टास्क जर्नी प्लानर',
      subtitle: 'गेट से काउंटर और शौचालय तक पूरे काम को अपनी आवश्यकताओं के आधार पर जांचें।',
      selectTask: 'कार्य चुनें',
      outcomeYes: 'हाँ — संभव है',
      outcomeWithHelp: 'मदद के साथ',
      outcomeNo: 'नहीं — बाधित',
      outcomeUnknown: 'पर्याप्त जानकारी नहीं',
      verdictLabel: 'क्या मैं यह काम पूरा कर सकता/सकती हूँ?',
      stepByStep: 'चरण-दर-चरण जांच',
      whyFailed: 'ध्यान देने योग्य बिंदु',
      helpTip: 'व्यावहारिक सुझाव',
      estTime: 'अनुमानित समय',
      minutes: 'मिनट',
      checkedAgainst: 'जांचा गया',
      openPassportForPlace: 'स्थान पासपोर्ट खोलें',
      reportIssueHere: 'बाधा रिपोर्ट करें',
      allClearStep: 'इस चरण की सभी आवश्यक सुविधाएं उपलब्ध और अद्यतन हैं।',
      missingInfoStep: 'कुछ आवश्यक सुविधाएं अज्ञात हैं या पुनः जांच चाहती हैं।',
    },
    routing: {
      title: 'बाधा-मुक्त कैंपस रूट',
      subtitle: 'डेमो कॉलेज कैंपस में सीढ़ी-रहित रास्ता खोजें। सीढ़ियों और खराब लिफ्ट से अपने आप बचता है।',
      fromLabel: 'प्रारंभ बिंदु',
      toLabel: 'गंतव्य',
      findRoute: 'रास्ता खोजें',
      stepFreeToggle: 'सीढ़ी-रहित रास्ता (सीढ़ियां और खराब लिफ्ट छोड़ें)',
      accessibleRouteFound: 'सुगम रास्ता उपलब्ध है',
      standardRouteFound: 'सामान्य रास्ता (सीढ़ियां शामिल)',
      noAccessibleRoute: 'अभी कोई सुगम रास्ता उपलब्ध नहीं है',
      noAccessibleRouteHint: 'इस मंज़िल का एकमात्र लिफ्ट रास्ता अभी बंद है। कृपया कैंपस स्टाफ से सहायता लें।',
      totalDistance: 'कुल दूरी',
      meters: 'मी.',
      routeSteps: 'रास्ते के चरण',
      avoidedNote: 'सीढ़ियों और बंद लिफ्ट से बचता है।',
      liftStatusLabel: 'अकादमिक ब्लॉक लिफ्ट स्थिति',
      stairsBadge: 'सीढ़ियां हैं',
      tactileBadge: 'टैक्टाइल गाइड',
      liftBrokenAlert: 'लाइव अलर्ट: लिफ्ट अभी उपलब्ध नहीं है। रूट अपने आप दूसरा रास्ता दिखा रहा है।',
      demoCampusNote: 'यह पूर्व-परिभाषित डेमो कैंपस नेटवर्क है (लाइव GPS नहीं)।',
      simulateBreakLift: 'टेस्ट: लिफ्ट बंद करें',
      simulateFixLift: 'टेस्ट: लिफ्ट चालू करें',
    },
    ramp: {
      title: 'रैंप जांच',
      subtitle: 'फोन सेंसर या मैनुअल ऊंचाई और लंबाई से रैंप का ढलान जांचें। केवल अनुमान।',
      httpsNote: 'फोन सेंसर के लिए HTTPS और अनुमति आवश्यक है। मैनुअल गणना हर डिवाइस पर काम करती है।',
      sensorMode: 'फोन टिल्ट सेंसर',
      manualMode: 'मैनुअल ऊंचाई और लंबाई',
      requestPermission: 'सेंसर अनुमति दें',
      calibrateFlat: 'समतल ज़मीन पर कैलिब्रेट करें',
      calibratedAt: 'कैलिब्रेटेड ऑफ़सेट',
      measureRamp: 'लाइव ढलान अनुमान',
      currentAngle: 'ढलान कोण',
      ratioLabel: 'अनुमानित अनुपात',
      targetStandard: 'लक्ष्य मानक: 1:12 ढलान (लगभग 4.8°)',
      riseLabel: 'ऊंचाई (सेमी)',
      lengthLabel: 'लंबाई (सेमी)',
      calculateBtn: 'ढलान निकालें',
      resultPass: '1:12 लक्ष्य के अनुकूल (≤ 4.8°)',
      resultBorderline: 'सीमा पर (4.9° – 6.0°)',
      resultTooSteep: 'बहुत तेज़ ढलान (> 6.0°)',
      sensorUnavailable: 'इस डिवाइस पर टिल्ट सेंसर नहीं मिला। मैनुअल स्लाइडर या मान उपयोग करें।',
      simulateAngleLabel: 'डेस्कटॉप टेस्ट स्लाइडर (सिमुलेटेड कोण)',
      disclaimer: 'केवल अनुमान — यह प्रमाणित इंजीनियरिंग माप नहीं है।',
    },
    emergency: {
      title: 'आपातकालीन निकास मोड (डेमो)',
      demoDisclaimer: 'केवल डेमो: वास्तविक आपात स्थिति में हमेशा फ़ायर अलार्म और प्रशिक्षित कर्मचारियों के निर्देश मानें।',
      bannerTitle: 'आपातकालीन निकास मार्गदर्शन (डेमो)',
      bannerSub: 'निकटतम सीढ़ी-रहित निकास और सुरक्षित प्रतीक्षा बिंदु दिखाता है। लिफ्ट कभी नहीं सुझाता।',
      neverUseLift: 'आग या आपात स्थिति में लिफ्ट का उपयोग कभी न करें।',
      nearestExitTitle: 'निकटतम सीढ़ी-रहित निकास',
      safeWaitingTitle: 'सुरक्षित प्रतीक्षा बिंदु',
      currentLocationLabel: 'अपना वर्तमान क्षेत्र चुनें',
      stepFreeOnlyNote: 'केवल लिफ्ट-मुक्त और सीढ़ी-रहित मार्ग।',
      vibrateBtn: 'अलर्ट कंपन चलाएं',
      vibrating: 'कंपन पैटर्न भेजा गया (यदि समर्थित हो)',
      vibrateNotSupported: 'इस डिवाइस पर कंपन समर्थित नहीं है।',
      flashAlertBtn: 'दृश्य अलर्ट चालू/बंद करें',
      stopFlash: 'दृश्य अलर्ट बंद करें',
      exitStepsTitle: 'निकास निर्देश',
    },
    videos: {
      title: 'वीडियो मार्गदर्शिका',
      subtitle: 'पासपोर्ट, रिपोर्टिंग और रैंप जांच के लिए छोटे गाइड। कैप्शन व ट्रांसक्रिप्ट सहित। ऑटोप्ले बंद है।',
      noVideoYet: 'वीडियो स्लॉट तैयार है — अपना रिकॉर्ड किया वीडियो अपलोड करें।',
      uploadOwnVideo: 'अपना वीडियो अपलोड करें (MP4/WebM)',
      captionsLabel: 'कैप्शन',
      showCaptions: 'कैप्शन दिखाएं',
      transcriptTitle: 'पूरा ट्रांसक्रिप्ट',
      noAutoplayNote: 'ऑटोप्ले डिज़ाइन के अनुसार बंद रखा गया है।',
      customUploaded: 'आपका वीडियो ब्राउज़र में सहेजा गया।',
      resetVideo: 'अपलोड वीडियो हटाएं',
    },
    profile: {
      title: 'प्रोफ़ाइल और प्राथमिकताएं',
      subtitle: 'अपनी आवश्यकताएं, भाषा, भूमिका और सहेजी गई जगहें प्रबंधित करें।',
      savedPlacesTitle: 'सहेजी गई जगहें',
      noSavedPlaces: 'अभी कोई जगह सहेजी नहीं गई है।',
      preferencesTitle: 'आवश्यकताएं और डिस्प्ले',
      activeDemoUser: 'सक्रिय डेमो उपयोगकर्ता',
      accessibilitySettings: 'पढ़ने और कॉन्ट्रास्ट की सेटिंग्स',
      roleLabel: 'भूमिका',
    },
    chat: {
      title: 'ACCESS360 सहायक',
      subtitle: 'ऐप डेटा पर आधारित सहायक (डेमो)',
      placeholder: 'जगह, व्हीलचेयर सुविधा या रिपोर्टिंग के बारे में पूछें...',
      send: 'भेजें',
      demoModeNote: 'डेमो मोड: बिना API कुंजी के केवल ऐप डेटा से उत्तर।',
      quickQ1: 'क्या व्हीलचेयर उपयोगकर्ता डेमो कैंपस जा सकते हैं?',
      quickQ2: 'क्या हज़ूर साहिब रेलवे स्टेशन का ऑडिट हुआ है?',
      quickQ3: 'खराब लिफ्ट की रिपोर्ट कैसे करें?',
      quickQ4: 'क्या डेमो कैंपस की लिफ्ट चल रही है?',
      welcome: 'नमस्ते! मैं नांदेड़ के 21 वास्तविक स्थानों और डेमो कैंपस की जानकारी दे सकता हूँ। डेटा न होने पर मैं "मुझे नहीं पता" कहूंगा।',
      dontKnow: 'मौजूदा ऐप डेटा के आधार पर मुझे इसकी जानकारी नहीं है। यह विवरण अज्ञात है। क्या आप रिपोर्ट करना चाहेंगे?',
      openReportAction: 'रिपोर्ट फ़ॉर्म खोलें',
      openPassportAction: 'पासपोर्ट खोलें',
      openJourneyAction: 'टास्क जर्नी खोलें',
      openRampAction: 'रैंप जांच खोलें',
      connectorNote: 'भविष्य में सर्वर-साइड AI मॉडल जोड़ने के लिए तैयार।',
    },
    guidedDemo: {
      title: 'जजों के लिए गाइडेड डेमो',
      stepOf: 'चरण',
      startBtn: 'गाइडेड डेमो शुरू करें',
      exitBtn: 'बाहर निकलें',
      goToStep: 'स्क्रीन पर जाएं',
      steps: [
        { title: '1. ऑनबोर्डिंग और आवश्यकताएं', desc: 'अपनी आवश्यकताएं (जैसे व्हीलचेयर + वरिष्ठ) और भाषा चुनें। स्कोर तुरंत बदलेंगे।', actionLabel: 'ऑनबोर्डिंग खोलें' },
        { title: '2. टास्क जर्नी', desc: '"कॉलेज में फीस जमा करें" चुनकर देखें कि गेट से काउंटर तक कौन-सा चरण काम करता है।', actionLabel: 'जर्नी खोलें' },
        { title: '3. बाधा रिपोर्ट करें', desc: 'प्राइवेसी ब्लर टूल और डेमो विश्लेषण सुझाव के साथ खराब लिफ्ट रिपोर्ट करें।', actionLabel: 'रिपोर्ट खोलें' },
        { title: '4. 3 सामुदायिक पुष्टि', desc: 'डेमो उपयोगकर्ता बदलकर 3 बार "हाँ" वोट करें ताकि रिपोर्ट सत्यापित हो जाए।', actionLabel: 'सत्यापन करें' },
        { title: '5. लाइव पासपोर्ट और रूट अपडेट', desc: 'सत्यापित लिफ्ट बाधा तुरंत स्कोर कम करती है और कैंपस रूट बदलती है।', actionLabel: 'पासपोर्ट देखें' },
        { title: '6. प्रबंधक ठीक चिह्नित करे', desc: 'प्रबंधक डैशबोर्ड से जवाब दें और स्थिति "ठीक हो गया" करें।', actionLabel: 'प्रबंधक खोलें' },
        { title: '7. पासपोर्ट पुनः सामान्य', desc: 'वापस जाकर देखें कि लिफ्ट उपलब्ध हो गई है और स्कोर सुधर गया है।', actionLabel: 'अपडेट पासपोर्ट देखें' },
      ],
    },
  },
  mr: {
    brandTagline: 'जागा जाणून घ्या. आत्मविश्वासाने प्रवास करा.',
    skipToContent: 'मुख्य मजकुरावर जा',
    demoBanner: 'केवळ डेमो डेटा आणि सिम्युलेटेड विश्लेषण — हे प्रमाणित ऑडिट नाही.',
    demoBadge: 'डेमो डेटा',
    nav: {
      explore: 'शोधा',
      journeys: 'प्रवास',
      report: 'तक्रार',
      tools: 'साधने',
      manager: 'व्यवस्थापक',
      videos: 'मार्गदर्शक',
      profile: 'प्रोफाइल',
      guidedDemo: 'गाइडेड डेमो',
      qrScan: 'QR स्कॅन',
      campusRoute: 'कॅम्पस मार्ग',
      rampCheck: 'रॅम्प तपासणी',
      emergency: 'आपत्कालीन मार्ग',
      home: 'मुख्यपृष्ठ',
    },
    common: {
      back: 'मागे',
      save: 'जतन करा',
      saved: 'जतन केले',
      cancel: 'रद्द करा',
      close: 'बंद करा',
      skip: 'आत्ता वगळा',
      next: 'पुढे',
      previous: 'मागे',
      finish: 'पूर्ण करा',
      reset: 'रीसेट',
      resetDemoData: 'डेमो डेटा रीसेट करा',
      search: 'शोधा',
      filter: 'फिल्टर',
      all: 'सर्व',
      unknown: 'अज्ञात',
      loading: 'लोड होत आहे...',
      noResults: 'कोणतेही जुळणारे ठिकाण सापडले नाही.',
      illustrationLabel: 'चित्र (डेमो)',
      demoAnalysis: 'डेमो विश्लेषण',
      needsRecheck: 'पुनर्तपासणी आवश्यक',
      lastVerified: 'शेवटची पडताळणी',
      daysAgo: 'दिवसांपूर्वी',
      today: 'आज',
      openPassport: 'पासपोर्ट उघडा',
      print: 'प्रिंट करा',
      uploadPhoto: 'फोटो अपलोड करा',
      uploadVideo: 'व्हिडिओ अपलोड करा',
      remove: 'काढा',
      viewAll: 'सर्व पहा',
      edit: 'बदला',
      language: 'भाषा',
      theme: 'थीम',
      lightMode: 'लाईट',
      darkMode: 'डार्क',
      textSize: 'मजकूर आकार',
      textNormal: 'सामान्य',
      textLarge: 'मोठा',
      textXL: 'खूप मोठा',
      notifications: 'सूचना',
      markAllRead: 'सर्व वाचले म्हणून चिन्हांकित करा',
      noNotifications: 'अद्याप कोणतीही सूचना नाही.',
      demoUser: 'डेमो वापरकर्ता',
      switchUser: 'वापरकर्ता बदला',
      voiceInput: 'आवाजाने टाइप करा',
      listening: 'ऐकत आहे...',
      voiceNotSupported: 'या ब्राउझरमध्ये व्हॉइस इनपुट उपलब्ध नाही. कृपया टाइप करा.',
      submit: 'सबमिट करा',
      errorRequired: 'कृपया ही आवश्यक माहिती भरा.',
      estimateOnly: 'केवळ अंदाज',
      savedPlaces: 'जतन केलेली ठिकाणे',
      places: 'ठिकाणे',
      reports: 'तक्रारी',
      verified: 'पडताळणी झाली',
      fixed: 'दुरुस्त झाले',
    },
    landing: {
      headline: 'जागा जाणून घ्या. आत्मविश्वासाने प्रवास करा.',
      subtitle:
        'भेट देण्यापूर्वी सार्वजनिक ठिकाण तुमच्या गरजांनुसार सोयीचे आहे का ते तपासा. समुदाय पडताळणी केलेले पासपोर्ट आणि प्रत्यक्ष साधनांसह.',
      ctaExplore: 'ठिकाणे पहा',
      ctaReport: 'अडथळा कळवा',
      ctaStartDemo: 'डेमो सुरू करा',
      featurePassportTitle: 'सुगम्यता पासपोर्ट',
      featurePassportDesc: 'प्रत्येक ठिकाणाच्या 12 सुविधा, पडताळणी तारीख आणि प्रिंट करण्यायोग्य QR कोड पहा.',
      featureJourneyTitle: 'टास्क जर्नी',
      featureJourneyDesc: 'गेटपासून काउंटर आणि स्वच्छतागृहापर्यंत संपूर्ण प्रवास तपासा.',
      featureVerifyTitle: 'समुदाय पडताळणी',
      featureVerifyDesc: 'चेहरे व नंबर प्लेट ब्लर करून तक्रार नोंदवा. 3 पुष्टीनंतर पासपोर्ट लगेच अपडेट होतो.',
      featureToolsTitle: 'क्षेत्र व सुरक्षा साधने',
      featureToolsDesc: 'अडथळामुक्त कॅम्पस मार्ग, रॅम्प तपासणी आणि आपत्कालीन निकास मार्गदर्शन.',
      howItWorksTitle: 'दैनंदिन आत्मविश्वासासाठी बनवलेले',
      disclaimer:
        'या डेमोमधील सर्व ठिकाणे, तक्रारी, स्कोअर आणि AI सूचना स्थानिक डेमो डेटावर आधारित आहेत. आपत्कालीन परिस्थितीत स्थानिक कर्मचाऱ्यांच्या सूचना पाळा.',
    },
    onboarding: {
      title: 'ACCESS360 आपल्यानुसार सेट करा',
      subtitle: 'तुमच्यासाठी काय महत्त्वाचे आहे ते निवडा. तुम्ही हे कधीही बदलू शकता.',
      stepNeeds: 'तुमच्या गरजा निवडा',
      stepRole: 'तुमची भूमिका निवडा',
      roleUserTitle: 'भेट देणारे / काळजीवाहक',
      roleUserDesc: 'ठिकाणे पहा, वैयक्तिक स्कोअर तपासा, प्रवास योजना करा आणि अडथळा कळवा.',
      roleManagerTitle: 'सुविधा व्यवस्थापक',
      roleManagerDesc: 'पडताळणी झालेल्या तक्रारी पहा, उत्तर द्या, दुरुस्त चिन्हांकित करा आणि सुविधा अपडेट करा.',
      selectNeedsHint: 'एक किंवा अधिक पर्याय निवडा. स्कोअर आणि टास्क जर्नी लगेच बदलतील.',
      nameLabel: 'नाव (ऐच्छिक)',
      namePlaceholder: 'उदा., आशा कुलकर्णी',
      saveAndContinue: 'जतन करा आणि पुढे जा',
    },
    needs: {
      wheelchair: { label: 'व्हीलचेअर / हालचाल', desc: 'रॅम्प, पायऱ्यांशिवाय प्रवेश, लिफ्ट, रुंद रस्ते आणि सुगम स्वच्छतागृह.' },
      visual: { label: 'दृष्टी सहाय्य', desc: 'टॅक्टाइल पथ, ब्रेल फलक, ऑडिओ सूचना, सुरक्षित मार्ग.' },
      hearing: { label: 'श्रवण सहाय्य', desc: 'दृश्य इशारे, हिअरिंग लूप, सांकेतिक भाषा मदत.' },
      elderly: { label: 'ज्येष्ठ नागरिक', desc: 'सौम्य उताराचा रॅम्प, लिफ्ट, पार्किंग आणि स्वच्छतागृह.' },
      caregiver: { label: 'काळजीवाहक / कुटुंब', desc: 'ड्रॉप-ऑफ पार्किंग, पायऱ्यांशिवाय प्रवेश, स्पष्ट दिशा.' },
    },
    categories: {
      demo: 'डेमो कॅम्पस',
      transport: 'वाहतूक',
      college: 'महाविद्यालये',
      school: 'शाळा',
      religious: 'धार्मिक स्थळे',
      shopping: 'खरेदी',
      public_service: 'सार्वजनिक सेवा',
    },
    facilities: {
      entrance: 'पायऱ्यांशिवाय प्रवेश',
      ramp: 'रॅम्प',
      lift: 'लिफ्ट',
      toilet: 'सुगम स्वच्छतागृह',
      parking: 'सुगम पार्किंग',
      pathway: 'रुंद सपाट रस्ता',
      tactilePath: 'टॅक्टाइल पथ',
      brailleSigns: 'ब्रेल फलक',
      audioAnnouncements: 'ऑडिओ घोषणा',
      visualAlerts: 'दृश्य इशारे',
      hearingLoop: 'हिअरिंग लूप',
      signLanguageHelp: 'सांकेतिक भाषा मदत',
    },
    statuses: {
      available: 'उपलब्ध',
      unavailable: 'उपलब्ध नाही',
      unknown: 'अज्ञात',
    },
    barrierCategories: {
      broken_lift: 'बंद लिफ्ट',
      blocked_ramp: 'अडवलेला रॅम्प',
      stairs_no_alt: 'पर्यायाशिवाय पायऱ्या',
      narrow_pathway: 'अरुंद रस्ता',
      parking_blocked: 'अडवलेले पार्किंग',
      missing_signage: 'दिशाफलक नाही',
      uneven_path: 'खराब/असमतल रस्ता',
      steep_ramp: 'तीव्र उताराचा रॅम्प',
      no_tactile: 'टॅक्टाइल पथ नाही/तुटलेला',
      toilet_issue: 'स्वच्छतागृह समस्या',
      broken_pathway: 'तुटलेला रस्ता',
      lighting_issue: 'कमी प्रकाश / दृश्य इशारे',
      other: 'इतर अडथळा',
    },
    severities: {
      low: 'कमी',
      medium: 'मध्यम',
      high: 'गंभीर',
    },
    reportStatuses: {
      reported: 'नोंदवले',
      verified: 'पडताळणी झाली',
      sent: 'व्यवस्थापनाकडे पाठवले',
      fixed: 'दुरुस्त झाले',
    },
    explore: {
      title: 'नांदेडमधील ठिकाणे शोधा',
      subtitle: 'नांदेडमधील 21 खरी ठिकाणे (ऑडिट होईपर्यंत अज्ञात) आणि चाचणीसाठी 1 काल्पनिक डेमो कॅम्पस.',
      searchPlaceholder: 'नाव, परिसर, प्रकार किंवा आयडीने शोधा...',
      listView: 'यादी',
      mapView: 'नकाशा',
      savedOnly: 'फक्त जतन केलेली',
      stepFreeOnly: 'पायऱ्यांशिवाय प्रवेश',
      needsRecheckOnly: 'पुनर्तपासणी आवश्यक',
      scanQr: 'QR स्कॅन',
      personalizedFor: 'स्कोअर आधार:',
      noNeedsHint: 'सर्व गरजांना समान महत्त्व आहे. प्रोफाइलमध्ये गरजा निवडा.',
      resultsCount: 'ठिकाणे दिसत आहेत',
      mapDemoNote: 'नांदेड, महाराष्ट्रवर केंद्रित. निश्चित करेपर्यंत पिन अंदाजे राहतात.',
      scoreGood: 'उत्तम अनुकूल',
      scorePartial: 'अंशत: अनुकूल',
      scoreLimited: 'मर्यादित सुविधा',
      scoreInsufficient: 'अद्याप ऑडिट नाही',
      clearFilters: 'फिल्टर काढा',
    },
    passport: {
      title: 'सुगम्यता पासपोर्ट',
      passportId: 'पासपोर्ट आयडी',
      scoreTitle: 'वैयक्तिक स्कोअर',
      howCalculated: 'हा स्कोअर कसा मोजला',
      facilityChecklist: 'सुविधा यादी (12 मुद्दे)',
      galleryTitle: 'ठिकाण गॅलरी',
      addRealPhoto: 'तुमचा फोटो जोडा',
      qrTitle: 'पासपोर्ट QR कोड',
      qrDesc: 'प्रवेशद्वारावर लावण्यासाठी हा QR कोड प्रिंट करा.',
      printPassport: 'पासपोर्ट प्रिंट करा',
      reportBarrierHere: 'इथे अडथळा कळवा',
      planJourneyHere: 'टास्क जर्नी पहा',
      liveAlertBanner: 'लाइव्ह अपडेट: पडताळलेला अडथळा या ठिकाणावर परिणाम करत आहे.',
      staleWarning: 'काही माहिती 30 दिवसांपेक्षा जुनी असून पुनर्तपासणी आवश्यक आहे.',
      address: 'पत्ता',
      hours: 'वेळ',
      contact: 'संपर्क',
      outOf: '100 पैकी',
      facilitiesChecked: 'ज्ञात सुविधा',
      demoNote: 'डेमो नोंद — हे अधिकृत सरकारी ऑडिट नाही.',
      savePlace: 'जतन करा',
      savedPlace: 'जतन केले',
      recentReports: 'या ठिकाणाच्या तक्रारी',
      noReportsHere: 'या ठिकाणासाठी अद्याप कोणतीही तक्रार नाही.',
      availableCount: 'उपलब्ध',
      unavailableCount: 'उपलब्ध नाही',
      unknownCount: 'अज्ञात',
      needMatchPrefix: 'तुमच्या निवडलेल्या गरजांनुसार मोजलेले',
    },
    qr: {
      title: 'पासपोर्ट QR स्कॅन किंवा प्रविष्ट करा',
      subtitle: 'कॅमेरा, इमेज अपलोड किंवा मॅन्युअल आयडीने पासपोर्ट उघडा.',
      startCamera: 'कॅमेरा स्कॅनर सुरू करा',
      stopCamera: 'कॅमेरा बंद करा',
      uploadImage: 'QR इमेज अपलोड करा',
      manualEntry: 'मॅन्युअल पासपोर्ट आयडी',
      manualPlaceholder: 'उदा., A360-DEMO-01',
      openByCode: 'पासपोर्ट उघडा',
      notFound: 'या आयडीचे पासपोर्ट सापडले नाही. A360-DEMO-01 वापरून पहा.',
      cameraError: 'कॅमेरा उपलब्ध नाही. मॅन्युअल आयडी वापरा.',
      scanning: 'कॅमेरा ACCESS360 QR कोडसमोर धरा...',
      detected: 'पासपोर्ट सापडला! उघडत आहे...',
    },
    report: {
      title: 'अडथळा नोंदवा व पडताळा',
      subtitle: 'फोटो अपलोड करा, चेहरे व नंबर प्लेट ब्लर करा आणि समुदायाच्या तक्रारी पडताळा.',
      placeLabel: 'ठिकाण',
      categoryLabel: 'अडथळा प्रकार',
      severityLabel: 'तीव्रता',
      descLabel: 'वर्णन',
      descPlaceholder: 'काय अडवले, तुटलेले किंवा गहाळ आहे ते लिहा...',
      photoLabel: 'फोटो (ब्राउझरमध्ये जतन)',
      photoHint: 'ऐच्छिक. फोटो निवडल्यावर चेहरे किंवा नंबर प्लेटवर ड्रॅग करून ब्लर करा.',
      blurToolTitle: 'गोपनीयता ब्लर साधन',
      blurToolDesc: 'जतन करण्यापूर्वी चेहरे व नंबर प्लेटवर ड्रॅग करून ब्लर करा.',
      blurBrushSize: 'ब्रश आकार',
      blurUndo: 'मागे घ्या',
      blurReset: 'फोटो रीसेट करा',
      blurDoneBadge: 'ब्लर लागू केले',
      aiSuggestBtn: 'प्रकार सुचवा (डेमो विश्लेषण)',
      aiSuggestedNote: 'AI-सहाय्यित प्राथमिक विश्लेषण, हे प्रमाणित सुलभता मूल्यांकन नाही. सबमिट करण्यापूर्वी तपासा आणि बदला.',
      aiApplied: 'सूचना लागू झाली',
      submitReport: 'तक्रार सबमिट करा',
      submittedSuccess: 'तक्रार जतन झाली! 3 पुष्टी दाखवण्यासाठी खाली डेमो वापरकर्ता बदला.',
      reportIdLabel: 'तक्रार आयडी',
      takePhotoCamera: 'फोटो काढा (कॅमेरा)',
      dateLabel: 'पाहिल्याची तारीख',
      timeLabel: 'वेळ',
      tabSubmit: 'अडथळा नोंदवा',
      tabCommunity: 'पडताळणी करा',
      tabMyReports: 'माझ्या तक्रारी',
      myReportsTitle: 'माझ्या तक्रारी व दुरुस्ती वेळापत्रक',
      myReportsEmpty: 'या डेमो वापरकर्त्याने अद्याप कोणतीही तक्रार नोंदवलेली नाही.',
      feedTitle: 'समुदाय तक्रारी आणि पडताळणी',
      verifyPrompt: 'हा अडथळा अस्तित्वात आहे का?',
      voteYes: 'होय',
      voteNo: 'नाही',
      voteUnsure: 'माहित नाही',
      yourVote: 'तुमचे मत',
      confirmationsNeeded: 'पुष्टी आवश्यक',
      alreadyVotedHint: 'एका वापरकर्त्यास एक मत. 3 पुष्टीसाठी डेमो वापरकर्ता बदला.',
      switchUserHint: 'इतर मत देण्यासाठी डेमो वापरकर्ता निवडा:',
      fixTrackerTitle: 'दुरुस्ती ट्रॅकर',
      beforePhoto: 'आधीचा फोटो',
      afterPhoto: 'दुरुस्तीनंतरचा फोटो',
      demoUserNote: 'डेमो सुविधा: 3-पुष्टी नियम दाखवण्यासाठी वापरकर्ता बदलू शकता.',
      liveStatusImpact: 'लाइव्ह अपडेट: 3 "होय" मतांवर पासपोर्ट, स्कोअर आणि कॅम्पस मार्ग लगेच अपडेट होतात.',
      voiceFallbackNote: 'व्हॉइस इनपुट उपलब्ध नसल्यास थेट टाइप करा.',
    },
    manager: {
      title: 'सुविधा व्यवस्थापक डॅशबोर्ड',
      subtitle: 'तक्रारींना उत्तर द्या, स्थिती बदला, दुरुस्तीनंतरचा फोटो जोडा आणि विश्लेषण पहा.',
      overviewTab: 'आढावा',
      reportsTab: 'तक्रार यादी',
      facilitiesTab: 'सुविधा अपडेट करा',
      analyticsTab: 'हीटमॅप व विश्लेषण',
      totalReports: 'एकूण तक्रारी',
      openVerified: 'पडताळलेल्या खुल्या',
      fixedCount: 'दुरुस्त झालेल्या',
      recheckNeeded: 'पुनर्तपासणीची ठिकाणे',
      replyPlaceholder: 'भेट देणाऱ्यांसाठी उत्तर लिहा...',
      sendReply: 'उत्तर पाठवा',
      changeStatus: 'स्थिती बदला',
      markSent: 'सुविधेला पाठवा (डेमो)',
      markFixed: 'दुरुस्त चिन्हांकित करा',
      uploadAfterPhoto: 'दुरुस्तीनंतरचा फोटो अपलोड करा',
      updateFacilitiesTitle: 'लाइव्ह सुविधा अपडेट करा',
      selectPlace: 'ठिकाण निवडा',
      range7: '7 दिवस',
      range30: '30 दिवस',
      range90: '90 दिवस',
      reportsOverTime: 'वेळेनुसार तक्रारी',
      byCategory: 'प्रकारानुसार तक्रारी',
      heatmapTitle: 'अडथळा हीटमॅप (डेमो)',
      heatmapDesc: 'निवडलेल्या कालावधीतील 8 डेमो ठिकाणांवरील तक्रारींची घनता.',
      liveUpdatedToast: 'पासपोर्ट, स्कोअर आणि कॅम्पस मार्ग लाइव्ह अपडेट झाले.',
    },
    journey: {
      title: 'टास्क जर्नी प्लॅनर',
      subtitle: 'गेटपासून काउंटर आणि स्वच्छतागृहापर्यंत संपूर्ण काम तुमच्या गरजांनुसार तपासा.',
      selectTask: 'काम निवडा',
      outcomeYes: 'होय — शक्य आहे',
      outcomeWithHelp: 'मदतीने शक्य',
      outcomeNo: 'नाही — अडथळा आहे',
      outcomeUnknown: 'पुरेशी माहिती नाही',
      verdictLabel: 'मी हे काम पूर्ण करू शकतो का?',
      stepByStep: 'टप्प्याटप्प्याने तपासणी',
      whyFailed: 'लक्ष देण्यायोग्य मुद्दा',
      helpTip: 'व्यावहारिक टीप',
      estTime: 'अंदाजे वेळ',
      minutes: 'मिनिटे',
      checkedAgainst: 'तपासणी आधार',
      openPassportForPlace: 'ठिकाणाचा पासपोर्ट उघडा',
      reportIssueHere: 'अडथळा कळवा',
      allClearStep: 'या टप्प्यातील सर्व आवश्यक सुविधा उपलब्ध आहेत.',
      missingInfoStep: 'काही आवश्यक सुविधा अज्ञात आहेत किंवा पुनर्तपासणी हवी आहे.',
    },
    routing: {
      title: 'अडथळामुक्त कॅम्पस मार्ग',
      subtitle: 'डेमो कॉलेज कॅम्पसमध्ये पायऱ्यांशिवाय मार्ग शोधा. पायऱ्या आणि बंद लिफ्ट टाळते.',
      fromLabel: 'सुरुवात',
      toLabel: 'गंतव्य',
      findRoute: 'मार्ग शोधा',
      stepFreeToggle: 'पायऱ्यांशिवाय मार्ग (पायऱ्या आणि बंद लिफ्ट टाळा)',
      accessibleRouteFound: 'सुगम मार्ग उपलब्ध आहे',
      standardRouteFound: 'सामान्य मार्ग (पायऱ्या आहेत)',
      noAccessibleRoute: 'सध्या कोणताही सुगम मार्ग उपलब्ध नाही',
      noAccessibleRouteHint: 'या मजल्यावरचा एकमेव लिफ्ट मार्ग सध्या बंद आहे. कृपया कर्मचाऱ्यांची मदत घ्या.',
      totalDistance: 'एकूण अंतर',
      meters: 'मी.',
      routeSteps: 'मार्गाचे टप्पे',
      avoidedNote: 'पायऱ्या आणि बंद लिफ्ट टाळते.',
      liftStatusLabel: 'अकॅडेमिक ब्लॉक लिफ्ट स्थिती',
      stairsBadge: 'पायऱ्या आहेत',
      tactileBadge: 'टॅक्टाइल मार्ग',
      liftBrokenAlert: 'लाइव्ह इशारा: लिफ्ट सध्या बंद आहे. मार्ग आपोआप पर्याय दाखवत आहे.',
      demoCampusNote: 'हा डेमो कॅम्पस नकाशा आहे (लाइव्ह GPS नाही).',
      simulateBreakLift: 'टेस्ट: लिफ्ट बंद करा',
      simulateFixLift: 'टेस्ट: लिफ्ट सुरू करा',
    },
    ramp: {
      title: 'रॅम्प तपासणी',
      subtitle: 'फोन सेन्सर किंवा मॅन्युअल उंची आणि लांबीने रॅम्पचा उतार तपासा. केवळ अंदाज.',
      httpsNote: 'फोन सेन्सरसाठी HTTPS आणि परवानगी आवश्यक आहे. मॅन्युअल पर्याय सर्वत्र चालतो.',
      sensorMode: 'फोन टिल्ट सेन्सर',
      manualMode: 'मॅन्युअल उंची व लांबी',
      requestPermission: 'सेन्सर परवानगी द्या',
      calibrateFlat: 'सपाट जमिनीवर कॅलिब्रेट करा',
      calibratedAt: 'कॅलिब्रेटेड ऑफसेट',
      measureRamp: 'लाइव्ह उतार अंदाज',
      currentAngle: 'उतार कोन',
      ratioLabel: 'अंदाजे गुणोत्तर',
      targetStandard: 'लक्ष्य मानक: 1:12 उतार (सुमारे 4.8°)',
      riseLabel: 'उंची (सेमी)',
      lengthLabel: 'लांबी (सेमी)',
      calculateBtn: 'उतार मोजा',
      resultPass: '1:12 लक्ष्यानुसार योग्य (≤ 4.8°)',
      resultBorderline: 'सीमेवर (4.9° – 6.0°)',
      resultTooSteep: 'खूप तीव्र उतार (> 6.0°)',
      sensorUnavailable: 'या ब्राउझरमध्ये सेन्सर सापडला नाही. मॅन्युअल स्लाइडर किंवा मापे वापरा.',
      simulateAngleLabel: 'डेस्कटॉप टेस्ट स्लाइडर (सिम्युलेटेड कोन)',
      disclaimer: 'केवळ अंदाज — हे प्रमाणित अभियांत्रिकी माप नाही.',
    },
    emergency: {
      title: 'आपत्कालीन निकास मोड (डेमो)',
      demoDisclaimer: 'केवळ डेमो: खऱ्या आपत्कालीन परिस्थितीत नेहमी अग्निशमन इशारे आणि कर्मचाऱ्यांच्या सूचना पाळा.',
      bannerTitle: 'आपत्कालीन निकास मार्गदर्शन (डेमो)',
      bannerSub: 'जवळचा पायऱ्यांशिवाय निकास आणि सुरक्षित प्रतीक्षा बिंदू दाखवतो. लिफ्ट कधीही सुचवत नाही.',
      neverUseLift: 'आग किंवा आपत्कालीन परिस्थितीत लिफ्ट कधीही वापरू नका.',
      nearestExitTitle: 'जवळचा पायऱ्यांशिवाय निकास',
      safeWaitingTitle: 'सुरक्षित प्रतीक्षा बिंदू',
      currentLocationLabel: 'सध्याचा विभाग निवडा',
      stepFreeOnlyNote: 'केवळ लिफ्ट-मुक्त आणि पायऱ्यांशिवाय मार्ग.',
      vibrateBtn: 'अलर्ट कंपन सुरू करा',
      vibrating: 'कंपन पॅटर्न पाठवला (समर्थित असल्यास)',
      vibrateNotSupported: 'या उपकरणात कंपन उपलब्ध नाही.',
      flashAlertBtn: 'दृश्य इशारा सुरू/बंद करा',
      stopFlash: 'दृश्य इशारा बंद करा',
      exitStepsTitle: 'निकास सूचना',
    },
    videos: {
      title: 'व्हिडिओ मार्गदर्शिका',
      subtitle: 'पासपोर्ट, तक्रार आणि रॅम्प तपासणीसाठी छोटे व्हिडिओ. कॅप्शन व ट्रान्सक्रिप्टसह. ऑटोप्ले बंद आहे.',
      noVideoYet: 'व्हिडिओ स्लॉट तयार — तुमचा रेकॉर्ड केलेला व्हिडिओ अपलोड करा.',
      uploadOwnVideo: 'तुमचा व्हिडिओ अपलोड करा (MP4/WebM)',
      captionsLabel: 'कॅप्शन',
      showCaptions: 'कॅप्शन दाखवा',
      transcriptTitle: 'संपूर्ण ट्रान्सक्रिप्ट',
      noAutoplayNote: 'ऑटोप्ले बंद ठेवले आहे.',
      customUploaded: 'तुमचा व्हिडिओ ब्राउझरमध्ये जतन झाला.',
      resetVideo: 'अपलोड केलेला व्हिडिओ काढा',
    },
    profile: {
      title: 'प्रोफाइल आणि पसंती',
      subtitle: 'तुमच्या गरजा, भाषा, भूमिका आणि जतन केलेली ठिकाणे व्यवस्थापित करा.',
      savedPlacesTitle: 'जतन केलेली ठिकाणे',
      noSavedPlaces: 'अद्याप कोणतेही ठिकाण जतन केलेले नाही.',
      preferencesTitle: 'गरजा आणि डिस्प्ले',
      activeDemoUser: 'सक्रिय डेमो वापरकर्ता',
      accessibilitySettings: 'वाचन व कॉन्ट्रास्ट सेटिंग्स',
      roleLabel: 'भूमिका',
    },
    chat: {
      title: 'ACCESS360 सहाय्यक',
      subtitle: 'अॅप डेटावर आधारित मदत (डेमो)',
      placeholder: 'ठिकाण, व्हीलचेयर सुविधा किंवा तक्रारीबद्दल विचारा...',
      send: 'पाठवा',
      demoModeNote: 'डेमो मोड: API की शिवाय केवळ अॅप डेटामधून उत्तर.',
      quickQ1: 'व्हीलचेअर वापरकर्ता डेमो कॅम्पसला जाऊ शकतो का?',
      quickQ2: 'हजूर साहिब रेल्वे स्थानकाचे ऑडिट झाले आहे का?',
      quickQ3: 'बंद लिफ्टची तक्रार कशी करावी?',
      quickQ4: 'डेमो कॅम्पसची लिफ्ट सुरू आहे का?',
      welcome: 'नमस्कार! मी नांदेडमधील 21 खरी ठिकाणे आणि डेमो कॅम्पसची माहिती देऊ शकतो. माहिती नसल्यास मी "मला माहित नाही" असे सांगेन.',
      dontKnow: 'सध्याच्या अॅप डेटानुसार मला याची माहिती नाही. ही माहिती अज्ञात आहे. तुम्हाला ती नोंदवायची आहे का?',
      openReportAction: 'तक्रार फॉर्म उघडा',
      openPassportAction: 'पासपोर्ट उघडा',
      openJourneyAction: 'टास्क जर्नी उघडा',
      openRampAction: 'रॅम्प तपासणी उघडा',
      connectorNote: 'भविष्यात सर्व्हर-साइड AI जोडण्यासाठी तयार.',
    },
    guidedDemo: {
      title: 'परीक्षकांसाठी गाइडेड डेमो',
      stepOf: 'टप्पा',
      startBtn: 'गाइडेड डेमो सुरू करा',
      exitBtn: 'बाहेर पडा',
      goToStep: 'स्क्रीनवर जा',
      steps: [
        { title: '1. ऑनबोर्डिंग आणि गरजा', desc: 'गरजा आणि भाषा निवडा. वैयक्तिक स्कोअर लगेच अपडेट होतील.', actionLabel: 'ऑनबोर्डिंग उघडा' },
        { title: '2. टास्क जर्नी', desc: '"कॉलेजमध्ये फी भरणे" निवडून गेटपासून काउंटरपर्यंत प्रत्येक टप्पा तपासा.', actionLabel: 'जर्नी उघडा' },
        { title: '3. अडथळा नोंदवा', desc: 'ब्लर टूल आणि डेमो विश्लेषण सुचनेने बंद लिफ्टची तक्रार करा.', actionLabel: 'तक्रार फॉर्म' },
        { title: '4. 3 समुदाय पडताळण्या', desc: 'डेमो वापरकर्ता बदलून 3 वेळा "होय" मत द्या.', actionLabel: 'पडताळणी करा' },
        { title: '5. लाइव्ह पासपोर्ट व मार्ग बदल', desc: 'पासपोर्ट स्कोअर व कॅम्पस मार्ग लगेच अपडेट झालेले पहा.', actionLabel: 'पासपोर्ट पहा' },
        { title: '6. व्यवस्थापक दुरुस्त करतो', desc: 'डॅशबोर्डवरून उत्तर देऊन स्थिती "दुरुस्त झाले" करा.', actionLabel: 'व्यवस्थापक डॅशबोर्ड' },
        { title: '7. पासपोर्ट पुन्हा अद्यतनित', desc: 'लिफ्ट पुन्हा उपलब्ध झाल्याचे आणि स्कोअर सुधारल्याचे पहा.', actionLabel: 'अपडेट पासपोर्ट' },
      ],
    },
  },
};

export function getLocalized(
  obj: Record<Language, string>,
  lang: Language
): string {
  return obj[lang] || obj.en;
}
