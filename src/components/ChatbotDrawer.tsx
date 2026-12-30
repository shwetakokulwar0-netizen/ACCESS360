import React, { useEffect, useRef, useState } from 'react';
import { MessageSquare, Send, X } from 'lucide-react';
import {
  AccessNeed,
  BarrierReport,
  ChatMessage,
  Language,
  Place,
} from '../types';
import { translations } from '../i18n/translations';
import { answerChatQuery } from '../services/chatConnector';
import { VoiceInputButton } from './VoiceInputButton';

interface ChatbotDrawerProps {
  open: boolean;
  lang: Language;
  places: Place[];
  reports: BarrierReport[];
  needs: AccessNeed[];
  onClose: () => void;
  onAction: (action: NonNullable<ChatMessage['action']>) => void;
}

export const ChatbotDrawer: React.FC<ChatbotDrawerProps> = ({
  open,
  lang,
  places,
  reports,
  needs,
  onClose,
  onAction,
}) => {
  const t = translations[lang];
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: t.chat.welcome,
      timestamp: new Date().toISOString(),
      sourceNote: t.common.demoAnalysis,
    },
  ]);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMessages((prev) =>
      prev.length === 1 && prev[0].id === 'welcome'
        ? [{ ...prev[0], text: t.chat.welcome, sourceNote: t.common.demoAnalysis }]
        : prev
    );
  }, [lang, t.chat.welcome, t.common.demoAnalysis]);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  if (!open) return null;

  const sendText = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || sending) return;
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setSending(true);

    try {
      const reply = await answerChatQuery(
        trimmed,
        { lang, places, reports, needs },
        { endpointUrl: '/api/ai/chat' }
      );
      setMessages((prev) => [...prev, reply]);
    } finally {
      setSending(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendText(input);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/40 backdrop-blur-[2px] no-print"
      role="dialog"
      aria-modal="true"
      aria-label={t.chat.title}
    >
      <div className="w-full max-w-md bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-50 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
              <span>{t.chat.title}</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{t.chat.demoModeNote}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Quick prompts */}
        <div className="p-3 border-b border-slate-100 dark:border-slate-800 flex flex-wrap gap-1.5">
          {[t.chat.quickQ1, t.chat.quickQ2, t.chat.quickQ3, t.chat.quickQ4].map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => sendText(q)}
              className="text-left text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3" aria-live="polite">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed space-y-2 ${
                  m.sender === 'user'
                    ? 'bg-teal-700 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100'
                }`}
              >
                <p>{m.text}</p>
                {m.action && (
                  <button
                    type="button"
                    onClick={() => {
                      onAction(m.action!);
                      onClose();
                    }}
                    className="inline-block text-xs font-semibold underline text-teal-800 dark:text-teal-300"
                  >
                    {m.action.label}
                  </button>
                )}
              </div>
              {m.sourceNote && (
                <span className="text-[11px] text-slate-400 mt-1 px-1">{m.sourceNote}</span>
              )}
            </div>
          ))}
          <div ref={endRef} />
          {sending && (
            <div className="flex items-start">
              <div className="rounded-2xl px-4 py-2.5 text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                {t.common.loading}
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="p-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <VoiceInputButton lang={lang} onResult={(spoken) => sendText(spoken)} />
            <span className="text-[11px] text-slate-400 text-right">{t.chat.connectorNote}</span>
          </div>
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.chat.placeholder}
              aria-label={t.chat.placeholder}
              className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100"
            />
            <button
              type="submit"
              disabled={sending}
              aria-label={t.chat.send}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-teal-700 hover:bg-teal-800 text-white shrink-0 disabled:opacity-50"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
