'use client';
import React, { useState, useRef, useEffect } from 'react';
import PortfolioCard from './PortfolioCard';

const PORTFOLIO = [
  {
    name: 'Quantum Grid',
    sector: 'Energy' as const,
    geography: 'Kenya · Tanzania',
    stage: 'Scale',
    description: 'Advanced solar microgrid networks powering remote communities with smart energy management and storage systems.',
    irr: '21.3%',
    impactMetric: 'People Connected',
    impactValue: '287,000',
    impactUnit: 'People with reliable power',
    co2: '425,000',
    communities: '156',
    color: 'rgba(124,58,237,0.15)',
    accentColor: '#A78BFA',
    initial: 'QG',
  },
  {
    name: 'AquaFlow Systems',
    sector: 'Water' as const,
    geography: 'Vietnam · Cambodia',
    stage: 'Growth',
    description: 'Smart water purification and distribution networks using AI-driven monitoring to ensure clean water access.',
    irr: '18.9%',
    impactMetric: 'Daily Capacity',
    impactValue: '750M',
    impactUnit: 'Liters purified daily',
    co2: '52,000',
    communities: '42 cities',
    color: 'rgba(245,158,11,0.12)',
    accentColor: '#F59E0B',
    initial: 'AF',
  },
  {
    name: 'HarvestConnect',
    sector: 'Food' as const,
    geography: 'Peru · Colombia',
    stage: 'Expansion',
    description: 'Digital agriculture platform connecting smallholder farmers to global markets with real-time pricing and logistics.',
    irr: '19.8%',
    impactMetric: 'Farmers Empowered',
    impactValue: '124,000',
    impactUnit: 'Farmers in network',
    co2: '198,000',
    communities: '318',
    color: 'rgba(244,63,94,0.12)',
    accentColor: '#F0A500',
    initial: 'VC',
  },
  {
    name: 'Hydra Systems',
    sector: 'Water' as const,
    geography: 'Peru · Colombia',
    stage: 'Early Growth',
    description: 'Atmospheric water generation units providing potable water in high-altitude communities without surface water access.',
    irr: '14.1%',
    impactMetric: 'People with Clean Water',
    impactValue: '67,000',
    impactUnit: 'People with clean water access',
    co2: '19,000',
    communities: '86',
    color: 'rgba(46,196,182,0.12)',
    accentColor: '#2EC4B6',
    initial: 'HS',
  },
  {
    name: 'Volta Energy',
    sector: 'Energy' as const,
    geography: 'Indonesia · Philippines',
    stage: 'Scale',
    description: 'Floating solar arrays on irrigation reservoirs, generating power while reducing evaporation in drought-prone regions.',
    irr: '21.3%',
    impactMetric: 'MW Capacity Installed',
    impactValue: '340 MW',
    impactUnit: 'MW clean energy capacity',
    co2: '412,000',
    communities: '156',
    color: 'rgba(74,144,217,0.15)',
    accentColor: '#6BAEE8',
    initial: 'VE',
  },
  {
    name: 'NutriNet',
    sector: 'Food' as const,
    geography: 'Brazil · Mexico',
    stage: 'Growth',
    description: 'Distributed processing hubs enabling smallholder cooperatives to access urban markets with verified provenance data.',
    irr: '15.8%',
    impactMetric: 'Cooperatives Integrated',
    impactValue: '1,240',
    impactUnit: 'Cooperatives in network',
    co2: '96,000',
    communities: '312',
    color: 'rgba(240,165,0,0.12)',
    accentColor: '#F0A500',
    initial: 'NN',
  },
];

const SECTORS = ['All', 'Energy', 'Water', 'Food'];
const GEOS = ['All Regions', 'Africa', 'South Asia', 'Southeast Asia', 'Latin America'];

interface PortfolioSectionProps {
  onFilterInteract?: () => void;
}

export default function PortfolioSection({ onFilterInteract }: PortfolioSectionProps) {
  const [activeSector, setActiveSector] = useState('All');
  const [activeGeo, setActiveGeo] = useState('All Regions');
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
      { threshold: 0.2 }
    );
    if (headerRef.current) observer.observe(headerRef.current);
    return () => observer.disconnect();
  }, []);

  const GEO_MAP: Record<string, string[]> = {
    'All Regions': [],
    'Africa': ['Nigeria', 'Ghana', 'Kenya', 'Ethiopia'],
    'South Asia': ['Bangladesh', 'India'],
    'Southeast Asia': ['Indonesia', 'Philippines'],
    'Latin America': ['Peru', 'Colombia', 'Brazil', 'Mexico'],
  };

  const filtered = PORTFOLIO.filter(c => {
    const sectorOk = activeSector === 'All' || c.sector === activeSector;
    const geoOk =
      activeGeo === 'All Regions' ||
      GEO_MAP[activeGeo].some(g => c.geography.includes(g));
    return sectorOk && geoOk;
  });

  const handleFilter = () => {
    onFilterInteract?.();
  };

  return (
    <section id="portfolio" className="py-32 lg:py-40 relative">
      <div
        className="absolute right-0 top-1/3 w-1/2 h-1/2 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(74,144,217,0.04) 0%, transparent 70%)',
          filter: 'blur(100px)',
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
          className="mb-12"
        >
          <div className="teal-bar w-10 mb-6" />
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h2 className="font-display text-5xl lg:text-7xl font-light text-cloud-DEFAULT leading-[1.0]">
                34 companies.{' '}
                <span className="italic" style={{ color: '#4A90D9' }}>
                  3 sectors.
                </span>
              </h2>
              <p className="text-sm opacity-40 mt-4 max-w-md leading-relaxed">
                Click any card to reveal its impact metrics. Free tier shows company summaries and
                aggregate returns.
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs opacity-30">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
              <span className="tracking-widest uppercase">Hover to flip</span>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-10">
          <div className="flex flex-wrap gap-2">
            {SECTORS.map(s => (
              <button
                key={s}
                className={`filter-chip ${activeSector === s ? 'active' : ''}`}
                onClick={() => { setActiveSector(s); handleFilter(); }}
                suppressHydrationWarning
              >
                {s}
              </button>
            ))}
          </div>
          <div className="w-px h-6 self-center bg-white/10 mx-1 hidden sm:block" />
          <div className="flex flex-wrap gap-2">
            {GEOS.map(g => (
              <button
                key={g}
                className={`filter-chip ${activeGeo === g ? 'active' : ''}`}
                onClick={() => { setActiveGeo(g); handleFilter(); }}
                suppressHydrationWarning
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Grid — asymmetric bento */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((company, i) => (
            <div
              key={company.name}
              style={{
                marginTop: i === 1 || i === 4 ? '24px' : '0',
              }}
            >
              <PortfolioCard company={company} />
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="col-span-3 py-20 text-center opacity-30">
              <p className="font-display text-2xl font-light">No companies match this filter</p>
            </div>
          )}
        </div>

        {/* Gated CTA */}
        <div className="mt-16 glass-panel rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-sm font-medium text-cloud-DEFAULT mb-1">
              Showing 6 of 34 portfolio companies
            </p>
            <p className="text-xs opacity-40">
              Full access includes detailed impact audits, quarterly letters, and allocation modeling.
            </p>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <span className="text-xs opacity-30 tracking-wide">Accredited investors only</span>
            <button
              className="btn-primary text-xs py-3 px-6"
              onClick={() => document.getElementById('access')?.scrollIntoView({ behavior: 'smooth' })}
              suppressHydrationWarning
            >
              Unlock Full Portfolio
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}