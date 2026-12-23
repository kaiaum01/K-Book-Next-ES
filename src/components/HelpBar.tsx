import React from 'react';
import type { ColorScheme } from '../types/theme';

export interface HelpHint {
  icon: string;
  label: string;
}

interface HelpBarProps {
  scheme: ColorScheme;
  hints: HelpHint[];
  fontScale: number;
}

export const HelpBar: React.FC<HelpBarProps> = ({ scheme, hints, fontScale }) => {
  const iconClass = scheme.isLight ? 'icon-dark-tint' : '';

  return (
    <div
      className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 px-4 py-2 select-none"
      style={{
        color: scheme.muted,
        borderTop: `1px solid ${scheme.panelBorder}`,
        backgroundColor: scheme.isLight ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.38)',
        fontSize: `${Math.round(11 * fontScale)}px`,
      }}
    >
      {hints.map((hint) => (
        <div key={`${hint.icon}-${hint.label}`} className="flex items-center gap-1.5">
          <img
            src={`/_inc/images/${hint.icon}`}
            alt={hint.label}
            className={`h-4 w-4 object-contain opacity-85 ${iconClass}`}
          />
          <span className="uppercase tracking-widest font-medium">{hint.label}</span>
        </div>
      ))}
    </div>
  );
};
