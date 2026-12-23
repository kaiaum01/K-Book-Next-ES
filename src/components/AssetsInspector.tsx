import React from 'react';
import { Volume2 } from 'lucide-react';
import type {
  ColorSchemeId,
  FontFamilyId,
  LanguageInfo,
  ThemeAssetsPayload,
} from '../types/theme';
import {
  COLOR_SCHEMES,
  FONT_PRESETS,
  LANGUAGE_DISPLAY_NAMES,
} from '../types/theme';

interface AssetsInspectorProps {
  assets: ThemeAssetsPayload;
  activeLangCode: string;
  onSelectLanguage: (code: string) => void;
  activeFontFamily: FontFamilyId;
  onSelectFontFamily: (id: FontFamilyId) => void;
  activeColorScheme: ColorSchemeId;
  onSelectColorScheme: (id: ColorSchemeId) => void;
  onPlayScroll: () => void;
}

function fileNameFromUrl(url: string): string {
  const part = url.split('/').pop() ?? url;
  return decodeURIComponent(part);
}

const IconGroup: React.FC<{ title: string; urls: string[] }> = ({ title, urls }) => (
  <section className="rounded-lg border border-white/10 bg-zinc-900/60 p-4">
    <div className="flex items-center justify-between mb-3">
      <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-200">{title}</h3>
      <span className="text-[11px] font-mono text-zinc-500">{urls.length}</span>
    </div>
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
      {urls.map((url) => {
        const name = fileNameFromUrl(url);
        return (
          <div
            key={url}
            className="flex flex-col items-center justify-center gap-2 p-3 rounded-md bg-zinc-950/70 border border-white/5"
            title={name}
          >
            <img src={url} alt={name} className="h-7 w-7 object-contain" />
            <span className="text-[10px] font-mono text-zinc-400 truncate max-w-full">
              {name.replace(/\.(svg|png)$/i, '')}
            </span>
          </div>
        );
      })}
    </div>
  </section>
);

