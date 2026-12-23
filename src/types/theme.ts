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
  | 'oled'
  | 'gameboy'
  | 'cyberpunk'
  | 'crt'
  | 'dreamcast'
  | 'ps2'
  | 'nord'
  | 'dracula'
  | 'sunset';

export type AspectRatioId = '16:9' | '16:10' | '4:3' | '3:2' | '1:1';

export type FontSizeId = 'small' | 'default' | 'large' | 'xlarge';

export type FontFamilyId =
  | 'artbook'
  | 'arcade'
  | 'editorial'
  | 'cyber'
  | 'clean'
  | 'poster'
  | 'mono'
  | 'handheld';

export interface FontPreset {
  id: FontFamilyId;
  label: string;
  description: string;
  displayFont: string;
  displayStyle: 'normal' | 'italic';
  displayTracking?: string;
  uiFont: string;
  displayScale?: number;
}

export type BatteryLevelId = '0' | '25' | '50' | '75' | '100' | 'charging';

export type NetworkStatusId =
  | 'on'
  | 'wifi-med'
  | 'wifi-low'
  | 'wired'
  | 'hotspot'
  | 'vpn'
  | 'off';

export type BluetoothStatusId = 'on' | 'off';

export type AppView = 'system' | 'menu' | 'gallery' | 'studio' | 'assets';

export const ART_STRIP_MASK = {
  width: 454,
  height: 1080,
  topLeft: 113,
  topRight: 453,
  bottomRight: 341,
  bottomLeft: 1,
  stripWidth: 340,
  cssClipPath: 'polygon(24.89% 0%, 99.78% 0%, 75.11% 100%, 0.22% 100%)',
} as const;

export interface StarterRemake {
  systemId: string;
  label: string;
  url: string;
  accent: string;
}

