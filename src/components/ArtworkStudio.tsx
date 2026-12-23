import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Download,
  Save,
  Trash2,
  Upload,
  RotateCcw,
  Sparkles,
  Check,
  Image as ImageIcon,
  Palette,
  Layers,
} from 'lucide-react';
import {
  ART_STRIP_MASK,
  STARTER_REMAKES,
  formatSystemName,
} from '../types/theme';
import type { ColorScheme, ThemeAssetsPayload } from '../types/theme';
import {
  PROCEDURAL_PRESETS,
  loadImageElement,
  renderArtworkToCanvas,
  renderStarterToMaskedPngDataUrl,
} from '../utils/artworkRenderer';
import type { ProceduralPattern, StudioSourceMode } from '../utils/artworkRenderer';

interface ArtworkStudioProps {
  assets: ThemeAssetsPayload;
  initialSystemId: string;
  scheme: ColorScheme;
  onAssetsUpdated: (nextAssets: ThemeAssetsPayload, savedSystemId?: string) => void;
  onViewInCarousel: (systemId: string) => void;
}

const PATTERN_OPTIONS: Array<{ id: ProceduralPattern; label: string }> = [
  { id: 'diagonal', label: 'Diagonal' },
  { id: 'grid', label: 'Grade' },
  { id: 'scanlines', label: 'Scanlines' },
  { id: 'circuit', label: 'Circuito' },
  { id: 'dots', label: 'Pontos' },
  { id: 'none', label: 'Nenhum' },
];

