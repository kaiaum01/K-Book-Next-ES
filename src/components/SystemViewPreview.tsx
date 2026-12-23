import React from 'react';
import { ChevronLeft, ChevronRight, Layers, Sparkles } from 'lucide-react';
import type {
  ArtworkSetInfo,
  AspectRatioId,
  BatteryLevelId,
  BluetoothStatusId,
  ColorScheme,
  FontPreset,
  LanguageInfo,
  NetworkStatusId,
} from '../types/theme';
import {
  ASPECT_RATIOS,
  formatSystemName,
  resolveArtworkWithFallback,
} from '../types/theme';
import { StatusBar } from './StatusBar';
import { HelpBar } from './HelpBar';

interface SystemViewPreviewProps {
  scheme: ColorScheme;
  aspectRatio: AspectRatioId;
  artworkSet: ArtworkSetInfo | undefined;
  fallbackArtworkSet?: ArtworkSetInfo;
  carouselSystems: string[];
  activeIndex: number;
  onSelectIndex: (nextIndex: number) => void;
  onOpenMenu: () => void;
  onCompareSystem: (systemId: string) => void;
  onOpenStudio: (systemId: string) => void;
  language: LanguageInfo;
  fontPreset: FontPreset;
  fontScale: number;
  showClock: boolean;
  clockText: string;
  showHelp: boolean;
  showBattery: boolean;
  batteryLevel: BatteryLevelId;
  networkStatus: NetworkStatusId;
  showBluetooth: boolean;
  bluetoothStatus: BluetoothStatusId;
}

const SLOTS = [-2, -1, 0, 1, 2];

function wrapIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  return ((index % length) + length) % length;
}

