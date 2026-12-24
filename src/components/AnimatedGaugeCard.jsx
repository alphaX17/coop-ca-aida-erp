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
  const R = 96;
  const startAngle = 150;
  const totalAngle = 240;
  const fullCircumference = 2 * Math.PI * R;
  const arcLength = fullCircumference * (totalAngle / 360);
  const arcGap = fullCircumference - arcLength;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
      },
      { threshold: 0.2 }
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
      setDisplayValue(0);
      setArcProgress(0);
      return;
    }

    const duration = 1200;
    const startTime = performance.now();
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = easeOutCubic(progress);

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

  // Indicator coordinate at current progress - lockstep with arcProgress
  const currentAngle = startAngle + arcProgress * totalAngle;
  const currentRad = (currentAngle * Math.PI) / 180;
  const dotX = cx + R * Math.cos(currentRad);
  const dotY = cy + R * Math.sin(currentRad);

  const formatReadout = (val) => {
    const rounded = Math.round(val);
    const str = rounded.toLocaleString('fr-FR').replace(/\u202f/g, ' ');
    return '\u200E' + str;
  };

  const currentPercentage = Math.round(arcProgress * 100);
  const isStock = variant === 'stock';
  const gradientId = isStock ? 'stockGaugeGrad' : 'profitGaugeGrad';

  const badgeLabel = isStock
    ? (lang === 'ar' ? 'سعة المستودع' : lang === 'fr' ? 'capacité' : 'capacity')
    : (lang === 'ar' ? 'الهدف السنوي' : lang === 'fr' ? 'objectif' : 'target');

  return (
    <div
      ref={cardRef}
      className="bg-white dark:bg-[#111B17] rounded-xl p-3 sm:p-6 border border-[#E6E2DA] dark:border-[#1F2E28] shadow-[0_1px_2px_rgba(17,24,20,0.03)] hover:border-[#D5CFC2] dark:hover:border-[#2B3F37] transition-colors duration-200 flex flex-col justify-between relative w-full"
    >
      {/* Top Card Header - Clean Linear Hierarchy */}
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-0.5 min-w-0">
          <h3 className="text-[12px] sm:text-sm lg:text-base font-bold text-[#18221D] dark:text-[#ECEFED] tracking-tight leading-snug">
            {title}
          </h3>
          <p className="text-[11px] text-[#7A847E] dark:text-[#7E8D85] font-medium hidden sm:block leading-snug">
            {subtitle}
          </p>
        </div>

        <div className="text-[#9E7D45] dark:text-[#C6A46C] shrink-0 pt-0.5">
          {isStock ? (
            <Warehouse className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.6} />
          ) : (
            <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.6} />
          )}
        </div>
      </div>

      {/* Center Precision Radial Gauge */}
      <div className="relative flex flex-col items-center justify-center mt-2 sm:mt-3 select-none w-full">
        <svg
          viewBox="0 0 300 210"
          className="w-full max-w-[140px] xs:max-w-[165px] sm:max-w-[235px] md:max-w-[260px] h-auto overflow-visible mx-auto"
        >
          <defs>
            <linearGradient id="stockGaugeGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#143326" />
              <stop offset="100%" stopColor="#2A654B" />
            </linearGradient>

            <linearGradient id="profitGaugeGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#143326" />
              <stop offset="55%" stopColor="#2A654B" />
              <stop offset="100%" stopColor="#9E7D45" />
            </linearGradient>
          </defs>

          {/* Background Track Arc */}
          <circle
            cx={cx}
            cy={cy}
            r={R}
            fill="none"
            stroke="currentColor"
            className="text-[#EDEAE2] dark:text-[#1B2B24] transition-colors duration-200"
            strokeWidth="9.5"
            strokeLinecap="round"
            strokeDasharray={`${arcLength} ${arcGap}`}
            transform={`rotate(${startAngle} ${cx} ${cy})`}
          />

          {/* Smooth Animated Value Arc - ZERO CSS TRANSITIONS */}
          <circle
            cx={cx}
            cy={cy}
            r={R}
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={`${arcProgress * arcLength} ${fullCircumference}`}
            transform={`rotate(${startAngle} ${cx} ${cy})`}
          />

          {/* Minimal Precision Indicator Pin */}
          {arcProgress > 0.001 && (
            <g>
              <circle
                cx={dotX}
                cy={dotY}
                r="5.5"
                fill="#FFFFFF"
                stroke="#9E7D45"
                strokeWidth="2.5"
              />
            </g>
          )}

          {/* Baseline Tick Marks */}
          <circle cx="68" cy="182" r="2" className="fill-[#C5BFA8] dark:fill-[#31453D]" />
          <text x="68" y="200" textAnchor="middle" fontSize="10.5" fontWeight="600" className="fill-[#8A948E] dark:fill-[#6B7A72]">
            0
          </text>

          <circle cx="232" cy="182" r="2" className="fill-[#C5BFA8] dark:fill-[#31453D]" />
          <text x="232" y="200" textAnchor="middle" fontSize="10.5" fontWeight="600" className="fill-[#8A948E] dark:fill-[#6B7A72]">
            {isStock
              ? lang === 'ar'
                ? `${Math.round(maxValue / 1000)} طن`
                : `${Math.round(maxValue / 1000)} T`
              : `${Math.round(maxValue / 1000000)} M`}
          </text>
        </svg>

        {/* Center Numeric Readout */}
        <div className="absolute top-[33%] sm:top-[35%] inset-x-0 flex flex-col items-center justify-center text-center pointer-events-none px-2">
          <span
            dir="ltr"
            className="text-sm sm:text-xl lg:text-2xl font-bold text-[#18221D] dark:text-[#ECEFED] tracking-tight tabular-nums inline-block"
          >
            {formatReadout(displayValue)}
          </span>
          <span className="text-[9px] sm:text-[11px] font-semibold text-[#7A847E] dark:text-[#7E8D85] uppercase tracking-widest mt-0.5">
            {unit}
          </span>
        </div>
      </div>

      {/* Subtle Percentage Status */}
      <div className="my-2 sm:my-3 flex justify-center">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[10px] sm:text-[11px] font-semibold bg-[#F7F6F2] dark:bg-[#0D1613] border border-[#E6E2DA] dark:border-[#1F2E28] text-[#18221D] dark:text-[#ECEFED]">
          <span className="tabular-nums text-[#143326] dark:text-[#C6A46C] font-bold" dir="ltr">
            {currentPercentage}%
          </span>
          <span className="text-[#7A847E] dark:text-[#7E8D85] font-medium">
            {badgeLabel}
          </span>
        </div>
      </div>

      {/* Hairline Sub-Metrics Footer */}
      {secondaryMetrics && secondaryMetrics.length > 0 && (
        <div className="pt-2.5 sm:pt-3.5 border-t border-[#E6E2DA] dark:border-[#1F2E28] grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 text-xs">
          {secondaryMetrics.map((m, idx) => (
            <div key={idx} className="space-y-0.5 min-w-0">
              <span className="text-[#7A847E] dark:text-[#7E8D85] block font-medium text-[10px] sm:text-[11px] leading-tight">
                {m.label}
              </span>
              <span
                dir="ltr"
                className="text-[#18221D] dark:text-[#ECEFED] font-semibold block tabular-nums text-[11px] sm:text-xs text-start inline-block"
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
