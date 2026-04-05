'use client';
import React, { useEffect, useRef, useState } from 'react';

interface DataRingProps {
  value: number; // 0-100
  size?: number;
  color?: string;
  label: string;
  sublabel?: string;
  delay?: number;
}

export default function DataRing({
  value,
  size = 120,
  color = '#2EC4B6',
  label,
  sublabel,
  delay = 0,
}: DataRingProps) {
  const [progress, setProgress] = useState(0);
  const ringRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<number | null>(null);

  const radius = (size - 12) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          setTimeout(() => {
            const duration = 1800;
            const start = performance.now();
            const tick = (now: number) => {
              const t = Math.min((now - start) / duration, 1);
              const eased = 1 - Math.pow(1 - t, 3);
              setProgress(eased * value);
              if (t < 1) animRef.current = requestAnimationFrame(tick);
            };
            animRef.current = requestAnimationFrame(tick);
          }, delay);
        }
      },
      { threshold: 0.4 }
    );
    if (ringRef.current) observer.observe(ringRef.current);
    return () => {
      observer.disconnect();
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [value, delay]);

  return (
    <div ref={ringRef} className="flex flex-col items-center gap-4">
      <div className="data-ring-container" style={{ width: size, height: size }}>
        <svg
          className="data-ring-svg"
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
        >
          <circle
            className="data-ring-track"
            cx={size / 2}
            cy={size / 2}
            r={radius}
          />
          <circle
            className="data-ring-fill"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={color}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="absolute flex flex-col items-center justify-center">
          <span
            className="font-display text-2xl font-light"
            style={{ color, lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}
          >
            {Math.round(progress)}%
          </span>
        </div>
      </div>
      <div className="text-center">
        <p className="text-sm font-medium text-cloud-DEFAULT opacity-80">{label}</p>
        {sublabel && (
          <p className="text-xs opacity-40 mt-1">{sublabel}</p>
        )}
      </div>
    </div>
  );
}