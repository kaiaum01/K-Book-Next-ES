import React, { useState } from 'react';
import {
  ES_MENU_ENTRIES,
  SAMPLE_METADATA_FIELDS,
  formatSystemName,
  resolveArtworkUrl,
} from '../types/theme';
import type {
  ArtworkSetInfo,
  AspectRatioId,
  BatteryLevelId,
  ColorScheme,
  LanguageInfo,
  NetworkStatusId,
} from '../types/theme';
import { ASPECT_RATIOS } from '../types/theme';
import { StatusBar } from './StatusBar';
import { HelpBar } from './HelpBar';

interface MenuViewPreviewProps {
  scheme: ColorScheme;
  aspectRatio: AspectRatioId;
  artworkSet: ArtworkSetInfo | undefined;
  activeSystemId: string;
  language: LanguageInfo;
  fontScale: number;
  showClock: boolean;
  clockText: string;
  showHelp: boolean;
  showBattery: boolean;
  batteryLevel: BatteryLevelId;
  networkStatus: NetworkStatusId;
  onPlayScroll: () => void;
}

export const MenuViewPreview: React.FC<MenuViewPreviewProps> = ({
  scheme,
  aspectRatio,
  artworkSet,
  activeSystemId,
  language,
  fontScale,
  showClock,
  clockText,
  showHelp,
  showBattery,
  batteryLevel,
  networkStatus,
  onPlayScroll,
}) => {
  const [selectedRow, setSelectedRow] = useState(2);
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mode, setMode] = useState<'main-menu' | 'gamelist'>('main-menu');
  const [rating, setRating] = useState(4);

  const iconClass = scheme.isLight ? 'icon-dark-tint' : '';
  const resolvedArt = resolveArtworkUrl(artworkSet, activeSystemId);
  const activeEntry = ES_MENU_ENTRIES[selectedRow] ?? ES_MENU_ENTRIES[0];

  const handleSelectRow = (idx: number) => {
    setSelectedRow(idx);
    onPlayScroll();
  };

  return (
    <div className="flex flex-col items-center justify-center w-full h-full min-h-0 p-3 sm:p-5">
      {/* Sub-mode switcher */}
      <div className="mb-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setMode('main-menu')}
          className="px-3 py-1 rounded text-xs font-semibold uppercase tracking-wider cursor-pointer transition-colors"
          style={{
            backgroundColor: mode === 'main-menu' ? scheme.selectionBg : 'rgba(255,255,255,0.08)',
            color: mode === 'main-menu' ? scheme.selectionText : '#d4d4d8',
          }}
        >
          Main Menu Layout
        </button>
        <button
          type="button"
          onClick={() => setMode('gamelist')}
          className="px-3 py-1 rounded text-xs font-semibold uppercase tracking-wider cursor-pointer transition-colors"
          style={{
            backgroundColor: mode === 'gamelist' ? scheme.selectionBg : 'rgba(255,255,255,0.08)',
            color: mode === 'gamelist' ? scheme.selectionText : '#d4d4d8',
          }}
        >
          Gamelist & Metadata
        </button>
      </div>

      {/* Viewport */}
      <div
        className="relative flex flex-col w-full overflow-hidden rounded-lg shadow-2xl"
        style={{
          aspectRatio: ASPECT_RATIOS[aspectRatio].cssRatio,
          maxHeight: 'calc(100vh - 185px)',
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
        }}
      >
        {/* Top bar */}
        <div
          className="flex items-center justify-between px-5 py-3"
          style={{ borderBottom: `1px solid ${scheme.panelBorder}` }}
        >
          <div className="flex items-center gap-3">
            <span
              className="font-es-logo tracking-wide"
              style={{ fontSize: `${Math.round(22 * fontScale)}px` }}
            >
              {mode === 'main-menu' ? 'MAIN MENU' : formatSystemName(activeSystemId)}
            </span>
            <span
              className="text-[11px] font-semibold uppercase tracking-widest"
              style={{ color: scheme.muted }}
            >
              {mode === 'main-menu' ? 'Art Book Next' : `142 ${language.gamesLabel}`}
            </span>
          </div>
          <StatusBar
            scheme={scheme}
            showClock={showClock}
            clockText={clockText}
            batteryLevel={batteryLevel}
            showBattery={showBattery}
            networkStatus={networkStatus}
            fontScale={fontScale}
          />
        </div>

        {/* Body */}
        {mode === 'main-menu' ? (
          <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] overflow-hidden">
            {/* Scrollable ES Menu List */}
            <div className="min-h-0 overflow-y-auto p-3 abn-scroll">
              {ES_MENU_ENTRIES.map((entry, idx) => {
                const isSelected = idx === selectedRow;
                return (
                  <button
                    key={entry.iconName}
                    type="button"
                    onClick={() => handleSelectRow(idx)}
                    className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded text-left transition-colors cursor-pointer"
                    style={{
                      backgroundColor: isSelected ? scheme.selectionBg : 'transparent',
                      color: isSelected ? scheme.selectionText : scheme.text,
                    }}
                  >
                    <img
                      src={`/_inc/images/${entry.iconName}`}
                      alt=""
                      className={`h-5 w-5 object-contain shrink-0 ${
                        isSelected
                          ? scheme.isLight
                            ? ''
                            : 'icon-dark-tint'
                          : iconClass
                      }`}
                    />
                    <span
                      className="font-bold tracking-wide truncate"
                      style={{ fontSize: `${Math.round(14 * fontScale)}px` }}
                    >
                      {entry.label}
                    </span>
                    <span
                      className="ml-auto text-[10px] uppercase tracking-widest opacity-60 shrink-0"
                    >
                      {entry.group}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right panel showcasing active menu item + real menu-textinput assets */}
            <div
              className="hidden md:flex flex-col justify-between p-6"
              style={{
                backgroundColor: scheme.surface,
                borderLeft: `1px solid ${scheme.panelBorder}`,
              }}
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src={`/_inc/images/${activeEntry.iconName}`}
                    alt=""
                    className={`h-8 w-8 object-contain ${iconClass}`}
                  />
                  <div>
                    <div
                      className="text-[10px] uppercase tracking-[0.2em]"
                      style={{ color: scheme.muted }}
                    >
                      {activeEntry.group}
                    </div>
                    <h3
                      className="font-bold"
                      style={{ fontSize: `${Math.round(18 * fontScale)}px` }}
                    >
                      {activeEntry.label}
                    </h3>
                  </div>
                </div>
                <p
                  className="leading-relaxed"
                  style={{
                    color: scheme.muted,
                    fontSize: `${Math.round(13 * fontScale)}px`,
                  }}
                >
                  {activeEntry.description}
                </p>

                <div className="mt-6">
                  <div
                    className="text-[10px] uppercase tracking-[0.18em] mb-2"
                    style={{ color: scheme.muted }}
                  >
                    Menu Text Input Asset Preview
                  </div>
                  <div className="relative flex items-center">
                    <img
                      src={
                        searchFocused
                          ? '/_inc/images/menu-textinput-active.png'
                          : '/_inc/images/menu-textinput.png'
                      }
                      alt=""
                      className="pointer-events-none absolute inset-0 w-full h-full object-fill opacity-35 rounded"
                    />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onFocus={() => setSearchFocused(true)}
                      onBlur={() => setSearchFocused(false)}
                      placeholder="Focus to swap menu-textinput-active.png..."
                      className="relative z-10 w-full bg-transparent px-3 py-2 text-xs outline-none"
                      style={{
                        color: scheme.text,
                        border: `1px solid ${searchFocused ? scheme.accent : scheme.panelBorder}`,
                        borderRadius: '4px',
                      }}
                    />
                  </div>
                </div>
              </div>

              <div
                className="text-[11px] font-light tracking-wide pt-4"
                style={{
                  color: scheme.muted,
                  borderTop: `1px solid ${scheme.panelBorder}`,
                }}
              >
                Roboto-Bold · Roboto-Regular · Roboto-Light · ChangaOne-Italic
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-[0.95fr_1.05fr] overflow-hidden">
            {/* Artwork column */}
            <div
              className="relative flex items-center justify-center p-4 overflow-hidden"
              style={{ backgroundColor: scheme.stripBackdrop }}
            >
              {resolvedArt.url && (
                <img
                  src={resolvedArt.url}
                  alt={formatSystemName(activeSystemId)}
                  className="max-h-full max-w-full object-contain drop-shadow-2xl"
                />
              )}
            </div>

            {/* Metadata panel using real metadata-icon-*.svg & star SVGs */}
            <div
              className="flex flex-col justify-between p-5 overflow-y-auto abn-scroll"
              style={{
                backgroundColor: scheme.surface,
                borderLeft: `1px solid ${scheme.panelBorder}`,
              }}
            >
              <div>
                <div
                  className="text-[10px] uppercase tracking-[0.2em] mb-1"
                  style={{ color: scheme.muted }}
                >
                  Metadata Layout Preview
                </div>
                <h3
                  className="font-bold tracking-tight"
                  style={{ fontSize: `${Math.round(22 * fontScale)}px` }}
                >
                  {formatSystemName(activeSystemId)} Showcase
                </h3>

                {/* Interactive star rating using real star SVGs */}
                <div className="flex items-center gap-1 mt-2 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      aria-label={`Rate ${star} stars`}
                      className="cursor-pointer transition-transform hover:scale-110"
                    >
                      <img
                        src={
                          star <= rating
                            ? '/_inc/images/metadata-icon-star-filled.svg'
                            : '/_inc/images/metadata-icon-star-unfilled.svg'
                        }
                        alt=""
                        className={`h-4 w-4 ${iconClass}`}
                      />
                    </button>
                  ))}
                  <span
                    className="ml-2 text-xs font-semibold tabular-nums"
                    style={{ color: scheme.muted }}
                  >
                    {rating}.0 / 5.0
                  </span>
                </div>

                {/* Metadata grid */}
                <div className="grid grid-cols-2 gap-2.5">
                  {SAMPLE_METADATA_FIELDS.map((field) => (
                    <div
                      key={field.icon}
                      className="flex items-center gap-2.5 px-3 py-2 rounded"
                      style={{
                        backgroundColor: scheme.panel,
                        border: `1px solid ${scheme.panelBorder}`,
                      }}
                    >
                      <img
                        src={`/_inc/images/${field.icon}`}
                        alt=""
                        className={`h-4 w-4 shrink-0 opacity-85 ${iconClass}`}
                      />
                      <div className="min-w-0">
                        <div
                          className="text-[10px] uppercase tracking-wider leading-none mb-0.5"
                          style={{ color: scheme.muted }}
                        >
                          {field.label}
                        </div>
                        <div
                          className="font-bold truncate"
                          style={{ fontSize: `${Math.round(12 * fontScale)}px` }}
                        >
                          {field.value}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <p
                  className="mt-4 leading-relaxed"
                  style={{
                    color: scheme.muted,
                    fontSize: `${Math.round(12 * fontScale)}px`,
                  }}
                >
                  Demonstrates how Art Book Next pairs its coffee-table system artwork with
                  FontAwesome-derived metadata SVGs and localized counts ({language.gameLabel} /{' '}
                  {language.gamesLabel}).
                </p>
              </div>
            </div>
          </div>
        )}

        {showHelp && (
          <HelpBar
            scheme={scheme}
            fontScale={fontScale}
            hints={[
              { icon: 'help-dpad-updown.svg', label: 'Scroll' },
              { icon: 'help-button-south.svg', label: 'OK' },
              { icon: 'help-button-east.svg', label: 'Back' },
            ]}
          />
        )}
      </div>
    </div>
  );
};
