import React, { useState } from 'react';
import {
  UserPlus,
  Search,
  Scale,
  Trash2,
  X,
  Phone,
  MapPin,
  ChevronDown,
  ChevronUp,
  Sprout,
  Check,
  CheckCircle2,
} from 'lucide-react';
import { useERP } from '../context/ERPContext';

const COPY = {
  ar: {
    title: 'المزارعون المباشرون',
    subtitle: 'سجل التوريدات المباشرة من المزارعين والمدفوعات الفورية والمستحقات المتبقية',
    addFarmer: 'إضافة مزارع',
    search: 'ابحث بالاسم أو القرية...',
    emptyTitle: 'لا يوجد مزارعون مسجلون بعد',
    emptyDesc: 'ابدأ بإضافة أول مزارع لتسجيل توريداته ومدفوعاته مباشرة.',
    count: 'عدد المزارعين',
    totalWeight: 'إجمالي الوزن',
    totalPaid: 'إجمالي المسدد',
    payables: 'المتبقي للمزارعين',
    name: 'اسم المزارع',
    phone: 'رقم الهاتف',
    village: 'القرية',
    addDelivery: 'تسجيل توريد',
    date: 'التاريخ',
    weightKg: 'الوزن (kg)',
    pricePerKg: 'السعر للكيلو (FCFA)',
    amountPaid: 'المبلغ المدفوع نقداً (FCFA)',
    totalValue: 'القيمة الإجمالية',
    remaining: 'المتبقي',
    settleFull: 'تسديد الكامل',
    settled: 'مسدد',
    save: 'حفظ',
    cancel: 'إلغاء',
    history: 'سجل التوريدات',
    noEntries: 'لا توجد توريدات مسجلة',
    deleteConfirm: 'هل أنت متأكد من حذف هذا المزارع وجميع توريداته؟',
    details: 'التوريدات',
    hide: 'إخفاء',
    toastSaved: 'تم الحفظ بنجاح',
  },
  fr: {
    title: 'Producteurs Directs',
    subtitle: 'Suivi des livraisons directes des producteurs, paiements comptants et soldes dus',
    addFarmer: 'Nouveau Producteur',
    search: 'Rechercher par nom ou village...',
    emptyTitle: 'Aucun producteur enregistré',
    emptyDesc: 'Ajoutez votre premier producteur pour enregistrer ses livraisons.',
    count: 'Producteurs',
    totalWeight: 'Poids Total',
    totalPaid: 'Total Payé',
    payables: 'Soldes à Payer',
    name: 'Nom du producteur',
    phone: 'Téléphone',
    village: 'Village',
    addDelivery: 'Nouvelle livraison',
    date: 'Date',
    weightKg: 'Poids (kg)',
    pricePerKg: 'Prix / kg (FCFA)',
    amountPaid: 'Montant payé (FCFA)',
    totalValue: 'Valeur totale',
    remaining: 'Reste dû',
    settleFull: 'Solder',
    settled: 'Soldé',
    save: 'Enregistrer',
    cancel: 'Annuler',
    history: 'Historique des livraisons',
    noEntries: 'Aucune livraison enregistrée',
    deleteConfirm: 'Supprimer ce producteur et toutes ses livraisons ?',
    details: 'Livraisons',
    hide: 'Masquer',
    toastSaved: 'Enregistré avec succès',
  },
  en: {
    title: 'Direct Farmers',
    subtitle: 'Track direct cocoa deliveries from farmers, cash payments, and pending payables',
    addFarmer: 'Add Farmer',
    search: 'Search by name or village...',
    emptyTitle: 'No farmers recorded yet',
    emptyDesc: 'Add your first direct farmer to record deliveries and payments.',
    count: 'Farmers',
    totalWeight: 'Total Weight',
    totalPaid: 'Total Paid',
    payables: 'Pending Payables',
    name: 'Farmer Name',
    phone: 'Phone',
    village: 'Village',
    addDelivery: 'Record Delivery',
    date: 'Date',
    weightKg: 'Weight (kg)',
    pricePerKg: 'Price / kg (FCFA)',
    amountPaid: 'Amount Paid (FCFA)',
    totalValue: 'Total Value',
    remaining: 'Remaining',
    settleFull: 'Mark Paid',
    settled: 'Paid',
    save: 'Save',
    cancel: 'Cancel',
    history: 'Delivery History',
    noEntries: 'No deliveries recorded',
    deleteConfirm: 'Delete this farmer and all their deliveries?',
    details: 'Deliveries',
    hide: 'Hide',
    toastSaved: 'Saved successfully',
  },
};

