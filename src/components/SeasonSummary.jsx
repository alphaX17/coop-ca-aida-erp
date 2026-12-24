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
  const logoUrl = `${import.meta.env.BASE_URL}cacao.png`;
  const [reportDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [toast, setToast] = useState(false);

  const [showSettings, setShowSettings] = useState(false);
  const [capInput, setCapInput] = useState(String(openingCapital));
  const [whInput, setWhInput] = useState(String(warehouseCapacityKg));

  const [showOwnModal, setShowOwnModal] = useState(false);
  const [ownDate, setOwnDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [ownAmount, setOwnAmount] = useState('');
  const [ownNote, setOwnNote] = useState('');

  const [showBankModal, setShowBankModal] = useState(false);
  const [bnkType, setBnkType] = useState('deposit');
  const [bnkDate, setBnkDate] = useState(() => new Date().toISOString().split('T')[0]);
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
    'w-full h-10 px-3.5 rounded-lg border border-[#E6E2DA] dark:border-[#1F2E28] bg-[#F7F6F2] dark:bg-[#0D1613] text-[#18221D] dark:text-[#ECEFED] focus:outline-none focus:border-[#143326] dark:focus:border-[#C6A46C] text-sm';

  return (
    <div className="erp-print-report space-y-5 print:space-y-4 max-w-6xl mx-auto">
      {toast && (
        <div className="fixed bottom-5 start-5 z-50 flex items-center gap-2.5 bg-[#143326] dark:bg-[#111B17] text-white px-4 py-2.5 rounded-lg shadow-lg border border-[#9E7D45]/40 print:hidden">
          <Check className="w-4 h-4 text-[#C6A46C]" strokeWidth={2} />
          <span className="text-xs font-semibold">{c.toastSaved}</span>
        </div>
      )}

      {/* Print-Only Official Minimalist Letterhead (Logo + Cooperative Name + Report Title + Date) */}
      <div className="hidden print:flex items-center justify-between gap-4 pb-3 border-b-2 border-[#143326]">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-full bg-white p-1 border border-[#9E7D45]/50 flex items-center justify-center shrink-0">
            <img src={logoUrl} alt="COOP CA AÏDA Logo" className="w-full h-full object-contain" />
          </div>
          <div className="leading-snug">
            <h1 className="text-xl font-bold text-[#143326] tracking-tight">COOP CA AÏDA DE MAN</h1>
            <p className="text-sm font-semibold text-[#5B6660]">{c.title}</p>
          </div>
        </div>
        <div className="text-end shrink-0">
          <span className="text-[11px] font-medium text-[#7A847E] block">{c.date}</span>
          <span dir="ltr" className="text-sm font-bold tabular-nums text-[#18221D]">
            {reportDate}
          </span>
        </div>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 print:hidden">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-[#143326] dark:text-[#ECEFED] tracking-tight">
            {c.title}
          </h2>
          <p className="text-xs text-[#5B6660] dark:text-[#8E9C94] mt-0.5">{c.subtitle}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setCapInput(String(openingCapital));
              setWhInput(String(warehouseCapacityKg));
              setShowSettings(true);
            }}
            className="h-9 inline-flex items-center gap-1.5 px-3.5 rounded-lg border border-[#E6E2DA] dark:border-[#1F2E28] bg-white dark:bg-[#111B17] text-[#18221D] dark:text-[#ECEFED] text-xs font-semibold cursor-pointer hover:bg-[#FAF9F6] dark:hover:bg-[#172520]"
          >
            <Settings className="w-3.5 h-3.5 text-[#9E7D45]" strokeWidth={1.75} />
            {c.settings}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="h-9 inline-flex items-center gap-1.5 px-4 rounded-lg bg-[#143326] hover:bg-[#0E241B] dark:bg-[#9E7D45] dark:hover:bg-[#7F6334] text-white text-xs font-semibold cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" strokeWidth={1.75} />
            {c.print}
          </button>
        </div>
      </div>

      {/* Financial Statements */}
      <div className="grid grid-cols-1 lg:grid-cols-2 print:grid-cols-1 gap-5 print:gap-4">
        {/* Profit & Loss Statement */}
        <div className="erp-print-avoid-break bg-white dark:bg-[#111B17] print:bg-white p-5 sm:p-6 print:p-4 rounded-xl border border-[#E6E2DA] dark:border-[#1F2E28] print:border-[#D5CFC2] shadow-[0_1px_2px_rgba(17,24,20,0.03)] space-y-2.5 print:space-y-1.5 text-xs sm:text-sm print:text-xs">
          <h3 className="text-sm sm:text-base font-bold text-[#143326] dark:text-[#ECEFED] print:text-[#143326] pb-3 print:pb-2 border-b border-[#E6E2DA] dark:border-[#1F2E28] print:border-[#D5CFC2]">
            {c.pnlTitle}
          </h3>
          <div className="flex justify-between py-2 print:py-1.5 border-b border-[#E6E2DA] dark:border-[#1F2E28] print:border-[#E6E2DA]">
            <span className="font-medium text-[#5B6660] dark:text-[#8E9C94] print:text-[#5B6660]">{c.grossRevenue}</span>
            <span dir="ltr" className="tabular-nums font-semibold text-[#18221D] dark:text-[#ECEFED] print:text-[#18221D]">
              {formatCurrency(kpis.totalShipmentsGrossRevenue)}
            </span>
          </div>
          <div className="flex justify-between py-2 print:py-1.5 border-b border-[#E6E2DA] dark:border-[#1F2E28] print:border-[#E6E2DA]">
            <span className="font-medium text-[#5B6660] dark:text-[#8E9C94] print:text-[#5B6660]">{c.purchaseCost}</span>
            <span dir="ltr" className="tabular-nums font-semibold text-[#18221D] dark:text-[#ECEFED] print:text-[#18221D]">
              {formatCurrency(kpis.totalShipmentsPurchaseCost)}
            </span>
          </div>
          <div className="flex justify-between py-2 print:py-1.5 border-b border-[#E6E2DA] dark:border-[#1F2E28] print:border-[#E6E2DA]">
            <span className="font-medium text-[#5B6660] dark:text-[#8E9C94] print:text-[#5B6660]">{c.transportCost}</span>
            <span dir="ltr" className="tabular-nums font-semibold text-rose-600 dark:text-rose-400 print:text-rose-700">
              {formatCurrency(kpis.totalShipmentsTransportCost)}
            </span>
          </div>
          <div className="flex justify-between py-2.5 print:py-2 bg-[#F7F6F2] dark:bg-[#0D1613] print:bg-[#F4F2EC] px-3 rounded-lg border border-[#E6E2DA] dark:border-[#1F2E28] print:border-[#D5CFC2] text-[#143326] dark:text-emerald-400 print:text-[#143326] font-bold">
            <span>{c.grossMargin}</span>
            <span dir="ltr" className="tabular-nums">
              {formatCurrency(kpis.totalShipmentsNetProfit)}
            </span>
          </div>
          <div className="flex justify-between py-2 print:py-1.5 border-b border-[#E6E2DA] dark:border-[#1F2E28] print:border-[#E6E2DA]">
            <span className="font-medium text-[#5B6660] dark:text-[#8E9C94] print:text-[#5B6660]">{c.operatingExpenses}</span>
            <span dir="ltr" className="tabular-nums font-semibold text-[#9E7D45] dark:text-[#C6A46C] print:text-[#7F6334]">
              {formatCurrency(kpis.totalOperatingExpenses)}
            </span>
          </div>
          <div className="flex justify-between py-2 print:py-1.5 border-b border-[#E6E2DA] dark:border-[#1F2E28] print:border-[#E6E2DA]">
            <span className="font-medium text-[#5B6660] dark:text-[#8E9C94] print:text-[#5B6660]">{c.paidSalaries}</span>
            <span dir="ltr" className="tabular-nums font-semibold text-[#9E7D45] dark:text-[#C6A46C] print:text-[#7F6334]">
              {formatCurrency(kpis.totalPaidSalaries)}
            </span>
          </div>
          <div className="flex justify-between items-center py-3 print:py-2 bg-[#143326] dark:bg-[#0E241B] print:bg-[#143326] text-white px-4 rounded-lg font-bold border border-[#143326] dark:border-[#243B31]">
            <span>{c.netProfit}</span>
            <span dir="ltr" className="tabular-nums text-base sm:text-lg print:text-sm text-[#E6CFA3]">
              {formatCurrency(kpis.seasonNetProfit)}
            </span>
          </div>
        </div>

        {/* Treasury & Bank */}
        <div className="erp-print-avoid-break bg-white dark:bg-[#111B17] print:bg-white p-5 sm:p-6 print:p-4 rounded-xl border border-[#E6E2DA] dark:border-[#1F2E28] print:border-[#D5CFC2] shadow-[0_1px_2px_rgba(17,24,20,0.03)] space-y-2.5 print:space-y-1.5 text-xs sm:text-sm print:text-xs">
          <h3 className="text-sm sm:text-base font-bold text-[#143326] dark:text-[#ECEFED] print:text-[#143326] pb-3 print:pb-2 border-b border-[#E6E2DA] dark:border-[#1F2E28] print:border-[#D5CFC2]">
            {c.treasuryTitle}
          </h3>
          <div className="flex justify-between py-2 print:py-1.5 border-b border-[#E6E2DA] dark:border-[#1F2E28] print:border-[#E6E2DA]">
            <span className="font-medium text-[#5B6660] dark:text-[#8E9C94] print:text-[#5B6660]">{c.openingCapital}</span>
            <span dir="ltr" className="tabular-nums font-semibold text-[#18221D] dark:text-[#ECEFED] print:text-[#18221D]">
              {formatCurrency(openingCapital)}
            </span>
          </div>
          <div className="flex justify-between py-2 print:py-1.5 border-b border-[#E6E2DA] dark:border-[#1F2E28] print:border-[#E6E2DA]">
            <span className="font-medium text-[#5B6660] dark:text-[#8E9C94] print:text-[#5B6660]">{c.bankDeposits}</span>
            <span dir="ltr" className="tabular-nums font-semibold text-emerald-700 dark:text-emerald-400 print:text-emerald-800">
              {formatCurrency(kpis.totalBankDeposits)}
            </span>
          </div>
          <div className="flex justify-between py-2 print:py-1.5 border-b border-[#E6E2DA] dark:border-[#1F2E28] print:border-[#E6E2DA]">
            <span className="font-medium text-[#5B6660] dark:text-[#8E9C94] print:text-[#5B6660]">{c.bankWithdrawals}</span>
            <span dir="ltr" className="tabular-nums font-semibold text-[#18221D] dark:text-[#ECEFED] print:text-[#18221D]">
              {formatCurrency(kpis.totalBankWithdrawals)}
            </span>
          </div>
          <div className="flex justify-between py-2 print:py-1.5 border-b border-[#E6E2DA] dark:border-[#1F2E28] print:border-[#E6E2DA]">
            <span className="font-medium text-[#5B6660] dark:text-[#8E9C94] print:text-[#5B6660]">{c.pisteurBalance}</span>
            <span dir="ltr" className="tabular-nums font-semibold text-[#9E7D45] dark:text-[#C6A46C] print:text-[#7F6334]">
              {formatCurrency(kpis.netPisteurBalance)}
            </span>
          </div>
          <div className="flex justify-between py-2 print:py-1.5 border-b border-[#E6E2DA] dark:border-[#1F2E28] print:border-[#E6E2DA]">
            <span className="font-medium text-[#5B6660] dark:text-[#8E9C94] print:text-[#5B6660]">{c.farmerPayables}</span>
            <span dir="ltr" className="tabular-nums font-semibold text-rose-600 dark:text-rose-400 print:text-rose-700">
              {formatCurrency(kpis.farmerPayables)}
            </span>
          </div>
          <div className="flex justify-between py-2 print:py-1.5 border-b border-[#E6E2DA] dark:border-[#1F2E28] print:border-[#E6E2DA]">
            <span className="font-medium text-[#5B6660] dark:text-[#8E9C94] print:text-[#5B6660]">{c.ownerWithdrawals}</span>
            <span dir="ltr" className="tabular-nums font-semibold text-[#18221D] dark:text-[#ECEFED] print:text-[#18221D]">
              {formatCurrency(kpis.totalOwnerWithdrawals)}
            </span>
          </div>
          <div className="flex justify-between items-center py-3 print:py-2 bg-[#9E7D45] dark:bg-[#7F6334] print:bg-[#9E7D45] text-white px-4 rounded-lg font-bold">
            <span>{c.currentStock}</span>
            <span dir="ltr" className="tabular-nums text-sm sm:text-base print:text-sm">
              {formatWeight(kpis.currentStockKg)} / {formatWeight(warehouseCapacityKg)}
            </span>
          </div>
        </div>
      </div>

      {/* Ledgers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 print:hidden">
        {/* Bank Transactions */}
        <div className="bg-white dark:bg-[#111B17] p-5 rounded-xl border border-[#E6E2DA] dark:border-[#1F2E28] shadow-[0_1px_2px_rgba(17,24,20,0.03)] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#18221D] dark:text-[#ECEFED]">{c.bankList}</h3>
            <button
              type="button"
              onClick={() => setShowBankModal(true)}
              className="h-8 inline-flex items-center gap-1 px-3 rounded-lg bg-[#F7F6F2] dark:bg-[#0D1613] hover:bg-[#EFECE4] dark:hover:bg-[#172520] border border-[#E6E2DA] dark:border-[#1F2E28] text-[#143326] dark:text-[#C6A46C] text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              {c.addBankTx}
            </button>
          </div>
          {bankTransactions.length === 0 ? (
            <p className="text-xs text-[#8A948E] dark:text-[#5D6B63] py-4 text-center">{c.noEntries}</p>
          ) : (
            <div className="divide-y divide-[#E6E2DA] dark:divide-[#1F2E28] max-h-64 overflow-y-auto">
              {bankTransactions.map((tx) => (
                <div key={tx.id} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    {tx.type === 'deposit' ? (
                      <ArrowDownLeft className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    ) : (
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#9E7D45] shrink-0" />
                    )}
                    <div className="min-w-0">
                      <span className="tabular-nums text-[#7A847E] dark:text-[#7E8D85]">{tx.date}</span>
                      {tx.reference && (
                        <p className="text-[#18221D] dark:text-[#ECEFED] font-medium truncate">{tx.reference}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      dir="ltr"
                      className={`tabular-nums font-semibold ${
                        tx.type === 'deposit'
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-[#9E7D45] dark:text-[#C6A46C]'
                      }`}
                    >
                      {formatCurrency(tx.amount)}
                    </span>
                    <button
                      type="button"
                      onClick={() => deleteBankTransaction(tx.id)}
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

        {/* Owner Withdrawals */}
        <div className="bg-white dark:bg-[#111B17] p-5 rounded-xl border border-[#E6E2DA] dark:border-[#1F2E28] shadow-[0_1px_2px_rgba(17,24,20,0.03)] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#18221D] dark:text-[#ECEFED]">{c.withdrawalsList}</h3>
            <button
              type="button"
              onClick={() => setShowOwnModal(true)}
              className="h-8 inline-flex items-center gap-1 px-3 rounded-lg bg-[#F7F6F2] dark:bg-[#0D1613] hover:bg-[#EFECE4] dark:hover:bg-[#172520] border border-[#E6E2DA] dark:border-[#1F2E28] text-[#9E7D45] dark:text-[#C6A46C] text-xs font-semibold cursor-pointer"
            >
              <Wallet className="w-3.5 h-3.5" />
              {c.addWithdrawal}
            </button>
          </div>
          {ownerWithdrawals.length === 0 ? (
            <p className="text-xs text-[#8A948E] dark:text-[#5D6B63] py-4 text-center">{c.noEntries}</p>
          ) : (
            <div className="divide-y divide-[#E6E2DA] dark:divide-[#1F2E28] max-h-64 overflow-y-auto">
              {ownerWithdrawals.map((w) => (
                <div key={w.id} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                  <div className="min-w-0">
                    <span className="tabular-nums text-[#7A847E] dark:text-[#7E8D85]">{w.date}</span>
                    {w.note && <p className="text-[#18221D] dark:text-[#ECEFED] font-medium truncate">{w.note}</p>}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span dir="ltr" className="tabular-nums font-semibold text-[#18221D] dark:text-[#ECEFED]">
                      {formatCurrency(w.amount)}
                    </span>
                    <button
                      type="button"
                      onClick={() => deleteOwnerWithdrawal(w.id)}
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

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4">
          <div className="bg-white dark:bg-[#111B17] rounded-xl max-w-md w-full p-6 shadow-xl border border-[#E6E2DA] dark:border-[#1F2E28] space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E6E2DA] dark:border-[#1F2E28]">
              <h3 className="text-base font-bold text-[#18221D] dark:text-[#ECEFED]">{c.settings}</h3>
              <button type="button" onClick={() => setShowSettings(false)} className="p-1.5 rounded-lg text-[#7A847E] cursor-pointer">
                <X className="w-4.5 h-4.5" />
              </button>
            </div>
            <form onSubmit={handleSaveSettings} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.openingCapital}</label>
                <input
                  type="number"
                  min="0"
                  dir="ltr"
                  value={capInput}
                  onChange={(e) => setCapInput(e.target.value)}
                  className={`${inputClass} tabular-nums font-semibold`}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.warehouseCapacity}</label>
                <input
                  type="number"
                  min="1"
                  dir="ltr"
                  value={whInput}
                  onChange={(e) => setWhInput(e.target.value)}
                  className={`${inputClass} tabular-nums font-semibold`}
                />
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t border-[#E6E2DA] dark:border-[#1F2E28]">
                <button
                  type="button"
                  onClick={() => setShowSettings(false)}
                  className="h-9 px-4 rounded-lg border border-[#E6E2DA] dark:border-[#1F2E28] text-[#5B6660] dark:text-[#8E9C94] text-xs font-semibold cursor-pointer"
                >
                  {c.cancel}
                </button>
                <button
                  type="submit"
                  className="h-9 px-5 rounded-lg bg-[#143326] dark:bg-[#9E7D45] text-white text-xs font-semibold cursor-pointer"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4">
          <div className="bg-white dark:bg-[#111B17] rounded-xl max-w-md w-full p-6 shadow-xl border border-[#E6E2DA] dark:border-[#1F2E28] space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E6E2DA] dark:border-[#1F2E28]">
              <h3 className="text-base font-bold text-[#18221D] dark:text-[#ECEFED]">{c.addWithdrawal}</h3>
              <button type="button" onClick={() => setShowOwnModal(false)} className="p-1.5 rounded-lg text-[#7A847E] cursor-pointer">
                <X className="w-4.5 h-4.5" />
              </button>
            </div>
            <form onSubmit={handleAddWithdrawal} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.date}</label>
                <input type="date" required value={ownDate} onChange={(e) => setOwnDate(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.amount}</label>
                <input
                  type="number"
                  required
                  min="1"
                  dir="ltr"
                  value={ownAmount}
                  onChange={(e) => setOwnAmount(e.target.value)}
                  className={`${inputClass} tabular-nums font-semibold`}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.note}</label>
                <input type="text" value={ownNote} onChange={(e) => setOwnNote(e.target.value)} className={inputClass} />
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t border-[#E6E2DA] dark:border-[#1F2E28]">
                <button
                  type="button"
                  onClick={() => setShowOwnModal(false)}
                  className="h-9 px-4 rounded-lg border border-[#E6E2DA] dark:border-[#1F2E28] text-[#5B6660] dark:text-[#8E9C94] text-xs font-semibold cursor-pointer"
                >
                  {c.cancel}
                </button>
                <button
                  type="submit"
                  className="h-9 px-5 rounded-lg bg-[#143326] dark:bg-[#9E7D45] text-white text-xs font-semibold cursor-pointer"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4">
          <div className="bg-white dark:bg-[#111B17] rounded-xl max-w-md w-full p-6 shadow-xl border border-[#E6E2DA] dark:border-[#1F2E28] space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E6E2DA] dark:border-[#1F2E28]">
              <h3 className="text-base font-bold text-[#18221D] dark:text-[#ECEFED]">{c.addBankTx}</h3>
              <button type="button" onClick={() => setShowBankModal(false)} className="p-1.5 rounded-lg text-[#7A847E] cursor-pointer">
                <X className="w-4.5 h-4.5" />
              </button>
            </div>
            <form onSubmit={handleAddBank} className="space-y-4">
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setBnkType('deposit')}
                  className={`h-9 rounded-lg text-xs font-semibold border cursor-pointer ${
                    bnkType === 'deposit'
                      ? 'bg-[#143326] text-white border-[#143326] dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-700'
                      : 'bg-[#F7F6F2] dark:bg-[#0D1613] text-[#5B6660] dark:text-[#8E9C94] border-[#E6E2DA] dark:border-[#1F2E28]'
                  }`}
                >
                  {c.deposit}
                </button>
                <button
                  type="button"
                  onClick={() => setBnkType('withdrawal')}
                  className={`h-9 rounded-lg text-xs font-semibold border cursor-pointer ${
                    bnkType === 'withdrawal'
                      ? 'bg-[#9E7D45] text-white border-[#9E7D45] dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-700'
                      : 'bg-[#F7F6F2] dark:bg-[#0D1613] text-[#5B6660] dark:text-[#8E9C94] border-[#E6E2DA] dark:border-[#1F2E28]'
                  }`}
                >
                  {c.withdrawal}
                </button>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.date}</label>
                <input type="date" required value={bnkDate} onChange={(e) => setBnkDate(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.amount}</label>
                <input
                  type="number"
                  required
                  min="1"
                  dir="ltr"
                  value={bnkAmount}
                  onChange={(e) => setBnkAmount(e.target.value)}
                  className={`${inputClass} tabular-nums font-semibold`}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">{c.note}</label>
                <input type="text" value={bnkRef} onChange={(e) => setBnkRef(e.target.value)} className={inputClass} />
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t border-[#E6E2DA] dark:border-[#1F2E28]">
                <button
                  type="button"
                  onClick={() => setShowBankModal(false)}
                  className="h-9 px-4 rounded-lg border border-[#E6E2DA] dark:border-[#1F2E28] text-[#5B6660] dark:text-[#8E9C94] text-xs font-semibold cursor-pointer"
                >
                  {c.cancel}
                </button>
                <button
                  type="submit"
                  className="h-9 px-5 rounded-lg bg-[#143326] dark:bg-[#9E7D45] text-white text-xs font-semibold cursor-pointer"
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
