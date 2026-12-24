import React, { useState, useEffect, useRef } from 'react';
import {
  UserCheck,
  Building,
  Plus,
  ArrowUpRight,
  ArrowDownLeft,
  X,
  Check
} from 'lucide-react';
import { useERP } from '../context/ERPContext';
import AnimatedGaugeCard from './AnimatedGaugeCard';

// Reusable Count-Up Hook for smooth scroll-triggered numeric animations
function useScrollCountUp(targetValue, duration = 1200) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  const animRef = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (animRef.current) cancelAnimationFrame(animRef.current);

        if (!entry.isIntersecting) {
          setValue(0);
          return;
        }

        const startTime = performance.now();
        const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

        const step = (now) => {
          const elapsed = now - startTime;
          const progress = Math.min(1, elapsed / duration);
          const eased = easeOutCubic(progress);

          setValue(eased * targetValue);

          if (progress < 1) {
            animRef.current = requestAnimationFrame(step);
          } else {
            setValue(targetValue);
          }
        };

        animRef.current = requestAnimationFrame(step);
      },
      { threshold: 0.25 }
    );

    observer.observe(node);

    return () => {
      observer.unobserve(node);
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [targetValue, duration]);

  return [ref, value];
}

const DASH_COPY = {
  ar: {
    txSavedToast: 'تم تسجيل الحركة البنكية بنجاح في الحساب!',
    amountPlaceholder: 'مثال: 5 000 000',
    refPlaceholder: 'رقم الشيك أو التحويل، أو الغرض',
    gaugesHeading: 'مؤشرات الأداء المحورية',
    grossSales: 'إجمالي المبيعات',
    pulseHeading: 'نبض السيولة الميدانية والبنكية',
    deliveredValue: 'قيمة المحصول المستلم',
    bankFormula: '(الإيداعات - السحوبات)',
    defaultDepositRef: 'إيداع بنكي',
    defaultWithdrawalRef: 'سحب بنكي',
  },
  fr: {
    txSavedToast: 'Opération bancaire enregistrée avec succès !',
    amountPlaceholder: 'Ex : 5 000 000',
    refPlaceholder: 'N° de chèque, virement ou motif',
    gaugesHeading: 'Indicateurs Clés de Performance',
    grossSales: 'Chiffre d’affaires',
    pulseHeading: 'Liquidité Terrain & Trésorerie',
    deliveredValue: 'Valeur livrée',
    bankFormula: '(Dépôts - Retraits)',
    defaultDepositRef: 'Dépôt bancaire',
    defaultWithdrawalRef: 'Retrait bancaire',
  },
  en: {
    txSavedToast: 'Bank transaction recorded successfully!',
    amountPlaceholder: 'e.g. 5 000 000',
    refPlaceholder: 'Check/transfer number or purpose',
    gaugesHeading: 'Core Performance Gauges',
    grossSales: 'Gross Revenue',
    pulseHeading: 'Field Liquidity & Bank Pulse',
    deliveredValue: 'Delivered Value',
    bankFormula: '(Deposits - Withdrawals)',
    defaultDepositRef: 'Bank Deposit',
    defaultWithdrawalRef: 'Bank Withdrawal',
  },
};

