import {
  AccessNeed,
  BarrierCategory,
  BarrierSeverity,
  CampusEdge,
  CampusNode,
  FacilityKey,
  JourneyOutcome,
  Language,
  PersonalizedScore,
  Place,
  ScoreBreakdownItem,
  TaskJourney,
} from '../types';
import { ALL_FACILITY_KEYS } from '../data/demoData';
import { translations } from '../i18n/translations';

export const NEED_WEIGHTS: Record<AccessNeed, Partial<Record<FacilityKey, number>>> = {
  wheelchair: {
    entrance: 3,
    ramp: 3,
    lift: 3,
    toilet: 3,
    pathway: 2,
    parking: 2,
  },
  visual: {
    tactilePath: 3,
    brailleSigns: 3,
    audioAnnouncements: 3,
    pathway: 2,
    entrance: 2,
  },
  hearing: {
    visualAlerts: 3,
    hearingLoop: 3,
    signLanguageHelp: 3,
    entrance: 1,
  },
  elderly: {
    ramp: 3,
    lift: 3,
    toilet: 2,
    parking: 2,
    pathway: 2,
    entrance: 2,
  },
  caregiver: {
    parking: 3,
    entrance: 3,
    ramp: 2,
    toilet: 3,
    lift: 2,
    pathway: 2,
  },
};

export function daysSince(isoDate: string): number {
  if (!isoDate) return 0;
  const then = new Date(isoDate).getTime();
  if (Number.isNaN(then)) return 0;
  const now = Date.now();
  return Math.max(0, Math.floor((now - then) / (1000 * 60 * 60 * 24)));
}

export function isStaleDate(isoDate: string, maxDays = 30): boolean {
  if (!isoDate) return false;
  return daysSince(isoDate) > maxDays;
}

export function isPlaceAudited(place: Place): boolean {
  return ALL_FACILITY_KEYS.some(
    (key) => place.facilities[key].status !== 'unknown' || Boolean(place.facilities[key].lastVerified)
  );
}

export function placeNeedsRecheck(place: Place): boolean {
  return ALL_FACILITY_KEYS.some(
    (key) => Boolean(place.facilities[key].lastVerified) && isStaleDate(place.facilities[key].lastVerified)
  );
}

