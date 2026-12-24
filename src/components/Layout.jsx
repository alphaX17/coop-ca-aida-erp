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
    <div className="erp-print-root flex h-screen bg-[#F7F6F2] dark:bg-[#0B1210] text-[#18221D] dark:text-[#ECEFED] overflow-hidden relative transition-colors duration-200">
      {/* Reset Confirmation Modal */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4">
          <div className="bg-white dark:bg-[#111B17] rounded-xl max-w-md w-full p-6 shadow-xl border border-[#E6E2DA] dark:border-[#1F2E28] space-y-4 text-start">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 flex items-center justify-center border border-amber-200/70 dark:border-amber-800/40 shrink-0">
                <AlertTriangle className="w-4.5 h-4.5" strokeWidth={1.75} />
              </div>
              <h3 className="text-base font-bold text-[#18221D] dark:text-[#ECEFED]">
                {t('resetTitle')}
              </h3>
            </div>
            <p className="text-sm text-[#5B6660] dark:text-[#8E9C94] leading-relaxed">
              {t('resetDesc')}
            </p>
            <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-[#E6E2DA] dark:border-[#1F2E28]">
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="h-9 px-4 rounded-lg border border-[#E6E2DA] dark:border-[#1F2E28] text-[#5B6660] dark:text-[#8E9C94] hover:bg-[#F7F6F2] dark:hover:bg-[#172520] font-semibold text-xs transition cursor-pointer"
              >
                {t('cancel')}
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="h-9 px-4 rounded-lg bg-[#9E7D45] hover:bg-[#7F6334] text-white font-semibold text-xs transition flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} />
                {t('confirmReset')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {resetSuccessToast && (
        <div className="fixed bottom-5 start-5 z-50 flex items-center gap-2.5 bg-[#143326] dark:bg-[#111B17] text-white px-4 py-2.5 rounded-lg shadow-lg border border-[#9E7D45]/40">
          <Check className="w-4 h-4 text-[#C6A46C]" strokeWidth={2} />
          <span className="text-xs font-semibold">{t('resetSuccess')}</span>
        </div>
      )}

      {/* Backdrop Overlay when drawer is open */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/45 backdrop-blur-[2px] transition-opacity duration-200 cursor-pointer"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* ARCHITECTURAL NAVIGATION DRAWER */}
      <aside
        className={`print:hidden fixed inset-y-0 z-50 w-72 bg-[#143326] dark:bg-[#0E1714] text-white flex flex-col border-e border-white/10 dark:border-[#1F2E28] shadow-2xl transition-transform duration-300 ease-in-out ${
          isRtl ? 'right-0' : 'left-0'
        } ${
          menuOpen
            ? 'translate-x-0'
            : isRtl
            ? 'translate-x-full'
            : '-translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="px-4 py-3.5 shrink-0 flex items-center justify-between border-b border-white/10 dark:border-[#1F2E28]">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-full bg-white p-1 ring-1 ring-[#C6A46C]/60 flex items-center justify-center shrink-0">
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
              <Scale className="w-4.5 h-4.5 text-[#143326] hidden" />
            </div>
            <div className="min-w-0 leading-tight">
              <span className="font-bold text-sm tracking-tight text-white block">
                COOP CA AÏDA
              </span>
              <p className="text-[10px] text-[#C6A46C] font-semibold tracking-wider uppercase">
                MAN • CÔTE D’IVOIRE
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="text-white/70 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition cursor-pointer shrink-0"
            aria-label="Close menu"
          >
            <X className="w-4.5 h-4.5" strokeWidth={1.75} />
          </button>
        </div>

        {/* 6 Navigation Modules */}
        <nav className="flex-1 px-2.5 py-3 space-y-1 overflow-y-auto">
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
                  transitionDelay: menuOpen ? `${index * 40}ms` : '0ms',
                }}
                className={`w-full group flex items-center justify-between px-3 py-2.5 rounded-lg text-[13px] transition-all duration-200 transform cursor-pointer ${
                  menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1.5'
                } ${
                  isActive
                    ? 'bg-white/12 text-white font-semibold border-s-2 border-[#C6A46C]'
                    : 'text-white/75 hover:text-white hover:bg-white/6 font-medium'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Icon
                    strokeWidth={1.65}
                    className={`w-4.5 h-4.5 shrink-0 transition-colors ${
                      isActive ? 'text-[#C6A46C]' : 'text-white/60 group-hover:text-white'
                    }`}
                  />
                  <span className="text-start">{t(item.labelKey)}</span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {badgeText && (
                    <span
                      className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-md tabular-nums ${
                        isActive
                          ? 'bg-[#C6A46C]/25 text-[#F3DFB8]'
                          : 'bg-white/10 text-white/80'
                      }`}
                    >
                      {badgeText}
                    </span>
                  )}
                  {isActive &&
                    (isRtl ? (
                      <ChevronLeft className="w-3.5 h-3.5 text-white/70" />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5 text-white/70" />
                    ))}
                </div>
              </button>
            );
          })}
        </nav>

        {/* Minimal Footer */}
        <div className="px-3 py-3 shrink-0 border-t border-white/10 dark:border-[#1F2E28]">
          <button
            type="button"
            onClick={() => {
              setShowResetConfirm(true);
              setMenuOpen(false);
            }}
            className="w-full flex items-center justify-center gap-2 h-9 px-3 rounded-lg border border-white/15 hover:border-[#C6A46C]/50 hover:bg-white/6 text-white/75 hover:text-white text-xs font-medium transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" strokeWidth={1.65} />
            <span>{t('resetTitle')}</span>
          </button>
        </div>
      </aside>

      {/* MAIN VIEWPORT */}
      <div className="erp-print-viewport flex-1 flex flex-col min-w-0 overflow-hidden bg-[#F7F6F2] dark:bg-[#0B1210] w-full transition-colors duration-200">
        {/* PRECISION HEADER */}
        <header className="print:hidden min-h-16 py-2 bg-white/95 dark:bg-[#111B17]/95 backdrop-blur-xs border-b border-[#E6E2DA] dark:border-[#1F2E28] px-3 sm:px-7 flex items-center justify-between gap-2 sm:gap-4 z-30 sticky top-0 w-full transition-colors duration-200">
          {/* Start: Hamburger + Brand + Active Section */}
          <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0 flex-1">
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="w-9 h-9 rounded-lg text-[#18221D] dark:text-[#ECEFED] hover:bg-[#F7F6F2] dark:hover:bg-[#172520] border border-[#E6E2DA] dark:border-[#1F2E28] shrink-0 flex items-center justify-center transition cursor-pointer"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? (
                <X className="w-4.5 h-4.5 text-[#9E7D45] dark:text-[#C6A46C]" strokeWidth={1.75} />
              ) : (
                <Menu className="w-4.5 h-4.5" strokeWidth={1.75} />
              )}
            </button>

            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              <div className="w-9 h-9 rounded-full bg-white p-1 ring-1 ring-[#C6A46C]/50 flex items-center justify-center shrink-0">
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
                <Scale className="w-4.5 h-4.5 text-[#143326] hidden" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-xs sm:text-sm tracking-tight text-[#18221D] dark:text-[#ECEFED] leading-tight whitespace-nowrap">
                    COOP CA AÏDA
                  </span>
                  <span className="text-[10px] text-[#7F6334] dark:text-[#C6A46C] font-semibold px-1.5 py-0.5 rounded bg-[#F2EFE9] dark:bg-[#172520] border border-[#E6E2DA] dark:border-[#1F2E28] hidden md:inline-block shrink-0">
                    DE MAN
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-[#5B6660] dark:text-[#8E9C94] leading-tight">
                  <span className="text-[#143326] dark:text-[#C6A46C] font-semibold">
                    {t(activeNavItem.labelKey)}
                  </span>
                  <span className="text-[#D5CFC2] dark:text-[#2A3B34] hidden lg:inline shrink-0">•</span>
                  <span className="text-[11px] text-[#7A847E] dark:text-[#7E8D85] hidden lg:inline">
                    {t(activeNavItem.subtitleKey)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* End: Sync Indicator + Lock + Theme + Language */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div
              className="hidden sm:flex items-center gap-1.5 h-9 px-2.5 rounded-lg bg-[#F7F6F2] dark:bg-[#0D1613] border border-[#E6E2DA] dark:border-[#1F2E28]"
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
                <RefreshCw className="w-3.5 h-3.5 text-amber-600 animate-spin" strokeWidth={1.75} />
              ) : (
                <Cloud
                  strokeWidth={1.75}
                  className={`w-3.5 h-3.5 ${
                    syncStatus === 'synced'
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : syncStatus === 'error'
                      ? 'text-rose-600'
                      : 'text-slate-400'
                  }`}
                />
              )}
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  syncStatus === 'synced'
                    ? 'bg-emerald-600'
                    : syncStatus === 'syncing'
                    ? 'bg-amber-500'
                    : syncStatus === 'error'
                    ? 'bg-rose-500'
                    : 'bg-slate-300'
                }`}
              />
            </div>

            <button
              type="button"
              onClick={disconnectCloud}
              className="w-9 h-9 rounded-lg border border-[#E6E2DA] dark:border-[#1F2E28] bg-white dark:bg-[#111B17] text-[#5B6660] dark:text-[#8E9C94] hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50/70 dark:hover:bg-rose-950/30 transition cursor-pointer flex items-center justify-center"
              title={lang === 'ar' ? 'قفل الموقع / تسجيل الخروج' : lang === 'fr' ? 'Verrouiller / Déconnexion' : 'Lock / Sign Out'}
              aria-label="Lock"
            >
              <LogOut className="w-4 h-4" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="w-9 h-9 rounded-lg border border-[#E6E2DA] dark:border-[#1F2E28] bg-white dark:bg-[#111B17] text-[#9E7D45] dark:text-[#C6A46C] hover:bg-[#F7F6F2] dark:hover:bg-[#172520] transition cursor-pointer flex items-center justify-center"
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
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4" strokeWidth={1.75} />
              ) : (
                <Moon className="w-4 h-4" strokeWidth={1.75} />
              )}
            </button>

            {/* Language Selector */}
            <div className="relative shrink-0" ref={langDropdownRef}>
              <button
                type="button"
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className={`h-9 flex items-center gap-1.5 px-2.5 sm:px-3 rounded-lg border text-xs font-semibold transition cursor-pointer ${
                  langDropdownOpen
                    ? 'bg-[#143326] text-white border-[#143326]'
                    : 'bg-white dark:bg-[#111B17] hover:bg-[#F7F6F2] dark:hover:bg-[#172520] text-[#18221D] dark:text-[#ECEFED] border-[#E6E2DA] dark:border-[#1F2E28]'
                }`}
                aria-label={lang === 'ar' ? 'تغيير اللغة' : lang === 'fr' ? 'Changer de langue' : 'Change language'}
                aria-expanded={langDropdownOpen}
              >
                <Globe
                  strokeWidth={1.75}
                  className={`w-4 h-4 ${langDropdownOpen ? 'text-white' : 'text-[#9E7D45] dark:text-[#C6A46C]'}`}
                />
                <span className="hidden sm:inline">
                  {languages.find((l) => l.code === lang)?.label || 'العربية'}
                </span>
                <ChevronDown
                  strokeWidth={1.75}
                  className={`w-3.5 h-3.5 opacity-60 transition-transform duration-200 ${
                    langDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {langDropdownOpen && (
                <div
                  className={`absolute mt-1.5 w-36 bg-white dark:bg-[#111B17] rounded-lg shadow-lg border border-[#E6E2DA] dark:border-[#1F2E28] py-1 z-50 ${
                    isRtl ? 'left-0' : 'right-0'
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
                        className={`w-full flex items-center justify-between px-3 py-2 text-xs transition cursor-pointer text-start ${
                          isSelected
                            ? 'bg-[#F7F6F2] dark:bg-[#172520] text-[#143326] dark:text-[#C6A46C] font-bold'
                            : 'text-[#5B6660] dark:text-[#8E9C94] hover:bg-[#F7F6F2] dark:hover:bg-[#172520] hover:text-[#18221D] dark:hover:text-[#ECEFED] font-medium'
                        }`}
                      >
                        <span>{l.label}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-[#9E7D45] dark:text-[#C6A46C]" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </header>

        {/* WORKSPACE */}
        <main className="erp-print-main flex-1 overflow-y-auto px-3.5 py-5 sm:p-6 lg:p-8 bg-[#F7F6F2] dark:bg-[#0B1210] w-full transition-colors duration-200">
          {children}
        </main>
      </div>
    </div>
  );
}
