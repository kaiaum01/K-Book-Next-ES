import React, { useState } from 'react';
import { Volume2, VolumeX, Download, Check } from 'lucide-react';
import {
  ASPECT_RATIOS,
  COLOR_SCHEMES,
  FONT_PRESETS,
  FONT_SIZE_SCALE,
  LANGUAGE_DISPLAY_NAMES,
} from '../types/theme';
import type {
  ArtworkSetInfo,
  AspectRatioId,
  BatteryLevelId,
  BluetoothStatusId,
  ColorSchemeId,
  FontFamilyId,
  FontSizeId,
  LanguageInfo,
  NetworkStatusId,
} from '../types/theme';
import { downloadTextFile, generateThemeXml } from '../utils/themeXml';

interface ConfigSidebarProps {
  artworkSets: ArtworkSetInfo[];
  artworkSetId: string;
  onChangeArtworkSet: (id: string) => void;
  fallbackArtworkSetId: string;
  onChangeFallbackArtworkSet: (id: string) => void;
  colorSchemeId: ColorSchemeId;
  onChangeColorScheme: (id: ColorSchemeId) => void;
  aspectRatio: AspectRatioId;
  onChangeAspectRatio: (id: AspectRatioId) => void;
  fontFamilyId: FontFamilyId;
  onChangeFontFamily: (id: FontFamilyId) => void;
  fontSize: FontSizeId;
  onChangeFontSize: (id: FontSizeId) => void;
  languages: LanguageInfo[];
  languageCode: string;
  onChangeLanguage: (code: string) => void;
  showClock: boolean;
  onToggleClock: () => void;
  showHelp: boolean;
  onToggleHelp: () => void;
  showBattery: boolean;
  onToggleBattery: () => void;
  batteryLevel: BatteryLevelId;
  onChangeBatteryLevel: (level: BatteryLevelId) => void;
  networkStatus: NetworkStatusId;
  onChangeNetworkStatus: (status: NetworkStatusId) => void;
  showBluetooth: boolean;
  onToggleBluetooth: () => void;
  bluetoothStatus: BluetoothStatusId;
  onChangeBluetoothStatus: (status: BluetoothStatusId) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

const BATTERY_LEVELS: BatteryLevelId[] = ['0', '25', '50', '75', '100', 'charging'];
const NETWORK_STATES: Array<{ id: NetworkStatusId; label: string }> = [
  { id: 'on', label: 'Wi-Fi' },
  { id: 'wifi-med', label: 'Med' },
  { id: 'wifi-low', label: 'Low' },
  { id: 'wired', label: 'Wired' },
  { id: 'hotspot', label: 'Hotspot' },
  { id: 'vpn', label: 'VPN' },
  { id: 'off', label: 'Off' },
];

export const ConfigSidebar: React.FC<ConfigSidebarProps> = ({
  artworkSets,
  artworkSetId,
  onChangeArtworkSet,
  fallbackArtworkSetId,
  onChangeFallbackArtworkSet,
  colorSchemeId,
  onChangeColorScheme,
  aspectRatio,
  onChangeAspectRatio,
  fontFamilyId,
  onChangeFontFamily,
  fontSize,
  onChangeFontSize,
  languages,
  languageCode,
  onChangeLanguage,
  showClock,
  onToggleClock,
  showHelp,
  onToggleHelp,
  showBattery,
  onToggleBattery,
  batteryLevel,
  onChangeBatteryLevel,
  networkStatus,
  onChangeNetworkStatus,
  showBluetooth,
  onToggleBluetooth,
  bluetoothStatus,
  onChangeBluetoothStatus,
  soundEnabled,
  onToggleSound,
}) => {
  const [exportedXml, setExportedXml] = useState(false);

  const handleExportXml = () => {
    const xml = generateThemeXml({
      artworkSets,
      selectedArtworkSetId: artworkSetId,
      fallbackArtworkSetId,
      colorSchemeId,
      fontFamilyId,
      fontSize,
      aspectRatio,
    });
    downloadTextFile('theme.xml', xml, 'application/xml');
    setExportedXml(true);
    window.setTimeout(() => setExportedXml(false), 2200);
  };

  return (
    <aside className="w-full lg:w-72 shrink-0 border-t lg:border-t-0 lg:border-l border-white/10 bg-zinc-950/90 overflow-y-auto abn-scroll p-4 space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-400">
          Theme Configuration
        </h2>
        <button
          type="button"
          onClick={onToggleSound}
          aria-label={soundEnabled ? 'Mute scroll sound' : 'Enable scroll sound'}
          title={soundEnabled ? 'Scroll sound on' : 'Scroll sound muted'}
          className="p-1.5 rounded bg-white/5 hover:bg-white/15 text-zinc-300 cursor-pointer"
        >
          {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
        </button>
      </div>

      {/* System Artwork */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
            System Artwork
          </label>
          <span className="text-[10px] font-mono text-zinc-500">
            {artworkSets.length} tipos
          </span>
        </div>
        <div className="grid grid-cols-1 gap-1.5">
          {artworkSets.map((set) => {
            const active = set.id === artworkSetId;
            const isCustom = set.id === 'artwork-custom';
            return (
              <button
                key={set.id}
                type="button"
                onClick={() => onChangeArtworkSet(set.id)}
                className="flex items-center justify-between gap-2 px-3 py-1.5 rounded text-xs font-medium transition-colors cursor-pointer"
                style={{
                  backgroundColor: active ? '#f5f5f5' : 'rgba(255,255,255,0.05)',
                  color: active ? '#111111' : '#d4d4d8',
                }}
              >
                <span className="flex items-center gap-1.5 min-w-0">
                  <span className="truncate">{set.label}</span>
                  <span
                    className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded shrink-0"
                    style={{
                      backgroundColor: isCustom
                        ? active
                          ? 'rgba(5, 150, 105, 0.18)'
                          : 'rgba(16, 185, 129, 0.2)'
                        : active
                          ? 'rgba(0, 0, 0, 0.1)'
                          : 'rgba(255, 255, 255, 0.08)',
                      color: isCustom
                        ? active
                          ? '#065f46'
                          : '#6ee7b7'
                        : active
                          ? '#3f3f46'
                          : '#a1a1aa',
                    }}
                  >
                    {isCustom ? 'Criadas' : 'Original'}
                  </span>
                </span>
                <span className="font-mono text-[10px] opacity-70 shrink-0">{set.count}</span>
              </button>
            );
          })}
        </div>

        {/* Fallback artwork selector for combining created + original sets */}
        <div className="pt-1.5 space-y-1">
          <label className="block text-[10px] uppercase tracking-wider text-zinc-500">
            Fallback p/ sistemas sem arte
          </label>
          <select
            value={fallbackArtworkSetId}
            onChange={(e) => onChangeFallbackArtworkSet(e.target.value)}
            className="w-full px-2.5 py-1.5 rounded text-xs bg-zinc-900 border border-white/10 text-zinc-100 outline-none"
          >
            <option value="none">Nenhum (deixar vazio)</option>
            {artworkSets
              .filter((set) => set.id !== artworkSetId)
              .map((set) => (
                <option key={set.id} value={set.id}>
                  {set.label} ({set.count})
                </option>
              ))}
          </select>
        </div>
      </div>

      {/* Color Scheme */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
            Color Scheme
          </label>
          <span className="text-[10px] font-mono text-zinc-500">
            {Object.keys(COLOR_SCHEMES).length} presets
          </span>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {(Object.keys(COLOR_SCHEMES) as ColorSchemeId[]).map((id) => {
            const preset = COLOR_SCHEMES[id];
            const active = id === colorSchemeId;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onChangeColorScheme(id)}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded text-xs font-medium border transition-colors cursor-pointer"
                style={{
                  backgroundColor: active ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.03)',
                  borderColor: active ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.08)',
                  color: active ? '#ffffff' : '#d4d4d8',
                }}
              >
                <span className="flex items-center -space-x-1 shrink-0">
                  {preset.swatch.map((hex) => (
                    <span
                      key={hex}
                      className="h-3 w-3 rounded-full border border-white/25"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </span>
                <span className="truncate">{preset.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Aspect Ratio */}
      <div className="space-y-1.5">
        <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
          Aspect Ratio
        </label>
        <div className="grid grid-cols-5 gap-1">
          {(Object.keys(ASPECT_RATIOS) as AspectRatioId[]).map((id) => {
            const active = id === aspectRatio;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onChangeAspectRatio(id)}
                title={ASPECT_RATIOS[id].note}
                className="py-1.5 rounded text-[11px] font-semibold cursor-pointer transition-colors"
                style={{
                  backgroundColor: active ? '#f5f5f5' : 'rgba(255,255,255,0.06)',
                  color: active ? '#111111' : '#d4d4d8',
                }}
              >
                {id}
              </button>
            );
          })}
        </div>
      </div>

      {/* Font Family */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
            Font Family
          </label>
          <span className="text-[10px] font-mono text-zinc-500">
            {Object.keys(FONT_PRESETS).length} presets
          </span>
        </div>
        <select
          value={fontFamilyId}
          onChange={(e) => onChangeFontFamily(e.target.value as FontFamilyId)}
          className="w-full px-2.5 py-1.5 rounded text-xs bg-zinc-900 border border-white/10 text-zinc-100 outline-none"
        >
          {(Object.keys(FONT_PRESETS) as FontFamilyId[]).map((id) => (
            <option key={id} value={id}>
              {FONT_PRESETS[id].label}
            </option>
          ))}
        </select>
        <div
          className="px-2.5 py-1.5 rounded bg-zinc-900/70 border border-white/5 text-sm truncate"
          style={{
            fontFamily: FONT_PRESETS[fontFamilyId].displayFont,
            fontStyle: FONT_PRESETS[fontFamilyId].displayStyle,
          }}
        >
          {FONT_PRESETS[fontFamilyId].description}
        </div>
      </div>

      {/* Font Size */}
      <div className="space-y-1.5">
        <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
          Font Size
        </label>
        <select
          value={fontSize}
          onChange={(e) => onChangeFontSize(e.target.value as FontSizeId)}
          className="w-full px-2.5 py-1.5 rounded text-xs bg-zinc-900 border border-white/10 text-zinc-100 outline-none"
        >
          {(Object.keys(FONT_SIZE_SCALE) as FontSizeId[]).map((id) => (
            <option key={id} value={id}>
              {FONT_SIZE_SCALE[id].label}
            </option>
          ))}
        </select>
      </div>

      {/* Language */}
      <div className="space-y-1.5">
        <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
          Language (_inc/lang)
        </label>
        <select
          value={languageCode}
          onChange={(e) => onChangeLanguage(e.target.value)}
          className="w-full px-2.5 py-1.5 rounded text-xs bg-zinc-900 border border-white/10 text-zinc-100 outline-none"
        >
          {languages.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {LANGUAGE_DISPLAY_NAMES[lang.code] ?? lang.code} — {lang.gamesLabel}
            </option>
          ))}
        </select>
      </div>

      {/* UI Toggles */}
      <div className="space-y-2 pt-2 border-t border-white/10">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
          UI Settings
        </div>

        <label className="flex items-center justify-between text-xs text-zinc-200 cursor-pointer">
          <span>Show Clock</span>
          <input
            type="checkbox"
            checked={showClock}
            onChange={onToggleClock}
            className="accent-white h-3.5 w-3.5"
          />
        </label>

        <label className="flex items-center justify-between text-xs text-zinc-200 cursor-pointer">
          <span>On-Screen Help</span>
          <input
            type="checkbox"
            checked={showHelp}
            onChange={onToggleHelp}
            className="accent-white h-3.5 w-3.5"
          />
        </label>

        <label className="flex items-center justify-between text-xs text-zinc-200 cursor-pointer">
          <span>Show Battery Status</span>
          <input
            type="checkbox"
            checked={showBattery}
            onChange={onToggleBattery}
            className="accent-white h-3.5 w-3.5"
          />
        </label>

        {showBattery && (
          <div className="grid grid-cols-3 gap-1 pt-1">
            {BATTERY_LEVELS.map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => onChangeBatteryLevel(level)}
                className="py-1 rounded text-[10px] font-mono uppercase cursor-pointer"
                style={{
                  backgroundColor: batteryLevel === level ? '#f5f5f5' : 'rgba(255,255,255,0.06)',
                  color: batteryLevel === level ? '#111111' : '#d4d4d8',
                }}
              >
                {level === 'charging' ? 'CHG' : `${level}%`}
              </button>
            ))}
          </div>
        )}

        <label className="flex items-center justify-between text-xs text-zinc-200 cursor-pointer pt-1">
          <span>Show Bluetooth Icon</span>
          <input
            type="checkbox"
            checked={showBluetooth}
            onChange={onToggleBluetooth}
            className="accent-white h-3.5 w-3.5"
          />
        </label>

        {showBluetooth && (
          <div className="grid grid-cols-2 gap-1">
            {(['on', 'off'] as BluetoothStatusId[]).map((state) => (
              <button
                key={state}
                type="button"
                onClick={() => onChangeBluetoothStatus(state)}
                className="flex items-center justify-center gap-1.5 py-1 rounded text-[10px] font-mono uppercase cursor-pointer"
                style={{
                  backgroundColor:
                    bluetoothStatus === state ? '#f5f5f5' : 'rgba(255,255,255,0.06)',
                  color: bluetoothStatus === state ? '#111111' : '#d4d4d8',
                }}
              >
                <img
                  src={
                    state === 'on'
                      ? '/_inc/images/network-icon-bluetooth.svg'
                      : '/_inc/images/network-icon-bluetooth-off.svg'
                  }
                  alt=""
                  className={`h-3 w-3 object-contain ${
                    bluetoothStatus === state ? 'icon-dark-tint' : ''
                  }`}
                />
                {state === 'on' ? 'BT On' : 'BT Off'}
              </button>
            ))}
          </div>
        )}

        <div className="pt-1 space-y-1">
          <div className="text-[10px] uppercase tracking-wider text-zinc-500">Network Icon</div>
          <div className="grid grid-cols-4 gap-1">
            {NETWORK_STATES.map((item) => {
              const active = networkStatus === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeNetworkStatus(item.id)}
                  title={item.label}
                  className="flex flex-col items-center justify-center gap-0.5 py-1.5 rounded text-[9px] font-mono uppercase cursor-pointer"
                  style={{
                    backgroundColor: active ? '#f5f5f5' : 'rgba(255,255,255,0.06)',
                    color: active ? '#111111' : '#d4d4d8',
                  }}
                >
                  <img
                    src={`/_inc/images/network-icon-${item.id}.svg`}
                    alt=""
                    className={`h-3.5 w-3.5 object-contain ${active ? 'icon-dark-tint' : ''}`}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Export theme.xml */}
      <div className="pt-2 border-t border-white/10">
        <button
          type="button"
          onClick={handleExportXml}
          className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-md bg-white text-zinc-950 text-xs font-bold uppercase tracking-wider hover:bg-zinc-200 transition-colors cursor-pointer"
        >
          {exportedXml ? (
            <>
              <Check className="h-3.5 w-3.5" />
              theme.xml baixado!
            </>
          ) : (
            <>
              <Download className="h-3.5 w-3.5" />
              Exportar theme.xml
            </>
          )}
        </button>
      </div>
    </aside>
  );
};
