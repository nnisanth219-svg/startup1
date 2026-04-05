'use client';
import React, { useRef, useEffect, useState } from 'react';
import DataRing from './DataRing';

function useCountUp(target: number, decimals: number, delay: number, suffix: string) {
  const [value, setValue] = useState('0');
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && !started) {
          setTimeout(() => setStarted(true), delay);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay, started]);

  useEffect(() => {
    if (!started) return;
    const duration = 2000;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 4);
      const current = eased * target;
      setValue(
        current.toLocaleString('en-US', {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        }) + suffix
      );
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [started, target, decimals, suffix]);

  return { value, ref };
}

const IMPACT_COUNTERS = [
  { target: 3.8, decimals: 1, suffix: 'M', label: 'Lives Impacted', sub: 'Direct beneficiaries across portfolio', delay: 0, color: '#F59E0B' },
  { target: 1.2, decimals: 1, suffix: 'B', label: 'Assets Under Management', sub: 'Across 47 investments', delay: 200, color: '#7C3AED' },
  { target: 750, decimals: 0, suffix: 'M L', label: 'Daily Water Capacity', sub: 'Liters purified daily', delay: 400, color: '#F59E0B' },
  { target: 18, decimals: 0, suffix: '%', label: 'Average IRR', sub: 'Target returns achieved', delay: 600, color: '#7C3AED' },
];

const RINGS = [
  { value: 84, label: 'Energy Access', sublabel: 'communities connected', color: '#7C3AED', delay: 0 },
  { value: 76, label: 'Water Security', sublabel: 'reliable supply achieved', color: '#F59E0B', delay: 200 },
  { value: 68, label: 'Food Systems', sublabel: 'efficiency improvement', color: '#F43F5E', delay: 400 },
  { value: 92, label: 'Impact Verification', sublabel: 'independently audited', color: '#7C3AED', delay: 600 },
];

function CounterBlock({
  target, decimals, suffix, label, sub, delay, color,
}: typeof IMPACT_COUNTERS[0]) {
  const { value, ref } = useCountUp(target, decimals, delay, suffix);
  return (
    <div ref={ref} className="glass-panel rounded-xl p-6 lg:p-8">
      <div
        className="font-display leading-none mb-3"
        style={{
          fontSize: 'clamp(2.5rem, 5vw, 4rem)',
          fontWeight: 300,
          color,
          fontVariantNumeric: 'tabular-nums',
          letterSpacing: '-0.03em',
        }}
      >
        {value}
      </div>
      <p className="text-sm font-medium text-pearl-DEFAULT opacity-80 mb-1">{label}</p>
      <p className="text-xs opacity-30">{sub}</p>
    </div>
  );
}

export default function ImpactSection() {
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          const el = headerRef.current;
          if (el) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
          }
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (headerRef.current) observer.observe(headerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="impact" className="py-32 lg:py-40 relative overflow-hidden">
      {/* Teal atmospheric glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(46,196,182,0.05) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div
          ref={headerRef}
          style={{
            opacity: 0,
            transform: 'translateY(32px)',
            transition: 'opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1)',
          }}
          className="mb-20"
        >
          <div className="teal-bar w-10 mb-6" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
            <h2 className="font-display text-5xl lg:text-7xl font-light text-cloud-DEFAULT leading-[1.0]">
              The numbers{' '}
              <span className="italic" style={{ color: '#2EC4B6' }}>
                don&apos;t approximate.
              </span>
            </h2>
            <p className="text-sm opacity-40 max-w-md leading-relaxed">
              Every metric below is drawn from our Q4 2025 impact report, independently verified by
              Bureau Veritas and cross-referenced against IMP standards. These are not projections.
            </p>
          </div>
        </div>

        {/* Counter Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
          {IMPACT_COUNTERS.map(c => (
            <CounterBlock key={c.label} {...c} />
          ))}
        </div>

        {/* Data Rings */}
        <div className="glass-panel rounded-2xl p-8 lg:p-12 mb-16">
          <p className="text-xs tracking-widest uppercase opacity-30 mb-10">Progress vs. 2027 Impact Targets</p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-16">
            {RINGS.map(r => (
              <DataRing key={r.label} {...r} size={130} />
            ))}
          </div>
        </div>

        {/* Sector breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {[
            {
              sector: 'Energy',
              color: '#4A90D9',
              companies: 14,
              deployed: '$312M',
              co2: '1.8M t',
              highlight: 'Solar, wind, and storage across 9 countries',
            },
            {
              sector: 'Water',
              color: '#2EC4B6',
              companies: 11,
              deployed: '$298M',
              co2: '340K t',
              highlight: 'Municipal systems, atmospheric generation, IoT monitoring',
            },
            {
              sector: 'Food',
              color: '#F0A500',
              companies: 9,
              deployed: '$237M',
              co2: '260K t',
              highlight: 'Cold chain, processing hubs, cooperative networks',
            },
          ].map(s => (
            <div
              key={s.sector}
              className="glass-panel rounded-xl p-6 lg:p-8 border-t-2"
              style={{ borderTopColor: s.color }}
            >
              <div className="flex items-center justify-between mb-6">
                <span
                  className="text-xs tracking-widest uppercase font-semibold"
                  style={{ color: s.color }}
                >
                  {s.sector}
                </span>
                <span className="text-xs opacity-30">{s.companies} companies</span>
              </div>
              <div className="font-display text-4xl font-light text-cloud-DEFAULT mb-2">
                {s.deployed}
              </div>
              <p className="text-xs opacity-30 mb-6">Capital deployed</p>
              <div className="hr-slate mb-6" />
              <div className="flex items-center justify-between">
                <span className="text-xs opacity-40">CO₂ offset / yr</span>
                <span className="text-sm font-medium" style={{ color: s.color }}>{s.co2}</span>
              </div>
              <p className="text-xs opacity-30 mt-4 leading-relaxed">{s.highlight}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}