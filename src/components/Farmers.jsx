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
  const [delDate, setDelDate] = useState(() => new Date().toISOString().split('T')[0]);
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
          {c.addFarmer}
        </button>
      </div>

      {/* Unified Summary Strip */}
      <div className="bg-white dark:bg-[#111B17] rounded-xl border border-[#E6E2DA] dark:border-[#1F2E28] shadow-[0_1px_2px_rgba(17,24,20,0.03)] grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-[#E6E2DA] dark:divide-[#1F2E28]">
        <div className="p-4">
          <span className="text-[11px] font-medium text-[#7A847E] dark:text-[#7E8D85] block">{c.count}</span>
          <p dir="ltr" className="text-lg sm:text-xl font-bold tabular-nums text-[#18221D] dark:text-[#ECEFED] mt-1 text-start">
            {directFarmers.length}
          </p>
        </div>
        <div className="p-4">
          <span className="text-[11px] font-medium text-[#7A847E] dark:text-[#7E8D85] block">{c.totalWeight}</span>
          <p dir="ltr" className="text-base sm:text-lg font-bold tabular-nums text-[#18221D] dark:text-[#ECEFED] mt-1 text-start">
            {formatWeight(kpis.totalFarmerWeightKg)}
          </p>
        </div>
        <div className="p-4">
          <span className="text-[11px] font-medium text-[#7A847E] dark:text-[#7E8D85] block">{c.totalPaid}</span>
          <p dir="ltr" className="text-base sm:text-lg font-bold tabular-nums text-emerald-700 dark:text-emerald-400 mt-1 text-start">
            {formatCurrency(kpis.totalFarmerAmountPaid)}
          </p>
        </div>
        <div className="p-4">
          <span className="text-[11px] font-medium text-[#7A847E] dark:text-[#7E8D85] block">{c.payables}</span>
          <p dir="ltr" className="text-base sm:text-lg font-bold tabular-nums text-rose-600 dark:text-rose-400 mt-1 text-start">
            {formatCurrency(kpis.farmerPayables)}
          </p>
        </div>
      </div>

      {/* Search */}
      {directFarmers.length > 0 && (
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
      {directFarmers.length === 0 ? (
        <div className="bg-white dark:bg-[#111B17] rounded-xl border border-dashed border-[#D5CFC2] dark:border-[#24362E] p-10 text-center space-y-2.5">
          <Sprout className="w-7 h-7 mx-auto text-[#143326] dark:text-emerald-400" strokeWidth={1.5} />
          <h3 className="text-sm font-bold text-[#18221D] dark:text-[#ECEFED]">{c.emptyTitle}</h3>
          <p className="text-xs text-[#5B6660] dark:text-[#8E9C94] max-w-md mx-auto">{c.emptyDesc}</p>
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="h-9 inline-flex items-center gap-1.5 mt-1 px-4 rounded-lg bg-[#143326] hover:bg-[#0E241B] dark:bg-[#9E7D45] dark:hover:bg-[#7F6334] text-white font-semibold text-xs transition cursor-pointer"
          >
            <UserPlus className="w-3.5 h-3.5" />
            {c.addFarmer}
          </button>
        </div>
      ) : (
        <div className="space-y-3">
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
                className="bg-white dark:bg-[#111B17] rounded-xl border border-[#E6E2DA] dark:border-[#1F2E28] shadow-[0_1px_2px_rgba(17,24,20,0.03)] overflow-hidden"
              >
                <div className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm sm:text-base font-bold text-[#18221D] dark:text-[#ECEFED]">{frm.name}</h3>
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-md border ${
                          payable > 0
                            ? 'bg-rose-50/70 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800/40'
                            : 'bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/40'
                        }`}
                      >
                        {payable > 0 ? c.remaining : c.settled}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#5B6660] dark:text-[#8E9C94]">
                      {frm.village && (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#9E7D45]" strokeWidth={1.65} />
                          {frm.village}
                        </span>
                      )}
                      {frm.phone && (
                        <span className="inline-flex items-center gap-1 tabular-nums" dir="ltr">
                          <Phone className="w-3.5 h-3.5 text-[#9E7D45]" strokeWidth={1.65} />
                          {frm.phone}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5 text-xs">
                    <div>
                      <span className="text-[#7A847E] dark:text-[#7E8D85] block">{c.weightKg}</span>
                      <span dir="ltr" className="tabular-nums font-semibold text-[#18221D] dark:text-[#ECEFED] text-sm inline-block">
                        {formatWeight(totalWt)}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#7A847E] dark:text-[#7E8D85] block">{c.totalValue}</span>
                      <span dir="ltr" className="tabular-nums font-semibold text-[#18221D] dark:text-[#ECEFED] text-sm inline-block">
                        {formatCurrency(totalVal)}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#7A847E] dark:text-[#7E8D85] block">{c.totalPaid}</span>
                      <span dir="ltr" className="tabular-nums font-semibold text-emerald-700 dark:text-emerald-400 text-sm inline-block">
                        {formatCurrency(totalPaid)}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#7A847E] dark:text-[#7E8D85] block">{c.remaining}</span>
                      <span dir="ltr" className="tabular-nums font-bold text-rose-600 dark:text-rose-400 text-sm inline-block">
                        {formatCurrency(payable)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="px-4 sm:px-5 py-2.5 bg-[#FAF9F6] dark:bg-[#0D1613] border-t border-[#E6E2DA] dark:border-[#1F2E28] flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => openDeliveryModal(frm)}
                    className="h-8 inline-flex items-center gap-1.5 px-3 rounded-lg bg-white dark:bg-[#111B17] hover:bg-[#EFECE4] dark:hover:bg-[#172520] text-[#143326] dark:text-emerald-400 border border-[#E6E2DA] dark:border-[#1F2E28] text-xs font-semibold transition cursor-pointer"
                  >
                    <Scale className="w-3.5 h-3.5" strokeWidth={1.65} />
                    + {c.addDelivery}
                  </button>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : frm.id)}
                      className="h-8 inline-flex items-center gap-1 px-3 rounded-lg text-xs font-semibold text-[#5B6660] dark:text-[#8E9C94] hover:bg-white dark:hover:bg-[#172520] border border-[#E6E2DA] dark:border-[#1F2E28] transition cursor-pointer"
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
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-[#7A847E] hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition cursor-pointer"
                      aria-label="Delete"
                    >
                      <Trash2 className="w-4 h-4" strokeWidth={1.65} />
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div className="p-4 sm:p-5 border-t border-[#E6E2DA] dark:border-[#1F2E28]">
                    <h4 className="text-[11px] font-bold text-[#5B6660] dark:text-[#8E9C94] uppercase tracking-wider mb-3">
                      {c.history} ({(frm.deliveries || []).length})
                    </h4>
                    {(frm.deliveries || []).length === 0 ? (
                      <p className="text-xs text-[#8A948E] dark:text-[#5D6B63] py-2">{c.noEntries}</p>
                    ) : (
                      <div className="overflow-x-auto border border-[#E6E2DA] dark:border-[#1F2E28] rounded-lg">
                        <table className="w-full text-start text-xs">
                          <thead>
                            <tr className="bg-[#FAF9F6] dark:bg-[#0D1613] text-[#5B6660] dark:text-[#8E9C94] font-semibold border-b border-[#E6E2DA] dark:border-[#1F2E28]">
                              <th className="p-2.5">{c.date}</th>
                              <th className="p-2.5">{c.weightKg}</th>
                              <th className="p-2.5">{c.pricePerKg}</th>
                              <th className="p-2.5">{c.totalValue}</th>
                              <th className="p-2.5">{c.amountPaid}</th>
                              <th className="p-2.5">{c.remaining}</th>
                              <th className="p-2.5"></th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#E6E2DA] dark:divide-[#1F2E28]">
                            {frm.deliveries.map((d) => {
                              const val = Number(d.weightKg || 0) * Number(d.pricePerKg || 0);
                              const rem = Math.max(0, val - Number(d.amountPaid || 0));
                              return (
                                <tr key={d.id}>
                                  <td className="p-2.5 tabular-nums text-[#7A847E] dark:text-[#7E8D85]">{d.date}</td>
                                  <td className="p-2.5 tabular-nums font-semibold text-[#18221D] dark:text-[#ECEFED]" dir="ltr">
                                    {formatWeight(d.weightKg)}
                                  </td>
                                  <td className="p-2.5 tabular-nums text-[#5B6660] dark:text-[#8E9C94]" dir="ltr">
                                    {formatCurrency(d.pricePerKg)}
                                  </td>
                                  <td className="p-2.5 tabular-nums font-semibold text-[#18221D] dark:text-[#ECEFED]" dir="ltr">
                                    {formatCurrency(val)}
                                  </td>
                                  <td className="p-2.5 tabular-nums font-semibold text-emerald-700 dark:text-emerald-400" dir="ltr">
                                    {formatCurrency(d.amountPaid)}
                                  </td>
                                  <td className="p-2.5 tabular-nums font-semibold" dir="ltr">
                                    {rem > 0 ? (
                                      <span className="text-rose-600 dark:text-rose-400">{formatCurrency(rem)}</span>
                                    ) : (
                                      <span className="text-emerald-700 dark:text-emerald-400">{c.settled}</span>
                                    )}
                                  </td>
                                  <td className="p-2.5 flex items-center justify-end gap-2">
                                    {rem > 0 && (
                                      <button
                                        type="button"
                                        onClick={() => updateFarmerDeliveryPayment(frm.id, d.id, val)}
                                        className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/40 text-[11px] font-semibold hover:bg-emerald-100 cursor-pointer"
                                      >
                                        <CheckCircle2 className="w-3 h-3" />
                                        {c.settleFull}
                                      </button>
                                    )}
                                    <button
                                      type="button"
                                      onClick={() => deleteFarmerDelivery(frm.id, d.id)}
                                      className="text-[#8A948E] hover:text-rose-600 cursor-pointer"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4">
          <div className="bg-white dark:bg-[#111B17] rounded-xl max-w-md w-full p-6 shadow-xl border border-[#E6E2DA] dark:border-[#1F2E28] space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E6E2DA] dark:border-[#1F2E28]">
              <h3 className="text-base font-bold text-[#18221D] dark:text-[#ECEFED]">{c.addFarmer}</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1.5 rounded-lg text-[#7A847E] hover:bg-[#F7F6F2] dark:hover:bg-[#172520] cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>
            <form onSubmit={handleCreateFarmer} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.name}</label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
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
                <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.village}</label>
                <input
                  type="text"
                  value={newVillage}
                  onChange={(e) => setNewVillage(e.target.value)}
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

      {/* Add Delivery Modal */}
      {deliveryFarmer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4">
          <div className="bg-white dark:bg-[#111B17] rounded-xl max-w-md w-full p-6 shadow-xl border border-[#E6E2DA] dark:border-[#1F2E28] space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E6E2DA] dark:border-[#1F2E28]">
              <div>
                <h3 className="text-base font-bold text-[#18221D] dark:text-[#ECEFED]">{c.addDelivery}</h3>
                <p className="text-xs text-[#9E7D45] dark:text-[#C6A46C] font-semibold">{deliveryFarmer.name}</p>
              </div>
              <button
                type="button"
                onClick={() => setDeliveryFarmer(null)}
                className="p-1.5 rounded-lg text-[#7A847E] hover:bg-[#F7F6F2] dark:hover:bg-[#172520] cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>
            <form onSubmit={handleAddDelivery} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.date}</label>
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
                  <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.weightKg}</label>
                  <input
                    type="number"
                    required
                    min="1"
                    dir="ltr"
                    value={delWeight}
                    onChange={(e) => setDelWeight(e.target.value)}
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
                    value={delPrice}
                    onChange={(e) => setDelPrice(e.target.value)}
                    className={`${inputClass} tabular-nums font-semibold`}
                  />
                </div>
              </div>
              {delWeight && delPrice && (
                <div className="p-3 rounded-lg bg-[#F7F6F2] dark:bg-[#0D1613] border border-[#E6E2DA] dark:border-[#1F2E28] flex items-center justify-between text-xs font-semibold">
                  <span className="text-[#5B6660] dark:text-[#8E9C94]">{c.totalValue}</span>
                  <span dir="ltr" className="tabular-nums text-sm text-emerald-700 dark:text-emerald-400">
                    {formatCurrency(Number(delWeight) * Number(delPrice))}
                  </span>
                </div>
              )}
              <div>
                <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.amountPaid}</label>
                <input
                  type="number"
                  min="0"
                  dir="ltr"
                  value={delPaid}
                  onChange={(e) => setDelPaid(e.target.value)}
                  placeholder="0"
                  className={`${inputClass} tabular-nums font-semibold`}
                />
              </div>
              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E6E2DA] dark:border-[#1F2E28]">
                <button
                  type="button"
                  onClick={() => setDeliveryFarmer(null)}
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
