import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Download, Check } from 'lucide-react';
import {
  ASPECT_RATIOS,
  COLOR_SCHEMES,
  ES_MENU_ENTRIES,
  FONT_PRESETS,
  FONT_SIZE_SCALE,
  SAMPLE_METADATA_FIELDS,
  formatSystemName,
  resolveArtworkUrl,
} from '../types/theme';
import type {
  ArtworkSetInfo,
  AspectRatioId,
  BatteryLevelId,
  BluetoothStatusId,
  ColorScheme,
  ColorSchemeId,
  FontFamilyId,
  FontPreset,
  FontSizeId,
  LanguageInfo,
  NetworkStatusId,
} from '../types/theme';
import { downloadTextFile, generateThemeXml } from '../utils/themeXml';
import { StatusBar } from './StatusBar';
import { HelpBar } from './HelpBar';

interface MenuViewPreviewProps {
  scheme: ColorScheme;
  colorSchemeId: ColorSchemeId;
  onChangeColorScheme: (id: ColorSchemeId) => void;
  aspectRatio: AspectRatioId;
  onChangeAspectRatio: (id: AspectRatioId) => void;
  artworkSet: ArtworkSetInfo | undefined;
  activeSystemId: string;
  language: LanguageInfo;
  fontPreset: FontPreset;
  fontFamilyId: FontFamilyId;
  onChangeFontFamily: (id: FontFamilyId) => void;
  fontSize: FontSizeId;
  onChangeFontSize: (id: FontSizeId) => void;
  fontScale: number;
  showClock: boolean;
  onToggleClock: () => void;
  clockText: string;
  showHelp: boolean;
  onToggleHelp: () => void;
  showBattery: boolean;
  onToggleBattery: () => void;
  batteryLevel: BatteryLevelId;
  networkStatus: NetworkStatusId;
  onChangeNetworkStatus: (status: NetworkStatusId) => void;
  showBluetooth: boolean;
  onToggleBluetooth: () => void;
  bluetoothStatus: BluetoothStatusId;
  onChangeBluetoothStatus: (status: BluetoothStatusId) => void;
  onPlayScroll: () => void;
}

type MenuMode = 'main-menu' | 'theme-options' | 'gamelist';

function cycleOption<T>(items: T[], current: T, delta: number): T {
  if (items.length === 0) return current;
  const idx = items.indexOf(current);
  const safeIdx = idx === -1 ? 0 : idx;
  return items[(safeIdx + delta + items.length) % items.length];
}

const NETWORK_ORDER: NetworkStatusId[] = [
  'on',
  'wifi-med',
  'wifi-low',
  'wired',
  'hotspot',
  'vpn',
  'off',
];

const NETWORK_LABELS: Record<NetworkStatusId, string> = {
  on: 'Wi-Fi (Full)',
  'wifi-med': 'Wi-Fi (Med)',
  'wifi-low': 'Wi-Fi (Low)',
  wired: 'Ethernet',
  hotspot: 'Hotspot',
  vpn: 'VPN',
  off: 'Offline',
};

