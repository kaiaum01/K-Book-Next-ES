import { COLOR_SCHEMES, FONT_PRESETS } from '../types/theme';
import type {
  ArtworkSetInfo,
  AspectRatioId,
  ColorSchemeId,
  FontFamilyId,
  FontSizeId,
} from '../types/theme';

export interface ThemeXmlOptions {
  artworkSets: ArtworkSetInfo[];
  selectedArtworkSetId: string;
  fallbackArtworkSetId: string;
  colorSchemeId: ColorSchemeId;
  fontFamilyId: FontFamilyId;
  fontSize: FontSizeId;
  aspectRatio: AspectRatioId;
}

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export function generateThemeXml(options: ThemeXmlOptions): string {
  const {
    artworkSets,
    selectedArtworkSetId,
    fallbackArtworkSetId,
    colorSchemeId,
    fontFamilyId,
    fontSize,
    aspectRatio,
  } = options;

  const fallbackDir = fallbackArtworkSetId !== 'none' ? fallbackArtworkSetId : '';

  const artworkSubsetLines = artworkSets.map((set) => {
    const isCustom = set.id === 'artwork-custom';
    const isDefault = set.id === selectedArtworkSetId;
    const displayName = isCustom ? 'Custom (Created Studio)' : set.label;
    const fallbackLine =
      fallbackDir && fallbackDir !== set.id
        ? `\n      <path>./_inc/systems/${escapeXml(fallbackDir)}/\${system.theme}.png</path>\n      <path>./_inc/systems/${escapeXml(fallbackDir)}/_default.png</path>`
        : '';

    return `    <include name="${escapeXml(set.id)}" displayName="${escapeXml(displayName)}"${isDefault ? ' default="true"' : ''}>
      <!-- ${set.count} artwork files in _inc/systems/${escapeXml(set.id)}/ -->
      <path>./_inc/systems/${escapeXml(set.id)}/\${system.theme}.png</path>
      <path>./_inc/systems/${escapeXml(set.id)}/\${system.theme}.svg</path>
      <path>./_inc/systems/${escapeXml(set.id)}/_default.png</path>${fallbackLine}
    </include>`;
  });

  const colorLines = (Object.keys(COLOR_SCHEMES) as ColorSchemeId[]).map((id) => {
    const c = COLOR_SCHEMES[id];
    const isDefault = id === colorSchemeId;
    return `    <include name="${escapeXml(id)}" displayName="${escapeXml(c.label)}"${isDefault ? ' default="true"' : ''}>
      <variables>
        <color.bg>${c.bg.replace('#', '')}ff</color.bg>
        <color.surface>${c.surface.replace('#', '')}ff</color.surface>
        <color.accent>${c.accent.replace('#', '')}ff</color.accent>
        <color.text>${c.text.replace('#', '')}ff</color.text>
        <color.muted>${c.muted.replace('#', '')}ff</color.muted>
        <color.selection>${c.selectionBg.replace('#', '')}ff</color.selection>
        <color.selectionText>${c.selectionText.replace('#', '')}ff</color.selectionText>
      </variables>
    </include>`;
  });

  const fontLines = (Object.keys(FONT_PRESETS) as FontFamilyId[]).map((id) => {
    const f = FONT_PRESETS[id];
    const isDefault = id === fontFamilyId;
    return `    <include name="${escapeXml(id)}" displayName="${escapeXml(f.label)}"${isDefault ? ' default="true"' : ''}>
      <!-- ${escapeXml(f.description)} -->
      <variables>
        <font.display>${escapeXml(f.displayFont)}</font.display>
        <font.ui>${escapeXml(f.uiFont)}</font.ui>
      </variables>
    </include>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>
<!--
  Art Book Next ES — Generated Theme Configuration
  Includes all ${artworkSets.length} system artwork sets (created + original),
  ${Object.keys(COLOR_SCHEMES).length} color schemes, and ${Object.keys(FONT_PRESETS).length} font presets.
  Default Aspect Ratio: ${aspectRatio} | Font Size: ${fontSize}
-->
<theme>
  <formatVersion>7</formatVersion>

  <!-- System Artwork Sets (choose in User Interface Settings > Theme Configuration) -->
  <subset name="system-artwork" displayName="System Artwork">
${artworkSubsetLines.join('\n')}
  </subset>

  <!-- Color Schemes -->
  <subset name="color-scheme" displayName="Color Scheme">
${colorLines.join('\n')}
  </subset>

  <!-- Font Presets -->
  <subset name="fonts" displayName="Fonts">
${fontLines.join('\n')}
  </subset>

  <!-- Aspect Ratio & Font Size defaults -->
  <variables>
    <theme.aspectRatio>${escapeXml(aspectRatio)}</theme.aspectRatio>
    <theme.fontSize>${escapeXml(fontSize)}</theme.fontSize>
    <icon.bluetooth>./_inc/images/network-icon-bluetooth.svg</icon.bluetooth>
    <icon.bluetoothOff>./_inc/images/network-icon-bluetooth-off.svg</icon.bluetoothOff>
    <icon.hotspot>./_inc/images/network-icon-hotspot.svg</icon.hotspot>
    <icon.vpn>./_inc/images/network-icon-vpn.svg</icon.vpn>
  </variables>
</theme>
`;
}

export function downloadTextFile(filename: string, content: string, mime = 'application/xml'): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
