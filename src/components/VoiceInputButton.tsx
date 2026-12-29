import React, { useRef, useState } from 'react';
import { Mic, MicOff } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../i18n/translations';

interface VoiceInputButtonProps {
  lang: Language;
  onResult: (transcript: string) => void;
  className?: string;
}

const SPEECH_LOCALE: Record<Language, string> = {
  en: 'en-IN',
  hi: 'hi-IN',
  mr: 'mr-IN',
};

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((e: { results: ArrayLike<{ 0: { transcript: string } }> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}

function getSpeechConstructor(): (new () => SpeechRecognitionInstance) | null {
  const w = window as unknown as {
    SpeechRecognition?: new () => SpeechRecognitionInstance;
    webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
  };
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

export const VoiceInputButton: React.FC<VoiceInputButtonProps> = ({
  lang,
  onResult,
  className = '',
}) => {
  const t = translations[lang];
  const [listening, setListening] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const recRef = useRef<SpeechRecognitionInstance | null>(null);

  const handleToggle = () => {
    setFeedback(null);
    if (listening && recRef.current) {
      recRef.current.stop();
      setListening(false);
      return;
    }

    const SpeechRec = getSpeechConstructor();
    if (!SpeechRec) {
      setFeedback(t.common.voiceNotSupported);
      return;
    }

    try {
      const rec = new SpeechRec();
      rec.lang = SPEECH_LOCALE[lang];
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      rec.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript || '';
        if (transcript) onResult(transcript);
      };
      rec.onerror = () => {
        setFeedback(t.common.voiceNotSupported);
        setListening(false);
      };
      rec.onend = () => {
        setListening(false);
      };
      recRef.current = rec;
      setListening(true);
      rec.start();
    } catch {
      setFeedback(t.common.voiceNotSupported);
      setListening(false);
    }
  };

  return (
    <div className="inline-flex flex-col items-start gap-1">
      <button
        type="button"
        onClick={handleToggle}
        aria-pressed={listening}
        aria-label={listening ? t.common.listening : t.common.voiceInput}
        className={`inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
          listening
            ? 'bg-red-600 text-white border-red-600'
            : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
        } ${className}`}
      >
        {listening ? <MicOff className="w-4 h-4" aria-hidden="true" /> : <Mic className="w-4 h-4" aria-hidden="true" />}
        <span>{listening ? t.common.listening : t.common.voiceInput}</span>
      </button>
      {feedback && (
        <span role="status" className="text-xs text-amber-700 dark:text-amber-400">
          {feedback}
        </span>
      )}
    </div>
  );
};
