import React, { useState } from 'react';
import {
  Printer,
  Settings,
  Plus,
  Trash2,
  X,
  ArrowDownLeft,
  ArrowUpRight,
  Check,
  Wallet,
} from 'lucide-react';
import { useERP } from '../context/ERPContext';

const COPY = {
  ar: {
    title: 'تقرير ختام الموسم',
    subtitle: 'القوائم الختامية، حركة البنك، سحوبات الأرباح، وإعدادات رأس المال وسعة المستودع',
    print: 'طباعة التقرير',
    settings: 'إعدادات الموسم',
    pnlTitle: 'قائمة الأرباح والخسائر',
    treasuryTitle: 'حركة التمويل والبنك',
    grossRevenue: '(+) إجمالي مبيعات الشحنات',
    purchaseCost: '(-) تكلفة شراء الكاكاو',
    transportCost: '(-) تكلفة النقل والشحن',
    grossMargin: '(=) مجمل ربح الشحنات',
    operatingExpenses: '(-) المصاريف التشغيلية',
    paidSalaries: '(-) الرواتب المدفوعة',
    netProfit: '(=) صافي ربح الموسم',
    openingCapital: 'رأس المال الافتتاحي',
    warehouseCapacity: 'سعة المستودع (kg)',
    bankDeposits: '(+) إيداعات البنك',
    bankWithdrawals: '(-) سحوبات البنك',
    netBank: 'صافي رصيد البنك',
    pisteurBalance: 'سلف معلقة لدى الوسطاء',
    farmerPayables: 'مستحقات معلقة للمزارعين',
    ownerWithdrawals: 'سحوبات أرباح الإدارة',
    addWithdrawal: 'تسجيل سحب أرباح',
    addBankTx: 'حركة بنكية',
    currentStock: 'المخزون الحالي',
    withdrawalsList: 'سجل سحوبات الأرباح',
    bankList: 'سجل الحركات البنكية',
    noEntries: 'لا توجد حركات مسجلة',
    date: 'التاريخ',
    amount: 'المبلغ (FCFA)',
    note: 'البيان / المرجع',
    deposit: 'إيداع',
    withdrawal: 'سحب',
    save: 'حفظ',
    cancel: 'إلغاء',
    toastSaved: 'تم التحديث بنجاح',
  },
  fr: {
    title: 'Bilan de Campagne',
    subtitle: 'Compte d’exploitation, flux bancaires, prélèvements et paramètres du capital',
    print: 'Imprimer le Bilan',
    settings: 'Paramètres',
    pnlTitle: 'Compte de Résultat',
    treasuryTitle: 'Trésorerie & Banque',
    grossRevenue: '(+) Revenus bruts expéditions',
    purchaseCost: '(-) Coût d’achat cacao',
    transportCost: '(-) Frais de transport',
    grossMargin: '(=) Marge brute expéditions',
    operatingExpenses: '(-) Charges d’exploitation',
    paidSalaries: '(-) Salaires versés',
    netProfit: '(=) Résultat net campagne',
    openingCapital: 'Capital d’ouverture',
    warehouseCapacity: 'Capacité entrepôt (kg)',
    bankDeposits: '(+) Dépôts bancaires',
    bankWithdrawals: '(-) Retraits bancaires',
    netBank: 'Solde net banque',
    pisteurBalance: 'Avances pisteurs en cours',
    farmerPayables: 'Dettes producteurs',
    ownerWithdrawals: 'Prélèvements direction',
    addWithdrawal: 'Nouveau prélèvement',
    addBankTx: 'Opération banque',
    currentStock: 'Stock actuel',
    withdrawalsList: 'Historique des prélèvements',
    bankList: 'Historique bancaire',
    noEntries: 'Aucune opération enregistrée',
    date: 'Date',
    amount: 'Montant (FCFA)',
    note: 'Note / Référence',
    deposit: 'Dépôt',
    withdrawal: 'Retrait',
    save: 'Enregistrer',
    cancel: 'Annuler',
    toastSaved: 'Mis à jour avec succès',
  },
  en: {
    title: 'Season Summary',
    subtitle: 'Profit & Loss statement, bank ledger, owner withdrawals, and cooperative capital settings',
    print: 'Print Report',
    settings: 'Season Settings',
    pnlTitle: 'Profit & Loss Statement',
    treasuryTitle: 'Treasury & Bank',
    grossRevenue: '(+) Gross Shipment Revenue',
    purchaseCost: '(-) Cocoa Purchase Cost',
    transportCost: '(-) Freight & Transport',
    grossMargin: '(=) Gross Shipment Margin',
    operatingExpenses: '(-) Operating Expenses',
    paidSalaries: '(-) Paid Salaries',
    netProfit: '(=) Season Net Profit',
    openingCapital: 'Opening Capital',
    warehouseCapacity: 'Warehouse Capacity (kg)',
    bankDeposits: '(+) Bank Deposits',
    bankWithdrawals: '(-) Bank Withdrawals',
    netBank: 'Net Bank Balance',
    pisteurBalance: 'Outstanding Pisteur Advances',
    farmerPayables: 'Farmer Payables',
    ownerWithdrawals: 'Owner Withdrawals',
    addWithdrawal: 'Record Withdrawal',
    addBankTx: 'Bank Entry',
    currentStock: 'Current Stock',
    withdrawalsList: 'Withdrawals History',
    bankList: 'Bank Transactions',
    noEntries: 'No entries recorded',
    date: 'Date',
    amount: 'Amount (FCFA)',
    note: 'Note / Reference',
    deposit: 'Deposit',
    withdrawal: 'Withdrawal',
    save: 'Save',
    cancel: 'Cancel',
    toastSaved: 'Updated successfully',
  },
};

