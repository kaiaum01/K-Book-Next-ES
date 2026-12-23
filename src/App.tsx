import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Monitor, LayoutList, Grid3X3, FolderOpen, SlidersHorizontal, Sparkles } from 'lucide-react';
import {
  COLOR_SCHEMES,
  FEATURED_SYSTEMS,
  FONT_PRESETS,
  FONT_SIZE_SCALE,
} from './types/theme';
import type {
  AppView,
  AspectRatioId,
  BatteryLevelId,
  BluetoothStatusId,
  ColorSchemeId,
  FontFamilyId,
  FontSizeId,
  LanguageInfo,
  NetworkStatusId,
  ThemeAssetsPayload,
} from './types/theme';
import { SystemViewPreview } from './components/SystemViewPreview';
import { MenuViewPreview } from './components/MenuViewPreview';
import { ArtworkGallery } from './components/ArtworkGallery';
import { ArtworkStudio } from './components/ArtworkStudio';
import { AssetsInspector } from './components/AssetsInspector';
import { ConfigSidebar } from './components/ConfigSidebar';

const STORAGE_KEY = 'abn-theme-studio-prefs-v1';

interface SavedPrefs {
  colorSchemeId?: ColorSchemeId;
  aspectRatio?: AspectRatioId;
  fontFamilyId?: FontFamilyId;
  fontSize?: FontSizeId;
  languageCode?: string;
  showClock?: boolean;
  showHelp?: boolean;
  showBattery?: boolean;
  batteryLevel?: BatteryLevelId;
  networkStatus?: NetworkStatusId;
  showBluetooth?: boolean;
  bluetoothStatus?: BluetoothStatusId;
  soundEnabled?: boolean;
}

function loadPrefs(): SavedPrefs {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as SavedPrefs;
  } catch {
    return {};
  }
}

function formatClock(): string {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

const DEFAULT_LANGUAGE: LanguageInfo = {
  code: 'en',
  file: 'default_en.xml',
  gameLabel: 'Game',
  gamesLabel: 'Games',
};

const NAV_ITEMS: Array<{ id: AppView; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'system', label: 'System View', icon: Monitor },
  { id: 'studio', label: 'Artwork', icon: Sparkles },
  { id: 'menu', label: 'Menu & Metadata', icon: LayoutList },
  { id: 'gallery', label: 'Gallery', icon: Grid3X3 },
  { id: 'assets', label: 'Icons & Lang', icon: FolderOpen },
];