export function computePersonalizedScore(
  place: Place,
  needs: AccessNeed[],
  lang: Language
): PersonalizedScore {
  const t = translations[lang];
  const weights: Partial<Record<FacilityKey, number>> = {};

  if (needs.length === 0) {
    ALL_FACILITY_KEYS.forEach((k) => {
      weights[k] = 1;
    });
  } else {
    needs.forEach((need) => {
      const map = NEED_WEIGHTS[need];
      (Object.keys(map) as FacilityKey[]).forEach((k) => {
        weights[k] = Math.max(weights[k] || 0, map[k] || 1);
      });
    });
  }

  let totalWeight = 0;
  let knownWeight = 0;
  let earnedWeight = 0;
  let availableCount = 0;
  let unavailableCount = 0;
  let unknownCount = 0;
  let staleCount = 0;

  const items: ScoreBreakdownItem[] = [];

  (Object.keys(weights) as FacilityKey[]).forEach((key) => {
    const w = weights[key] || 1;
    const rec = place.facilities[key];
    const stale = Boolean(rec.lastVerified) && isStaleDate(rec.lastVerified);
    totalWeight += w;

    if (stale) staleCount += 1;

    let earned = 0;
    let reason = '';

    if (rec.status === 'available') {
      knownWeight += w;
      earned = stale ? w * 0.8 : w;
      earnedWeight += earned;
      availableCount += 1;
      reason = stale
        ? lang === 'hi'
          ? 'उपलब्ध (30 दिन से पुराना — थोड़ा कम भार)'
          : lang === 'mr'
            ? 'उपलब्ध (30 दिवसांपेक्षा जुने)'
            : 'Available (older than 30 days, slightly discounted)'
        : lang === 'hi'
          ? 'उपलब्ध और हाल ही में सत्यापित'
          : lang === 'mr'
            ? 'उपलब्ध व अलीकडे पडताळलेले'
            : 'Available and recently verified';
    } else if (rec.status === 'unavailable') {
      knownWeight += w;
      earned = 0;
      unavailableCount += 1;
      reason =
        lang === 'hi'
          ? 'उपलब्ध नहीं (0 अंक)'
          : lang === 'mr'
            ? 'उपलब्ध नाही (0 गुण)'
            : 'Not available (0 points)';
    } else {
      unknownCount += 1;
      reason =
        lang === 'hi'
          ? 'अज्ञात — गणना से बाहर रखा गया'
          : lang === 'mr'
            ? 'अज्ञात — मोजणीतून वगळले'
            : 'Unknown — not yet audited';
    }

    items.push({
      facilityKey: key,
      status: rec.status,
      weight: w,
      earned,
      isStale: stale,
      reason,
    });
  });

  if (knownWeight === 0 || knownWeight < totalWeight * 0.35) {
    return {
      score: null,
      availableCount,
      unavailableCount,
      unknownCount,
      staleCount,
      label: 'insufficient',
      explanation:
        knownWeight === 0
          ? lang === 'hi'
            ? 'अभी ऑडिट नहीं हुआ है। बिना ऑडिट डेटा के स्कोर नहीं दिखाया जाता।'
            : lang === 'mr'
              ? 'अद्याप ऑडिट झालेले नाही. ऑडिट डेटाशिवाय स्कोअर दाखवला जात नाही.'
              : 'Not yet audited. ACCESS360 never invents a score without audit data.'
          : lang === 'hi'
            ? `आपकी आवश्यकताओं के लिए पर्याप्त जानकारी नहीं है (${availableCount} उपलब्ध, ${unavailableCount} अनुपलब्ध, ${unknownCount} अज्ञात)।`
            : lang === 'mr'
              ? `तुमच्या गरजांसाठी पुरेशी माहिती नाही (${availableCount} उपलब्ध, ${unavailableCount} नाही, ${unknownCount} अज्ञात).`
              : `Too many relevant items are unknown (${unknownCount} of ${items.length}). Audit more features to calculate a reliable score.`,
      items,
    };
  }

  const score = Math.round((earnedWeight / knownWeight) * 100);
  const label = score >= 80 ? 'good' : score >= 50 ? 'partial' : 'limited';

  const needNames =
    needs.length > 0
      ? needs.map((n) => t.needs[n].label).join(', ')
      : lang === 'hi'
        ? 'सभी 12 सुविधाएं'
        : lang === 'mr'
          ? 'सर्व 12 सुविधा'
          : 'all 12 facilities';

  const explanation =
    lang === 'hi'
      ? `${needNames} के आधार पर ${availableCount} उपलब्ध, ${unavailableCount} अनुपलब्ध, ${unknownCount} अज्ञात (${staleCount} पुनः जांच योग्य)। स्कोर = प्राप्त भार / ज्ञात भार × 100।`
      : lang === 'mr'
        ? `${needNames} नुसार ${availableCount} उपलब्ध, ${unavailableCount} उपलब्ध नाही, ${unknownCount} अज्ञात (${staleCount} जुन्या नोंदी). स्कोअर = मिळालेले गुण / ज्ञात गुण × 100.`
        : `Weighted for ${needNames}: ${availableCount} available, ${unavailableCount} not available, and ${unknownCount} unknown (excluded). ${staleCount > 0 ? `${staleCount} item(s) older than 30 days carry a 20% freshness discount.` : 'All checked records are within 30 days.'}`;

  return {
    score,
    availableCount,
    unavailableCount,
    unknownCount,
    staleCount,
    label,
    explanation,
    items,
  };
}

export interface EvaluatedJourneyStep {
  stepId: string;
  outcome: JourneyOutcome;
  failingFacilities: FacilityKey[];
  unknownFacilities: FacilityKey[];
  staleFacilities: FacilityKey[];
  checkedFacilities: FacilityKey[];
  reasonText: string;
}

export interface EvaluatedJourney {
  overall: JourneyOutcome;
  steps: EvaluatedJourneyStep[];
  summaryText: string;
}

