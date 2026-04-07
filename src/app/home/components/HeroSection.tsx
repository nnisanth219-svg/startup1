'use client';
import React, { useEffect, useRef } from 'react';
import MetricCard from './MetricCard';

const METRICS = [
  { value: 1.2, prefix: '$', suffix: 'B', label: 'Assets Under Management', decimals: 1, delay: 0 },
  { value: 47, prefix: '', suffix: '', label: 'Strategic Investments', decimals: 0, delay: 200 },
  { value: 3.8, prefix: '', suffix: 'M', label: 'Lives Impacted', decimals: 1, delay: 400 },
  { value: 18, prefix: '', suffix: '%', label: 'Target IRR', decimals: 0, delay: 600 },
];

export default function HeroSection() {
  const headlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = headlineRef?.current;
    if (!el) return;
    setTimeout(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 800);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center terminator-bg overflow-hidden">
      {/* Atmospheric layers */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 100% 70% at 50% 100%, rgba(245,158,11,0.04) 0%, transparent 60%)',
        }}
      />
      <div
        className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-28 pb-16">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-12 opacity-0-init animate-slide-up delay-100">
          <div className="metric-pulse" />
          <span className="text-xs tracking-[0.25em] uppercase opacity-50 font-medium">
            Strategic Infrastructure Fund · Series IV
          </span>
        </div>

        {/* Metric Panel Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 mb-16">
          {METRICS?.map((m, i) => (
            <MetricCard
              key={m?.label}
              {...m}
              style={{
                transform: `translateY(${i % 2 === 0 ? '0' : '12px'})`,
              }}
            />
          ))}
        </div>

        {/* Headline */}
        <div
          ref={headlineRef}
          style={{
            opacity: 0,
            transform: 'translateY(24px)',
            transition: 'opacity 1.2s cubic-bezier(0.16, 1, 0.3, 1), transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-light leading-[1.05] text-pearl-DEFAULT max-w-4xl mb-6">
            Infrastructure that{' '}
            <span className="italic" style={{ color: '#7C3AED' }}>
              powers sustainable growth.
            </span>
          </h1>
          <p className="text-sm md:text-base opacity-50 max-w-xl leading-relaxed mb-10">
            Digital infrastructure, renewable energy, sustainable agriculture — across emerging markets where the need for transformative development is greatest. We deliver both competitive returns and meaningful impact.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              className="btn-primary"
              onClick={() => {
                document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
              }}
              suppressHydrationWarning
            >
              View Our Approach
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
            <button
              className="btn-secondary"
              onClick={() => {
                document.getElementById('thesis')?.scrollIntoView({ behavior: 'smooth' });
              }}
              suppressHydrationWarning
            >
              Learn More
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-20">
          <span className="text-[9px] tracking-[0.4em] uppercase">Scroll</span>
          <div className="w-px h-10 overflow-hidden relative">
            <div
              className="absolute top-0 left-0 w-full bg-violet-DEFAULT"
              style={{
                height: '100%',
                animation: 'scanline 1.8s linear infinite',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}