export const STARTER_REMAKES: StarterRemake[] = [
  {
    systemId: 'snes',
    label: 'Super Nintendo',
    url: '/starter-art/console_snes_1798038638978.jpg',
    accent: '#8b7ae0',
  },
  {
    systemId: 'nes',
    label: 'NES',
    url: '/starter-art/console_nes_1798038639842.jpg',
    accent: '#d64545',
  },
  {
    systemId: 'psx',
    label: 'PlayStation',
    url: '/starter-art/console_psx_1798038641396.jpg',
    accent: '#4ea8de',
  },
  {
    systemId: 'n64',
    label: 'Nintendo 64',
    url: '/starter-art/console_n64_1798038640338.jpg',
    accent: '#38a169',
  },
  {
    systemId: 'gba',
    label: 'Game Boy Advance',
    url: '/starter-art/console_gba_1798038640212.jpg',
    accent: '#7c6ae6',
  },
  {
    systemId: 'dreamcast',
    label: 'Sega Dreamcast',
    url: '/starter-art/console_dreamcast_1798038641273.jpg',
    accent: '#f07c36',
  },
  {
    systemId: 'ps2',
    label: 'PlayStation 2',
    url: '/starter-art/console_ps2_1798038877810.jpg',
    accent: '#3b82f6',
  },
  {
    systemId: 'genesis',
    label: 'Sega Genesis',
    url: '/starter-art/console_genesis_1798038876870.jpg',
    accent: '#d4af37',
  },
  {
    systemId: 'gb',
    label: 'Game Boy',
    url: '/starter-art/console_gb_1798038876493.jpg',
    accent: '#c08446',
  },
  {
    systemId: 'gc',
    label: 'Nintendo GameCube',
    url: '/starter-art/console_gc_1798038876980.jpg',
    accent: '#7e57c2',
  },
  {
    systemId: 'saturn',
    label: 'Sega Saturn',
    url: '/starter-art/console_saturn_1798038877312.jpg',
    accent: '#38bdf8',
  },
  {
    systemId: 'psp',
    label: 'PlayStation Portable',
    url: '/starter-art/console_psp_1798038877894.jpg',
    accent: '#60a5fa',
  },
  {
    systemId: 'famicom',
    label: 'Famicom',
    url: '/starter-art/console_famicom_1798039089323.jpg',
    accent: '#9f2a39',
  },
  {
    systemId: 'fds',
    label: 'Famicom Disk System',
    url: '/starter-art/console_fds_1798039090485.jpg',
    accent: '#eab308',
  },
  {
    systemId: 'sfc',
    label: 'Super Famicom',
    url: '/starter-art/console_sfc_1798039090279.jpg',
    accent: '#ef4444',
  },
  {
    systemId: 'mastersystem',
    label: 'Master System',
    url: '/starter-art/console_mastersystem_1798039090876.jpg',
    accent: '#dc2626',
  },
  {
    systemId: 'megadrive',
    label: 'Mega Drive',
    url: '/starter-art/console_megadrive_1798039090423.jpg',
    accent: '#a855f7',
  },
  {
    systemId: 'segacd',
    label: 'Sega CD',
    url: '/starter-art/console_segacd_1798039091878.jpg',
    accent: '#10b981',
  },
  {
    systemId: 'sega32x',
    label: 'Sega 32X',
    url: '/starter-art/console_sega32x_1798039169380.jpg',
    accent: '#ef4444',
  },
  {
    systemId: 'sg-1000',
    label: 'Sega SG-1000',
    url: '/starter-art/console_sg1000_1798039167860.jpg',
    accent: '#dc2626',
  },
  {
    systemId: 'atari2600',
    label: 'Atari 2600',
    url: '/starter-art/console_atari2600_1798039169207.jpg',
    accent: '#f97316',
  },
  {
    systemId: 'atari5200',
    label: 'Atari 5200',
    url: '/starter-art/console_atari5200_1798039170061.jpg',
    accent: '#94a3b8',
  },
  {
    systemId: 'atari7800',
    label: 'Atari 7800',
    url: '/starter-art/console_atari7800_1798039169964.jpg',
    accent: '#38bdf8',
  },
  {
    systemId: 'neogeo',
    label: 'SNK Neo Geo',
    url: '/starter-art/console_neogeo_1798039170246.jpg',
    accent: '#eab308',
  },
  {
    systemId: 'neogeocd',
    label: 'Neo Geo CD',
    url: '/starter-art/console_neogeocd_1798039232886.jpg',
    accent: '#d4af37',
  },
  {
    systemId: 'pcengine',
    label: 'PC Engine',
    url: '/starter-art/console_pcengine_1798039232847.jpg',
    accent: '#f43f5e',
  },
  {
    systemId: 'pce-cd',
    label: 'PC Engine CD',
    url: '/starter-art/console_pcecd_1798039234805.jpg',
    accent: '#34d399',
  },
  {
    systemId: 'tg16',
    label: 'TurboGrafx-16',
    url: '/starter-art/console_tg16_1798039235120.jpg',
    accent: '#f97316',
  },
  {
    systemId: 'tg-cd',
    label: 'TurboGrafx-CD',
    url: '/starter-art/console_tgcd_1798039234287.jpg',
    accent: '#fb923c',
  },
  {
    systemId: 'intellivision',
    label: 'Intellivision',
    url: '/starter-art/console_intellivision_1798039234562.jpg',
    accent: '#d97706',
  },
  {
    systemId: 'amigacd32',
    label: 'Amiga CD32',
    url: '/starter-art/console_amigacd32_1798039302167.jpg',
    accent: '#22d3ee',
  },
  {
    systemId: 'gbc',
    label: 'Game Boy Color',
    url: '/starter-art/console_gbc_1798039302656.jpg',
    accent: '#a855f7',
  },
  {
    systemId: 'nds',
    label: 'Nintendo DS',
    url: '/starter-art/console_nds_1798039303203.jpg',
    accent: '#38bdf8',
  },
  {
    systemId: 'gamegear',
    label: 'Sega Game Gear',
    url: '/starter-art/console_gamegear_1798039303534.jpg',
    accent: '#ec4899',
  },
  {
    systemId: 'atarilynx',
    label: 'Atari Lynx',
    url: '/starter-art/console_atarilynx_1798039303977.jpg',
    accent: '#f59e0b',
  },
  {
    systemId: 'ngp',
    label: 'Neo Geo Pocket',
    url: '/starter-art/console_ngp_1798039304670.jpg',
    accent: '#60a5fa',
  },
  {
    systemId: 'ngpc',
    label: 'Neo Geo Pocket Color',
    url: '/starter-art/console_ngpc_1798039466245.jpg',
    accent: '#38bdf8',
  },
  {
    systemId: 'wonderswan',
    label: 'WonderSwan',
    url: '/starter-art/console_wonderswan_1798039468732.jpg',
    accent: '#eab308',
  },
  {
    systemId: 'wonderswancolor',
    label: 'WonderSwan Color',
    url: '/starter-art/console_wonderswancolor_1798039468793.jpg',
    accent: '#2dd4bf',
  },
  {
    systemId: 'arcade',
    label: 'Arcade',
    url: '/starter-art/console_arcade_1798039470467.jpg',
    accent: '#e879f9',
  },
  {
    systemId: 'mame',
    label: 'MAME 2003',
    url: '/starter-art/console_mame_1798039471272.jpg',
    accent: '#f59e0b',
  },
  {
    systemId: 'cps1',
    label: 'Capcom CPS-1',
    url: '/starter-art/console_cps1_1798039469754.jpg',
    accent: '#10b981',
  },
  {
    systemId: 'mame2010',
    label: 'MAME 2010',
    url: '/starter-art/console_mame2010_1798039557346.jpg',
    accent: '#ef4444',
  },
  {
    systemId: 'cps2',
    label: 'Capcom CPS-2',
    url: '/starter-art/console_cps2_1798039557934.jpg',
    accent: '#3b82f6',
  },
  {
    systemId: 'cps3',
    label: 'Capcom CPS-3',
    url: '/starter-art/console_cps3_1798039559142.jpg',
    accent: '#06b6d4',
  },
  {
    systemId: 'atomiswave',
    label: 'Atomiswave',
    url: '/starter-art/console_atomiswave_1798039558414.jpg',
    accent: '#f97316',
  },
  {
    systemId: 'amiga',
    label: 'Commodore Amiga',
    url: '/starter-art/console_amiga_1798039558761.jpg',
    accent: '#60a5fa',
  },
  {
    systemId: 'amstradcpc',
    label: 'Amstrad CPC',
    url: '/starter-art/console_amstradcpc_1798039558909.jpg',
    accent: '#22c55e',
  },
  {
    systemId: 'apple2',
    label: 'Apple II',
    url: '/starter-art/console_apple2_1798039644721.jpg',
    accent: '#22c55e',
  },
  {
    systemId: 'atari800',
    label: 'Atari 800',
    url: '/starter-art/console_atari800_1798039644753.jpg',
    accent: '#f59e0b',
  },
  {
    systemId: 'atarist',
    label: 'Atari ST',
    url: '/starter-art/console_atarist_1798039647658.jpg',
    accent: '#94a3b8',
  },
  {
    systemId: 'bbcmicro',
    label: 'BBC Micro',
    url: '/starter-art/console_bbcmicro_1798039647523.jpg',
    accent: '#dc2626',
  },
  {
    systemId: 'c64',
    label: 'Commodore 64',
    url: '/starter-art/console_c64_1798039648088.jpg',
    accent: '#d97706',
  },
  {
    systemId: 'msx',
    label: 'MSX',
    url: '/starter-art/console_msx_1798039646705.jpg',
    accent: '#ef4444',
  },
  {
    systemId: 'msx2',
    label: 'MSX2',
    url: '/starter-art/console_msx2_1798039792528.jpg',
    accent: '#dc2626',
  },
  {
    systemId: 'zxspectrum',
    label: 'ZX Spectrum',
    url: '/starter-art/console_zxspectrum_1798039792525.jpg',
    accent: '#facc15',
  },
  {
    systemId: 'ports',
    label: 'Ports',
    url: '/starter-art/console_ports_1798039793514.jpg',
    accent: '#38bdf8',
  },
  {
    systemId: 'pico8',
    label: 'PICO-8',
    url: '/starter-art/console_pico8_1798039793652.jpg',
    accent: '#f472b6',
  },
  {
    systemId: 'doom',
    label: 'Doom',
    url: '/starter-art/console_doom_1798039796214.jpg',
    accent: '#f97316',
  },
  {
    systemId: 'scummvm',
    label: 'ScummVM',
    url: '/starter-art/console_scummvm_1798039794911.jpg',
    accent: '#10b981',
  },
  {
    systemId: 'kodi',
    label: 'Kodi',
    url: '/starter-art/logo_kodi_v2_1798043752147.jpg',
    accent: '#38bdf8',
  },
  {
    systemId: '3ds',
    label: 'Nintendo 3DS',
    url: '/starter-art/console_3ds_v2_1798039986510.jpg',
    accent: '#14b8a6',
  },
  {
    systemId: 'colecovision',
    label: 'ColecoVision',
    url: '/starter-art/console_colecovision_1798043505330.jpg',
    accent: '#f97316',
  },
  {
    systemId: 'vic20',
    label: 'Commodore VIC-20',
    url: '/starter-art/console_vic20_1798043504330.jpg',
    accent: '#d97706',
  },
  {
    systemId: 'snes-hacks',
    label: 'SNES Hacks',
    url: '/starter-art/console_snes_hacks_1798043507702.jpg',
    accent: '#a855f7',
  },
  {
    systemId: 'channelf',
    label: 'Fairchild Channel F',
    url: '/starter-art/console_channelf_1798043506338.jpg',
    accent: '#eab308',
  },
  {
    systemId: 'retroarch',
    label: 'RetroArch',
    url: '/starter-art/logo_retroarch_v2_1798043750732.jpg',
    accent: '#e2e8f0',
  },
  {
    systemId: 'supergrafx',
    label: 'SuperGrafx',
    url: '/starter-art/console_supergrafx_1798043507716.jpg',
    accent: '#38bdf8',
  },
  {
    systemId: 'virtualboy',
    label: 'Virtual Boy',
    url: '/starter-art/console_virtualboy_1798043605912.jpg',
    accent: '#dc2626',
  },
  {
    systemId: 'n64dd',
    label: 'Nintendo 64DD',
    url: '/starter-art/console_n64dd_1798043606077.jpg',
    accent: '#2563eb',
  },
  {
    systemId: 'supervision',
    label: 'Watara Supervision',
    url: '/starter-art/console_supervision_1798043606936.jpg',
    accent: '#84cc16',
  },
  {
    systemId: 'megaduck',
    label: 'Mega Duck',
    url: '/starter-art/console_megaduck_1798043608201.jpg',
    accent: '#f97316',
  },
  {
    systemId: 'auto-allgames',
    label: 'All Games',
    url: '/starter-art/console_allgames_1798043607665.jpg',
    accent: '#a855f7',
  },
  {
    systemId: 'auto-favorites',
    label: 'Favorites',
    url: '/starter-art/console_favorites_1798043609416.jpg',
    accent: '#facc15',
  },
  {
    systemId: 'gx4000',
    label: 'Amstrad GX4000',
    url: '/starter-art/console_gx4000_1798043680690.jpg',
    accent: '#ef4444',
  },
];

