import {
  AppNotification,
  BarrierReport,
  Place,
  TaskJourney,
  UserProfile,
  VideoGuide,
} from '../types';
import {
  INITIAL_PLACES,
  INITIAL_REPORTS,
  INITIAL_VIDEO_GUIDES,
  TASK_JOURNEYS,
} from '../data/demoData';

const KEYS = {
  PROFILE: 'access360_profile_v3_nanded',
  PLACES: 'access360_places_v3_nanded',
  REPORTS: 'access360_reports_v3_nanded',
  JOURNEYS: 'access360_journeys_v3_nanded',
  NOTIFICATIONS: 'access360_notifications_v3_nanded',
  VIDEOS: 'access360_videos_v3_nanded',
  THEME: 'access360_theme',
  TEXT_SIZE: 'access360_text_size',
};

export const DEFAULT_PROFILE: UserProfile = {
  activeUserId: 'user-asha',
  name: 'Asha Kulkarni',
  needs: ['wheelchair', 'elderly'],
  language: 'en',
  role: 'user',
  theme: 'light',
  textSize: 'normal',
  savedPlaceIds: ['place-demo-campus'],
  onboardingDone: false,
};

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-demo-1',
    title: {
      en: 'Demo Campus: 1 confirmation away from Verified',
      hi: 'डेमो कैंपस: सत्यापित होने में 1 पुष्टि शेष',
      mr: 'डेमो कॅम्पस: पडताळणीसाठी 1 पुष्टी बाकी',
    },
    body: {
      en: 'Broken lift report (RPT-DEMO-01) at Demo Campus has 2 of 3 Yes votes.',
      hi: 'डेमो कैंपस की खराब लिफ्ट रिपोर्ट को 3 में से 2 हाँ मत मिले हैं।',
      mr: 'डेमो कॅम्पस लिफ्ट तक्रारीला 3 पैकी 2 होय मते मिळाली आहेत.',
    },
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
    read: false,
    placeId: 'place-demo-campus',
    reportId: 'rep-001',
  },
  {
    id: 'notif-demo-2',
    title: {
      en: '22 Nanded places ready for first audit',
      hi: 'नांदेड़ के 22 स्थान ऑडिट के लिए तैयार',
      mr: 'नांदेडमधील 22 ठिकाणे ऑडिटसाठी सज्ज',
    },
    body: {
      en: 'All real Nanded places start honestly as Unknown until you audit or verify them.',
      hi: 'नांदेड़ के सभी वास्तविक स्थान ऑडिट होने तक अज्ञात दिखेंगे।',
      mr: 'नांदेडमधील सर्व खरी ठिकाणे ऑडिट होईपर्यंत अज्ञात राहतील.',
    },
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
    read: false,
  },
];

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export const storageService = {
  loadProfile(): UserProfile {
    const saved = safeRead<UserProfile>(KEYS.PROFILE, DEFAULT_PROFILE);
    return { ...DEFAULT_PROFILE, ...saved };
  },
  saveProfile(profile: UserProfile) {
    safeWrite(KEYS.PROFILE, profile);
    try {
      localStorage.setItem(KEYS.THEME, profile.theme);
      localStorage.setItem(KEYS.TEXT_SIZE, profile.textSize);
    } catch {
      // ignore
    }
  },
  loadPlaces(): Place[] {
    const saved = safeRead<Place[]>(KEYS.PLACES, INITIAL_PLACES);
    const seedById = new Map(INITIAL_PLACES.map((p) => [p.id, p]));
    const savedIds = new Set(saved.map((p) => p.id));

    const merged = saved.map((existing) => {
      const seed = seedById.get(existing.id);
      if (!seed || existing.isDemoPlace) return existing;
      return {
        ...existing,
        name: seed.name,
        address: seed.address,
        description: seed.description,
        phone: existing.phone || seed.phone,
        hours: existing.hours.en ? existing.hours : seed.hours,
        website: existing.website || seed.website,
        photoObservation: seed.photoObservation,
      };
    });

    const additions = INITIAL_PLACES.filter((p) => !savedIds.has(p.id));
    return additions.length > 0 ? [...merged, ...additions] : merged;
  },
  savePlaces(places: Place[]) {
    safeWrite(KEYS.PLACES, places);
  },
  loadReports(): BarrierReport[] {
    return safeRead<BarrierReport[]>(KEYS.REPORTS, INITIAL_REPORTS);
  },
  saveReports(reports: BarrierReport[]) {
    safeWrite(KEYS.REPORTS, reports);
  },
  loadJourneys(): TaskJourney[] {
    return safeRead<TaskJourney[]>(KEYS.JOURNEYS, TASK_JOURNEYS);
  },
  saveJourneys(journeys: TaskJourney[]) {
    safeWrite(KEYS.JOURNEYS, journeys);
  },
  loadNotifications(): AppNotification[] {
    return safeRead<AppNotification[]>(KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS);
  },
  saveNotifications(notifications: AppNotification[]) {
    safeWrite(KEYS.NOTIFICATIONS, notifications);
  },
  loadVideos(): VideoGuide[] {
    return safeRead<VideoGuide[]>(KEYS.VIDEOS, INITIAL_VIDEO_GUIDES);
  },
  saveVideos(videos: VideoGuide[]) {
    safeWrite(KEYS.VIDEOS, videos);
  },
  resetAllDemoData() {
    Object.values(KEYS).forEach((k) => {
      try {
        localStorage.removeItem(k);
      } catch {
        // ignore
      }
    });
  },
};
