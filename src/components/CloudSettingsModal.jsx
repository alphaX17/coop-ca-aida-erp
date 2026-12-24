import React, { useState, useEffect } from 'react';
import { Cloud, CheckCircle2, AlertCircle, RefreshCw, Unplug, X, Lock, Link2 } from 'lucide-react';
import { useERP } from '../context/ERPContext';

const COPY = {
  ar: {
    title: 'ربط قاعدة البيانات (Google Sheets)',
    subtitle: 'أدخل كلمة السر (APP_SECRET) التي وضعتها في سمات النص البرمجي لمزامنة البيانات وتشغيل المساعد الذكي.',
    urlLabel: 'رابط تطبيق الويب (Web App URL)',
    secretLabel: 'كلمة السر (APP_SECRET)',
    secretPlaceholder: 'أدخل كلمة السر هنا...',
    connect: 'اتصال ومزامنة',
    connecting: 'جارٍ الاتصال...',
    syncNow: 'تحديث الآن من الشيت',
    disconnect: 'فصل الاتصال',
    statusSynced: 'متصل ومتزامن مع Google Sheets',
    statusSyncing: 'جارٍ المزامنة...',
    statusError: 'خطأ في الاتصال',
    statusUnconfigured: 'غير متصل بعد',
    securityNote: 'مفتاح Gemini API يبقى مخفياً بالكامل داخل Google Apps Script ولا يُحفظ في المتصفح أبداً.',
  },
  fr: {
    title: 'Connexion Google Sheets',
    subtitle: 'Entrez le mot de passe (APP_SECRET) défini dans Script Properties pour synchroniser les données et activer l’IA.',
    urlLabel: 'URL de l’application Web',
    secretLabel: 'Mot de passe (APP_SECRET)',
    secretPlaceholder: 'Entrez votre code secret...',
    connect: 'Connecter & Synchroniser',
    connecting: 'Connexion...',
    syncNow: 'Synchroniser maintenant',
    disconnect: 'Déconnecter',
    statusSynced: 'Connecté et synchronisé avec Google Sheets',
    statusSyncing: 'Synchronisation...',
    statusError: 'Erreur de connexion',
    statusUnconfigured: 'Non connecté',
    securityNote: 'Votre clé Gemini API reste 100% cachée dans Google Apps Script.',
  },
  en: {
    title: 'Google Sheets Database Link',
    subtitle: 'Enter the APP_SECRET you configured in Apps Script Properties to sync data and enable the AI Assistant.',
    urlLabel: 'Web App URL',
    secretLabel: 'Secret Passcode (APP_SECRET)',
    secretPlaceholder: 'Enter your secret passcode...',
    connect: 'Connect & Sync',
    connecting: 'Connecting...',
    syncNow: 'Pull from Sheet Now',
    disconnect: 'Disconnect',
    statusSynced: 'Connected & synced with Google Sheets',
    statusSyncing: 'Syncing...',
    statusError: 'Connection error',
    statusUnconfigured: 'Not connected yet',
    securityNote: 'Your Gemini API key stays strictly hidden inside Google Apps Script.',
  },
};

