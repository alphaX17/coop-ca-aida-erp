import React, { useState } from 'react';
import { Lock, Eye, EyeOff, Loader2, AlertCircle, Scale, Sun, Moon, Globe, Check } from 'lucide-react';
import { useERP } from '../context/ERPContext';

const COPY = {
  ar: {
    subtitle: 'نظام إدارة ومحاسبة تجارة وتصدير الكاكاو',
    label: 'كلمة السر للدخول',
    placeholder: 'أدخل كلمة السر...',
    submit: 'دخول إلى النظام',
    verifying: 'جارٍ التحقق...',
    errorFallback: 'كلمة السر غير صحيحة أو تعذر الاتصال بقاعدة البيانات.',
    security: 'محمي ومربوط مباشرة بقاعدة بيانات COOP CA AÏDA',
  },
  fr: {
    subtitle: 'Système de Gestion & Comptabilité Cacao',
    label: 'Mot de passe d’accès',
    placeholder: 'Entrez le mot de passe...',
    submit: 'Accéder au système',
    verifying: 'Vérification...',
    errorFallback: 'Mot de passe incorrect ou erreur de connexion.',
    security: 'Accès sécurisé relié à la base COOP CA AÏDA',
  },
  en: {
    subtitle: 'Cocoa Trading & Export ERP System',
    label: 'Access Password',
    placeholder: 'Enter password...',
    submit: 'Unlock System',
    verifying: 'Verifying...',
    errorFallback: 'Invalid password or could not reach the database.',
    security: 'Secured & connected directly to COOP CA AÏDA database',
  },
};

const LANGUAGES = [
  { code: 'ar', label: 'العربية' },
  { code: 'en', label: 'English' },
  { code: 'fr', label: 'Français' },
];

