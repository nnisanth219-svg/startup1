import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-16 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Left: Logo + tagline */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <AppLogo size={28} text="SUCCESS" />
          <p className="text-xs tracking-widest uppercase opacity-30 mt-1">
            Strategic infrastructure investment
          </p>
        </div>

        {/* Right: Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
          {['Thesis', 'Portfolio', 'Impact', 'Returns', 'Access']?.map(item => (
            <a
              key={item}
              href={`#${item?.toLowerCase()}`}
              className="text-xs tracking-widest uppercase text-pearl-DEFAULT opacity-40 hover:opacity-80 transition-opacity font-medium"
            >
              {item}
            </a>
          ))}
          <span className="hidden md:block w-px h-4 bg-white/10" />
          <a href="#" className="text-xs tracking-widest uppercase text-pearl-DEFAULT opacity-30 hover:opacity-60 transition-opacity">Privacy</a>
          <a href="#" className="text-xs tracking-widest uppercase text-pearl-DEFAULT opacity-30 hover:opacity-60 transition-opacity">Terms</a>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="text-xs opacity-20 tracking-widest uppercase">
          © 2026 Success Infrastructure Partners. All rights reserved.
        </p>
        <p className="text-xs opacity-20">
          Not an offer to sell or solicitation to buy securities.
        </p>
      </div>
    </footer>
  );
}