export const SystemViewPreview: React.FC<SystemViewPreviewProps> = ({
  scheme,
  aspectRatio,
  artworkSet,
  fallbackArtworkSet,
  carouselSystems,
  activeIndex,
  onSelectIndex,
  onOpenMenu,
  onCompareSystem,
  onOpenStudio,
  language,
  fontPreset,
  fontScale,
  showClock,
  clockText,
  showHelp,
  showBattery,
  batteryLevel,
  networkStatus,
  showBluetooth,
  bluetoothStatus,
}) => {
  const ratioMeta = ASPECT_RATIOS[aspectRatio];
  const count = carouselSystems.length;
  const activeSystemId = carouselSystems[wrapIndex(activeIndex, count)] ?? 'snes';
  const activeResolved = resolveArtworkWithFallback(
    artworkSet,
    fallbackArtworkSet,
    activeSystemId,
  );

  // Deterministic preview game count so labels switch between singular/plural cleanly
  const sampleGameCount =
    activeSystemId === 'auto-lastplayed'
      ? 1
      : 12 + ((activeSystemId.charCodeAt(0) * 17 + activeSystemId.length * 29) % 240);
  const localizedCountLabel =
    sampleGameCount === 1 ? language.gameLabel : language.gamesLabel;

  const isCompact = aspectRatio === '4:3' || aspectRatio === '1:1' || aspectRatio === '3:2';
  const visibleSlots = aspectRatio === '1:1' ? [-1, 0, 1] : SLOTS;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full min-h-0 p-3 sm:p-5">
      {/* Aspect-locked EmulationStation viewport */}
      <div
        className="font-es-ui relative flex flex-col w-full overflow-hidden rounded-lg shadow-2xl transition-all duration-300"
        style={
          {
            aspectRatio: ratioMeta.cssRatio,
            maxHeight: 'calc(100vh - 150px)',
            maxWidth:
              aspectRatio === '1:1'
                ? '620px'
                : aspectRatio === '4:3'
                  ? '820px'
                  : aspectRatio === '3:2'
                    ? '900px'
                    : '1080px',
            backgroundColor: scheme.bg,
            border: `1px solid ${scheme.panelBorder}`,
            color: scheme.text,
            '--es-display-font': fontPreset.displayFont,
            '--es-display-style': fontPreset.displayStyle,
            '--es-ui-font': fontPreset.uiFont,
          } as React.CSSProperties
        }
      >
        {/* Top bar */}
        <div
          className="relative z-20 flex items-center justify-between px-5 py-3"
          style={{
            background: scheme.isLight
              ? 'linear-gradient(to bottom, rgba(255,255,255,0.6), transparent)'
              : 'linear-gradient(to bottom, rgba(0,0,0,0.55), transparent)',
          }}
        >
          <div className="flex items-center gap-2.5">
            <span
              className="text-[11px] font-bold uppercase tracking-[0.2em] opacity-75"
              style={{ color: scheme.text }}
            >
              Art Book Next
            </span>
            <span
              className="text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5 rounded"
              style={{
                backgroundColor: scheme.accentSoft,
                color: scheme.text,
                border: `1px solid ${scheme.panelBorder}`,
              }}
            >
              {artworkSet?.label ?? 'Default'}
            </span>
            {activeResolved.isFallback && (
              <span
                className="text-[10px] font-medium px-2 py-0.5 rounded"
                style={{
                  backgroundColor: 'rgba(245, 158, 11, 0.16)',
                  color: scheme.isLight ? '#92400e' : '#fcd34d',
                }}
              >
                fallback: {activeResolved.sourceLabel ?? '_default'}
              </span>
            )}
          </div>

          <StatusBar
            scheme={scheme}
            showClock={showClock}
            clockText={clockText}
            batteryLevel={batteryLevel}
            showBattery={showBattery}
            networkStatus={networkStatus}
            showBluetooth={showBluetooth}
            bluetoothStatus={bluetoothStatus}
            fontScale={fontScale}
          />
        </div>

        {/* Coffee-table angled multi-artwork carousel */}
        <div
          className="relative flex-1 min-h-0 flex items-center justify-center overflow-hidden"
          style={{ backgroundColor: scheme.stripBackdrop }}
        >
          <div className="absolute inset-0 flex items-stretch justify-center px-2 sm:px-6">
            {visibleSlots.map((offset) => {
              const idx = wrapIndex(activeIndex + offset, count);
              const systemId = carouselSystems[idx];
              const resolved = resolveArtworkWithFallback(
                artworkSet,
                fallbackArtworkSet,
                systemId,
              );
              const isCenter = offset === 0;
              const distance = Math.abs(offset);

              return (
                <button
                  key={`${offset}-${systemId}`}
                  type="button"
                  onClick={() => onSelectIndex(idx)}
                  aria-label={`Select ${formatSystemName(systemId)}`}
                  className="group relative flex-1 min-w-0 h-full transition-all duration-300 focus:outline-none cursor-pointer"
                  style={{
                    zIndex: isCenter ? 10 : 5 - distance,
                    opacity: isCenter ? 1 : distance === 1 ? 0.56 : 0.28,
                    transform: isCenter
                      ? 'scale(1.04)'
                      : `scale(${distance === 1 ? 0.96 : 0.9})`,
                    marginLeft: visibleSlots.length === 5 ? '-2.2%' : '-1.4%',
                    marginRight: visibleSlots.length === 5 ? '-2.2%' : '-1.4%',
                  }}
                >
                  {resolved.url ? (
                    <img
                      src={resolved.url}
                      alt={formatSystemName(systemId)}
                      draggable={false}
                      className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                      style={{
                        filter: isCenter
                          ? 'drop-shadow(0 18px 34px rgba(0,0,0,0.65))'
                          : 'grayscale(35%)',
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span
                        className="font-es-logo text-lg uppercase opacity-40"
                        style={{ color: scheme.text }}
                      >
                        {systemId}
                      </span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Subtle gradient scrim for legible system title overlay */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] z-10"
            style={{
              background: scheme.isLight
                ? `linear-gradient(to top, ${scheme.bg} 12%, rgba(242,240,236,0.72) 55%, transparent 100%)`
                : `linear-gradient(to top, ${scheme.bg} 12%, rgba(0,0,0,0.58) 55%, transparent 100%)`,
            }}
          />

          {/* Left / Right carousel navigation arrows */}
          <button
            type="button"
            onClick={() => onSelectIndex(wrapIndex(activeIndex - 1, count))}
            aria-label="Previous system"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full transition-opacity opacity-70 hover:opacity-100 cursor-pointer"
            style={{
              backgroundColor: scheme.isLight ? 'rgba(255,255,255,0.75)' : 'rgba(0,0,0,0.55)',
              color: scheme.text,
              border: `1px solid ${scheme.panelBorder}`,
            }}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => onSelectIndex(wrapIndex(activeIndex + 1, count))}
            aria-label="Next system"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full transition-opacity opacity-70 hover:opacity-100 cursor-pointer"
            style={{
              backgroundColor: scheme.isLight ? 'rgba(255,255,255,0.75)' : 'rgba(0,0,0,0.55)',
              color: scheme.text,
              border: `1px solid ${scheme.panelBorder}`,
            }}
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Center System Title in authentic ChangaOne-Italic.ttf */}
          <div className="relative z-20 self-end w-full flex flex-col items-center text-center px-6 pb-5 pt-2">
            <h2
              className="font-es-logo leading-none drop-shadow-md transition-all"
              style={{
                fontSize: `${Math.round((isCompact ? 38 : 50) * fontScale * (fontPreset.displayScale ?? 1))}px`,
                letterSpacing: fontPreset.displayTracking ?? '0.025em',
                color: scheme.text,
              }}
            >
              {formatSystemName(activeSystemId)}
            </h2>
            <div
              className="mt-1.5 flex items-center gap-3 font-bold uppercase tracking-[0.18em]"
              style={{
                fontSize: `${Math.round(12 * fontScale)}px`,
                color: scheme.muted,
              }}
            >
              <span>
                {sampleGameCount} {localizedCountLabel}
              </span>
              <span className="opacity-40">•</span>
              <span className="font-mono normal-case tracking-normal opacity-80">
                {activeSystemId}
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => onOpenStudio(activeSystemId)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded text-[11px] font-semibold uppercase tracking-wider transition-opacity hover:opacity-90 cursor-pointer"
                style={{
                  backgroundColor: scheme.selectionBg,
                  color: scheme.selectionText,
                }}
              >
                <Sparkles className="h-3.5 w-3.5" />
                Refazer arte
              </button>
              <button
                type="button"
                onClick={() => onCompareSystem(activeSystemId)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded text-[11px] font-semibold uppercase tracking-wider transition-opacity hover:opacity-90 cursor-pointer"
                style={{
                  backgroundColor: scheme.accentSoft,
                  color: scheme.text,
                  border: `1px solid ${scheme.panelBorder}`,
                }}
              >
                <Layers className="h-3.5 w-3.5" />
                Compare sets
              </button>
              <button
                type="button"
                onClick={onOpenMenu}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded text-[11px] font-semibold uppercase tracking-wider transition-opacity hover:opacity-90 cursor-pointer"
                style={{
                  backgroundColor: scheme.accentSoft,
                  color: scheme.text,
                  border: `1px solid ${scheme.panelBorder}`,
                }}
              >
                Theme Options
              </button>
            </div>
          </div>
        </div>

        {/* Bottom On-Screen Help */}
        {showHelp && (
          <HelpBar
            scheme={scheme}
            fontScale={fontScale}
            hints={[
              { icon: 'help-dpad-leftright.svg', label: 'Choose System' },
              { icon: 'help-button-south.svg', label: 'Select' },
              { icon: 'help-button-west.svg', label: 'Compare Sets' },
              { icon: 'help-button-north.svg', label: 'Menu' },
            ]}
          />
        )}
      </div>

      {/* Quick horizontal system selector strip */}
      <div
        className="mt-3 w-full max-w-[1080px] flex items-center gap-1.5 overflow-x-auto pb-1 abn-scroll"
        aria-label="Quick system jumper"
      >
        {carouselSystems.map((sysId, idx) => {
          const isActive = idx === wrapIndex(activeIndex, count);
          const hasCustom = Boolean(artworkSet?.files[sysId]);
          return (
            <button
              key={sysId}
              type="button"
              onClick={() => onSelectIndex(idx)}
              className="shrink-0 px-2.5 py-1 rounded text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap"
              style={{
                backgroundColor: isActive ? scheme.selectionBg : 'rgba(255,255,255,0.06)',
                color: isActive ? scheme.selectionText : '#d4d4d8',
                opacity: isActive || hasCustom ? 1 : 0.6,
              }}
              title={hasCustom ? `${formatSystemName(sysId)} (dedicated art)` : `${formatSystemName(sysId)} (fallback)`}
            >
              {sysId}
            </button>
          );
        })}
      </div>
    </div>
  );
};
