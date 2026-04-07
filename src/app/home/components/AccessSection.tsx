'use client';
import React from 'react';

interface AccessSectionProps {
  onOpenPanel: () => void;
}

export default function AccessSection({ onOpenPanel }: AccessSectionProps) {
  return (
    <section id="access" className="py-32 lg:py-40 relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(245,158,11,0.06) 0%, transparent 65%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 80% at 20% 50%, rgba(124,58,237,0.05) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        <div className="amber-bar w-10 mb-6" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-20">
          <div>
            <h2 className="font-display text-5xl lg:text-7xl font-light text-pearl-DEFAULT leading-[1.0] mb-8">
              Ready to explore{' '}
              <span className="italic" style={{ color: '#F59E0B' }}>
                deeper insights?
              </span>
            </h2>
            <p className="text-sm opacity-50 leading-relaxed mb-10 max-w-lg">
              You&apos;ve seen our approach. You&apos;ve reviewed our portfolio. Behind secure access:
              detailed investment theses, performance analytics, impact verification reports, and proprietary
              deal flow designed for institutional investors seeking infrastructure opportunities.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="btn-primary" onClick={onOpenPanel} suppressHydrationWarning>
                Request Full Access
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
              <button
                className="btn-secondary"
                onClick={() => {
                  document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
                }}
                suppressHydrationWarning
              >
                Explore Free Tier
              </button>
            </div>
          </div>

          {/* What's included */}
          <div className="space-y-3">
            {[
              { tier: 'Free', items: ['6 portfolio company summaries', 'Aggregate fund returns', 'Sector and geography filters', 'Impact overview metrics'], color: 'rgba(74,144,217,0.15)', textColor: '#6BAEE8' },
              { tier: 'Full Access', items: ['All 34 portfolio company profiles', 'Detailed impact audits (IMP-verified)', 'Quarterly letters (Q1 2021 – present)', 'Allocation modeling tool', 'Direct GP communication channel'], color: 'rgba(46,196,182,0.12)', textColor: '#2EC4B6' },
            ].map(tier => (
              <div
                key={tier.tier}
                className="glass-panel rounded-xl p-6 lg:p-8"
                style={{ borderColor: tier.color, borderWidth: '1px' }}
              >
                <span
                  className="text-xs tracking-widest uppercase font-semibold block mb-4"
                  style={{ color: tier.textColor }}
                >
                  {tier.tier}
                </span>
                <ul className="space-y-2">
                  {tier.items.map(item => (
                    <li key={item} className="flex items-center gap-3 text-sm opacity-60">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={tier.textColor} strokeWidth="2" className="flex-shrink-0">
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Secondary trust signals */}
        <div className="hr-slate mb-12" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { label: 'Fund Inception', value: 'January 2021' },
            { label: 'Fund Domicile', value: 'Delaware LP' },
            { label: 'Impact Auditor', value: 'Bureau Veritas' },
            { label: 'Legal Counsel', value: 'Latham & Watkins' },
          ].map(item => (
            <div key={item.label}>
              <p className="text-xs tracking-widest uppercase opacity-25 mb-2">{item.label}</p>
              <p className="text-sm opacity-70">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}