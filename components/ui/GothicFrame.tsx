import React from 'react';
import { useTheme } from '../../lib/theme';
import { ThemeCornerStickers } from './ThemeDecorations';

interface GothicFrameProps {
  children: React.ReactNode;
  className?: string;
}

export const RoseIcon = ({ className: sClassName }: { className?: string }) => (
  <svg viewBox="0 0 100 100" width="1em" height="1em" className={sClassName} fill="currentColor" aria-hidden="true">
    <path d="M50 30 C40 30, 30 40, 30 50 C30 65, 50 80, 50 80 C50 80, 70 65, 70 50 C70 40, 60 30, 50 30 Z" fill="#991b1b" />
    <path d="M50 30 C55 25, 65 25, 70 35" fill="none" stroke="#7f1d1d" strokeWidth="3" />
    <path d="M50 30 C45 25, 35 25, 30 35" fill="none" stroke="#7f1d1d" strokeWidth="3" />
    <path d="M50 80 L50 95" stroke="#064e3b" strokeWidth="4" />
    <path d="M50 85 L60 80" stroke="#064e3b" strokeWidth="3" />
    <path d="M50 85 L40 80" stroke="#064e3b" strokeWidth="3" />
  </svg>
);

export const GothicFrame: React.FC<GothicFrameProps> = ({ children, className = '' }) => {
  const { palette } = useTheme();
  if (!palette.illustrated) {
    return (
      <div className={`neutral-frame rounded-xl border border-gray-700 p-4 sm:p-6 ${className}`}>
        {children}
      </div>
    );
  }
  return (
    <div className={`theme-frame-host relative p-3 sm:p-4 ${className}`}>
      <ThemeCornerStickers />
      <div className="theme-card gothic-surface theme-frame-padded relative z-0 rounded-xl border px-4 sm:px-7">
        {children}
      </div>
    </div>
  );
};