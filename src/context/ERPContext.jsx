import React, { createContext, useContext, useState, useEffect, useMemo, useRef, useCallback } from 'react';

const STORAGE_KEY = 'coop_ca_aida_cocoa_v2';
const LANG_STORAGE_KEY = 'coop_aida_lang';
const THEME_STORAGE_KEY = 'coop_ca_aida_theme';
const CLOUD_STORAGE_KEY = 'coop_ca_aida_cloud';
export const DEFAULT_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbwqxMb7DrDqjMya9UH4_2V7AhFVv9Vjp6XfyMPlLdJyCXn89WmNujl9DGD_ZNzv-0xEeQ/exec';

// Trilingual UI Translations Dictionary
export const TRANSLATIONS = {
  ar: {
    appTitle: 'COOP CA AÏDA DE MAN',
    appSubtitle: 'نظام إدارة ومحاسبة تجارة وتصدير الكاكاو',
    registry: 'السجل التعاوني: RCCM 134-CI-MAN-21-B • مان، ساحل العاج',
    region: 'منطقة التونكبي (Région du Tonkpi) - ساحل العاج',
    statusActive: 'الموسم الحالي: نشط',

    // Navigation
    dashboard: 'لوحة القيادة الرئيسية',
    pisteurs: 'إدارة الوسطاء (Pisteurs)',
    farmers: 'المزارعون المباشرون',
    shipments: 'النقلات إلى الشركة',
    expenses: 'المصاريف والرواتب',
    summary: 'تقرير ختام الموسم',

    dashboardSub: 'المؤشرات التنفيذية، حركة المخزون والأرباح الحية للموسم',
    pisteursSub: 'متابعة السلف النقدية، استلامات الكاكاو والرصيد الصافي في الميدان',
    farmersSub: 'سجل التوريدات المباشرة من المزارعين والقرى والمدفوعات الفورية',
    shipmentsSub: 'شحنات الكاكاو إلى شركات التصدير في سان بيدرو، نسبة التراجع والأرباح',
    expensesSub: 'نفقات التشغيل، مستلزمات التعبئة، النقل وجدول رواتب الموظفين',
    summarySub: 'القوائم الختامية للموسم، صافي الأرباح المحققة وحركة الخزينة والبنك',

    // Top Header
    currentStock: 'مخزون المستودع الحالي',
    seasonProfit: 'صافي أرباح الموسم',
    capacity: 'السعة',
    kg: 'كغ',
    fcfa: 'فرنك CFA',

    // Reset Modal
    resetTitle: 'مسح جميع البيانات المحلية؟',
    resetDesc: 'سيتم تصفير جميع السجلات المعروضة (الوسطاء، المزارعون، الشحنات، المصاريف، والبنك). إذا كنت متصلاً بـ Google Sheets ستتم مزامنة التغييرات أيضاً.',
    confirmReset: 'تأكيد المسح',
    cancel: 'إلغاء',
    resetSuccess: 'تم مسح جميع البيانات بنجاح!',

    // KPIs & Sections
    kpiCollected: 'إجمالي المحصول المجمع',
    kpiCollectedSub: 'مجموع استلامات الوسطاء والمزارعين',
    kpiShipped: 'إجمالي المشحون للتصدير',
    kpiShippedSub: 'الوزن الأساسي لشاحنات سان بيدرو',
    kpiStock: 'المخزون المتبقي بالمستودع',
    kpiStockSub: 'مخزون حبوب الكاكاو الجاهزة للشحن',
    kpiPisteurAdvances: 'سلف الوسطاء الممنوحة',
    kpiPisteurAdvancesSub: 'إجمالي المبالغ المسلمة في الميدان',
    kpiPisteurBalance: 'رصيد السلف المعلقة بالميدان',
    kpiPisteurBalanceSub: 'سلف نقدية بانتظار توريد المحصول',
    kpiShipmentProfit: 'أرباح الشحنات المحققة',
    kpiShipmentProfitSub: 'بعد خصم التراجع، تكلفة الشراء والنقل',
    kpiExpenses: 'إجمالي المصاريف والرواتب',
    kpiExpensesSub: 'التشغيل + رواتب موظفي المستودع',
    kpiSeasonNetProfit: 'صافي فائض / ربح الموسم',
    kpiSeasonNetProfitSub: 'الأرباح التشغيلية الصافية للتعاونية',

    // Gauges & Financial Pulse
    warehouseStockGauge: 'المخزون الحالي بالمستودع',
    seasonProfitGauge: 'صافي أرباح الموسم',
    stockCapacity: 'الطاقة الاستيعابية للمستودع',
    targetProfit: 'الهدف الموسمي للأرباح',
    profitTarget10M: 'الهدف: 10 مليون FCFA',
    pisteursPulse: 'السيولة الموزعة بالخارج (سلف الوسطاء)',
    pisteursPulseSub: 'إجمالي الأموال المسلمة للوسطاء في الميدان لتأمين توريد الكاكاو',
    activePisteursInField: 'وسطاء نشطون بالميدان',
    bankFlow: 'حركة البنك والسيولة النقدية',
    bankFlowSub: 'صافي رصيد العمليات المصرفية والسيولة النقدية لموسم الكاكاو',
    netBankPosition: 'صافي الحركات البنكية',
    totalDeposits: 'إجمالي الإيداعات',
    totalWithdrawals: 'إجمالي السحوبات',
    addBankTx: 'تسجيل حركة بنكية',
    newBankTxTitle: 'تسجيل حركة بنكية جديدة',
    txType: 'نوع العملية المصرفية',
    deposit: 'إيداع بنكي (+)',
    withdrawal: 'سحب بنكي (-)',
    txAmount: 'المبلغ (FCFA)',
    txDate: 'تاريخ العملية',
    txRef: 'المرجع والبيان المصرفي',
    saveTx: 'حفظ المعاملة البنكية',

    // Tables & Badges
    pisteursCount: 'وسطاء معتمدين',
    farmersCount: 'مزارعين مباشرين',
    shipmentsCount: 'شحنات مصدرة',
    activeEmployees: 'موظفين بالمستودع',
    viewDetails: 'عرض التفاصيل',
    advanceStatus: 'حالة السلفة',
    settled: 'مسدد بالكامل',
    unsettled: 'رصيد معلق',
    destination: 'الوجهة / المشتري',
    baseWeight: 'الوزن الأساسي',
    shrinkage: 'نسبة التراجع',
    netRevenue: 'صافي العائد',
    profit: 'الربح',
  },

  fr: {
    appTitle: 'COOP CA AÏDA DE MAN',
    appSubtitle: 'Système de Gestion & Comptabilité Cacao',
    registry: 'RCCM: 134-CI-MAN-21-B • Man, Côte d\'Ivoire',
    region: 'Région du Tonkpi - Côte d\'Ivoire',
    statusActive: 'Campagne Active',

    // Navigation
    dashboard: 'Tableau de Bord',
    pisteurs: 'Répertoire des Pisteurs',
    farmers: 'Producteurs Directs',
    shipments: 'Expéditions & Ventes',
    expenses: 'Dépenses & Salaires',
    summary: 'Bilan de Campagne',

    dashboardSub: 'Indicateurs exécutifs, rotation des stocks et rentabilité de la campagne',
    pisteursSub: 'Suivi des avances de fonds, livraisons de fèves et solde net sur le terrain',
    farmersSub: 'Registre des achats directs bord-champ, villages et paiements instantanés',
    shipmentsSub: 'Camions expédiés aux exportateurs à San Pedro, réfaction et marges nettes',
    expensesSub: 'Charges d\'exploitation, sacs jute, logistique et paie du personnel',
    summarySub: 'Comptes de résultat de campagne, bénéfice net et trésorerie',

    // Top Header
    currentStock: 'Stock Magasin Actuel',
    seasonProfit: 'Bénéfice Net Campagne',
    capacity: 'Capacité',
    kg: 'kg',
    fcfa: 'FCFA',

    // Reset Modal
    resetTitle: 'Réinitialiser les données de démonstration ?',
    resetDesc: 'Toutes les données de la campagne de cacao de la COOP CA AÏDA DE MAN (pisteurs, producteurs, expéditions et charges) seront restaurées.',
    confirmReset: 'Confirmer la réinitialisation',
    cancel: 'Annuler',
    resetSuccess: 'Données de campagne de cacao réinitialisées avec succès !',

    // KPIs & Sections
    kpiCollected: 'Tonnage Total Collecté',
    kpiCollectedSub: 'Livraisons pisteurs et achats directs',
    kpiShipped: 'Tonnage Total Expédié',
    kpiShippedSub: 'Poids départ usines San Pedro',
    kpiStock: 'Stock Restant en Magasin',
    kpiStockSub: 'Fèves séchées prêtes pour expédition',
    kpiPisteurAdvances: 'Avances Totales Accordées',
    kpiPisteurAdvancesSub: 'Fonds décaissés sur le terrain',
    kpiPisteurBalance: 'Créances / Solde Pisteurs',
    kpiPisteurBalanceSub: 'Fonds en cours de couverture cacao',
    kpiShipmentProfit: 'Marge Brute sur Ventes',
    kpiShipmentProfitSub: 'Déduction réfaction, achat et fret',
    kpiExpenses: 'Charges Générales & Paie',
    kpiExpensesSub: 'Frais de magasin + salaires réglés',
    kpiSeasonNetProfit: 'Résultat Net de Campagne',
    kpiSeasonNetProfitSub: 'Excédent net disponible coopérative',

    // Gauges & Financial Pulse
    warehouseStockGauge: 'Stock Magasin Actuel',
    seasonProfitGauge: 'Bénéfice Net Campagne',
    stockCapacity: 'Capacité d\'entreposage magasin',
    targetProfit: 'Objectif de rentabilité',
    profitTarget10M: 'Cible: 10M FCFA',
    pisteursPulse: 'Fonds Décaissés Pisteurs',
    pisteursPulseSub: 'Avances de trésorerie sur le terrain pour la collecte des fèves bord-champ',
    activePisteursInField: 'Pisteurs actifs sur le terrain',
    bankFlow: 'Mouvements Bancaires & Trésorerie',
    bankFlowSub: 'Position nette des opérations bancaires de la campagne',
    netBankPosition: 'Solde Net Bancaire',
    totalDeposits: 'Total Dépôts',
    totalWithdrawals: 'Total Retraits',
    addBankTx: 'Nouvelle Opération',
    newBankTxTitle: 'Enregistrer une Opération Bancaire',
    txType: 'Type d\'opération',
    deposit: 'Dépôt / Virement (+)',
    withdrawal: 'Retrait / Chèque (-)',
    txAmount: 'Montant (FCFA)',
    txDate: 'Date',
    txRef: 'Référence & Libellé',
    saveTx: 'Enregistrer l\'opération',

    // Tables & Badges
    pisteursCount: 'pisteurs agréés',
    farmersCount: 'producteurs directs',
    shipmentsCount: 'expéditions usines',
    activeEmployees: 'personnel magasin',
    viewDetails: 'Consulter',
    advanceStatus: 'Statut Avance',
    settled: 'Couvert',
    unsettled: 'En cours',
    destination: 'Destination / Acheteur',
    baseWeight: 'Poids Départ',
    shrinkage: 'Réfaction',
    netRevenue: 'Produit Vente',
    profit: 'Marge Nette',
  },

  en: {
    appTitle: 'COOP CA AÏDA DE MAN',
    appSubtitle: 'Cocoa Trading & Export ERP System',
    registry: 'RCCM: 134-CI-MAN-21-B • Man, Côte d\'Ivoire',
    region: 'Tonkpi Region - Côte d\'Ivoire',
    statusActive: 'Active Season',

    // Navigation
    dashboard: 'Executive Dashboard',
    pisteurs: 'Pisteurs Directory',
    farmers: 'Direct Farmers',
    shipments: 'Shipments & Sales',
    expenses: 'Expenses & Payroll',
    summary: 'Season Summary',

    dashboardSub: 'Executive KPIs, warehouse inventory turns, and live season profitability',
    pisteursSub: 'Cash advances tracking, cocoa bean receipts, and net field balances',
    farmersSub: 'Direct farmgate deliveries, village tracking, and instant disbursements',
    shipmentsSub: 'Truck shipments to San Pedro exporters, shrinkage deduction, and margins',
    expensesSub: 'Operating overhead, jute bags, transport freight, and staff payroll',
    summarySub: 'Season financial statements, net income, and bank/treasury flow',

    // Top Header
    currentStock: 'Current Warehouse Stock',
    seasonProfit: 'Season Net Profit',
    capacity: 'Capacity',
    kg: 'kg',
    fcfa: 'FCFA',

    // Reset Modal
    resetTitle: 'Reset Cocoa Demo Data?',
    resetDesc: 'This will reset all season data for COOP CA AÏDA DE MAN (pisteurs, farmers, San Pedro shipments, and expenses) to the initial seed state.',
    confirmReset: 'Confirm Reset',
    cancel: 'Cancel',
    resetSuccess: 'Cocoa season demo data reset successfully!',

    // KPIs & Sections
    kpiCollected: 'Total Collected Weight',
    kpiCollectedSub: 'Pisteur deliveries + direct farmers',
    kpiShipped: 'Total Shipped Weight',
    kpiShippedSub: 'Base weight to San Pedro ports',
    kpiStock: 'Remaining Warehouse Stock',
    kpiStockSub: 'Dried cocoa beans ready to ship',
    kpiPisteurAdvances: 'Total Pisteur Advances',
    kpiPisteurAdvancesSub: 'Cash disbursed to the field',
    kpiPisteurBalance: 'Outstanding Pisteur Balance',
    kpiPisteurBalanceSub: 'Advances awaiting bean delivery',
    kpiShipmentProfit: 'Net Margin on Shipments',
    kpiShipmentProfitSub: 'After shrinkage, bean cost & freight',
    kpiExpenses: 'Operating Expenses & Payroll',
    kpiExpensesSub: 'Warehouse overhead + staff wages',
    kpiSeasonNetProfit: 'Season Net Profit',
    kpiSeasonNetProfitSub: 'Cooperative net bottom-line profit',

    // Gauges & Financial Pulse
    warehouseStockGauge: 'Current Warehouse Stock',
    seasonProfitGauge: 'Season Net Profit',
    stockCapacity: 'Warehouse storage capacity',
    targetProfit: 'Seasonal target profitability',
    profitTarget10M: 'Target: 10M FCFA',
    pisteursPulse: 'Disbursed Pisteur Advances',
    pisteursPulseSub: 'Cash advances currently in the field for cocoa bean procurement',
    activePisteursInField: 'Active Field Pisteurs',
    bankFlow: 'Bank Flow & Cash Position',
    bankFlowSub: 'Net balance of season bank transactions',
    netBankPosition: 'Net Bank Flow',
    totalDeposits: 'Total Deposits',
    totalWithdrawals: 'Total Withdrawals',
    addBankTx: 'New Transaction',
    newBankTxTitle: 'Record Bank Transaction',
    txType: 'Transaction Type',
    deposit: 'Bank Deposit (+)',
    withdrawal: 'Bank Withdrawal (-)',
    txAmount: 'Amount (FCFA)',
    txDate: 'Date',
    txRef: 'Reference & Description',
    saveTx: 'Save Transaction',

    // Tables & Badges
    pisteursCount: 'certified pisteurs',
    farmersCount: 'direct farmers',
    shipmentsCount: 'factory shipments',
    activeEmployees: 'warehouse staff',
    viewDetails: 'View Details',
    advanceStatus: 'Advance Status',
    settled: 'Fully Settled',
    unsettled: 'Outstanding',
    destination: 'Buyer / Destination',
    baseWeight: 'Base Weight',
    shrinkage: 'Shrinkage',
    netRevenue: 'Net Sales',
    profit: 'Net Profit',
  }
};