export function evaluateTaskJourney(
  journey: TaskJourney,
  place: Place,
  needs: AccessNeed[],
  lang: Language
): EvaluatedJourney {
  const t = translations[lang];
  const activeNeeds: AccessNeed[] = needs.length > 0 ? needs : ['wheelchair'];

  const evaluatedSteps: EvaluatedJourneyStep[] = journey.steps.map((step) => {
    const reqSet = new Set<FacilityKey>(step.requiredFacilities);
    activeNeeds.forEach((n) => {
      (step.needsRelevance[n] || []).forEach((fk) => reqSet.add(fk));
    });

    const checkedFacilities = Array.from(reqSet);
    const failingFacilities: FacilityKey[] = [];
    const unknownFacilities: FacilityKey[] = [];
    const staleFacilities: FacilityKey[] = [];

    checkedFacilities.forEach((fk) => {
      const rec = place.facilities[fk];
      if (rec.status === 'unavailable') failingFacilities.push(fk);
      else if (rec.status === 'unknown') unknownFacilities.push(fk);
      if (isStaleDate(rec.lastVerified)) staleFacilities.push(fk);
    });

    // Critical mobility blockers return 'no' immediately for wheelchair/elderly
    const hasCriticalMobilityBlock =
      failingFacilities.some((fk) => ['entrance', 'ramp', 'lift', 'pathway'].includes(fk)) &&
      (activeNeeds.includes('wheelchair') || activeNeeds.includes('elderly'));

    let outcome: JourneyOutcome = 'yes';
    let reasonText = t.journey.allClearStep;

    if (hasCriticalMobilityBlock) {
      outcome = 'no';
      reasonText = `${failingFacilities.map((f) => t.facilities[f]).join(', ')} — ${t.statuses.unavailable}.`;
    } else if (failingFacilities.length > 0) {
      outcome = 'with_help';
      reasonText = `${failingFacilities.map((f) => t.facilities[f]).join(', ')} — ${t.statuses.unavailable}. ${step.helpTip[lang]}`;
    } else if (unknownFacilities.length > 0 || staleFacilities.length > 0) {
      outcome = unknownFacilities.length > 0 ? 'unknown' : 'with_help';
      const parts: string[] = [];
      if (unknownFacilities.length > 0) {
        parts.push(`${unknownFacilities.map((f) => t.facilities[f]).join(', ')} (${t.statuses.unknown})`);
      }
      if (staleFacilities.length > 0) {
        parts.push(`${staleFacilities.map((f) => t.facilities[f]).join(', ')} (${t.common.needsRecheck})`);
      }
      reasonText = parts.join(' · ');
    }

    return {
      stepId: step.id,
      outcome,
      failingFacilities,
      unknownFacilities,
      staleFacilities,
      checkedFacilities,
      reasonText,
    };
  });

  let overall: JourneyOutcome = 'yes';
  if (evaluatedSteps.some((s) => s.outcome === 'no')) overall = 'no';
  else if (evaluatedSteps.some((s) => s.outcome === 'with_help')) overall = 'with_help';
  else if (evaluatedSteps.some((s) => s.outcome === 'unknown')) overall = 'unknown';

  const firstIssueIdx = evaluatedSteps.findIndex((s) => s.outcome !== 'yes');
  let summaryText = t.journey.allClearStep;
  if (firstIssueIdx >= 0) {
    const failedStep = journey.steps[firstIssueIdx];
    summaryText = `${failedStep.title[lang]}: ${evaluatedSteps[firstIssueIdx].reasonText}`;
  }

  return { overall, steps: evaluatedSteps, summaryText };
}

export interface RouteResult {
  found: boolean;
  nodeIds: string[];
  edges: CampusEdge[];
  totalDistanceM: number;
  usedStairs: boolean;
  usedLift: boolean;
  blockedLiftEncountered: boolean;
}

export function findCampusRoute(
  nodes: CampusNode[],
  edges: CampusEdge[],
  fromId: string,
  toId: string,
  stepFreeOnly: boolean,
  places: Place[],
  excludeLifts = false
): RouteResult {
  if (fromId === toId) {
    return {
      found: true,
      nodeIds: [fromId],
      edges: [],
      totalDistanceM: 0,
      usedStairs: false,
      usedLift: false,
      blockedLiftEncountered: false,
    };
  }

  const isEdgeAllowed = (edge: CampusEdge): boolean => {
    if (excludeLifts && edge.isLift) return false;
    if (stepFreeOnly) {
      if (edge.hasStairs) return false;
      if (edge.isLift && edge.linkedPlaceId && edge.linkedFacility) {
        const place = places.find((p) => p.id === edge.linkedPlaceId);
        if (place && place.facilities[edge.linkedFacility].status !== 'available') {
          return false;
        }
      }
    }
    return true;
  };

  // Build undirected adjacency list
  const adj: Record<string, Array<{ to: string; edge: CampusEdge }>> = {};
  nodes.forEach((n) => {
    adj[n.id] = [];
  });
  edges.forEach((edge) => {
    if (!isEdgeAllowed(edge)) return;
    adj[edge.from]?.push({ to: edge.to, edge });
    adj[edge.to]?.push({ to: edge.from, edge });
  });

  // Dijkstra shortest distance
  const dist: Record<string, number> = {};
  const prev: Record<string, { nodeId: string; edge: CampusEdge } | null> = {};
  const unvisited = new Set(nodes.map((n) => n.id));
  nodes.forEach((n) => {
    dist[n.id] = Infinity;
    prev[n.id] = null;
  });
  dist[fromId] = 0;

  while (unvisited.size > 0) {
    let curr: string | null = null;
    let best = Infinity;
    unvisited.forEach((id) => {
      if (dist[id] < best) {
        best = dist[id];
        curr = id;
      }
    });
    if (!curr || best === Infinity) break;
    if (curr === toId) break;
    unvisited.delete(curr);

    (adj[curr] || []).forEach(({ to, edge }) => {
      if (!unvisited.has(to)) return;
      const alt = dist[curr!] + edge.distanceM;
      if (alt < dist[to]) {
        dist[to] = alt;
        prev[to] = { nodeId: curr!, edge };
      }
    });
  }

  if (!Number.isFinite(dist[toId])) {
    const blockedLift = edges.some((edge) => {
      if (!edge.isLift || !edge.linkedPlaceId || !edge.linkedFacility) return false;
      const place = places.find((p) => p.id === edge.linkedPlaceId);
      return place?.facilities[edge.linkedFacility].status !== 'available';
    });
    return {
      found: false,
      nodeIds: [],
      edges: [],
      totalDistanceM: 0,
      usedStairs: false,
      usedLift: false,
      blockedLiftEncountered: blockedLift,
    };
  }

  const nodeIds: string[] = [];
  const usedEdges: CampusEdge[] = [];
  let cursor: string | null = toId;
  while (cursor) {
    nodeIds.unshift(cursor);
    const p: { nodeId: string; edge: CampusEdge } | null = prev[cursor];
    if (p) {
      usedEdges.unshift(p.edge);
      cursor = p.nodeId;
    } else {
      cursor = null;
    }
  }

  return {
    found: true,
    nodeIds,
    edges: usedEdges,
    totalDistanceM: Math.round(dist[toId]),
    usedStairs: usedEdges.some((e) => e.hasStairs),
    usedLift: usedEdges.some((e) => e.isLift),
    blockedLiftEncountered: false,
  };
}

