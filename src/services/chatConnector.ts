import { AccessNeed, BarrierReport, ChatMessage, Language, Place } from '../types';
import { translations } from '../i18n/translations';
import {
  computePersonalizedScore,
  isPlaceAudited,
  placeNeedsRecheck,
} from './accessService';

export interface ChatConnectorConfig {
  endpointUrl?: string; // Optional backend connector (FastAPI / Gemini server route)
}

/**
 * Data-grounded local chatbot that works with ZERO API keys.
 * Strictly answers from app data (places, audit status, live reports).
 * Never invents details for unaudited Nanded places — explicitly says "I don't know".
 */
export async function answerChatQuery(
  rawQuery: string,
  context: {
    lang: Language;
    places: Place[];
    reports: BarrierReport[];
    needs: AccessNeed[];
  },
  config: ChatConnectorConfig = {}
): Promise<ChatMessage> {
  const { lang, places, reports, needs } = context;
  const t = translations[lang];
  const nowIso = new Date().toISOString();

  if (config.endpointUrl) {
    try {
      const res = await fetch(config.endpointUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: rawQuery, lang, places, reports, needs }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          available?: boolean;
          answer?: string;
          sourceNote?: string;
        };
        if (data.available !== false && typeof data.answer === 'string' && data.answer.trim()) {
          return {
            id: `bot-${Date.now()}`,
            sender: 'bot',
            text: data.answer.trim(),
            timestamp: nowIso,
            sourceNote: data.sourceNote || 'Server AI connector',
          };
        }
      }
    } catch {
      // Fall through cleanly to local app-data matching
    }
  }

  const q = rawQuery.toLowerCase().trim();

  const findMentionedPlace = (): Place | undefined => {
    // Direct match on place name tokens or code
    const direct = places.find(
      (p) =>
        q.includes(p.code.toLowerCase()) ||
        q.includes(p.name.en.toLowerCase()) ||
        q.includes(p.name[lang].toLowerCase())
    );
    if (direct) return direct;

    const keywordMap: Array<{ id: string; terms: string[] }> = [
      { id: 'place-demo-campus', terms: ['demo campus', 'demo college', 'डेमो कैंपस', 'डेमो कॅम्पस', 'admission'] },
      { id: 'place-nanded-railway', terms: ['railway', 'train station', 'nanded station', 'रेलवे', 'रेल्वे'] },
      { id: 'place-nanded-airport', terms: ['airport', 'flight', 'हवाई अड्डा', 'विमानतळ'] },
      { id: 'place-nanded-bus', terms: ['bus stand', 'msrtc', 'बस स्टैंड', 'बस स्थानक'] },
      { id: 'place-gramin-campus', terms: ['gramin', 'ग्रामीण'] },
      { id: 'place-sggs', terms: ['sggs', 'gobind singhji', 'singhji'] },
      { id: 'place-mgm-coe', terms: ['mgm', 'एमजीएम'] },
      { id: 'place-nes-science', terms: ['n.e.s', 'nes science', 'science college'] },
      { id: 'place-peoples-college', terms: ["people's", 'peoples college', 'पीपल्स'] },
      { id: 'place-nsb-college', terms: ['netaji', 'nsb', 'subhashchandra', 'vazirabad'] },
      { id: 'place-oxford-school', terms: ['oxford', 'ऑक्सफोर्ड', 'ऑक्सफर्ड'] },
      { id: 'place-wellington-school', terms: ['wellington', 'वेलिंगटन', 'वेलिंग्टन'] },
      { id: 'place-godavari-school', terms: ['godavari', 'गोदावरी'] },
      { id: 'place-hazur-sahib', terms: ['takhat', 'sachkhand', 'hazur sahib', 'गुरुद्वारा', 'हज़ूर साहिब', 'हजूर साहिब'] },
      { id: 'place-nagina-ghat', terms: ['nagina', 'नगीना'] },
      { id: 'place-kaleshwar-mandir', terms: ['kaleshwar', 'mandir', 'कालेश्वर', 'मंदिर'] },
      { id: 'place-dmart-taroda', terms: ['dmart taroda', 'taroda', 'तरोडा'] },
      { id: 'place-dmart-vasarni', terms: ['dmart vasarni', 'vasarni', 'वासरणी'] },
      { id: 'place-nanded-square-mall', terms: ['square mall', 'nanded square', 'mall', 'मॉल'] },
      { id: 'place-gmc-hospital', terms: ['shankarrao', 'gmc', 'medical college', 'gov hospital', 'अस्पताल', 'रुग्णालय'] },
      { id: 'place-womens-hospital', terms: ["women's hospital", 'womens hospital', 'महिला अस्पताल', 'महिला रुग्णालय'] },
      { id: 'place-collector-office', terms: ['collector', 'जिलाधिकारी', 'जिल्हाधिकारी'] },
    ];
    for (const entry of keywordMap) {
      if (entry.terms.some((term) => q.includes(term))) {
        return places.find((p) => p.id === entry.id);
      }
    }
    return undefined;
  };

  // 1. Report help intent
  if (/(report|broken|file|complaint|रिपोर्ट|बाधा|तक्रार|अडथळा)/.test(q) && !findMentionedPlace()) {
    const text =
      lang === 'hi'
        ? 'आप "रिपोर्ट" टैब से बाधा रिपोर्ट कर सकते हैं। फ़ोटो अपलोड करके चेहरे और नंबर प्लेट ब्लर करें। 3 पुष्टि के बाद पासपोर्ट तुरंत अपडेट होता है।'
        : lang === 'mr'
          ? 'तुम्ही "तक्रार" टॅबमधून अडथळ्याची नोंद करू शकता. फोटोवर चेहरे व नंबर प्लेट ब्लर करता येतात. 3 पुष्टीनंतर पासपोर्ट लगेच अपडेट होतो.'
          : 'Open the Report tab to submit a barrier with a camera photo or upload, privacy blur tool (to hide faces and plates), and voice or text description. After 3 community Yes confirmations, the linked passport updates automatically.';
    return {
      id: `bot-${Date.now()}`,
      sender: 'bot',
      text,
      timestamp: nowIso,
      sourceNote: t.common.demoAnalysis,
      action: { type: 'open_report', label: t.chat.openReportAction },
    };
  }

  // 2. Ramp check intent
  if (/(ramp check|slope|tilt|1:12|degree|ढलान|उतार|रैंप जांच|रॅम्प तपासणी)/.test(q) && !findMentionedPlace()) {
    const text =
      lang === 'hi'
        ? 'रैंप जांच टूल से आप फोन सेंसर या ऊंचाई/लंबाई डालकर 1:12 ढलान (~4.8°) का अनुमान लगा सकते हैं। केवल अनुमान।'
        : lang === 'mr'
          ? 'रॅम्प तपासणी साधनाने तुम्ही फोन सेन्सर किंवा उंची व लांबी वापरून 1:12 उताराचा (~4.8°) अंदाज घेऊ शकता.'
          : 'Use Ramp Check to compare a ramp against the 1:12 guideline (~4.8°) using your phone tilt sensor (requires HTTPS) or manual rise and length inputs. Results are estimates only.';
    return {
      id: `bot-${Date.now()}`,
      sender: 'bot',
      text,
      timestamp: nowIso,
      sourceNote: t.common.demoAnalysis,
      action: { type: 'open_ramp', label: t.chat.openRampAction },
    };
  }

  // 3. Re-check / stale places
  if (/(re-check|recheck|old|stale|outdated|पुनः जांच|पुरान|पुनर्तपासणी|जुन)/.test(q)) {
    const stalePlaces = places.filter(placeNeedsRecheck);
    if (stalePlaces.length === 0) {
      return {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text:
          lang === 'hi'
            ? 'किसी भी ऑडिट किए गए स्थान का डेटा 30 दिन से पुराना नहीं है।'
            : lang === 'mr'
              ? 'कोणत्याही ऑडिट केलेल्या ठिकाणाची माहिती 30 दिवसांपेक्षा जुनी नाही.'
              : 'No audited place currently has data older than 30 days.',
        timestamp: nowIso,
        sourceNote: t.demoBadge,
      };
    }
    const list = stalePlaces.map((p) => p.name[lang]).join(', ');
    return {
      id: `bot-${Date.now()}`,
      sender: 'bot',
      text:
        lang === 'hi'
          ? `पुनः जांच आवश्यक स्थान: ${list}।`
          : lang === 'mr'
            ? `पुनर्तपासणी आवश्यक ठिकाणे: ${list}.`
            : `These audited place(s) have records older than 30 days and are marked "Needs re-check": ${list}.`,
      timestamp: nowIso,
      sourceNote: t.demoBadge,
      action: {
        type: 'open_passport',
        label: `${t.chat.openPassportAction}: ${stalePlaces[0].name[lang]}`,
        placeId: stalePlaces[0].id,
      },
    };
  }

  // 4. Specific place lookup
  const place = findMentionedPlace();
  if (place) {
    if (!isPlaceAudited(place)) {
      const msg =
        lang === 'hi'
          ? `मुझे अभी पता नहीं है — ${place.name.hi} का अभी ऑडिट नहीं हुआ है। ACCESS360 बिना ऑडिट के कोई जानकारी नहीं गढ़ता। आप पासपोर्ट खोलकर पहला ऑडिट कर सकते हैं।`
          : lang === 'mr'
            ? `मला माहित नाही — ${place.name.mr} चे अद्याप ऑडिट झालेले नाही. तुम्ही पासपोर्ट उघडून पहिले ऑडिट करू शकता.`
            : `I don't know yet — ${place.name.en} has not yet been audited. ACCESS360 never invents accessibility details, scores, or timings for real places. Open its passport to add the first audit or photo.`;
      return {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: msg,
        timestamp: nowIso,
        sourceNote: place.code,
        action: { type: 'open_passport', label: t.chat.openPassportAction, placeId: place.id },
      };
    }

    if (/(lift|elevator|लिफ्ट)/.test(q)) {
      const liftStatus = place.facilities.lift.status;
      if (liftStatus === 'unknown') {
        return {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: `${place.name[lang]}: ${t.chat.dontKnow}`,
          timestamp: nowIso,
          sourceNote: place.isDemoPlace ? t.demoBadge : place.code,
          action: { type: 'open_passport', label: t.chat.openPassportAction, placeId: place.id },
        };
      }
      const statusLabel = t.statuses[liftStatus];
      return {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: `${place.name[lang]} — ${t.facilities.lift}: ${statusLabel}${place.facilities.lift.lastVerified ? ` (${t.common.lastVerified}: ${place.facilities.lift.lastVerified})` : ''}.`,
        timestamp: nowIso,
        sourceNote: place.isDemoPlace ? `${t.demoBadge} · ${place.code}` : place.code,
        action: { type: 'open_passport', label: t.chat.openPassportAction, placeId: place.id },
      };
    }

    const scoreInfo = computePersonalizedScore(
      place,
      /(wheelchair|व्हीलचेयर|व्हीलचेअर)/.test(q) ? ['wheelchair'] : needs,
      lang
    );
    const activeIssues = reports.filter(
      (r) => r.placeId === place.id && (r.status === 'verified' || r.status === 'sent')
    );

    const summary = `${place.name[lang]}: ${t.facilities.entrance} (${t.statuses[place.facilities.entrance.status]}), ${t.facilities.ramp} (${t.statuses[place.facilities.ramp.status]}), ${t.facilities.lift} (${t.statuses[place.facilities.lift.status]}), ${t.facilities.toilet} (${t.statuses[place.facilities.toilet.status]}). ${t.passport.scoreTitle}: ${scoreInfo.score !== null ? `${scoreInfo.score}/100` : t.explore.scoreInsufficient}. ${activeIssues.length > 0 ? `${activeIssues.length} active verified barrier report(s).` : ''}`;

    return {
      id: `bot-${Date.now()}`,
      sender: 'bot',
      text: summary,
      timestamp: nowIso,
      sourceNote: place.isDemoPlace ? `${t.demoBadge} · ${place.code}` : place.code,
      action: { type: 'open_passport', label: t.chat.openPassportAction, placeId: place.id },
    };
  }

  return {
    id: `bot-${Date.now()}`,
    sender: 'bot',
    text: t.chat.dontKnow,
    timestamp: nowIso,
    sourceNote: t.common.demoAnalysis,
    action: { type: 'open_report', label: t.chat.openReportAction },
  };
}
