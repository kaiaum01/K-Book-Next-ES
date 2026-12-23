import React, { useMemo, useState } from 'react';
import { Search, Layers, Sparkles } from 'lucide-react';
import type { ArtworkSetInfo, ColorScheme } from '../types/theme';
import { formatSystemName } from '../types/theme';

interface ArtworkGalleryProps {
  artworkSets: ArtworkSetInfo[];
  activeSetId: string;
  onChangeSet: (setId: string) => void;
  onCompareSystem: (systemId: string) => void;
  onPreviewInCarousel: (systemId: string) => void;
  onRemakeSystem: (systemId: string) => void;
  scheme: ColorScheme;
}

const PAGE_SIZE = 48;

export const ArtworkGallery: React.FC<ArtworkGalleryProps> = ({
  artworkSets,
  activeSetId,
  onChangeSet,
  onCompareSystem,
  onPreviewInCarousel,
  onRemakeSystem,
  scheme,
}) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | 'consoles' | 'auto'>('all');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const activeSet = useMemo(
    () => artworkSets.find((s) => s.id === activeSetId) ?? artworkSets[0],
    [artworkSets, activeSetId],
  );

  const filteredItems = useMemo(() => {
    if (!activeSet) return [];
    const q = query.trim().toLowerCase();
    return Object.entries(activeSet.files)
      .filter(([sysId]) => {
        if (category === 'auto' && !sysId.startsWith('auto-')) return false;
        if (category === 'consoles' && sysId.startsWith('auto-')) return false;
        if (!q) return true;
        return (
          sysId.toLowerCase().includes(q) ||
          formatSystemName(sysId).toLowerCase().includes(q)
        );
      })
      .sort(([a], [b]) => {
        if (a === '_default') return -1;
        if (b === '_default') return 1;
        return a.localeCompare(b);
      });
  }, [activeSet, query, category]);

  const slice = filteredItems.slice(0, visibleCount);
  const hasMore = slice.length < filteredItems.length;

  return (
    <div className="flex flex-col h-full min-h-0 overflow-hidden">
      {/* Toolbar */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-b"
        style={{ borderColor: 'rgba(255,255,255,0.08)' }}
      >
        {/* Artwork set tabs */}
        <div className="flex flex-wrap items-center gap-1.5">
          {artworkSets.map((set) => {
            const selected = set.id === activeSet?.id;
            return (
              <button
                key={set.id}
                type="button"
                onClick={() => {
                  onChangeSet(set.id);
                  setVisibleCount(PAGE_SIZE);
                }}
                className="px-3 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer"
                style={{
                  backgroundColor: selected ? scheme.selectionBg : 'rgba(255,255,255,0.06)',
                  color: selected ? scheme.selectionText : '#d4d4d8',
                }}
              >
                {set.label}
                <span className="ml-1.5 opacity-70 tabular-nums">{set.count}</span>
              </button>
            );
          })}
        </div>

        {/* Search & filter */}
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="h-3.5 w-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="Filter systems..."
              className="pl-8 pr-3 py-1.5 rounded text-xs bg-zinc-900 border border-white/10 text-zinc-100 placeholder:text-zinc-500 outline-none focus:border-white/30 w-44 sm:w-56"
            />
          </div>
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value as 'all' | 'consoles' | 'auto');
              setVisibleCount(PAGE_SIZE);
            }}
            aria-label="Filter category"
            className="px-2.5 py-1.5 rounded text-xs bg-zinc-900 border border-white/10 text-zinc-200 outline-none"
          >
            <option value="all">All ({activeSet?.count ?? 0})</option>
            <option value="consoles">Systems</option>
            <option value="auto">Auto Collections</option>
          </select>
        </div>
      </div>

      {/* Results grid */}
      <div className="flex-1 min-h-0 overflow-y-auto p-5 abn-scroll">
        <div className="mb-3 flex items-center justify-between text-xs text-zinc-400">
          <span>
            Showing <strong className="text-zinc-100">{slice.length}</strong> of{' '}
            <strong className="text-zinc-100">{filteredItems.length}</strong> in{' '}
            <span className="font-mono text-zinc-300">_inc/systems/{activeSet?.id}/</span>
          </span>
        </div>

        {filteredItems.length === 0 ? (
          <div className="py-16 text-center text-sm text-zinc-500">
            No artwork matches “{query}” in {activeSet?.label}.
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
                  onClick={() => onCompareSystem(sysId)}
                  className="relative aspect-[3/5] w-full flex items-center justify-center p-2 cursor-pointer"
                  style={{ backgroundColor: scheme.stripBackdrop }}
                >
                  <img
                    src={url}
                    alt={formatSystemName(sysId)}
                    loading="lazy"
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded bg-black/70 text-white">
                    <Layers className="h-3.5 w-3.5" />
                  </span>
                </button>

                <div className="px-2.5 py-2 flex items-center justify-between gap-2 bg-zinc-950/60">
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-zinc-100 truncate">
                      {sysId === '_default' ? 'Default Fallback' : formatSystemName(sysId)}
                    </div>
                    <div className="text-[10px] font-mono text-zinc-500 truncate">{sysId}</div>
                  </div>
                  <div className="shrink-0 flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onRemakeSystem(sysId)}
                      className="p-1 rounded bg-white/10 hover:bg-white/20 text-amber-200 cursor-pointer"
                      title="Refazer no Artwork Studio"
                      aria-label={`Refazer ${sysId}`}
                    >
                      <Sparkles className="h-3 w-3" />
                    </button>
                    {sysId !== '_default' && (
                      <button
                        type="button"
                        onClick={() => onPreviewInCarousel(sysId)}
                        className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-white/10 hover:bg-white/20 text-zinc-200 cursor-pointer"
                        title="Open in System View"
                      >
                        View
                      </button>
                    )}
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
              Load more ({filteredItems.length - slice.length} remaining)
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
