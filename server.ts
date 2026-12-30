import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import JSZip from 'jszip';
import { GoogleGenAI } from '@google/genai';

type Language = 'en' | 'hi' | 'mr';
type FacilityStatus = 'available' | 'unavailable' | 'unknown';
type ReportStatus = 'reported' | 'verified' | 'sent' | 'fixed';
type VoteValue = 'yes' | 'no' | 'unsure';
type BarrierSeverity = 'low' | 'medium' | 'high';
type BarrierCategory =
  | 'blocked_ramp'
  | 'broken_lift'
  | 'stairs_no_alt'
  | 'narrow_pathway'
  | 'parking_blocked'
  | 'missing_signage'
  | 'uneven_path'
  | 'steep_ramp'
  | 'no_tactile'
  | 'toilet_issue'
  | 'lighting_issue'
  | 'other';

interface DbState {
  seeded: boolean;
  updatedAt: string;
  places: Array<Record<string, unknown>>;
  reports: Array<Record<string, unknown>>;
  journeys: Array<Record<string, unknown>>;
  notifications: Array<Record<string, unknown>>;
}

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.resolve(process.cwd(), '.data');
const DB_PATH = path.join(DATA_DIR, 'access360.json');

const ALLOWED_CATEGORIES: BarrierCategory[] = [
  'blocked_ramp',
  'broken_lift',
  'stairs_no_alt',
  'narrow_pathway',
  'parking_blocked',
  'missing_signage',
  'uneven_path',
  'steep_ramp',
  'no_tactile',
  'toilet_issue',
  'lighting_issue',
  'other',
];
const ALLOWED_SEVERITIES: BarrierSeverity[] = ['low', 'medium', 'high'];
const ALLOWED_VOTES: VoteValue[] = ['yes', 'no', 'unsure'];
const ALLOWED_REPORT_STATUSES: ReportStatus[] = ['reported', 'verified', 'sent', 'fixed'];
const ALLOWED_FACILITY_STATUSES: FacilityStatus[] = ['available', 'unavailable', 'unknown'];

const CATEGORY_TO_FACILITY: Partial<Record<BarrierCategory, string>> = {
  blocked_ramp: 'ramp',
  steep_ramp: 'ramp',
  broken_lift: 'lift',
  stairs_no_alt: 'entrance',
  narrow_pathway: 'pathway',
  uneven_path: 'pathway',
  parking_blocked: 'parking',
  missing_signage: 'brailleSigns',
  no_tactile: 'tactilePath',
  toilet_issue: 'toilet',
};

function emptyDb(): DbState {
  return {
    seeded: false,
    updatedAt: new Date().toISOString(),
    places: [],
    reports: [],
    journeys: [],
    notifications: [],
  };
}

function readDb(): DbState {
  try {
    if (!fs.existsSync(DB_PATH)) return emptyDb();
    const raw = fs.readFileSync(DB_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<DbState>;
    return {
      seeded: Boolean(parsed.seeded),
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
      places: Array.isArray(parsed.places) ? parsed.places : [],
      reports: Array.isArray(parsed.reports) ? parsed.reports : [],
      journeys: Array.isArray(parsed.journeys) ? parsed.journeys : [],
      notifications: Array.isArray(parsed.notifications) ? parsed.notifications : [],
    };
  } catch {
    return emptyDb();
  }
}

function writeDb(state: DbState): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  state.updatedAt = new Date().toISOString();
  fs.writeFileSync(DB_PATH, JSON.stringify(state, null, 2), 'utf8');
}

function isValidLang(value: unknown): value is Language {
  return value === 'en' || value === 'hi' || value === 'mr';
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function summarizePlacesForPrompt(places: Array<Record<string, unknown>>, lang: Language): string {
  const lines: string[] = [];
  for (const p of places.slice(0, 30)) {
    const code = typeof p.code === 'string' ? p.code : '';
    const nameObj = (p.name && typeof p.name === 'object' ? p.name : {}) as Record<string, unknown>;
    const name = String(nameObj[lang] || nameObj.en || p.id || '');
    const isDemo = Boolean(p.isDemoPlace);
    const facilities = (p.facilities && typeof p.facilities === 'object' ? p.facilities : {}) as Record<
      string,
      { status?: string; lastVerified?: string; note?: string }
    >;
    const knownParts: string[] = [];
    for (const [fk, rec] of Object.entries(facilities)) {
      if (rec && rec.status && rec.status !== 'unknown') {
        knownParts.push(`${fk}:${rec.status}${rec.lastVerified ? `(${rec.lastVerified})` : ''}`);
      }
    }
    const statusText = knownParts.length > 0 ? knownParts.join(', ') : 'ALL UNKNOWN (not yet audited)';
    lines.push(`- ${name} [${code}]${isDemo ? ' (FICTIONAL DEMO)' : ''}: ${statusText}`);
  }
  return lines.join('\n');
}

function summarizeReportsForPrompt(reports: Array<Record<string, unknown>>): string {
  const lines: string[] = [];
  for (const r of reports.slice(0, 25)) {
    lines.push(
      `- ${String(r.code || r.id)} | place=${String(r.placeId)} | category=${String(r.category)} | severity=${String(r.severity)} | status=${String(r.status)} | desc=${String(r.description || '').slice(0, 140)}`
    );
  }
  return lines.join('\n');
}

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '2mb' }));

