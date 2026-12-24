import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Sparkles, Send, X, Loader2, Cloud, Copy, Check, Mic, Square } from 'lucide-react';
import { useERP } from '../context/ERPContext';

const COPY = {
  ar: {
    title: 'المساعد الذكي',
    subtitle: 'متصل مباشرة ببيانات Google Sheets',
    welcome:
      'أهلاً بك! أنا مساعدك الذكي لنظام COOP CA AÏDA DE MAN. اسألني كتابةً أو بالصوت عن أي وسيط، رقم هاتف، مخزون، شحنة، أو صافي أرباح.',
    placeholder: 'اسأل عن أي معلومة في النظام...',
    needConnect: 'اربط قاعدة بيانات Google Sheets أولاً (بإدخال كلمة السر) لتفعيل المساعد الذكي.',
    connectBtn: 'ربط الآن',
    errorPrefix: 'تعذر الحصول على إجابة: ',
    copy: 'نسخ',
    copied: 'تم النسخ',
    startVoice: 'تحدث بالصوت',
    stopVoice: 'إيقاف التسجيل',
    listening: 'جارٍ الاستماع... اضغط إيقاف عند الانتهاء',
    voiceUnsupported: 'المتصفح الحالي لا يدعم الكتابة الصوتية (يفضّل Chrome أو Edge).',
    voiceDenied: 'تم رفض إذن الميكروفون. فعّل صلاحية الميكروفون للمتصفح ثم أعد المحاولة.',
    suggestions: ['ما هو المخزون الحالي؟', 'كم صافي أرباح الموسم؟', 'من هم الوسطاء المسجلون؟'],
  },
  fr: {
    title: 'Assistant IA',
    subtitle: 'Connecté en direct à Google Sheets',
    welcome:
      'Bonjour ! Je suis votre assistant intelligent COOP CA AÏDA DE MAN. Posez-moi une question par écrit ou à la voix sur vos pisteurs, numéros, stock, expéditions ou bénéfices.',
    placeholder: 'Posez une question sur vos données...',
    needConnect: 'Connectez d’abord Google Sheets pour activer l’assistant IA.',
    connectBtn: 'Connecter',
    errorPrefix: 'Erreur : ',
    copy: 'Copier',
    copied: 'Copié',
    startVoice: 'Dicter',
    stopVoice: 'Arrêter',
    listening: 'Écoute en cours... cliquez sur Arrêter pour finir',
    voiceUnsupported: 'Votre navigateur ne prend pas en charge la dictée vocale (utilisez Chrome ou Edge).',
    voiceDenied: 'Permission du microphone refusée.',
    suggestions: ['Quel est le stock actuel ?', 'Quel est le bénéfice net ?', 'Liste des pisteurs'],
  },
  en: {
    title: 'AI Assistant',
    subtitle: 'Live access to your Google Sheets data',
    welcome:
      'Welcome! I am your COOP CA AÏDA DE MAN intelligent assistant. Ask me by text or voice about any pisteur, phone number, stock level, shipment, or season profit.',
    placeholder: 'Ask anything about your data...',
    needConnect: 'Connect Google Sheets first to activate the AI Assistant.',
    connectBtn: 'Connect Now',
    errorPrefix: 'Could not get an answer: ',
    copy: 'Copy',
    copied: 'Copied',
    startVoice: 'Voice input',
    stopVoice: 'Stop recording',
    listening: 'Listening... click Stop when finished',
    voiceUnsupported: 'Voice input is not supported in this browser (use Chrome or Edge).',
    voiceDenied: 'Microphone permission was denied.',
    suggestions: ['What is the current stock?', 'What is the season net profit?', 'List all pisteurs'],
  },
};

const SPEECH_LANG_MAP = {
  ar: 'ar-SA',
  fr: 'fr-FR',
  en: 'en-US',
};