export const ArtworkStudio: React.FC<ArtworkStudioProps> = ({
  assets,
  initialSystemId,
  scheme,
  onAssetsUpdated,
  onViewInCarousel,
}) => {
  const previewCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  }>({ active: false, startX: 0, startY: 0, originX: 0, originY: 0 });

  const [systemId, setSystemId] = useState<string>(initialSystemId || 'snes');
  const [sourceMode, setSourceMode] = useState<StudioSourceMode>('image');
  const [activeImageSrc, setActiveImageSrc] = useState<string>(
    STARTER_REMAKES.find((r) => r.systemId === initialSystemId)?.url ??
      STARTER_REMAKES[0].url,
  );
  const [loadedImage, setLoadedImage] = useState<HTMLImageElement | null>(null);
  const [masked, setMasked] = useState(true);
  const [showCheckerboard, setShowCheckerboard] = useState(true);

  // Transform & color controls
  const [offsetX, setOffsetX] = useState(0);
  const [offsetY, setOffsetY] = useState(0);
  const [zoom, setZoom] = useState(1.04);
  const [brightness, setBrightness] = useState(102);
  const [contrast, setContrast] = useState(106);
  const [saturation, setSaturation] = useState(104);
  const [hueRotate, setHueRotate] = useState(0);
  const [vignette, setVignette] = useState(24);
  const [edgeHighlight, setEdgeHighlight] = useState(true);
  const [showTitleStamp, setShowTitleStamp] = useState(false);
  const [customTitle, setCustomTitle] = useState('');
  const [customSubtitle, setCustomSubtitle] = useState('');

  // Procedural style controls
  const [bgTop, setBgTop] = useState('#1d1f26');
  const [bgBottom, setBgBottom] = useState('#090a0d');
  const [accentColor, setAccentColor] = useState('#8b7ae0');
  const [textColor, setTextColor] = useState('#ffffff');
  const [pattern, setPattern] = useState<ProceduralPattern>('diagonal');

  // Action feedback
  const [saving, setSaving] = useState(false);
  const [batchProgress, setBatchProgress] = useState<string | null>(null);
  const batchSaving = batchProgress !== null;
  const [statusMessage, setStatusMessage] = useState<{
    type: 'ok' | 'error';
    text: string;
  } | null>(null);

  const customSet = useMemo(
    () => assets.artworkSets.find((s) => s.id === 'artwork-custom'),
    [assets.artworkSets],
  );
  const hasCustomOverride = Boolean(customSet?.files[systemId]);

  const systemOptions = useMemo(() => {
    const base = [...assets.systems];
    if (!base.includes('_default')) base.unshift('_default');
    return base;
  }, [assets.systems]);

  const existingDefaultUrl = useMemo(() => {
    for (const setId of ['artwork-default', 'artwork-nintendont', 'artwork-circuit', 'artwork-noir', 'artwork-classic']) {
      const found = assets.artworkSets.find((s) => s.id === setId)?.files[systemId];
      if (found) return found;
    }
    return null;
  }, [assets.artworkSets, systemId]);

  // Load image whenever activeImageSrc changes
  useEffect(() => {
    if (sourceMode !== 'image' || !activeImageSrc) return;
    let cancelled = false;
    loadImageElement(activeImageSrc)
      .then((img) => {
        if (!cancelled) {
          setLoadedImage(img);
          setStatusMessage(null);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setStatusMessage({
            type: 'error',
            text: err instanceof Error ? err.message : 'Erro ao carregar imagem.',
          });
        }
      });
    return () => {
      cancelled = true;
    };
  }, [activeImageSrc, sourceMode]);

  // Re-render preview canvas whenever options change
  const renderOpts = useMemo(
    () => ({
      systemId,
      mode: sourceMode,
      masked,
      showCheckerboard,
      image: loadedImage,
      offsetX,
      offsetY,
      zoom,
      brightness,
      contrast,
      saturation,
      hueRotate,
      vignette,
      edgeHighlight,
      showTitleStamp,
      customTitle,
      customSubtitle,
      bgTop,
      bgBottom,
      accentColor,
      textColor,
      pattern,
    }),
    [
      systemId,
      sourceMode,
      masked,
      showCheckerboard,
      loadedImage,
      offsetX,
      offsetY,
      zoom,
      brightness,
      contrast,
      saturation,
      hueRotate,
      vignette,
      edgeHighlight,
      showTitleStamp,
      customTitle,
      customSubtitle,
      bgTop,
      bgBottom,
      accentColor,
      textColor,
      pattern,
    ],
  );

  useEffect(() => {
    const canvas = previewCanvasRef.current;
    if (!canvas) return;
    renderArtworkToCanvas(canvas, renderOpts);
  }, [renderOpts]);

  const exportCleanPngDataUrl = useCallback((): string => {
    const exportCanvas = document.createElement('canvas');
    renderArtworkToCanvas(exportCanvas, {
      ...renderOpts,
      masked: true,
      showCheckerboard: false,
    });
    return exportCanvas.toDataURL('image/png');
  }, [renderOpts]);

  const handleResetTransform = () => {
    setOffsetX(0);
    setOffsetY(0);
    setZoom(1.04);
    setBrightness(100);
    setContrast(100);
    setSaturation(100);
    setHueRotate(0);
    setVignette(20);
  };

  const handleFileUpload = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setStatusMessage({ type: 'error', text: 'Envie um arquivo de imagem (PNG, JPG ou WebP).' });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setSourceMode('image');
        setActiveImageSrc(reader.result);
        setOffsetX(0);
        setOffsetY(0);
        setZoom(1.04);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveToTheme = async () => {
    setSaving(true);
    setStatusMessage(null);
    try {
      const dataUrl = exportCleanPngDataUrl();
      const res = await fetch(`/api/custom-artwork/${encodeURIComponent(systemId)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dataUrl }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        error?: string;
        assets?: ThemeAssetsPayload;
      };
      if (!res.ok || !json.assets) {
        throw new Error(json.error ?? `HTTP ${res.status}`);
      }
      onAssetsUpdated(json.assets, systemId);
      setStatusMessage({
        type: 'ok',
        text: `Salvo em _inc/systems/artwork-custom/${systemId}.png (${ART_STRIP_MASK.width}×${ART_STRIP_MASK.height}).`,
      });
    } catch (err: unknown) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Falha ao salvar imagem.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteCustom = async () => {
    setSaving(true);
    setStatusMessage(null);
    try {
      const res = await fetch(`/api/custom-artwork/${encodeURIComponent(systemId)}`, {
        method: 'DELETE',
      });
      const json = (await res.json()) as {
        ok?: boolean;
        error?: string;
        assets?: ThemeAssetsPayload;
      };
      if (!res.ok || !json.assets) {
        throw new Error(json.error ?? `HTTP ${res.status}`);
      }
      onAssetsUpdated(json.assets);
      setStatusMessage({
        type: 'ok',
        text: `Arte customizada de "${systemId}" removida.`,
      });
    } catch (err: unknown) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Falha ao remover imagem.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDownloadPng = () => {
    const dataUrl = exportCleanPngDataUrl();
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `${systemId}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setStatusMessage({
      type: 'ok',
      text: `Download de ${systemId}.png pronto (454×1080 transparente).`,
    });
  };

  const handleApplyAllStarters = async () => {
    setStatusMessage(null);
    try {
      let latestAssets = assets;
      for (let i = 0; i < STARTER_REMAKES.length; i += 1) {
        const item = STARTER_REMAKES[i];
        setBatchProgress(`${i + 1}/${STARTER_REMAKES.length}`);
        const dataUrl = await renderStarterToMaskedPngDataUrl(
          item.systemId,
          item.url,
          item.accent,
        );
        const res = await fetch(`/api/custom-artwork/${encodeURIComponent(item.systemId)}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ dataUrl }),
        });
        const json = (await res.json()) as {
          error?: string;
          assets?: ThemeAssetsPayload;
        };
        if (!res.ok || !json.assets) {
          throw new Error(json.error ?? `Erro ao salvar ${item.systemId}`);
        }
        latestAssets = json.assets;
      }
      onAssetsUpdated(latestAssets, systemId);
      setStatusMessage({
        type: 'ok',
        text: `Os ${STARTER_REMAKES.length} novos renders foram recortados (454×1080 PNG) e salvos no conjunto Custom!`,
      });
    } catch (err: unknown) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Erro ao aplicar o pacote inicial.',
      });
    } finally {
      setBatchProgress(null);
    }
  };

  // Drag-to-pan pointer handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (sourceMode !== 'image') return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      originX: offsetX,
      originY: offsetY,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragStateRef.current.active) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const scaleX = ART_STRIP_MASK.width / Math.max(1, rect.width);
    const scaleY = ART_STRIP_MASK.height / Math.max(1, rect.height);
    const dx = (e.clientX - dragStateRef.current.startX) * scaleX;
    const dy = (e.clientY - dragStateRef.current.startY) * scaleY;
    setOffsetX(Math.round(dragStateRef.current.originX + dx));
    setOffsetY(Math.round(dragStateRef.current.originY + dy));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    dragStateRef.current.active = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if already released
    }
  };

  return (
    <div className="h-full min-h-0 flex flex-col overflow-hidden">
      {/* Studio Top Bar */}
      <div
        className="shrink-0 flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-b"
        style={{ borderColor: 'rgba(255,255,255,0.08)' }}
      >
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-amber-300" />
            <span className="text-sm font-bold text-white">Artwork Studio</span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-zinc-300">
              {ART_STRIP_MASK.width}×{ART_STRIP_MASK.height} PNG
            </span>
          </div>

          <select
            value={systemId}
            onChange={(e) => {
              const next = e.target.value;
              setSystemId(next);
              const starter = STARTER_REMAKES.find((r) => r.systemId === next);
              if (starter && sourceMode === 'image') {
                setActiveImageSrc(starter.url);
                setAccentColor(starter.accent);
                setOffsetX(0);
                setOffsetY(0);
                setZoom(1.04);
              }
            }}
            aria-label="Selecionar console"
            className="px-2.5 py-1.5 rounded text-xs bg-zinc-900 border border-white/15 text-zinc-100 outline-none"
          >
            {systemOptions.map((id) => (
              <option key={id} value={id}>
                {id === '_default' ? '_default (Fallback)' : `${formatSystemName(id)} (${id})`}
              </option>
            ))}
          </select>

          {hasCustomOverride && (
            <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
              Custom salvo
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleApplyAllStarters}
            disabled={batchSaving || saving}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold bg-amber-400/20 hover:bg-amber-400/30 text-amber-200 border border-amber-300/30 transition-colors cursor-pointer disabled:opacity-50"
          >
            <Layers className="h-3.5 w-3.5" />
            {batchSaving
              ? `Aplicando ${batchProgress}...`
              : `Aplicar ${STARTER_REMAKES.length} novos ao Custom`}
          </button>
          <button
            type="button"
            onClick={handleDownloadPng}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold bg-white/10 hover:bg-white/20 text-zinc-100 transition-colors cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            Baixar PNG
          </button>
          <button
            type="button"
            onClick={handleSaveToTheme}
            disabled={saving || batchSaving}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded text-xs font-bold transition-opacity hover:opacity-90 cursor-pointer disabled:opacity-50"
            style={{
              backgroundColor: scheme.selectionBg,
              color: scheme.selectionText,
            }}
          >
            <Save className="h-3.5 w-3.5" />
            {saving ? 'Salvando...' : 'Salvar no tema'}
          </button>
        </div>
      </div>

      {/* Main Studio Workspace */}
      <div className="flex-1 min-h-0 grid grid-cols-1 xl:grid-cols-[1.05fr_0.95fr] overflow-hidden">
        {/* Left: Live 454x1080 Mask Canvas Preview */}
        <div
          className="relative flex flex-col items-center justify-center p-4 overflow-hidden bg-[#0e0e10]"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            handleFileUpload(e.dataTransfer.files?.[0]);
          }}
        >
          <div className="flex items-center gap-3 mb-3">
            <label className="inline-flex items-center gap-1.5 text-[11px] text-zinc-300 cursor-pointer">
              <input
                type="checkbox"
                checked={masked}
                onChange={(e) => setMasked(e.target.checked)}
                className="accent-white"
              />
              Máscara diagonal Art Book Next
            </label>
            <label className="inline-flex items-center gap-1.5 text-[11px] text-zinc-300 cursor-pointer">
              <input
                type="checkbox"
                checked={showCheckerboard}
                onChange={(e) => setShowCheckerboard(e.target.checked)}
                className="accent-white"
              />
              Fundo transparente
            </label>
          </div>

          <div className="relative flex items-center justify-center gap-6 min-h-0 flex-1 w-full max-h-[600px]">
            {/* New editable canvas */}
            <div className="flex flex-col items-center h-full justify-center">
              <canvas
                ref={previewCanvasRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="h-full max-h-[540px] w-auto rounded border border-white/15 shadow-2xl touch-none"
                style={{
                  aspectRatio: `${ART_STRIP_MASK.width} / ${ART_STRIP_MASK.height}`,
                  cursor: sourceMode === 'image' ? 'grab' : 'default',
                }}
              />
              <span className="mt-2 text-[10px] font-mono text-zinc-400">
                {sourceMode === 'image'
                  ? 'Arraste para enquadrar · solte qualquer imagem aqui'
                  : 'Arte vetorial/procedural ao vivo'}
              </span>
            </div>

            {/* Reference original strip */}
            {existingDefaultUrl && (
              <div className="hidden md:flex flex-col items-center h-full justify-center opacity-70">
                <img
                  src={existingDefaultUrl}
                  alt={`Original ${systemId}`}
                  className="h-full max-h-[420px] w-auto object-contain rounded border border-white/10 bg-zinc-950/60"
                />
                <span className="mt-2 text-[10px] font-mono text-zinc-500">Original atual</span>
              </div>
            )}
          </div>

          {statusMessage && (
            <div
              className="mt-3 flex items-center gap-2 px-3 py-1.5 rounded text-xs"
              style={{
                backgroundColor:
                  statusMessage.type === 'ok'
                    ? 'rgba(16, 185, 129, 0.16)'
                    : 'rgba(239, 68, 68, 0.16)',
                color: statusMessage.type === 'ok' ? '#6ee7b7' : '#fca5a5',
              }}
            >
              {statusMessage.type === 'ok' && <Check className="h-3.5 w-3.5 shrink-0" />}
              <span>{statusMessage.text}</span>
              {statusMessage.type === 'ok' && (
                <button
                  type="button"
                  onClick={() => onViewInCarousel(systemId)}
                  className="ml-2 underline font-semibold cursor-pointer"
                >
                  Ver no carrossel
                </button>
              )}
            </div>
          )}
        </div>

        {/* Right: Controls Panel */}
        <div className="min-h-0 overflow-y-auto p-5 space-y-5 border-t xl:border-t-0 xl:border-l border-white/10 bg-zinc-950/80 abn-scroll">
          {/* Source Mode Switch */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setSourceMode('image')}
              className="inline-flex items-center justify-center gap-2 py-2 rounded text-xs font-semibold border transition-colors cursor-pointer"
              style={{
                backgroundColor:
                  sourceMode === 'image' ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.03)',
                borderColor:
                  sourceMode === 'image' ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.08)',
                color: sourceMode === 'image' ? '#ffffff' : '#a1a1aa',
              }}
            >
              <ImageIcon className="h-3.5 w-3.5" />
              Imagem / Foto
            </button>
            <button
              type="button"
              onClick={() => setSourceMode('procedural')}
              className="inline-flex items-center justify-center gap-2 py-2 rounded text-xs font-semibold border transition-colors cursor-pointer"
              style={{
                backgroundColor:
                  sourceMode === 'procedural'
                    ? 'rgba(255,255,255,0.12)'
                    : 'rgba(255,255,255,0.03)',
                borderColor:
                  sourceMode === 'procedural'
                    ? 'rgba(255,255,255,0.35)'
                    : 'rgba(255,255,255,0.08)',
                color: sourceMode === 'procedural' ? '#ffffff' : '#a1a1aa',
              }}
            >
              <Palette className="h-3.5 w-3.5" />
              Gerador Procedural
            </button>
          </div>

          {sourceMode === 'image' ? (
            <>
              {/* Starter newly generated studio renders */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                    {STARTER_REMAKES.length} renders de estúdio (prontos)
                  </span>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-zinc-200 hover:text-white cursor-pointer"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    Enviar minha imagem
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(e) => handleFileUpload(e.target.files?.[0])}
                    className="hidden"
                  />
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {STARTER_REMAKES.map((item) => {
                    const selected = activeImageSrc === item.url;
                    return (
                      <button
                        key={item.systemId}
                        type="button"
                        onClick={() => {
                          setSystemId(item.systemId);
                          setActiveImageSrc(item.url);
                          setAccentColor(item.accent);
                          setOffsetX(0);
                          setOffsetY(0);
                          setZoom(1.04);
                        }}
                        className="group relative aspect-[3/4] rounded overflow-hidden border transition-all cursor-pointer"
                        style={{
                          borderColor: selected ? item.accent : 'rgba(255,255,255,0.1)',
                        }}
                        title={item.label}
                      >
                        <img
                          src={item.url}
                          alt={item.label}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                        <span className="absolute inset-x-0 bottom-0 text-[9px] font-mono font-bold uppercase py-0.5 text-center bg-black/75 text-white">
                          {item.systemId}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {existingDefaultUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveImageSrc(existingDefaultUrl);
                      setOffsetX(0);
                      setOffsetY(0);
                      setZoom(1);
                    }}
                    className="text-[11px] text-zinc-400 hover:text-zinc-200 underline cursor-pointer"
                  >
                    Carregar arte original de “{systemId}” para remixar
                  </button>
                )}
              </div>

              {/* Framing & Color Adjustments */}
              <div className="space-y-3 pt-2 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                    Enquadramento e cor
                  </span>
                  <button
                    type="button"
                    onClick={handleResetTransform}
                    className="inline-flex items-center gap-1 text-[11px] text-zinc-400 hover:text-white cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Resetar
                  </button>
                </div>

                <label className="block space-y-1 text-xs text-zinc-300">
                  <div className="flex justify-between">
                    <span>Zoom</span>
                    <span className="font-mono text-zinc-400">{zoom.toFixed(2)}×</span>
                  </div>
                  <input
                    type="range"
                    min="0.6"
                    max="2.5"
                    step="0.02"
                    value={zoom}
                    onChange={(e) => setZoom(Number(e.target.value))}
                    className="w-full accent-white"
                  />
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <label className="block space-y-1 text-xs text-zinc-300">
                    <div className="flex justify-between">
                      <span>Brilho</span>
                      <span className="font-mono text-zinc-400">{brightness}%</span>
                    </div>
                    <input
                      type="range"
                      min="40"
                      max="160"
                      value={brightness}
                      onChange={(e) => setBrightness(Number(e.target.value))}
                      className="w-full accent-white"
                    />
                  </label>

                  <label className="block space-y-1 text-xs text-zinc-300">
                    <div className="flex justify-between">
                      <span>Contraste</span>
                      <span className="font-mono text-zinc-400">{contrast}%</span>
                    </div>
                    <input
                      type="range"
                      min="50"
                      max="180"
                      value={contrast}
                      onChange={(e) => setContrast(Number(e.target.value))}
                      className="w-full accent-white"
                    />
                  </label>

                  <label className="block space-y-1 text-xs text-zinc-300">
                    <div className="flex justify-between">
                      <span>Saturação</span>
                      <span className="font-mono text-zinc-400">{saturation}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="200"
                      value={saturation}
                      onChange={(e) => setSaturation(Number(e.target.value))}
                      className="w-full accent-white"
                    />
                  </label>

                  <label className="block space-y-1 text-xs text-zinc-300">
                    <div className="flex justify-between">
                      <span>Matiz (Hue)</span>
                      <span className="font-mono text-zinc-400">{hueRotate}°</span>
                    </div>
                    <input
                      type="range"
                      min="-180"
                      max="180"
                      value={hueRotate}
                      onChange={(e) => setHueRotate(Number(e.target.value))}
                      className="w-full accent-white"
                    />
                  </label>
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                  Presets editoriais
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {PROCEDURAL_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        setBgTop(preset.bgTop);
                        setBgBottom(preset.bgBottom);
                        setAccentColor(preset.accent);
                        setTextColor(preset.text);
                        setPattern(preset.pattern);
                      }}
                      className="flex items-center gap-2 px-2.5 py-2 rounded border border-white/10 bg-zinc-900 hover:border-white/30 text-xs text-zinc-100 cursor-pointer"
                    >
                      <span
                        className="h-4 w-4 rounded-sm shrink-0 border border-white/20"
                        style={{
                          background: `linear-gradient(135deg, ${preset.bgTop}, ${preset.accent})`,
                        }}
                      />
                      <span className="truncate">{preset.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2">
                <label className="space-y-1 text-[10px] text-zinc-400">
                  <span>Topo</span>
                  <input
                    type="color"
                    value={bgTop}
                    onChange={(e) => setBgTop(e.target.value)}
                    className="w-full h-8 rounded bg-transparent cursor-pointer"
                  />
                </label>
                <label className="space-y-1 text-[10px] text-zinc-400">
                  <span>Base</span>
                  <input
                    type="color"
                    value={bgBottom}
                    onChange={(e) => setBgBottom(e.target.value)}
                    className="w-full h-8 rounded bg-transparent cursor-pointer"
                  />
                </label>
                <label className="space-y-1 text-[10px] text-zinc-400">
                  <span>Destaque</span>
                  <input
                    type="color"
                    value={accentColor}
                    onChange={(e) => setAccentColor(e.target.value)}
                    className="w-full h-8 rounded bg-transparent cursor-pointer"
                  />
                </label>
                <label className="space-y-1 text-[10px] text-zinc-400">
                  <span>Texto</span>
                  <input
                    type="color"
                    value={textColor}
                    onChange={(e) => setTextColor(e.target.value)}
                    className="w-full h-8 rounded bg-transparent cursor-pointer"
                  />
                </label>
              </div>

              <div className="space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                  Padrão de fundo
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {PATTERN_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPattern(opt.id)}
                      className="py-1.5 rounded text-xs font-medium cursor-pointer"
                      style={{
                        backgroundColor: pattern === opt.id ? '#f5f5f5' : 'rgba(255,255,255,0.06)',
                        color: pattern === opt.id ? '#111111' : '#d4d4d8',
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Finishing & Overlay */}
          <div className="space-y-3 pt-2 border-t border-white/10">
            <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
              Acabamento
            </span>

            <label className="block space-y-1 text-xs text-zinc-300">
              <div className="flex justify-between">
                <span>Vinheta</span>
                <span className="font-mono text-zinc-400">{vignette}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="80"
                value={vignette}
                onChange={(e) => setVignette(Number(e.target.value))}
                className="w-full accent-white"
              />
            </label>

            <div className="flex flex-wrap gap-4 text-xs text-zinc-300">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={edgeHighlight}
                  onChange={(e) => setEdgeHighlight(e.target.checked)}
                  className="accent-white"
                />
                Borda de vidro sutil
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showTitleStamp}
                  onChange={(e) => setShowTitleStamp(e.target.checked)}
                  className="accent-white"
                />
                Carimbo com nome
              </label>
            </div>

            {(sourceMode === 'procedural' || showTitleStamp) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input
                  type="text"
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  placeholder={`Título (${formatSystemName(systemId)})`}
                  className="px-3 py-1.5 rounded text-xs bg-zinc-900 border border-white/10 text-zinc-100 placeholder:text-zinc-500 outline-none"
                />
                <input
                  type="text"
                  value={customSubtitle}
                  onChange={(e) => setCustomSubtitle(e.target.value)}
                  placeholder={`Subtítulo (${systemId.toUpperCase()})`}
                  className="px-3 py-1.5 rounded text-xs bg-zinc-900 border border-white/10 text-zinc-100 placeholder:text-zinc-500 outline-none"
                />
              </div>
            )}
          </div>

          {hasCustomOverride && (
            <div className="pt-2 border-t border-white/10">
              <button
                type="button"
                onClick={handleDeleteCustom}
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium text-red-300 bg-red-500/10 hover:bg-red-500/20 cursor-pointer disabled:opacity-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Remover arte customizada de “{systemId}”
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