// Health check
app.get('/api/health', (_req: Request, res: Response) => {
  const db = readDb();
  const aiConfigured = Boolean(getGeminiClient());
  res.json({
    ok: true,
    seeded: db.seeded,
    placesCount: db.places.length,
    reportsCount: db.reports.length,
    updatedAt: db.updatedAt,
    aiConfigured,
  });
});

// Bootstrap read
app.get('/api/bootstrap', (_req: Request, res: Response) => {
  res.json(readDb());
});

// Idempotent seed from client on first startup
app.post('/api/bootstrap/seed', (req: Request, res: Response) => {
  const existing = readDb();
  const force = Boolean(req.body?.force);
  if (existing.seeded && !force) {
    res.json({ ok: true, alreadySeeded: true, state: existing });
    return;
  }
  const places = Array.isArray(req.body?.places) ? req.body.places : [];
  const reports = Array.isArray(req.body?.reports) ? req.body.reports : [];
  const journeys = Array.isArray(req.body?.journeys) ? req.body.journeys : [];
  const notifications = Array.isArray(req.body?.notifications) ? req.body.notifications : [];
  if (places.length === 0) {
    res.status(400).json({ error: 'places array is required to seed database' });
    return;
  }
  const next: DbState = {
    seeded: true,
    updatedAt: new Date().toISOString(),
    places,
    reports,
    journeys,
    notifications,
  };
  writeDb(next);
  res.status(201).json({ ok: true, alreadySeeded: false, state: next });
});

// Places REST routes
app.get('/api/places', (_req: Request, res: Response) => {
  const db = readDb();
  res.json({ places: db.places, updatedAt: db.updatedAt });
});

app.get('/api/places/:id', (req: Request, res: Response) => {
  const db = readDb();
  const place = db.places.find((p) => p.id === req.params.id);
  if (!place) {
    res.status(404).json({ error: 'Place not found' });
    return;
  }
  res.json({ place });
});

app.patch('/api/places/:id/audit', (req: Request, res: Response) => {
  const db = readDb();
  const idx = db.places.findIndex((p) => p.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: 'Place not found' });
    return;
  }
  const { facilityKey, status, measurement, note, lastVerified } = req.body ?? {};
  if (typeof facilityKey !== 'string' || !facilityKey.trim()) {
    res.status(400).json({ error: 'facilityKey is required' });
    return;
  }
  if (!ALLOWED_FACILITY_STATUSES.includes(status)) {
    res.status(400).json({ error: 'Invalid facility status' });
    return;
  }
  const place = db.places[idx];
  const facilities = { ...((place.facilities as Record<string, unknown>) || {}) };
  const prevRec = (facilities[facilityKey] as Record<string, unknown>) || {};
  const auditDate =
    typeof lastVerified === 'string' && lastVerified.trim()
      ? lastVerified.trim()
      : new Date().toISOString().split('T')[0];

  facilities[facilityKey] = {
    ...prevRec,
    status,
    lastVerified: auditDate,
    measurement: typeof measurement === 'string' ? measurement.slice(0, 120) : prevRec.measurement,
    note: typeof note === 'string' ? note.slice(0, 500) : prevRec.note,
  };
  const updated = { ...place, lastAuditDate: auditDate, facilities };
  db.places[idx] = updated;
  writeDb(db);
  res.json({ ok: true, place: updated });
});

app.patch('/api/places/:id/pin', (req: Request, res: Response) => {
  const db = readDb();
  const idx = db.places.findIndex((p) => p.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: 'Place not found' });
    return;
  }
  const lat = Number(req.body?.lat);
  const lng = Number(req.body?.lng);
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
    res.status(400).json({ error: 'Valid lat and lng coordinates are required' });
    return;
  }
  const confirmed = Boolean(req.body?.confirmed);
  const updated = {
    ...db.places[idx],
    lat,
    lng,
    isPinConfirmed: confirmed || Boolean(db.places[idx].isPinConfirmed),
  };
  db.places[idx] = updated;
  writeDb(db);
  res.json({ ok: true, place: updated });
});

