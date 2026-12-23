import React, { useMemo, useState } from 'react';
import { Search, Sparkles } from 'lucide-react';
import type { ArtworkSetInfo, ColorScheme } from '../types/theme';
import { formatSystemName } from '../types/theme';

interface ArtworkGalleryProps {
  artworkSet: ArtworkSetInfo | undefined;
  onPreviewInCarousel: (systemId: string) => void;
  onRemakeSystem: (systemId: string) => void;
  scheme: ColorScheme;
}

const PAGE_SIZE = 72;

export const ArtworkGallery: React.FC<ArtworkGalleryProps> = ({
  artworkSet,
  onPreviewInCarousel,
  onRemakeSystem,
  scheme,
}) => {
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filteredItems = useMemo(() => {
    if (!artworkSet) return [];
    const q = query.trim().toLowerCase();
    return Object.entries(artworkSet.files)
      .filter(([sysId]) => {
        if (!q) return true;
        return (
          sysId.toLowerCase().includes(q) ||
          formatSystemName(sysId).toLowerCase().includes(q)
        );
      })
      .sort(([a], [b]) => a.localeCompare(b));
  }, [artworkSet, query]);

  const slice = filteredItems.slice(0, visibleCount);
  const hasMore = slice.length < filteredItems.length;

  return (
    <div className="flex flex-col h-full min-h-0 overflow-hidden">
      {/* Toolbar */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-b"
        style={{ borderColor: 'rgba(255,255,255,0.08)' }}
      >
        <div className="flex items-center gap-2.5">
          <span
            className="px-3 py-1 rounded text-xs font-bold uppercase tracking-wider"
            style={{
              backgroundColor: scheme.selectionBg,
              color: scheme.selectionText,
            }}
          >
            K-Book-Next-ES
          </span>
          <span className="text-xs text-zinc-400">
            <strong className="text-zinc-100">{artworkSet?.count ?? 0}</strong> artes geradas
          </span>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="h-3.5 w-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder="Filtrar sistemas..."
            className="pl-8 pr-3 py-1.5 rounded text-xs bg-zinc-900 border border-white/10 text-zinc-100 placeholder:text-zinc-500 outline-none focus:border-white/30 w-52 sm:w-64"
          />
        </div>
      </div>

      {/* Results grid */}
      <div className="flex-1 min-h-0 overflow-y-auto p-5 abn-scroll">
        {filteredItems.length === 0 ? (
          <div className="py-16 text-center text-sm text-zinc-500">
            Nenhuma arte encontrada para “{query}”.
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
            {slice.map(([sysId, url]) => (
              <div
                key={sysId}
                className="group relative flex flex-col rounded-lg overflow-hidden border border-white/10 bg-zinc-900/70 hover:border-white/30 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onPreviewInCarousel(sysId)}
                  className="relative aspect-[3/5] w-full flex items-center justify-center p-2 cursor-pointer"
                  style={{ backgroundColor: scheme.stripBackdrop }}
                >
                  <img
                    src={url}
                    alt={formatSystemName(sysId)}
                    loading="lazy"
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </button>

                <div className="px-2.5 py-2 flex items-center justify-between gap-2 bg-zinc-950/60">
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-zinc-100 truncate">
                      {formatSystemName(sysId)}
                    </div>
                    <div className="text-[10px] font-mono text-zinc-500 truncate">{sysId}</div>
                  </div>
                  <div className="shrink-0 flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onRemakeSystem(sysId)}
                      className="p-1 rounded bg-white/10 hover:bg-white/20 text-amber-200 cursor-pointer"
                      title="Editar artwork"
                      aria-label={`Editar ${sysId}`}
                    >
                      <Sparkles className="h-3 w-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onPreviewInCarousel(sysId)}
                      className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-white/10 hover:bg-white/20 text-zinc-200 cursor-pointer"
                      title="Abrir no System View"
                    >
                      Ver
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {hasMore && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
              className="px-5 py-2 rounded-md text-xs font-semibold uppercase tracking-wider bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              Carregar mais ({filteredItems.length - slice.length} restantes)
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
