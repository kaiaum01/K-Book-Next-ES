export interface ArtworkSetInfo {
  id: string;
  label: string;
  count: number;
  hasDefault: boolean;
  files: Record<string, string>;
}

export interface LanguageInfo {
  code: string;
  file: string;
  gameLabel: string;
  gamesLabel: string;
}

export interface ThemeAssetsPayload {
  artworkSets: ArtworkSetInfo[];
  systems: string[];
  languages: LanguageInfo[];
  images: {
    battery: string[];
    network: string[];
    help: string[];
    menu: string[];
    metadata: string[];
    other: string[];
  };
  fonts: string[];
  sounds: string[];
  totalArtworkFiles: number;
}

export type ColorSchemeId =
  | 'default'
  | 'light'
  | 'steamos'
  | 'snes'
  | 'famicom'
  | 'oled';

export type AspectRatioId = '16:9' | '16:10' | '4:3' | '3:2' | '1:1';

export type FontSizeId = 'small' | 'default' | 'large' | 'xlarge';

export type BatteryLevelId = '0' | '25' | '50' | '75' | '100' | 'charging';

export type NetworkStatusId = 'on' | 'wired' | 'off';

export type AppView = 'system' | 'menu' | 'gallery' | 'assets';

export interface ColorScheme {
  id: ColorSchemeId;
  label: string;
  isLight: boolean;
  bg: string;
  surface: string;
  panel: string;
  panelBorder: string;
  accent: string;
  accentSoft: string;
  text: string;
  muted: string;
  stripBackdrop: string;
  selectionBg: string;
  selectionText: string;
  swatch: string[];
}

export const COLOR_SCHEMES: Record<ColorSchemeId, ColorScheme> = {
  default: {
    id: 'default',
    label: 'Default',
    isLight: false,
    bg: '#161616',
    surface: '#1f1f1f',
    panel: '#242424',
    panelBorder: 'rgba(255, 255, 255, 0.1)',
    accent: '#e5e5e5',
    accentSoft: 'rgba(255, 255, 255, 0.12)',
    text: '#f5f5f5',
    muted: '#9e9e9e',
    stripBackdrop: '#101010',
    selectionBg: '#f5f5f5',
    selectionText: '#141414',
    swatch: ['#161616', '#242424', '#f5f5f5'],
  },
  light: {
    id: 'light',
    label: 'Light',
    isLight: true,
    bg: '#f2f0ec',
    surface: '#e8e4dd',
    panel: '#ffffff',
    panelBorder: 'rgba(24, 24, 27, 0.12)',
    accent: '#18181b',
    accentSoft: 'rgba(24, 24, 27, 0.08)',
    text: '#18181b',
    muted: '#5c5a55',
    stripBackdrop: '#dcd7ce',
    selectionBg: '#18181b',
    selectionText: '#f7f5f2',
    swatch: ['#f2f0ec', '#dcd7ce', '#18181b'],
  },
  steamos: {
    id: 'steamos',
    label: 'Steam OS',
    isLight: false,
    bg: '#0f141b',
    surface: '#16202c',
    panel: '#1d2938',
    panelBorder: 'rgba(102, 192, 244, 0.2)',
    accent: '#66c0f4',
    accentSoft: 'rgba(102, 192, 244, 0.16)',
    text: '#eaf3fb',
    muted: '#8ea3b8',
    stripBackdrop: '#0b0f14',
    selectionBg: '#1a9fff',
    selectionText: '#ffffff',
    swatch: ['#0f141b', '#1d2938', '#66c0f4'],
  },
  snes: {
    id: 'snes',
    label: 'SNES',
    isLight: true,
    bg: '#d9d8df',
    surface: '#cac8d4',
    panel: '#e9e8ee',
    panelBorder: 'rgba(79, 67, 174, 0.2)',
    accent: '#4f43ae',
    accentSoft: 'rgba(79, 67, 174, 0.14)',
    text: '#232030',
    muted: '#5a566b',
    stripBackdrop: '#b9b6c7',
    selectionBg: '#4f43ae',
    selectionText: '#ffffff',
    swatch: ['#d9d8df', '#8f89be', '#4f43ae'],
  },
  famicom: {
    id: 'famicom',
    label: 'Famicom',
    isLight: true,
    bg: '#ede5d2',
    surface: '#dfd4bc',
    panel: '#f6f0e3',
    panelBorder: 'rgba(140, 34, 48, 0.22)',
    accent: '#8c2230',
    accentSoft: 'rgba(140, 34, 48, 0.13)',
    text: '#2a1a1d',
    muted: '#695154',
    stripBackdrop: '#cbbd9f',
    selectionBg: '#8c2230',
    selectionText: '#f8f2e4',
    swatch: ['#ede5d2', '#b9934c', '#8c2230'],
  },
  oled: {
    id: 'oled',
    label: 'OLED',
    isLight: false,
    bg: '#000000',
    surface: '#090909',
    panel: '#101010',
    panelBorder: 'rgba(255, 255, 255, 0.12)',
    accent: '#ffffff',
    accentSoft: 'rgba(255, 255, 255, 0.14)',
    text: '#ffffff',
    muted: '#8c8c8c',
    stripBackdrop: '#000000',
    selectionBg: '#ffffff',
    selectionText: '#000000',
    swatch: ['#000000', '#161616', '#ffffff'],
  },
};

