import React from 'react';
import { useTheme } from '../../lib/theme';

export const ThemeCornerStickers: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { palette } = useTheme();
  if (!palette.stickers) return null;
  return (
    <>
      <img
        src={palette.stickers.tl}
        alt=""
        aria-hidden="true"
        draggable={false}
        className={`theme-sticker theme-sticker-tl ${className}`}
      />
      <img
        src={palette.stickers.br}
        alt=""
        aria-hidden="true"
        draggable={false}
        className={`theme-sticker theme-sticker-br ${className}`}
      />
    </>
  );
};

export const ThemeStatBox: React.FC<{
  label: string;
  value: React.ReactNode;
  className?: string;
}> = ({ label, value, className = '' }) => (
  <div className={`theme-stat-box p-3 text-center ${className}`}>
    <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">{label}</div>
    <div className="mt-1 text-2xl font-bold leading-none text-white">{value}</div>
  </div>
);

export const ThemeShieldBadge: React.FC<{
  label: string;
  value: React.ReactNode;
  sublabel?: string;
  className?: string;
}> = ({ label, value, sublabel, className = '' }) => (
  <div className={`theme-shield-badge ${className}`}>
    <span className="text-[10px] font-semibold uppercase tracking-wider opacity-80">{label}</span>
    <span className="mt-0.5 text-2xl font-bold leading-none" style={{ color: 'var(--accent)' }}>
      {value}
    </span>
    {sublabel && <span className="mt-0.5 text-[10px] opacity-75">{sublabel}</span>}
  </div>
);
