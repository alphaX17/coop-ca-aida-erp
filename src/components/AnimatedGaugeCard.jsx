import React, { useEffect, useRef, useState } from 'react';
import { Warehouse, TrendingUp } from 'lucide-react';
import { useERP } from '../context/ERPContext';

export default function AnimatedGaugeCard({
  variant = 'stock', // 'stock' | 'profit'
  targetValue = 0,
  maxValue = 100,
  unit = 'kg',
  title = '',
  subtitle = '',
  secondaryMetrics = [],
}) {
  const { lang } = useERP();
  const cardRef = useRef(null);
  const animFrameRef = useRef(null);
  const [displayValue, setDisplayValue] = useState(0);
  const [arcProgress, setArcProgress] = useState(0);
  const [isIntersecting, setIsIntersecting] = useState(false);

  // Calculate target progress [0, 1]
  const targetPct = maxValue > 0 ? Math.min(1, Math.max(0, targetValue / maxValue)) : 0;

  // SVG Gauge Geometry Constants (240° Arc)
  const cx = 150;
  const cy = 135;
  const R = 95;
  const startAngle = 150; // starts bottom-left
  const totalAngle = 240; // spans 240° across top to bottom-right
  const fullCircumference = 2 * Math.PI * R; // ~596.90
  const arcLength = fullCircumference * (totalAngle / 360); // ~397.93
  const arcGap = fullCircumference - arcLength;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
      },
      {
        threshold: 0.2, // Trigger smoothly when 20% of card enters viewport
      }
    );

    const node = cardRef.current;
    if (node) {
      observer.observe(node);
    }

    return () => {
      if (node) observer.unobserve(node);
    };
  }, []);

  useEffect(() => {
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
    }

    if (!isIntersecting) {
      // Re-arm animation: reset back to 0 when scrolled out of view
      setDisplayValue(0);
      setArcProgress(0);
      return;
    }

    // Scroll-triggered 60fps count-up and arc easing animation (~1.2s duration)
    const duration = 1200;
    const startTime = performance.now();
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = easeOutCubic(progress);

      // Update both display number and arc progress synchronously
      setDisplayValue(eased * targetValue);
      setArcProgress(eased * targetPct);

      if (progress < 1) {
        animFrameRef.current = requestAnimationFrame(step);
      } else {
        setDisplayValue(targetValue);
        setArcProgress(targetPct);
      }
    };

    animFrameRef.current = requestAnimationFrame(step);

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [isIntersecting, targetValue, targetPct]);

  // Indicator coordinate at current progress - 100% lockstep with arcProgress
  const currentAngle = startAngle + arcProgress * totalAngle;
  const currentRad = (currentAngle * Math.PI) / 180;
  const dotX = cx + R * Math.cos(currentRad);
  const dotY = cy + R * Math.sin(currentRad);

  // Formatter for center readout
  const formatReadout = (val) => {
    const rounded = Math.round(val);
    const str = rounded.toLocaleString('fr-FR').replace(/\u202f/g, ' ');
    return '\u200E' + str;
  };

  const currentPercentage = Math.round(arcProgress * 100);

  const isStock = variant === 'stock';
  const gradientId = isStock ? 'stockGaugeGrad' : 'profitGaugeGrad';

  // Capacity / target badge text based on language
  const badgeLabel = isStock
    ? (lang === 'ar' ? 'سعة المستودع' : lang === 'fr' ? 'capacité' : 'capacity')
    : (lang === 'ar' ? 'الهدف السنوي' : lang === 'fr' ? 'objectif' : 'target');

  return (
    <div
      ref={cardRef}
      className="bg-white dark:bg-[#11211B] rounded-2xl sm:rounded-3xl p-2.5 sm:p-6 lg:p-7 shadow-xs dark:shadow-[0_10px_30px_rgba(0,0,0,0.45)] border border-slate-200/90 dark:border-[#C6A46C]/15 hover:shadow-md dark:hover:border-[#C6A46C]/30 transition-all duration-300 flex flex-col justify-between relative overflow-hidden group w-full"
    >
      {/* Background Ambience */}
      <div
        className={`absolute -top-16 -right-16 w-32 sm:w-44 h-32 sm:h-44 rounded-full blur-2xl sm:blur-3xl pointer-events-none transition-opacity duration-500 ${
          isStock ? 'bg-[#1B4332]/5 dark:bg-emerald-500/5 group-hover:bg-[#1B4332]/10 dark:group-hover:bg-emerald-500/10' : 'bg-[#B08D57]/10 dark:bg-[#C6A46C]/10 group-hover:bg-[#B08D57]/15 dark:group-hover:bg-[#C6A46C]/15'
        }`}
      />

      {/* Top Header Card Info */}
      <div className="flex items-start justify-between relative z-10 gap-1.5 sm:gap-3">
        <div className="space-y-0.5 sm:space-y-1 min-w-0">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span
              className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full shrink-0 ${
                isStock ? 'bg-[#1B4332] dark:bg-emerald-400' : 'bg-[#B08D57] dark:text-[#D4B47C]'
              }`}
            />
            <h3 className="text-xs sm:text-base lg:text-lg font-black text-slate-900 dark:text-[#F3F5F4] tracking-tight truncate">
              {title}
            </h3>
          </div>
          <p className="text-[10px] sm:text-xs text-slate-500 dark:text-[#94A69E] font-medium ps-3.5 sm:ps-4.5 truncate hidden sm:block">
            {subtitle}
          </p>
        </div>

        <div
          className={`w-7 h-7 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl flex items-center justify-center border shadow-xs shrink-0 ${
            isStock
              ? 'bg-[#143526]/5 dark:bg-[#143526]/40 text-[#1B4332] dark:text-emerald-400 border-[#1B4332]/15 dark:border-emerald-700/40'
              : 'bg-[#B08D57]/10 dark:bg-[#B08D57]/20 text-[#8E6F3E] dark:text-[#D4B47C] border-[#B08D57]/20 dark:border-[#C6A46C]/30'
          }`}
        >
          {isStock ? <Warehouse className="w-3.5 h-3.5 sm:w-5 sm:h-5" /> : <TrendingUp className="w-3.5 h-3.5 sm:w-5 sm:h-5" />}
        </div>
      </div>

      {/* Center Radial Gauge Visual - Dial contains ONLY the clean numeric readout */}
      <div className="relative flex flex-col items-center justify-center mt-1 sm:mt-2 select-none w-full">
        <svg
          viewBox="0 0 300 210"
          className="w-full max-w-[140px] xs:max-w-[165px] sm:max-w-[240px] md:max-w-[270px] h-auto overflow-visible mx-auto"
        >
          <defs>
            {/* Warehouse Stock Gradient: Forest to Deep Emerald */}
            <linearGradient id="stockGaugeGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#143526" />
              <stop offset="60%" stopColor="#1B4332" />
              <stop offset="100%" stopColor="#2D6A4F" />
            </linearGradient>

            {/* Season Profit Gradient: Forest Emerald to Champagne Gold */}
            <linearGradient id="profitGaugeGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1B4332" />
              <stop offset="50%" stopColor="#2D6A4F" />
              <stop offset="100%" stopColor="#C6A46C" />
            </linearGradient>

            {/* Glowing Champagne Filter for Indicator Pin */}
            <filter id="goldGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="1" stdDeviation="2.5" floodColor="#C6A46C" floodOpacity="0.6" />
            </filter>
          </defs>

          {/* Background Track Arc */}
          <circle
            cx={cx}
            cy={cy}
            r={R}
            fill="none"
            stroke="currentColor"
            className="text-[#EFECE6] dark:text-[#1B332A] transition-colors duration-300"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={`${arcLength} ${arcGap}`}
            transform={`rotate(${startAngle} ${cx} ${cy})`}
          />

          {/* Smooth Animated Value Arc - ZERO CSS TRANSITIONS: driven exclusively by arcProgress */}
          <circle
            cx={cx}
            cy={cy}
            r={R}
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeWidth="13"
            strokeLinecap="round"
            strokeDasharray={`${arcProgress * arcLength} ${fullCircumference}`}
            transform={`rotate(${startAngle} ${cx} ${cy})`}
          />

          {/* Champagne Gold Gliding Indicator Pin - ZERO CSS TRANSITIONS: 100% lockstep with arcProgress */}
          {arcProgress > 0.001 && (
            <g>
              <circle
                cx={dotX}
                cy={dotY}
                r="7"
                fill="#C6A46C"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                filter="url(#goldGlow)"
              />
              <circle cx={dotX} cy={dotY} r="2.5" fill="#143526" />
            </g>
          )}

          {/* Baseline Tick Marks */}
          <circle cx="68" cy="182" r="2.5" className="fill-[#CBD5E1] dark:fill-[#325244] transition-colors duration-300" />
          <text x="68" y="200" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-[#94A3B8] dark:fill-[#7A8F85] transition-colors duration-300">
            0
          </text>

          <circle cx="232" cy="182" r="2.5" className="fill-[#CBD5E1] dark:fill-[#325244] transition-colors duration-300" />
          <text x="232" y="200" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-[#94A3B8] dark:fill-[#7A8F85] transition-colors duration-300">
            {isStock ? (lang === 'ar' ? '50 طن' : '50 T') : '10 M'}
          </text>
        </svg>

        {/* Center Readout Content - Sized and centered to NEVER collide with the gauge arc */}
        <div className="absolute top-[32%] sm:top-[34%] inset-x-0 flex flex-col items-center justify-center text-center pointer-events-none px-2">
          <span
            dir="ltr"
            className="text-xs xs:text-sm sm:text-xl lg:text-2xl font-black text-slate-900 dark:text-[#F3F5F4] tracking-tighter font-mono inline-block"
          >
            {formatReadout(displayValue)}
          </span>
          <span className="text-[8px] sm:text-xs font-bold text-slate-400 dark:text-[#94A69E] uppercase tracking-wider mt-0.5">
            {unit}
          </span>
        </div>
      </div>

      {/* Dynamic Percentage Pill - Dedicated row below the dial, 100% free of arc collision */}
      <div className="my-1.5 sm:my-3 flex justify-center">
        <div
          className={`inline-flex items-center gap-1 sm:gap-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-xs font-black border shadow-2xs ${
            isStock
              ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/60'
              : 'bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-300 border-amber-200 dark:border-amber-800/60'
          }`}
        >
          <span className="font-mono" dir="ltr">{currentPercentage}%</span>
          <span className="text-[9px] sm:text-[10px] font-semibold text-slate-500 dark:text-slate-300">
            {badgeLabel}
          </span>
        </div>
      </div>

      {/* Sub-Metrics Footer Row - 1 col on mobile for zero wrapping, 2 cols on desktop */}
      {secondaryMetrics && secondaryMetrics.length > 0 && (
        <div className="pt-2 sm:pt-4 border-t border-slate-100 dark:border-[#C6A46C]/10 grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-3 text-xs">
          {secondaryMetrics.map((m, idx) => (
            <div key={idx} className="space-y-0.2 sm:space-y-0.5 min-w-0">
              <span className="text-slate-400 dark:text-[#94A69E] block font-medium truncate text-[10px] sm:text-xs">{m.label}</span>
              <span
                dir="ltr"
                className="text-slate-800 dark:text-[#F3F5F4] font-extrabold block font-mono text-xs sm:text-sm truncate text-start inline-block"
              >
                {m.value}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