export const AssetsInspector: React.FC<AssetsInspectorProps> = ({
  assets,
  activeLangCode,
  onSelectLanguage,
  activeFontFamily,
  onSelectFontFamily,
  activeColorScheme,
  onSelectColorScheme,
  onPlayScroll,
}) => {
  return (
    <div className="h-full min-h-0 overflow-y-auto p-5 space-y-5 abn-scroll">
      {/* Fonts & Sound row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <section className="lg:col-span-2 rounded-lg border border-white/10 bg-zinc-900/60 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-200">
              Bundled Fonts (_inc/fonts/)
            </h3>
            <span className="text-[11px] font-mono text-zinc-500">{assets.fonts.length}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3 rounded bg-zinc-950/70 border border-white/5">
              <div className="font-es-logo text-2xl text-white">K-Book-Next-ES</div>
              <div className="text-[11px] font-mono text-zinc-400 mt-1">ChangaOne-Italic.ttf</div>
            </div>
            <div className="p-3 rounded bg-zinc-950/70 border border-white/5">
              <div className="font-bold text-lg text-white">Super Nintendo • 1994</div>
              <div className="text-[11px] font-mono text-zinc-400 mt-1">Roboto-Bold.ttf</div>
            </div>
            <div className="p-3 rounded bg-zinc-950/70 border border-white/5">
              <div className="font-normal text-lg text-zinc-100">System description text</div>
              <div className="text-[11px] font-mono text-zinc-400 mt-1">Roboto-Regular.ttf</div>
            </div>
            <div className="p-3 rounded bg-zinc-950/70 border border-white/5">
              <div className="font-light text-lg text-zinc-200">Menu footer captions</div>
              <div className="text-[11px] font-mono text-zinc-400 mt-1">Roboto-Light.ttf</div>
            </div>
          </div>
        </section>

        <section className="rounded-lg border border-white/10 bg-zinc-900/60 p-4 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-200">
              Navigation Audio (_inc/sounds/)
            </h3>
            <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
              Plays directly from the imported repository sound file when navigating systems or
              menu rows.
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {assets.sounds.map((soundFile) => (
              <button
                key={soundFile}
                type="button"
                onClick={onPlayScroll}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-white text-zinc-950 text-xs font-bold hover:bg-zinc-200 transition-colors cursor-pointer"
              >
                <Volume2 className="h-4 w-4" />
                Play {soundFile}
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Interactive Typography Presets */}
      <section className="rounded-lg border border-white/10 bg-zinc-900/60 p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-200">
            Selectable Font Presets
          </h3>
          <span className="text-[11px] font-mono text-zinc-500">
            {Object.keys(FONT_PRESETS).length} presets
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {(Object.keys(FONT_PRESETS) as FontFamilyId[]).map((id) => {
            const preset = FONT_PRESETS[id];
            const active = id === activeFontFamily;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectFontFamily(id)}
                className="p-3 rounded-md border text-left transition-colors cursor-pointer"
                style={{
                  backgroundColor: active ? 'rgba(255,255,255,0.12)' : 'rgba(9,9,11,0.7)',
                  borderColor: active ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.06)',
                }}
              >
                <div
                  className="text-lg text-white truncate"
                  style={{
                    fontFamily: preset.displayFont,
                    fontStyle: preset.displayStyle,
                    letterSpacing: preset.displayTracking,
                  }}
                >
                  {preset.label}
                </div>
                <div
                  className="text-[11px] text-zinc-400 mt-1 truncate"
                  style={{ fontFamily: preset.uiFont }}
                >
                  {preset.description}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Interactive Theme Color Schemes */}
      <section className="rounded-lg border border-white/10 bg-zinc-900/60 p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-200">
            Theme Color Schemes
          </h3>
          <span className="text-[11px] font-mono text-zinc-500">
            {Object.keys(COLOR_SCHEMES).length} themes
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2.5">
          {(Object.keys(COLOR_SCHEMES) as ColorSchemeId[]).map((id) => {
            const preset = COLOR_SCHEMES[id];
            const active = id === activeColorScheme;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectColorScheme(id)}
                className="flex flex-col gap-2 p-2.5 rounded-md border text-left transition-colors cursor-pointer"
                style={{
                  backgroundColor: preset.bg,
                  borderColor: active ? preset.accent : preset.panelBorder,
                  boxShadow: active ? `0 0 0 1px ${preset.accent}` : 'none',
                }}
              >
                <div className="flex items-center gap-1">
                  {preset.swatch.map((hex) => (
                    <span
                      key={hex}
                      className="h-3 w-full rounded-sm border border-white/15"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
                <div
                  className="text-[11px] font-bold truncate"
                  style={{ color: preset.text }}
                >
                  {preset.label}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Parsed Languages XML Table */}
      <section className="rounded-lg border border-white/10 bg-zinc-900/60 p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-200">
            Localizations (_inc/lang/*.xml)
          </h3>
          <span className="text-[11px] font-mono text-zinc-500">
            {assets.languages.length} locales
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {assets.languages.map((lang: LanguageInfo) => {
            const active = lang.code === activeLangCode;
            return (
              <button
                key={lang.file}
                type="button"
                onClick={() => onSelectLanguage(lang.code)}
                className="flex items-center justify-between px-3 py-2 rounded border text-left transition-colors cursor-pointer"
                style={{
                  backgroundColor: active ? 'rgba(255,255,255,0.12)' : 'rgba(9,9,11,0.7)',
                  borderColor: active ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.06)',
                }}
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-zinc-100 truncate">
                    {LANGUAGE_DISPLAY_NAMES[lang.code] ?? lang.code.toUpperCase()}
                  </div>
                  <div className="text-[10px] font-mono text-zinc-500">{lang.file}</div>
                </div>
                <div className="text-right text-[11px] text-zinc-300 shrink-0 pl-2">
                  <div>{lang.gamesLabel}</div>
                  <div className="text-[10px] text-zinc-500">{lang.gameLabel}</div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* SVG Icon Groups */}
      <IconGroup title="Menu Icons" urls={assets.images.menu} />
      <IconGroup title="Metadata Icons" urls={assets.images.metadata} />
      <IconGroup title="On-Screen Help Glyphs" urls={assets.images.help} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <IconGroup title="Battery Status Icons" urls={assets.images.battery} />
        <IconGroup title="Network Status Icons" urls={assets.images.network} />
      </div>
      {assets.images.other.length > 0 && (
        <IconGroup title="Other UI Images" urls={assets.images.other} />
      )}
    </div>
  );
};
