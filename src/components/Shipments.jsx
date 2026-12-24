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

  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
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
    'w-full h-10 px-3.5 rounded-lg border border-[#E6E2DA] dark:border-[#1F2E28] bg-[#F7F6F2] dark:bg-[#0D1613] text-[#18221D] dark:text-[#ECEFED] placeholder-[#8A948E] dark:placeholder-[#5D6B63] focus:outline-none focus:border-[#143326] dark:focus:border-[#C6A46C] text-sm';

  return (
    <div className="space-y-5 max-w-6xl mx-auto">
      {toast && (
        <div className="fixed bottom-5 start-5 z-50 flex items-center gap-2.5 bg-[#143326] dark:bg-[#111B17] text-white px-4 py-2.5 rounded-lg shadow-lg border border-[#9E7D45]/40">
          <Check className="w-4 h-4 text-[#C6A46C]" strokeWidth={2} />
          <span className="text-xs font-semibold">{c.toastSaved}</span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-[#143326] dark:text-[#ECEFED] tracking-tight">
            {c.title}
          </h2>
          <p className="text-xs text-[#5B6660] dark:text-[#8E9C94] mt-0.5">{c.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setDate(new Date().toISOString().split('T')[0]);
            setShowModal(true);
          }}
          className="h-9 inline-flex items-center justify-center gap-2 px-4 rounded-lg bg-[#143326] hover:bg-[#0E241B] dark:bg-[#9E7D45] dark:hover:bg-[#7F6334] text-white font-semibold text-xs transition cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" strokeWidth={1.75} />
          {c.addShipment}
        </button>
      </div>

      {/* Unified Summary Strip */}
      <div className="bg-white dark:bg-[#111B17] rounded-xl border border-[#E6E2DA] dark:border-[#1F2E28] shadow-[0_1px_2px_rgba(17,24,20,0.03)] grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-[#E6E2DA] dark:divide-[#1F2E28]">
        <div className="p-4">
          <span className="text-[11px] font-medium text-[#7A847E] dark:text-[#7E8D85] block">{c.totalShipped}</span>
          <p dir="ltr" className="text-base sm:text-lg font-bold tabular-nums text-[#18221D] dark:text-[#ECEFED] mt-1 text-start">
            {formatWeight(kpis.totalShippedBaseWeightKg)}
          </p>
        </div>
        <div className="p-4">
          <span className="text-[11px] font-medium text-[#7A847E] dark:text-[#7E8D85] block">{c.grossRevenue}</span>
          <p dir="ltr" className="text-base sm:text-lg font-bold tabular-nums text-[#18221D] dark:text-[#ECEFED] mt-1 text-start">
            {formatCurrency(kpis.totalShipmentsGrossRevenue)}
          </p>
        </div>
        <div className="p-4">
          <span className="text-[11px] font-medium text-[#7A847E] dark:text-[#7E8D85] block">{c.transportTotal}</span>
          <p dir="ltr" className="text-base sm:text-lg font-bold tabular-nums text-rose-600 dark:text-rose-400 mt-1 text-start">
            {formatCurrency(kpis.totalShipmentsTransportCost)}
          </p>
        </div>
        <div className="p-4">
          <span className="text-[11px] font-medium text-[#7A847E] dark:text-[#7E8D85] block">{c.netProfit}</span>
          <p dir="ltr" className="text-base sm:text-lg font-bold tabular-nums text-emerald-700 dark:text-emerald-400 mt-1 text-start">
            {formatCurrency(kpis.totalShipmentsNetProfit)}
          </p>
        </div>
      </div>

      {/* Table or Empty State */}
      {kpis.detailedShipments.length === 0 ? (
        <div className="bg-white dark:bg-[#111B17] rounded-xl border border-dashed border-[#D5CFC2] dark:border-[#24362E] p-10 text-center space-y-2.5">
          <Truck className="w-7 h-7 mx-auto text-[#9E7D45] dark:text-[#C6A46C]" strokeWidth={1.5} />
          <h3 className="text-sm font-bold text-[#18221D] dark:text-[#ECEFED]">{c.emptyTitle}</h3>
          <p className="text-xs text-[#5B6660] dark:text-[#8E9C94] max-w-md mx-auto">{c.emptyDesc}</p>
          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="h-9 inline-flex items-center gap-1.5 mt-1 px-4 rounded-lg bg-[#143326] hover:bg-[#0E241B] dark:bg-[#9E7D45] dark:hover:bg-[#7F6334] text-white font-semibold text-xs transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            {c.addShipment}
          </button>
        </div>
      ) : (
        <div className="bg-white dark:bg-[#111B17] rounded-xl border border-[#E6E2DA] dark:border-[#1F2E28] shadow-[0_1px_2px_rgba(17,24,20,0.03)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-start text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#FAF9F6] dark:bg-[#0D1613] text-[#5B6660] dark:text-[#8E9C94] text-[11px] font-semibold uppercase tracking-wide border-b border-[#E6E2DA] dark:border-[#1F2E28]">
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
              <tbody className="divide-y divide-[#E6E2DA] dark:divide-[#1F2E28]">
                {kpis.detailedShipments.map((shp) => (
                  <tr key={shp.id} className="hover:bg-[#FAF9F6] dark:hover:bg-[#172520]/60 transition">
                    <td className="p-3.5 tabular-nums text-xs text-[#7A847E] dark:text-[#7E8D85]">{shp.date}</td>
                    <td className="p-3.5 font-semibold text-[#18221D] dark:text-[#ECEFED]">{shp.destination}</td>
                    <td className="p-3.5 tabular-nums font-semibold text-[#18221D] dark:text-[#ECEFED]" dir="ltr">
                      {formatWeight(shp.baseWeightKg)}
                    </td>
                    <td className="p-3.5 tabular-nums text-xs font-semibold text-[#9E7D45] dark:text-[#C6A46C]" dir="ltr">
                      {shp.shrinkagePct}%
                    </td>
                    <td className="p-3.5 tabular-nums font-semibold text-[#18221D] dark:text-[#ECEFED]" dir="ltr">
                      {formatWeight(shp.effectiveWeightKg)}
                    </td>
                    <td className="p-3.5 tabular-nums text-xs text-rose-600 dark:text-rose-400" dir="ltr">
                      {formatCurrency(shp.transportCost)}
                    </td>
                    <td
                      className={`p-3.5 tabular-nums font-bold ${
                        shp.netProfit >= 0
                          ? 'text-emerald-700 dark:text-emerald-400'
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
                        className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#7A847E] hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" strokeWidth={1.65} />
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4 overflow-y-auto">
          <div className="bg-white dark:bg-[#111B17] rounded-xl max-w-lg w-full p-6 shadow-xl border border-[#E6E2DA] dark:border-[#1F2E28] space-y-4 my-8">
            <div className="flex items-center justify-between pb-3 border-b border-[#E6E2DA] dark:border-[#1F2E28]">
              <h3 className="text-base font-bold text-[#18221D] dark:text-[#ECEFED]">{c.addShipment}</h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-1.5 rounded-lg text-[#7A847E] hover:bg-[#F7F6F2] dark:hover:bg-[#172520] cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.date}</label>
                  <input type="date" required value={date} onChange={(e) => setDate(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.destination}</label>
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
                  <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.baseWeight}</label>
                  <input
                    type="number"
                    required
                    min="1"
                    dir="ltr"
                    value={baseWeightKg}
                    onChange={(e) => setBaseWeightKg(e.target.value)}
                    className={`${inputClass} tabular-nums font-semibold`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.shrinkage}</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="100"
                    dir="ltr"
                    value={shrinkagePct}
                    onChange={(e) => setShrinkagePct(e.target.value)}
                    className={`${inputClass} tabular-nums font-semibold`}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.purchasePrice}</label>
                  <input
                    type="number"
                    required
                    min="0"
                    dir="ltr"
                    value={purchasePricePerKg}
                    onChange={(e) => setPurchasePricePerKg(e.target.value)}
                    className={`${inputClass} tabular-nums font-semibold`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.salePrice}</label>
                  <input
                    type="number"
                    required
                    min="0"
                    dir="ltr"
                    value={salePricePerKg}
                    onChange={(e) => setSalePricePerKg(e.target.value)}
                    className={`${inputClass} tabular-nums font-semibold`}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.transportCost}</label>
                <input
                  type="number"
                  min="0"
                  dir="ltr"
                  value={transportCost}
                  onChange={(e) => setTransportCost(e.target.value)}
                  placeholder="0"
                  className={`${inputClass} tabular-nums font-semibold`}
                />
              </div>

              {previewBase > 0 && (
                <div className="p-3.5 rounded-lg bg-[#F7F6F2] dark:bg-[#0D1613] border border-[#E6E2DA] dark:border-[#1F2E28] space-y-1.5 text-xs">
                  <p className="font-bold text-[#143326] dark:text-[#C6A46C]">{c.preview}</p>
                  <div className="flex justify-between">
                    <span className="text-[#5B6660] dark:text-[#8E9C94]">{c.effectiveWeight}</span>
                    <span dir="ltr" className="tabular-nums font-semibold text-[#18221D] dark:text-[#ECEFED]">
                      {formatWeight(previewEff)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5B6660] dark:text-[#8E9C94]">{c.grossRevenue}</span>
                    <span dir="ltr" className="tabular-nums font-semibold text-[#18221D] dark:text-[#ECEFED]">
                      {formatCurrency(previewRev)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-1.5 border-t border-[#E6E2DA] dark:border-[#1F2E28]">
                    <span className="font-semibold text-[#18221D] dark:text-[#ECEFED]">{c.profit}</span>
                    <span
                      dir="ltr"
                      className={`tabular-nums font-bold ${
                        previewProfit >= 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {formatCurrency(previewProfit)}
                    </span>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E6E2DA] dark:border-[#1F2E28]">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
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
