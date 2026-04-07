'use client';
import React, { useState } from 'react';

interface PortfolioCompany {
  name: string;
  sector: 'Energy' | 'Water' | 'Food';
  geography: string;
  stage: string;
  description: string;
  irr: string;
  impactMetric: string;
  impactValue: string;
  impactUnit: string;
  co2: string;
  communities: string;
  color: string;
  accentColor: string;
  initial: string;
}

interface PortfolioCardProps {
  company: PortfolioCompany;
  onFilterInteract?: () => void;
}

const SECTOR_COLORS: Record<string, { bg: string; text: string }> = {
  Energy: { bg: 'rgba(124, 58, 237, 0.15)', text: '#A78BFA' },
  Water: { bg: 'rgba(245, 158, 11, 0.12)', text: '#F59E0B' },
  Food: { bg: 'rgba(244, 63, 94, 0.12)', text: '#F43F5E' },
};

export default function PortfolioCard({ company }: PortfolioCardProps) {
  const [flipped, setFlipped] = useState(false);
  const sectorStyle = SECTOR_COLORS[company.sector];

  return (
    <div
      className={`portfolio-card ${flipped ? 'flipped' : ''}`}
      style={{ height: '340px' }}
      onClick={() => setFlipped(f => !f)}
    >
      <div className="portfolio-card-inner">
        {/* Front */}
        <div className="card-front glass-panel rounded-xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between mb-4">
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center text-xl font-display font-light"
                style={{ background: company.color, color: company.accentColor }}
              >
                {company.initial}
              </div>
              <span
                className="sector-badge"
                style={{ background: sectorStyle.bg, color: sectorStyle.text }}
              >
                {company.sector}
              </span>
            </div>
            <h3 className="font-display text-xl font-light mb-2 text-pearl-DEFAULT">
              {company.name}
            </h3>
            <p className="text-xs opacity-50 mb-3 leading-relaxed">{company.description}</p>
            <div className="flex items-center gap-3">
              <span className="text-xs opacity-40 tracking-wide">{company.geography}</span>
              <span className="w-1 h-1 rounded-full bg-white opacity-20" />
              <span className="text-xs opacity-40">{company.stage}</span>
            </div>
          </div>
          <div className="flex items-center justify-between pt-4 border-t border-white/5">
            <span className="text-xs opacity-30 tracking-widest uppercase">Net IRR</span>
            <span className="font-display text-2xl positive-return">{company.irr}</span>
          </div>
          <div className="absolute bottom-4 right-4 opacity-20">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </div>
        </div>

        {/* Back */}
        <div className="card-back">
          <div>
            <span
              className="sector-badge mb-4 inline-flex"
              style={{ background: sectorStyle.bg, color: sectorStyle.text }}
            >
              Impact Metrics
            </span>
            <h3 className="font-display text-lg font-light text-cloud-DEFAULT mb-6">
              {company.name}
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-white/5">
                <span className="text-xs opacity-50">{company.impactUnit}</span>
                <span className="font-display text-xl text-teal-DEFAULT">{company.impactValue}</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-white/5">
                <span className="text-xs opacity-50">CO₂ Offset (tonnes/yr)</span>
                <span className="font-display text-xl text-teal-DEFAULT">{company.co2}</span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-xs opacity-50">Communities Served</span>
                <span className="font-display text-xl text-sky-DEFAULT">{company.communities}</span>
              </div>
            </div>
          </div>
          <button className="btn-secondary w-full justify-center text-xs py-3 mt-4" suppressHydrationWarning>
            View Full Profile →
          </button>
        </div>
      </div>
    </div>
  );
}