'use client';
import React, { useEffect, useRef, useState } from 'react';

interface MetricCardProps {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  decimals?: number;
  delay?: number;
  style?: React.CSSProperties;
}

function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 4);
}

export default function MetricCard({
  value,
  prefix = '',
  suffix = '',
  label,
  decimals = 0,
  delay = 0,
  style,
}: MetricCardProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const [started, setStarted] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && !started) {
          setTimeout(() => setStarted(true), delay);
        }
      },
      { threshold: 0.3 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [delay, started]);

  useEffect(() => {
    if (!started) return;
    const duration = 2200;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutQuart(progress);
      setDisplayValue(parseFloat((eased * value).toFixed(decimals)));
      if (progress < 1) {
        animRef.current = requestAnimationFrame(tick);
      } else {
        setDisplayValue(value);
      }
    };

    animRef.current = requestAnimationFrame(tick);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [started, value, decimals]);

  const formatted = displayValue.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <div
      ref={cardRef}
      className="glass-panel metric-card rounded-xl p-6 lg:p-8 flex flex-col justify-between min-h-[160px]"
      style={style}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="metric-pulse" />
        <span className="text-[9px] tracking-[0.2em] uppercase opacity-20 font-medium">LIVE</span>
      </div>
      <div>
        <div className="metric-value">
          {prefix}{formatted}{suffix}
        </div>
        <div className="metric-label">{label}</div>
      </div>
    </div>
  );
}