import React from 'react';
import type { BatteryLevelId, ColorScheme, NetworkStatusId } from '../types/theme';

interface StatusBarProps {
  scheme: ColorScheme;
  showClock: boolean;
  clockText: string;
  batteryLevel: BatteryLevelId;
  showBattery: boolean;
  networkStatus: NetworkStatusId;
  fontScale: number;
}

export const StatusBar: React.FC<StatusBarProps> = ({
  scheme,
  showClock,
  clockText,
  batteryLevel,
  showBattery,
  networkStatus,
  fontScale,
}) => {
  const iconClass = scheme.isLight ? 'icon-dark-tint' : '';

  return (
    <div
      className="flex items-center gap-3 select-none"
      style={{
        color: scheme.text,
        fontSize: `${Math.round(13 * fontScale)}px`,
      }}
    >
      <img
        src={`/_inc/images/network-icon-${networkStatus}.svg`}
        alt={`Network ${networkStatus}`}
        title={`Network: ${networkStatus}`}
        className={`h-4 w-4 object-contain ${iconClass}`}
      />
      {showBattery && (
        <div className="flex items-center gap-1.5" title={`Battery: ${batteryLevel}`}>
          <img
            src={`/_inc/images/battery-icon-${batteryLevel}.svg`}
            alt={`Battery ${batteryLevel}`}
            className={`h-4 w-3.5 object-contain ${iconClass}`}
          />
          <span className="font-bold tracking-wide tabular-nums opacity-90">
            {batteryLevel === 'charging' ? 'CHG' : `${batteryLevel}%`}
          </span>
        </div>
      )}
      {showClock && (
        <span className="font-bold tracking-wider tabular-nums pl-0.5">{clockText}</span>
      )}
    </div>
  );
};