function mergeUniqueText(base, chunk) {
  const a = (base || '').trim();
  const b = (chunk || '').trim();
  if (!b) return a;
  if (!a) return b;
  if (b.startsWith(a)) return b;
  if (a.endsWith(b)) return a;

  const aWords = a.split(/\s+/);
  const bWords = b.split(/\s+/);
  const maxOverlap = Math.min(aWords.length, bWords.length);
  for (let len = maxOverlap; len > 0; len--) {
    const aTail = aWords.slice(-len).join(' ');
    const bHead = bWords.slice(0, len).join(' ');
    if (aTail === bHead) {
      return [...aWords, ...bWords.slice(len)].join(' ');
    }
  }
  return `${a} ${b}`;
}

export default function AIChatWidget() {
  const { lang, askAI, syncStatus, setShowCloudModal } = useERP();
  const c = COPY[lang] || COPY.ar;
  const isRtl = lang === 'ar';

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([]);
  const [copiedId, setCopiedId] = useState(null);
  const [isListening, setIsListening] = useState(false);
  const [voiceError, setVoiceError] = useState('');

  const endRef = useRef(null);
  const textareaRef = useRef(null);
  const recognitionRef = useRef(null);
  const shouldListenRef = useRef(false);
  const prefixTextRef = useRef('');
  const finalTranscriptRef = useRef('');

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 128)}px`;
    el.scrollTop = el.scrollHeight;
  }, [input, open]);

  useEffect(() => {
    if (open && endRef.current) {
      endRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open, loading]);

  const stopVoiceRecording = useCallback(() => {
    shouldListenRef.current = false;
    setIsListening(false);
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore if already stopped
      }
      recognitionRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      stopVoiceRecording();
    };
  }, [stopVoiceRecording]);

  const startVoiceRecording = () => {
    setVoiceError('');
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setVoiceError(c.voiceUnsupported);
      return;
    }

    prefixTextRef.current = input.trim();
    finalTranscriptRef.current = '';
    shouldListenRef.current = true;
    setIsListening(true);

    const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '');

    const launchRecognition = () => {
      if (!shouldListenRef.current) return;

      const recognition = new SpeechRecognition();
      // On mobile Chrome/Safari, continuous=true causes duplicated cumulative transcripts;
      // using continuous=false with seamless auto-restart in onend avoids all duplication.
      recognition.continuous = !isMobile;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;
      recognition.lang = SPEECH_LANG_MAP[lang] || 'ar-SA';

      let sessionFinal = '';
      let lastInterim = '';

      recognition.onresult = (event) => {
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = (event.results[i][0]?.transcript || '').trim();
          if (!transcript) continue;
          if (event.results[i].isFinal) {
            sessionFinal = mergeUniqueText(sessionFinal, transcript);
          } else {
            interim = mergeUniqueText(interim, transcript);
          }
        }
        lastInterim = interim;
        const committed = mergeUniqueText(finalTranscriptRef.current, sessionFinal);
        const live = mergeUniqueText(committed, interim);
        const combined = [prefixTextRef.current, live].filter(Boolean).join(' ').trim();
        setInput(combined);
      };

      recognition.onerror = (event) => {
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setVoiceError(c.voiceDenied);
          stopVoiceRecording();
        }
      };

      recognition.onend = () => {
        const finalized = sessionFinal.trim() || (isMobile ? lastInterim.trim() : '');
        if (finalized) {
          finalTranscriptRef.current = mergeUniqueText(finalTranscriptRef.current, finalized);
          const combined = [prefixTextRef.current, finalTranscriptRef.current].filter(Boolean).join(' ').trim();
          setInput(combined);
        }
        if (shouldListenRef.current) {
          setTimeout(() => {
            if (!shouldListenRef.current) return;
            try {
              launchRecognition();
            } catch {
              stopVoiceRecording();
            }
          }, isMobile ? 120 : 0);
        } else {
          setIsListening(false);
          recognitionRef.current = null;
        }
      };

      recognitionRef.current = recognition;
      try {
        recognition.start();
      } catch {
        stopVoiceRecording();
      }
    };

    launchRecognition();
  };

  const toggleVoice = () => {
    if (isListening) {
      stopVoiceRecording();
    } else {
      startVoiceRecording();
    }
  };

  const handleCopy = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        document.execCommand('copy');
      } catch {
        // ignore
      }
      document.body.removeChild(textarea);
    }
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 2000);
  };

  const sendQuestion = async (rawText) => {
    if (isListening) {
      stopVoiceRecording();
    }
    const question = (rawText !== undefined ? rawText : input).trim();
    if (!question || loading) return;

    setInput('');
    setVoiceError('');
    setMessages((prev) => [...prev, { id: Date.now(), role: 'user', text: question }]);

    if (syncStatus === 'unconfigured') {
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, role: 'system', text: c.needConnect },
      ]);
      return;
    }

    setLoading(true);
    try {
      const answer = await askAI(question);
      setMessages((prev) => [...prev, { id: Date.now() + 1, role: 'assistant', text: answer }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: 'error',
          text:
            err.message === 'CLOUD_NOT_CONFIGURED'
              ? c.needConnect
              : `${c.errorPrefix}${err.message}`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="print:hidden">
      {/* Architectural Floating Trigger */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={c.title}
          className={`fixed bottom-5 z-40 h-10 inline-flex items-center gap-2 px-4 rounded-xl bg-[#143326] hover:bg-[#0E241B] dark:bg-[#9E7D45] dark:hover:bg-[#7F6334] text-white font-semibold text-xs shadow-lg border border-white/10 transition cursor-pointer ${
            isRtl ? 'left-5' : 'right-5'
          }`}
        >
          <Sparkles className="w-4 h-4 text-[#E6CFA3] dark:text-white" strokeWidth={1.75} />
          <span className="hidden sm:inline">{c.title}</span>
        </button>
      )}

      {/* Architectural Chat Drawer */}
      {open && (
        <div
          className={`fixed bottom-4 z-50 w-[calc(100vw-2rem)] sm:w-96 h-[72vh] max-h-[560px] flex flex-col bg-white dark:bg-[#111B17] rounded-xl shadow-2xl border border-[#E6E2DA] dark:border-[#1F2E28] overflow-hidden ${
            isRtl ? 'left-4' : 'right-4'
          }`}
        >
          {/* Header */}
          <div className="px-4 py-3 bg-[#143326] dark:bg-[#0E1714] border-b border-white/10 dark:border-[#1F2E28] flex items-center justify-between text-white shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <Sparkles className="w-4 h-4 text-[#C6A46C] shrink-0" strokeWidth={1.75} />
              <div className="min-w-0 leading-tight">
                <h3 className="text-sm font-bold truncate">{c.title}</h3>
                <p className="text-[10px] text-white/65 truncate">{c.subtitle}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                stopVoiceRecording();
                setOpen(false);
              }}
              className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4" strokeWidth={1.75} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F7F6F2] dark:bg-[#0B1210]">
            <div className="bg-white dark:bg-[#111B17] border border-[#E6E2DA] dark:border-[#1F2E28] rounded-lg p-3 text-xs leading-relaxed text-[#5B6660] dark:text-[#A4B2AA]">
              {c.welcome}
            </div>

            {syncStatus === 'unconfigured' && (
              <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/40 rounded-lg p-3 space-y-2 text-xs text-amber-900 dark:text-amber-200">
                <p>{c.needConnect}</p>
                <button
                  type="button"
                  onClick={() => {
                    stopVoiceRecording();
                    setOpen(false);
                    setShowCloudModal(true);
                  }}
                  className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-[#143326] text-white font-semibold text-[11px] cursor-pointer"
                >
                  <Cloud className="w-3.5 h-3.5" />
                  {c.connectBtn}
                </button>
              </div>
            )}

            {messages.length === 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {c.suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => sendQuestion(s)}
                    className="text-[11px] font-medium px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#111B17] border border-[#E6E2DA] dark:border-[#1F2E28] text-[#143326] dark:text-[#C6A46C] hover:border-[#9E7D45] transition cursor-pointer"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-lg px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                    m.role === 'user'
                      ? 'bg-[#143326] dark:bg-[#9E7D45] text-white font-medium'
                      : m.role === 'error' || m.role === 'system'
                      ? 'bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800/40'
                      : 'bg-white dark:bg-[#111B17] text-[#18221D] dark:text-[#ECEFED] border border-[#E6E2DA] dark:border-[#1F2E28]'
                  }`}
                >
                  {m.text}
                </div>

                {m.role === 'assistant' && (
                  <button
                    type="button"
                    onClick={() => handleCopy(m.id, m.text)}
                    className="mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold text-[#7A847E] dark:text-[#7E8D85] hover:text-[#143326] dark:hover:text-[#C6A46C] hover:bg-[#EFECE4] dark:hover:bg-[#172520] transition cursor-pointer"
                  >
                    {copiedId === m.id ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-700 dark:text-emerald-400" />
                        <span className="text-emerald-700 dark:text-emerald-400">{c.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" strokeWidth={1.75} />
                        <span>{c.copy}</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 bg-white dark:bg-[#111B17] border border-[#E6E2DA] dark:border-[#1F2E28] rounded-lg px-3.5 py-2.5 text-xs text-[#7A847E]">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#9E7D45]" />
                  <span>...</span>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {(isListening || voiceError) && (
            <div
              className={`px-3.5 py-1.5 text-[11px] font-semibold flex items-center gap-2 border-t shrink-0 ${
                voiceError
                  ? 'bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800/40'
                  : 'bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800/40'
              }`}
            >
              {isListening && (
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600" />
                </span>
              )}
              <span className="truncate">{voiceError || c.listening}</span>
            </div>
          )}

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendQuestion();
            }}
            className="p-2.5 bg-white dark:bg-[#111B17] border-t border-[#E6E2DA] dark:border-[#1F2E28] flex items-end gap-2 shrink-0"
          >
            <button
              type="button"
              onClick={toggleVoice}
              title={isListening ? c.stopVoice : c.startVoice}
              aria-label={isListening ? c.stopVoice : c.startVoice}
              className={`w-9 h-9 rounded-lg border transition cursor-pointer shrink-0 flex items-center justify-center ${
                isListening
                  ? 'bg-red-600 hover:bg-red-700 text-white border-red-600 animate-pulse'
                  : 'bg-[#F7F6F2] dark:bg-[#0D1613] hover:bg-[#EFECE4] dark:hover:bg-[#172520] text-[#143326] dark:text-[#C6A46C] border-[#E6E2DA] dark:border-[#1F2E28]'
              }`}
            >
              {isListening ? (
                <Square className="w-3.5 h-3.5 fill-current" />
              ) : (
                <Mic className="w-4 h-4" strokeWidth={1.75} />
              )}
            </button>

            <textarea
              ref={textareaRef}
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  sendQuestion();
                }
              }}
              placeholder={c.placeholder}
              className="flex-1 min-w-0 max-h-32 px-3 py-2 rounded-lg border border-[#E6E2DA] dark:border-[#1F2E28] bg-[#F7F6F2] dark:bg-[#0D1613] text-[#18221D] dark:text-[#ECEFED] placeholder-[#8A948E] dark:placeholder-[#5D6B63] text-xs leading-relaxed resize-none overflow-y-auto focus:outline-none focus:border-[#143326] dark:focus:border-[#C6A46C]"
            />

            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="w-9 h-9 rounded-lg bg-[#143326] hover:bg-[#0E241B] dark:bg-[#9E7D45] dark:hover:bg-[#7F6334] disabled:opacity-45 text-white transition cursor-pointer shrink-0 flex items-center justify-center"
              aria-label="Send"
            >
              <Send className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} strokeWidth={1.75} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
