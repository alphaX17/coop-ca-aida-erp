import React, { useState } from 'react';
import { Truck, Plus, Trash2, X, Check } from 'lucide-react';
import { useERP } from '../context/ERPContext';

const COPY = {
  ar: {
    title: 'النقلات إلى الشركة (Expéditions)',
    subtitle: 'تسجيل شحنات الكاكاو إلى شركات التصدير مع حساب التراجع، الوزن الصافي، والأرباح تلقائياً',
    addShipment: 'إضافة شحنة جديدة',
    emptyTitle: 'لا توجد شحنات مسجلة بعد',
    emptyDesc: 'ابدأ بتسجيل أول نقلة كاكاو إلى شركة التصدير لحساب الأرباح تلقائياً.',
    totalShipped: 'إجمالي المشحون',
    grossRevenue: 'إجمالي المبيعات',
    transportTotal: 'إجمالي النقل',
    netProfit: 'صافي أرباح الشحنات',
    date: 'التاريخ',
    destination: 'الوجهة / الشركة المشترية',
    baseWeight: 'الوزن الأساسي (kg)',
    shrinkage: 'نسبة التراجع (%)',
    effectiveWeight: 'الوزن الفعلي الصافي',
    purchasePrice: 'سعر الشراء / كغ (FCFA)',
    salePrice: 'سعر البيع / كغ (FCFA)',
    transportCost: 'تكلفة الشحن والنقل (FCFA)',
    profit: 'صافي الربح',
    preview: 'معاينة الحساب قبل الحفظ',
    save: 'حفظ الشحنة',
    cancel: 'إلغاء',
    deleteConfirm: 'هل أنت متأكد من حذف هذه الشحنة؟',
    toastSaved: 'تم تسجيل الشحنة بنجاح',
    destPlaceholder: 'مثال: Cargill - San Pedro',
  },
  fr: {
    title: 'Expéditions & Ventes',
    subtitle: 'Enregistrez les camions expédiés avec calcul automatique de la freinte et de la marge nette',
    addShipment: 'Nouvelle Expédition',
    emptyTitle: 'Aucune expédition enregistrée',
    emptyDesc: 'Ajoutez votre première expédition pour calculer automatiquement le bénéfice net.',
    totalShipped: 'Total Expédié',
    grossRevenue: 'Chiffre d’Affaires',
    transportTotal: 'Total Transport',
    netProfit: 'Marge Nette Expéditions',
    date: 'Date',
    destination: 'Destination / Acheteur',
    baseWeight: 'Poids de base (kg)',
    shrinkage: 'Freinte (%)',
    effectiveWeight: 'Poids net facturé',
    purchasePrice: 'Prix achat / kg (FCFA)',
    salePrice: 'Prix vente / kg (FCFA)',
    transportCost: 'Coût transport (FCFA)',
    profit: 'Marge nette',
    preview: 'Aperçu du calcul',
    save: 'Enregistrer',
    cancel: 'Annuler',
    deleteConfirm: 'Supprimer cette expédition ?',
    toastSaved: 'Expédition enregistrée',
    destPlaceholder: 'Ex: Cargill - San Pedro',
  },
  en: {
    title: 'Shipments & Sales',
    subtitle: 'Log outbound cocoa trucks with automatic shrinkage, effective weight, and net profit calculations',
    addShipment: 'New Shipment',
    emptyTitle: 'No shipments recorded yet',
    emptyDesc: 'Add your first outbound shipment to automatically calculate net profit.',
    totalShipped: 'Total Shipped',
    grossRevenue: 'Gross Revenue',
    transportTotal: 'Total Freight',
    netProfit: 'Shipments Net Profit',
    date: 'Date',
    destination: 'Destination / Buyer',
    baseWeight: 'Base Weight (kg)',
    shrinkage: 'Shrinkage (%)',
    effectiveWeight: 'Effective Weight',
    purchasePrice: 'Purchase / kg (FCFA)',
    salePrice: 'Sale / kg (FCFA)',
    transportCost: 'Transport Cost (FCFA)',
    profit: 'Net Profit',
    preview: 'Calculation Preview',
    save: 'Save Shipment',
    cancel: 'Cancel',
    deleteConfirm: 'Delete this shipment?',
    toastSaved: 'Shipment saved',
    destPlaceholder: 'e.g. Cargill - San Pedro',
  },
};

