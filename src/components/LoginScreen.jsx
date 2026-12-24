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
    <div className="min-h-screen flex flex-col bg-[#F7F6F2] dark:bg-[#0B1210] text-[#18221D] dark:text-[#ECEFED] transition-colors duration-200 relative">
      {/* Subtle Top Controls */}
      <div className="flex items-center justify-end gap-2 p-4 sm:p-6">
        <button
          type="button"
          onClick={toggleTheme}
          className="w-9 h-9 rounded-lg border border-[#E6E2DA] dark:border-[#1F2E28] bg-white dark:bg-[#111B17] text-[#9E7D45] dark:text-[#C6A46C] hover:bg-[#F7F6F2] dark:hover:bg-[#172520] transition cursor-pointer flex items-center justify-center"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" strokeWidth={1.75} /> : <Moon className="w-4 h-4" strokeWidth={1.75} />}
        </button>

        <div className="relative">
          <button
            type="button"
            onClick={() => setLangOpen(!langOpen)}
            className="h-9 flex items-center gap-1.5 px-3 rounded-lg border border-[#E6E2DA] dark:border-[#1F2E28] bg-white dark:bg-[#111B17] text-[#18221D] dark:text-[#ECEFED] hover:bg-[#F7F6F2] dark:hover:bg-[#172520] transition cursor-pointer text-xs font-semibold"
          >
            <Globe className="w-4 h-4 text-[#9E7D45] dark:text-[#C6A46C]" strokeWidth={1.75} />
            <span>{LANGUAGES.find((l) => l.code === lang)?.label}</span>
          </button>

          {langOpen && (
            <div
              className={`absolute mt-1.5 w-36 bg-white dark:bg-[#111B17] rounded-lg shadow-lg border border-[#E6E2DA] dark:border-[#1F2E28] py-1 z-50 ${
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
                  className={`w-full flex items-center justify-between px-3 py-2 text-xs cursor-pointer ${
                    lang === l.code
                      ? 'bg-[#F7F6F2] dark:bg-[#172520] text-[#143326] dark:text-[#C6A46C] font-bold'
                      : 'text-[#5B6660] dark:text-[#8E9C94] hover:bg-[#F7F6F2] dark:hover:bg-[#172520] font-medium'
                  }`}
                >
                  <span>{l.label}</span>
                  {lang === l.code && <Check className="w-3.5 h-3.5 text-[#9E7D45]" />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Centered Architectural Login Card */}
      <div className="flex-1 flex items-center justify-center px-4 pb-14">
        <div className="w-full max-w-md bg-white dark:bg-[#111B17] rounded-xl border border-[#E6E2DA] dark:border-[#1F2E28] shadow-[0_1px_3px_rgba(17,24,20,0.04)] p-7 sm:p-8 space-y-6">
          {/* Brand Crest */}
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="w-18 h-18 rounded-full bg-white p-1.5 ring-1 ring-[#C6A46C]/50 shadow-xs flex items-center justify-center">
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
              <Scale className="w-8 h-8 text-[#143326] hidden" />
            </div>

            <div className="space-y-1">
              <h1 className="text-xl font-bold tracking-tight text-[#143326] dark:text-[#ECEFED]">
                COOP CA AÏDA DE MAN
              </h1>
              <p className="text-xs font-medium text-[#5B6660] dark:text-[#8E9C94]">
                {c.subtitle}
              </p>
            </div>
          </div>

          <div className="border-t border-[#E6E2DA] dark:border-[#1F2E28]" />

          {/* Password Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="erp-password"
                className="flex items-center gap-1.5 text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5"
              >
                <Lock className="w-3.5 h-3.5 text-[#9E7D45] dark:text-[#C6A46C]" strokeWidth={1.75} />
                {c.label}
              </label>
              <div className="flex items-center gap-2 px-3 py-1 rounded-lg border border-[#E6E2DA] dark:border-[#1F2E28] bg-[#F7F6F2] dark:bg-[#0D1613] focus-within:border-[#143326] dark:focus-within:border-[#C6A46C] focus-within:ring-1 focus-within:ring-[#143326] dark:focus-within:ring-[#C6A46C] transition">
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
                  className="flex-1 min-w-0 py-2 bg-transparent text-[#18221D] dark:text-[#ECEFED] placeholder-[#8A948E] dark:placeholder-[#5D6B63] text-sm font-medium focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="shrink-0 p-1.5 rounded-md text-[#7A847E] hover:text-[#18221D] dark:hover:text-[#ECEFED] transition cursor-pointer"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" strokeWidth={1.75} />
                  ) : (
                    <Eye className="w-4 h-4" strokeWidth={1.75} />
                  )}
                </button>
              </div>
            </div>

            {errorText && (
              <div className="flex items-start gap-2 p-3 rounded-lg bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/40 text-xs text-rose-700 dark:text-rose-300 font-medium">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span className="break-words">{errorText}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={busy || !password.trim()}
              className="w-full h-10 inline-flex items-center justify-center gap-2 rounded-lg bg-[#143326] hover:bg-[#0E241B] dark:bg-[#9E7D45] dark:hover:bg-[#7F6334] disabled:opacity-50 text-white font-semibold text-sm transition cursor-pointer"
            >
              {busy ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{c.verifying}</span>
                </>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>{c.submit}</span>
                </>
              )}
            </button>
          </form>

          <p className="text-center text-[11px] text-[#8A948E] dark:text-[#66756D]">
            {c.security}
          </p>
        </div>
      </div>
    </div>
  );
}
