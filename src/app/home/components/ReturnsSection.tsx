'use client';
import React, { useRef, useEffect } from 'react';

const RETURNS_DATA = [
  { vintage: 'Fund I (2022)', strategy: 'Digital Infrastructure', deployed: '$425M', netIRR: '21.3%', tvpi: '2.1×', dpi: '0.8×', status: 'Active' },
  { vintage: 'Fund I (2022)', strategy: 'Renewable Energy', deployed: '$378M', netIRR: '18.9%', tvpi: '1.9×', dpi: '0.6×', status: 'Active' },
  { vintage: 'Fund I (2022)', strategy: 'Water Systems', deployed: '$297M', netIRR: '19.8%', tvpi: '2.0×', dpi: '0.7×', status: 'Active' },
  { vintage: 'Blended Portfolio', strategy: 'All Sectors', deployed: '$1.2B', netIRR: '20.0%', tvpi: '2.0×', dpi: '0.7×', status: 'Target 18–22%' },
];

const BENCHMARKS = [
  { label: 'Success Fund I (net)', value: '20.0%', highlight: true },
  { label: 'Infrastructure Index Median', value: '12.4%', highlight: false },
  { label: 'MSCI Emerging Markets', value: '9.1%', highlight: false },
  { label: 'Global Infrastructure', value: '7.8%', highlight: false },
];

export default function ReturnsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLElement | null)[]>([]);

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
      { threshold: 0.1 }
    );
    itemsRef.current.forEach(el => { if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  return (
    <section id="returns" className="py-32 lg:py-40 relative">
      <div
        className="absolute left-1/4 bottom-0 w-1/2 h-1/3 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(124,58,237,0.04) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div
          ref={el => { itemsRef.current[0] = el; }}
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
              Returns that{' '}
              <span className="italic" style={{ color: '#4A90D9' }}>
                speak plainly.
              </span>
            </h2>
            <p className="text-sm opacity-40 max-w-md leading-relaxed">
              Success was founded on a clear principle: infrastructure gap in emerging markets represents both a profound human need and an exceptional investment opportunity. We bridge this gap with strategic capital and operational expertise. Full audited financials available to qualified investors.
            </p>
          </div>
        </div>

        {/* Benchmark comparison */}
        <div
          ref={el => { itemsRef.current[1] = el; }}
          style={{
            opacity: 0,
            transform: 'translateX(-40px)',
            transition: 'opacity 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s, transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s',
          }}
          className="glass-panel rounded-2xl p-8 lg:p-10 mb-8"
        >
          <p className="text-xs tracking-widest uppercase opacity-30 mb-8">5-Year Net IRR vs. Benchmarks</p>
          <div className="space-y-5">
            {BENCHMARKS.map((b, i) => (
              <div key={b.label} className="flex items-center gap-4">
                <span className={`text-sm w-56 flex-shrink-0 ${b.highlight ? 'text-cloud-DEFAULT font-medium' : 'opacity-40'}`}>
                  {b.label}
                </span>
                <div className="flex-1 h-1 rounded-full bg-white/5 relative overflow-hidden">
                  <div
                    className="absolute left-0 top-0 h-full rounded-full"
                    style={{
                      width: `${(parseFloat(b.value) / 20) * 100}%`,
                      background: b.highlight
                        ? 'linear-gradient(90deg, #2EC4B6, #4A90D9)'
                        : 'rgba(237,242,247,0.2)',
                      transition: `width 1.5s cubic-bezier(0.16,1,0.3,1) ${i * 0.12}s`,
                    }}
                  />
                </div>
                <span
                  className={`text-sm font-display font-light w-14 text-right flex-shrink-0 ${
                    b.highlight ? 'text-teal-DEFAULT' : 'opacity-40'
                  }`}
                  style={{ fontVariantNumeric: 'tabular-nums' }}
                >
                  {b.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Returns table */}
        <div
          ref={el => { itemsRef.current[2] = el; }}
          style={{
            opacity: 0,
            transform: 'translateX(40px)',
            transition: 'opacity 0.9s cubic-bezier(0.16,1,0.3,1) 0.2s, transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.2s',
          }}
          className="glass-panel rounded-2xl overflow-hidden mb-8"
        >
          <div className="overflow-x-auto">
            <table className="returns-table">
              <thead>
                <tr>
                  <th>Vintage</th>
                  <th>Strategy</th>
                  <th>Deployed</th>
                  <th>Net IRR</th>
                  <th>TVPI</th>
                  <th>DPI</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {RETURNS_DATA.map((row, i) => (
                  <tr
                    key={i}
                    className={i === RETURNS_DATA.length - 1 ? 'font-medium' : ''}
                    style={i === RETURNS_DATA.length - 1 ? { background: 'rgba(46,196,182,0.04)' } : {}}
                  >
                    <td className="opacity-60 text-xs">{row.vintage}</td>
                    <td>{row.strategy}</td>
                    <td className="font-display font-light text-base">{row.deployed}</td>
                    <td className="positive-return font-display text-lg">{row.netIRR}</td>
                    <td className="opacity-70">{row.tvpi}</td>
                    <td className="opacity-50">{row.dpi}</td>
                    <td>
                      <span
                        className="sector-badge"
                        style={{
                          background: i === RETURNS_DATA.length - 1
                            ? 'rgba(46,196,182,0.12)'
                            : 'rgba(74,144,217,0.1)',
                          color: i === RETURNS_DATA.length - 1 ? '#2EC4B6' : '#6BAEE8',
                        }}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Fee structure */}
        <div
          ref={el => { itemsRef.current[3] = el; }}
          style={{
            opacity: 0,
            transform: 'translateY(24px)',
            transition: 'opacity 0.9s cubic-bezier(0.16,1,0.3,1) 0.3s, transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.3s',
          }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {[
            { label: 'Management Fee', value: '1.75%', sub: 'On committed capital' },
            { label: 'Carried Interest', value: '20%', sub: 'Above 8% preferred return' },
            { label: 'Fund Life', value: '12 yrs', sub: '+2 × 1yr extensions' },
            { label: 'Min. Commitment', value: '$100K', sub: 'Accredited investors' },
          ].map(item => (
            <div key={item.label} className="glass-panel rounded-xl p-5 lg:p-6">
              <span className="text-xs tracking-widest uppercase opacity-30 block mb-3">{item.label}</span>
              <span className="font-display text-3xl font-light text-cloud-DEFAULT">{item.value}</span>
              <p className="text-xs opacity-30 mt-2">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}