export const ASPECT_RATIOS: Record<
  AspectRatioId,
  { id: AspectRatioId; label: string; cssRatio: string; note: string }
> = {
  '16:9': { id: '16:9', label: '16:9', cssRatio: '16 / 9', note: 'HD TV / Handheld Wide' },
  '16:10': { id: '16:10', label: '16:10', cssRatio: '16 / 10', note: 'Steam Deck / Tall Wide' },
  '4:3': { id: '4:3', label: '4:3', cssRatio: '4 / 3', note: 'Classic Retro Handheld' },
  '3:2': { id: '3:2', label: '3:2', cssRatio: '3 / 2', note: 'GBA / Pocket Aspect' },
  '1:1': { id: '1:1', label: '1:1', cssRatio: '1 / 1', note: 'Square Handheld' },
};

export const FONT_SIZE_SCALE: Record<FontSizeId, { label: string; scale: number }> = {
  small: { label: 'Small', scale: 0.88 },
  default: { label: 'Default', scale: 1 },
  large: { label: 'Large', scale: 1.14 },
  xlarge: { label: 'Extra Large', scale: 1.26 },
};

export const LANGUAGE_DISPLAY_NAMES: Record<string, string> = {
  en: 'English',
  ar: 'العربية (Arabic)',
  ca: 'Català (Catalan)',
  de: 'Deutsch (German)',
  es: 'Español (Spanish)',
  eu: 'Euskara (Basque)',
  fr: 'Français (French)',
  gl: 'Galego (Galician)',
  he: 'עברית (Hebrew)',
  it: 'Italiano (Italian)',
  ja: '日本語 (Japanese)',
  nl: 'Nederlands (Dutch)',
  pl: 'Polski (Polish)',
  pt: 'Português (Portuguese)',
  ru: 'Русский (Russian)',
  sv: 'Svenska (Swedish)',
  zh: '中文 (Chinese)',
};

export const FEATURED_SYSTEMS: string[] = [
  'snes',
  'nes',
  'gba',
  'gb',
  'gbc',
  'n64',
  'gc',
  'psx',
  'ps2',
  'psp',
  'dreamcast',
  'genesis',
  'megadrive',
  'saturn',
  'arcade',
  'neogeo',
  'nds',
  'switch',
  'wii',
  'atarilynx',
  'pcengine',
  'tg16',
  'gamegear',
  'mastersystem',
  'auto-allgames',
  'auto-favorites',
  'auto-lastplayed',
  'completed',
];

