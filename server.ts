import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import type { Request, Response } from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = __dirname;
const INC_DIR = path.join(ROOT_DIR, '_inc');
const CUSTOM_ART_DIR = path.join(INC_DIR, 'systems', 'artwork-custom');
const STARTER_ART_DIR = path.join(ROOT_DIR, 'src', 'assets', 'images');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PORT = Number(process.env.PORT || 3000);
const HOST = '0.0.0.0';
const IS_PROD = process.env.NODE_ENV === 'production';
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const SYSTEM_ID_REGEX = /^(_default|[a-z0-9][a-z0-9_-]{0,48})$/;
const MAX_ARTWORK_BYTES = 8 * 1024 * 1024;

type ArtworkSetInfo = {
  id: string;
  label: string;
  count: number;
  hasDefault: boolean;
  files: Record<string, string>;
};

type LanguageInfo = {
  code: string;
  file: string;
  gameLabel: string;
  gamesLabel: string;
};

type ThemeAssetsResponse = {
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
};

const SET_LABELS: Record<string, string> = {
  'artwork-custom': 'Custom',
  'artwork-default': 'Default',
  'artwork-nintendont': 'Nintendont',
  'artwork-circuit': 'Circuit',
  'artwork-noir': 'Noir',
  'artwork-classic': 'Classic',
};

const LANG_CODE_MAP: Record<string, string> = {
  'default_en.xml': 'en',
};

function formatSetLabel(dirName: string): string {
  if (SET_LABELS[dirName]) {
    return SET_LABELS[dirName];
  }
  const stripped = dirName.replace(/^artwork-/, '');
  return stripped.charAt(0).toUpperCase() + stripped.slice(1);
}

function parseLanguageXml(fileName: string, content: string): LanguageInfo {
  const clean = content.replace(/^\uFEFF/, '');
  const langAttrMatch = clean.match(/<variables[^>]*lang="([^"]+)"/i);
  const gamesMatch = clean.match(/<lang\.games>([^<]*)<\/lang\.games>/i);
  const gameMatch = clean.match(/<lang\.game>([^<]*)<\/lang\.game>/i);
  const fallbackCode = LANG_CODE_MAP[fileName] ?? fileName.replace(/\.xml$/i, '');

  return {
    code: (langAttrMatch?.[1] ?? fallbackCode).trim(),
    file: fileName,
    gamesLabel: (gamesMatch?.[1] ?? 'Games').trim(),
    gameLabel: (gameMatch?.[1] ?? 'Game').trim(),
  };
}