export default function LoginScreen() {
  const {
    lang,
    setLang,
    theme,
    toggleTheme,
    cloudConfig,
    connectCloud,
    syncError,
  } = useERP();
  const c = COPY[lang] || COPY.ar;
  const isRtl = lang === 'ar';
  const logoUrl = `${import.meta.env.BASE_URL}cacao.png`;

  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [localError, setLocalError] = useState('');
  const [langOpen, setLangOpen] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!password.trim() || busy) return;
    setBusy(true);
    setLocalError('');
    const ok = await connectCloud(cloudConfig.url, password);
    setBusy(false);
    if (!ok) {
      setLocalError(syncError || c.errorFallback);
    }
  };

  const errorText = localError || (syncError && !busy ? syncError : '');

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F3] dark:bg-[#0A1410] text-slate-900 dark:text-[#F3F5F4] transition-colors duration-300 relative overflow-hidden">
      {/* Ambient Brand Glows */}
      <div className="pointer-events-none absolute -top-32 -start-32 w-96 h-96 rounded-full bg-[#1B4332]/10 dark:bg-emerald-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -end-32 w-96 h-96 rounded-full bg-[#B08D57]/15 dark:bg-[#C6A46C]/10 blur-3xl" />

      {/* Top-right Controls: Theme + Language */}
      <div className="relative z-20 flex items-center justify-end gap-2 p-4 sm:p-6">
        <button
          type="button"
          onClick={toggleTheme}
          className="p-2.5 rounded-2xl border border-slate-200/90 dark:border-[#C6A46C]/25 bg-white/90 dark:bg-[#11211B]/90 text-[#B08D57] dark:text-[#D4B47C] hover:bg-slate-50 dark:hover:bg-[#172D24] shadow-2xs transition cursor-pointer"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
        </button>

        <div className="relative">
          <button
            type="button"
            onClick={() => setLangOpen(!langOpen)}
            className="flex items-center gap-1.5 px-3 py-2.5 rounded-2xl border border-slate-200/90 dark:border-[#C6A46C]/25 bg-white/90 dark:bg-[#11211B]/90 text-slate-700 dark:text-[#F3F5F4] shadow-2xs transition cursor-pointer text-xs font-bold"
          >
            <Globe className="w-4 h-4 text-[#B08D57] dark:text-[#D4B47C]" />
            <span>{LANGUAGES.find((l) => l.code === lang)?.label}</span>
          </button>

          {langOpen && (
            <div
              className={`absolute mt-2 w-36 bg-white dark:bg-[#11211B] rounded-2xl shadow-xl border border-slate-100 dark:border-[#C6A46C]/20 py-1.5 z-50 ${
                isRtl ? 'left-0' : 'right-0'
              }`}
            >
              {LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => {
                    setLang(l.code);
                    setLangOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2 text-xs font-bold cursor-pointer ${
                    lang === l.code
                      ? 'bg-[#1B4332]/10 dark:bg-[#1B4332]/40 text-[#1B4332] dark:text-[#D4B47C]'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#172D24]'
                  }`}
                >
                  <span>{l.label}</span>
                  {lang === l.code && <Check className="w-3.5 h-3.5 text-[#B08D57]" />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Centered Login Card */}
      <div className="flex-1 flex items-center justify-center px-4 pb-12 relative z-10">
        <div className="w-full max-w-md bg-white dark:bg-[#11211B] rounded-3xl border border-slate-200/90 dark:border-[#C6A46C]/20 shadow-xl dark:shadow-[0_20px_50px_rgba(0,0,0,0.55)] p-7 sm:p-9 space-y-6">
          {/* Official Brand Logo */}
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="w-20 h-20 rounded-full bg-white p-2 shadow-lg ring-2 ring-[#C6A46C]/50 flex items-center justify-center">
              <img
                src={logoUrl}
                alt="COOP CA AÏDA Logo"
                className="w-full h-full object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  if (e.currentTarget.nextSibling) {
                    e.currentTarget.nextSibling.style.display = 'block';
                  }
                }}
              />
              <Scale className="w-9 h-9 text-[#1B4332] hidden" />
            </div>

            <div className="space-y-1">
              <h1 className="text-2xl font-black tracking-tight text-[#1B4332] dark:text-[#F3F5F4]">
                COOP CA AÏDA DE MAN
              </h1>
              <p className="text-xs font-semibold text-slate-500 dark:text-[#94A69E]">
                {c.subtitle}
              </p>
            </div>
          </div>

          {/* Password Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="erp-password"
                className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-2"
              >
                <Lock className="w-3.5 h-3.5 text-[#B08D57] dark:text-[#D4B47C]" />
                {c.label}
              </label>
              <div className="flex items-center gap-2 px-3 py-1 rounded-2xl border border-slate-200 dark:border-[#C6A46C]/25 bg-[#FAF8F3] dark:bg-[#0D1A15] focus-within:ring-2 focus-within:ring-[#1B4332] dark:focus-within:ring-[#C6A46C] transition">
                <input
                  id="erp-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoFocus
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (localError) setLocalError('');
                  }}
                  placeholder={c.placeholder}
                  className="flex-1 min-w-0 py-2 bg-transparent text-slate-900 dark:text-[#F3F5F4] placeholder-slate-400 dark:placeholder-[#647870] text-sm font-semibold focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="shrink-0 p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-[#F3F5F4] hover:bg-slate-200/50 dark:hover:bg-[#172D24] transition cursor-pointer"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {errorText && (
              <div className="flex items-start gap-2 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/50 text-xs text-rose-700 dark:text-rose-300 font-medium">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span className="break-words">{errorText}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={busy || !password.trim()}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-[#1B4332] hover:bg-[#143526] dark:bg-[#B08D57] dark:hover:bg-[#8E6F3E] disabled:opacity-60 text-white font-black text-sm shadow-lg shadow-[#1B4332]/20 dark:shadow-[#B08D57]/20 transition cursor-pointer"
            >
              {busy ? (
                <>
                  <Loader2 className="w-4.5 h-4.5 animate-spin" />
                  <span>{c.verifying}</span>
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>{c.submit}</span>
                </>
              )}
            </button>
          </form>

          {/* Subtle Footer Note */}
          <p className="text-center text-[11px] text-slate-400 dark:text-[#647870] pt-1">
            {c.security}
          </p>
        </div>
      </div>
    </div>
  );
}