export default function SeasonSummary() {
  const {
    openingCapital,
    warehouseCapacityKg,
    bankTransactions,
    ownerWithdrawals,
    kpis,
    lang,
    formatCurrency,
    formatWeight,
    updateSettings,
    addBankTransaction,
    deleteBankTransaction,
    addOwnerWithdrawal,
    deleteOwnerWithdrawal,
  } = useERP();
  const c = COPY[lang] || COPY.ar;

  const [toast, setToast] = useState(false);

  // Settings modal
  const [showSettings, setShowSettings] = useState(false);
  const [capInput, setCapInput] = useState(String(openingCapital));
  const [whInput, setWhInput] = useState(String(warehouseCapacityKg));

  // Owner withdrawal modal
  const [showOwnModal, setShowOwnModal] = useState(false);
  const [ownDate, setOwnDate] = useState(new Date().toISOString().split('T')[0]);
  const [ownAmount, setOwnAmount] = useState('');
  const [ownNote, setOwnNote] = useState('');

  // Bank modal
  const [showBankModal, setShowBankModal] = useState(false);
  const [bnkType, setBnkType] = useState('deposit');
  const [bnkDate, setBnkDate] = useState(new Date().toISOString().split('T')[0]);
  const [bnkAmount, setBnkAmount] = useState('');
  const [bnkRef, setBnkRef] = useState('');

  const triggerToast = () => {
    setToast(true);
    setTimeout(() => setToast(false), 2500);
  };

  const handleSaveSettings = (e) => {
    e.preventDefault();
    updateSettings({
      openingCapital: Number(capInput || 0),
      warehouseCapacityKg: Number(whInput || 0),
    });
    setShowSettings(false);
    triggerToast();
  };

  const handleAddWithdrawal = (e) => {
    e.preventDefault();
    if (!ownAmount || Number(ownAmount) <= 0) return;
    addOwnerWithdrawal({ date: ownDate, amount: Number(ownAmount), note: ownNote });
    setOwnAmount('');
    setOwnNote('');
    setShowOwnModal(false);
    triggerToast();
  };

  const handleAddBank = (e) => {
    e.preventDefault();
    if (!bnkAmount || Number(bnkAmount) <= 0) return;
    addBankTransaction({ type: bnkType, date: bnkDate, amount: Number(bnkAmount), reference: bnkRef });
    setBnkAmount('');
    setBnkRef('');
    setShowBankModal(false);
    triggerToast();
  };

  const inputClass =
    'w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-[#C6A46C]/20 bg-white dark:bg-[#0D1A15] text-slate-900 dark:text-[#F3F5F4] focus:outline-none focus:ring-2 focus:ring-[#1B4332] dark:focus:ring-[#C6A46C] text-sm';

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-in fade-in duration-300">
      {toast && (
        <div className="fixed bottom-6 start-6 z-50 flex items-center gap-2.5 bg-[#1B4332] dark:bg-[#11211B] text-white px-5 py-3 rounded-2xl shadow-xl border border-[#B08D57]/40 print:hidden">
          <Check className="w-4 h-4 text-[#D4B47C]" />
          <span className="text-sm font-bold">{c.toastSaved}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#1B4332] dark:text-[#D4B47C]">{c.title}</h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-[#94A69E] mt-1">{c.subtitle}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setCapInput(String(openingCapital));
              setWhInput(String(warehouseCapacityKg));
              setShowSettings(true);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl border border-slate-200 dark:border-[#C6A46C]/25 bg-white dark:bg-[#11211B] text-slate-700 dark:text-[#F3F5F4] text-xs sm:text-sm font-bold cursor-pointer hover:bg-slate-50 dark:hover:bg-[#172D24]"
          >
            <Settings className="w-4 h-4 text-[#B08D57]" />
            {c.settings}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-[#1B4332] hover:bg-[#143526] dark:bg-[#B08D57] dark:hover:bg-[#8E6F3E] text-white text-xs sm:text-sm font-bold shadow-md cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            {c.print}
          </button>
        </div>
      </div>

      {/* P&L and Treasury */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-[#11211B] p-6 sm:p-7 rounded-3xl border border-slate-200/90 dark:border-[#C6A46C]/15 shadow-xs space-y-3 text-sm">
          <h3 className="text-lg font-black text-[#1B4332] dark:text-[#D4B47C] pb-3 border-b border-slate-100 dark:border-[#C6A46C]/15">
            {c.pnlTitle}
          </h3>
          <div className="flex justify-between py-2 border-b border-slate-100 dark:border-[#C6A46C]/10">
            <span className="font-semibold text-slate-700 dark:text-slate-200">{c.grossRevenue}</span>
            <span dir="ltr" className="font-mono font-bold text-slate-900 dark:text-[#F3F5F4]">
              {formatCurrency(kpis.totalShipmentsGrossRevenue)}
            </span>
          </div>
          <div className="flex justify-between py-2 border-b border-slate-100 dark:border-[#C6A46C]/10 text-blue-800 dark:text-blue-400">
            <span className="font-semibold">{c.purchaseCost}</span>
            <span dir="ltr" className="font-mono font-bold">
              {formatCurrency(kpis.totalShipmentsPurchaseCost)}
            </span>
          </div>
          <div className="flex justify-between py-2 border-b border-slate-100 dark:border-[#C6A46C]/10 text-rose-700 dark:text-rose-400">
            <span className="font-semibold">{c.transportCost}</span>
            <span dir="ltr" className="font-mono font-bold">
              {formatCurrency(kpis.totalShipmentsTransportCost)}
            </span>
          </div>
          <div className="flex justify-between py-2.5 bg-emerald-50 dark:bg-emerald-950/40 px-3 rounded-2xl border border-emerald-200 dark:border-emerald-800/40 text-emerald-950 dark:text-emerald-300 font-extrabold">
            <span>{c.grossMargin}</span>
            <span dir="ltr" className="font-mono text-base">
              {formatCurrency(kpis.totalShipmentsNetProfit)}
            </span>
          </div>
          <div className="flex justify-between py-2 border-b border-slate-100 dark:border-[#C6A46C]/10 text-amber-700 dark:text-amber-400">
            <span className="font-semibold">{c.operatingExpenses}</span>
            <span dir="ltr" className="font-mono font-bold">
              {formatCurrency(kpis.totalOperatingExpenses)}
            </span>
          </div>
          <div className="flex justify-between py-2 border-b border-slate-100 dark:border-[#C6A46C]/10 text-amber-700 dark:text-amber-400">
            <span className="font-semibold">{c.paidSalaries}</span>
            <span dir="ltr" className="font-mono font-bold">
              {formatCurrency(kpis.totalPaidSalaries)}
            </span>
          </div>
          <div className="flex justify-between py-3.5 bg-[#1B4332] dark:bg-[#143526] text-white px-4 rounded-2xl font-black shadow-md border border-emerald-800/40 dark:border-[#C6A46C]/30">
            <span>{c.netProfit}</span>
            <span dir="ltr" className="font-mono text-xl text-[#FAF8F3] dark:text-[#D4B47C]">
              {formatCurrency(kpis.seasonNetProfit)}
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-[#11211B] p-6 sm:p-7 rounded-3xl border border-slate-200/90 dark:border-[#C6A46C]/15 shadow-xs space-y-3 text-sm">
          <h3 className="text-lg font-black text-[#1B4332] dark:text-[#D4B47C] pb-3 border-b border-slate-100 dark:border-[#C6A46C]/15">
            {c.treasuryTitle}
          </h3>
          <div className="flex justify-between py-2 border-b border-slate-100 dark:border-[#C6A46C]/10">
            <span className="font-semibold text-slate-700 dark:text-slate-200">{c.openingCapital}</span>
            <span dir="ltr" className="font-mono font-bold text-slate-900 dark:text-[#F3F5F4]">
              {formatCurrency(openingCapital)}
            </span>
          </div>
          <div className="flex justify-between py-2 border-b border-slate-100 dark:border-[#C6A46C]/10 text-emerald-800 dark:text-emerald-400">
            <span className="font-semibold">{c.bankDeposits}</span>
            <span dir="ltr" className="font-mono font-bold">
              {formatCurrency(kpis.totalBankDeposits)}
            </span>
          </div>
          <div className="flex justify-between py-2 border-b border-slate-100 dark:border-[#C6A46C]/10 text-blue-800 dark:text-blue-400">
            <span className="font-semibold">{c.bankWithdrawals}</span>
            <span dir="ltr" className="font-mono font-bold">
              {formatCurrency(kpis.totalBankWithdrawals)}
            </span>
          </div>
          <div className="flex justify-between py-2 border-b border-slate-100 dark:border-[#C6A46C]/10 text-amber-800 dark:text-amber-400">
            <span className="font-semibold">{c.pisteurBalance}</span>
            <span dir="ltr" className="font-mono font-bold">
              {formatCurrency(kpis.netPisteurBalance)}
            </span>
          </div>
          <div className="flex justify-between py-2 border-b border-slate-100 dark:border-[#C6A46C]/10 text-rose-800 dark:text-rose-400">
            <span className="font-semibold">{c.farmerPayables}</span>
            <span dir="ltr" className="font-mono font-bold">
              {formatCurrency(kpis.farmerPayables)}
            </span>
          </div>
          <div className="flex justify-between py-2 border-b border-slate-100 dark:border-[#C6A46C]/10 text-purple-800 dark:text-purple-400">
            <span className="font-semibold">{c.ownerWithdrawals}</span>
            <span dir="ltr" className="font-mono font-bold">
              {formatCurrency(kpis.totalOwnerWithdrawals)}
            </span>
          </div>
          <div className="flex justify-between py-3.5 bg-gradient-to-l from-[#B08D57] to-[#8E6F3E] dark:from-[#9C7942] dark:to-[#6E5328] text-white px-4 rounded-2xl font-black shadow-md">
            <span>{c.currentStock}</span>
            <span dir="ltr" className="font-mono text-lg">
              {formatWeight(kpis.currentStockKg)} / {formatWeight(warehouseCapacityKg)}
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Ledgers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 print:hidden">
        {/* Bank Transactions */}
        <div className="bg-white dark:bg-[#11211B] p-6 rounded-3xl border border-slate-200/90 dark:border-[#C6A46C]/15 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-black text-slate-900 dark:text-[#F3F5F4]">{c.bankList}</h3>
            <button
              type="button"
              onClick={() => setShowBankModal(true)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#1B4332]/10 dark:bg-[#1B4332]/40 text-[#1B4332] dark:text-[#D4B47C] text-xs font-bold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              {c.addBankTx}
            </button>
          </div>
          {bankTransactions.length === 0 ? (
            <p className="text-xs text-slate-400 dark:text-[#647870] py-4 text-center">{c.noEntries}</p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-[#C6A46C]/10 max-h-64 overflow-y-auto">
              {bankTransactions.map((tx) => (
                <div key={tx.id} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    {tx.type === 'deposit' ? (
                      <ArrowDownLeft className="w-4 h-4 text-emerald-600 shrink-0" />
                    ) : (
                      <ArrowUpRight className="w-4 h-4 text-amber-600 shrink-0" />
                    )}
                    <div className="min-w-0">
                      <span className="font-mono text-slate-500 dark:text-[#94A69E]">{tx.date}</span>
                      {tx.reference && (
                        <p className="text-slate-800 dark:text-[#F3F5F4] font-semibold truncate">{tx.reference}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      dir="ltr"
                      className={`font-mono font-bold ${
                        tx.type === 'deposit'
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-amber-700 dark:text-amber-400'
                      }`}
                    >
                      {formatCurrency(tx.amount)}
                    </span>
                    <button
                      type="button"
                      onClick={() => deleteBankTransaction(tx.id)}
                      className="text-slate-400 hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Owner Withdrawals */}
        <div className="bg-white dark:bg-[#11211B] p-6 rounded-3xl border border-slate-200/90 dark:border-[#C6A46C]/15 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-black text-slate-900 dark:text-[#F3F5F4]">{c.withdrawalsList}</h3>
            <button
              type="button"
              onClick={() => setShowOwnModal(true)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#B08D57]/15 dark:bg-[#B08D57]/25 text-[#8E6F3E] dark:text-[#D4B47C] text-xs font-bold cursor-pointer"
            >
              <Wallet className="w-3.5 h-3.5" />
              {c.addWithdrawal}
            </button>
          </div>
          {ownerWithdrawals.length === 0 ? (
            <p className="text-xs text-slate-400 dark:text-[#647870] py-4 text-center">{c.noEntries}</p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-[#C6A46C]/10 max-h-64 overflow-y-auto">
              {ownerWithdrawals.map((w) => (
                <div key={w.id} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                  <div className="min-w-0">
                    <span className="font-mono text-slate-500 dark:text-[#94A69E]">{w.date}</span>
                    {w.note && <p className="text-slate-800 dark:text-[#F3F5F4] font-semibold truncate">{w.note}</p>}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span dir="ltr" className="font-mono font-bold text-purple-700 dark:text-purple-400">
                      {formatCurrency(w.amount)}
                    </span>
                    <button
                      type="button"
                      onClick={() => deleteOwnerWithdrawal(w.id)}
                      className="text-slate-400 hover:text-rose-600 cursor-pointer"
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

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 dark:bg-black/80 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-[#11211B] rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 dark:border-[#C6A46C]/20 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-[#C6A46C]/15">
              <h3 className="text-lg font-black text-slate-900 dark:text-[#F3F5F4]">{c.settings}</h3>
              <button type="button" onClick={() => setShowSettings(false)} className="p-1.5 rounded-xl text-slate-400 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveSettings} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">{c.openingCapital}</label>
                <input
                  type="number"
                  min="0"
                  dir="ltr"
                  value={capInput}
                  onChange={(e) => setCapInput(e.target.value)}
                  className={`${inputClass} font-mono font-bold`}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">{c.warehouseCapacity}</label>
                <input
                  type="number"
                  min="1"
                  dir="ltr"
                  value={whInput}
                  onChange={(e) => setWhInput(e.target.value)}
                  className={`${inputClass} font-mono font-bold`}
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSettings(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-[#C6A46C]/20 text-slate-700 dark:text-[#94A69E] text-xs font-semibold cursor-pointer"
                >
                  {c.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#1B4332] dark:bg-[#B08D57] text-white text-xs font-bold cursor-pointer"
                >
                  {c.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Owner Withdrawal Modal */}
      {showOwnModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 dark:bg-black/80 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-[#11211B] rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 dark:border-[#C6A46C]/20 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-[#C6A46C]/15">
              <h3 className="text-lg font-black text-slate-900 dark:text-[#F3F5F4]">{c.addWithdrawal}</h3>
              <button type="button" onClick={() => setShowOwnModal(false)} className="p-1.5 rounded-xl text-slate-400 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddWithdrawal} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">{c.date}</label>
                <input type="date" required value={ownDate} onChange={(e) => setOwnDate(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">{c.amount}</label>
                <input
                  type="number"
                  required
                  min="1"
                  dir="ltr"
                  value={ownAmount}
                  onChange={(e) => setOwnAmount(e.target.value)}
                  className={`${inputClass} font-mono font-bold`}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">{c.note}</label>
                <input type="text" value={ownNote} onChange={(e) => setOwnNote(e.target.value)} className={inputClass} />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowOwnModal(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-[#C6A46C]/20 text-slate-700 dark:text-[#94A69E] text-xs font-semibold cursor-pointer"
                >
                  {c.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#1B4332] dark:bg-[#B08D57] text-white text-xs font-bold cursor-pointer"
                >
                  {c.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Bank Transaction Modal */}
      {showBankModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 dark:bg-black/80 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-[#11211B] rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 dark:border-[#C6A46C]/20 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-[#C6A46C]/15">
              <h3 className="text-lg font-black text-slate-900 dark:text-[#F3F5F4]">{c.addBankTx}</h3>
              <button type="button" onClick={() => setShowBankModal(false)} className="p-1.5 rounded-xl text-slate-400 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddBank} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setBnkType('deposit')}
                  className={`py-2.5 rounded-xl text-xs font-bold border cursor-pointer ${
                    bnkType === 'deposit'
                      ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-300 border-emerald-400'
                      : 'bg-slate-50 dark:bg-[#0D1A15] text-slate-600 dark:text-[#94A69E] border-slate-200 dark:border-[#C6A46C]/20'
                  }`}
                >
                  {c.deposit}
                </button>
                <button
                  type="button"
                  onClick={() => setBnkType('withdrawal')}
                  className={`py-2.5 rounded-xl text-xs font-bold border cursor-pointer ${
                    bnkType === 'withdrawal'
                      ? 'bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-300 border-amber-400'
                      : 'bg-slate-50 dark:bg-[#0D1A15] text-slate-600 dark:text-[#94A69E] border-slate-200 dark:border-[#C6A46C]/20'
                  }`}
                >
                  {c.withdrawal}
                </button>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">{c.date}</label>
                <input type="date" required value={bnkDate} onChange={(e) => setBnkDate(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">{c.amount}</label>
                <input
                  type="number"
                  required
                  min="1"
                  dir="ltr"
                  value={bnkAmount}
                  onChange={(e) => setBnkAmount(e.target.value)}
                  className={`${inputClass} font-mono font-bold`}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">{c.note}</label>
                <input type="text" value={bnkRef} onChange={(e) => setBnkRef(e.target.value)} className={inputClass} />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowBankModal(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-[#C6A46C]/20 text-slate-700 dark:text-[#94A69E] text-xs font-semibold cursor-pointer"
                >
                  {c.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#1B4332] dark:bg-[#B08D57] text-white text-xs font-bold cursor-pointer"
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
