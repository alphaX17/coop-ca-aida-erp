import React, { useState, useEffect, useRef } from 'react';
import {
  LayoutDashboard,
  UserCheck,
  Sprout,
  Truck,
  Receipt,
  FileText,
  RotateCcw,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Check,
  AlertTriangle,
  Scale,
  Globe,
  ChevronDown,
  Sun,
  Moon,
  Cloud,
  RefreshCw,
  LogOut,
} from 'lucide-react';
import { useERP } from '../context/ERPContext';

export const COCOA_NAV_ITEMS = [
  {
    id: 'dashboard',
    labelKey: 'dashboard',
    subtitleKey: 'dashboardSub',
    icon: LayoutDashboard,
  },
  {
    id: 'pisteurs',
    labelKey: 'pisteurs',
    subtitleKey: 'pisteursSub',
    icon: UserCheck,
    getBadge: (kpis) => (kpis.pisteursCount > 0 ? `${kpis.pisteursCount}` : null),
  },
  {
    id: 'farmers',
    labelKey: 'farmers',
    subtitleKey: 'farmersSub',
    icon: Sprout,
    getBadge: (kpis) => (kpis.farmersCount > 0 ? `${kpis.farmersCount}` : null),
  },
  {
    id: 'shipments',
    labelKey: 'shipments',
    subtitleKey: 'shipmentsSub',
    icon: Truck,
    getBadge: (kpis) => (kpis.shipmentsCount > 0 ? `${kpis.shipmentsCount}` : null),
  },
  {
    id: 'expenses',
    labelKey: 'expenses',
    subtitleKey: 'expensesSub',
    icon: Receipt,
  },
  {
    id: 'summary',
    labelKey: 'summary',
    subtitleKey: 'summarySub',
    icon: FileText,
  },
];

