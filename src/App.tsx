import React, { useEffect, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import {
  Bell,
  Compass,
  Flag,
  HelpCircle,
  Home,
  MessageSquare,
  Moon,
  Route,
  Search,
  ShieldAlert,
  Sun,
  User,
} from 'lucide-react';
import {
  AccessNeed,
  AppNotification,
  AppView,
  BarrierReport,
  ChatMessage,
  FacilityKey,
  FacilityStatus,
  GuidedDemoState,
  JourneyStep,
  Language,
  Place,
  ReportStatus,
  TaskJourney,
  TextSize,
  UserProfile,
  VideoGuide,
  VoteValue,
} from './types';
import {
  DEMO_USERS,
  INITIAL_PLACES,
  INITIAL_REPORTS,
  INITIAL_VIDEO_GUIDES,
  TASK_JOURNEYS,
} from './data/demoData';
import { translations } from './i18n/translations';
import { uiSimple } from './i18n/uiSimple';
import {
  DEFAULT_PROFILE,
  INITIAL_NOTIFICATIONS,
  storageService,
} from './services/storageService';
import { clearAllMedia } from './services/idbService';
import { categoryToFacility } from './services/accessService';
import { apiClient } from './services/apiClient';

import { LandingView } from './components/LandingView';
import { OnboardingView } from './components/OnboardingView';
import { ExploreView } from './components/ExploreView';
import { PassportView } from './components/PassportView';
import { QrScanView } from './components/QrScanView';
import { ReportView } from './components/ReportView';
import { ManagerView } from './components/ManagerView';
import { TaskJourneyView } from './components/TaskJourneyView';
import { CampusRouteView } from './components/CampusRouteView';
import { RampCheckView } from './components/RampCheckView';
import { EmergencyExitView } from './components/EmergencyExitView';
import { HelpView } from './components/HelpView';
import { ImpactDashboardView } from './components/ImpactDashboardView';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ProfileView } from './components/ProfileView';
import { ChatbotDrawer } from './components/ChatbotDrawer';
import { GuidedDemoBar } from './components/GuidedDemoBar';
import { WelcomeGuideModal } from './components/WelcomeGuideModal';