function scanThemeAssets(): ThemeAssetsResponse {
  const systemsRoot = path.join(INC_DIR, 'systems');
  const artworkSets: ArtworkSetInfo[] = [];
  const allSystems = new Set<string>();
  let totalArtworkFiles = 0;

  if (fs.existsSync(systemsRoot)) {
    const entries = fs
      .readdirSync(systemsRoot, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort((a, b) => {
        const order = [
          'artwork-custom',
          'artwork-default',
          'artwork-nintendont',
          'artwork-circuit',
          'artwork-noir',
          'artwork-classic',
        ];
        const idxA = order.indexOf(a);
        const idxB = order.indexOf(b);
        if (idxA !== -1 && idxB !== -1) return idxA - idxB;
        if (idxA !== -1) return -1;
        if (idxB !== -1) return 1;
        return a.localeCompare(b);
      });

    for (const setDir of entries) {
      const fullSetDir = path.join(systemsRoot, setDir);
      const filesMap: Record<string, string> = {};
      const dirFiles = fs
        .readdirSync(fullSetDir, { withFileTypes: true })
        .filter((f) => f.isFile() && /\.(png|svg|jpe?g|webp)$/i.test(f.name))
        .map((f) => f.name)
        .sort();

      for (const fileName of dirFiles) {
        const stem = fileName.replace(/\.(png|svg|jpe?g|webp)$/i, '');
        // Prefer PNG when both PNG and SVG exist for the same key (e.g., openmohaa)
        if (!filesMap[stem] || fileName.toLowerCase().endsWith('.png')) {
          filesMap[stem] = `/_inc/systems/${encodeURIComponent(setDir)}/${encodeURIComponent(fileName)}`;
        }
        if (stem !== '_default') {
          allSystems.add(stem);
        }
        totalArtworkFiles += 1;
      }

      artworkSets.push({
        id: setDir,
        label: formatSetLabel(setDir),
        count: dirFiles.length,
        hasDefault: Boolean(filesMap['_default']),
        files: filesMap,
      });
    }
  }

  const langDir = path.join(INC_DIR, 'lang');
  const languages: LanguageInfo[] = [];
  if (fs.existsSync(langDir)) {
    const langFiles = fs
      .readdirSync(langDir)
      .filter((f) => f.toLowerCase().endsWith('.xml'))
      .sort((a, b) => {
        if (a === 'default_en.xml') return -1;
        if (b === 'default_en.xml') return 1;
        return a.localeCompare(b);
      });

    for (const fileName of langFiles) {
      const content = fs.readFileSync(path.join(langDir, fileName), 'utf8');
      languages.push(parseLanguageXml(fileName, content));
    }
  }

  const imagesDir = path.join(INC_DIR, 'images');
  const images = {
    battery: [] as string[],
    network: [] as string[],
    help: [] as string[],
    menu: [] as string[],
    metadata: [] as string[],
    other: [] as string[],
  };
  if (fs.existsSync(imagesDir)) {
    const imageFiles = fs
      .readdirSync(imagesDir, { withFileTypes: true })
      .filter((f) => f.isFile() && /\.(svg|png|jpe?g|webp)$/i.test(f.name))
      .map((f) => f.name)
      .sort();

    for (const name of imageFiles) {
      const url = `/_inc/images/${encodeURIComponent(name)}`;
      if (name.startsWith('battery-icon-')) {
        images.battery.push(url);
      } else if (name.startsWith('network-icon-')) {
        images.network.push(url);
      } else if (name.startsWith('help-')) {
        images.help.push(url);
      } else if (name.startsWith('menu-icon-')) {
        images.menu.push(url);
      } else if (name.startsWith('metadata-icon-')) {
        images.metadata.push(url);
      } else if (name !== 'space.png') {
        images.other.push(url);
      }
    }
  }

  const fontsDir = path.join(INC_DIR, 'fonts');
  const fonts = fs.existsSync(fontsDir)
    ? fs
        .readdirSync(fontsDir)
        .filter((f) => /\.(ttf|otf|woff2?)$/i.test(f))
        .sort()
    : [];

  const soundsDir = path.join(INC_DIR, 'sounds');
  const sounds = fs.existsSync(soundsDir)
    ? fs
        .readdirSync(soundsDir)
        .filter((f) => /\.(wav|ogg|mp3)$/i.test(f))
        .sort()
    : [];

  return {
    artworkSets,
    systems: Array.from(allSystems).sort((a, b) => a.localeCompare(b)),
    languages,
    images,
    fonts,
    sounds,
    totalArtworkFiles,
  };
}

let cachedAssets: ThemeAssetsResponse | null = null;

function getAssets(forceRefresh: boolean): ThemeAssetsResponse {
  if (!cachedAssets || forceRefresh) {
    cachedAssets = scanThemeAssets();
  }
  return cachedAssets;
}

async function startServer(): Promise<void> {
  const app = express();
  app.disable('x-powered-by');

  app.use(
    '/_inc',
    express.static(INC_DIR, {
      maxAge: '1h',
      fallthrough: false,
    }),
  );

  app.use(
    '/starter-art',
    express.static(STARTER_ART_DIR, {
      maxAge: '1h',
      fallthrough: true,
    }),
  );

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.get('/api/theme-assets', (req: Request, res: Response) => {
    const refresh = req.query.refresh === '1';
    try {
      res.json(getAssets(refresh));
    } catch (err) {
      console.error('Failed to scan theme assets:', err);
      res.status(500).json({ error: 'Failed to scan theme assets' });
    }
  });

  app.post(
    '/api/custom-artwork/:systemId',
    express.json({ limit: '12mb' }),
    (req: Request, res: Response) => {
      const rawId = req.params.systemId;
      const systemId = typeof rawId === 'string' ? rawId.trim().toLowerCase() : '';
      if (!SYSTEM_ID_REGEX.test(systemId)) {
        res.status(400).json({ error: 'Invalid system ID.' });
        return;
      }

      const body = req.body as { dataUrl?: unknown } | undefined;
      const dataUrl = typeof body?.dataUrl === 'string' ? body.dataUrl : '';
      const prefix = 'data:image/png;base64,';
      if (!dataUrl.startsWith(prefix)) {
        res.status(400).json({ error: 'Expected a base64 PNG data URL.' });
        return;
      }

      const pngBuffer = Buffer.from(dataUrl.slice(prefix.length), 'base64');
      if (pngBuffer.length === 0 || pngBuffer.length > MAX_ARTWORK_BYTES) {
        res.status(400).json({ error: 'PNG file size must be between 1 byte and 8 MB.' });
        return;
      }

      if (pngBuffer.length < PNG_MAGIC.length || !pngBuffer.subarray(0, 8).equals(PNG_MAGIC)) {
        res.status(400).json({ error: 'Invalid PNG signature.' });
        return;
      }

      try {
        fs.mkdirSync(CUSTOM_ART_DIR, { recursive: true });
        const resolvedBase = path.resolve(CUSTOM_ART_DIR);
        const targetPath = path.resolve(CUSTOM_ART_DIR, `${systemId}.png`);
        if (!targetPath.startsWith(`${resolvedBase}${path.sep}`)) {
          res.status(400).json({ error: 'Invalid target path.' });
          return;
        }
        fs.writeFileSync(targetPath, pngBuffer);
        cachedAssets = null;
        const url = `/_inc/systems/artwork-custom/${encodeURIComponent(systemId)}.png?v=${Date.now()}`;
        res.status(201).json({
          ok: true,
          systemId,
          url,
          assets: getAssets(true),
        });
      } catch (err) {
        console.error('Failed to save custom artwork:', err);
        res.status(500).json({ error: 'Failed to save custom artwork.' });
      }
    },
  );

  app.delete('/api/custom-artwork/:systemId', (req: Request, res: Response) => {
    const rawId = req.params.systemId;
    const systemId = typeof rawId === 'string' ? rawId.trim().toLowerCase() : '';
    if (!SYSTEM_ID_REGEX.test(systemId)) {
      res.status(400).json({ error: 'Invalid system ID.' });
      return;
    }

    try {
      const resolvedBase = path.resolve(CUSTOM_ART_DIR);
      const targetPath = path.resolve(CUSTOM_ART_DIR, `${systemId}.png`);
      if (!targetPath.startsWith(`${resolvedBase}${path.sep}`)) {
        res.status(400).json({ error: 'Invalid target path.' });
        return;
      }
      if (fs.existsSync(targetPath)) {
        fs.unlinkSync(targetPath);
      }
      cachedAssets = null;
      res.json({
        ok: true,
        systemId,
        assets: getAssets(true),
      });
    } catch (err) {
      console.error('Failed to delete custom artwork:', err);
      res.status(500).json({ error: 'Failed to delete custom artwork.' });
    }
  });

  if (IS_PROD) {
    app.use(express.static(DIST_DIR));
    app.get('{*splat}', (_req: Request, res: Response) => {
      res.sendFile(path.join(DIST_DIR, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, HOST, () => {
    console.log(`Art Book Next ES Theme Studio running at http://${HOST}:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server failed to start:', err);
  process.exit(1);
});