export default function Layout({ activeTab, onSelectTab, children }) {
  const { kpis, lang, setLang, t, resetDemoData, theme, toggleTheme, syncStatus, disconnectCloud } = useERP();
  const [menuOpen, setMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [resetSuccessToast, setResetSuccessToast] = useState(false);
  const langDropdownRef = useRef(null);

  const isRtl = lang === 'ar';
  const activeNavItem = COCOA_NAV_ITEMS.find((item) => item.id === activeTab) || COCOA_NAV_ITEMS[0];
  const logoUrl = `${import.meta.env.BASE_URL}cacao.png`;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(event.target)) {
        setLangDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleConfirmReset = () => {
    resetDemoData();
    setShowResetConfirm(false);
    setResetSuccessToast(true);
    setTimeout(() => {
      setResetSuccessToast(false);
    }, 3000);
  };

  const languages = [
    { code: 'ar', label: 'العربية', short: 'العربية' },
    { code: 'en', label: 'English', short: 'EN' },
    { code: 'fr', label: 'Français', short: 'FR' },
  ];

  return (
    <div className="flex h-screen bg-[#FAF8F3] dark:bg-[#0A1410] text-slate-800 dark:text-[#F3F5F4] overflow-hidden font-sans relative transition-colors duration-300">
      {/* Reset Confirmation Modal */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 dark:bg-black/80 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-[#11211B] rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl dark:shadow-[0_10px_30px_rgba(0,0,0,0.45)] border border-slate-100 dark:border-[#C6A46C]/20 space-y-4 text-start">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center border border-amber-200/50 dark:border-amber-800/40">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-[#F3F5F4]">
              {t('resetTitle')}
            </h3>
            <p className="text-sm text-slate-600 dark:text-[#94A69E] leading-relaxed">
              {t('resetDesc')}
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-[#C6A46C]/20 text-slate-700 dark:text-[#94A69E] hover:bg-slate-50 dark:hover:bg-[#172D24] font-semibold text-sm transition cursor-pointer"
              >
                {t('cancel')}
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="px-5 py-2.5 rounded-xl bg-[#B08D57] hover:bg-[#8E6F3E] text-white font-bold text-sm shadow-md shadow-[#B08D57]/20 transition flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                {t('confirmReset')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {resetSuccessToast && (
        <div className="fixed bottom-6 left-6 z-50 flex items-center gap-3 bg-[#1B4332] dark:bg-[#11211B] text-white px-5 py-3 rounded-2xl shadow-xl dark:shadow-[0_10px_30px_rgba(0,0,0,0.5)] border border-[#B08D57]/40 dark:border-[#C6A46C]/40 animate-in slide-in-from-bottom-4 duration-300">
          <Check className="w-5 h-5 text-[#B08D57] dark:text-[#D4B47C]" />
          <span className="text-sm font-bold">{t('resetSuccess')}</span>
        </div>
      )}

      {/* Backdrop Overlay when drawer is open */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/60 dark:bg-black/75 backdrop-blur-xs transition-opacity duration-300 cursor-pointer"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* COLLAPSIBLE NAVIGATION DRAWER WITH STAGGERED CASCADE ANIMATION */}
      <aside
        className={`fixed inset-y-0 z-50 w-72 sm:w-80 bg-[#1B4332] dark:bg-[#0E1B16] text-slate-100 flex flex-col shadow-2xl dark:shadow-[0_20px_50px_rgba(0,0,0,0.6)] border-r border-emerald-800/40 dark:border-[#C6A46C]/15 transition-transform duration-300 ease-in-out ${
          isRtl ? 'right-0' : 'left-0'
        } ${
          menuOpen
            ? 'translate-x-0'
            : isRtl
            ? 'translate-x-full'
            : '-translate-x-full'
        }`}
      >
        {/* Compact Drawer Brand Header with Official Company Logo Inside Solid White Circle */}
        <div className="px-4 py-3 shrink-0 flex items-center justify-between border-b border-emerald-800/60 dark:border-[#C6A46C]/15 bg-[#143526] dark:bg-[#0A1410]">
          <div className="flex items-center gap-2.5 min-w-0">
            {/* Solid White Circular Container for Logo */}
            <div className="w-10 h-10 rounded-full bg-white p-1 shadow-md shadow-black/20 ring-2 ring-[#C6A46C]/50 flex items-center justify-center shrink-0">
              <img
                src={logoUrl}
                alt="COOP CA AÏDA Logo"
                className="w-full h-full object-contain drop-shadow-xs"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  if (e.currentTarget.nextSibling) {
                    e.currentTarget.nextSibling.style.display = 'block';
                  }
                }}
              />
              <Scale className="w-5 h-5 text-[#143526] hidden" />
            </div>
            <div className="min-w-0 leading-tight">
              <span className="font-extrabold text-sm tracking-wide text-white block truncate">
                COOP CA AÏDA
              </span>
              <p className="text-[10px] text-[#B08D57] dark:text-[#D4B47C] font-bold tracking-wider uppercase truncate">
                DE MAN • 2026 / 2027
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="text-emerald-200 dark:text-[#94A69E] hover:text-white dark:hover:text-white p-1.5 rounded-xl hover:bg-emerald-900/60 dark:hover:bg-[#172D24] transition cursor-pointer shrink-0"
            aria-label="Fermer le menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 6 Cocoa Navigation Modules with Sequential Top-to-Bottom Cascade Animation */}
        <div className="flex-1 px-2.5 py-2.5 space-y-1 overflow-y-auto">
          {COCOA_NAV_ITEMS.map((item, index) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            const badgeText = item.getBadge ? item.getBadge(kpis) : null;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectTab(item.id);
                  setMenuOpen(false);
                }}
                style={{
                  transitionDelay: menuOpen ? `${index * 50}ms` : '0ms',
                }}
                className={`w-full group flex items-center justify-between px-3 py-2.5 rounded-xl text-[13px] font-semibold transition-all duration-300 transform cursor-pointer ${
                  menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
                } ${
                  isActive
                    ? 'bg-[#B08D57] text-white shadow-md shadow-[#B08D57]/30 ring-1 ring-[#FAF8F3]/30 font-bold'
                    : 'text-emerald-100 dark:text-[#94A69E] hover:text-white dark:hover:text-[#F3F5F4] hover:bg-emerald-900/60 dark:hover:bg-[#172D24]'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Icon
                    className={`w-4.5 h-4.5 shrink-0 transition-colors ${
                      isActive ? 'text-white' : 'text-[#B08D57] dark:text-[#D4B47C] group-hover:text-white'
                    }`}
                  />
                  <span className="truncate">{t(item.labelKey)}</span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {badgeText && (
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none ${
                        isActive
                          ? 'bg-black/20 text-white'
                          : 'bg-[#143526] dark:bg-[#0A1410] text-[#B08D57] dark:text-[#D4B47C] border border-[#B08D57]/40 dark:border-[#C6A46C]/30'
                      }`}
                    >
                      {badgeText}
                    </span>
                  )}
                  {isActive && (
                    isRtl ? (
                      <ChevronLeft className="w-4 h-4 text-white" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-white" />
                    )
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Compact Drawer Footer */}
        <div className="px-3 py-2.5 shrink-0 border-t border-emerald-800/60 dark:border-[#C6A46C]/15 bg-[#143526] dark:bg-[#0A1410]">
          <button
            type="button"
            onClick={() => {
              setShowResetConfirm(true);
              setMenuOpen(false);
            }}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl border border-[#B08D57]/35 dark:border-[#C6A46C]/25 bg-[#1B4332]/60 dark:bg-[#172D24]/60 hover:bg-[#1B4332] dark:hover:bg-[#172D24] text-emerald-100 dark:text-[#94A69E] hover:text-[#B08D57] dark:hover:text-[#D4B47C] text-[11px] font-semibold transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{t('resetTitle')}</span>
          </button>
        </div>
      </aside>

      {/* FULL-WIDTH MAIN VIEWPORT */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-[#FAF8F3] dark:bg-[#0A1410] w-full transition-colors duration-300">
        {/* EXECUTIVE HEADER: HAMBURGER TRIGGER + OFFICIAL LOGO & TITLE + THEME & LANGUAGE SWITCHERS */}
        <header className="min-h-18 py-2 bg-white/95 dark:bg-[#0E1B16]/95 backdrop-blur-xs border-b border-slate-200/80 dark:border-[#C6A46C]/15 px-2.5 sm:px-8 flex items-center justify-between gap-2 sm:gap-4 shadow-2xs z-30 sticky top-0 w-full transition-colors duration-300">
          {/* Start: 3-line Hamburger Menu Button + Official Company Logo & Active Module */}
          <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1">
            {/* 3-line Hamburger Menu Button */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-1.5 sm:p-2.5 rounded-xl sm:rounded-2xl text-slate-700 dark:text-slate-200 hover:text-[#1B4332] dark:hover:text-[#D4B47C] hover:bg-slate-100/90 dark:hover:bg-[#172D24] active:scale-95 transition-all duration-150 border border-slate-200/60 dark:border-[#C6A46C]/20 shadow-2xs shrink-0 flex items-center justify-center cursor-pointer group"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? (
                <X className="w-5 h-5 sm:w-6 sm:h-6 text-[#B08D57] dark:text-[#D4B47C]" />
              ) : (
                <Menu className="w-5 h-5 sm:w-6 sm:h-6 text-[#1B4332] dark:text-[#D4B47C] group-hover:scale-105 transition-transform" />
              )}
            </button>

            {/* Official Company Logo (Inside Solid White Circle) & Brand Name */}
            <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white p-1 sm:p-1.5 shadow-sm ring-1 ring-[#C6A46C]/40 flex items-center justify-center shrink-0">
                <img
                  src={logoUrl}
                  alt="COOP CA AÏDA Logo"
                  className="w-full h-full object-contain drop-shadow-xs"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    if (e.currentTarget.nextSibling) {
                      e.currentTarget.nextSibling.style.display = 'block';
                    }
                  }}
                />
                <Scale className="w-5 h-5 text-[#1B4332] hidden" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-xs sm:text-base tracking-tight text-slate-900 dark:text-[#F3F5F4] leading-tight whitespace-nowrap">
                    COOP CA AÏDA
                  </span>
                  <span className="text-[10px] bg-[#B08D57]/15 dark:bg-[#B08D57]/20 text-[#8E6F3E] dark:text-[#D4B47C] font-bold px-1.5 py-0.2 rounded border border-[#B08D57]/30 dark:border-[#C6A46C]/30 hidden md:inline-block shrink-0">
                    DE MAN
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-slate-500 dark:text-[#94A69E] font-medium leading-tight">
                  <span className="text-[#1B4332] dark:text-[#D4B47C] font-bold">
                    {t(activeNavItem.labelKey)}
                  </span>
                  <span className="text-slate-300 dark:text-slate-600 hidden lg:inline shrink-0">•</span>
                  <span className="text-[11px] text-slate-400 dark:text-[#94A69E]/80 hidden lg:inline">
                    {t(activeNavItem.subtitleKey)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* End: Sync Indicator + Lock Button + Sun / Moon Theme Toggle + Globe Language Selector */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Subtle Live Sync Status Indicator */}
            <div
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-slate-50 dark:bg-[#11211B] border border-slate-200/80 dark:border-[#C6A46C]/20 text-[11px] font-bold"
              title={
                syncStatus === 'synced'
                  ? 'Google Sheets'
                  : syncStatus === 'syncing'
                  ? '...'
                  : syncStatus === 'error'
                  ? 'Error'
                  : ''
              }
            >
              {syncStatus === 'syncing' ? (
                <RefreshCw className="w-3.5 h-3.5 text-amber-500 animate-spin" />
              ) : (
                <Cloud
                  className={`w-3.5 h-3.5 ${
                    syncStatus === 'synced'
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : syncStatus === 'error'
                      ? 'text-rose-500'
                      : 'text-slate-400'
                  }`}
                />
              )}
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  syncStatus === 'synced'
                    ? 'bg-emerald-500'
                    : syncStatus === 'syncing'
                    ? 'bg-amber-400'
                    : syncStatus === 'error'
                    ? 'bg-rose-500'
                    : 'bg-slate-300'
                }`}
              />
            </div>

            {/* Lock / Logout Button */}
            <button
              type="button"
              onClick={disconnectCloud}
              className="p-2 sm:p-2.5 rounded-2xl border border-slate-200/90 dark:border-[#C6A46C]/25 bg-white dark:bg-[#11211B] text-slate-600 dark:text-[#94A69E] hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 shadow-2xs transition-all duration-200 cursor-pointer active:scale-95 flex items-center justify-center"
              title={lang === 'ar' ? 'قفل الموقع / تسجيل الخروج' : lang === 'fr' ? 'Verrouiller / Déconnexion' : 'Lock / Sign Out'}
              aria-label="Lock"
            >
              <LogOut className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            </button>

            {/* Sun / Moon Theme Toggle Button */}
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 sm:p-2.5 rounded-2xl border border-slate-200/90 dark:border-[#C6A46C]/25 bg-white dark:bg-[#11211B] text-slate-700 dark:text-[#D4B47C] hover:text-[#B08D57] dark:hover:text-[#F3F5F4] hover:bg-slate-50 dark:hover:bg-[#172D24] shadow-2xs transition-all duration-200 cursor-pointer active:scale-95 flex items-center justify-center"
              title={
                theme === 'dark'
                  ? lang === 'ar'
                    ? 'تفعيل الوضع النهاري'
                    : lang === 'fr'
                    ? 'Activer le mode clair'
                    : 'Switch to light mode'
                  : lang === 'ar'
                  ? 'تفعيل الوضع الليلي'
                  : lang === 'fr'
                  ? 'Activer le mode sombre'
                  : 'Switch to dark mode'
              }
              aria-label="Basculer le thème"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#D4B47C] hover:rotate-45 transition-transform" />
              ) : (
                <Moon className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#B08D57] hover:-rotate-12 transition-transform" />
              )}
            </button>

            {/* Sleek Dropdown Globe Language Selector */}
            <div className="relative shrink-0" ref={langDropdownRef}>
              <button
                type="button"
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className={`flex items-center gap-1.5 p-2 sm:px-3 sm:py-2 rounded-2xl border transition-all duration-200 cursor-pointer shadow-2xs ${
                  langDropdownOpen
                    ? 'bg-[#1B4332] text-white border-[#1B4332] ring-2 ring-[#B08D57]/30'
                    : 'bg-white dark:bg-[#11211B] hover:bg-slate-50 dark:hover:bg-[#172D24] text-slate-700 dark:text-[#F3F5F4] hover:text-[#1B4332] dark:hover:text-[#D4B47C] border-slate-200/90 dark:border-[#C6A46C]/25'
                }`}
                aria-label={lang === 'ar' ? 'تغيير اللغة' : lang === 'fr' ? 'Changer de langue' : 'Change language'}
                aria-expanded={langDropdownOpen}
              >
                <Globe className={`w-4 h-4 sm:w-4.5 sm:h-4.5 transition-colors ${
                  langDropdownOpen ? 'text-[#FAF8F3]' : 'text-[#B08D57] dark:text-[#D4B47C]'
                }`} />
                <span className="text-xs font-black hidden sm:inline">
                  {languages.find((l) => l.code === lang)?.label || 'العربية'}
                </span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 dark:text-[#94A69E] transition-transform duration-200 ${
                  langDropdownOpen ? 'rotate-180 text-white' : ''
                }`} />
              </button>

              {/* Floating Language Menu */}
              {langDropdownOpen && (
                <div
                  className={`absolute mt-2 w-36 bg-white dark:bg-[#11211B] rounded-2xl shadow-xl dark:shadow-[0_10px_30px_rgba(0,0,0,0.5)] border border-slate-100 dark:border-[#C6A46C]/20 py-1.5 z-50 animate-in fade-in zoom-in-95 duration-150 ${
                    isRtl ? 'left-0 origin-top-left' : 'right-0 origin-top-right'
                  }`}
                >
                  {languages.map((l) => {
                    const isSelected = lang === l.code;
                    return (
                      <button
                        key={l.code}
                        type="button"
                        onClick={() => {
                          setLang(l.code);
                          setLangDropdownOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-bold transition-colors cursor-pointer text-start ${
                          isSelected
                            ? 'bg-[#1B4332]/10 dark:bg-[#1B4332]/40 text-[#1B4332] dark:text-[#D4B47C] font-black'
                            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#172D24] hover:text-slate-900 dark:hover:text-[#F3F5F4]'
                        }`}
                      >
                        <span>{l.label}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-[#B08D57] dark:text-[#D4B47C]" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </header>

        {/* WORKSPACE VIEWPORT - FULL Symmetrical Canvas */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-[#FAF8F3] dark:bg-[#0A1410] w-full transition-colors duration-300">
          {children}
        </main>
      </div>
    </div>
  );
}