export default function Dashboard() {
  const { kpis, formatCurrency, formatWeight, t, lang, addBankTransaction } = useERP();
  const d = DASH_COPY[lang] || DASH_COPY.ar;
  const [isBankModalOpen, setIsBankModalOpen] = useState(false);
  const [txToast, setTxToast] = useState(false);

  // Bank Form State
  const [txType, setTxType] = useState('deposit');
  const [txAmount, setTxAmount] = useState('');
  const [txDate, setTxDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [txRef, setTxRef] = useState('');

  // Scroll count-up for Secondary Financial Pulse cards
  const [pisteurRef, pisteurAnimValue] = useScrollCountUp(kpis.netPisteurBalance);
  const [bankRef, bankAnimValue] = useScrollCountUp(kpis.netBankBalance);

  const handleBankSubmit = (e) => {
    e.preventDefault();
    if (!txAmount || Number(txAmount) <= 0) return;

    addBankTransaction({
      type: txType,
      amount: Number(txAmount),
      date: txDate,
      reference: txRef || (txType === 'deposit' ? d.defaultDepositRef : d.defaultWithdrawalRef),
    });

    setIsBankModalOpen(false);
    setTxAmount('');
    setTxRef('');
    setTxToast(true);
    setTimeout(() => setTxToast(false), 3000);
  };

  return (
    <div className="space-y-7 max-w-7xl mx-auto animate-in fade-in duration-300 w-full">
      {/* Success Toast */}
      {txToast && (
        <div className="fixed bottom-6 start-6 z-50 flex items-center gap-3 bg-[#1B4332] dark:bg-[#11211B] text-white px-5 py-3 rounded-2xl shadow-xl dark:shadow-[0_10px_30px_rgba(0,0,0,0.5)] border border-[#B08D57]/40 dark:border-[#C6A46C]/40 animate-in slide-in-from-bottom-4 duration-300">
          <Check className="w-5 h-5 text-[#B08D57] dark:text-[#D4B47C]" />
          <span className="text-sm font-bold">{d.txSavedToast}</span>
        </div>
      )}

      {/* New Bank Transaction Modal */}
      {isBankModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 dark:bg-black/80 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-[#11211B] rounded-3xl max-w-lg w-full p-5 sm:p-7 shadow-2xl dark:shadow-[0_10px_30px_rgba(0,0,0,0.5)] border border-slate-100 dark:border-[#C6A46C]/20 space-y-5 text-start">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-[#C6A46C]/15">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#1B4332]/10 dark:bg-[#1B4332]/40 text-[#1B4332] dark:text-[#D4B47C] flex items-center justify-center">
                  <Building className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900 dark:text-[#F3F5F4]">{t('newBankTxTitle')}</h3>
                  <p className="text-xs text-slate-500 dark:text-[#94A69E] font-medium">COOP CA AÏDA DE MAN</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsBankModalOpen(false)}
                className="p-1.5 rounded-xl text-slate-400 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#172D24] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleBankSubmit} className="space-y-4">
              {/* Type selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-2">
                  {t('txType')}
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setTxType('deposit')}
                    className={`py-2.5 px-4 rounded-xl text-xs font-black transition border flex items-center justify-center gap-2 cursor-pointer ${
                      txType === 'deposit'
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700 ring-1 ring-emerald-400'
                        : 'bg-slate-50 dark:bg-[#0D1A15] text-slate-600 dark:text-[#94A69E] border-slate-200 dark:border-[#C6A46C]/20 hover:bg-slate-100 dark:hover:bg-[#172D24]'
                    }`}
                  >
                    <ArrowDownLeft className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                    {t('deposit')}
                  </button>

                  <button
                    type="button"
                    onClick={() => setTxType('withdrawal')}
                    className={`py-2.5 px-4 rounded-xl text-xs font-black transition border flex items-center justify-center gap-2 cursor-pointer ${
                      txType === 'withdrawal'
                        ? 'bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-300 border-amber-300 dark:border-amber-700 ring-1 ring-amber-400'
                        : 'bg-slate-50 dark:bg-[#0D1A15] text-slate-600 dark:text-[#94A69E] border-slate-200 dark:border-[#C6A46C]/20 hover:bg-slate-100 dark:hover:bg-[#172D24]'
                    }`}
                  >
                    <ArrowUpRight className="w-4 h-4 text-amber-700 dark:text-amber-400" />
                    {t('withdrawal')}
                  </button>
                </div>
              </div>

              {/* Amount */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">
                  {t('txAmount')}
                </label>
                <input
                  type="number"
                  required
                  min="1000"
                  step="1000"
                  placeholder={d.amountPlaceholder}
                  value={txAmount}
                  onChange={(e) => setTxAmount(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-[#C6A46C]/20 bg-white dark:bg-[#0D1A15] text-slate-900 dark:text-[#F3F5F4] placeholder-slate-400 dark:placeholder-[#647870] focus:outline-none focus:ring-2 focus:ring-[#1B4332] dark:focus:ring-[#C6A46C] font-mono text-base font-bold"
                />
              </div>

              {/* Date */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">
                  {t('txDate')}
                </label>
                <input
                  type="date"
                  required
                  value={txDate}
                  onChange={(e) => setTxDate(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-[#C6A46C]/20 bg-white dark:bg-[#0D1A15] text-slate-800 dark:text-[#F3F5F4] focus:outline-none focus:ring-2 focus:ring-[#1B4332] dark:focus:ring-[#C6A46C] text-sm font-semibold"
                />
              </div>

              {/* Reference */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-[#F3F5F4] mb-1.5">
                  {t('txRef')}
                </label>
                <input
                  type="text"
                  placeholder={d.refPlaceholder}
                  value={txRef}
                  onChange={(e) => setTxRef(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-[#C6A46C]/20 bg-white dark:bg-[#0D1A15] text-slate-800 dark:text-[#F3F5F4] placeholder-slate-400 dark:placeholder-[#647870] focus:outline-none focus:ring-2 focus:ring-[#1B4332] dark:focus:ring-[#C6A46C] text-sm"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100 dark:border-[#C6A46C]/15">
                <button
                  type="button"
                  onClick={() => setIsBankModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-[#C6A46C]/20 text-slate-700 dark:text-[#94A69E] hover:bg-slate-50 dark:hover:bg-[#172D24] font-semibold text-xs transition cursor-pointer"
                >
                  {t('cancel')}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#1B4332] hover:bg-[#143526] dark:bg-[#B08D57] dark:hover:bg-[#8E6F3E] text-white font-bold text-xs shadow-md shadow-[#1B4332]/20 dark:shadow-[#B08D57]/20 transition cursor-pointer"
                >
                  {t('saveTx')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 1. CENTER HERO SECTION: 2 LARGE ANIMATED RADIAL GAUGES (SIDE-BY-SIDE ON ALL SCREENS) */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#1B4332] dark:bg-emerald-400 shrink-0" />
            <h2 className="text-xs sm:text-sm font-bold text-slate-500 dark:text-[#94A69E] uppercase tracking-wider leading-snug">
              {d.gaugesHeading}
            </h2>
          </div>
          <span className="text-[10px] sm:text-xs font-bold text-slate-500 dark:text-[#94A69E] bg-white dark:bg-[#11211B] border border-slate-200/80 dark:border-[#C6A46C]/20 px-2 sm:px-3 py-0.5 sm:py-1 rounded-xl shrink-0" dir="ltr">
            {formatWeight(kpis.warehouseCapacityKg)}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-6 lg:gap-7 items-stretch">
          {/* Gauge 1: Current Warehouse Stock */}
          <AnimatedGaugeCard
            variant="stock"
            targetValue={kpis.currentStockKg}
            maxValue={kpis.warehouseCapacityKg}
            unit="kg"
            title={t('warehouseStockGauge')}
            subtitle={`${t('stockCapacity')}: ${formatWeight(kpis.warehouseCapacityKg)}`}
            secondaryMetrics={[
              { label: t('kpiCollected'), value: formatWeight(kpis.totalCollectedWeightKg) },
              { label: t('kpiShipped'), value: formatWeight(kpis.totalShippedBaseWeightKg) },
            ]}
          />

          {/* Gauge 2: Season Net Profit */}
          <AnimatedGaugeCard
            variant="profit"
            targetValue={kpis.seasonNetProfit}
            maxValue={10000000} // Seasonal benchmark target 10M FCFA
            unit="FCFA"
            title={t('seasonProfitGauge')}
            subtitle={t('profitTarget10M')}
            secondaryMetrics={[
              { label: d.grossSales, value: formatCurrency(kpis.totalShipmentsGrossRevenue) },
              { label: t('kpiExpenses'), value: formatCurrency(kpis.totalGeneralExpenses) },
            ]}
          />
        </div>
      </section>

      {/* 2. SECONDARY FINANCIAL PULSE ROW: 2 CLEAN EXECUTIVE CARDS */}
      <section className="space-y-3 pt-2">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#B08D57] dark:bg-[#D4B47C]" />
          <h2 className="text-xs sm:text-sm font-bold text-slate-500 dark:text-[#94A69E] uppercase tracking-wider leading-snug">
            {d.pulseHeading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7 items-stretch">
          {/* Card 1: Pisteurs Field Liquidity */}
          <div
            ref={pisteurRef}
            className="bg-white dark:bg-[#11211B] rounded-3xl p-6 sm:p-7 shadow-xs dark:shadow-[0_10px_30px_rgba(0,0,0,0.45)] border border-slate-200/90 dark:border-[#C6A46C]/15 hover:shadow-md dark:hover:border-[#C6A46C]/30 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                    <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-[#F3F5F4] tracking-tight">
                      {t('pisteursPulse')}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-[#94A69E] font-medium ps-4.5 max-w-md">
                    {t('pisteursPulseSub')}
                  </p>
                </div>
                <div className="w-11 h-11 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-800/40 text-amber-700 dark:text-amber-400 flex items-center justify-center shadow-xs">
                  <UserCheck className="w-5 h-5" />
                </div>
              </div>

              {/* Animated Big Number Readout */}
              <div className="mt-6 mb-2">
                <span dir="ltr" className="text-3xl sm:text-4xl font-black text-amber-800 dark:text-amber-300 font-mono tracking-tight block text-start">
                  {formatCurrency(pisteurAnimValue)}
                </span>
                <span className="text-xs font-bold text-slate-500 dark:text-[#94A69E] block mt-1">
                  {kpis.pisteursCount} {t('activePisteursInField')}
                </span>
              </div>
            </div>

            {/* Sub-bar comparison */}
            <div className="pt-5 mt-4 border-t border-slate-100 dark:border-[#C6A46C]/10 grid grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <span className="text-slate-400 dark:text-[#94A69E] block font-medium">{t('kpiPisteurAdvances')}</span>
                <span dir="ltr" className="text-slate-800 dark:text-[#F3F5F4] font-black block font-mono text-sm text-start">
                  {formatCurrency(kpis.totalPisteurAdvances)}
                </span>
              </div>
              <div className="space-y-1">
                <span className="text-slate-400 dark:text-[#94A69E] block font-medium">{d.deliveredValue}</span>
                <span dir="ltr" className="text-emerald-700 dark:text-emerald-400 font-black block font-mono text-sm text-start">
                  {formatCurrency(kpis.totalPisteurDeliveredValue)}
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: Bank Flow & Cash Position with Add Tx Action */}
          <div
            ref={bankRef}
            className="bg-white dark:bg-[#11211B] rounded-3xl p-6 sm:p-7 shadow-xs dark:shadow-[0_10px_30px_rgba(0,0,0,0.45)] border border-slate-200/90 dark:border-[#C6A46C]/15 hover:shadow-md dark:hover:border-[#C6A46C]/30 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                    <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-[#F3F5F4] tracking-tight">
                      {t('bankFlow')}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-[#94A69E] font-medium ps-4.5 max-w-md">
                    {t('bankFlowSub')}
                  </p>
                </div>

                {/* Subtle Add Bank Transaction Button */}
                <button
                  type="button"
                  onClick={() => setIsBankModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1B4332]/10 dark:bg-[#1B4332]/30 hover:bg-[#1B4332] dark:hover:bg-[#1B4332] text-[#1B4332] dark:text-[#D4B47C] hover:text-white border border-[#1B4332]/20 dark:border-[#C6A46C]/30 text-xs font-black transition-all shadow-2xs group cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{t('addBankTx')}</span>
                </button>
              </div>

              {/* Animated Net Bank Flow Readout */}
              <div className="mt-6 mb-2">
                <span dir="ltr" className={`text-3xl sm:text-4xl font-black font-mono tracking-tight block text-start ${
                  bankAnimValue >= 0 ? 'text-[#1B4332] dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'
                }`}>
                  {formatCurrency(bankAnimValue)}
                </span>
                <span className="text-xs font-bold text-slate-500 dark:text-[#94A69E] block mt-1">
                  {t('netBankPosition')} {d.bankFormula}
                </span>
              </div>
            </div>

            {/* Sub-bar comparison */}
            <div className="pt-5 mt-4 border-t border-slate-100 dark:border-[#C6A46C]/10 grid grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <span className="text-slate-400 dark:text-[#94A69E] block font-medium flex items-center gap-1">
                  <ArrowDownLeft className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  {t('totalDeposits')}
                </span>
                <span dir="ltr" className="text-emerald-700 dark:text-emerald-400 font-black block font-mono text-sm text-start">
                  {formatCurrency(kpis.totalBankDeposits)}
                </span>
              </div>
              <div className="space-y-1">
                <span className="text-slate-400 dark:text-[#94A69E] block font-medium flex items-center gap-1">
                  <ArrowUpRight className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  {t('totalWithdrawals')}
                </span>
                <span dir="ltr" className="text-slate-800 dark:text-[#F3F5F4] font-black block font-mono text-sm text-start">
                  {formatCurrency(kpis.totalBankWithdrawals)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