export default function CloudSettingsModal() {
  const {
    lang,
    cloudConfig,
    syncStatus,
    syncError,
    showCloudModal,
    setShowCloudModal,
    connectCloud,
    disconnectCloud,
    syncFromCloud,
  } = useERP();

  const c = COPY[lang] || COPY.ar;
  const [url, setUrl] = useState(cloudConfig.url || '');
  const [secret, setSecret] = useState(cloudConfig.secret || '');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (showCloudModal) {
      setUrl(cloudConfig.url || '');
      setSecret(cloudConfig.secret || '');
    }
  }, [showCloudModal, cloudConfig.url, cloudConfig.secret]);

  if (!showCloudModal) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!url.trim() || !secret.trim()) return;
    setBusy(true);
    const ok = await connectCloud(url, secret);
    setBusy(false);
    if (ok) {
      setShowCloudModal(false);
    }
  };

  const statusBadge =
    syncStatus === 'synced' ? (
      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50 px-3 py-1 rounded-full">
        <CheckCircle2 className="w-3.5 h-3.5" />
        {c.statusSynced}
      </span>
    ) : syncStatus === 'syncing' ? (
      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/50 px-3 py-1 rounded-full">
        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
        {c.statusSyncing}
      </span>
    ) : syncStatus === 'error' ? (
      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/50 px-3 py-1 rounded-full">
        <AlertCircle className="w-3.5 h-3.5" />
        {c.statusError}
      </span>
    ) : (
      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-[#94A69E] bg-slate-100 dark:bg-[#0E1B16] border border-slate-200 dark:border-[#C6A46C]/20 px-3 py-1 rounded-full">
        <Cloud className="w-3.5 h-3.5" />
        {c.statusUnconfigured}
      </span>
    );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 dark:bg-black/80 backdrop-blur-xs p-4">
      <div className="bg-white dark:bg-[#11211B] rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 dark:border-[#C6A46C]/20 space-y-4">
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100 dark:border-[#C6A46C]/15">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#1B4332]/10 dark:bg-[#1B4332]/40 text-[#1B4332] dark:text-[#D4B47C] flex items-center justify-center shrink-0">
              <Cloud className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-[#F3F5F4]">{c.title}</h3>
              <p className="text-xs text-slate-500 dark:text-[#94A69E] mt-0.5">{c.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowCloudModal(false)}
            className="p-1.5 rounded-xl text-slate-400 hover:bg-slate-100 dark:hover:bg-[#172D24] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          {statusBadge}
          {syncStatus === 'synced' && (
            <button
              type="button"
              onClick={() => syncFromCloud()}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B4332] dark:text-[#D4B47C] hover:underline cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              {c.syncNow}
            </button>
          )}
        </div>

        {syncError && (
          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/40 text-xs text-rose-700 dark:text-rose-300 font-medium break-words">
            {syncError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">
              <Link2 className="w-3.5 h-3.5 text-[#B08D57]" />
              {c.urlLabel}
            </label>
            <input
              type="url"
              required
              dir="ltr"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-[#C6A46C]/20 bg-white dark:bg-[#0D1A15] text-slate-900 dark:text-[#F3F5F4] font-mono text-xs focus:outline-none focus:ring-2 focus:ring-[#1B4332] dark:focus:ring-[#C6A46C]"
            />
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">
              <Lock className="w-3.5 h-3.5 text-[#B08D57]" />
              {c.secretLabel}
            </label>
            <input
              type="password"
              required
              dir="ltr"
              value={secret}
              onChange={(e) => setSecret(e.target.value)}
              placeholder={c.secretPlaceholder}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-[#C6A46C]/20 bg-white dark:bg-[#0D1A15] text-slate-900 dark:text-[#F3F5F4] text-sm focus:outline-none focus:ring-2 focus:ring-[#1B4332] dark:focus:ring-[#C6A46C]"
            />
          </div>

          <p className="text-[11px] text-slate-500 dark:text-[#94A69E] leading-relaxed bg-[#FAF8F3] dark:bg-[#0E1B16] border border-[#B08D57]/25 px-3 py-2 rounded-xl">
            {c.securityNote}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
            {cloudConfig.secret ? (
              <button
                type="button"
                onClick={disconnectCloud}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-rose-200 dark:border-rose-800/40 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-xs font-bold cursor-pointer"
              >
                <Unplug className="w-3.5 h-3.5" />
                {c.disconnect}
              </button>
            ) : (
              <span />
            )}

            <button
              type="submit"
              disabled={busy}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1B4332] hover:bg-[#143526] dark:bg-[#B08D57] dark:hover:bg-[#8E6F3E] disabled:opacity-60 text-white text-xs font-bold shadow-md cursor-pointer"
            >
              {busy ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Cloud className="w-4 h-4" />}
              {busy ? c.connecting : c.connect}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