export function categoryToFacility(category: BarrierCategory): FacilityKey | undefined {
  switch (category) {
    case 'broken_lift':
      return 'lift';
    case 'blocked_ramp':
    case 'steep_ramp':
    case 'stairs_no_alt':
      return 'ramp';
    case 'no_tactile':
      return 'tactilePath';
    case 'toilet_issue':
      return 'toilet';
    case 'broken_pathway':
    case 'narrow_pathway':
    case 'uneven_path':
      return 'pathway';
    case 'missing_signage':
      return 'brailleSigns';
    case 'parking_blocked':
      return 'parking';
    case 'lighting_issue':
      return 'visualAlerts';
    default:
      return undefined;
  }
}

export function suggestBarrierFromText(text: string): {
  category: BarrierCategory;
  severity: BarrierSeverity;
} {
  const lower = text.toLowerCase();
  if (/(lift|elevator|लिफ्ट)/.test(lower)) {
    return { category: 'broken_lift', severity: 'high' };
  }
  if (/(stairs|staircase|step|no alternative|सीढ़ि|पायऱ्या)/.test(lower)) {
    return { category: 'stairs_no_alt', severity: 'high' };
  }
  if (/(steep|slope|tilt|ढलान|उतार)/.test(lower)) {
    return { category: 'steep_ramp', severity: 'high' };
  }
  if (/(ramp|block|रैंप|रॅम्प)/.test(lower)) {
    return { category: 'blocked_ramp', severity: 'high' };
  }
  if (/(narrow|squeeze|width|संकर|अरुंद)/.test(lower)) {
    return { category: 'narrow_pathway', severity: 'medium' };
  }
  if (/(uneven|bumpy|pothole|loose|ऊबड़|असमतल|खराब)/.test(lower)) {
    return { category: 'uneven_path', severity: 'medium' };
  }
  if (/(toilet|washroom|restroom|bathroom|शौचालय|स्वच्छतागृह)/.test(lower)) {
    return { category: 'toilet_issue', severity: 'medium' };
  }
  if (/(tactile|blind|strip|टैक्टाइल|टॅक्टाइल)/.test(lower)) {
    return { category: 'no_tactile', severity: 'medium' };
  }
  if (/(braille|sign|board|ब्रेल|फलक|साइन)/.test(lower)) {
    return { category: 'missing_signage', severity: 'low' };
  }
  if (/(park|car|bike|पार्किंग)/.test(lower)) {
    return { category: 'parking_blocked', severity: 'medium' };
  }
  if (/(light|dark|alert|रोशनी|प्रकाश)/.test(lower)) {
    return { category: 'lighting_issue', severity: 'medium' };
  }
  if (/(path|footpath|paver|crack|रास्ता|रस्ता)/.test(lower)) {
    return { category: 'uneven_path', severity: 'medium' };
  }
  return { category: 'other', severity: 'medium' };
}