export const App: React.FC = () => {
  const initialPrefs = useMemo(() => loadPrefs(), []);

  const [assets, setAssets] = useState<ThemeAssetsPayload | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<AppView>('system');
  const [showSidebar, setShowSidebar] = useState(true);
  const [studioSystemId, setStudioSystemId] = useState<string>('snes');
  const [clockText, setClockText] = useState<string>(formatClock);
  const [colorSchemeId, setColorSchemeId] = useState<ColorSchemeId>(
    initialPrefs.colorSchemeId && initialPrefs.colorSchemeId in COLOR_SCHEMES
      ? initialPrefs.colorSchemeId
      : 'default',
  );
  const [aspectRatio, setAspectRatio] = useState<AspectRatioId>(
    initialPrefs.aspectRatio ?? '16:9',
  );
  const [fontFamilyId, setFontFamilyId] = useState<FontFamilyId>(
    initialPrefs.fontFamilyId && initialPrefs.fontFamilyId in FONT_PRESETS
      ? initialPrefs.fontFamilyId
      : 'artbook',
  );
  const [fontSize, setFontSize] = useState<FontSizeId>(initialPrefs.fontSize ?? 'default');
  const [languageCode, setLanguageCode] = useState<string>(initialPrefs.languageCode ?? 'en');
  const [showClock, setShowClock] = useState<boolean>(initialPrefs.showClock ?? true);
  const [showHelp, setShowHelp] = useState<boolean>(initialPrefs.showHelp ?? true);
  const [showBattery, setShowBattery] = useState<boolean>(initialPrefs.showBattery ?? true);
  const [batteryLevel, setBatteryLevel] = useState<BatteryLevelId>(
    initialPrefs.batteryLevel ?? '75',
  );
  const [networkStatus, setNetworkStatus] = useState<NetworkStatusId>(
    initialPrefs.networkStatus ?? 'on',
  );
  const [showBluetooth, setShowBluetooth] = useState<boolean>(
    initialPrefs.showBluetooth ?? true,
  );
  const [bluetoothStatus, setBluetoothStatus] = useState<BluetoothStatusId>(
    initialPrefs.bluetoothStatus ?? 'on',
  );
  const [soundEnabled, setSoundEnabled] = useState<boolean>(initialPrefs.soundEnabled ?? true);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio('/_inc/sounds/scroll.wav');
    audioRef.current.volume = 0.35;
    audioRef.current.preload = 'auto';
  }, []);

  const playScrollSound = useCallback(() => {
    if (!soundEnabled || !audioRef.current) return;
    try {
      audioRef.current.currentTime = 0;
      void audioRef.current.play();
    } catch {
      // Ignore browser autoplay restrictions
    }
  }, [soundEnabled]);

  useEffect(() => {
    const timer = window.setInterval(() => setClockText(formatClock()), 15_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/theme-assets')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<ThemeAssetsPayload>;
      })
      .then((data) => {
        if (cancelled) return;
        setAssets(data);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to load theme assets.');
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const prefs: SavedPrefs = {
      colorSchemeId,
      aspectRatio,
      fontFamilyId,
      fontSize,
      languageCode,
      showClock,
      showHelp,
      showBattery,
      batteryLevel,
      networkStatus,
      showBluetooth,
      bluetoothStatus,
      soundEnabled,
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage quota errors
    }
  }, [
    colorSchemeId,
    aspectRatio,
    fontFamilyId,
    fontSize,
    languageCode,
    showClock,
    showHelp,
    showBattery,
    batteryLevel,
    networkStatus,
    showBluetooth,
    bluetoothStatus,
    soundEnabled,
  ]);

  const activeArtworkSet = useMemo(() => {
    if (!assets) return undefined;
    return (
      assets.artworkSets.find((s) => s.id === 'artwork-custom') ??
      assets.artworkSets[0]
    );
  }, [assets]);

  const carouselSystems = useMemo(() => {
    if (!assets) return FEATURED_SYSTEMS;
    const allSet = new Set(assets.systems);
    const featured = FEATURED_SYSTEMS.filter((id) => allSet.has(id));
    const remaining = assets.systems.filter((id) => !featured.includes(id));
    return [...featured, ...remaining];
  }, [assets]);

  const activeLanguage = useMemo(() => {
    if (!assets) return DEFAULT_LANGUAGE;
    return (
      assets.languages.find((l) => l.code === languageCode) ??
      assets.languages[0] ??
      DEFAULT_LANGUAGE
    );
  }, [assets, languageCode]);

  const activeScheme = COLOR_SCHEMES[colorSchemeId];
  const activeFontPreset = FONT_PRESETS[fontFamilyId];
  const fontScale = FONT_SIZE_SCALE[fontSize].scale;
  const activeSystemId = carouselSystems[activeIndex] ?? carouselSystems[0] ?? 'snes';

  const handleSelectIndex = useCallback(
    (nextIdx: number) => {
      setActiveIndex(nextIdx);
      playScrollSound();
    },
    [playScrollSound],
  );

  const handlePreviewInCarousel = useCallback(
    (systemId: string) => {
      const idx = carouselSystems.indexOf(systemId);
      if (idx !== -1) {
        setActiveIndex(idx);
      }
      setActiveView('system');
      playScrollSound();
    },
    [carouselSystems, playScrollSound],
  );

  const handleOpenStudioForSystem = useCallback((systemId: string) => {
    setStudioSystemId(systemId);
    setActiveView('studio');
  }, []);

  const handleAssetsUpdated = useCallback(
    (nextAssets: ThemeAssetsPayload, savedSystemId?: string) => {
      const version = Date.now();
      const customSet = nextAssets.artworkSets.find((s) => s.id === 'artwork-custom');
      if (customSet) {
        const versionedFiles: Record<string, string> = {};
        for (const [key, value] of Object.entries(customSet.files)) {
          versionedFiles[key] = value.includes('?') ? value : `${value}?v=${version}`;
        }
        customSet.files = versionedFiles;
      }
      setAssets(nextAssets);
      if (savedSystemId && customSet) {
        const idx = carouselSystems.indexOf(savedSystemId);
        if (idx !== -1) setActiveIndex(idx);
      }
    },
    [carouselSystems],
  );

  useEffect(() => {
    if (activeView !== 'system') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) {
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleSelectIndex((activeIndex + 1) % carouselSystems.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleSelectIndex((activeIndex - 1 + carouselSystems.length) % carouselSystems.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeView, activeIndex, carouselSystems.length, handleSelectIndex]);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-950 text-zinc-100 p-6">
        <div className="max-w-md text-center space-y-2">
          <h1 className="font-es-logo text-3xl">K-Book-Next-ES</h1>
          <p className="text-sm text-zinc-400">Failed to load repository assets: {error}</p>
        </div>
      </div>
    );
  }

  if (!assets) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-950 text-zinc-200">
        <div className="text-center space-y-2">
          <div className="font-es-logo text-4xl tracking-wide">K-Book-Next-ES</div>
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
            Scanning _inc theme assets...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-[#111111] text-zinc-100 overflow-hidden">
      {/* Top Header */}
      <header className="shrink-0 flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 border-b border-white/10 bg-zinc-950">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-es-logo text-xl tracking-wide text-white whitespace-nowrap">
            K-Book-Next-ES
          </span>
          <span className="hidden sm:inline text-[11px] font-mono text-zinc-500 truncate">
            {assets.totalArtworkFiles} artes · {assets.languages.length} locales
          </span>
        </div>

        <nav className="flex items-center gap-1" aria-label="Primary views">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = activeView === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveView(id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                style={{
                  backgroundColor: active ? '#f5f5f5' : 'transparent',
                  color: active ? '#111111' : '#a1a1aa',
                }}
              >
                <Icon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{label}</span>
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setShowSidebar((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs font-medium bg-white/5 hover:bg-white/10 text-zinc-200 cursor-pointer"
          aria-pressed={showSidebar}
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          <span className="hidden md:inline">Config</span>
        </button>
      </header>

      {/* Main Content + Optional Config Sidebar */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden">
        <main className="flex-1 min-h-0 min-w-0 overflow-hidden bg-[#121212]">
          {activeView === 'system' && (
            <SystemViewPreview
              scheme={activeScheme}
              aspectRatio={aspectRatio}
              artworkSet={activeArtworkSet}
              carouselSystems={carouselSystems}
              activeIndex={activeIndex}
              onSelectIndex={handleSelectIndex}
              onOpenMenu={() => setActiveView('menu')}
              onOpenStudio={handleOpenStudioForSystem}
              language={activeLanguage}
              fontPreset={activeFontPreset}
              fontScale={fontScale}
              showClock={showClock}
              clockText={clockText}
              showHelp={showHelp}
              showBattery={showBattery}
              batteryLevel={batteryLevel}
              networkStatus={networkStatus}
              showBluetooth={showBluetooth}
              bluetoothStatus={bluetoothStatus}
            />
          )}

          {activeView === 'studio' && (
            <ArtworkStudio
              assets={assets}
              initialSystemId={studioSystemId}
              scheme={activeScheme}
              onAssetsUpdated={handleAssetsUpdated}
              onViewInCarousel={handlePreviewInCarousel}
            />
          )}

          {activeView === 'menu' && (
            <MenuViewPreview
              scheme={activeScheme}
              colorSchemeId={colorSchemeId}
              onChangeColorScheme={setColorSchemeId}
              aspectRatio={aspectRatio}
              onChangeAspectRatio={setAspectRatio}
              artworkSet={activeArtworkSet}
              activeSystemId={activeSystemId}
              language={activeLanguage}
              fontPreset={activeFontPreset}
              fontFamilyId={fontFamilyId}
              onChangeFontFamily={setFontFamilyId}
              fontSize={fontSize}
              onChangeFontSize={setFontSize}
              fontScale={fontScale}
              showClock={showClock}
              onToggleClock={() => setShowClock((v) => !v)}
              clockText={clockText}
              showHelp={showHelp}
              onToggleHelp={() => setShowHelp((v) => !v)}
              showBattery={showBattery}
              onToggleBattery={() => setShowBattery((v) => !v)}
              batteryLevel={batteryLevel}
              networkStatus={networkStatus}
              onChangeNetworkStatus={setNetworkStatus}
              showBluetooth={showBluetooth}
              onToggleBluetooth={() => setShowBluetooth((v) => !v)}
              bluetoothStatus={bluetoothStatus}
              onChangeBluetoothStatus={setBluetoothStatus}
              onPlayScroll={playScrollSound}
            />
          )}

          {activeView === 'gallery' && (
            <ArtworkGallery
              artworkSet={activeArtworkSet}
              onPreviewInCarousel={handlePreviewInCarousel}
              onRemakeSystem={handleOpenStudioForSystem}
              scheme={activeScheme}
            />
          )}

          {activeView === 'assets' && (
            <AssetsInspector
              assets={assets}
              activeLangCode={languageCode}
              onSelectLanguage={setLanguageCode}
              activeFontFamily={fontFamilyId}
              onSelectFontFamily={setFontFamilyId}
              activeColorScheme={colorSchemeId}
              onSelectColorScheme={setColorSchemeId}
              onPlayScroll={playScrollSound}
            />
          )}
        </main>

        {showSidebar && activeView !== 'studio' && (
          <ConfigSidebar
            artworkSet={activeArtworkSet}
            colorSchemeId={colorSchemeId}
            onChangeColorScheme={setColorSchemeId}
            aspectRatio={aspectRatio}
            onChangeAspectRatio={setAspectRatio}
            fontFamilyId={fontFamilyId}
            onChangeFontFamily={setFontFamilyId}
            fontSize={fontSize}
            onChangeFontSize={setFontSize}
            languages={assets.languages}
            languageCode={languageCode}
            onChangeLanguage={setLanguageCode}
            showClock={showClock}
            onToggleClock={() => setShowClock((v) => !v)}
            showHelp={showHelp}
            onToggleHelp={() => setShowHelp((v) => !v)}
            showBattery={showBattery}
            onToggleBattery={() => setShowBattery((v) => !v)}
            batteryLevel={batteryLevel}
            onChangeBatteryLevel={setBatteryLevel}
            networkStatus={networkStatus}
            onChangeNetworkStatus={setNetworkStatus}
            showBluetooth={showBluetooth}
            onToggleBluetooth={() => setShowBluetooth((v) => !v)}
            bluetoothStatus={bluetoothStatus}
            onChangeBluetoothStatus={setBluetoothStatus}
            soundEnabled={soundEnabled}
            onToggleSound={() => setSoundEnabled((v) => !v)}
          />
        )}
      </div>
    </div>
  );
};

export default App;
