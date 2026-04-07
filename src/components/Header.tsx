'use client';
import React, { useState, useEffect, useCallback } from 'react';
import AppLogo from '@/components/ui/AppLogo';

const NAV_ITEMS = [
  { label: 'Thesis', href: '#thesis' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Impact', href: '#impact' },
  { label: 'Returns', href: '#returns' },
  { label: 'Access', href: '#access' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 80);

    const sections = NAV_ITEMS.map(item => item.href.replace('#', ''));
    let current = '';
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 120 && rect.bottom >= 120) {
          current = id;
        }
      }
    });
    setActiveSection(current);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'anchor-nav py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between">
        <AppLogo
          size={32}
          text="Success"
          className="cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        />

        <nav className="hidden md:flex items-center gap-8 lg:gap-10">
          {NAV_ITEMS.map(item => (
            <a
              key={item.label}
              href={item.href}
              onClick={e => scrollTo(e, item.href)}
              className={`anchor-nav-link ${
                activeSection === item.href.replace('#', '') ? 'active' : ''
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          className="btn-primary text-xs py-3 px-6 hidden md:inline-flex"
          onClick={() => {
            const el = document.getElementById('access');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
          suppressHydrationWarning
        >
          Request Access
        </button>

        {/* Mobile menu button */}
        <button className="md:hidden flex flex-col gap-1.5 p-2" aria-label="Menu">
          <span className="w-5 h-px bg-pearl-DEFAULT opacity-70" />
          <span className="w-5 h-px bg-pearl-DEFAULT opacity-70" />
          <span className="w-3 h-px bg-pearl-DEFAULT opacity-70" />
        </button>
      </div>
    </header>
  );
}