export default function App() {
  const [profile, setProfile] = useState<UserProfile>(() => storageService.loadProfile());
  const [places, setPlaces] = useState<Place[]>(() => storageService.loadPlaces());
  const [reports, setReports] = useState<BarrierReport[]>(() => storageService.loadReports());
  const [journeys, setJourneys] = useState<TaskJourney[]>(() => storageService.loadJourneys());
  const [notifications, setNotifications] = useState<AppNotification[]>(() =>
    storageService.loadNotifications()
  );
  const [videos, setVideos] = useState<VideoGuide[]>(() => storageService.loadVideos());

  const [view, setView] = useState<AppView>('landing');
  const [exploreInitialView, setExploreInitialView] = useState<'list' | 'map'>('list');
  const [selectedPlaceId, setSelectedPlaceId] = useState<string>('place-demo-campus');
  const [reportDefaultPlaceId, setReportDefaultPlaceId] = useState<string | undefined>('place-demo-campus');
  const [journeyDefaultPlaceId, setJourneyDefaultPlaceId] = useState<string | undefined>('place-demo-campus');
  const [chatOpen, setChatOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [guidedDemo, setGuidedDemo] = useState<GuidedDemoState>({ active: false, stepIndex: 0 });
  const [welcomeOpen, setWelcomeOpen] = useState<boolean>(() => {
    try {
      return localStorage.getItem('access360_welcome_seen_v1') !== '1';
    } catch {
      return false;
    }
  });

  const lang = profile.language;
  const t = translations[lang];
  const s = uiSimple[lang];

  const closeWelcome = () => {
    setWelcomeOpen(false);
    try {
      localStorage.setItem('access360_welcome_seen_v1', '1');
    } catch {
      // ignore storage failure
    }
  };

  const toggleWelcomeNeed = (need: AccessNeed) => {
    setProfile((prev) => ({
      ...prev,
      needs: prev.needs.includes(need)
        ? prev.needs.filter((n) => n !== need)
        : [...prev.needs, need],
    }));
  };

  // Sync theme & text size to documentElement
  useEffect(() => {
    const root = document.documentElement;
    if (profile.theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');

    if (profile.textSize === 'large') root.setAttribute('data-text-size', 'large');
    else if (profile.textSize === 'xl') root.setAttribute('data-text-size', 'xl');
    else root.removeAttribute('data-text-size');

    root.lang = profile.language;
    storageService.saveProfile(profile);
  }, [profile]);

  useEffect(() => {
    storageService.savePlaces(places);
  }, [places]);

  useEffect(() => {
    storageService.saveReports(reports);
  }, [reports]);

  useEffect(() => {
    storageService.saveJourneys(journeys);
  }, [journeys]);

  useEffect(() => {
    storageService.saveNotifications(notifications);
  }, [notifications]);

  useEffect(() => {
    storageService.saveVideos(videos);
  }, [videos]);

  // Hydrate or idempotently seed the backend REST API database on mount
  useEffect(() => {
    let active = true;
    (async () => {
      const boot = await apiClient.getBootstrap();
      if (!active || !boot) return;
      if (!boot.seeded) {
        await apiClient.seedDatabase({
          places,
          reports,
          journeys,
          notifications,
        });
        return;
      }
      if (boot.places.length > 0) setPlaces(boot.places);
      if (boot.reports.length > 0) setReports(boot.reports);
      if (boot.journeys.length > 0) setJourneys(boot.journeys);
      if (boot.notifications.length > 0) setNotifications(boot.notifications);
    })();
    return () => {
      active = false;
    };
    // Run once on initial mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const goView = (next: AppView) => {
    setView(next);
    setNotifOpen(false);
    scrollTop();
  };

  const openPassport = (placeId: string) => {
    setSelectedPlaceId(placeId);
    goView('passport');
  };

  const updateProfile = (patch: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
    if (patch.role === 'user' && view === 'manager') {
      setView('explore');
    }
  };

  const switchDemoUser = (userId: string) => {
    const user = DEMO_USERS.find((u) => u.id === userId);
    if (!user) return;
    setProfile((prev) => ({
      ...prev,
      activeUserId: user.id,
      name: user.name,
      role: user.role,
      needs: user.needs,
    }));
    if (user.role !== 'manager' && view === 'manager') {
      setView('explore');
    }
  };

  const toggleSavePlace = (placeId: string) => {
    setProfile((prev) => ({
      ...prev,
      savedPlaceIds: prev.savedPlaceIds.includes(placeId)
        ? prev.savedPlaceIds.filter((id) => id !== placeId)
        : [...prev.savedPlaceIds, placeId],
    }));
  };

  const pushNotification = (
    title: Record<Language, string>,
    body: Record<Language, string>,
    placeId?: string,
    reportId?: string
  ) => {
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title,
        body,
        createdAt: new Date().toISOString(),
        read: false,
        placeId,
        reportId,
      },
      ...prev,
    ]);
  };

  const updateFacilityLive = (placeId: string, key: FacilityKey, status: FacilityStatus) => {
    const today = new Date().toISOString().split('T')[0];
    setPlaces((prev) =>
      prev.map((p) =>
        p.id === placeId
          ? {
              ...p,
              lastAuditDate: today,
              facilities: {
                ...p.facilities,
                [key]: { ...p.facilities[key], status, lastVerified: today },
              },
            }
          : p
      )
    );
  };

  const handleCreateReport = (newReport: BarrierReport) => {
    setReports((prev) => [newReport, ...prev]);
    void apiClient.createReport(newReport);
    const place = places.find((p) => p.id === newReport.placeId);
    pushNotification(
      {
        en: 'New barrier reported',
        hi: 'नई बाधा रिपोर्ट की गई',
        mr: 'नवीन अडथळा नोंदवला',
      },
      {
        en: `${translations.en.barrierCategories[newReport.category]} at ${place?.name.en || ''}. Needs 3 confirmations.`,
        hi: `${place?.name.hi || ''} में नई रिपोर्ट। 3 पुष्टि शेष।`,
        mr: `${place?.name.mr || ''} येथे नवीन तक्रार. 3 पुष्टी बाकी.`,
      },
      newReport.placeId,
      newReport.id
    );
  };

  const handleVote = (reportId: string, vote: VoteValue) => {
    const target = reports.find((r) => r.id === reportId);
    if (!target) return;
    const today = new Date().toISOString().split('T')[0];
    const nextVotes = { ...target.votes, [profile.activeUserId]: vote };
    const yesCount = Object.values(nextVotes).filter((v) => v === 'yes').length;
    const justVerified = yesCount >= 3 && target.status === 'reported';
    const nextStatus: ReportStatus = justVerified ? 'verified' : target.status;

    setReports((prev) =>
      prev.map((r) =>
        r.id === reportId
          ? {
              ...r,
              votes: nextVotes,
              status: nextStatus,
              verifiedAt: justVerified ? today : r.verifiedAt,
              updatedAt: today,
            }
          : r
      )
    );
    void apiClient.voteReport(reportId, profile.activeUserId, vote);

    if (justVerified) {
      const facilityKey = target.facilityKey || categoryToFacility(target.category);
      if (facilityKey) {
        updateFacilityLive(target.placeId, facilityKey, 'unavailable');
      }
      const place = places.find((p) => p.id === target.placeId);
      pushNotification(
        {
          en: 'Report verified — passport updated live',
          hi: 'रिपोर्ट सत्यापित — पासपोर्ट लाइव अपडेट हुआ',
          mr: 'तक्रार पडताळली — पासपोर्ट लाइव्ह अपडेट झाला',
        },
        {
          en: `${translations.en.barrierCategories[target.category]} at ${place?.name.en || ''} reached 3 Yes votes.`,
          hi: `${place?.name.hi || ''} की रिपोर्ट को 3 हाँ मत मिले।`,
          mr: `${place?.name.mr || ''} तक्रारीला 3 होय मते मिळाली.`,
        },
        target.placeId,
        target.id
      );
    }
  };

  const handleChangeReportStatus = (reportId: string, nextStatus: ReportStatus) => {
    const target = reports.find((r) => r.id === reportId);
    if (!target) return;
    const today = new Date().toISOString().split('T')[0];

    setReports((prev) =>
      prev.map((r) =>
        r.id === reportId
          ? {
              ...r,
              status: nextStatus,
              updatedAt: today,
              verifiedAt: nextStatus === 'verified' ? r.verifiedAt || today : r.verifiedAt,
              sentToFacilityAt: nextStatus === 'sent' ? today : r.sentToFacilityAt,
              fixedAt: nextStatus === 'fixed' ? today : r.fixedAt,
            }
          : r
      )
    );
    void apiClient.updateReportStatus(reportId, nextStatus);

    const facilityKey = target.facilityKey || categoryToFacility(target.category);
    if (facilityKey) {
      if (nextStatus === 'fixed') {
        updateFacilityLive(target.placeId, facilityKey, 'available');
      } else if (nextStatus === 'verified' || nextStatus === 'sent') {
        updateFacilityLive(target.placeId, facilityKey, 'unavailable');
      }
    }

    const place = places.find((p) => p.id === target.placeId);
    if (nextStatus === 'fixed') {
      pushNotification(
        {
          en: 'Barrier marked Fixed — passport restored',
          hi: 'बाधा ठीक चिह्नित — पासपोर्ट अपडेट हुआ',
          mr: 'अडथळा दुरुस्त — पासपोर्ट पुन्हा अपडेट झाला',
        },
        {
          en: `${translations.en.barrierCategories[target.category]} at ${place?.name.en || ''} is now marked Fixed.`,
          hi: `${place?.name.hi || ''} में बाधा ठीक हो गई।`,
          mr: `${place?.name.mr || ''} येथील अडथळा दुरुस्त झाला.`,
        },
        target.placeId,
        target.id
      );
    }
  };

  const handleManagerReply = (reportId: string, text: string) => {
    const today = new Date().toISOString().split('T')[0];
    setReports((prev) =>
      prev.map((r) =>
        r.id === reportId
          ? {
              ...r,
              replies: [
                ...r.replies,
                { authorName: `${profile.name} (Manager)`, text, createdAt: today },
              ],
            }
          : r
      )
    );
    const target = reports.find((r) => r.id === reportId);
    if (target) {
      void apiClient.updateReportStatus(reportId, target.status, text, `${profile.name} (Manager)`);
    }
  };

  const handleUploadAfterPhoto = (reportId: string, idbKey: string) => {
    setReports((prev) =>
      prev.map((r) => (r.id === reportId ? { ...r, afterPhotoIdbKey: idbKey } : r))
    );
  };

  const handleAddGalleryPhoto = (
    placeId: string,
    idbKey: string,
    caption: string,
    altText: string
  ) => {
    setPlaces((prev) =>
      prev.map((p) =>
        p.id === placeId
          ? {
              ...p,
              images: [
                ...p.images,
                {
                  id: `custom-${Date.now()}`,
                  idbKey,
                  isIllustration: false,
                  caption: { en: caption, hi: caption, mr: caption },
                  alt: {
                    en: altText || caption,
                    hi: altText || caption,
                    mr: altText || caption,
                  },
                },
              ],
            }
          : p
      )
    );
  };

  const handleMovePin = (placeId: string, lat: number, lng: number, confirmed?: boolean) => {
    setPlaces((prev) =>
      prev.map((p) =>
        p.id === placeId
          ? {
              ...p,
              lat,
              lng,
              isPinConfirmed: confirmed !== undefined ? confirmed : false,
            }
          : p
      )
    );
    void apiClient.movePin(placeId, lat, lng, confirmed !== undefined ? confirmed : false);
  };

  const handleAuditFacility = (
    placeId: string,
    key: FacilityKey,
    patch: {
      status: FacilityStatus;
      measurement?: string;
      note?: string;
      lastVerified: string;
      photoIdbKey?: string;
    }
  ) => {
    setPlaces((prev) =>
      prev.map((p) =>
        p.id === placeId
          ? {
              ...p,
              lastAuditDate: patch.lastVerified,
              facilities: {
                ...p.facilities,
                [key]: {
                  ...p.facilities[key],
                  status: patch.status,
                  measurement: patch.measurement,
                  note: patch.note,
                  lastVerified: patch.lastVerified,
                  photoIdbKey: patch.photoIdbKey || p.facilities[key].photoIdbKey,
                },
              },
            }
          : p
      )
    );
    void apiClient.auditFacility(placeId, key, {
      status: patch.status,
      measurement: patch.measurement,
      note: patch.note,
      lastVerified: patch.lastVerified,
    });
  };

  const handleAddCustomJourneyStep = (placeId: string, step: JourneyStep) => {
    const place = places.find((p) => p.id === placeId);
    const customId = `custom-${placeId}`;
    setJourneys((prev) => {
      const existing = prev.find((j) => j.id === customId);
      if (existing) {
        return prev.map((j) =>
          j.id === customId
            ? { ...j, steps: [...j.steps, step], estimatedMinutes: j.estimatedMinutes + 5 }
            : j
        );
      }
      const nextJourney: TaskJourney = {
        id: customId,
        placeId,
        title: {
          en: `Visit ${place?.name.en || 'place'}`,
          hi: `${place?.name.hi || 'स्थान'} की यात्रा`,
          mr: `${place?.name.mr || 'ठिकाण'} भेट`,
        },
        summary: {
          en: 'Custom journey built from field audits',
          hi: 'ऑडिट से बनी कस्टम यात्रा',
          mr: 'ऑडिटवरून बनलेला प्रवास',
        },
        estimatedMinutes: 10,
        steps: [step],
      };
      return [...prev, nextJourney];
    });
  };

  const handleUpdateVideo = (videoId: string, idbKey?: string, fileName?: string) => {
    setVideos((prev) =>
      prev.map((v) => (v.id === videoId ? { ...v, idbKey, fileName } : v))
    );
  };

  const handleResetDemo = async () => {
    storageService.resetAllDemoData();
    await clearAllMedia().catch(() => {});
    void apiClient.resetDatabase({
      places: INITIAL_PLACES,
      reports: INITIAL_REPORTS,
      journeys: TASK_JOURNEYS,
      notifications: INITIAL_NOTIFICATIONS,
    });
    setProfile(DEFAULT_PROFILE);
    setPlaces(INITIAL_PLACES);
    setReports(INITIAL_REPORTS);
    setJourneys(TASK_JOURNEYS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setVideos(INITIAL_VIDEO_GUIDES);
    setGuidedDemo({ active: false, stepIndex: 0 });
    goView('landing');
  };

  const triggerGuidedStep = (idx: number) => {
    setGuidedDemo({ active: true, stepIndex: idx });
    switch (idx) {
      case 0:
        goView('onboarding');
        break;
      case 1:
        setJourneyDefaultPlaceId('place-demo-campus');
        goView('journeys');
        break;
      case 2:
        setReportDefaultPlaceId('place-demo-campus');
        goView('report');
        break;
      case 3:
        goView('report');
        break;
      case 4:
        openPassport('place-demo-campus');
        break;
      case 5:
        goView('manager');
        break;
      case 6:
        openPassport('place-demo-campus');
        break;
      default:
        goView('explore');
    }
  };

  const handleChatAction = (action: NonNullable<ChatMessage['action']>) => {
    if (action.type === 'open_passport' && action.placeId) {
      openPassport(action.placeId);
    } else if (action.type === 'open_report') {
      setReportDefaultPlaceId(action.placeId || 'place-demo-campus');
      goView('report');
    } else if (action.type === 'open_journey') {
      setJourneyDefaultPlaceId(action.placeId || 'place-demo-campus');
      goView('journeys');
    } else if (action.type === 'open_ramp') {
      goView('ramp_check');
    }
  };

  const unreadCount = notifications.filter((n) => !n.read).length;
  const activePlace = places.find((p) => p.id === selectedPlaceId) || places[0];

  const cycleTextSize = () => {
    const order: TextSize[] = ['normal', 'large', 'xl'];
    const next = order[(order.indexOf(profile.textSize) + 1) % order.length];
    updateProfile({ textSize: next });
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <a href="#main-content" className="skip-link bg-teal-700 text-white">
        {t.skipToContent}
      </a>

      {/* Clean 3-Zone Top Navigation Bar */}
      <header className="no-print sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text wordmark */}
          <button
            type="button"
            onClick={() => goView('landing')}
            className="font-display text-lg font-extrabold tracking-tight text-teal-800 dark:text-teal-400 whitespace-nowrap shrink-0"
          >
            ACCESS360
          </button>

          {/* Zone 2: Clean concise nav links (Manager ONLY visible when role === 'manager') */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600 dark:text-slate-300" aria-label="Primary navigation">
            <button
              type="button"
              onClick={() => goView('landing')}
              className={`whitespace-nowrap shrink-0 hover:text-slate-900 dark:hover:text-white transition-colors ${
                view === 'landing'
                  ? 'text-teal-800 dark:text-teal-300 underline underline-offset-8 decoration-2'
                  : ''
              }`}
            >
              {s.navHome}
            </button>
            <button
              type="button"
              onClick={() => goView('explore')}
              className={`whitespace-nowrap shrink-0 hover:text-slate-900 dark:hover:text-white transition-colors ${
                view === 'explore' || view === 'passport' || view === 'qr_scan'
                  ? 'text-teal-800 dark:text-teal-300 underline underline-offset-8 decoration-2'
                  : ''
              }`}
            >
              {s.navPlaces}
            </button>
            <button
              type="button"
              onClick={() => goView('journeys')}
              className={`whitespace-nowrap shrink-0 hover:text-slate-900 dark:hover:text-white transition-colors ${
                view === 'journeys'
                  ? 'text-teal-800 dark:text-teal-300 underline underline-offset-8 decoration-2'
                  : ''
              }`}
            >
              {s.navCheck}
            </button>
            <button
              type="button"
              onClick={() => goView('report')}
              className={`whitespace-nowrap shrink-0 hover:text-slate-900 dark:hover:text-white transition-colors ${
                view === 'report'
                  ? 'text-teal-800 dark:text-teal-300 underline underline-offset-8 decoration-2'
                  : ''
              }`}
            >
              {s.navReport}
            </button>
            <button
              type="button"
              onClick={() => goView('help')}
              className={`whitespace-nowrap shrink-0 hover:text-slate-900 dark:hover:text-white transition-colors ${
                ['help', 'videos', 'ramp_check', 'campus_route', 'emergency'].includes(view)
                  ? 'text-teal-800 dark:text-teal-300 underline underline-offset-8 decoration-2'
                  : ''
              }`}
            >
              {s.navHelp}
            </button>
            {profile.role === 'manager' && (
              <button
                type="button"
                onClick={() => goView('manager')}
                className={`whitespace-nowrap shrink-0 hover:text-slate-900 dark:hover:text-white transition-colors ${
                  view === 'manager'
                    ? 'text-teal-800 dark:text-teal-300 underline underline-offset-8 decoration-2'
                    : ''
                }`}
              >
                {s.navManager}
              </button>
            )}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => triggerGuidedStep(0)}
              className="min-h-[40px] px-4 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
            >
              {t.nav.guidedDemo}
            </button>
          </div>
        </div>
      </header>

      {/* Slim non-sticky utility bar: language switchable on EVERY screen + theme + text size + notifications + profile */}
      <div className="no-print border-b border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-0.5" role="group" aria-label={t.common.language}>
              {([
                { code: 'en', label: 'EN' },
                { code: 'hi', label: 'हिं' },
                { code: 'mr', label: 'मरा' },
              ] as Array<{ code: Language; label: string }>).map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => updateProfile({ language: l.code })}
                  aria-pressed={lang === l.code}
                  className={`min-h-[30px] px-2.5 rounded-md font-semibold transition-colors ${
                    lang === l.code
                      ? 'bg-teal-700 text-white dark:bg-teal-500 dark:text-slate-950'
                      : 'text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            <span className="hidden lg:inline text-slate-500 dark:text-slate-400">
              {t.demoBanner}
            </span>
          </div>

          <div className="flex items-center gap-1.5 relative">
            <button
              type="button"
              onClick={cycleTextSize}
              aria-label={`${t.common.textSize}: ${profile.textSize}`}
              className="min-h-[34px] px-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 font-semibold text-slate-700 dark:text-slate-200"
            >
              {profile.textSize === 'normal' ? 'A' : profile.textSize === 'large' ? 'A+' : 'A++'}
            </button>

            <button
              type="button"
              onClick={() =>
                updateProfile({ theme: profile.theme === 'dark' ? 'light' : 'dark' })
              }
              aria-label={profile.theme === 'dark' ? t.common.lightMode : t.common.darkMode}
              className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
            >
              {profile.theme === 'dark' ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setNotifOpen((v) => !v)}
              aria-label={`${t.common.notifications} (${unreadCount})`}
              className="relative min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
            >
              <Bell className="w-4 h-4" aria-hidden="true" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center font-mono-num">
                  {unreadCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Global search"
              className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => goView('profile')}
              aria-label={t.nav.profile}
              className="min-h-[34px] px-2.5 flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
            >
              <User className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline truncate max-w-[100px]">{profile.name.split(' ')[0]}</span>
            </button>

            <button
              type="button"
              onClick={() => setChatOpen(true)}
              aria-label={t.chat.title}
              className="min-h-[34px] px-2.5 flex items-center gap-1.5 rounded-lg border border-teal-700/40 dark:border-teal-400/40 bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 font-semibold"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">{t.chat.title.split(' ')[1]}</span>
            </button>

            {notifOpen && (
              <div className="absolute right-0 top-10 w-80 max-w-[90vw] rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl p-4 space-y-3 z-40">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                    {t.common.notifications}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
                    }
                    className="text-xs font-medium text-teal-700 dark:text-teal-400 hover:underline"
                  >
                    {t.common.markAllRead}
                  </button>
                </div>
                {notifications.length === 0 ? (
                  <p className="text-xs text-slate-500">{t.common.noNotifications}</p>
                ) : (
                  <ul className="divide-y divide-slate-100 dark:divide-slate-800 max-h-64 overflow-y-auto">
                    {notifications.map((n) => (
                      <li key={n.id} className="py-2.5">
                        <button
                          type="button"
                          onClick={() =>
                            setNotifications((prev) =>
                              prev.map((item) =>
                                item.id === n.id ? { ...item, read: true } : item
                              )
                            )
                          }
                          className={`w-full text-left space-y-1 rounded-lg p-1.5 transition-colors ${
                            n.read ? 'opacity-65' : 'bg-teal-50/60 dark:bg-teal-950/30'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 text-xs text-slate-900 dark:text-slate-100">
                            <span className={n.read ? 'font-medium' : 'font-bold'}>{n.title[lang]}</span>
                            {!n.read && (
                              <span className="text-[10px] font-semibold text-teal-700 dark:text-teal-400 shrink-0">
                                {lang === 'hi' ? 'नया' : lang === 'mr' ? 'नवीन' : 'New'}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-400">{n.body[lang]}</p>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main id="main-content" className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-24 md:pb-12">
        <GuidedDemoBar
          lang={lang}
          state={guidedDemo}
          onGoStep={(i) => triggerGuidedStep(i)}
          onTriggerStepAction={(i) => triggerGuidedStep(i)}
          onExit={() => setGuidedDemo({ active: false, stepIndex: 0 })}
        />

        <motion.div
          key={view}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18 }}
        >

        {view === 'landing' && (
          <LandingView
            lang={lang}
            userName={profile.name}
            places={places}
            needs={profile.needs}
            reports={reports}
            onExplore={() => {
              setExploreInitialView('list');
              goView('explore');
            }}
            onOpenMap={() => {
              setExploreInitialView('map');
              goView('explore');
            }}
            onOpenPassport={openPassport}
            onCheckJourney={() => goView('journeys')}
            onReport={() => goView('report')}
            onHelp={() => goView('help')}
            onStartDemo={() => triggerGuidedStep(0)}
            onOpenRamp={() => goView('ramp_check')}
            onOpenEmergency={() => goView('emergency')}
            onOpenQr={() => goView('qr_scan')}
            onOpenProfile={() => goView('profile')}
            onOpenWelcome={() => setWelcomeOpen(true)}
            onOpenSearch={() => setSearchOpen(true)}
            onOpenImpact={() => goView('impact')}
          />
        )}

        {view === 'onboarding' && (
          <OnboardingView
            lang={lang}
            initialNeeds={profile.needs}
            initialRole={profile.role}
            initialName={profile.name}
            onChangeLanguage={(l) => updateProfile({ language: l })}
            onSave={({ needs, role, name }) => {
              updateProfile({ needs, role, name, onboardingDone: true });
              goView(role === 'manager' ? 'manager' : 'explore');
            }}
            onSkip={() => {
              updateProfile({ onboardingDone: true });
              goView('explore');
            }}
          />
        )}

        {view === 'explore' && (
          <ExploreView
            key={exploreInitialView}
            lang={lang}
            places={places}
            needs={profile.needs}
            savedPlaceIds={profile.savedPlaceIds}
            onToggleSave={toggleSavePlace}
            onOpenPassport={openPassport}
            onOpenQrScan={() => goView('qr_scan')}
            onMovePin={(pid, lat, lng) => handleMovePin(pid, lat, lng, false)}
            initialMobileView={exploreInitialView}
          />
        )}

        {view === 'passport' && (
          <PassportView
            lang={lang}
            place={activePlace}
            needs={profile.needs}
            reports={reports}
            isSaved={profile.savedPlaceIds.includes(activePlace.id)}
            onToggleSave={toggleSavePlace}
            onBack={() => goView('explore')}
            onReportHere={(pid) => {
              setReportDefaultPlaceId(pid);
              goView('report');
            }}
            onOpenJourney={(pid) => {
              setJourneyDefaultPlaceId(pid);
              goView('journeys');
            }}
            onAddGalleryPhoto={handleAddGalleryPhoto}
            onAuditFacility={handleAuditFacility}
            onMovePin={handleMovePin}
          />
        )}

        {view === 'qr_scan' && (
          <QrScanView
            lang={lang}
            places={places}
            onBack={() => goView('explore')}
            onFoundPlace={openPassport}
          />
        )}

        {view === 'report' && (
          <ReportView
            lang={lang}
            places={places}
            reports={reports}
            demoUsers={DEMO_USERS}
            activeUserId={profile.activeUserId}
            defaultPlaceId={reportDefaultPlaceId}
            onSwitchUser={switchDemoUser}
            onCreateReport={handleCreateReport}
            onVote={handleVote}
            onOpenPassport={openPassport}
          />
        )}

        {view === 'manager' &&
          (profile.role === 'manager' ? (
            <ManagerView
              lang={lang}
              places={places}
              reports={reports}
              needs={profile.needs}
              managerName={profile.name}
              onReply={handleManagerReply}
              onChangeReportStatus={handleChangeReportStatus}
              onUploadAfterPhoto={handleUploadAfterPhoto}
              onUpdateFacility={updateFacilityLive}
              onOpenPassport={openPassport}
            />
          ) : (
            <div className="max-w-lg mx-auto my-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 text-center space-y-4">
              <h1 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
                {lang === 'hi'
                  ? 'प्रबंधक अनुमति आवश्यक है'
                  : lang === 'mr'
                  ? 'व्यवस्थापक (Manager) प्रवेश आवश्यक'
                  : 'Facility Manager access required'}
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {lang === 'hi'
                  ? 'यह डैशबोर्ड केवल प्रबंधक भूमिका (Manager Role) के लिए है। डेमो परीक्षण के लिए प्रबंधक खाते पर स्विच करें।'
                  : lang === 'mr'
                  ? 'हा डॅशबोर्ड फक्त व्यवस्थापक (Manager) भूमिकेसाठी आहे. डेमो तपासण्यासाठी व्यवस्थापक खात्यावर स्विच करा.'
                  : 'This dashboard is restricted to the Facility Manager role. Switch to the demo Manager account to test it.'}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => switchDemoUser('user-manager')}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-500 dark:hover:bg-teal-400 text-white dark:text-slate-950 text-sm font-semibold"
                >
                  {lang === 'hi'
                    ? 'प्रबंधक डेमो चालू करें'
                    : lang === 'mr'
                    ? 'व्यवस्थापक डेमो सुरू करा'
                    : 'Switch to Manager Demo'}
                </button>
                <button
                  type="button"
                  onClick={() => goView('explore')}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-800 dark:text-slate-200"
                >
                  {s.navPlaces}
                </button>
              </div>
            </div>
          ))}

        {view === 'journeys' && (
          <TaskJourneyView
            lang={lang}
            journeys={journeys}
            places={places}
            needs={profile.needs}
            initialPlaceId={journeyDefaultPlaceId}
            onOpenPassport={openPassport}
            onReportAtPlace={(pid) => {
              setReportDefaultPlaceId(pid);
              goView('report');
            }}
            onOpenCampusRoute={() => goView('campus_route')}
            onAddCustomJourneyStep={handleAddCustomJourneyStep}
          />
        )}

        {view === 'campus_route' && (
          <CampusRouteView
            lang={lang}
            places={places}
            onToggleCollegeLift={updateFacilityLive}
          />
        )}

        {view === 'ramp_check' && <RampCheckView lang={lang} />}

        {view === 'emergency' && <EmergencyExitView lang={lang} places={places} />}

        {(view === 'videos' || view === 'help') && (
          <HelpView
            lang={lang}
            videos={videos}
            onUpdateVideo={handleUpdateVideo}
            onOpenExplore={() => goView('explore')}
            onOpenReport={() => goView('report')}
            onOpenRamp={() => goView('ramp_check')}
            onOpenCampusRoute={() => goView('campus_route')}
            onOpenEmergency={() => goView('emergency')}
            onOpenQr={() => goView('qr_scan')}
            onStartDemo={() => triggerGuidedStep(0)}
            onOpenWelcome={() => setWelcomeOpen(true)}
          />
        )}

        {view === 'impact' && (
          <ImpactDashboardView
            lang={lang}
            places={places}
            reports={reports}
            demoUsers={DEMO_USERS}
            onBack={() => goView('landing')}
            onOpenExplore={() => goView('explore')}
          />
        )}

        {view === 'profile' && (
          <ProfileView
            profile={profile}
            demoUsers={DEMO_USERS}
            places={places}
            reports={reports}
            onUpdateProfile={updateProfile}
            onSwitchDemoUser={switchDemoUser}
            onOpenPassport={openPassport}
            onOpenManager={() => goView('manager')}
            onResetDemo={handleResetDemo}
          />
        )}
        </motion.div>
      </main>

      {/* Mobile Bottom Tab Bar: Home, Places, Can I Go?, Report, Help */}
      <nav
        aria-label="Mobile navigation"
        className="no-print md:hidden fixed bottom-0 left-0 right-0 z-30 h-16 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 grid grid-cols-5 items-center"
      >
        {([
          { id: 'landing', label: s.navHome, icon: Home },
          { id: 'explore', label: s.navPlaces, icon: Compass },
          { id: 'journeys', label: s.navCheck, icon: Route },
          { id: 'report', label: s.navReport, icon: Flag },
          { id: 'help', label: s.navHelp, icon: HelpCircle },
        ] as const).map((item) => {
          const Icon = item.icon;
          const active =
            view === item.id ||
            (item.id === 'explore' && (view === 'passport' || view === 'qr_scan')) ||
            (item.id === 'help' &&
              ['videos', 'ramp_check', 'campus_route', 'emergency'].includes(view));
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => goView(item.id)}
              aria-current={active ? 'page' : undefined}
              className={`flex flex-col items-center justify-center h-full text-[11px] font-semibold transition-colors ${
                active
                  ? 'text-teal-700 dark:text-teal-400'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <Icon className="w-5 h-5" aria-hidden="true" />
              <span className="mt-0.5 truncate max-w-[66px]">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* 3-step Welcome Guide Modal (first visit & replayable from Home / Help) */}
      <WelcomeGuideModal
        open={welcomeOpen}
        lang={lang}
        selectedNeeds={profile.needs}
        onChangeLanguage={(l) => updateProfile({ language: l })}
        onToggleNeed={toggleWelcomeNeed}
        onClose={closeWelcome}
      />

      {/* Chatbot Drawer */}
      <ChatbotDrawer
        open={chatOpen}
        lang={lang}
        places={places}
        reports={reports}
        needs={profile.needs}
        onClose={() => setChatOpen(false)}
        onAction={handleChatAction}
      />

      {/* Global Instant Search Modal */}
      <GlobalSearchModal
        open={searchOpen}
        lang={lang}
        places={places}
        reports={reports}
        onClose={() => setSearchOpen(false)}
        onSelectPlace={openPassport}
        onOpenReports={() => goView('report')}
      />

      {/* Quiet Footer */}
      <footer className="no-print hidden md:block border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <span>ACCESS360 · {t.brandTagline}</span>
          <div className="flex flex-wrap items-center gap-4">
            <button type="button" onClick={() => goView('impact')} className="hover:underline">
              Impact
            </button>
            <button type="button" onClick={() => goView('help')} className="hover:underline">
              {s.navHelp}
            </button>
            <button type="button" onClick={() => goView('campus_route')} className="hover:underline">
              {t.nav.campusRoute}
            </button>
            <button type="button" onClick={() => goView('ramp_check')} className="hover:underline">
              {t.nav.rampCheck}
            </button>
            <button type="button" onClick={() => goView('emergency')} className="hover:underline text-red-700 dark:text-red-400">
              {t.nav.emergency}
            </button>
            <button type="button" onClick={() => goView('qr_scan')} className="hover:underline">
              {t.nav.qrScan}
            </button>
          </div>
        </div>
      </footer>
    </div>
    </MotionConfig>
  );
}