// Reports REST routes
app.get('/api/reports', (_req: Request, res: Response) => {
  const db = readDb();
  res.json({ reports: db.reports, updatedAt: db.updatedAt });
});

app.post('/api/reports', (req: Request, res: Response) => {
  const db = readDb();
  const body = req.body ?? {};
  const placeId = typeof body.placeId === 'string' ? body.placeId.trim() : '';
  const category = body.category as BarrierCategory;
  const severity = body.severity as BarrierSeverity;
  const description = typeof body.description === 'string' ? body.description.trim() : '';

  if (!placeId || !ALLOWED_CATEGORIES.includes(category) || !ALLOWED_SEVERITIES.includes(severity) || !description) {
    res.status(400).json({ error: 'placeId, valid category, severity, and description are required' });
    return;
  }

  const today = new Date().toISOString().split('T')[0];
  const reporterId = typeof body.reporterId === 'string' && body.reporterId.trim() ? body.reporterId.trim() : 'user-asha';
  const report = {
    id: typeof body.id === 'string' && body.id.trim() ? body.id.trim() : `rep-${Date.now()}`,
    code:
      typeof body.code === 'string' && body.code.trim()
        ? body.code.trim()
        : `RPT-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
    isDemo: Boolean(body.isDemo),
    placeId,
    category,
    facilityKey: body.facilityKey || CATEGORY_TO_FACILITY[category],
    severity,
    description: description.slice(0, 1200),
    reporterId,
    reporterName: typeof body.reporterName === 'string' ? body.reporterName.slice(0, 120) : 'Community Member',
    createdAt: typeof body.createdAt === 'string' ? body.createdAt : today,
    reportedTime: typeof body.reportedTime === 'string' ? body.reportedTime : undefined,
    updatedAt: today,
    status: 'reported' as ReportStatus,
    photoBlurred: Boolean(body.photoBlurred),
    aiSuggestedCategory: ALLOWED_CATEGORIES.includes(body.aiSuggestedCategory)
      ? body.aiSuggestedCategory
      : undefined,
    aiSuggestedSeverity: ALLOWED_SEVERITIES.includes(body.aiSuggestedSeverity)
      ? body.aiSuggestedSeverity
      : undefined,
    votes:
      body.votes && typeof body.votes === 'object'
        ? body.votes
        : { [reporterId]: 'yes' },
    replies: Array.isArray(body.replies) ? body.replies : [],
  };

  db.reports = [report, ...db.reports.filter((r) => r.id !== report.id)];
  writeDb(db);
  res.status(201).json({ ok: true, report });
});

app.post('/api/reports/:id/vote', (req: Request, res: Response) => {
  const db = readDb();
  const idx = db.reports.findIndex((r) => r.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: 'Report not found' });
    return;
  }
  const userId = typeof req.body?.userId === 'string' ? req.body.userId.trim() : '';
  const vote = req.body?.vote as VoteValue;
  if (!userId || !ALLOWED_VOTES.includes(vote)) {
    res.status(400).json({ error: 'userId and valid vote (yes|no|unsure) are required' });
    return;
  }

  const today = new Date().toISOString().split('T')[0];
  const target = db.reports[idx];
  const nextVotes = { ...((target.votes as Record<string, string>) || {}), [userId]: vote };
  const yesCount = Object.values(nextVotes).filter((v) => v === 'yes').length;
  const justVerified = yesCount >= 3 && target.status === 'reported';
  const nextStatus: ReportStatus = justVerified ? 'verified' : (target.status as ReportStatus);

  const updatedReport = {
    ...target,
    votes: nextVotes,
    status: nextStatus,
    verifiedAt: justVerified ? today : target.verifiedAt,
    updatedAt: today,
  };
  db.reports[idx] = updatedReport;

  let updatedPlace: Record<string, unknown> | undefined;
  if (justVerified) {
    const facilityKey =
      (target.facilityKey as string | undefined) ||
      CATEGORY_TO_FACILITY[target.category as BarrierCategory];
    const pIdx = db.places.findIndex((p) => p.id === target.placeId);
    if (facilityKey && pIdx !== -1) {
      const place = db.places[pIdx];
      const facilities = { ...((place.facilities as Record<string, unknown>) || {}) };
      const prevRec = (facilities[facilityKey] as Record<string, unknown>) || {};
      facilities[facilityKey] = {
        ...prevRec,
        status: 'unavailable',
        lastVerified: today,
      };
      updatedPlace = { ...place, lastAuditDate: today, facilities };
      db.places[pIdx] = updatedPlace;
    }
  }

  writeDb(db);
  res.json({ ok: true, report: updatedReport, justVerified, place: updatedPlace });
});

app.patch('/api/reports/:id/status', (req: Request, res: Response) => {
  const db = readDb();
  const idx = db.reports.findIndex((r) => r.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: 'Report not found' });
    return;
  }
  const status = req.body?.status as ReportStatus;
  if (!ALLOWED_REPORT_STATUSES.includes(status)) {
    res.status(400).json({ error: 'Invalid report status' });
    return;
  }
  const today = new Date().toISOString().split('T')[0];
  const target = db.reports[idx];
  const replies = Array.isArray(target.replies) ? [...target.replies] : [];
  if (typeof req.body?.replyText === 'string' && req.body.replyText.trim()) {
    replies.push({
      authorName: typeof req.body?.author === 'string' ? req.body.author.slice(0, 120) : 'Facility Manager',
      text: req.body.replyText.trim().slice(0, 800),
      createdAt: today,
    });
  }
  const updatedReport = {
    ...target,
    status,
    updatedAt: today,
    verifiedAt: status === 'verified' ? today : target.verifiedAt,
    sentToFacilityAt: status === 'sent' ? today : target.sentToFacilityAt,
    fixedAt: status === 'fixed' ? today : target.fixedAt,
    replies,
  };
  db.reports[idx] = updatedReport;
  writeDb(db);
  res.json({ ok: true, report: updatedReport });
});

app.post('/api/reset', (req: Request, res: Response) => {
  const places = Array.isArray(req.body?.places) ? req.body.places : [];
  const reports = Array.isArray(req.body?.reports) ? req.body.reports : [];
  const journeys = Array.isArray(req.body?.journeys) ? req.body.journeys : [];
  const notifications = Array.isArray(req.body?.notifications) ? req.body.notifications : [];
  if (places.length > 0) {
    const next: DbState = {
      seeded: true,
      updatedAt: new Date().toISOString(),
      places,
      reports,
      journeys,
      notifications,
    };
    writeDb(next);
    res.json({ ok: true, state: next });
    return;
  }
  if (fs.existsSync(DB_PATH)) fs.unlinkSync(DB_PATH);
  res.json({ ok: true, state: emptyDb() });
});

// Server-side Gemini AI: Barrier Classification
app.post('/api/ai/analyze-barrier', async (req: Request, res: Response) => {
  const description = typeof req.body?.description === 'string' ? req.body.description.trim() : '';
  const lang: Language = isValidLang(req.body?.lang) ? req.body.lang : 'en';
  if (!description) {
    res.status(400).json({ error: 'description is required' });
    return;
  }

  const ai = getGeminiClient();
  if (!ai) {
    res.json({ available: false, reason: 'no_key' });
    return;
  }

  const languageName = lang === 'hi' ? 'Hindi' : lang === 'mr' ? 'Marathi' : 'English';
  try {
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction:
        `You are an accessibility triage assistant for ACCESS360. Classify the reported physical barrier into one allowed category and severity. Return a short 1-sentence explanation in ${languageName}. Be conservative and note uncertainty when vague.`,
      input: `Reported barrier description: ${description.slice(0, 1000)}`,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            category: { type: 'string', enum: ALLOWED_CATEGORIES },
            severity: { type: 'string', enum: ALLOWED_SEVERITIES },
            reason: { type: 'string' },
          },
          required: ['category', 'severity', 'reason'],
        },
      },
      store: false,
    });

    const rawText = interaction.output_text || '';
    const parsed = JSON.parse(rawText) as {
      category?: string;
      severity?: string;
      reason?: string;
    };

    const category = ALLOWED_CATEGORIES.includes(parsed.category as BarrierCategory)
      ? (parsed.category as BarrierCategory)
      : 'other';
    const severity = ALLOWED_SEVERITIES.includes(parsed.severity as BarrierSeverity)
      ? (parsed.severity as BarrierSeverity)
      : 'medium';

    res.json({
      available: true,
      source: 'gemini',
      category,
      severity,
      reason: typeof parsed.reason === 'string' ? parsed.reason.slice(0, 260) : '',
    });
  } catch (err) {
    console.error('Gemini analyze-barrier error:', err);
    res.status(502).json({
      available: false,
      error: 'AI analysis temporarily unavailable. Using local fallback.',
    });
  }
});

// Server-side Gemini AI: Grounded Accessibility Assistant
app.post('/api/ai/chat', async (req: Request, res: Response) => {
  const query = typeof req.body?.query === 'string' ? req.body.query.trim() : '';
  const lang: Language = isValidLang(req.body?.lang) ? req.body.lang : 'en';
  const places = Array.isArray(req.body?.places) ? (req.body.places as Array<Record<string, unknown>>) : [];
  const reports = Array.isArray(req.body?.reports) ? (req.body.reports as Array<Record<string, unknown>>) : [];
  const needs = Array.isArray(req.body?.needs) ? (req.body.needs as string[]) : [];

  if (!query) {
    res.status(400).json({ error: 'query is required' });
    return;
  }

  const ai = getGeminiClient();
  if (!ai) {
    res.json({ available: false, reason: 'no_key' });
    return;
  }

  const languageName = lang === 'hi' ? 'Hindi' : lang === 'mr' ? 'Marathi' : 'English';
  const db = readDb();
  const effectivePlaces = places.length > 0 ? places : db.places;
  const effectiveReports = reports.length > 0 ? reports : db.reports;

  const systemInstruction = [
    `You are the ACCESS360 accessibility assistant for Nanded, Maharashtra. Answer concisely (2-4 sentences) in ${languageName}.`,
    'STRICT HONESTY RULE: Answer ONLY using the data provided below. Never invent ramps, lifts, toilets, scores, timings, or phone numbers for unaudited places.',
    'If a real place is marked ALL UNKNOWN (not yet audited), clearly say you do not know yet because it has not been audited, and invite the user to open its Accessibility Passport to add an audit or photo.',
    'Never present Demo Campus data as a real Nanded location.',
    `User accessibility needs: ${needs.length > 0 ? needs.join(', ') : 'none selected'}.`,
    'PLACES:',
    summarizePlacesForPrompt(effectivePlaces, lang),
    'RECENT REPORTS:',
    summarizeReportsForPrompt(effectiveReports),
  ].join('\n');

  try {
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction: systemInstruction,
      input: query.slice(0, 800),
      store: false,
    });

    const answer = (interaction.output_text || '').trim();
    if (!answer) {
      res.json({ available: false, reason: 'empty_response' });
      return;
    }

    res.json({
      available: true,
      source: 'gemini',
      answer,
      sourceNote:
        lang === 'hi'
          ? 'Gemini AI (ऐप डेटा पर आधारित)'
          : lang === 'mr'
            ? 'Gemini AI (अॅप डेटावर आधारित)'
            : 'Gemini AI · grounded in app data',
    });
  } catch (err) {
    console.error('Gemini chat error:', err);
    res.status(502).json({
      available: false,
      error: 'AI assistant temporarily unavailable.',
    });
  }
});

// On-demand project ZIP download (keeps public/ lightweight for exports & VS Code imports)
const ZIP_SKIP_DIRS = new Set(['node_modules', 'dist', '.git', '.aistudio', '.data', '__pycache__']);
const ZIP_SKIP_FILES = new Set([
  'access360-source.zip',
  'WhatsApp_Image_2026-02-08_at_12.01.25_PM_88ba2124.jpeg',
  'image_f4a78080.png',
]);

function addDirToZip(zip: JSZip, rootDir: string, currentDir: string): void {
  const entries = fs.readdirSync(currentDir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (ZIP_SKIP_DIRS.has(entry.name)) continue;
      addDirToZip(zip, rootDir, path.join(currentDir, entry.name));
      continue;
    }
    if (!entry.isFile()) continue;
    if (ZIP_SKIP_FILES.has(entry.name) || entry.name.endsWith('.zip') || entry.name === '.env') continue;
    const fullPath = path.join(currentDir, entry.name);
    const relPath = path.relative(rootDir, fullPath).split(path.sep).join('/');
    zip.file(relPath, fs.readFileSync(fullPath));
  }
}

app.get('/api/download-zip', async (_req: Request, res: Response) => {
  try {
    const zip = new JSZip();
    addDirToZip(zip, process.cwd(), process.cwd());
    const buf = await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' });
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', 'attachment; filename="access360-source.zip"');
    res.setHeader('Content-Length', String(buf.length));
    res.end(buf);
  } catch (err) {
    console.error('Failed to generate project ZIP:', err);
    res.status(500).json({ error: 'Could not generate project ZIP' });
  }
});

// Unknown /api/* routes return JSON 404
app.use('/api', (_req: Request, res: Response) => {
  res.status(404).json({ error: 'API endpoint not found' });
});

async function start() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get(/^(?!\/api).*/, (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ACCESS360 server listening on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Failed to start ACCESS360 server:', err);
  process.exit(1);
});
