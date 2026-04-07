'use client';
import React, { useState, useEffect, useRef } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import ThesisSection from './components/ThesisSection';
import PortfolioSection from './components/PortfolioSection';
import ImpactSection from './components/ImpactSection';
import ReturnsSection from './components/ReturnsSection';
import AccessSection from './components/AccessSection';
import AccessPanel from './components/AccessPanel';

export default function HomePage() {
  const [panelOpen, setPanelOpen] = useState(false);
  const filterInteractCount = useRef(0);

  const handleFilterInteract = () => {
    filterInteractCount.current += 1;
    if (filterInteractCount?.current >= 3 && !panelOpen) {
      setPanelOpen(true);
    }
  };

  // Prevent background scroll when panel is open
  useEffect(() => {
    if (panelOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [panelOpen]);

  return (
    <div className="relative min-h-screen" style={{ background: 'var(--obsidian)' }} suppressHydrationWarning>
      {/* Noise texture overlay */}
      <div className="noise-overlay" aria-hidden="true" />
      {/* Vertical grid lines */}
      <div className="grid-overlay" aria-hidden="true">
        <div style={{ width: '100%', maxWidth: '90rem', display: 'flex', justifyContent: 'space-between', padding: '0 2.5rem' }}>
          {[0, 1, 2, 3, 4]?.map(i => (
            <div key={i} className="grid-line-v" />
          ))}
        </div>
      </div>
      <Header />
      <main className="relative z-10">
        <HeroSection />
        <ThesisSection />
        <PortfolioSection onFilterInteract={handleFilterInteract} />
        <ImpactSection />
        <ReturnsSection />
        <AccessSection onOpenPanel={() => setPanelOpen(true)} />
      </main>
      <Footer />
      <AccessPanel
        isOpen={panelOpen}
        onClose={() => setPanelOpen(false)}
      />
    </div>
  );
}