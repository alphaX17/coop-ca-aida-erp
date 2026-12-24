import React, { useState, useEffect, useRef } from 'react';
import {
  UserCheck,
  Building,
  Plus,
  ArrowUpRight,
  ArrowDownLeft,
  X,
  Check,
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

function formatNumericOnly(amount) {
  const num = Math.round(Number(amount || 0));
  const formatted = Math.abs(num).toLocaleString('fr-FR').replace(/\u202f/g, ' ');
  return `\u200E${num < 0 ? '-' : ''}${formatted}`;
}

export default function Dashboard() {
  const { kpis, formatCurrency, formatWeight, t, lang, addBankTransaction } = useERP();
  const d = DASH_COPY[lang] || DASH_COPY.ar;
  const [isBankModalOpen, setIsBankModalOpen] = useState(false);
  const [txToast, setTxToast] = useState(false);

  const [txType, setTxType] = useState('deposit');
  const [txAmount, setTxAmount] = useState('');
  const [txDate, setTxDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [txRef, setTxRef] = useState('');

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

    setTxAmount('');
    setTxRef('');
    setIsBankModalOpen(false);
    setTxToast(true);
    setTimeout(() => setTxToast(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto w-full">
      {/* Success Toast */}
      {txToast && (
        <div className="fixed bottom-5 start-5 z-50 flex items-center gap-2.5 bg-[#143326] dark:bg-[#111B17] text-white px-4 py-2.5 rounded-lg shadow-lg border border-[#9E7D45]/40">
          <Check className="w-4 h-4 text-[#C6A46C]" strokeWidth={2} />
          <span className="text-xs font-semibold">{d.txSavedToast}</span>
        </div>
      )}

      {/* Bank Transaction Modal */}
      {isBankModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4">
          <div className="bg-white dark:bg-[#111B17] rounded-xl max-w-lg w-full p-5 sm:p-6 shadow-xl border border-[#E6E2DA] dark:border-[#1F2E28] space-y-5 text-start">
            <div className="flex items-center justify-between pb-3 border-b border-[#E6E2DA] dark:border-[#1F2E28]">
              <div className="flex items-center gap-2.5">
                <Building className="w-4.5 h-4.5 text-[#9E7D45] dark:text-[#C6A46C]" strokeWidth={1.75} />
                <div>
                  <h3 className="text-base font-bold text-[#18221D] dark:text-[#ECEFED]">{t('newBankTxTitle')}</h3>
                  <p className="text-[11px] text-[#7A847E] dark:text-[#7E8D85] font-medium">COOP CA AÏDA DE MAN</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsBankModalOpen(false)}
                className="p-1.5 rounded-lg text-[#7A847E] hover:text-[#18221D] dark:hover:text-[#ECEFED] hover:bg-[#F7F6F2] dark:hover:bg-[#172520] cursor-pointer"
              >
                <X className="w-4.5 h-4.5" strokeWidth={1.75} />
              </button>
            </div>

            <form onSubmit={handleBankSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">
                  {t('txType')}
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setTxType('deposit')}
                    className={`h-9 px-3 rounded-lg text-xs font-semibold transition border flex items-center justify-center gap-1.5 cursor-pointer ${
                      txType === 'deposit'
                        ? 'bg-[#143326] text-white border-[#143326] dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-700'
                        : 'bg-[#F7F6F2] dark:bg-[#0D1613] text-[#5B6660] dark:text-[#8E9C94] border-[#E6E2DA] dark:border-[#1F2E28] hover:bg-[#EFECE4] dark:hover:bg-[#172520]'
                    }`}
                  >
                    <ArrowDownLeft className="w-3.5 h-3.5" strokeWidth={1.75} />
                    {t('deposit')}
                  </button>

                  <button
                    type="button"
                    onClick={() => setTxType('withdrawal')}
                    className={`h-9 px-3 rounded-lg text-xs font-semibold transition border flex items-center justify-center gap-1.5 cursor-pointer ${
                      txType === 'withdrawal'
                        ? 'bg-[#9E7D45] text-white border-[#9E7D45] dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-700'
                        : 'bg-[#F7F6F2] dark:bg-[#0D1613] text-[#5B6660] dark:text-[#8E9C94] border-[#E6E2DA] dark:border-[#1F2E28] hover:bg-[#EFECE4] dark:hover:bg-[#172520]'
                    }`}
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                    {t('withdrawal')}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">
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
                  className="w-full h-10 px-3.5 rounded-lg border border-[#E6E2DA] dark:border-[#1F2E28] bg-[#F7F6F2] dark:bg-[#0D1613] text-[#18221D] dark:text-[#ECEFED] placeholder-[#8A948E] dark:placeholder-[#5D6B63] focus:outline-none focus:border-[#143326] dark:focus:border-[#C6A46C] tabular-nums text-sm font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">
                  {t('txDate')}
                </label>
                <input
                  type="date"
                  required
                  value={txDate}
                  onChange={(e) => setTxDate(e.target.value)}
                  className="w-full h-10 px-3.5 rounded-lg border border-[#E6E2DA] dark:border-[#1F2E28] bg-[#F7F6F2] dark:bg-[#0D1613] text-[#18221D] dark:text-[#ECEFED] focus:outline-none focus:border-[#143326] dark:focus:border-[#C6A46C] text-sm font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#18221D] dark:text-[#ECEFED] mb-1.5">
                  {t('txRef')}
                </label>
                <input
                  type="text"
                  placeholder={d.refPlaceholder}
                  value={txRef}
                  onChange={(e) => setTxRef(e.target.value)}
                  className="w-full h-10 px-3.5 rounded-lg border border-[#E6E2DA] dark:border-[#1F2E28] bg-[#F7F6F2] dark:bg-[#0D1613] text-[#18221D] dark:text-[#ECEFED] placeholder-[#8A948E] dark:placeholder-[#5D6B63] focus:outline-none focus:border-[#143326] dark:focus:border-[#C6A46C] text-sm"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[#E6E2DA] dark:border-[#1F2E28]">
                <button
                  type="button"
                  onClick={() => setIsBankModalOpen(false)}
                  className="h-9 px-4 rounded-lg border border-[#E6E2DA] dark:border-[#1F2E28] text-[#5B6660] dark:text-[#8E9C94] hover:bg-[#F7F6F2] dark:hover:bg-[#172520] font-semibold text-xs transition cursor-pointer"
                >
                  {t('cancel')}
                </button>
                <button
                  type="submit"
                  className="h-9 px-5 rounded-lg bg-[#143326] hover:bg-[#0E241B] dark:bg-[#9E7D45] dark:hover:bg-[#7F6334] text-white font-semibold text-xs transition cursor-pointer"
                >
                  {t('saveTx')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 1. PERFORMANCE GAUGES */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-xs font-semibold text-[#5B6660] dark:text-[#8E9C94] uppercase tracking-wider leading-snug">
            {d.gaugesHeading}
          </h2>
          <span
            dir="ltr"
            className="text-[11px] font-semibold text-[#5B6660] dark:text-[#8E9C94] bg-white dark:bg-[#111B17] border border-[#E6E2DA] dark:border-[#1F2E28] px-2.5 py-0.5 rounded-md tabular-nums shrink-0"
          >
            {formatWeight(kpis.warehouseCapacityKg)}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 items-stretch">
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

          <AnimatedGaugeCard
            variant="profit"
            targetValue={kpis.seasonNetProfit}
            maxValue={10000000}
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

      {/* 2. FINANCIAL PULSE */}
      <section className="space-y-3">
        <h2 className="text-xs font-semibold text-[#5B6660] dark:text-[#8E9C94] uppercase tracking-wider leading-snug">
          {d.pulseHeading}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 items-stretch">
          {/* Card 1: Pisteurs Field Liquidity */}
          <div
            ref={pisteurRef}
            className="bg-white dark:bg-[#111B17] rounded-xl p-5 sm:p-6 border border-[#E6E2DA] dark:border-[#1F2E28] shadow-[0_1px_2px_rgba(17,24,20,0.03)] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-0.5">
                  <h3 className="text-sm sm:text-base font-bold text-[#18221D] dark:text-[#ECEFED] tracking-tight">
                    {t('pisteursPulse')}
                  </h3>
                  <p className="text-xs text-[#7A847E] dark:text-[#7E8D85] font-medium max-w-md">
                    {t('pisteursPulseSub')}
                  </p>
                </div>
                <UserCheck className="w-4.5 h-4.5 text-[#9E7D45] dark:text-[#C6A46C] shrink-0 mt-0.5" strokeWidth={1.65} />
              </div>

              {/* Bank-grade Value + Separated Unit */}
              <div className="mt-5 mb-1">
                <div className="flex items-baseline gap-1.5 flex-wrap" dir="ltr">
                  <span className="text-2xl sm:text-3xl font-bold text-[#18221D] dark:text-[#ECEFED] tabular-nums tracking-tight">
                    {formatNumericOnly(pisteurAnimValue)}
                  </span>
                  <span className="text-xs font-semibold text-[#9E7D45] dark:text-[#C6A46C] uppercase tracking-wider">
                    FCFA
                  </span>
                </div>
                <span className="text-xs font-medium text-[#7A847E] dark:text-[#7E8D85] block mt-1">
                  {kpis.pisteursCount} {t('activePisteursInField')}
                </span>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-[#E6E2DA] dark:border-[#1F2E28] grid grid-cols-2 gap-4 text-xs">
              <div className="space-y-0.5">
                <span className="text-[#7A847E] dark:text-[#7E8D85] block font-medium">{t('kpiPisteurAdvances')}</span>
                <span dir="ltr" className="text-[#18221D] dark:text-[#ECEFED] font-semibold block tabular-nums text-sm text-start">
                  {formatCurrency(kpis.totalPisteurAdvances)}
                </span>
              </div>
              <div className="space-y-0.5">
                <span className="text-[#7A847E] dark:text-[#7E8D85] block font-medium">{d.deliveredValue}</span>
                <span dir="ltr" className="text-emerald-700 dark:text-emerald-400 font-semibold block tabular-nums text-sm text-start">
                  {formatCurrency(kpis.totalPisteurDeliveredValue)}
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: Bank Flow & Cash Position */}
          <div
            ref={bankRef}
            className="bg-white dark:bg-[#111B17] rounded-xl p-5 sm:p-6 border border-[#E6E2DA] dark:border-[#1F2E28] shadow-[0_1px_2px_rgba(17,24,20,0.03)] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-0.5">
                  <h3 className="text-sm sm:text-base font-bold text-[#18221D] dark:text-[#ECEFED] tracking-tight">
                    {t('bankFlow')}
                  </h3>
                  <p className="text-xs text-[#7A847E] dark:text-[#7E8D85] font-medium max-w-md">
                    {t('bankFlowSub')}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsBankModalOpen(true)}
                  className="h-8 inline-flex items-center gap-1.5 px-3 rounded-lg bg-[#143326] hover:bg-[#0E241B] dark:bg-[#1B2D25] dark:hover:bg-[#23392F] text-white dark:text-[#ECEFED] border border-transparent dark:border-[#2C443A] text-xs font-semibold transition cursor-pointer shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" strokeWidth={2} />
                  <span>{t('addBankTx')}</span>
                </button>
              </div>

              <div className="mt-5 mb-1">
                <div className="flex items-baseline gap-1.5 flex-wrap" dir="ltr">
                  <span
                    className={`text-2xl sm:text-3xl font-bold tabular-nums tracking-tight ${
                      bankAnimValue >= 0
                        ? 'text-[#143326] dark:text-emerald-400'
                        : 'text-rose-700 dark:text-rose-400'
                    }`}
                  >
                    {formatNumericOnly(bankAnimValue)}
                  </span>
                  <span className="text-xs font-semibold text-[#7A847E] dark:text-[#7E8D85] uppercase tracking-wider">
                    FCFA
                  </span>
                </div>
                <span className="text-xs font-medium text-[#7A847E] dark:text-[#7E8D85] block mt-1">
                  {t('netBankPosition')} {d.bankFormula}
                </span>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-[#E6E2DA] dark:border-[#1F2E28] grid grid-cols-2 gap-4 text-xs">
              <div className="space-y-0.5">
                <span className="text-[#7A847E] dark:text-[#7E8D85] font-medium flex items-center gap-1">
                  <ArrowDownLeft className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" strokeWidth={1.75} />
                  {t('totalDeposits')}
                </span>
                <span dir="ltr" className="text-emerald-700 dark:text-emerald-400 font-semibold block tabular-nums text-sm text-start">
                  {formatCurrency(kpis.totalBankDeposits)}
                </span>
              </div>
              <div className="space-y-0.5">
                <span className="text-[#7A847E] dark:text-[#7E8D85] font-medium flex items-center gap-1">
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#5B6660] dark:text-[#8E9C94]" strokeWidth={1.75} />
                  {t('totalWithdrawals')}
                </span>
                <span dir="ltr" className="text-[#18221D] dark:text-[#ECEFED] font-semibold block tabular-nums text-sm text-start">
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
