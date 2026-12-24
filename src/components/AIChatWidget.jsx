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

    // Preserve any text already typed before starting voice input
    prefixTextRef.current = input.trim();
    finalTranscriptRef.current = '';
    shouldListenRef.current = true;
    setIsListening(true);

    const launchRecognition = () => {
      if (!shouldListenRef.current) return;

      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;
      recognition.lang = SPEECH_LANG_MAP[lang] || 'ar-SA';

      let sessionFinal = '';

      recognition.onresult = (event) => {
        let interim = '';
        let rebuiltFinal = '';
        for (let i = 0; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            rebuiltFinal += transcript + ' ';
          } else {
            interim += transcript;
          }
        }
        sessionFinal = rebuiltFinal;
        const combined = [prefixTextRef.current, finalTranscriptRef.current, sessionFinal, interim]
          .map((s) => s.trim())
          .filter(Boolean)
          .join(' ');
        setInput(combined);
      };

      recognition.onerror = (event) => {
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setVoiceError(c.voiceDenied);
          stopVoiceRecording();
        }
        // For 'no-speech' or transient 'network', keep shouldListenRef = true so onend restarts seamlessly
      };

      recognition.onend = () => {
        if (sessionFinal.trim()) {
          finalTranscriptRef.current = [finalTranscriptRef.current, sessionFinal.trim()]
            .filter(Boolean)
            .join(' ');
        }
        if (shouldListenRef.current) {
          try {
            launchRecognition();
          } catch {
            stopVoiceRecording();
          }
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
      {/* Floating Trigger Button */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={c.title}
          className={`fixed bottom-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#1B4332] hover:bg-[#143526] dark:bg-[#B08D57] dark:hover:bg-[#8E6F3E] text-white font-bold text-sm shadow-xl shadow-black/25 ring-2 ring-[#C6A46C]/50 transition-all hover:scale-105 cursor-pointer ${
            isRtl ? 'left-5' : 'right-5'
          }`}
        >
          <Sparkles className="w-4.5 h-4.5 text-[#F3D8A8] dark:text-white" />
          <span className="hidden sm:inline">{c.title}</span>
        </button>
      )}

      {/* Chat Drawer / Card */}
      {open && (
        <div
          className={`fixed bottom-4 z-50 w-[calc(100vw-2rem)] sm:w-96 h-[72vh] max-h-[560px] flex flex-col bg-white dark:bg-[#11211B] rounded-3xl shadow-2xl dark:shadow-[0_18px_45px_rgba(0,0,0,0.6)] border border-slate-200 dark:border-[#C6A46C]/25 overflow-hidden ${
            isRtl ? 'left-4' : 'right-4'
          }`}
        >
          {/* Header */}
          <div className="px-4 py-3 bg-[#1B4332] dark:bg-[#0E1B16] border-b border-emerald-800/40 dark:border-[#C6A46C]/20 flex items-center justify-between text-white shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-2xl bg-[#B08D57]/25 border border-[#C6A46C]/40 flex items-center justify-center shrink-0">
                <Sparkles className="w-4.5 h-4.5 text-[#F3D8A8]" />
              </div>
              <div className="min-w-0 leading-tight">
                <h3 className="text-sm font-black truncate">{c.title}</h3>
                <p className="text-[10px] text-emerald-200/80 dark:text-[#94A69E] truncate">
                  {c.subtitle}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                stopVoiceRecording();
                setOpen(false);
              }}
              className="p-1.5 rounded-xl text-emerald-200 hover:text-white hover:bg-emerald-900/60 cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FAF8F3] dark:bg-[#0A1410]">
            {/* Welcome Bubble */}
            <div className="bg-white dark:bg-[#11211B] border border-slate-200/80 dark:border-[#C6A46C]/15 rounded-2xl p-3 text-xs leading-relaxed text-slate-700 dark:text-[#F3F5F4] shadow-2xs">
              {c.welcome}
            </div>

            {syncStatus === 'unconfigured' && (
              <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/50 rounded-2xl p-3 space-y-2 text-xs text-amber-900 dark:text-amber-200">
                <p>{c.needConnect}</p>
                <button
                  type="button"
                  onClick={() => {
                    stopVoiceRecording();
                    setOpen(false);
                    setShowCloudModal(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1B4332] text-white font-bold text-[11px] cursor-pointer"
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
                    className="text-[11px] font-semibold px-3 py-1.5 rounded-full bg-white dark:bg-[#11211B] border border-[#B08D57]/35 text-[#1B4332] dark:text-[#D4B47C] hover:bg-[#1B4332] hover:text-white dark:hover:bg-[#B08D57] dark:hover:text-white transition cursor-pointer"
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
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                    m.role === 'user'
                      ? 'bg-[#1B4332] dark:bg-[#B08D57] text-white font-medium'
                      : m.role === 'error' || m.role === 'system'
                      ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800/40'
                      : 'bg-white dark:bg-[#11211B] text-slate-800 dark:text-[#F3F5F4] border border-slate-200/80 dark:border-[#C6A46C]/15 shadow-2xs'
                  }`}
                >
                  {m.text}
                </div>

                {/* Copy Action Under Assistant Messages */}
                {m.role === 'assistant' && (
                  <button
                    type="button"
                    onClick={() => handleCopy(m.id, m.text)}
                    className="mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-semibold text-slate-500 dark:text-[#94A69E] hover:text-[#1B4332] dark:hover:text-[#D4B47C] hover:bg-slate-200/60 dark:hover:bg-[#172D24] transition cursor-pointer"
                  >
                    {copiedId === m.id ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                        <span className="text-emerald-600 dark:text-emerald-400">{c.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>{c.copy}</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 bg-white dark:bg-[#11211B] border border-slate-200/80 dark:border-[#C6A46C]/15 rounded-2xl px-3.5 py-2.5 text-xs text-slate-500 dark:text-[#94A69E]">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#B08D57]" />
                  <span>...</span>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Listening / Error Status Strip */}
          {(isListening || voiceError) && (
            <div
              className={`px-3.5 py-1.5 text-[11px] font-semibold flex items-center gap-2 border-t shrink-0 ${
                voiceError
                  ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800/40'
                  : 'bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800/40'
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

          {/* Input Bar with Voice Button */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendQuestion();
            }}
            className="p-3 bg-white dark:bg-[#11211B] border-t border-slate-100 dark:border-[#C6A46C]/15 flex items-end gap-2 shrink-0"
          >
            <button
              type="button"
              onClick={toggleVoice}
              title={isListening ? c.stopVoice : c.startVoice}
              aria-label={isListening ? c.stopVoice : c.startVoice}
              className={`p-2.5 rounded-xl border transition cursor-pointer shrink-0 flex items-center justify-center ${
                isListening
                  ? 'bg-red-600 hover:bg-red-700 text-white border-red-600 shadow-md shadow-red-600/30 animate-pulse'
                  : 'bg-[#FAF8F3] dark:bg-[#0D1A15] hover:bg-slate-100 dark:hover:bg-[#172D24] text-[#1B4332] dark:text-[#D4B47C] border-slate-200 dark:border-[#C6A46C]/20'
              }`}
            >
              {isListening ? <Square className="w-4 h-4 fill-current" /> : <Mic className="w-4 h-4" />}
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
              className="flex-1 min-w-0 max-h-32 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-[#C6A46C]/20 bg-[#FAF8F3] dark:bg-[#0D1A15] text-slate-900 dark:text-[#F3F5F4] placeholder-slate-400 dark:placeholder-[#647870] text-xs leading-relaxed resize-none overflow-y-auto focus:outline-none focus:ring-2 focus:ring-[#1B4332] dark:focus:ring-[#C6A46C]"
            />

            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="p-2.5 rounded-xl bg-[#1B4332] hover:bg-[#143526] dark:bg-[#B08D57] dark:hover:bg-[#8E6F3E] disabled:opacity-50 text-white transition cursor-pointer shrink-0"
              aria-label="Send"
            >
              <Send className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
