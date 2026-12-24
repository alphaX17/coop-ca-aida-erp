import React, { useState } from 'react';
import {
  UserPlus,
  Search,
  Banknote,
  Scale,
  Trash2,
  X,
  Phone,
  MapPin,
  ChevronDown,
  ChevronUp,
  UserCheck,
  Check,
} from 'lucide-react';
import { useERP } from '../context/ERPContext';

const COPY = {
  ar: {
    title: 'إدارة الوسطاء (Pisteurs)',
    subtitle: 'إضافة الوسطاء، تسجيل السلف النقدية، واستلامات الكاكاو مع حساب الرصيد الصافي فورياً',
    addPisteur: 'إضافة وسيط',
    search: 'ابحث بالاسم أو المنطقة...',
    emptyTitle: 'لا يوجد وسطاء مسجلون بعد',
    emptyDesc: 'ابدأ بإضافة أول وسيط لتتبع السلف النقدية وتوريدات الكاكاو.',
    count: 'عدد الوسطاء',
    totalAdvances: 'إجمالي السلف',
    totalDelivered: 'قيمة التوريدات',
    netBalance: 'الرصيد الصافي بالميدان',
    name: 'اسم الوسيط',
    phone: 'رقم الهاتف',
    zone: 'منطقة التجميع',
    save: 'حفظ',
    cancel: 'إلغاء',
    addAdvance: 'سلفة نقدية',
    addDelivery: 'استلام كاكاو',
    date: 'التاريخ',
    amount: 'المبلغ (FCFA)',
    note: 'ملاحظة',
    weightKg: 'الوزن (kg)',
    pricePerKg: 'السعر للكيلو (FCFA)',
    advancesHistory: 'سجل السلف النقدية',
    deliveriesHistory: 'سجل استلامات الكاكاو',
    noEntries: 'لا توجد حركات مسجلة',
    owedToCoop: 'سلفة معلقة',
    owedToPisteur: 'مستحق له',
    settled: 'مسدد',
    deleteConfirm: 'هل أنت متأكد من حذف هذا الوسيط وجميع حركاته؟',
    details: 'التفاصيل والحركات',
    hide: 'إخفاء',
    toastSaved: 'تم الحفظ بنجاح',
    zonePlaceholder: 'مثال: Man / Sangouiné',
    namePlaceholder: 'الاسم الكامل للوسيط',
  },
  fr: {
    title: 'Répertoire des Pisteurs',
    subtitle: 'Ajoutez vos pisteurs, enregistrez les avances et livraisons de cacao avec solde en temps réel',
    addPisteur: 'Nouveau Pisteur',
    search: 'Rechercher par nom ou zone...',
    emptyTitle: 'Aucun pisteur enregistré',
    emptyDesc: 'Ajoutez votre premier pisteur pour suivre les avances et livraisons.',
    count: 'Pisteurs',
    totalAdvances: 'Total Avances',
    totalDelivered: 'Valeur Livrée',
    netBalance: 'Solde Net Terrain',
    name: 'Nom complet',
    phone: 'Téléphone',
    zone: 'Zone de collecte',
    save: 'Enregistrer',
    cancel: 'Annuler',
    addAdvance: 'Avance',
    addDelivery: 'Livraison',
    date: 'Date',
    amount: 'Montant (FCFA)',
    note: 'Note',
    weightKg: 'Poids (kg)',
    pricePerKg: 'Prix / kg (FCFA)',
    advancesHistory: 'Historique des avances',
    deliveriesHistory: 'Historique des livraisons',
    noEntries: 'Aucune opération enregistrée',
    owedToCoop: 'Avance en cours',
    owedToPisteur: 'Solde dû',
    settled: 'Soldé',
    deleteConfirm: 'Supprimer ce pisteur et tout son historique ?',
    details: 'Détails',
    hide: 'Masquer',
    toastSaved: 'Enregistré avec succès',
    zonePlaceholder: 'Ex: Man / Sangouiné',
    namePlaceholder: 'Nom complet du pisteur',
  },
  en: {
    title: 'Pisteurs Directory',
    subtitle: 'Add field buyers, record cash advances and cocoa deliveries with real-time balances',
    addPisteur: 'Add Pisteur',
    search: 'Search by name or zone...',
    emptyTitle: 'No pisteurs recorded yet',
    emptyDesc: 'Add your first pisteur to start tracking advances and cocoa deliveries.',
    count: 'Pisteurs',
    totalAdvances: 'Total Advances',
    totalDelivered: 'Delivered Value',
    netBalance: 'Net Field Balance',
    name: 'Full Name',
    phone: 'Phone Number',
    zone: 'Collection Zone',
    save: 'Save',
    cancel: 'Cancel',
    addAdvance: 'Cash Advance',
    addDelivery: 'Cocoa Delivery',
    date: 'Date',
    amount: 'Amount (FCFA)',
    note: 'Note',
    weightKg: 'Weight (kg)',
    pricePerKg: 'Price / kg (FCFA)',
    advancesHistory: 'Advances History',
    deliveriesHistory: 'Deliveries History',
    noEntries: 'No entries recorded',
    owedToCoop: 'Pending advance',
    owedToPisteur: 'Payable to buyer',
    settled: 'Settled',
    deleteConfirm: 'Delete this pisteur and all their records?',
    details: 'Details',
    hide: 'Hide',
    toastSaved: 'Saved successfully',
    zonePlaceholder: 'e.g. Man / Sangouiné',
    namePlaceholder: 'Pisteur full name',
  },
};

