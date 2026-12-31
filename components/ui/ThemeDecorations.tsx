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
      {palette.stickers.tr && (
        <img
          src={palette.stickers.tr}
          alt=""
          aria-hidden="true"
          draggable={false}
          className={`theme-sticker theme-sticker-tr ${className}`}
        />
      )}
      {palette.stickers.bl && (
        <img
          src={palette.stickers.bl}
          alt=""
          aria-hidden="true"
          draggable={false}
          className={`theme-sticker theme-sticker-bl ${className}`}
        />
      )}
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
  sublabel?: string;
  className?: string;
}> = ({ label, value, sublabel, className = '' }) => (
  <div className={`theme-stat-box p-3 text-center ${className}`}>
    <div
      className="text-[11px] font-semibold uppercase tracking-wider"
      style={{ color: 'var(--muted)' }}
    >
      {label}
    </div>
    <div
      className="mt-1 text-2xl font-bold leading-none tabular-nums"
      style={{ color: 'var(--ink)' }}
    >
      {value}
    </div>
    {sublabel && (
      <div className="mt-1 text-[10px]" style={{ color: 'var(--muted)' }}>
        {sublabel}
      </div>
    )}
  </div>
);

export const ThemeShieldBadge: React.FC<{
  label: string;
  value: React.ReactNode;
  sublabel?: string;
  className?: string;
}> = ({ label, value, sublabel, className = '' }) => {
  const { palette } = useTheme();
  const hasCrest = Boolean(palette.crest);
  return (
    <div className={`theme-shield-badge ${hasCrest ? 'has-crest' : ''} ${className}`}>
      {hasCrest && (
        <img
          src={palette.crest}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="theme-crest-bg"
        />
      )}
      <span className="theme-crest-content text-[10px] font-semibold uppercase tracking-wider">
        {label}
      </span>
      <span
        className="theme-crest-content theme-crest-value mt-0.5 text-2xl font-bold leading-none tabular-nums"
        style={hasCrest ? undefined : { color: 'var(--accent)' }}
      >
        {value}
      </span>
      {sublabel && (
        <span className="theme-crest-content mt-0.5 text-[10px] opacity-85">{sublabel}</span>
      )}
    </div>
  );
};