const SYSTEM_LABELS: Record<string, string> = {
  '3do': '3DO Interactive',
  '3ds': 'Nintendo 3DS',
  amiga: 'Commodore Amiga',
  amstradcpc: 'Amstrad CPC',
  arcade: 'Arcade',
  atari2600: 'Atari 2600',
  atari5200: 'Atari 5200',
  atari7800: 'Atari 7800',
  atari800: 'Atari 800',
  atarijaguar: 'Atari Jaguar',
  atarilynx: 'Atari Lynx',
  atarist: 'Atari ST',
  atomiswave: 'Atomiswave',
  'auto-allgames': 'All Games',
  'auto-favorites': 'Favorites',
  'auto-lastplayed': 'Last Played',
  'auto-neverplayed': 'Never Played',
  'auto-action': 'Action',
  'auto-adventure': 'Adventure',
  'auto-beatemup': "Beat 'em Up",
  'auto-fight': 'Fighting',
  'auto-platform': 'Platformers',
  'auto-puzzle': 'Puzzle',
  'auto-racedriving': 'Racing',
  'auto-retroachievements': 'RetroAchievements',
  'auto-roleplayings': 'RPG',
  'auto-shootemup': "Shoot 'em Up",
  'auto-shooter': 'Shooter',
  'auto-sports': 'Sports',
  'auto-strategy': 'Strategy',
  c64: 'Commodore 64',
  colecovision: 'ColecoVision',
  completed: 'Completed',
  cps1: 'Capcom CPS-1',
  cps2: 'Capcom CPS-2',
  cps3: 'Capcom CPS-3',
  'custom-collections': 'Custom Collections',
  dreamcast: 'Sega Dreamcast',
  famicom: 'Famicom',
  fbneo: 'FinalBurn Neo',
  fds: 'Famicom Disk System',
  gameandwatch: 'Game & Watch',
  gamegear: 'Sega Game Gear',
  gb: 'Game Boy',
  gba: 'Game Boy Advance',
  gbc: 'Game Boy Color',
  gc: 'Nintendo GameCube',
  genesis: 'Sega Genesis',
  intellivision: 'Intellivision',
  mame: 'MAME',
  mastersystem: 'Master System',
  megacd: 'Sega Mega-CD',
  megadrive: 'Mega Drive',
  'megadrive-japan': 'Mega Drive (JP)',
  msx: 'MSX',
  msx2: 'MSX2',
  n64: 'Nintendo 64',
  n64dd: 'Nintendo 64DD',
  naomi: 'Sega NAOMI',
  nds: 'Nintendo DS',
  neogeo: 'SNK Neo Geo',
  neogeocd: 'Neo Geo CD',
  nes: 'NES',
  ngp: 'Neo Geo Pocket',
  ngpc: 'Neo Geo Pocket Color',
  'now-playing': 'Now Playing',
  pc: 'IBM PC',
  pcengine: 'PC Engine',
  'pce-cd': 'PC Engine CD',
  pcenginecd: 'PC Engine CD',
  'pico-8': 'PICO-8',
  pico8: 'PICO-8',
  ps2: 'PlayStation 2',
  ps3: 'PlayStation 3',
  ps4: 'PlayStation 4',
  psp: 'PlayStation Portable',
  psvita: 'PlayStation Vita',
  psx: 'PlayStation',
  saturn: 'Sega Saturn',
  scummvm: 'ScummVM',
  sega32x: 'Sega 32X',
  sega32xna: 'Sega 32X (NA)',
  segacd: 'Sega CD',
  sfc: 'Super Famicom',
  'sg-1000': 'Sega SG-1000',
  sgb: 'Super Game Boy',
  snes: 'Super Nintendo',
  snesna: 'SNES (NA)',
  switch: 'Nintendo Switch',
  tg16: 'TurboGrafx-16',
  'tg-cd': 'TurboGrafx-CD',
  vectrex: 'Vectrex',
  virtualboy: 'Virtual Boy',
  wii: 'Nintendo Wii',
  wiiu: 'Nintendo Wii U',
  wonderswan: 'WonderSwan',
  wonderswancolor: 'WonderSwan Color',
  x68000: 'Sharp X68000',
  xbox: 'Xbox',
  xbox360: 'Xbox 360',
  zxspectrum: 'ZX Spectrum',
};

export function formatSystemName(id: string): string {
  if (SYSTEM_LABELS[id]) return SYSTEM_LABELS[id];
  const cleaned = id.replace(/^auto-/, '').replace(/[-_]+/g, ' ');
  return cleaned
    .split(' ')
    .filter(Boolean)
    .map((part) => (part.length <= 3 ? part.toUpperCase() : part[0].toUpperCase() + part.slice(1)))
    .join(' ');
}