export default function Pisteurs() {
  const {
    pisteurs,
    kpis,
    lang,
    formatCurrency,
    formatWeight,
    addPisteur,
    deletePisteur,
    addPisteurAdvance,
    deletePisteurAdvance,
    addPisteurDelivery,
    deletePisteurDelivery,
  } = useERP();
  const c = COPY[lang] || COPY.ar;

  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState(null);
  const [toast, setToast] = useState(false);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newZone, setNewZone] = useState('');

  const [txModal, setTxModal] = useState(null);
  const [txDate, setTxDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [txAmount, setTxAmount] = useState('');
  const [txNote, setTxNote] = useState('');
  const [txWeight, setTxWeight] = useState('');
  const [txPrice, setTxPrice] = useState('1500');

  const triggerToast = () => {
    setToast(true);
    setTimeout(() => setToast(false), 2500);
  };

  const filtered = pisteurs.filter((p) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      (p.zone || '').toLowerCase().includes(q) ||
      (p.phone || '').toLowerCase().includes(q)
    );
  });

  const handleCreatePisteur = (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const id = addPisteur({ name: newName, phone: newPhone, zone: newZone });
    setExpandedId(id);
    setNewName('');
    setNewPhone('');
    setNewZone('');
    setShowAddModal(false);
    triggerToast();
  };

  const openTxModal = (type, pisteur) => {
    setTxDate(new Date().toISOString().split('T')[0]);
    setTxAmount('');
    setTxNote('');
    setTxWeight('');
    setTxPrice('1500');
    setTxModal({ type, pisteur });
  };

  const handleTxSubmit = (e) => {
    e.preventDefault();
    if (!txModal) return;
    if (txModal.type === 'advance') {
      if (!txAmount || Number(txAmount) <= 0) return;
      addPisteurAdvance(txModal.pisteur.id, {
        date: txDate,
        amount: Number(txAmount),
        note: txNote,
      });
    } else {
      if (!txWeight || Number(txWeight) <= 0 || !txPrice || Number(txPrice) <= 0) return;
      addPisteurDelivery(txModal.pisteur.id, {
        date: txDate,
        weightKg: Number(txWeight),
        pricePerKg: Number(txPrice),
      });
    }
    setExpandedId(txModal.pisteur.id);
    setTxModal(null);
    triggerToast();
  };

  const inputClass =
    'w-full h-10 px-3.5 rounded-lg border border-[#E6E2DA] dark:border-[#1F2E28] bg-[#F7F6F2] dark:bg-[#0D1613] text-[#18221D] dark:text-[#ECEFED] placeholder-[#8A948E] dark:placeholder-[#5D6B63] focus:outline-none focus:border-[#143326] dark:focus:border-[#C6A46C] text-sm';

  return (
    <div className="space-y-5 max-w-6xl mx-auto">
      {toast && (
        <div className="fixed bottom-5 start-5 z-50 flex items-center gap-2.5 bg-[#143326] dark:bg-[#111B17] text-white px-4 py-2.5 rounded-lg shadow-lg border border-[#9E7D45]/40">
          <Check className="w-4 h-4 text-[#C6A46C]" strokeWidth={2} />
          <span className="text-xs font-semibold">{c.toastSaved}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-[#143326] dark:text-[#ECEFED] tracking-tight">
            {c.title}
          </h2>
          <p className="text-xs text-[#5B6660] dark:text-[#8E9C94] mt-0.5">{c.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="h-9 inline-flex items-center justify-center gap-2 px-4 rounded-lg bg-[#143326] hover:bg-[#0E241B] dark:bg-[#9E7D45] dark:hover:bg-[#7F6334] text-white font-semibold text-xs transition cursor-pointer shrink-0"
        >
          <UserPlus className="w-4 h-4" strokeWidth={1.75} />
          {c.addPisteur}
        </button>
      </div>

      {/* Unified Architectural Summary Strip */}
      <div className="bg-white dark:bg-[#111B17] rounded-xl border border-[#E6E2DA] dark:border-[#1F2E28] shadow-[0_1px_2px_rgba(17,24,20,0.03)] grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-[#E6E2DA] dark:divide-[#1F2E28]">
        <div className="p-4">
          <span className="text-[11px] font-medium text-[#7A847E] dark:text-[#7E8D85] block">{c.count}</span>
          <p dir="ltr" className="text-lg sm:text-xl font-bold tabular-nums text-[#18221D] dark:text-[#ECEFED] mt-1 text-start">
            {pisteurs.length}
          </p>
        </div>
        <div className="p-4">
          <span className="text-[11px] font-medium text-[#7A847E] dark:text-[#7E8D85] block">{c.totalAdvances}</span>
          <p dir="ltr" className="text-base sm:text-lg font-bold tabular-nums text-[#18221D] dark:text-[#ECEFED] mt-1 text-start">
            {formatCurrency(kpis.totalPisteurAdvances)}
          </p>
        </div>
        <div className="p-4">
          <span className="text-[11px] font-medium text-[#7A847E] dark:text-[#7E8D85] block">{c.totalDelivered}</span>
          <p dir="ltr" className="text-base sm:text-lg font-bold tabular-nums text-emerald-700 dark:text-emerald-400 mt-1 text-start">
            {formatCurrency(kpis.totalPisteurDeliveredValue)}
          </p>
        </div>
        <div className="p-4">
          <span className="text-[11px] font-medium text-[#7A847E] dark:text-[#7E8D85] block">{c.netBalance}</span>
          <p dir="ltr" className="text-base sm:text-lg font-bold tabular-nums text-[#9E7D45] dark:text-[#C6A46C] mt-1 text-start">
            {formatCurrency(kpis.netPisteurBalance)}
          </p>
        </div>
      </div>

      {/* Search */}
      {pisteurs.length > 0 && (
        <div className="relative max-w-sm">
          <Search className="w-4 h-4 text-[#7A847E] absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" strokeWidth={1.75} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={c.search}
            className="w-full h-9 ps-9 pe-3.5 rounded-lg border border-[#E6E2DA] dark:border-[#1F2E28] bg-white dark:bg-[#111B17] text-[#18221D] dark:text-[#ECEFED] placeholder-[#8A948E] dark:placeholder-[#5D6B63] focus:outline-none focus:border-[#143326] dark:focus:border-[#C6A46C] text-xs"
          />
        </div>
      )}

      {/* List or Empty State */}
      {pisteurs.length === 0 ? (
        <div className="bg-white dark:bg-[#111B17] rounded-xl border border-dashed border-[#D5CFC2] dark:border-[#24362E] p-10 text-center space-y-2.5">
          <UserCheck className="w-7 h-7 mx-auto text-[#9E7D45] dark:text-[#C6A46C]" strokeWidth={1.5} />
          <h3 className="text-sm font-bold text-[#18221D] dark:text-[#ECEFED]">{c.emptyTitle}</h3>
          <p className="text-xs text-[#5B6660] dark:text-[#8E9C94] max-w-md mx-auto">{c.emptyDesc}</p>
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="h-9 inline-flex items-center gap-1.5 mt-1 px-4 rounded-lg bg-[#143326] hover:bg-[#0E241B] dark:bg-[#9E7D45] dark:hover:bg-[#7F6334] text-white font-semibold text-xs transition cursor-pointer"
          >
            <UserPlus className="w-3.5 h-3.5" />
            {c.addPisteur}
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((pst) => {
            const totalAdv = (pst.advances || []).reduce((s, a) => s + Number(a.amount || 0), 0);
            const totalWt = (pst.deliveries || []).reduce((s, d) => s + Number(d.weightKg || 0), 0);
            const totalVal = (pst.deliveries || []).reduce(
              (s, d) => s + Number(d.weightKg || 0) * Number(d.pricePerKg || 0),
              0
            );
            const balance = totalAdv - totalVal;
            const isOpen = expandedId === pst.id;

            return (
              <div
                key={pst.id}
                className="bg-white dark:bg-[#111B17] rounded-xl border border-[#E6E2DA] dark:border-[#1F2E28] shadow-[0_1px_2px_rgba(17,24,20,0.03)] overflow-hidden"
              >
                <div className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm sm:text-base font-bold text-[#18221D] dark:text-[#ECEFED]">{pst.name}</h3>
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-md border ${
                          balance > 0
                            ? 'bg-amber-50/70 dark:bg-amber-950/30 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800/40'
                            : balance < 0
                            ? 'bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/40'
                            : 'bg-[#F7F6F2] dark:bg-[#0D1613] text-[#5B6660] dark:text-[#8E9C94] border-[#E6E2DA] dark:border-[#1F2E28]'
                        }`}
                      >
                        {balance > 0 ? c.owedToCoop : balance < 0 ? c.owedToPisteur : c.settled}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#5B6660] dark:text-[#8E9C94]">
                      {pst.zone && (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#9E7D45]" strokeWidth={1.65} />
                          {pst.zone}
                        </span>
                      )}
                      {pst.phone &&
                        (() => {
                          const waDigits = pst.phone.replace(/\D/g, '');
                          return (
                            <span className="inline-flex items-center gap-2 tabular-nums" dir="ltr">
                              <span className="inline-flex items-center gap-1">
                                <Phone className="w-3.5 h-3.5 text-[#9E7D45]" strokeWidth={1.65} />
                                {pst.phone}
                              </span>
                              {waDigits && (
                                <a
                                  href={`https://wa.me/${waDigits}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title={
                                    lang === 'ar'
                                      ? 'مراسلة عبر واتساب'
                                      : lang === 'fr'
                                      ? 'Contacter sur WhatsApp'
                                      : 'Chat on WhatsApp'
                                  }
                                  aria-label="WhatsApp"
                                  className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#25D366]/12 hover:bg-[#25D366] text-[#178a43] dark:text-[#25D366] hover:text-white border border-[#25D366]/35 transition"
                                >
                                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5" aria-hidden="true">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                  </svg>
                                </a>
                              )}
                            </span>
                          );
                        })()}
                    </div>
                  </div>

                  {/* Quick Metrics */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5 text-xs">
                    <div>
                      <span className="text-[#7A847E] dark:text-[#7E8D85] block">{c.totalAdvances}</span>
                      <span dir="ltr" className="tabular-nums font-semibold text-[#18221D] dark:text-[#ECEFED] text-sm inline-block">
                        {formatCurrency(totalAdv)}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#7A847E] dark:text-[#7E8D85] block">{c.weightKg}</span>
                      <span dir="ltr" className="tabular-nums font-semibold text-[#18221D] dark:text-[#ECEFED] text-sm inline-block">
                        {formatWeight(totalWt)}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#7A847E] dark:text-[#7E8D85] block">{c.totalDelivered}</span>
                      <span dir="ltr" className="tabular-nums font-semibold text-emerald-700 dark:text-emerald-400 text-sm inline-block">
                        {formatCurrency(totalVal)}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#7A847E] dark:text-[#7E8D85] block">{c.netBalance}</span>
                      <span
                        dir="ltr"
                        className={`tabular-nums font-bold text-sm inline-block ${
                          balance > 0
                            ? 'text-[#9E7D45] dark:text-[#C6A46C]'
                            : balance < 0
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-[#7A847E] dark:text-[#7E8D85]'
                        }`}
                      >
                        {formatCurrency(balance)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action Bar */}
                <div className="px-4 sm:px-5 py-2.5 bg-[#FAF9F6] dark:bg-[#0D1613] border-t border-[#E6E2DA] dark:border-[#1F2E28] flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openTxModal('advance', pst)}
                      className="h-8 inline-flex items-center gap-1.5 px-3 rounded-lg bg-white dark:bg-[#111B17] hover:bg-[#EFECE4] dark:hover:bg-[#172520] text-[#18221D] dark:text-[#ECEFED] border border-[#E6E2DA] dark:border-[#1F2E28] text-xs font-semibold transition cursor-pointer"
                    >
                      <Banknote className="w-3.5 h-3.5 text-[#9E7D45]" strokeWidth={1.65} />
                      + {c.addAdvance}
                    </button>
                    <button
                      type="button"
                      onClick={() => openTxModal('delivery', pst)}
                      className="h-8 inline-flex items-center gap-1.5 px-3 rounded-lg bg-white dark:bg-[#111B17] hover:bg-[#EFECE4] dark:hover:bg-[#172520] text-[#143326] dark:text-emerald-400 border border-[#E6E2DA] dark:border-[#1F2E28] text-xs font-semibold transition cursor-pointer"
                    >
                      <Scale className="w-3.5 h-3.5" strokeWidth={1.65} />
                      + {c.addDelivery}
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : pst.id)}
                      className="h-8 inline-flex items-center gap-1 px-3 rounded-lg text-xs font-semibold text-[#5B6660] dark:text-[#8E9C94] hover:bg-white dark:hover:bg-[#172520] border border-[#E6E2DA] dark:border-[#1F2E28] transition cursor-pointer"
                    >
                      {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      {isOpen ? c.hide : c.details}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm(c.deleteConfirm)) {
                          deletePisteur(pst.id);
                        }
                      }}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-[#7A847E] hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition cursor-pointer"
                      aria-label="Delete"
                    >
                      <Trash2 className="w-4 h-4" strokeWidth={1.65} />
                    </button>
                  </div>
                </div>

                {/* Expanded Ledger */}
                {isOpen && (
                  <div className="p-4 sm:p-5 border-t border-[#E6E2DA] dark:border-[#1F2E28] grid grid-cols-1 lg:grid-cols-2 gap-5 bg-white dark:bg-[#111B17]">
                    <div className="space-y-2">
                      <h4 className="text-[11px] font-bold text-[#5B6660] dark:text-[#8E9C94] uppercase tracking-wider">
                        {c.advancesHistory} ({(pst.advances || []).length})
                      </h4>
                      {(pst.advances || []).length === 0 ? (
                        <p className="text-xs text-[#8A948E] dark:text-[#5D6B63] py-2">{c.noEntries}</p>
                      ) : (
                        <div className="divide-y divide-[#E6E2DA] dark:divide-[#1F2E28] border border-[#E6E2DA] dark:border-[#1F2E28] rounded-lg overflow-hidden">
                          {pst.advances.map((a) => (
                            <div key={a.id} className="px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
                              <div className="min-w-0">
                                <span className="tabular-nums text-[#7A847E] dark:text-[#7E8D85]">{a.date}</span>
                                {a.note && (
                                  <p className="text-[#18221D] dark:text-[#ECEFED] truncate mt-0.5">{a.note}</p>
                                )}
                              </div>
                              <div className="flex items-center gap-2 shrink-0">
                                <span dir="ltr" className="tabular-nums font-semibold text-[#18221D] dark:text-[#ECEFED]">
                                  {formatCurrency(a.amount)}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => deletePisteurAdvance(pst.id, a.id)}
                                  className="text-[#8A948E] hover:text-rose-600 cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-[11px] font-bold text-[#5B6660] dark:text-[#8E9C94] uppercase tracking-wider">
                        {c.deliveriesHistory} ({(pst.deliveries || []).length})
                      </h4>
                      {(pst.deliveries || []).length === 0 ? (
                        <p className="text-xs text-[#8A948E] dark:text-[#5D6B63] py-2">{c.noEntries}</p>
                      ) : (
                        <div className="divide-y divide-[#E6E2DA] dark:divide-[#1F2E28] border border-[#E6E2DA] dark:border-[#1F2E28] rounded-lg overflow-hidden">
                          {pst.deliveries.map((d) => (
                            <div key={d.id} className="px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
                              <div className="min-w-0">
                                <span className="tabular-nums text-[#7A847E] dark:text-[#7E8D85]">{d.date}</span>
                                <p className="tabular-nums text-[#18221D] dark:text-[#ECEFED] mt-0.5" dir="ltr">
                                  {formatWeight(d.weightKg)} × {formatCurrency(d.pricePerKg)}
                                </p>
                              </div>
                              <div className="flex items-center gap-2 shrink-0">
                                <span dir="ltr" className="tabular-nums font-semibold text-emerald-700 dark:text-emerald-400">
                                  {formatCurrency(d.weightKg * d.pricePerKg)}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => deletePisteurDelivery(pst.id, d.id)}
                                  className="text-[#8A948E] hover:text-rose-600 cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Add Pisteur Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4">
          <div className="bg-white dark:bg-[#111B17] rounded-xl max-w-md w-full p-6 shadow-xl border border-[#E6E2DA] dark:border-[#1F2E28] space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E6E2DA] dark:border-[#1F2E28]">
              <h3 className="text-base font-bold text-[#18221D] dark:text-[#ECEFED]">{c.addPisteur}</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1.5 rounded-lg text-[#7A847E] hover:bg-[#F7F6F2] dark:hover:bg-[#172520] cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>
            <form onSubmit={handleCreatePisteur} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.name}</label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder={c.namePlaceholder}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.phone}</label>
                <input
                  type="text"
                  dir="ltr"
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                  placeholder="+225 07 00 00 00 00"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.zone}</label>
                <input
                  type="text"
                  value={newZone}
                  onChange={(e) => setNewZone(e.target.value)}
                  placeholder={c.zonePlaceholder}
                  className={inputClass}
                />
              </div>
              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E6E2DA] dark:border-[#1F2E28]">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="h-9 px-4 rounded-lg border border-[#E6E2DA] dark:border-[#1F2E28] text-[#5B6660] dark:text-[#8E9C94] text-xs font-semibold cursor-pointer"
                >
                  {c.cancel}
                </button>
                <button
                  type="submit"
                  className="h-9 px-5 rounded-lg bg-[#143326] hover:bg-[#0E241B] dark:bg-[#9E7D45] dark:hover:bg-[#7F6334] text-white text-xs font-semibold cursor-pointer"
                >
                  {c.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Advance / Delivery Modal */}
      {txModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4">
          <div className="bg-white dark:bg-[#111B17] rounded-xl max-w-md w-full p-6 shadow-xl border border-[#E6E2DA] dark:border-[#1F2E28] space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E6E2DA] dark:border-[#1F2E28]">
              <div>
                <h3 className="text-base font-bold text-[#18221D] dark:text-[#ECEFED]">
                  {txModal.type === 'advance' ? c.addAdvance : c.addDelivery}
                </h3>
                <p className="text-xs text-[#9E7D45] dark:text-[#C6A46C] font-semibold">{txModal.pisteur.name}</p>
              </div>
              <button
                type="button"
                onClick={() => setTxModal(null)}
                className="p-1.5 rounded-lg text-[#7A847E] hover:bg-[#F7F6F2] dark:hover:bg-[#172520] cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>
            <form onSubmit={handleTxSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.date}</label>
                <input
                  type="date"
                  required
                  value={txDate}
                  onChange={(e) => setTxDate(e.target.value)}
                  className={inputClass}
                />
              </div>
              {txModal.type === 'advance' ? (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.amount}</label>
                    <input
                      type="number"
                      required
                      min="1"
                      dir="ltr"
                      value={txAmount}
                      onChange={(e) => setTxAmount(e.target.value)}
                      className={`${inputClass} tabular-nums font-semibold`}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.note}</label>
                    <input
                      type="text"
                      value={txNote}
                      onChange={(e) => setTxNote(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.weightKg}</label>
                    <input
                      type="number"
                      required
                      min="1"
                      dir="ltr"
                      value={txWeight}
                      onChange={(e) => setTxWeight(e.target.value)}
                      className={`${inputClass} tabular-nums font-semibold`}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.pricePerKg}</label>
                    <input
                      type="number"
                      required
                      min="1"
                      dir="ltr"
                      value={txPrice}
                      onChange={(e) => setTxPrice(e.target.value)}
                      className={`${inputClass} tabular-nums font-semibold`}
                    />
                  </div>
                  {txWeight && txPrice && (
                    <div className="p-3 rounded-lg bg-[#F7F6F2] dark:bg-[#0D1613] border border-[#E6E2DA] dark:border-[#1F2E28] flex items-center justify-between text-xs font-semibold">
                      <span className="text-[#5B6660] dark:text-[#8E9C94]">{c.totalDelivered}</span>
                      <span dir="ltr" className="tabular-nums text-sm text-emerald-700 dark:text-emerald-400">
                        {formatCurrency(Number(txWeight) * Number(txPrice))}
                      </span>
                    </div>
                  )}
                </>
              )}
              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E6E2DA] dark:border-[#1F2E28]">
                <button
                  type="button"
                  onClick={() => setTxModal(null)}
                  className="h-9 px-4 rounded-lg border border-[#E6E2DA] dark:border-[#1F2E28] text-[#5B6660] dark:text-[#8E9C94] text-xs font-semibold cursor-pointer"
                >
                  {c.cancel}
                </button>
                <button
                  type="submit"
                  className="h-9 px-5 rounded-lg bg-[#143326] hover:bg-[#0E241B] dark:bg-[#9E7D45] dark:hover:bg-[#7F6334] text-white text-xs font-semibold cursor-pointer"
                >
                  {c.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
