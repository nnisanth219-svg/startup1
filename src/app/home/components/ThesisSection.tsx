'use client';
import React, { useEffect, useRef } from 'react';

const PILLARS = [
  {
    number: '01',
    title: 'Infrastructure creates value',
    body: 'Emerging markets face a $2.8 trillion infrastructure funding gap. This deficit represents one of the greatest investment opportunities of our generation. Every fiber optic network deployed, every renewable energy plant constructed, every logistics hub established generates both financial returns and measurable social impact.',
  },
  {
    number: '02',
    title: 'Data drives decisions',
    body: 'We implement rigorous impact measurement protocols aligned with global standards. Energy generated, water purified, jobs created, connectivity provided — these metrics are integrated into our investment thesis, not treated as afterthoughts. Real-time monitoring ensures accountability and performance optimization.',
  },
  {
    number: '03',
    title: 'Long-term vision, agile execution',
    body: 'Infrastructure development requires patience and precision. Our 10-year fund structure allows for strategic development while maintaining operational flexibility. We partner with local operators and governments to ensure sustainable outcomes that serve communities for decades.',
  },
];

export default function ThesisSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.15 }
    );

    itemsRef.current.forEach(el => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="thesis" className="py-32 lg:py-40 relative overflow-hidden">
      {/* Atmospheric glow */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-1/3 h-2/3 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(124,58,237,0.05) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section header */}
        <div
          ref={el => { itemsRef.current[0] = el; }}
          style={{
            opacity: 0,
            transform: 'translateY(32px)',
            transition: 'opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1)',
          }}
          className="mb-20 lg:mb-28"
        >
          <div className="amber-bar w-10 mb-6" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 items-end">
            <h2 className="font-display text-5xl lg:text-7xl font-light text-pearl-DEFAULT leading-[1.0]">
              Strategic infrastructure.{' '}
              <span className="italic" style={{ color: '#7C3AED' }}>
                Tangible impact.
              </span>
            </h2>
            <p className="text-sm opacity-50 leading-relaxed max-w-md">
              Success was founded on a clear principle: infrastructure gap in emerging markets represents both a profound human need and an exceptional investment opportunity. We bridge this gap with strategic capital and operational expertise.
            </p>
          </div>
        </div>

        {/* Pillars */}
        <div className="space-y-px">
          {PILLARS.map((pillar, i) => (
            <div
              key={pillar.number}
              ref={el => { itemsRef.current[i + 1] = el; }}
              style={{
                opacity: 0,
                transform: `translateX(${i % 2 === 0 ? '-40px' : '40px'})`,
                transition: `opacity 0.9s cubic-bezier(0.16,1,0.3,1) ${i * 0.15}s, transform 0.9s cubic-bezier(0.16,1,0.3,1) ${i * 0.15}s`,
              }}
              className="glass-panel rounded-xl p-8 lg:p-10 group hover:border-violet-DEFAULT/30 transition-all duration-500"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
                <div className="lg:col-span-1">
                  <span
                    className="font-display text-5xl font-light opacity-15 group-hover:opacity-30 transition-opacity"
                    style={{ color: '#7C3AED' }}
                  >
                    {pillar.number}
                  </span>
                </div>
                <div className="lg:col-span-4">
                  <h3 className="font-display text-2xl lg:text-3xl font-light text-pearl-DEFAULT leading-tight">
                    {pillar.title}
                  </h3>
                </div>
                <div className="lg:col-span-7">
                  <p className="text-sm opacity-50 leading-relaxed">{pillar.body}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Differentiator callout */}
        <div
          ref={el => { itemsRef.current[4] = el; }}
          style={{
            opacity: 0,
            transform: 'translateY(24px)',
            transition: 'opacity 0.9s cubic-bezier(0.16,1,0.3,1) 0.3s, transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.3s',
          }}
          className="mt-16 border border-amber-DEFAULT/20 rounded-xl p-8 lg:p-12 relative overflow-hidden teal-glow"
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at top left, rgba(245,158,11,0.06) 0%, transparent 60%)' }}
          />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              { label: 'Verified Impact', desc: 'All impact metrics are independently audited by third-party verification partners.' },
              { label: 'Market Returns', desc: 'Target IRR of 18-22% while delivering measurable social and environmental outcomes.' },
              { label: 'Proven Track Record', desc: '47 investments across 3 continents with $1.2B in assets under management.' },
            ].map(item => (
              <div key={item.label}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="metric-pulse" style={{ background: '#F59E0B' }} />
                  <span className="text-xs tracking-widest uppercase" style={{ color: '#F59E0B' }}>
                    {item.label}
                  </span>
                </div>
                <p className="text-sm opacity-50 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}