export const STARTER_REMAKE_MAP: Record<string, StarterRemake> = Object.fromEntries(
  STARTER_REMAKES.map((item) => [item.systemId, item]),
);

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
  gameboy: {
    id: 'gameboy',
    label: 'Game Boy',
    isLight: true,
    bg: '#c4cfa1',
    surface: '#b4c28e',
    panel: '#d3dcba',
    panelBorder: 'rgba(44, 58, 32, 0.25)',
    accent: '#2c3a20',
    accentSoft: 'rgba(44, 58, 32, 0.14)',
    text: '#1f2b17',
    muted: '#4d5e3d',
    stripBackdrop: '#9eab79',
    selectionBg: '#2c3a20',
    selectionText: '#d9e3bd',
    swatch: ['#c4cfa1', '#8b9b68', '#2c3a20'],
  },
  cyberpunk: {
    id: 'cyberpunk',
    label: 'Night City',
    isLight: false,
    bg: '#0e0b16',
    surface: '#161024',
    panel: '#1e1532',
    panelBorder: 'rgba(255, 46, 151, 0.28)',
    accent: '#00f0ff',
    accentSoft: 'rgba(0, 240, 255, 0.14)',
    text: '#f8eefc',
    muted: '#a493ba',
    stripBackdrop: '#09060f',
    selectionBg: '#ff2e97',
    selectionText: '#ffffff',
    swatch: ['#0e0b16', '#ff2e97', '#00f0ff'],
  },
  crt: {
    id: 'crt',
    label: 'CRT Amber',
    isLight: false,
    bg: '#120d08',
    surface: '#1c140b',
    panel: '#261b0e',
    panelBorder: 'rgba(255, 176, 0, 0.25)',
    accent: '#ffb000',
    accentSoft: 'rgba(255, 176, 0, 0.14)',
    text: '#ffe4a8',
    muted: '#b58d46',
    stripBackdrop: '#0b0804',
    selectionBg: '#ffb000',
    selectionText: '#140d04',
    swatch: ['#120d08', '#8c5600', '#ffb000'],
  },
  dreamcast: {
    id: 'dreamcast',
    label: 'Dreamcast',
    isLight: true,
    bg: '#f2f4f7',
    surface: '#e5e9ef',
    panel: '#ffffff',
    panelBorder: 'rgba(249, 115, 22, 0.22)',
    accent: '#ea580c',
    accentSoft: 'rgba(249, 115, 22, 0.12)',
    text: '#1c2430',
    muted: '#5d6b7d',
    stripBackdrop: '#d9dfe8',
    selectionBg: '#ea580c',
    selectionText: '#ffffff',
    swatch: ['#f2f4f7', '#9aa6b5', '#ea580c'],
  },
  ps2: {
    id: 'ps2',
    label: 'PS2 Midnight',
    isLight: false,
    bg: '#070b18',
    surface: '#0e1630',
    panel: '#142045',
    panelBorder: 'rgba(59, 130, 246, 0.28)',
    accent: '#60a5fa',
    accentSoft: 'rgba(59, 130, 246, 0.16)',
    text: '#e6efff',
    muted: '#7d97c7',
    stripBackdrop: '#040711',
    selectionBg: '#2563eb',
    selectionText: '#ffffff',
    swatch: ['#070b18', '#1d4ed8', '#60a5fa'],
  },
  nord: {
    id: 'nord',
    label: 'Nord Frost',
    isLight: false,
    bg: '#2e3440',
    surface: '#3b4252',
    panel: '#434c5e',
    panelBorder: 'rgba(136, 192, 208, 0.22)',
    accent: '#88c0d0',
    accentSoft: 'rgba(136, 192, 208, 0.15)',
    text: '#eceff4',
    muted: '#aeb7c7',
    stripBackdrop: '#242933',
    selectionBg: '#88c0d0',
    selectionText: '#1e242e',
    swatch: ['#2e3440', '#4c566a', '#88c0d0'],
  },
  dracula: {
    id: 'dracula',
    label: 'Dracula',
    isLight: false,
    bg: '#21222c',
    surface: '#282a36',
    panel: '#313442',
    panelBorder: 'rgba(189, 147, 249, 0.24)',
    accent: '#bd93f9',
    accentSoft: 'rgba(189, 147, 249, 0.16)',
    text: '#f8f8f2',
    muted: '#9ea8c9',
    stripBackdrop: '#191a21',
    selectionBg: '#bd93f9',
    selectionText: '#1a1b24',
    swatch: ['#21222c', '#ff79c6', '#bd93f9'],
  },
  sunset: {
    id: 'sunset',
    label: 'Outrun',
    isLight: false,
    bg: '#190f24',
    surface: '#241436',
    panel: '#301a47',
    panelBorder: 'rgba(255, 107, 107, 0.26)',
    accent: '#ff8a5b',
    accentSoft: 'rgba(255, 138, 91, 0.16)',
    text: '#fff0eb',
    muted: '#bf9ac7',
    stripBackdrop: '#11091a',
    selectionBg: '#ff6b6b',
    selectionText: '#1a0c1f',
    swatch: ['#190f24', '#c94b7c', '#ff8a5b'],
  },
};