const ERPContext = createContext(null);

export const ERPProvider = ({ children }) => {
  // Executive Theme state ('light' | 'dark')
  const [theme, setTheme] = useState(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme === 'dark' || savedTheme === 'light') {
        return savedTheme;
      }
    } catch (e) {
      console.warn('Failed reading stored theme', e);
    }
    return 'light';
  });

  // Dynamic Dark Mode class synchronization on document.documentElement
  useEffect(() => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch (e) {
      console.error('Failed saving theme or updating document attributes', e);
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Trilingual state with instant language persistence
  const [lang, setLang] = useState(() => {
    try {
      const savedLang = localStorage.getItem(LANG_STORAGE_KEY);
      if (savedLang && (savedLang === 'ar' || savedLang === 'fr' || savedLang === 'en')) {
        return savedLang;
      }
    } catch (e) {
      console.warn('Failed reading stored language', e);
    }
    return 'ar'; // Default Arabic
  });

  // Dynamic RTL / LTR HTML document attribute synchronization
  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    } catch (e) {
      console.error('Failed saving language or updating document attributes', e);
    }
  }, [lang]);

  // Load state from localStorage under coop_ca_aida_cocoa_v2 (clean empty state — zero demo data)
  const [data, setData] = useState(() => {
    try {
      // Remove legacy demo key if present
      localStorage.removeItem('coop_ca_aida_cocoa_v1');
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.pisteurs && parsed.directFarmers && parsed.shipments) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Failed reading stored cocoa ERP data, initializing clean state.', e);
    }
    return {
      openingCapital: 0,
      warehouseCapacityKg: 300000,
      pisteurs: [],
      directFarmers: [],
      shipments: [],
      expenses: [],
      employees: [],
      bankTransactions: [],
      ownerWithdrawals: [],
    };
  });

  // Session-only cloud credentials (auto-locks when tab/browser closes)
  const [cloudConfig, setCloudConfig] = useState(() => {
    try {
      // Remove legacy persistent credential if present
      localStorage.removeItem(CLOUD_STORAGE_KEY);
      const saved = sessionStorage.getItem(CLOUD_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          url: parsed.url || DEFAULT_SCRIPT_URL,
          secret: parsed.secret || '',
        };
      }
    } catch {
      // ignore storage errors
    }
    return { url: DEFAULT_SCRIPT_URL, secret: '' };
  });

  // Strict server-verified authentication flag (never trusted from storage alone)
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const [syncStatus, setSyncStatus] = useState(() =>
    cloudConfig.url && cloudConfig.secret ? 'idle' : 'unconfigured'
  );
  const [syncError, setSyncError] = useState('');
  const [showCloudModal, setShowCloudModal] = useState(false);

  const cloudReadyRef = useRef(false);
  const skipNextPushRef = useRef(false);
  const pushTimerRef = useRef(null);

  const callScript = useCallback(async (url, secret, action, extra = {}) => {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action, secret, ...extra }),
    });
    const json = await res.json();
    if (!json || json.ok === false) {
      throw new Error((json && json.error) || 'Request failed');
    }
    return json;
  }, []);

  const syncFromCloud = useCallback(
    async (overrideUrl, overrideSecret) => {
      const url = (overrideUrl !== undefined ? overrideUrl : cloudConfig.url).trim();
      const secret = overrideSecret !== undefined ? overrideSecret : cloudConfig.secret;
      if (!url || !secret) {
        setIsAuthenticated(false);
        setSyncStatus('unconfigured');
        return false;
      }
      setSyncStatus('syncing');
      setSyncError('');
      try {
        const result = await callScript(url, secret, 'getAll');
        const remote = result.data || {};
        skipNextPushRef.current = true;
        setData({
          openingCapital: Number(remote.openingCapital || 0),
          warehouseCapacityKg: Number(remote.warehouseCapacityKg || 300000),
          pisteurs: Array.isArray(remote.pisteurs) ? remote.pisteurs : [],
          directFarmers: Array.isArray(remote.directFarmers) ? remote.directFarmers : [],
          shipments: Array.isArray(remote.shipments) ? remote.shipments : [],
          expenses: Array.isArray(remote.expenses) ? remote.expenses : [],
          employees: Array.isArray(remote.employees) ? remote.employees : [],
          bankTransactions: Array.isArray(remote.bankTransactions) ? remote.bankTransactions : [],
          ownerWithdrawals: Array.isArray(remote.ownerWithdrawals) ? remote.ownerWithdrawals : [],
        });
        cloudReadyRef.current = true;
        setIsAuthenticated(true);
        setSyncStatus('synced');
        return true;
      } catch (err) {
        cloudReadyRef.current = false;
        setIsAuthenticated(false);
        setSyncStatus('error');
        setSyncError(String(err.message || err));
        return false;
      }
    },
    [callScript, cloudConfig.secret, cloudConfig.url]
  );

  const connectCloud = useCallback(
    async (url, secret) => {
      const cleanUrl = (url || DEFAULT_SCRIPT_URL).trim();
      const cleanSecret = (secret || '').trim();
      const ok = await syncFromCloud(cleanUrl, cleanSecret);
      if (ok) {
        const nextCfg = { url: cleanUrl, secret: cleanSecret };
        setCloudConfig(nextCfg);
        try {
          sessionStorage.setItem(CLOUD_STORAGE_KEY, JSON.stringify(nextCfg));
        } catch {
          // ignore storage errors
        }
      }
      return ok;
    },
    [syncFromCloud]
  );

  const disconnectCloud = useCallback(() => {
    cloudReadyRef.current = false;
    setIsAuthenticated(false);
    const nextCfg = { url: DEFAULT_SCRIPT_URL, secret: '' };
    setCloudConfig(nextCfg);
    setSyncStatus('unconfigured');
    setSyncError('');
    try {
      sessionStorage.removeItem(CLOUD_STORAGE_KEY);
      localStorage.removeItem(CLOUD_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  }, []);

  const askAI = useCallback(
    async (question) => {
      if (!cloudConfig.url || !cloudConfig.secret) {
        throw new Error('CLOUD_NOT_CONFIGURED');
      }
      const res = await callScript(cloudConfig.url, cloudConfig.secret, 'askAI', {
        question,
        lang,
      });
      return res.answer;
    },
    [callScript, cloudConfig.secret, cloudConfig.url, lang]
  );

  // Auto-pull from Google Sheets once on startup if credentials are already saved
  useEffect(() => {
    if (cloudConfig.url && cloudConfig.secret && !cloudReadyRef.current) {
      syncFromCloud();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persist state updates to localStorage & auto-push to Google Sheets when connected
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.error('Failed saving cocoa ERP data to localStorage', e);
    }

    if (!cloudReadyRef.current || !cloudConfig.url || !cloudConfig.secret) return;
    if (skipNextPushRef.current) {
      skipNextPushRef.current = false;
      return;
    }

    if (pushTimerRef.current) clearTimeout(pushTimerRef.current);
    pushTimerRef.current = setTimeout(async () => {
      setSyncStatus('syncing');
      setSyncError('');
      try {
        await callScript(cloudConfig.url, cloudConfig.secret, 'saveAll', { data });
        setSyncStatus('synced');
      } catch (err) {
        setSyncStatus('error');
        setSyncError(String(err.message || err));
      }
    }, 650);

    return () => {
      if (pushTimerRef.current) clearTimeout(pushTimerRef.current);
    };
  }, [callScript, cloudConfig.secret, cloudConfig.url, data]);

  // Reset / Clear all data cleanly (no demo seed data!)
  const resetDemoData = () => {
    const emptyState = {
      openingCapital: 0,
      warehouseCapacityKg: 300000,
      pisteurs: [],
      directFarmers: [],
      shipments: [],
      expenses: [],
      employees: [],
      bankTransactions: [],
      ownerWithdrawals: [],
    };
    setData(emptyState);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(emptyState));
  };

  // Clear all data for clean real-world entry
  const clearAllData = () => {
    const emptyState = {
      openingCapital: 0,
      warehouseCapacityKg: 300000,
      pisteurs: [],
      directFarmers: [],
      shipments: [],
      expenses: [],
      employees: [],
      bankTransactions: [],
      ownerWithdrawals: [],
    };
    setData(emptyState);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(emptyState));
  };

  const updateSettings = (settings) => {
    setData((prev) => ({
      ...prev,
      openingCapital:
        settings.openingCapital !== undefined ? Number(settings.openingCapital || 0) : prev.openingCapital,
      warehouseCapacityKg:
        settings.warehouseCapacityKg !== undefined
          ? Number(settings.warehouseCapacityKg || 0)
          : prev.warehouseCapacityKg,
    }));
  };

  // Pisteurs CRUD
  const addPisteur = (pisteur) => {
    const id = 'pst-' + Date.now();
    setData((prev) => ({
      ...prev,
      pisteurs: [
        {
          id,
          name: pisteur.name.trim(),
          phone: (pisteur.phone || '').trim(),
          zone: (pisteur.zone || '').trim(),
          advances: [],
          deliveries: [],
        },
        ...(prev.pisteurs || []),
      ],
    }));
    return id;
  };

  const deletePisteur = (id) => {
    setData((prev) => ({
      ...prev,
      pisteurs: (prev.pisteurs || []).filter((p) => p.id !== id),
    }));
  };

  const addPisteurAdvance = (pisteurId, advance) => {
    setData((prev) => ({
      ...prev,
      pisteurs: (prev.pisteurs || []).map((p) =>
        p.id === pisteurId
          ? {
              ...p,
              advances: [
                {
                  id: 'adv-' + Date.now(),
                  date: advance.date || new Date().toISOString().split('T')[0],
                  amount: Number(advance.amount || 0),
                  note: (advance.note || '').trim(),
                },
                ...(p.advances || []),
              ],
            }
          : p
      ),
    }));
  };

  const deletePisteurAdvance = (pisteurId, advanceId) => {
    setData((prev) => ({
      ...prev,
      pisteurs: (prev.pisteurs || []).map((p) =>
        p.id === pisteurId
          ? { ...p, advances: (p.advances || []).filter((a) => a.id !== advanceId) }
          : p
      ),
    }));
  };

  const addPisteurDelivery = (pisteurId, delivery) => {
    setData((prev) => ({
      ...prev,
      pisteurs: (prev.pisteurs || []).map((p) =>
        p.id === pisteurId
          ? {
              ...p,
              deliveries: [
                {
                  id: 'del-' + Date.now(),
                  date: delivery.date || new Date().toISOString().split('T')[0],
                  weightKg: Number(delivery.weightKg || 0),
                  pricePerKg: Number(delivery.pricePerKg || 0),
                },
                ...(p.deliveries || []),
              ],
            }
          : p
      ),
    }));
  };

  const deletePisteurDelivery = (pisteurId, deliveryId) => {
    setData((prev) => ({
      ...prev,
      pisteurs: (prev.pisteurs || []).map((p) =>
        p.id === pisteurId
          ? { ...p, deliveries: (p.deliveries || []).filter((d) => d.id !== deliveryId) }
          : p
      ),
    }));
  };

  // Direct Farmers CRUD
  const addFarmer = (farmer) => {
    const id = 'frm-' + Date.now();
    setData((prev) => ({
      ...prev,
      directFarmers: [
        {
          id,
          name: farmer.name.trim(),
          phone: (farmer.phone || '').trim(),
          village: (farmer.village || '').trim(),
          deliveries: [],
        },
        ...(prev.directFarmers || []),
      ],
    }));
    return id;
  };

  const deleteFarmer = (id) => {
    setData((prev) => ({
      ...prev,
      directFarmers: (prev.directFarmers || []).filter((f) => f.id !== id),
    }));
  };

  const addFarmerDelivery = (farmerId, delivery) => {
    setData((prev) => ({
      ...prev,
      directFarmers: (prev.directFarmers || []).map((f) =>
        f.id === farmerId
          ? {
              ...f,
              deliveries: [
                {
                  id: 'del-f-' + Date.now(),
                  date: delivery.date || new Date().toISOString().split('T')[0],
                  weightKg: Number(delivery.weightKg || 0),
                  pricePerKg: Number(delivery.pricePerKg || 0),
                  amountPaid: Number(delivery.amountPaid || 0),
                },
                ...(f.deliveries || []),
              ],
            }
          : f
      ),
    }));
  };

  const deleteFarmerDelivery = (farmerId, deliveryId) => {
    setData((prev) => ({
      ...prev,
      directFarmers: (prev.directFarmers || []).map((f) =>
        f.id === farmerId
          ? { ...f, deliveries: (f.deliveries || []).filter((d) => d.id !== deliveryId) }
          : f
      ),
    }));
  };

  const updateFarmerDeliveryPayment = (farmerId, deliveryId, newAmountPaid) => {
    setData((prev) => ({
      ...prev,
      directFarmers: (prev.directFarmers || []).map((f) =>
        f.id === farmerId
          ? {
              ...f,
              deliveries: (f.deliveries || []).map((d) =>
                d.id === deliveryId ? { ...d, amountPaid: Number(newAmountPaid || 0) } : d
              ),
            }
          : f
      ),
    }));
  };

  // Shipments CRUD
  const addShipment = (shipment) => {
    setData((prev) => ({
      ...prev,
      shipments: [
        {
          id: 'shp-' + Date.now(),
          date: shipment.date || new Date().toISOString().split('T')[0],
          destination: (shipment.destination || '').trim(),
          baseWeightKg: Number(shipment.baseWeightKg || 0),
          shrinkagePct: Number(shipment.shrinkagePct || 0),
          purchasePricePerKg: Number(shipment.purchasePricePerKg || 0),
          salePricePerKg: Number(shipment.salePricePerKg || 0),
          transportCost: Number(shipment.transportCost || 0),
        },
        ...(prev.shipments || []),
      ],
    }));
  };

  const deleteShipment = (id) => {
    setData((prev) => ({
      ...prev,
      shipments: (prev.shipments || []).filter((s) => s.id !== id),
    }));
  };

  // Expenses CRUD
  const addExpense = (expense) => {
    setData((prev) => ({
      ...prev,
      expenses: [
        {
          id: 'exp-' + Date.now(),
          date: expense.date || new Date().toISOString().split('T')[0],
          category: (expense.category || '').trim(),
          description: (expense.description || '').trim(),
          amount: Number(expense.amount || 0),
        },
        ...(prev.expenses || []),
      ],
    }));
  };

  const deleteExpense = (id) => {
    setData((prev) => ({
      ...prev,
      expenses: (prev.expenses || []).filter((e) => e.id !== id),
    }));
  };

  // Employees & Payroll CRUD
  const addEmployee = (emp) => {
    setData((prev) => ({
      ...prev,
      employees: [
        {
          id: 'emp-' + Date.now(),
          name: emp.name.trim(),
          role: (emp.role || '').trim(),
          monthlySalary: Number(emp.monthlySalary || 0),
          payments: [],
        },
        ...(prev.employees || []),
      ],
    }));
  };

  const deleteEmployee = (id) => {
    setData((prev) => ({
      ...prev,
      employees: (prev.employees || []).filter((e) => e.id !== id),
    }));
  };

  const addEmployeePayment = (employeeId, payment) => {
    setData((prev) => ({
      ...prev,
      employees: (prev.employees || []).map((e) =>
        e.id === employeeId
          ? {
              ...e,
              payments: [
                {
                  id: 'pay-' + Date.now(),
                  date: payment.date || new Date().toISOString().split('T')[0],
                  month: (payment.month || '').trim(),
                  amount: Number(payment.amount || 0),
                },
                ...(e.payments || []),
              ],
            }
          : e
      ),
    }));
  };

  const deleteEmployeePayment = (employeeId, paymentId) => {
    setData((prev) => ({
      ...prev,
      employees: (prev.employees || []).map((e) =>
        e.id === employeeId
          ? { ...e, payments: (e.payments || []).filter((p) => p.id !== paymentId) }
          : e
      ),
    }));
  };

  // Add bank transaction action
  const addBankTransaction = (transaction) => {
    setData((prev) => ({
      ...prev,
      bankTransactions: [
        {
          id: 'bnk-' + Date.now(),
          date: transaction.date || new Date().toISOString().split('T')[0],
          type: transaction.type, // 'deposit' | 'withdrawal'
          amount: Number(transaction.amount || 0),
          reference: transaction.reference || '',
        },
        ...(prev.bankTransactions || []),
      ],
    }));
  };

  const deleteBankTransaction = (id) => {
    setData((prev) => ({
      ...prev,
      bankTransactions: (prev.bankTransactions || []).filter((b) => b.id !== id),
    }));
  };

  // Owner Withdrawals CRUD
  const addOwnerWithdrawal = (withdrawal) => {
    setData((prev) => ({
      ...prev,
      ownerWithdrawals: [
        {
          id: 'own-' + Date.now(),
          date: withdrawal.date || new Date().toISOString().split('T')[0],
          amount: Number(withdrawal.amount || 0),
          note: (withdrawal.note || '').trim(),
        },
        ...(prev.ownerWithdrawals || []),
      ],
    }));
  };

  const deleteOwnerWithdrawal = (id) => {
    setData((prev) => ({
      ...prev,
      ownerWithdrawals: (prev.ownerWithdrawals || []).filter((o) => o.id !== id),
    }));
  };

  // Translation helper function
  const t = (key) => {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.ar;
    return dict[key] || TRANSLATIONS.ar[key] || key;
  };

  /**
   * Currency formatting helper: whole integer in FCFA with clean space separators
   * e.g., 18 500 000 FCFA
   */
  const formatCurrency = (amount) => {
    const num = Math.round(Number(amount || 0));
    const formatted = Math.abs(num).toLocaleString('fr-FR').replace(/\u202f/g, ' ');
    const res = num < 0 ? `-${formatted} FCFA` : `${formatted} FCFA`;
    return `\u200E${res}`;
  };

  /**
   * Weight formatting helper: whole integer in kg with clean space separators
   * e.g., 42 850 kg
   */
  const formatWeight = (kg) => {
    const num = Math.round(Number(kg || 0));
    const formatted = num.toLocaleString('fr-FR').replace(/\u202f/g, ' ');
    return `\u200E${formatted} kg`;
  };

  // Real-time Cocoa Financial & Warehouse Accounting Formulas Engine
  const kpis = useMemo(() => {
    const {
      warehouseCapacityKg,
      pisteurs = [],
      directFarmers = [],
      shipments = [],
      expenses = [],
      employees = [],
      bankTransactions = [],
      ownerWithdrawals = [],
    } = data;

    // 1. Total Weight Collected from Pisteurs
    const totalPisteurWeightKg = pisteurs.reduce((sum, p) => {
      const pWeight = (p.deliveries || []).reduce((dSum, d) => dSum + Number(d.weightKg || 0), 0);
      return sum + pWeight;
    }, 0);

    // 2. Total Weight Collected Directly from Farmers
    const totalFarmerWeightKg = directFarmers.reduce((sum, f) => {
      const fWeight = (f.deliveries || []).reduce((dSum, d) => dSum + Number(d.weightKg || 0), 0);
      return sum + fWeight;
    }, 0);

    // Total Collected Weight (Kg)
    const totalCollectedWeightKg = totalPisteurWeightKg + totalFarmerWeightKg;

    // 3. Total Shipped Base Weight (Kg)
    const totalShippedBaseWeightKg = shipments.reduce((sum, s) => sum + Number(s.baseWeightKg || 0), 0);

    // 4. Current Warehouse Stock (Kg)
    const currentStockKg = Math.max(0, totalCollectedWeightKg - totalShippedBaseWeightKg);
    const warehouseFillPct = warehouseCapacityKg > 0 ? (currentStockKg / warehouseCapacityKg) * 100 : 0;

    // 5. Pisteur Advances vs Value Delivered
    const totalPisteurAdvances = pisteurs.reduce((sum, p) => {
      const advTotal = (p.advances || []).reduce((aSum, a) => aSum + Number(a.amount || 0), 0);
      return sum + advTotal;
    }, 0);

    const totalPisteurDeliveredValue = pisteurs.reduce((sum, p) => {
      const valTotal = (p.deliveries || []).reduce(
        (dSum, d) => dSum + Number(d.weightKg || 0) * Number(d.pricePerKg || 0),
        0
      );
      return sum + valTotal;
    }, 0);

    // Net Pisteur Balance: outstanding advance funds in the field
    const netPisteurBalance = totalPisteurAdvances - totalPisteurDeliveredValue;

    // 6. Direct Farmers Accounting
    const totalFarmerDeliveredValue = directFarmers.reduce((sum, f) => {
      const valTotal = (f.deliveries || []).reduce(
        (dSum, d) => dSum + Number(d.weightKg || 0) * Number(d.pricePerKg || 0),
        0
      );
      return sum + valTotal;
    }, 0);

    const totalFarmerAmountPaid = directFarmers.reduce((sum, f) => {
      const paidTotal = (f.deliveries || []).reduce((pSum, d) => pSum + Number(d.amountPaid || 0), 0);
      return sum + paidTotal;
    }, 0);

    const farmerPayables = Math.max(0, totalFarmerDeliveredValue - totalFarmerAmountPaid);

    // 7. Shipments Calculations (Accounting for shrinkage & transport)
    let totalShipmentsGrossRevenue = 0;
    let totalShipmentsPurchaseCost = 0;
    let totalShipmentsTransportCost = 0;
    let totalShipmentsNetProfit = 0;

    const detailedShipments = shipments.map((s) => {
      const baseWt = Number(s.baseWeightKg || 0);
      const shrinkage = Number(s.shrinkagePct || 0);
      const effectiveWeightKg = baseWt * (1 - shrinkage / 100);
      const grossRevenue = effectiveWeightKg * Number(s.salePricePerKg || 0);
      const purchaseCost = baseWt * Number(s.purchasePricePerKg || 0);
      const transport = Number(s.transportCost || 0);
      const netProfit = grossRevenue - purchaseCost - transport;

      totalShipmentsGrossRevenue += grossRevenue;
      totalShipmentsPurchaseCost += purchaseCost;
      totalShipmentsTransportCost += transport;
      totalShipmentsNetProfit += netProfit;

      return {
        ...s,
        effectiveWeightKg,
        grossRevenue,
        purchaseCost,
        netProfit,
      };
    });

    // 8. General Overhead Expenses & Staff Payroll
    const totalOperatingExpenses = expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);

    const totalPaidSalaries = employees.reduce((sum, emp) => {
      const paidTotal = (emp.payments || []).reduce((pSum, p) => pSum + Number(p.amount || 0), 0);
      return sum + paidTotal;
    }, 0);

    const totalGeneralExpenses = totalOperatingExpenses + totalPaidSalaries;

    // 9. Season Net Profit: Total Shipments Net Profit - Operating Expenses & Payroll
    const seasonNetProfit = totalShipmentsNetProfit - totalGeneralExpenses;

    // 10. Bank Transactions
    const totalBankDeposits = bankTransactions
      .filter((b) => b.type === 'deposit')
      .reduce((sum, b) => sum + Number(b.amount || 0), 0);

    const totalBankWithdrawals = bankTransactions
      .filter((b) => b.type === 'withdrawal')
      .reduce((sum, b) => sum + Number(b.amount || 0), 0);

    const netBankBalance = totalBankDeposits - totalBankWithdrawals;

    const totalOwnerWithdrawals = ownerWithdrawals.reduce((sum, o) => sum + Number(o.amount || 0), 0);

    return {
      openingCapital: Number(data.openingCapital || 0),
      warehouseCapacityKg,
      totalCollectedWeightKg,
      totalPisteurWeightKg,
      totalFarmerWeightKg,
      totalShippedBaseWeightKg,
      currentStockKg,
      warehouseFillPct,
      totalPisteurAdvances,
      totalPisteurDeliveredValue,
      netPisteurBalance,
      totalFarmerDeliveredValue,
      totalFarmerAmountPaid,
      farmerPayables,
      detailedShipments,
      totalShipmentsGrossRevenue,
      totalShipmentsPurchaseCost,
      totalShipmentsTransportCost,
      totalShipmentsNetProfit,
      totalOperatingExpenses,
      totalPaidSalaries,
      totalGeneralExpenses,
      seasonNetProfit,
      totalBankDeposits,
      totalBankWithdrawals,
      netBankBalance,
      totalOwnerWithdrawals,
      pisteursCount: pisteurs.length,
      farmersCount: directFarmers.length,
      shipmentsCount: shipments.length,
      employeesCount: employees.length,
      expensesCount: expenses.length,
    };
  }, [data]);

  const value = {
    // State collections
    data,
    openingCapital: Number(data.openingCapital || 0),
    warehouseCapacityKg: Number(data.warehouseCapacityKg || 300000),
    pisteurs: data.pisteurs,
    directFarmers: data.directFarmers,
    shipments: data.shipments,
    expenses: data.expenses,
    employees: data.employees,
    bankTransactions: data.bankTransactions,
    ownerWithdrawals: data.ownerWithdrawals,

    // Language & Internationalization
    lang,
    setLang,
    t,

    // Executive Theme System
    theme,
    setTheme,
    toggleTheme,

    // Financial & Weight formatting helpers
    formatCurrency,
    formatWeight,

    // Computed real-time KPIs
    kpis,

    // Administration & Settings
    resetDemoData,
    clearAllData,
    updateSettings,

    // Cloud & session authentication
    cloudConfig,
    isAuthenticated,
    syncStatus,
    syncError,
    showCloudModal,
    setShowCloudModal,
    connectCloud,
    disconnectCloud,
    syncFromCloud,
    askAI,

    // Pisteurs actions
    addPisteur,
    deletePisteur,
    addPisteurAdvance,
    deletePisteurAdvance,
    addPisteurDelivery,
    deletePisteurDelivery,

    // Direct Farmers actions
    addFarmer,
    deleteFarmer,
    addFarmerDelivery,
    deleteFarmerDelivery,
    updateFarmerDeliveryPayment,

    // Shipments actions
    addShipment,
    deleteShipment,

    // Expenses actions
    addExpense,
    deleteExpense,

    // Employees & Payroll actions
    addEmployee,
    deleteEmployee,
    addEmployeePayment,
    deleteEmployeePayment,

    // Bank & Owner actions
    addBankTransaction,
    deleteBankTransaction,
    addOwnerWithdrawal,
    deleteOwnerWithdrawal,
  };

  return <ERPContext.Provider value={value}>{children}</ERPContext.Provider>;
};

export const useERP = () => {
  const context = useContext(ERPContext);
  if (!context) {
    throw new Error('useERP must be used within an ERPProvider');
  }
  return context;
};

export default ERPContext;
