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
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/40 px-2.5 py-1 rounded-md">
        <CheckCircle2 className="w-3.5 h-3.5" />
        {c.statusSynced}
      </span>
    ) : syncStatus === 'syncing' ? (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/40 px-2.5 py-1 rounded-md">
        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
        {c.statusSyncing}
      </span>
    ) : syncStatus === 'error' ? (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/40 px-2.5 py-1 rounded-md">
        <AlertCircle className="w-3.5 h-3.5" />
        {c.statusError}
      </span>
    ) : (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B6660] dark:text-[#8E9C94] bg-[#F7F6F2] dark:bg-[#0D1613] border border-[#E6E2DA] dark:border-[#1F2E28] px-2.5 py-1 rounded-md">
        <Cloud className="w-3.5 h-3.5" />
        {c.statusUnconfigured}
      </span>
    );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4">
      <div className="bg-white dark:bg-[#111B17] rounded-xl max-w-lg w-full p-6 shadow-xl border border-[#E6E2DA] dark:border-[#1F2E28] space-y-4">
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#E6E2DA] dark:border-[#1F2E28]">
          <div className="flex items-center gap-2.5">
            <Cloud className="w-5 h-5 text-[#9E7D45] dark:text-[#C6A46C] shrink-0" strokeWidth={1.75} />
            <div>
              <h3 className="text-base font-bold text-[#18221D] dark:text-[#ECEFED]">{c.title}</h3>
              <p className="text-xs text-[#7A847E] dark:text-[#7E8D85] mt-0.5">{c.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowCloudModal(false)}
            className="p-1.5 rounded-lg text-[#7A847E] hover:bg-[#F7F6F2] dark:hover:bg-[#172520] cursor-pointer"
          >
            <X className="w-4.5 h-4.5" strokeWidth={1.75} />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          {statusBadge}
          {syncStatus === 'synced' && (
            <button
              type="button"
              onClick={() => syncFromCloud()}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#143326] dark:text-[#C6A46C] hover:underline cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              {c.syncNow}
            </button>
          )}
        </div>

        {syncError && (
          <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/40 text-xs text-rose-700 dark:text-rose-300 font-medium break-words">
            {syncError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">
              <Link2 className="w-3.5 h-3.5 text-[#9E7D45]" />
              {c.urlLabel}
            </label>
            <input
              type="url"
              required
              dir="ltr"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full h-10 px-3.5 rounded-lg border border-[#E6E2DA] dark:border-[#1F2E28] bg-[#F7F6F2] dark:bg-[#0D1613] text-[#18221D] dark:text-[#ECEFED] font-mono text-xs focus:outline-none focus:border-[#143326] dark:focus:border-[#C6A46C]"
            />
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">
              <Lock className="w-3.5 h-3.5 text-[#9E7D45]" />
              {c.secretLabel}
            </label>
            <input
              type="password"
              required
              dir="ltr"
              value={secret}
              onChange={(e) => setSecret(e.target.value)}
              placeholder={c.secretPlaceholder}
              className="w-full h-10 px-3.5 rounded-lg border border-[#E6E2DA] dark:border-[#1F2E28] bg-[#F7F6F2] dark:bg-[#0D1613] text-[#18221D] dark:text-[#ECEFED] text-sm focus:outline-none focus:border-[#143326] dark:focus:border-[#C6A46C]"
            />
          </div>

          <p className="text-[11px] text-[#5B6660] dark:text-[#8E9C94] leading-relaxed bg-[#F7F6F2] dark:bg-[#0D1613] border border-[#E6E2DA] dark:border-[#1F2E28] px-3 py-2 rounded-lg">
            {c.securityNote}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E6E2DA] dark:border-[#1F2E28]">
            {cloudConfig.secret ? (
              <button
                type="button"
                onClick={disconnectCloud}
                className="h-9 inline-flex items-center gap-1.5 px-3.5 rounded-lg border border-rose-200 dark:border-rose-800/40 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-xs font-semibold cursor-pointer"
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
              className="h-9 inline-flex items-center gap-2 px-5 rounded-lg bg-[#143326] hover:bg-[#0E241B] dark:bg-[#9E7D45] dark:hover:bg-[#7F6334] disabled:opacity-60 text-white text-xs font-semibold cursor-pointer"
            >
              {busy ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Cloud className="w-3.5 h-3.5" />}
              {busy ? c.connecting : c.connect}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