export default function Shipments() {
  const { kpis, lang, formatCurrency, formatWeight, addShipment, deleteShipment } = useERP();
  const c = COPY[lang] || COPY.ar;

  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState(false);

  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [destination, setDestination] = useState('');
  const [baseWeightKg, setBaseWeightKg] = useState('');
  const [shrinkagePct, setShrinkagePct] = useState('1.5');
  const [purchasePricePerKg, setPurchasePricePerKg] = useState('1500');
  const [salePricePerKg, setSalePricePerKg] = useState('1850');
  const [transportCost, setTransportCost] = useState('');

  const previewBase = Number(baseWeightKg || 0);
  const previewShrink = Number(shrinkagePct || 0);
  const previewEff = previewBase * (1 - previewShrink / 100);
  const previewRev = previewEff * Number(salePricePerKg || 0);
  const previewCost = previewBase * Number(purchasePricePerKg || 0);
  const previewFreight = Number(transportCost || 0);
  const previewProfit = previewRev - previewCost - previewFreight;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!destination.trim() || previewBase <= 0) return;
    addShipment({
      date,
      destination,
      baseWeightKg: previewBase,
      shrinkagePct: previewShrink,
      purchasePricePerKg: Number(purchasePricePerKg || 0),
      salePricePerKg: Number(salePricePerKg || 0),
      transportCost: previewFreight,
    });
    setDestination('');
    setBaseWeightKg('');
    setTransportCost('');
    setShowModal(false);
    setToast(true);
    setTimeout(() => setToast(false), 2500);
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

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#1B4332] dark:text-[#D4B47C]">{c.title}</h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-[#94A69E] mt-1">{c.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setDate(new Date().toISOString().split('T')[0]);
            setShowModal(true);
          }}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl bg-[#1B4332] hover:bg-[#143526] dark:bg-[#B08D57] dark:hover:bg-[#8E6F3E] text-white font-bold text-sm shadow-md transition cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          {c.addShipment}
        </button>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white dark:bg-[#11211B] rounded-2xl p-4 sm:p-5 border border-slate-200/90 dark:border-[#C6A46C]/15 shadow-xs">
          <span className="text-[11px] sm:text-xs font-semibold text-slate-500 dark:text-[#94A69E]">{c.totalShipped}</span>
          <p dir="ltr" className="text-lg sm:text-xl font-black font-mono text-slate-900 dark:text-[#F3F5F4] mt-1 text-start truncate">
            {formatWeight(kpis.totalShippedBaseWeightKg)}
          </p>
        </div>
        <div className="bg-white dark:bg-[#11211B] rounded-2xl p-4 sm:p-5 border border-slate-200/90 dark:border-[#C6A46C]/15 shadow-xs">
          <span className="text-[11px] sm:text-xs font-semibold text-slate-500 dark:text-[#94A69E]">{c.grossRevenue}</span>
          <p dir="ltr" className="text-lg sm:text-xl font-black font-mono text-blue-800 dark:text-blue-400 mt-1 text-start truncate">
            {formatCurrency(kpis.totalShipmentsGrossRevenue)}
          </p>
        </div>
        <div className="bg-white dark:bg-[#11211B] rounded-2xl p-4 sm:p-5 border border-slate-200/90 dark:border-[#C6A46C]/15 shadow-xs">
          <span className="text-[11px] sm:text-xs font-semibold text-slate-500 dark:text-[#94A69E]">{c.transportTotal}</span>
          <p dir="ltr" className="text-lg sm:text-xl font-black font-mono text-rose-600 dark:text-rose-400 mt-1 text-start truncate">
            {formatCurrency(kpis.totalShipmentsTransportCost)}
          </p>
        </div>
        <div className="bg-white dark:bg-[#11211B] rounded-2xl p-4 sm:p-5 border border-slate-200/90 dark:border-[#C6A46C]/15 shadow-xs">
          <span className="text-[11px] sm:text-xs font-semibold text-slate-500 dark:text-[#94A69E]">{c.netProfit}</span>
          <p dir="ltr" className="text-lg sm:text-xl font-black font-mono text-emerald-700 dark:text-emerald-400 mt-1 text-start truncate">
            {formatCurrency(kpis.totalShipmentsNetProfit)}
          </p>
        </div>
      </div>

      {/* Table or Empty State */}
      {kpis.detailedShipments.length === 0 ? (
        <div className="bg-white dark:bg-[#11211B] rounded-3xl border border-dashed border-slate-300 dark:border-[#C6A46C]/25 p-10 sm:p-14 text-center space-y-3">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#1B4332]/10 dark:bg-[#1B4332]/40 text-[#1B4332] dark:text-[#D4B47C] flex items-center justify-center">
            <Truck className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-black text-slate-900 dark:text-[#F3F5F4]">{c.emptyTitle}</h3>
          <p className="text-sm text-slate-500 dark:text-[#94A69E] max-w-md mx-auto">{c.emptyDesc}</p>
          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="inline-flex items-center gap-2 mt-2 px-5 py-2.5 rounded-2xl bg-[#1B4332] hover:bg-[#143526] dark:bg-[#B08D57] dark:hover:bg-[#8E6F3E] text-white font-bold text-sm transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            {c.addShipment}
          </button>
        </div>
      ) : (
        <div className="bg-white dark:bg-[#11211B] rounded-3xl border border-slate-200/90 dark:border-[#C6A46C]/15 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-start text-sm">
              <thead>
                <tr className="bg-[#FAF8F3] dark:bg-[#0E1B16] text-slate-700 dark:text-[#F3F5F4] text-xs font-bold border-b border-slate-200 dark:border-[#C6A46C]/15">
                  <th className="p-3.5">{c.date}</th>
                  <th className="p-3.5">{c.destination}</th>
                  <th className="p-3.5">{c.baseWeight}</th>
                  <th className="p-3.5">{c.shrinkage}</th>
                  <th className="p-3.5">{c.effectiveWeight}</th>
                  <th className="p-3.5">{c.transportCost}</th>
                  <th className="p-3.5">{c.profit}</th>
                  <th className="p-3.5"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-[#C6A46C]/10 font-medium">
                {kpis.detailedShipments.map((shp) => (
                  <tr key={shp.id} className="hover:bg-[#FAF8F3]/60 dark:hover:bg-[#172D24]/40 transition">
                    <td className="p-3.5 font-mono text-xs text-slate-500 dark:text-[#94A69E]">{shp.date}</td>
                    <td className="p-3.5 font-bold text-slate-900 dark:text-[#F3F5F4]">{shp.destination}</td>
                    <td className="p-3.5 font-mono font-bold text-slate-800 dark:text-[#F3F5F4]" dir="ltr">
                      {formatWeight(shp.baseWeightKg)}
                    </td>
                    <td className="p-3.5 font-mono text-xs font-bold text-amber-700 dark:text-amber-400" dir="ltr">
                      {shp.shrinkagePct}%
                    </td>
                    <td className="p-3.5 font-mono font-bold text-blue-800 dark:text-blue-400" dir="ltr">
                      {formatWeight(shp.effectiveWeightKg)}
                    </td>
                    <td className="p-3.5 font-mono text-xs text-rose-600 dark:text-rose-400" dir="ltr">
                      {formatCurrency(shp.transportCost)}
                    </td>
                    <td
                      className={`p-3.5 font-mono font-black ${
                        shp.netProfit >= 0
                          ? 'text-emerald-700 dark:text-emerald-300'
                          : 'text-rose-600 dark:text-rose-400'
                      }`}
                      dir="ltr"
                    >
                      {formatCurrency(shp.netProfit)}
                    </td>
                    <td className="p-3.5 text-end">
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm(c.deleteConfirm)) {
                            deleteShipment(shp.id);
                          }
                        }}
                        className="p-1.5 rounded-xl text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Shipment Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 dark:bg-black/80 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="bg-white dark:bg-[#11211B] rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 dark:border-[#C6A46C]/20 space-y-4 my-8">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-[#C6A46C]/15">
              <h3 className="text-lg font-black text-slate-900 dark:text-[#F3F5F4]">{c.addShipment}</h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:bg-slate-100 dark:hover:bg-[#172D24] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">{c.date}</label>
                  <input type="date" required value={date} onChange={(e) => setDate(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">{c.destination}</label>
                  <input
                    type="text"
                    required
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder={c.destPlaceholder}
                    className={inputClass}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">{c.baseWeight}</label>
                  <input
                    type="number"
                    required
                    min="1"
                    dir="ltr"
                    value={baseWeightKg}
                    onChange={(e) => setBaseWeightKg(e.target.value)}
                    className={`${inputClass} font-mono font-bold`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">{c.shrinkage}</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="100"
                    dir="ltr"
                    value={shrinkagePct}
                    onChange={(e) => setShrinkagePct(e.target.value)}
                    className={`${inputClass} font-mono font-bold`}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">{c.purchasePrice}</label>
                  <input
                    type="number"
                    required
                    min="0"
                    dir="ltr"
                    value={purchasePricePerKg}
                    onChange={(e) => setPurchasePricePerKg(e.target.value)}
                    className={`${inputClass} font-mono font-bold`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">{c.salePrice}</label>
                  <input
                    type="number"
                    required
                    min="0"
                    dir="ltr"
                    value={salePricePerKg}
                    onChange={(e) => setSalePricePerKg(e.target.value)}
                    className={`${inputClass} font-mono font-bold`}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">{c.transportCost}</label>
                <input
                  type="number"
                  min="0"
                  dir="ltr"
                  value={transportCost}
                  onChange={(e) => setTransportCost(e.target.value)}
                  placeholder="0"
                  className={`${inputClass} font-mono font-bold`}
                />
              </div>

              {previewBase > 0 && (
                <div className="p-3.5 rounded-2xl bg-[#FAF8F3] dark:bg-[#0E1B16] border border-[#B08D57]/30 space-y-1.5 text-xs">
                  <p className="font-black text-[#1B4332] dark:text-[#D4B47C]">{c.preview}</p>
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-[#94A69E]">{c.effectiveWeight}</span>
                    <span dir="ltr" className="font-mono font-bold text-slate-900 dark:text-[#F3F5F4]">
                      {formatWeight(previewEff)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-[#94A69E]">{c.grossRevenue}</span>
                    <span dir="ltr" className="font-mono font-bold text-blue-800 dark:text-blue-400">
                      {formatCurrency(previewRev)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-1 border-t border-slate-200 dark:border-[#C6A46C]/15">
                    <span className="font-bold text-slate-700 dark:text-[#F3F5F4]">{c.profit}</span>
                    <span
                      dir="ltr"
                      className={`font-mono font-black ${
                        previewProfit >= 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {formatCurrency(previewProfit)}
                    </span>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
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