export const FONT_PRESETS: Record<FontFamilyId, FontPreset> = {
  artbook: {
    id: 'artbook',
    label: 'K-Book-Next-ES',
    description: 'Changa One Italic + Roboto',
    displayFont: '"ChangaOne-ES", Impact, sans-serif',
    displayStyle: 'italic',
    uiFont: '"Roboto-ES", system-ui, -apple-system, sans-serif',
    displayScale: 1,
  },
  clean: {
    id: 'clean',
    label: 'Modern Clean',
    description: 'Space Grotesk + Inter',
    displayFont: '"Space Grotesk", system-ui, sans-serif',
    displayStyle: 'normal',
    displayTracking: '-0.02em',
    uiFont: '"Inter", system-ui, sans-serif',
    displayScale: 0.96,
  },
  poster: {
    id: 'poster',
    label: 'Bold Poster',
    description: 'Bebas Neue + Barlow',
    displayFont: '"Bebas Neue", Impact, sans-serif',
    displayStyle: 'normal',
    displayTracking: '0.06em',
    uiFont: '"Barlow", system-ui, sans-serif',
    displayScale: 1.12,
  },
  editorial: {
    id: 'editorial',
    label: 'Editorial Serif',
    description: 'Playfair Display + Inter',
    displayFont: '"Playfair Display", Georgia, serif',
    displayStyle: 'italic',
    uiFont: '"Inter", system-ui, sans-serif',
    displayScale: 0.95,
  },
  cyber: {
    id: 'cyber',
    label: 'Cyber Tech',
    description: 'Orbitron + Rajdhani',
    displayFont: '"Orbitron", system-ui, sans-serif',
    displayStyle: 'normal',
    displayTracking: '0.04em',
    uiFont: '"Rajdhani", system-ui, sans-serif',
    displayScale: 0.84,
  },
  arcade: {
    id: 'arcade',
    label: 'Arcade 8-Bit',
    description: 'Press Start 2P + JetBrains Mono',
    displayFont: '"Press Start 2P", monospace',
    displayStyle: 'normal',
    displayTracking: '0.02em',
    uiFont: '"JetBrains Mono", monospace',
    displayScale: 0.56,
  },
  mono: {
    id: 'mono',
    label: 'Terminal Mono',
    description: 'JetBrains Mono (BIOS style)',
    displayFont: '"JetBrains Mono", monospace',
    displayStyle: 'normal',
    displayTracking: '-0.02em',
    uiFont: '"JetBrains Mono", monospace',
    displayScale: 0.84,
  },
  handheld: {
    id: 'handheld',
    label: 'Playful Handheld',
    description: 'Fredoka + Nunito',
    displayFont: '"Fredoka", system-ui, sans-serif',
    displayStyle: 'normal',
    uiFont: '"Nunito", system-ui, sans-serif',
    displayScale: 0.96,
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
  'sfc',
  'nes',
  'famicom',
  'fds',
  'n64',
  'gc',
  'gb',
  'gbc',
  'gba',
  'nds',
  '3ds',
  'psx',
  'ps2',
  'psp',
  'dreamcast',
  'genesis',
  'megadrive',
  'mastersystem',
  'segacd',
  'sega32x',
  'saturn',
  'gamegear',
  'atari2600',
  'atari5200',
  'atari7800',
  'atarilynx',
  'neogeo',
  'neogeocd',
  'pcengine',
  'tg16',
  'arcade',
  'cps1',
  'cps2',
  'cps3',
  'amiga',
  'amigacd32',
  'c64',
  'msx',
  'msx2',
  'zxspectrum',
  'pico8',
  'doom',
  'scummvm',
  'ports',
  'kodi',
];

const SYSTEM_LABELS: Record<string, string> = {
  '3do': '3DO Interactive',
  '3ds': 'Nintendo 3DS',
  amiga: 'Commodore Amiga',
  amstradcpc: 'Amstrad CPC',
  apple2: 'Apple II',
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
  bbcmicro: 'BBC Micro',
  c64: 'Commodore 64',
  channelf: 'Fairchild Channel F',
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
  gx4000: 'Amstrad GX4000',
  intellivision: 'Intellivision',
  mame: 'MAME',
  mastersystem: 'Master System',
  megacd: 'Sega Mega-CD',
  megadrive: 'Mega Drive',
  'megadrive-japan': 'Mega Drive (JP)',
  megaduck: 'Mega Duck',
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
  retroarch: 'RetroArch',
  saturn: 'Sega Saturn',
  scummvm: 'ScummVM',
  sega32x: 'Sega 32X',
  sega32xna: 'Sega 32X (NA)',
  segacd: 'Sega CD',
  sfc: 'Super Famicom',
  'sg-1000': 'Sega SG-1000',
  sgb: 'Super Game Boy',
  snes: 'Super Nintendo',
  'snes-hacks': 'Super Nintendo Hacks',
  snesna: 'SNES (NA)',
  supergrafx: 'PC Engine SuperGrafx',
  supervision: 'Watara Supervision',
  switch: 'Nintendo Switch',
  tg16: 'TurboGrafx-16',
  'tg-cd': 'TurboGrafx-CD',
  vectrex: 'Vectrex',
  vic20: 'Commodore VIC-20',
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

export function resolveArtworkWithFallback(
  activeSet: ArtworkSetInfo | undefined,
  fallbackSet: ArtworkSetInfo | undefined,
  systemId: string,
): { url: string | null; isFallback: boolean; sourceLabel: string | null } {
  if (activeSet?.files[systemId]) {
    return {
      url: activeSet.files[systemId],
      isFallback: false,
      sourceLabel: activeSet.label,
    };
  }
  if (activeSet?.files['_default'] && (!fallbackSet || fallbackSet.id === activeSet.id)) {
    return {
      url: activeSet.files['_default'],
      isFallback: true,
      sourceLabel: `${activeSet.label} (_default)`,
    };
  }
  if (fallbackSet && fallbackSet.id !== activeSet?.id) {
    if (fallbackSet.files[systemId]) {
      return {
        url: fallbackSet.files[systemId],
        isFallback: true,
        sourceLabel: fallbackSet.label,
      };
    }
    if (fallbackSet.files['_default']) {
      return {
        url: fallbackSet.files['_default'],
        isFallback: true,
        sourceLabel: `${fallbackSet.label} (_default)`,
      };
    }
  }
  if (activeSet?.files['_default']) {
    return {
      url: activeSet.files['_default'],
      isFallback: true,
      sourceLabel: `${activeSet.label} (_default)`,
    };
  }
  return { url: null, isFallback: false, sourceLabel: null };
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
    description: 'Status icons: Wi-Fi levels, wired, hotspot, VPN & offline',
  },
  {
    iconName: 'menu-icon-bluetooth.svg',
    label: 'Bluetooth Devices',
    group: 'Hardware',
    description: 'Pair wireless controllers and headsets (network-icon-bluetooth.svg)',
  },
  {
    iconName: 'menu-icon-themes.svg',
    label: 'Color Schemes & Fonts',
    group: 'Theme Configuration',
    description: '14 color palettes and 8 typography pairings ready to preview',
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
  { icon: 'metadata-icon-developer.svg', label: 'Developer', value: 'K-Book-Next-ES' },
  { icon: 'metadata-icon-publisher.svg', label: 'Publisher', value: 'K-Book-Next-ES' },
  { icon: 'metadata-icon-genre.svg', label: 'Genre', value: 'Action / Platform' },
  { icon: 'metadata-icon-players.svg', label: 'Players', value: '1–2' },
  { icon: 'metadata-icon-playcount.svg', label: 'Played', value: '14×' },
  { icon: 'metadata-icon-gametime.svg', label: 'Time', value: '12h 40m' },
  { icon: 'metadata-icon-lastplayed.svg', label: 'Last', value: '2d ago' },
];
