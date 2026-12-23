import React, { useEffect } from 'react';
import { X, Sparkles } from 'lucide-react';
import type { ArtworkSetInfo, ColorScheme } from '../types/theme';
import { formatSystemName, resolveArtworkUrl } from '../types/theme';

interface CompareModalProps {
  systemId: string | null;
  artworkSets: ArtworkSetInfo[];
  scheme: ColorScheme;
  onClose: () => void;
  onUseSet: (setId: string) => void;
  onRemakeSystem?: (systemId: string) => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  systemId,
  artworkSets,
  scheme,
  onClose,
  onUseSet,
  onRemakeSystem,
}) => {
  useEffect(() => {
    if (!systemId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [systemId, onClose]);

  if (!systemId) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[90vh] flex flex-col rounded-xl overflow-hidden border border-white/15 bg-zinc-950 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
          <div>
            <h3 className="font-es-logo text-2xl tracking-wide text-white leading-none">
              {systemId === '_default' ? 'Default Fallback' : formatSystemName(systemId)}
            </h3>
            <p className="text-[11px] font-mono text-zinc-400 mt-1">
              Side-by-side comparison for “{systemId}” across {artworkSets.length} artwork sets
            </p>
          </div>
          <div className="flex items-center gap-2">
            {onRemakeSystem && (
              <button
                type="button"
                onClick={() => {
                  onRemakeSystem(systemId);
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white text-zinc-950 hover:bg-zinc-200 transition-colors cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Refazer no Studio
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close comparison"
              className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Comparison Grid */}
        <div className="flex-1 min-h-0 overflow-y-auto p-5 abn-scroll">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
            {artworkSets.map((set) => {
              const resolved = resolveArtworkUrl(set, systemId);
              const isDedicated = Boolean(set.files[systemId]);
              return (
                <div
                  key={set.id}
                  className="flex flex-col rounded-lg overflow-hidden border border-white/10 bg-zinc-900"
                >
                  <div
                    className="relative aspect-[3/5] w-full flex items-center justify-center p-2"
                    style={{ backgroundColor: scheme.stripBackdrop }}
                  >
                    {resolved.url ? (
                      <img
                        src={resolved.url}
                        alt={`${formatSystemName(systemId)} in ${set.label}`}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <span className="text-xs text-zinc-500">Missing</span>
                    )}
                    <span
                      className="absolute bottom-2 left-2 text-[9px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded"
                      style={{
                        backgroundColor: isDedicated
                          ? 'rgba(16, 185, 129, 0.2)'
                          : 'rgba(245, 158, 11, 0.2)',
                        color: isDedicated ? '#6ee7b7' : '#fcd34d',
                      }}
                    >
                      {isDedicated ? 'Dedicated' : 'Fallback'}
                    </span>
                  </div>
                  <div className="p-2.5 flex items-center justify-between gap-2 bg-zinc-950/70">
                    <span className="text-xs font-semibold text-zinc-100">{set.label}</span>
                    <button
                      type="button"
                      onClick={() => {
                        onUseSet(set.id);
                        onClose();
                      }}
                      className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-zinc-200 cursor-pointer"
                    >
                      Use
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