export default function Farmers() {
  const {
    directFarmers,
    kpis,
    lang,
    formatCurrency,
    formatWeight,
    addFarmer,
    deleteFarmer,
    addFarmerDelivery,
    deleteFarmerDelivery,
    updateFarmerDeliveryPayment,
  } = useERP();
  const c = COPY[lang] || COPY.ar;

  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState(null);
  const [toast, setToast] = useState(false);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newVillage, setNewVillage] = useState('');

  const [deliveryFarmer, setDeliveryFarmer] = useState(null);
  const [delDate, setDelDate] = useState(new Date().toISOString().split('T')[0]);
  const [delWeight, setDelWeight] = useState('');
  const [delPrice, setDelPrice] = useState('1500');
  const [delPaid, setDelPaid] = useState('');

  const triggerToast = () => {
    setToast(true);
    setTimeout(() => setToast(false), 2500);
  };

  const filtered = directFarmers.filter((f) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      f.name.toLowerCase().includes(q) ||
      (f.village || '').toLowerCase().includes(q) ||
      (f.phone || '').toLowerCase().includes(q)
    );
  });

  const handleCreateFarmer = (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const id = addFarmer({ name: newName, phone: newPhone, village: newVillage });
    setExpandedId(id);
    setNewName('');
    setNewPhone('');
    setNewVillage('');
    setShowAddModal(false);
    triggerToast();
  };

  const openDeliveryModal = (farmer) => {
    setDelDate(new Date().toISOString().split('T')[0]);
    setDelWeight('');
    setDelPrice('1500');
    setDelPaid('');
    setDeliveryFarmer(farmer);
  };

  const handleAddDelivery = (e) => {
    e.preventDefault();
    if (!deliveryFarmer || !delWeight || Number(delWeight) <= 0) return;
    addFarmerDelivery(deliveryFarmer.id, {
      date: delDate,
      weightKg: Number(delWeight),
      pricePerKg: Number(delPrice || 0),
      amountPaid: Number(delPaid || 0),
    });
    setExpandedId(deliveryFarmer.id);
    setDeliveryFarmer(null);
    triggerToast();
  };

  const inputClass =
    'w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-[#C6A46C]/20 bg-white dark:bg-[#0D1A15] text-slate-900 dark:text-[#F3F5F4] placeholder-slate-400 dark:placeholder-[#647870] focus:outline-none focus:ring-2 focus:ring-[#1B4332] dark:focus:ring-[#C6A46C] text-sm';

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-in fade-in duration-300">
      {toast && (
        <div className="fixed bottom-6 start-6 z-50 flex items-center gap-2.5 bg-[#1B4332] dark:bg-[#11211B] text-white px-5 py-3 rounded-2xl shadow-xl border border-[#B08D57]/40">
          <Check className="w-4 h-4 text-[#D4B47C]" />
          <span className="text-sm font-bold">{c.toastSaved}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#1B4332] dark:text-[#D4B47C]">{c.title}</h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-[#94A69E] mt-1">{c.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl bg-[#1B4332] hover:bg-[#143526] dark:bg-[#B08D57] dark:hover:bg-[#8E6F3E] text-white font-bold text-sm shadow-md transition cursor-pointer shrink-0"
        >
          <UserPlus className="w-4 h-4" />
          {c.addFarmer}
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white dark:bg-[#11211B] rounded-2xl p-4 sm:p-5 border border-slate-200/90 dark:border-[#C6A46C]/15 shadow-xs">
          <span className="text-[11px] sm:text-xs font-semibold text-slate-500 dark:text-[#94A69E]">{c.count}</span>
          <p dir="ltr" className="text-xl sm:text-2xl font-black font-mono text-slate-900 dark:text-[#F3F5F4] mt-1 text-start">
            {directFarmers.length}
          </p>
        </div>
        <div className="bg-white dark:bg-[#11211B] rounded-2xl p-4 sm:p-5 border border-slate-200/90 dark:border-[#C6A46C]/15 shadow-xs">
          <span className="text-[11px] sm:text-xs font-semibold text-slate-500 dark:text-[#94A69E]">{c.totalWeight}</span>
          <p dir="ltr" className="text-lg sm:text-xl font-black font-mono text-slate-900 dark:text-[#F3F5F4] mt-1 text-start truncate">
            {formatWeight(kpis.totalFarmerWeightKg)}
          </p>
        </div>
        <div className="bg-white dark:bg-[#11211B] rounded-2xl p-4 sm:p-5 border border-slate-200/90 dark:border-[#C6A46C]/15 shadow-xs">
          <span className="text-[11px] sm:text-xs font-semibold text-slate-500 dark:text-[#94A69E]">{c.totalPaid}</span>
          <p dir="ltr" className="text-lg sm:text-xl font-black font-mono text-emerald-700 dark:text-emerald-400 mt-1 text-start truncate">
            {formatCurrency(kpis.totalFarmerAmountPaid)}
          </p>
        </div>
        <div className="bg-white dark:bg-[#11211B] rounded-2xl p-4 sm:p-5 border border-slate-200/90 dark:border-[#C6A46C]/15 shadow-xs">
          <span className="text-[11px] sm:text-xs font-semibold text-slate-500 dark:text-[#94A69E]">{c.payables}</span>
          <p dir="ltr" className="text-lg sm:text-xl font-black font-mono text-rose-600 dark:text-rose-400 mt-1 text-start truncate">
            {formatCurrency(kpis.farmerPayables)}
          </p>
        </div>
      </div>

      {/* Search */}
      {directFarmers.length > 0 && (
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={c.search}
            className="w-full ps-10 pe-4 py-2.5 rounded-2xl border border-slate-200 dark:border-[#C6A46C]/20 bg-white dark:bg-[#11211B] text-slate-900 dark:text-[#F3F5F4] placeholder-slate-400 dark:placeholder-[#647870] focus:outline-none focus:ring-2 focus:ring-[#1B4332] dark:focus:ring-[#C6A46C] text-sm"
          />
        </div>
      )}

      {/* List or Empty State */}
      {directFarmers.length === 0 ? (
        <div className="bg-white dark:bg-[#11211B] rounded-3xl border border-dashed border-slate-300 dark:border-[#C6A46C]/25 p-10 sm:p-14 text-center space-y-3">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 text-[#1B4332] dark:text-emerald-400 flex items-center justify-center">
            <Sprout className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-black text-slate-900 dark:text-[#F3F5F4]">{c.emptyTitle}</h3>
          <p className="text-sm text-slate-500 dark:text-[#94A69E] max-w-md mx-auto">{c.emptyDesc}</p>
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 mt-2 px-5 py-2.5 rounded-2xl bg-[#1B4332] hover:bg-[#143526] dark:bg-[#B08D57] dark:hover:bg-[#8E6F3E] text-white font-bold text-sm transition cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            {c.addFarmer}
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((frm) => {
            const totalWt = (frm.deliveries || []).reduce((s, d) => s + Number(d.weightKg || 0), 0);
            const totalVal = (frm.deliveries || []).reduce(
              (s, d) => s + Number(d.weightKg || 0) * Number(d.pricePerKg || 0),
              0
            );
            const totalPaid = (frm.deliveries || []).reduce((s, d) => s + Number(d.amountPaid || 0), 0);
            const payable = Math.max(0, totalVal - totalPaid);
            const isOpen = expandedId === frm.id;

            return (
              <div
                key={frm.id}
                className="bg-white dark:bg-[#11211B] rounded-3xl border border-slate-200/90 dark:border-[#C6A46C]/15 shadow-xs overflow-hidden"
              >
                <div className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-[#F3F5F4]">{frm.name}</h3>
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                          payable > 0
                            ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800/40'
                            : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/40'
                        }`}
                      >
                        {payable > 0 ? c.remaining : c.settled}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-[#94A69E]">
                      {frm.village && (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#B08D57]" />
                          {frm.village}
                        </span>
                      )}
                      {frm.phone && (
                        <span className="inline-flex items-center gap-1 font-mono" dir="ltr">
                          <Phone className="w-3.5 h-3.5 text-[#B08D57]" />
                          {frm.phone}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5 text-xs">
                    <div>
                      <span className="text-slate-400 dark:text-[#94A69E] block">{c.weightKg}</span>
                      <span dir="ltr" className="font-mono font-bold text-slate-900 dark:text-[#F3F5F4] text-sm inline-block">
                        {formatWeight(totalWt)}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 dark:text-[#94A69E] block">{c.totalValue}</span>
                      <span dir="ltr" className="font-mono font-bold text-slate-800 dark:text-[#F3F5F4] text-sm inline-block">
                        {formatCurrency(totalVal)}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 dark:text-[#94A69E] block">{c.totalPaid}</span>
                      <span dir="ltr" className="font-mono font-bold text-emerald-700 dark:text-emerald-400 text-sm inline-block">
                        {formatCurrency(totalPaid)}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 dark:text-[#94A69E] block">{c.remaining}</span>
                      <span dir="ltr" className="font-mono font-black text-rose-600 dark:text-rose-400 text-sm inline-block">
                        {formatCurrency(payable)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="px-5 sm:px-6 py-3 bg-[#FAF8F3] dark:bg-[#0E1B16] border-t border-slate-100 dark:border-[#C6A46C]/15 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => openDeliveryModal(frm)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/40 text-xs font-bold transition cursor-pointer"
                  >
                    <Scale className="w-3.5 h-3.5" />
                    + {c.addDelivery}
                  </button>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : frm.id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600 dark:text-[#94A69E] hover:bg-white dark:hover:bg-[#172D24] border border-slate-200/80 dark:border-[#C6A46C]/20 transition cursor-pointer"
                    >
                      {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      {isOpen ? c.hide : c.details}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm(c.deleteConfirm)) {
                          deleteFarmer(frm.id);
                        }
                      }}
                      className="p-1.5 rounded-xl text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition cursor-pointer"
                      aria-label="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div className="p-5 sm:p-6 border-t border-slate-100 dark:border-[#C6A46C]/15">
                    <h4 className="text-xs font-black text-[#1B4332] dark:text-[#D4B47C] uppercase tracking-wide mb-3">
                      {c.history} ({(frm.deliveries || []).length})
                    </h4>
                    {(frm.deliveries || []).length === 0 ? (
                      <p className="text-xs text-slate-400 dark:text-[#647870] py-2">{c.noEntries}</p>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="w-full text-start text-xs">
                          <thead>
                            <tr className="bg-[#FAF8F3] dark:bg-[#0E1B16] text-slate-600 dark:text-[#94A69E] font-bold">
                              <th className="p-2.5">{c.date}</th>
                              <th className="p-2.5">{c.weightKg}</th>
                              <th className="p-2.5">{c.pricePerKg}</th>
                              <th className="p-2.5">{c.totalValue}</th>
                              <th className="p-2.5">{c.amountPaid}</th>
                              <th className="p-2.5">{c.remaining}</th>
                              <th className="p-2.5"></th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 dark:divide-[#C6A46C]/10">
                            {frm.deliveries.map((d) => {
                              const val = Number(d.weightKg || 0) * Number(d.pricePerKg || 0);
                              const rem = Math.max(0, val - Number(d.amountPaid || 0));
                              return (
                                <tr key={d.id}>
                                  <td className="p-2.5 font-mono text-slate-500 dark:text-[#94A69E]">{d.date}</td>
                                  <td className="p-2.5 font-mono font-bold text-slate-900 dark:text-[#F3F5F4]" dir="ltr">
                                    {formatWeight(d.weightKg)}
                                  </td>
                                  <td className="p-2.5 font-mono text-slate-600 dark:text-[#94A69E]" dir="ltr">
                                    {formatCurrency(d.pricePerKg)}
                                  </td>
                                  <td className="p-2.5 font-mono font-bold text-slate-900 dark:text-[#F3F5F4]" dir="ltr">
                                    {formatCurrency(val)}
                                  </td>
                                  <td className="p-2.5 font-mono font-bold text-emerald-700 dark:text-emerald-400" dir="ltr">
                                    {formatCurrency(d.amountPaid)}
                                  </td>
                                  <td className="p-2.5 font-mono font-bold" dir="ltr">
                                    {rem > 0 ? (
                                      <span className="text-rose-600 dark:text-rose-400">{formatCurrency(rem)}</span>
                                    ) : (
                                      <span className="text-emerald-600 dark:text-emerald-400">{c.settled}</span>
                                    )}
                                  </td>
                                  <td className="p-2.5 flex items-center justify-end gap-2">
                                    {rem > 0 && (
                                      <button
                                        type="button"
                                        onClick={() => updateFarmerDeliveryPayment(frm.id, d.id, val)}
                                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold hover:bg-emerald-100 cursor-pointer"
                                      >
                                        <CheckCircle2 className="w-3 h-3" />
                                        {c.settleFull}
                                      </button>
                                    )}
                                    <button
                                      type="button"
                                      onClick={() => deleteFarmerDelivery(frm.id, d.id)}
                                      className="text-slate-400 hover:text-rose-600 cursor-pointer"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Add Farmer Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 dark:bg-black/80 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-[#11211B] rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 dark:border-[#C6A46C]/20 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-[#C6A46C]/15">
              <h3 className="text-lg font-black text-slate-900 dark:text-[#F3F5F4]">{c.addFarmer}</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:bg-slate-100 dark:hover:bg-[#172D24] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreateFarmer} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">{c.name}</label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">{c.phone}</label>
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
                <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">{c.village}</label>
                <input
                  type="text"
                  value={newVillage}
                  onChange={(e) => setNewVillage(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-[#C6A46C]/20 text-slate-700 dark:text-[#94A69E] text-xs font-semibold cursor-pointer"
                >
                  {c.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#1B4332] hover:bg-[#143526] dark:bg-[#B08D57] dark:hover:bg-[#8E6F3E] text-white text-xs font-bold cursor-pointer"
                >
                  {c.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Delivery Modal */}
      {deliveryFarmer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 dark:bg-black/80 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-[#11211B] rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 dark:border-[#C6A46C]/20 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-[#C6A46C]/15">
              <div>
                <h3 className="text-lg font-black text-slate-900 dark:text-[#F3F5F4]">{c.addDelivery}</h3>
                <p className="text-xs text-[#B08D57] dark:text-[#D4B47C] font-semibold">{deliveryFarmer.name}</p>
              </div>
              <button
                type="button"
                onClick={() => setDeliveryFarmer(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:bg-slate-100 dark:hover:bg-[#172D24] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddDelivery} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">{c.date}</label>
                <input
                  type="date"
                  required
                  value={delDate}
                  onChange={(e) => setDelDate(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">{c.weightKg}</label>
                  <input
                    type="number"
                    required
                    min="1"
                    dir="ltr"
                    value={delWeight}
                    onChange={(e) => setDelWeight(e.target.value)}
                    className={`${inputClass} font-mono font-bold`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">{c.pricePerKg}</label>
                  <input
                    type="number"
                    required
                    min="1"
                    dir="ltr"
                    value={delPrice}
                    onChange={(e) => setDelPrice(e.target.value)}
                    className={`${inputClass} font-mono font-bold`}
                  />
                </div>
              </div>
              {delWeight && delPrice && (
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/40 flex items-center justify-between text-xs font-bold">
                  <span className="text-emerald-900 dark:text-emerald-300">{c.totalValue}</span>
                  <span dir="ltr" className="font-mono text-sm text-emerald-800 dark:text-emerald-300">
                    {formatCurrency(Number(delWeight) * Number(delPrice))}
                  </span>
                </div>
              )}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">{c.amountPaid}</label>
                <input
                  type="number"
                  min="0"
                  dir="ltr"
                  value={delPaid}
                  onChange={(e) => setDelPaid(e.target.value)}
                  placeholder="0"
                  className={`${inputClass} font-mono font-bold`}
                />
              </div>
              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setDeliveryFarmer(null)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-[#C6A46C]/20 text-slate-700 dark:text-[#94A69E] text-xs font-semibold cursor-pointer"
                >
                  {c.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#1B4332] hover:bg-[#143526] dark:bg-[#B08D57] dark:hover:bg-[#8E6F3E] text-white text-xs font-bold cursor-pointer"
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