export function resolveArtworkUrl(
  set: ArtworkSetInfo | undefined,
  systemId: string,
): { url: string | null; isFallback: boolean } {
  if (!set) return { url: null, isFallback: false };
  if (set.files[systemId]) {
    return { url: set.files[systemId], isFallback: false };
  }
  if (set.files['_default']) {
    return { url: set.files['_default'], isFallback: true };
  }
  return { url: null, isFallback: false };
}

export interface PreviewMenuEntry {
  iconName: string;
  label: string;
  group: string;
  description: string;
}

export const ES_MENU_ENTRIES: PreviewMenuEntry[] = [
  {
    iconName: 'menu-icon-scraper.svg',
    label: 'Scraper',
    group: 'Library',
    description: 'Image Source = Screenshot · Box Source = Box 2D · Logo Source = Wheel',
  },
  {
    iconName: 'menu-icon-sound.svg',
    label: 'Sound Settings',
    group: 'System',
    description: 'Navigation audio feedback powered by _inc/sounds/scroll.wav',
  },
  {
    iconName: 'menu-icon-ui.svg',
    label: 'User Interface Settings',
    group: 'Theme Configuration',
    description: 'Aspect Ratio, System Artwork, Color Scheme, Fonts, Clock, Help & Battery',
  },
  {
    iconName: 'menu-icon-games.svg',
    label: 'Game Collection Settings',
    group: 'Library',
    description: 'Auto collections: All Games, Favorites, Last Played, Genres & Custom',
  },
  {
    iconName: 'menu-icon-controller.svg',
    label: 'Controller & Bluetooth',
    group: 'Hardware',
    description: 'Gamepad glyphs rendered from _inc/images/help-button-*.svg',
  },
  {
    iconName: 'menu-icon-network.svg',
    label: 'Network Settings',
    group: 'Hardware',
    description: 'Status icons: network-icon-on, network-icon-wired, network-icon-off',
  },
  {
    iconName: 'menu-icon-achievements.svg',
    label: 'RetroAchievements',
    group: 'Social',
    description: 'Tracks unlocked badges across supported classic cores',
  },
  {
    iconName: 'menu-icon-system.svg',
    label: 'System Settings',
    group: 'System',
    description: 'Distribution path selector for Batocera/Knulli, RockNIX & RetroBat',
  },
  {
    iconName: 'menu-icon-update.svg',
    label: 'Updates & Downloads',
    group: 'System',
    description: 'Theme package updates and custom asset overrides',
  },
  {
    iconName: 'menu-icon-advanced.svg',
    label: 'Advanced Settings',
    group: 'System',
    description: 'Low-level display and frontend configuration',
  },
  {
    iconName: 'menu-icon-kodi.svg',
    label: 'Kodi Media Center',
    group: 'Launch',
    description: 'Optional media center launcher entry',
  },
  {
    iconName: 'menu-icon-quit.svg',
    label: 'Quit',
    group: 'Power',
    description: 'Exit, restart, or shut down EmulationStation',
  },
];

export interface SampleMetadataField {
  icon: string;
  label: string;
  value: string;
}

export const SAMPLE_METADATA_FIELDS: SampleMetadataField[] = [
  { icon: 'metadata-icon-releasedate.svg', label: 'Released', value: '1994' },
  { icon: 'metadata-icon-developer.svg', label: 'Developer', value: 'Studio Preview' },
  { icon: 'metadata-icon-publisher.svg', label: 'Publisher', value: 'Art Book Next' },
  { icon: 'metadata-icon-genre.svg', label: 'Genre', value: 'Action / Platform' },
  { icon: 'metadata-icon-players.svg', label: 'Players', value: '1–2' },
  { icon: 'metadata-icon-playcount.svg', label: 'Played', value: '14×' },
  { icon: 'metadata-icon-gametime.svg', label: 'Time', value: '12h 40m' },
  { icon: 'metadata-icon-lastplayed.svg', label: 'Last', value: '2d ago' },
];