export const MenuViewPreview: React.FC<MenuViewPreviewProps> = ({
  scheme,
  colorSchemeId,
  onChangeColorScheme,
  aspectRatio,
  onChangeAspectRatio,
  artworkSet,
  activeSystemId,
  language,
  fontPreset,
  fontFamilyId,
  onChangeFontFamily,
  fontSize,
  onChangeFontSize,
  fontScale,
  showClock,
  onToggleClock,
  clockText,
  showHelp,
  onToggleHelp,
  showBattery,
  onToggleBattery,
  batteryLevel,
  networkStatus,
  onChangeNetworkStatus,
  showBluetooth,
  onToggleBluetooth,
  bluetoothStatus,
  onChangeBluetoothStatus,
  onPlayScroll,
}) => {
  const [selectedRow, setSelectedRow] = useState(2);
  const [optionRow, setOptionRow] = useState(0);
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mode, setMode] = useState<MenuMode>('theme-options');
  const [rating, setRating] = useState(4);
  const [exportedXml, setExportedXml] = useState(false);

  const iconClass = scheme.isLight ? 'icon-dark-tint' : '';
  const resolvedArt = resolveArtworkUrl(artworkSet, activeSystemId);
  const activeEntry = ES_MENU_ENTRIES[selectedRow] ?? ES_MENU_ENTRIES[0];
  const artworkCount = artworkSet?.count ?? 0;

  const handleSelectRow = (idx: number, entryLabel?: string) => {
    setSelectedRow(idx);
    onPlayScroll();
    if (
      entryLabel === 'User Interface Settings' ||
      entryLabel === 'Color Schemes & Fonts'
    ) {
      setMode('theme-options');
    }
  };

  const handleExportThemeXml = () => {
    const xml = generateThemeXml({
      artworkCount,
      colorSchemeId,
      fontFamilyId,
      fontSize,
      aspectRatio,
    });
    downloadTextFile('theme.xml', xml, 'application/xml');
    setExportedXml(true);
    window.setTimeout(() => setExportedXml(false), 2400);
  };

  const colorIds = Object.keys(COLOR_SCHEMES) as ColorSchemeId[];
  const fontIds = Object.keys(FONT_PRESETS) as FontFamilyId[];
  const fontSizeIds = Object.keys(FONT_SIZE_SCALE) as FontSizeId[];
  const ratioIds = Object.keys(ASPECT_RATIOS) as AspectRatioId[];

  const themeOptionRows: Array<{
    id: string;
    label: string;
    value: string;
    onPrev: () => void;
    onNext: () => void;
  }> = [
    {
      id: 'color-scheme',
      label: 'Color Scheme',
      value: COLOR_SCHEMES[colorSchemeId].label,
      onPrev: () => {
        onChangeColorScheme(cycleOption(colorIds, colorSchemeId, -1));
        onPlayScroll();
      },
      onNext: () => {
        onChangeColorScheme(cycleOption(colorIds, colorSchemeId, 1));
        onPlayScroll();
      },
    },
    {
      id: 'fonts',
      label: 'Fonts',
      value: FONT_PRESETS[fontFamilyId].label,
      onPrev: () => {
        onChangeFontFamily(cycleOption(fontIds, fontFamilyId, -1));
        onPlayScroll();
      },
      onNext: () => {
        onChangeFontFamily(cycleOption(fontIds, fontFamilyId, 1));
        onPlayScroll();
      },
    },
    {
      id: 'font-size',
      label: 'Font Size',
      value: FONT_SIZE_SCALE[fontSize].label,
      onPrev: () => {
        onChangeFontSize(cycleOption(fontSizeIds, fontSize, -1));
        onPlayScroll();
      },
      onNext: () => {
        onChangeFontSize(cycleOption(fontSizeIds, fontSize, 1));
        onPlayScroll();
      },
    },
    {
      id: 'aspect-ratio',
      label: 'Aspect Ratio',
      value: aspectRatio,
      onPrev: () => {
        onChangeAspectRatio(cycleOption(ratioIds, aspectRatio, -1));
        onPlayScroll();
      },
      onNext: () => {
        onChangeAspectRatio(cycleOption(ratioIds, aspectRatio, 1));
        onPlayScroll();
      },
    },
    {
      id: 'network-icon',
      label: 'Network Icon',
      value: NETWORK_LABELS[networkStatus],
      onPrev: () => {
        onChangeNetworkStatus(cycleOption(NETWORK_ORDER, networkStatus, -1));
        onPlayScroll();
      },
      onNext: () => {
        onChangeNetworkStatus(cycleOption(NETWORK_ORDER, networkStatus, 1));
        onPlayScroll();
      },
    },
    {
      id: 'bluetooth',
      label: 'Bluetooth Icon',
      value: !showBluetooth ? 'Hidden' : bluetoothStatus === 'on' ? 'On' : 'Off',
      onPrev: () => {
        if (!showBluetooth) {
          onToggleBluetooth();
          onChangeBluetoothStatus('off');
        } else if (bluetoothStatus === 'off') {
          onChangeBluetoothStatus('on');
        } else {
          onToggleBluetooth();
        }
        onPlayScroll();
      },
      onNext: () => {
        if (!showBluetooth) {
          onToggleBluetooth();
          onChangeBluetoothStatus('on');
        } else if (bluetoothStatus === 'on') {
          onChangeBluetoothStatus('off');
        } else {
          onToggleBluetooth();
        }
        onPlayScroll();
      },
    },
    {
      id: 'clock',
      label: 'Show Clock',
      value: showClock ? 'On' : 'Off',
      onPrev: () => {
        onToggleClock();
        onPlayScroll();
      },
      onNext: () => {
        onToggleClock();
        onPlayScroll();
      },
    },
    {
      id: 'battery',
      label: 'Show Battery',
      value: showBattery ? 'On' : 'Off',
      onPrev: () => {
        onToggleBattery();
        onPlayScroll();
      },
      onNext: () => {
        onToggleBattery();
        onPlayScroll();
      },
    },
    {
      id: 'help',
      label: 'On-Screen Help',
      value: showHelp ? 'On' : 'Off',
      onPrev: () => {
        onToggleHelp();
        onPlayScroll();
      },
      onNext: () => {
        onToggleHelp();
        onPlayScroll();
      },
    },
  ];

  const headerTitle =
    mode === 'main-menu'
      ? 'MAIN MENU'
      : mode === 'theme-options'
        ? 'THEME OPTIONS'
        : formatSystemName(activeSystemId);

  const headerSubtitle =
    mode === 'main-menu'
      ? 'K-Book-Next-ES'
      : mode === 'theme-options'
        ? `K-Book-Next-ES • ${artworkCount} artes`
        : `142 ${language.gamesLabel}`;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full min-h-0 p-3 sm:p-5">
      {/* Sub-mode switcher */}
      <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
        {(
          [
            { id: 'theme-options', label: 'Theme Options' },
            { id: 'main-menu', label: 'Main Menu Layout' },
            { id: 'gamelist', label: 'Gamelist & Metadata' },
          ] as Array<{ id: MenuMode; label: string }>
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMode(tab.id)}
            className="px-3 py-1 rounded text-xs font-semibold uppercase tracking-wider cursor-pointer transition-colors"
            style={{
              backgroundColor: mode === tab.id ? scheme.selectionBg : 'rgba(255,255,255,0.08)',
              color: mode === tab.id ? scheme.selectionText : '#d4d4d8',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Viewport */}
      <div
        className="font-es-ui relative flex flex-col w-full overflow-hidden rounded-lg shadow-2xl"
        style={
          {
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
            '--es-display-font': fontPreset.displayFont,
            '--es-display-style': fontPreset.displayStyle,
            '--es-ui-font': fontPreset.uiFont,
          } as React.CSSProperties
        }
      >
        {/* Top bar */}
        <div
          className="flex items-center justify-between px-5 py-3"
          style={{ borderBottom: `1px solid ${scheme.panelBorder}` }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="font-es-logo tracking-wide truncate"
              style={{
                fontSize: `${Math.round(22 * fontScale * (fontPreset.displayScale ?? 1))}px`,
                letterSpacing: fontPreset.displayTracking,
              }}
            >
              {headerTitle}
            </span>
            <span
              className="text-[11px] font-semibold uppercase tracking-widest truncate"
              style={{ color: scheme.muted }}
            >
              {headerSubtitle}
            </span>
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

        {/* Body */}
        {mode === 'theme-options' && (
          <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-[1.08fr_0.92fr] overflow-hidden">
            {/* ES Theme Configuration rows */}
            <div className="min-h-0 overflow-y-auto p-3 space-y-1 abn-scroll">
              {themeOptionRows.map((row, idx) => {
                const isSelected = idx === optionRow;
                return (
                  <div
                    key={row.id}
                    onClick={() => setOptionRow(idx)}
                    className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded transition-colors cursor-pointer"
                    style={{
                      backgroundColor: isSelected ? scheme.selectionBg : 'transparent',
                      color: isSelected ? scheme.selectionText : scheme.text,
                    }}
                  >
                    <span
                      className="font-bold tracking-wide truncate"
                      style={{ fontSize: `${Math.round(13 * fontScale)}px` }}
                    >
                      {row.label}
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setOptionRow(idx);
                          row.onPrev();
                        }}
                        aria-label={`Previous ${row.label}`}
                        className="p-0.5 rounded hover:opacity-80 cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <span
                        className="min-w-[116px] text-center font-semibold truncate px-1"
                        style={{ fontSize: `${Math.round(12 * fontScale)}px` }}
                      >
                        {row.value}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setOptionRow(idx);
                          row.onNext();
                        }}
                        aria-label={`Next ${row.label}`}
                        className="p-0.5 rounded hover:opacity-80 cursor-pointer"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right panel: Unified theme artwork preview + theme.xml export */}
            <div
              className="hidden md:flex flex-col justify-between p-4 gap-3 overflow-hidden"
              style={{
                backgroundColor: scheme.surface,
                borderLeft: `1px solid ${scheme.panelBorder}`,
              }}
            >
              <div className="flex items-center justify-between shrink-0">
                <div>
                  <div
                    className="text-[10px] uppercase tracking-[0.2em]"
                    style={{ color: scheme.muted }}
                  >
                    K-Book-Next-ES
                  </div>
                  <div
                    className="font-bold"
                    style={{ fontSize: `${Math.round(15 * fontScale)}px` }}
                  >
                    {formatSystemName(activeSystemId)}
                  </div>
                </div>
                <span
                  className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded"
                  style={{
                    backgroundColor: 'rgba(16, 185, 129, 0.2)',
                    color: scheme.isLight ? '#065f46' : '#6ee7b7',
                  }}
                >
                  {artworkCount} artes exclusivas
                </span>
              </div>

              <div
                className="flex-1 min-h-0 flex items-center justify-center rounded-md p-2 overflow-hidden"
                style={{
                  backgroundColor: scheme.stripBackdrop,
                  border: `1px solid ${scheme.panelBorder}`,
                }}
              >
                {resolvedArt.url ? (
                  <img
                    src={resolvedArt.url}
                    alt={formatSystemName(activeSystemId)}
                    className="max-h-full max-w-full object-contain drop-shadow-2xl"
                  />
                ) : (
                  <span className="text-xs opacity-50">Sem arte gerada</span>
                )}
              </div>

              <div
                className="pt-3 flex items-center justify-between gap-2 shrink-0"
                style={{ borderTop: `1px solid ${scheme.panelBorder}` }}
              >
                <div className="text-[10px] leading-snug" style={{ color: scheme.muted }}>
                  Exporta <span className="font-mono">theme.xml</span> unificado usando apenas as{' '}
                  {artworkCount} artes geradas.
                </div>
                <button
                  type="button"
                  onClick={handleExportThemeXml}
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-[11px] font-bold uppercase tracking-wider cursor-pointer transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: scheme.selectionBg,
                    color: scheme.selectionText,
                  }}
                >
                  {exportedXml ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Salvo!
                    </>
                  ) : (
                    <>
                      <Download className="h-3.5 w-3.5" />
                      theme.xml
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {mode === 'main-menu' && (
          <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] overflow-hidden">
            {/* Scrollable ES Menu List */}
            <div className="min-h-0 overflow-y-auto p-3 abn-scroll">
              {ES_MENU_ENTRIES.map((entry, idx) => {
                const isSelected = idx === selectedRow;
                return (
                  <button
                    key={entry.iconName}
                    type="button"
                    onClick={() => handleSelectRow(idx, entry.label)}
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
                    <span className="ml-auto text-[10px] uppercase tracking-widest opacity-60 shrink-0">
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
                Active preset: <strong className="font-semibold">{fontPreset.label}</strong> (
                {fontPreset.description})
              </div>
            </div>
          </div>
        )}

        {mode === 'gamelist' && (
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
                  Demonstrates how K-Book-Next-ES pairs its unified system artwork with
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
            hints={
              mode === 'theme-options'
                ? [
                    { icon: 'help-dpad-updown.svg', label: 'Option' },
                    { icon: 'help-dpad-leftright.svg', label: 'Change Value' },
                    { icon: 'help-button-east.svg', label: 'Back' },
                  ]
                : [
                    { icon: 'help-dpad-updown.svg', label: 'Scroll' },
                    { icon: 'help-button-south.svg', label: 'OK' },
                    { icon: 'help-button-east.svg', label: 'Back' },
                  ]
            }
          />
        )}
      </div>
    </div>
  );
};
