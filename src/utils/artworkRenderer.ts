import { ART_STRIP_MASK, formatSystemName } from '../types/theme';

export type StudioSourceMode = 'image' | 'procedural';

export type ProceduralPattern =
  | 'grid'
  | 'scanlines'
  | 'circuit'
  | 'dots'
  | 'diagonal'
  | 'none';

export interface ProceduralStylePreset {
  id: string;
  label: string;
  bgTop: string;
  bgBottom: string;
  accent: string;
  text: string;
  pattern: ProceduralPattern;
}

export const PROCEDURAL_PRESETS: ProceduralStylePreset[] = [
  {
    id: 'obsidian',
    label: 'Obsidian Studio',
    bgTop: '#1d1f26',
    bgBottom: '#090a0d',
    accent: '#e5e7eb',
    text: '#ffffff',
    pattern: 'diagonal',
  },
  {
    id: 'sunset',
    label: 'Retro Sunset',
    bgTop: '#2b1640',
    bgBottom: '#d95b43',
    accent: '#ffd166',
    text: '#fff8ec',
    pattern: 'scanlines',
  },
  {
    id: 'blueprint',
    label: 'Blueprint',
    bgTop: '#0b2545',
    bgBottom: '#134074',
    accent: '#7dd3fc',
    text: '#eef8ff',
    pattern: 'grid',
  },
  {
    id: 'circuit',
    label: 'Circuit Dark',
    bgTop: '#0e1714',
    bgBottom: '#060a09',
    accent: '#34d399',
    text: '#ecfdf5',
    pattern: 'circuit',
  },
  {
    id: 'swiss',
    label: 'Swiss Print',
    bgTop: '#f3efe6',
    bgBottom: '#dfd7c5',
    accent: '#c83228',
    text: '#161412',
    pattern: 'dots',
  },
  {
    id: 'crt',
    label: 'CRT Phosphor',
    bgTop: '#0c120d',
    bgBottom: '#050806',
    accent: '#a3e635',
    text: '#ecfccb',
    pattern: 'scanlines',
  },
];

export interface RenderOptions {
  systemId: string;
  mode: StudioSourceMode;
  masked: boolean;
  showCheckerboard: boolean;
  image?: HTMLImageElement | null;
  offsetX: number;
  offsetY: number;
  zoom: number;
  brightness: number;
  contrast: number;
  saturation: number;
  hueRotate: number;
  vignette: number;
  edgeHighlight: boolean;
  showTitleStamp: boolean;
  customTitle: string;
  customSubtitle: string;
  bgTop: string;
  bgBottom: string;
  accentColor: string;
  textColor: string;
  pattern: ProceduralPattern;
}

export function traceStripMask(ctx: CanvasRenderingContext2D): void {
  const { topLeft, topRight, bottomRight, bottomLeft, height } = ART_STRIP_MASK;
  ctx.beginPath();
  ctx.moveTo(topLeft, 0);
  ctx.lineTo(topRight, 0);
  ctx.lineTo(bottomRight, height);
  ctx.lineTo(bottomLeft, height);
  ctx.closePath();
}

function drawCheckerboard(ctx: CanvasRenderingContext2D, w: number, h: number): void {
  const size = 24;
  ctx.fillStyle = '#18181b';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#242428';
  for (let y = 0; y < h; y += size) {
    for (let x = 0; x < w; x += size) {
      if ((Math.floor(x / size) + Math.floor(y / size)) % 2 === 0) {
        ctx.fillRect(x, y, size, size);
      }
    }
  }
}

