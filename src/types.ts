export type Language = 'en' | 'hi' | 'mr';
export type ThemeMode = 'light' | 'dark';
export type TextSize = 'normal' | 'large' | 'xl';
export type UserRole = 'user' | 'manager';

export type AccessNeed =
  | 'wheelchair'
  | 'visual'
  | 'hearing'
  | 'elderly'
  | 'caregiver';

export type PlaceCategory =
  | 'demo'
  | 'transport'
  | 'college'
  | 'school'
  | 'religious'
  | 'shopping'
  | 'public_service';

export type FacilityKey =
  | 'entrance'
  | 'ramp'
  | 'lift'
  | 'toilet'
  | 'parking'
  | 'pathway'
  | 'tactilePath'
  | 'brailleSigns'
  | 'audioAnnouncements'
  | 'visualAlerts'
  | 'hearingLoop'
  | 'signLanguageHelp';

export type FacilityStatus = 'available' | 'unavailable' | 'unknown';

export interface FacilityRecord {
  status: FacilityStatus;
  lastVerified: string; // ISO date string or '' when not yet audited
  note?: string;
  measurement?: string;
  noteHi?: string;
  noteMr?: string;
  photoUrl?: string;
  photoIdbKey?: string;
  photoAlt?: string;
  liveIssueReportId?: string;
}

export interface PlaceImage {
  id: string;
  url?: string;
  idbKey?: string;
  svgKind?: 'mall' | 'bank' | 'bus_stand';
  caption: Record<Language, string>;
  alt: Record<Language, string>;
  isIllustration: boolean;
}

export interface Place {
  id: string;
  code: string;
  category: PlaceCategory;
  isDemoPlace: boolean;
  isPinConfirmed: boolean;
  name: Record<Language, string>;
  address: Record<Language, string>;
  description: Record<Language, string>;
  lat: number;
  lng: number;
  hours: Record<Language, string>; // '' when not officially verified
  phone: string; // '' when not officially verified
  website?: string; // verified official website when available
  photoObservation?: Record<Language, string>; // visual exterior notes from uploaded photo, NOT a certified audit
  facilities: Record<FacilityKey, FacilityRecord>;
  images: PlaceImage[];
  lastAuditDate: string; // '' for real places until audited
}

export type BarrierCategory =
  | 'broken_lift'
  | 'blocked_ramp'
  | 'stairs_no_alt'
  | 'narrow_pathway'
  | 'parking_blocked'
  | 'missing_signage'
  | 'uneven_path'
  | 'steep_ramp'
  | 'no_tactile'
  | 'toilet_issue'
  | 'broken_pathway'
  | 'lighting_issue'
  | 'other';

export type BarrierSeverity = 'low' | 'medium' | 'high';
export type ReportStatus = 'reported' | 'verified' | 'sent' | 'fixed';
export type VoteValue = 'yes' | 'no' | 'unsure';

export interface ManagerReply {
  authorName: string;
  text: string;
  createdAt: string;
}

export interface BarrierReport {
  id: string;
  code?: string; // Human-readable Report ID, e.g. RPT-2026-1042
  placeId: string;
  category: BarrierCategory;
  facilityKey?: FacilityKey;
  severity: BarrierSeverity;
  description: string;
  reporterId: string;
  reporterName: string;
  createdAt: string;
  reportedTime?: string; // HH:mm
  updatedAt: string;
  verifiedAt?: string;
  status: ReportStatus;
  photoIdbKey?: string;
  afterPhotoIdbKey?: string;
  photoBlurred: boolean;
  aiSuggestedCategory?: BarrierCategory;
  aiSuggestedSeverity?: BarrierSeverity;
  votes: Record<string, VoteValue>; // keyed by demo user ID
  replies: ManagerReply[];
  sentToFacilityAt?: string;
  fixedAt?: string;
  isDemo?: boolean;
}

export interface DemoUser {
  id: string;
  name: string;
  nameHi: string;
  nameMr: string;
  role: UserRole;
  needs: AccessNeed[];
}

export interface UserProfile {
  activeUserId: string;
  name: string;
  needs: AccessNeed[];
  language: Language;
  role: UserRole;
  theme: ThemeMode;
  textSize: TextSize;
  savedPlaceIds: string[];
  onboardingDone: boolean;
}

export interface AppNotification {
  id: string;
  title: Record<Language, string>;
  body: Record<Language, string>;
  createdAt: string;
  read: boolean;
  placeId?: string;
  reportId?: string;
}

export type JourneyOutcome = 'yes' | 'with_help' | 'no' | 'unknown';

export interface JourneyStep {
  id: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  requiredFacilities: FacilityKey[];
  needsRelevance: Partial<Record<AccessNeed, FacilityKey[]>>;
  helpTip: Record<Language, string>;
}

export interface TaskJourney {
  id: string;
  placeId: string;
  title: Record<Language, string>;
  summary: Record<Language, string>;
  estimatedMinutes: number;
  steps: JourneyStep[];
}

export interface CampusNode {
  id: string;
  label: Record<Language, string>;
  x: number;
  y: number;
  type: 'gate' | 'junction' | 'building' | 'facility' | 'exit';
  floor?: number;
}

export interface CampusEdge {
  id: string;
  from: string;
  to: string;
  distanceM: number;
  hasStairs?: boolean;
  isLift?: boolean;
  linkedPlaceId?: string;
  linkedFacility?: FacilityKey;
  tactile?: boolean;
  surfaceNote: Record<Language, string>;
}

export interface VideoGuide {
  id: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  durationLabel: string;
  captions: Array<{ start: string; end: string; text: Record<Language, string> }>;
  transcript: Record<Language, string>;
  idbKey?: string;
  fileName?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  sourceNote?: string;
  action?: {
    type: 'open_passport' | 'open_report' | 'open_journey' | 'open_ramp';
    label: string;
    placeId?: string;
  };
}

export type AppView =
  | 'landing'
  | 'onboarding'
  | 'explore'
  | 'passport'
  | 'report'
  | 'journeys'
  | 'campus_route'
  | 'ramp_check'
  | 'emergency'
  | 'manager'
  | 'videos'
  | 'help'
  | 'impact'
  | 'profile'
  | 'qr_scan';

export interface GuidedDemoState {
  active: boolean;
  stepIndex: number; // 0..6
}

export interface ScoreBreakdownItem {
  facilityKey: FacilityKey;
  status: FacilityStatus;
  weight: number;
  earned: number;
  isStale: boolean;
  reason: string;
}

export interface PersonalizedScore {
  score: number | null;
  availableCount: number;
  unavailableCount: number;
  unknownCount: number;
  staleCount: number;
  label: 'good' | 'partial' | 'limited' | 'insufficient';
  explanation: string;
  items: ScoreBreakdownItem[];
}
