import {
  AppNotification,
  BarrierCategory,
  BarrierReport,
  BarrierSeverity,
  FacilityKey,
  FacilityStatus,
  Language,
  Place,
  ReportStatus,
  TaskJourney,
  VoteValue,
} from '../types';

export interface ApiHealth {
  ok: boolean;
  seeded: boolean;
  placesCount: number;
  reportsCount: number;
  updatedAt: string;
  aiConfigured: boolean;
}

export interface BootstrapResponse {
  seeded: boolean;
  updatedAt: string;
  places: Place[];
  reports: BarrierReport[];
  journeys: TaskJourney[];
  notifications: AppNotification[];
}

export interface AiAnalyzeResult {
  available: boolean;
  source?: 'gemini' | 'local';
  category?: BarrierCategory;
  severity?: BarrierSeverity;
  reason?: string;
}

async function fetchJson<T>(url: string, options: RequestInit = {}, timeoutMs = 8000): Promise<T | null> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

export const apiClient = {
  getHealth(): Promise<ApiHealth | null> {
    return fetchJson<ApiHealth>('/api/health', { method: 'GET' }, 4000);
  },

  getBootstrap(): Promise<BootstrapResponse | null> {
    return fetchJson<BootstrapResponse>('/api/bootstrap', { method: 'GET' }, 5000);
  },

  seedDatabase(payload: {
    places: Place[];
    reports: BarrierReport[];
    journeys: TaskJourney[];
    notifications: AppNotification[];
    force?: boolean;
  }): Promise<{ ok: boolean; state: BootstrapResponse } | null> {
    return fetchJson('/api/bootstrap/seed', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  createReport(report: BarrierReport): Promise<{ ok: boolean; report: BarrierReport } | null> {
    return fetchJson('/api/reports', {
      method: 'POST',
      body: JSON.stringify(report),
    });
  },

  voteReport(
    reportId: string,
    userId: string,
    vote: VoteValue
  ): Promise<{ ok: boolean; report: BarrierReport; justVerified: boolean; place?: Place } | null> {
    return fetchJson(`/api/reports/${encodeURIComponent(reportId)}/vote`, {
      method: 'POST',
      body: JSON.stringify({ userId, vote }),
    });
  },

  updateReportStatus(
    reportId: string,
    status: ReportStatus,
    replyText?: string,
    author?: string
  ): Promise<{ ok: boolean; report: BarrierReport } | null> {
    return fetchJson(`/api/reports/${encodeURIComponent(reportId)}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status, replyText, author }),
    });
  },

  auditFacility(
    placeId: string,
    facilityKey: FacilityKey,
    patch: { status: FacilityStatus; measurement?: string; note?: string; lastVerified: string }
  ): Promise<{ ok: boolean; place: Place } | null> {
    return fetchJson(`/api/places/${encodeURIComponent(placeId)}/audit`, {
      method: 'PATCH',
      body: JSON.stringify({ facilityKey, ...patch }),
    });
  },

  movePin(
    placeId: string,
    lat: number,
    lng: number,
    confirmed: boolean
  ): Promise<{ ok: boolean; place: Place } | null> {
    return fetchJson(`/api/places/${encodeURIComponent(placeId)}/pin`, {
      method: 'PATCH',
      body: JSON.stringify({ lat, lng, confirmed }),
    });
  },

  resetDatabase(payload: {
    places: Place[];
    reports: BarrierReport[];
    journeys: TaskJourney[];
    notifications: AppNotification[];
  }): Promise<{ ok: boolean } | null> {
    return fetchJson('/api/reset', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  analyzeBarrier(description: string, lang: Language): Promise<AiAnalyzeResult | null> {
    return fetchJson<AiAnalyzeResult>(
      '/api/ai/analyze-barrier',
      {
        method: 'POST',
        body: JSON.stringify({ description, lang }),
      },
      12000
    );
  },
};