function drawPattern(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  pattern: ProceduralPattern,
  accent: string,
): void {
  ctx.save();
  ctx.strokeStyle = accent;
  ctx.fillStyle = accent;

  if (pattern === 'grid') {
    ctx.globalAlpha = 0.14;
    ctx.lineWidth = 1;
    for (let x = 0; x <= w; x += 36) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y <= h; y += 36) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
  } else if (pattern === 'scanlines') {
    ctx.globalAlpha = 0.12;
    for (let y = 0; y < h; y += 8) {
      ctx.fillRect(0, y, w, 2);
    }
  } else if (pattern === 'dots') {
    ctx.globalAlpha = 0.16;
    for (let y = 18; y < h; y += 28) {
      for (let x = 18; x < w; x += 28) {
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (pattern === 'diagonal') {
    ctx.globalAlpha = 0.09;
    ctx.lineWidth = 2;
    for (let offset = -h; offset < w + h; offset += 42) {
      ctx.beginPath();
      ctx.moveTo(offset, 0);
      ctx.lineTo(offset + 220, h);
      ctx.stroke();
    }
  } else if (pattern === 'circuit') {
    ctx.globalAlpha = 0.22;
    ctx.lineWidth = 2;
    for (let i = 0; i < 16; i += 1) {
      const startY = 80 + i * 62;
      const midX = 70 + ((i * 89) % 290);
      const endY = startY + (i % 2 === 0 ? 44 : -44);
      ctx.beginPath();
      ctx.moveTo(0, startY);
      ctx.lineTo(midX, startY);
      ctx.lineTo(midX + 34, endY);
      ctx.lineTo(w, endY);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(midX, startY, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
}

export function renderArtworkToCanvas(
  canvas: HTMLCanvasElement,
  opts: RenderOptions,
): void {
  const { width, height } = ART_STRIP_MASK;
  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.clearRect(0, 0, width, height);

  if (opts.showCheckerboard) {
    drawCheckerboard(ctx, width, height);
  }

  ctx.save();
  if (opts.masked) {
    traceStripMask(ctx);
    ctx.clip();
  }

  // Base gradient background (visible in procedural mode and behind transparent images)
  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  bgGrad.addColorStop(0, opts.bgTop);
  bgGrad.addColorStop(1, opts.bgBottom);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  if (opts.mode === 'procedural') {
    drawPattern(ctx, width, height, opts.pattern, opts.accentColor);

    // Subtle accent glow orb behind typography
    const glow = ctx.createRadialGradient(
      width * 0.54,
      height * 0.44,
      20,
      width * 0.54,
      height * 0.44,
      290,
    );
    glow.addColorStop(0, `${opts.accentColor}44`);
    glow.addColorStop(1, `${opts.accentColor}00`);
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    // Diagonal geometric stripe motif
    ctx.save();
    ctx.translate(width / 2, height * 0.44);
    ctx.rotate(-0.14);
    ctx.strokeStyle = opts.accentColor;
    ctx.globalAlpha = 0.35;
    ctx.lineWidth = 3;
    ctx.strokeRect(-145, -180, 290, 360);
    ctx.globalAlpha = 0.14;
    ctx.fillStyle = opts.accentColor;
    ctx.fillRect(-145, -180, 290, 12);
    ctx.fillRect(-145, 168, 290, 12);
    ctx.restore();

    // Vertical large system emblem
    const mainTitle = (opts.customTitle.trim() || formatSystemName(opts.systemId)).toUpperCase();
    ctx.save();
    ctx.translate(width * 0.5, height * 0.46);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = opts.textColor;
    const fittedSize = mainTitle.length > 14 ? 54 : mainTitle.length > 9 ? 66 : 78;
    ctx.font = `italic ${fittedSize}px "ChangaOne-ES", Impact, sans-serif`;
    ctx.shadowColor = 'rgba(0,0,0,0.45)';
    ctx.shadowBlur = 18;
    ctx.fillText(mainTitle, 0, 0);
    ctx.restore();

    // Small top index tag
    ctx.save();
    ctx.fillStyle = opts.accentColor;
    ctx.font = '700 18px "Roboto-ES", system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(opts.systemId.toUpperCase(), width - 38, 64);
    ctx.restore();
  } else if (opts.image) {
    const img = opts.image;
    const imgRatio = img.naturalWidth / Math.max(1, img.naturalHeight);
    const canvasRatio = width / height;

    let drawW = width;
    let drawH = height;
    if (imgRatio > canvasRatio) {
      drawH = height;
      drawW = drawH * imgRatio;
    } else {
      drawW = width;
      drawH = drawW / imgRatio;
    }

    drawW *= opts.zoom;
    drawH *= opts.zoom;

    const dx = (width - drawW) / 2 + opts.offsetX;
    const dy = (height - drawH) / 2 + opts.offsetY;

    ctx.save();
    ctx.filter = `brightness(${opts.brightness}%) contrast(${opts.contrast}%) saturate(${opts.saturation}%) hue-rotate(${opts.hueRotate}deg)`;
    ctx.drawImage(img, dx, dy, drawW, drawH);
    ctx.restore();
  }

  // Optional soft vignette
  if (opts.vignette > 0) {
    const vig = ctx.createRadialGradient(
      width * 0.5,
      height * 0.5,
      140,
      width * 0.5,
      height * 0.5,
      620,
    );
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, `rgba(0,0,0,${Math.min(0.85, opts.vignette / 100)})`);
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, width, height);
  }

  // Optional bottom title stamp
  if (opts.showTitleStamp) {
    const title = opts.customTitle.trim() || formatSystemName(opts.systemId);
    const subtitle = opts.customSubtitle.trim() || opts.systemId.toUpperCase();
    const scrim = ctx.createLinearGradient(0, height * 0.72, 0, height);
    scrim.addColorStop(0, 'rgba(0,0,0,0)');
    scrim.addColorStop(1, 'rgba(0,0,0,0.82)');
    ctx.fillStyle = scrim;
    ctx.fillRect(0, height * 0.72, width, height * 0.28);

    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    const fontSize = title.length > 16 ? 34 : title.length > 11 ? 42 : 48;
    ctx.font = `italic ${fontSize}px "ChangaOne-ES", Impact, sans-serif`;
    ctx.shadowColor = 'rgba(0,0,0,0.6)';
    ctx.shadowBlur = 12;
    ctx.fillText(title, 185, height - 92);

    ctx.font = '700 16px "Roboto-ES", system-ui, sans-serif';
    ctx.fillStyle = opts.accentColor;
    ctx.shadowBlur = 0;
    ctx.fillText(subtitle, 185, height - 56);
    ctx.restore();
  }

  // Optional crisp Art Book Next bevel stroke inside diagonal edges
  if (opts.edgeHighlight && opts.masked) {
    ctx.save();
    traceStripMask(ctx);
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
}

export function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Falha ao carregar imagem: ${src}`));
    img.src = src;
  });
}

export async function renderStarterToMaskedPngDataUrl(
  systemId: string,
  src: string,
  accentColor: string,
): Promise<string> {
  const img = await loadImageElement(src);
  const canvas = document.createElement('canvas');
  renderArtworkToCanvas(canvas, {
    systemId,
    mode: 'image',
    masked: true,
    showCheckerboard: false,
    image: img,
    offsetX: 0,
    offsetY: 0,
    zoom: 1.04,
    brightness: 102,
    contrast: 106,
    saturation: 104,
    hueRotate: 0,
    vignette: 26,
    edgeHighlight: true,
    showTitleStamp: false,
    customTitle: '',
    customSubtitle: '',
    bgTop: '#16161a',
    bgBottom: '#0b0b0e',
    accentColor,
    textColor: '#ffffff',
    pattern: 'none',
  });
  return canvas.toDataURL('image/png');
}
