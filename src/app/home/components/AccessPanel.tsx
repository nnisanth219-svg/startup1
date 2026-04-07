'use client';
import React, { useState, useEffect } from 'react';

interface AccessPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AccessPanel({ isOpen, onClose }: AccessPanelProps) {
  const [form, setForm] = useState({
    name: '',
    accredited: false,
    range: '',
    impact: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <div
        className={`panel-overlay ${isOpen ? 'open' : ''}`}
        onClick={onClose}
      />
      <aside className={`access-panel ${isOpen ? 'open' : ''}`}>
        <div className="p-8 lg:p-10 min-h-full flex flex-col">
          {/* Header */}
          <div className="flex items-start justify-between mb-10">
            <div>
              <div className="amber-bar w-8 mb-4" />
              <h2 className="font-display text-3xl font-light text-pearl-DEFAULT leading-tight">
                Request Investor Access
              </h2>
              <p className="text-xs opacity-40 mt-2 tracking-wide">
                Performance data, impact reports & deal flow
              </p>
            </div>
            <button
              onClick={onClose}
              className="mt-1 opacity-30 hover:opacity-70 transition-opacity"
              aria-label="Close"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          {submitted ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center gap-6">
              <div className="w-16 h-16 rounded-full border border-teal-DEFAULT/30 flex items-center justify-center">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2EC4B6" strokeWidth="1.5">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </div>
              <div>
                <h3 className="font-display text-2xl font-light text-cloud-DEFAULT mb-2">Request received</h3>
                <p className="text-sm opacity-50 leading-relaxed max-w-xs">
                  A member of the Catalyst team will reach out within 48 hours with your access credentials.
                </p>
              </div>
              <button onClick={onClose} className="btn-secondary text-xs py-3 px-8 mt-4">
                Continue Exploring
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex-1 flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs tracking-widest uppercase opacity-40">Full Name</label>
                <input
                  type="text"
                  className="field-input"
                  placeholder="Alexandra Chen"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs tracking-widest uppercase opacity-40">Investment Range</label>
                <select
                  className="field-input"
                  value={form.range}
                  onChange={e => setForm(f => ({ ...f, range: e.target.value }))}
                  required
                >
                  <option value="" disabled>Select range</option>
                  <option value="100k-500k">$100K – $500K</option>
                  <option value="500k-2m">$500K – $2M</option>
                  <option value="2m+">$2M+</option>
                </select>
              </div>

              <div className="flex flex-col gap-3">
                <label className="text-xs tracking-widest uppercase opacity-40">Impact Thesis</label>
                <textarea
                  className="field-input resize-none"
                  placeholder="What does impact mean to your portfolio?"
                  rows={4}
                  value={form.impact}
                  onChange={e => setForm(f => ({ ...f, impact: e.target.value }))}
                />
              </div>

              <label className="flex items-start gap-3 cursor-pointer group">
                <div className="relative mt-0.5">
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={form.accredited}
                    onChange={e => setForm(f => ({ ...f, accredited: e.target.checked }))}
                    required
                  />
                  <div
                    className={`w-5 h-5 rounded border transition-all ${
                      form.accredited
                        ? 'bg-teal-DEFAULT border-teal-DEFAULT' :'border-white/20 group-hover:border-teal-DEFAULT/50'
                    }`}
                  >
                    {form.accredited && (
                      <svg className="absolute inset-0 m-auto" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#1E2A38" strokeWidth="3">
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    )}
                  </div>
                </div>
                <span className="text-xs opacity-50 leading-relaxed">
                  I confirm I am an accredited investor as defined under SEC Rule 501 of Regulation D.
                </span>
              </label>

              <div className="mt-auto pt-4">
                <button type="submit" className="btn-primary w-full justify-center" suppressHydrationWarning>
                  Submit Request
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
                <p className="text-xs opacity-20 text-center mt-4 leading-relaxed">
                  Not an offer to sell securities. Catalyst is for accredited investors only.
                </p>
              </div>
            </form>
          )}
        </div>
      </aside>
    </>
  );
}