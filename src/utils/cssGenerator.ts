import { OSTheme } from '../themes/osThemes';

export type SkinTarget = 'both' | 'vector-2022' | 'minerva-neue';
export type FontPreference = 'os-authentic' | 'retro-bitmap' | 'editorial-serif';
export type LayoutChrome = 'windowed' | 'full-bleed' | 'tiled';
export type ExportFormat = 'stylus-json' | 'usercss-bundle' | 'plain-css';

export interface GeneratorOptions {
  skinTarget: SkinTarget;
  fontPreference: FontPreference;
  layoutChrome: LayoutChrome;
  includeDesktopPattern: boolean;
  crtScanlines: boolean;
  underlineLinks: boolean;
  includeWikimediaCommons: boolean;
  exportFormat: ExportFormat;
}

export const DEFAULT_OPTIONS: GeneratorOptions = {
  skinTarget: 'both',
  fontPreference: 'os-authentic',
  layoutChrome: 'windowed',
  includeDesktopPattern: true,
  crtScanlines: false,
  underlineLinks: true,
  includeWikimediaCommons: false,
  exportFormat: 'stylus-json',
};

function isDarkHex(hex: string): boolean {
  const clean = hex.replace('#', '').trim();
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.48;
}

function getTitlebarBackgroundCSS(theme: OSTheme): string {
  switch (theme.titlebarStyle) {
    case 'mac-pinstripe':
      return `background-color: ${theme.titlebarBg} !important;
  background-image: repeating-linear-gradient(
      to bottom,
      #ffffff 0px,
      #ffffff 1px,
      #a8a8a8 1px,
      #a8a8a8 2px
    ) !important;`;
    case 'java-stipple':
      return `background-color: ${theme.titlebarBg} !important;
  background-image:
      radial-gradient(rgba(255, 255, 255, 0.48) 0.75px, transparent 0.75px),
      radial-gradient(rgba(102, 102, 153, 0.2) 0.75px, transparent 0.75px),
      linear-gradient(to bottom, ${theme.titlebarBg}, ${theme.titlebarBgEnd}) !important;
  background-position: 0 0, 1.5px 1.5px, 0 0 !important;
  background-size: 3px 3px, 3px 3px, 100% 100% !important;`;
    case 'gradient':
    case 'kwm-frame':
      return `background: linear-gradient(90deg, ${theme.titlebarBg} 0%, ${theme.titlebarBgEnd} 100%) !important;`;
    case 'blackbox-label':
      return `background: linear-gradient(180deg, ${theme.titlebarBg} 0%, ${theme.titlebarBgEnd} 100%) !important;`;
    case 'beos-tab':
      return `background: linear-gradient(180deg, ${theme.titlebarBg} 0%, ${theme.titlebarBgEnd} 100%) !important;`;
    case 'gem-stripe':
      return `background-color: #EBEEEB !important;
  background-image: repeating-conic-gradient(#B6BEB6 0% 25%, #F6F8F6 0% 50%) !important;
  background-size: 2px 2px !important;`;
    case 'twm-bars':
      return `background-color: ${theme.titlebarBg} !important;
  background-image: repeating-linear-gradient(
      to bottom,
      #2B5B4E 0px,
      #2B5B4E 2px,
      #16332B 2px,
      #16332B 3px
    ) !important;`;
    case 'amiga-wb':
      return `background: linear-gradient(180deg, ${theme.titlebarBgEnd} 0%, ${theme.titlebarBg} 100%) !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.45), inset 0 -1px 0 rgba(0, 0, 0, 0.35) !important;`;
    case 'wmaker-grad':
      return `background: linear-gradient(180deg, ${theme.titlebarBg} 0%, ${theme.titlebarBgEnd} 100%) !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35), inset 0 -1px 0 #000000 !important;`;
    case 'bluecurve':
      return `background: linear-gradient(180deg, #6B94CF 0%, #4A73B0 48%, #34588F 100%) !important;
  box-shadow: inset 0 1px 0 #93B8EA, inset 0 -1px 0 #1F3961 !important;`;
    case 'openstep-grad':
      return `background: linear-gradient(90deg, ${theme.titlebarBg} 0%, ${theme.titlebarBgEnd} 100%) !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.28), inset 0 -1px 0 #000000 !important;`;
    case 'openbox':
      return `background: linear-gradient(180deg, ${theme.titlebarBg} 0%, ${theme.titlebarBgEnd} 100%) !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.24), inset 0 -1px 0 rgba(0, 0, 0, 0.28) !important;`;
    case 'mwm-frame':
      return `background: ${theme.titlebarBg} !important;
  box-shadow: inset 1px 1px 0 #A6D2D4, inset -1px -1px 0 #2F4F50 !important;`;
    case 'fvwm2':
      return `background: ${theme.titlebarBg} !important;
  box-shadow: inset 1px 1px 0 #68FFA8, inset -1px -1px 0 #007032 !important;`;
    case 'motif-bevel':
    case 'solid':
    default:
      return `background: ${theme.titlebarBg} !important;`;
  }
}

function getDesktopPatternCSS(theme: OSTheme, enabled: boolean): string {
  if (!enabled || !theme.desktopPattern || theme.desktopPattern === 'none') {
    return `background-color: ${theme.desktopBg};`;
  }
  switch (theme.desktopPattern) {
    case 'dither':
      return `background-color: ${theme.desktopBg};
  background-image:
    linear-gradient(45deg, rgba(0, 0, 0, 0.08) 25%, transparent 25%),
    linear-gradient(-45deg, rgba(0, 0, 0, 0.08) 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, rgba(255, 255, 255, 0.06) 75%),
    linear-gradient(-45deg, transparent 75%, rgba(255, 255, 255, 0.06) 75%);
  background-size: 4px 4px;`;
    case 'grid':
      return `background-color: ${theme.desktopBg};
  background-image:
    linear-gradient(to right, rgba(255, 255, 255, 0.06) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.06) 1px, transparent 1px);
  background-size: 24px 24px;`;
    case 'stripes':
      return `background-color: ${theme.desktopBg};
  background-image: repeating-linear-gradient(
    -45deg,
    rgba(255, 255, 255, 0.04) 0px,
    rgba(255, 255, 255, 0.04) 2px,
    transparent 2px,
    transparent 8px
  );`;
    default:
      return `background-color: ${theme.desktopBg};`;
  }
}

function getFontStacks(theme: OSTheme, pref: FontPreference) {
  if (pref === 'retro-bitmap') {
    return {
      ui: '"MS Sans Serif", "Chicago", "Fixedsys", "Tahoma", monospace',
      article: '"Tahoma", "Geneva", "Verdana", "DejaVu Sans", sans-serif',
      mono: theme.monoFont,
    };
  }
  if (pref === 'editorial-serif') {
    return {
      ui: theme.uiFont,
      article: '"Georgia", "New York", "Liberation Serif", "Times New Roman", serif',
      mono: theme.monoFont,
    };
  }
  return {
    ui: theme.uiFont,
    article: theme.articleFont,
    mono: theme.monoFont,
  };
}

function buildThemeVariablesBlock(theme: OSTheme, options: GeneratorOptions): string {
  const fonts = getFontStacks(theme, options.fontPreference);
  const bw = theme.borderWidth;
  return `
  --os-desktop-bg: ${theme.desktopBg};
  --os-window-bg: ${theme.windowBg};
  --os-surface-bg: ${theme.surfaceBg};
  --os-surface-alt: ${theme.surfaceAltBg};
  --os-text: ${theme.textColor};
  --os-text-muted: ${theme.textMuted};
  --os-heading: ${theme.headingColor};
  --os-link: ${theme.linkColor};
  --os-link-visited: ${theme.linkVisited};
  --os-accent: ${theme.accentColor};
  --os-accent-text: ${theme.accentText};
  --os-titlebar-bg: ${theme.titlebarBg};
  --os-titlebar-end: ${theme.titlebarBgEnd};
  --os-titlebar-text: ${theme.titlebarText};
  --os-border-light: ${theme.borderLight};
  --os-border-dark: ${theme.borderDark};
  --os-border-outer: ${theme.borderOuter};
  --os-border-width: ${bw};
  --os-radius: ${theme.borderRadius};
  --os-btn-radius: ${theme.buttonRadius ?? theme.borderRadius};
  --os-ui-font: ${fonts.ui};
  --os-article-font: ${fonts.article};
  --os-mono-font: ${fonts.mono};
  --os-bevel-outset: inset 1px 1px 0 ${theme.borderLight}, inset -1px -1px 0 ${theme.borderDark}, 0 0 0 1px ${theme.borderOuter};
  --os-bevel-inset: inset 1px 1px 0 ${theme.borderDark}, inset -1px -1px 0 ${theme.borderLight}, 0 0 0 1px ${theme.borderOuter};`;
}

function getButtonSurfaceCSS(theme: OSTheme): { normal: string; hover?: string; active: string } {
  switch (theme.buttonStyle) {
    case 'beos':
      return {
        normal: `background: linear-gradient(180deg, #F4F4F4 0%, #E0E0E0 52%, #CACACA 100%) !important;
  color: #111111 !important;
  border: 1px solid #585858 !important;
  box-shadow: inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #9A9A9A, 0 0 0 1px rgba(255, 255, 255, 0.45) !important;
  border-radius: 3px !important;`,
        hover: `background: linear-gradient(180deg, #FFFFFF 0%, #EAEAEA 52%, #D4D4D4 100%) !important;
  border-color: #365B8E !important;
  box-shadow: inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #8E9CB0, 0 0 0 1px rgba(54, 91, 142, 0.25) !important;`,
        active: `background: linear-gradient(180deg, #4E4E4E 0%, #666666 100%) !important;
  color: #FFFFFF !important;
  border-color: #202020 !important;
  box-shadow: inset 1px 1px 0 #282828, inset -1px -1px 0 #8E8E8E !important;`,
      };
    case 'java-metal':
      return {
        normal: `background: linear-gradient(180deg, #FFFFFF 0%, #DFDFF0 48%, #B4B4D6 100%) !important;
  border: 1px solid #666699 !important;
  box-shadow: inset 1px 1px 0 #FFFFFF !important;
  border-radius: var(--os-btn-radius) !important;`,
        active: `background: linear-gradient(180deg, #B4B4D6 0%, #DFDFF0 100%) !important;
  box-shadow: inset 1px 1px 2px rgba(0, 0, 0, 0.25) !important;`,
      };
    case 'platinum':
      return {
        normal: `background: linear-gradient(180deg, #F6F6F6 0%, #DFDFDF 55%, #C6C6C6 100%) !important;
  border: 1px solid #222222 !important;
  box-shadow: inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #888888 !important;
  border-radius: var(--os-btn-radius) !important;`,
        active: `background: linear-gradient(180deg, #9E9E9E 0%, #B8B8B8 100%) !important;
  color: #FFFFFF !important;
  box-shadow: inset 1px 1px 0 #666666, inset -1px -1px 0 #DDDDDD !important;`,
      };
    case 'os2':
      return {
        normal: `background: var(--os-window-bg) !important;
  border: 1px solid var(--os-border-outer) !important;
  box-shadow: inset 1px 1px 0 var(--os-border-light), inset 2px 2px 0 rgba(255,255,255,0.45), inset -1px -1px 0 var(--os-border-dark), inset -2px -2px 0 rgba(0,0,0,0.2) !important;
  border-radius: 0px !important;`,
        active: `box-shadow: inset 1px 1px 0 var(--os-border-dark), inset 2px 2px 0 rgba(0,0,0,0.22), inset -1px -1px 0 var(--os-border-light) !important;`,
      };
    case 'os2-warp4':
      return {
        normal: `background: linear-gradient(180deg, #DCDCDC 0%, #CCCCCC 55%, #C0C0C0 100%) !important;
  border: 1px solid #303030 !important;
  box-shadow: inset 2px 2px 0 #FFFFFF, inset -2px -2px 0 #707070, 0 0 0 1px rgba(255,255,255,0.35) !important;
  border-radius: var(--os-btn-radius) !important;`,
        active: `background: #B8B8B8 !important;
  box-shadow: inset 2px 2px 0 #666666, inset -1px -1px 0 #FFFFFF !important;`,
      };
    case 'motif':
      return {
        normal: `background: var(--os-window-bg) !important;
  border-width: 2px !important;
  border-style: solid !important;
  border-color: var(--os-border-light) var(--os-border-dark) var(--os-border-dark) var(--os-border-light) !important;
  box-shadow: none !important;
  border-radius: 0px !important;`,
        active: `border-color: var(--os-border-dark) var(--os-border-light) var(--os-border-light) var(--os-border-dark) !important;
  box-shadow: none !important;`,
      };
    case 'mwm':
      return {
        normal: `background: #CCCCCC !important;
  border-top: 2px solid #FFFFFF !important;
  border-left: 2px solid #FFFFFF !important;
  border-right: 2px solid #6B6B6B !important;
  border-bottom: 2px solid #6B6B6B !important;
  box-shadow: none !important;
  border-radius: 0px !important;`,
        hover: `background: #D6E2E2 !important;
  border-top: 2px solid #FFFFFF !important;
  border-left: 2px solid #FFFFFF !important;
  border-right: 2px solid #3C5E60 !important;
  border-bottom: 2px solid #3C5E60 !important;`,
        active: `background: #B8B8B8 !important;
  border-top: 2px solid #6B6B6B !important;
  border-left: 2px solid #6B6B6B !important;
  border-right: 2px solid #FFFFFF !important;
  border-bottom: 2px solid #FFFFFF !important;
  box-shadow: none !important;`,
      };
    case 'win31':
      return {
        normal: `background: #C0C0C0 !important;
  border: 1px solid #000000 !important;
  box-shadow: inset 2px 2px 0 #FFFFFF, inset -2px -2px 0 #808080 !important;
  border-radius: var(--os-btn-radius) !important;`,
        active: `background: #C0C0C0 !important;
  box-shadow: inset 1px 1px 0 #808080 !important;`,
      };
    case 'win9x':
      return {
        normal: `background: #C0C0C0 !important;
  border-top: 1px solid #FFFFFF !important;
  border-left: 1px solid #FFFFFF !important;
  border-right: 1px solid #000000 !important;
  border-bottom: 1px solid #000000 !important;
  box-shadow: inset 1px 1px 0 #DFDFDF, inset -1px -1px 0 #808080 !important;
  border-radius: 0px !important;`,
        active: `background: #C0C0C0 !important;
  border: 1px solid #000000 !important;
  box-shadow: inset 1px 1px 0 #808080, inset -1px -1px 0 #808080 !important;`,
      };
    case 'win2k':
      return {
        normal: `background: #D4D0C8 !important;
  border-top: 1px solid #FFFFFF !important;
  border-left: 1px solid #FFFFFF !important;
  border-right: 1px solid #404040 !important;
  border-bottom: 1px solid #404040 !important;
  box-shadow: inset 1px 1px 0 #ECE9E2, inset -1px -1px 0 #808080 !important;
  border-radius: 0px !important;`,
        active: `background: #D4D0C8 !important;
  border: 1px solid #000000 !important;
  box-shadow: inset 1px 1px 0 #808080, inset -1px -1px 0 #808080 !important;`,
      };
    case 'amiga39':
      return {
        normal: `background: linear-gradient(180deg, #C2C2C2 0%, #B2B2B2 60%, #A6A6A6 100%) !important;
  border: 1px solid #000000 !important;
  box-shadow: inset 2px 2px 0 #FFFFFF, inset -2px -2px 0 #555555 !important;
  border-radius: 0px !important;`,
        active: `background: #6688BB !important;
  color: #FFFFFF !important;
  box-shadow: inset 2px 2px 0 #334C70, inset -1px -1px 0 #FFFFFF !important;`,
      };
    case 'wmaker':
      return {
        normal: `background: linear-gradient(180deg, #C6C4C8 0%, #AEAAAE 60%, #9A969C 100%) !important;
  border-top: 1px solid #F4F4F6 !important;
  border-left: 1px solid #F4F4F6 !important;
  border-right: 1px solid #000000 !important;
  border-bottom: 1px solid #000000 !important;
  box-shadow: inset -1px -1px 0 #5A5A60 !important;
  border-radius: 0px !important;`,
        active: `background: linear-gradient(180deg, #8E8A90 0%, #A4A0A6 100%) !important;
  border-top: 1px solid #000000 !important;
  border-left: 1px solid #000000 !important;
  border-right: 1px solid #F4F4F6 !important;
  border-bottom: 1px solid #F4F4F6 !important;
  box-shadow: inset 1px 1px 0 #5A5A60 !important;`,
      };
    case 'bluecurve':
      return {
        normal: `background: linear-gradient(180deg, #F7F7F7 0%, #EAEAEA 52%, #D7D7D7 100%) !important;
  border: 1px solid #7A7A7A !important;
  box-shadow: inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #C0C0C0 !important;
  border-radius: var(--os-btn-radius) !important;`,
        hover: `background: linear-gradient(180deg, #FFFFFF 0%, #EEF2F9 52%, #DDE5F2 100%) !important;
  border-color: #466FA8 !important;
  box-shadow: inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #B8C8DF !important;`,
        active: `background: linear-gradient(180deg, #CECECE 0%, #DFDFDF 100%) !important;
  border-color: #3E67A3 !important;
  box-shadow: inset 1px 1px 2px rgba(0, 0, 0, 0.22) !important;`,
      };
    case 'nextstep':
      return {
        normal: `background: linear-gradient(180deg, #C8C8C8 0%, #AAAAAA 60%, #929292 100%) !important;
  border-top: 1px solid #FFFFFF !important;
  border-left: 1px solid #FFFFFF !important;
  border-right: 1px solid #000000 !important;
  border-bottom: 1px solid #000000 !important;
  box-shadow: inset -1px -1px 0 #555555 !important;
  border-radius: 0px !important;`,
        active: `background: linear-gradient(180deg, #888888 0%, #A4A4A4 100%) !important;
  border-top: 1px solid #000000 !important;
  border-left: 1px solid #000000 !important;
  border-right: 1px solid #FFFFFF !important;
  border-bottom: 1px solid #FFFFFF !important;
  box-shadow: inset 1px 1px 0 #555555 !important;`,
      };
    case 'openstep':
      return {
        normal: `background: linear-gradient(180deg, #DFDFDF 0%, #C6C6C6 60%, #B4B4B4 100%) !important;
  border-top: 1px solid #FFFFFF !important;
  border-left: 1px solid #FFFFFF !important;
  border-right: 1px solid #000000 !important;
  border-bottom: 1px solid #000000 !important;
  box-shadow: inset -1px -1px 0 #6A6A6A !important;
  border-radius: 0px !important;`,
        active: `background: linear-gradient(180deg, #A4A4A4 0%, #BEBEBE 100%) !important;
  border-top: 1px solid #000000 !important;
  border-left: 1px solid #000000 !important;
  border-right: 1px solid #FFFFFF !important;
  border-bottom: 1px solid #FFFFFF !important;
  box-shadow: inset 1px 1px 0 #6A6A6A !important;`,
      };
    case 'kde1':
      return {
        normal: `background: var(--os-window-bg) !important;
  border-top: 1px solid #FFFFFF !important;
  border-left: 1px solid #FFFFFF !important;
  border-right: 1px solid #585858 !important;
  border-bottom: 1px solid #585858 !important;
  box-shadow: inset -1px -1px 0 #8E8E8E !important;
  border-radius: 0px !important;`,
        active: `background: #B8B8B8 !important;
  border-top: 1px solid #585858 !important;
  border-left: 1px solid #585858 !important;
  border-right: 1px solid #FFFFFF !important;
  border-bottom: 1px solid #FFFFFF !important;
  box-shadow: inset 1px 1px 0 #8E8E8E !important;`,
      };
    case 'blackbox':
      return {
        normal: `background: linear-gradient(180deg, #323945 0%, #242932 100%) !important;
  border: 1px solid var(--os-border-outer) !important;
  box-shadow: inset 1px 1px 0 var(--os-border-light), inset -1px -1px 0 var(--os-border-dark) !important;
  border-radius: 0px !important;`,
        active: `background: linear-gradient(180deg, #1E232B 0%, #2B313C 100%) !important;
  box-shadow: inset 1px 1px 0 var(--os-border-dark), inset -1px -1px 0 var(--os-border-light) !important;`,
      };
    case 'openbox':
      return {
        normal: `background: linear-gradient(180deg, #ECEEF1 0%, #DCDFE4 55%, #CFD3DA 100%) !important;
  border: 1px solid #6E7682 !important;
  box-shadow: inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #B6BCC6 !important;
  border-radius: 1px !important;`,
        hover: `background: linear-gradient(180deg, #F5F7FA 0%, #E5E9F0 55%, #D8DDE6 100%) !important;
  border-color: #3E5C7C !important;
  box-shadow: inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #A8B8CC !important;`,
        active: `background: linear-gradient(180deg, #C4C9D2 0%, #D2D6DE 100%) !important;
  border-color: #2E455E !important;
  box-shadow: inset 1px 1px 2px rgba(0, 0, 0, 0.2) !important;`,
      };
    case 'workplace':
      return {
        normal: `background: linear-gradient(180deg, #E8ECF0 0%, #D6DBE0 55%, #C6CCD4 100%) !important;
  border: 1px solid #2F3A45 !important;
  box-shadow: inset 1px 1px 0 #F4F7FA, inset -1px -1px 0 #7A8694 !important;
  border-radius: 1px !important;`,
        hover: `background: linear-gradient(180deg, #F0F4F8 0%, #DFE5EC 55%, #CFD6E0 100%) !important;
  border-color: #2B4C6F !important;
  box-shadow: inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #6E7E90 !important;`,
        active: `background: linear-gradient(180deg, #B8C0CA 0%, #C8CFD8 100%) !important;
  border-color: #1F2833 !important;
  box-shadow: inset 1px 1px 0 #6C7784, inset -1px -1px 0 #F2F5F8 !important;`,
      };
    case 'riscos':
      return {
        normal: `background: linear-gradient(180deg, #DADAD4 0%, #CCCCCC 55%, #BFBFB8 100%) !important;
  border-top: 2px solid #F4F4F0 !important;
  border-left: 2px solid #F4F4F0 !important;
  border-right: 2px solid #555550 !important;
  border-bottom: 2px solid #555550 !important;
  box-shadow: inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #8A8A84, 0 0 0 1px #000000 !important;
  border-radius: 0px !important;`,
        hover: `background: linear-gradient(180deg, #E4E4DC 0%, #D5D5CE 55%, #C8C8C0 100%) !important;
  box-shadow: inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #7E7E78, 0 0 0 1px #000000 !important;`,
        active: `background: #B4B4AC !important;
  border-top: 2px solid #555550 !important;
  border-left: 2px solid #555550 !important;
  border-right: 2px solid #F4F4F0 !important;
  border-bottom: 2px solid #F4F4F0 !important;
  box-shadow: inset 1px 1px 0 #7A7A74, inset -1px -1px 0 #FFFFFF, 0 0 0 1px #000000 !important;`,
      };
    case 'ataritos':
      return {
        normal: `background: #EBEEEB !important;
  color: #000000 !important;
  border: 1px solid #000000 !important;
  box-shadow: inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #9BA39B, 1px 1px 0 #000000 !important;
  border-radius: 0px !important;`,
        hover: `background: #FFFFFF !important;
  color: #000000 !important;
  border: 1px solid #000000 !important;
  box-shadow: 1px 1px 0 #000000 !important;`,
        active: `background: #000000 !important;
  color: #FFFFFF !important;
  border: 1px solid #000000 !important;
  box-shadow: none !important;`,
      };
    case 'fvwm2':
      return {
        normal: `background: linear-gradient(180deg, #4B504C 0%, #383D39 100%) !important;
  color: #00E66A !important;
  border-top: 2px solid #78827C !important;
  border-left: 2px solid #78827C !important;
  border-right: 2px solid #161917 !important;
  border-bottom: 2px solid #161917 !important;
  box-shadow: none !important;
  border-radius: 0px !important;`,
        hover: `background: linear-gradient(180deg, #007A39 0%, #005829 100%) !important;
  color: #D8FFE8 !important;
  border-top: 2px solid #52FF9C !important;
  border-left: 2px solid #52FF9C !important;
  border-right: 2px solid #003819 !important;
  border-bottom: 2px solid #003819 !important;`,
        active: `background: #00DD66 !important;
  color: #000000 !important;
  border-top: 2px solid #007032 !important;
  border-left: 2px solid #007032 !important;
  border-right: 2px solid #68FFA8 !important;
  border-bottom: 2px solid #68FFA8 !important;
  box-shadow: none !important;`,
      };
    default:
      return {
        normal: `background: var(--os-window-bg) !important;
  border: 1px solid var(--os-border-outer) !important;
  box-shadow: var(--os-bevel-outset) !important;
  border-radius: var(--os-btn-radius) !important;`,
        active: `box-shadow: var(--os-bevel-inset) !important;`,
      };
  }
}

function buildTitlebarHeadingCSS(theme: OSTheme): { barCSS: string; headingCSS: string } {
  const titlebarBg = getTitlebarBackgroundCSS(theme);

  if (theme.titlebarStyle === 'kwm-frame') {
    return {
      barCSS: `background: var(--os-window-bg) !important;
  color: var(--os-text) !important;
  padding: 2px 6px !important;
  box-shadow: inset 1px 1px 0 var(--os-border-light), inset -1px -1px 0 var(--os-border-dark) !important;`,
      headingCSS: `flex: 1 1 auto !important;
  padding: 1px 8px !important;
  background: linear-gradient(90deg, var(--os-titlebar-bg) 0%, var(--os-titlebar-end) 100%) !important;
  color: var(--os-titlebar-text) !important;
  border-top: 1px solid var(--os-border-dark) !important;
  border-left: 1px solid var(--os-border-dark) !important;
  border-right: 1px solid var(--os-border-light) !important;
  border-bottom: 1px solid var(--os-border-light) !important;`,
    };
  }

  if (theme.titlebarStyle === 'blackbox-label') {
    return {
      barCSS: `background: var(--os-window-bg) !important;
  color: var(--os-titlebar-text) !important;
  padding: 2px 5px !important;
  box-shadow: inset 1px 1px 0 var(--os-border-light), inset -1px -1px 0 var(--os-border-dark) !important;`,
      headingCSS: `flex: 1 1 auto !important;
  padding: 1px 8px !important;
  background: linear-gradient(180deg, var(--os-titlebar-bg) 0%, var(--os-titlebar-end) 100%) !important;
  color: var(--os-titlebar-text) !important;
  border-top: 1px solid var(--os-border-light) !important;
  border-left: 1px solid var(--os-border-light) !important;
  border-right: 1px solid var(--os-border-dark) !important;
  border-bottom: 1px solid var(--os-border-dark) !important;`,
    };
  }

  if (theme.titlebarStyle === 'mwm-frame') {
    return {
      barCSS: `background: var(--os-titlebar-bg) !important;
  color: var(--os-titlebar-text) !important;
  padding: 2px 4px !important;
  box-shadow: inset 1px 1px 0 #A6D2D4, inset -1px -1px 0 #2F4F50 !important;`,
      headingCSS: `flex: 1 1 auto !important;
  text-align: center !important;
  padding: 1px 8px !important;
  background: var(--os-titlebar-bg) !important;
  color: var(--os-titlebar-text) !important;
  border-top: 1px solid #A6D2D4 !important;
  border-left: 1px solid #A6D2D4 !important;
  border-right: 1px solid #2F4F50 !important;
  border-bottom: 1px solid #2F4F50 !important;`,
    };
  }

  if (theme.titlebarStyle === 'fvwm2') {
    return {
      barCSS: `background: var(--os-titlebar-bg) !important;
  color: var(--os-titlebar-text) !important;
  padding: 2px 4px !important;
  box-shadow: inset 1px 1px 0 #68FFA8, inset -1px -1px 0 #007032 !important;`,
      headingCSS: `flex: 1 1 auto !important;
  text-align: center !important;
  padding: 1px 8px !important;
  background: var(--os-titlebar-bg) !important;
  color: var(--os-titlebar-text) !important;
  border-top: 1px solid #68FFA8 !important;
  border-left: 1px solid #68FFA8 !important;
  border-right: 1px solid #007032 !important;
  border-bottom: 1px solid #007032 !important;`,
    };
  }

  const isStripedPlate =
    theme.titlebarStyle === 'mac-pinstripe' ||
    theme.titlebarStyle === 'gem-stripe' ||
    theme.titlebarStyle === 'twm-bars';

  if (theme.titlebarStyle === 'gem-stripe') {
    return {
      barCSS: `${titlebarBg}
  color: var(--os-titlebar-text) !important;
  padding: 2px 4px !important;
  box-shadow: none !important;`,
      headingCSS: `flex: 0 1 auto !important;
  margin: 0 auto !important;
  padding: 1px 10px !important;
  background: #FFFFFF !important;
  color: var(--os-titlebar-text) !important;
  border-left: 1px solid #000000 !important;
  border-right: 1px solid #000000 !important;`,
    };
  }

  return {
    barCSS: `${titlebarBg}
  color: var(--os-titlebar-text) !important;
  padding: 3px 10px !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.3) !important;`,
    headingCSS: `padding: ${isStripedPlate ? '1px 8px' : '0'} !important;
  background: ${isStripedPlate ? 'var(--os-titlebar-bg)' : 'transparent'} !important;
  color: var(--os-titlebar-text) !important;
  border: none !important;`,
  };
}

function svgToDataUri(svg: string): string {
  const clean = svg
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/#/g, '%23')
    .replace(/</g, '%3C')
    .replace(/>/g, '%3E');
  return `url("data:image/svg+xml,${clean}")`;
}

interface GadgetSvgSpec {
  width: number;
  height: number;
  svg: string;
}

function getInfoboxTitlebarGadgets(theme: OSTheme): {
  left: GadgetSvgSpec | null;
  right: GadgetSvgSpec;
} {
  switch (theme.id) {
    case 'beos':
      return {
        left: {
          width: 15,
          height: 15,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='15' height='15' viewBox='0 0 15 15'><rect x='0.5' y='0.5' width='14' height='14' fill='#FFCC00' stroke='#594400'/><path d='M1.5 13.5V1.5H13.5' fill='none' stroke='#FFF8B8'/><path d='M13.5 1.5V13.5H1.5' fill='none' stroke='#9E7800'/><rect x='3.5' y='3.5' width='8' height='8' fill='#FFD52A' stroke='#8A6800'/><path d='M4.5 10.5V4.5H10.5' fill='none' stroke='#FFF8B8'/></svg>`,
        },
        right: {
          width: 15,
          height: 15,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='15' height='15' viewBox='0 0 15 15'><rect x='0.5' y='0.5' width='14' height='14' fill='#FFCC00' stroke='#594400'/><path d='M1.5 13.5V1.5H13.5' fill='none' stroke='#FFF8B8'/><path d='M13.5 1.5V13.5H1.5' fill='none' stroke='#9E7800'/><rect x='5.5' y='5.5' width='7' height='7' fill='#FFCC00' stroke='#594400'/><rect x='2.5' y='2.5' width='5' height='5' fill='#FFE875' stroke='#594400'/></svg>`,
        },
      };
    case 'win9x':
    case 'win2k': {
      const face = theme.id === 'win2k' ? '#D4D0C8' : '#C0C0C0';
      const darkOuter = theme.id === 'win2k' ? '#404040' : '#000000';
      const innerLight = theme.id === 'win2k' ? '#ECE9E2' : '#DFDFDF';
      const docAccent = theme.id === 'win9x' ? '#008080' : '#3A6EA5';
      return {
        left: {
          width: 14,
          height: 14,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 14 14'><rect x='1' y='2' width='12' height='10' fill='#FFFFFF' stroke='#000000'/><rect x='2' y='3' width='10' height='2' fill='${docAccent}'/><line x1='3' y1='7' x2='10' y2='7' stroke='#808080'/><line x1='3' y1='9' x2='8' y2='9' stroke='#808080'/></svg>`,
        },
        right: {
          width: 50,
          height: 14,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='50' height='14' viewBox='0 0 50 14'>
            <g transform='translate(0,0)'><rect x='0' y='0' width='16' height='14' fill='${face}'/><path d='M0.5 13.5V0.5H15.5' fill='none' stroke='#FFFFFF'/><path d='M15.5 0.5V13.5H0.5' fill='none' stroke='${darkOuter}'/><path d='M1.5 12.5V1.5H14.5' fill='none' stroke='${innerLight}'/><path d='M14.5 1.5V12.5H1.5' fill='none' stroke='#808080'/><rect x='4' y='9' width='6' height='2' fill='#000000'/></g>
            <g transform='translate(16,0)'><rect x='0' y='0' width='16' height='14' fill='${face}'/><path d='M0.5 13.5V0.5H15.5' fill='none' stroke='#FFFFFF'/><path d='M15.5 0.5V13.5H0.5' fill='none' stroke='${darkOuter}'/><path d='M1.5 12.5V1.5H14.5' fill='none' stroke='${innerLight}'/><path d='M14.5 1.5V12.5H1.5' fill='none' stroke='#808080'/><rect x='3.5' y='3' width='9' height='8' fill='none' stroke='#000000'/><rect x='3.5' y='3' width='9' height='2' fill='#000000'/></g>
            <g transform='translate(34,0)'><rect x='0' y='0' width='16' height='14' fill='${face}'/><path d='M0.5 13.5V0.5H15.5' fill='none' stroke='#FFFFFF'/><path d='M15.5 0.5V13.5H0.5' fill='none' stroke='${darkOuter}'/><path d='M1.5 12.5V1.5H14.5' fill='none' stroke='${innerLight}'/><path d='M14.5 1.5V12.5H1.5' fill='none' stroke='#808080'/><path d='M5 4L11 10M11 4L5 10' stroke='#000000' stroke-width='1.5' stroke-linecap='square'/></g>
          </svg>`,
        },
      };
    }
    case 'win31':
      return {
        left: {
          width: 18,
          height: 17,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='18' height='17' viewBox='0 0 18 17'><rect x='0.5' y='0.5' width='17' height='16' fill='#C0C0C0' stroke='#000000'/><rect x='4.5' y='7.5' width='10' height='3' fill='#808080'/><rect x='3.5' y='6.5' width='10' height='3' fill='#FFFFFF' stroke='#000000'/></svg>`,
        },
        right: {
          width: 35,
          height: 17,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='35' height='17' viewBox='0 0 35 17'>
            <g transform='translate(0,0)'><rect x='0.5' y='0.5' width='17' height='16' fill='#C0C0C0' stroke='#000000'/><path d='M1.5 15.5V1.5H16.5' fill='none' stroke='#FFFFFF'/><path d='M16.5 1.5V15.5H1.5' fill='none' stroke='#808080'/><polygon points='5,6 13,6 9,11' fill='#000000'/></g>
            <g transform='translate(17,0)'><rect x='0.5' y='0.5' width='17' height='16' fill='#C0C0C0' stroke='#000000'/><path d='M1.5 15.5V1.5H16.5' fill='none' stroke='#FFFFFF'/><path d='M16.5 1.5V15.5H1.5' fill='none' stroke='#808080'/><polygon points='9,6 5,11 13,11' fill='#000000'/></g>
          </svg>`,
        },
      };
    case 'os2':
      return {
        left: {
          width: 15,
          height: 15,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='15' height='15' viewBox='0 0 15 15'><rect x='0.5' y='0.5' width='14' height='14' fill='#CCCCCC' stroke='#202020'/><path d='M1.5 13.5V1.5H13.5' fill='none' stroke='#FFFFFF'/><path d='M13.5 1.5V13.5H1.5' fill='none' stroke='#707070'/><rect x='3' y='3' width='9' height='9' fill='#FFFFFF' stroke='#202020'/><rect x='3.5' y='3.5' width='8' height='2' fill='#004080'/><line x1='5' y1='7.5' x2='10' y2='7.5' stroke='#202020'/><line x1='5' y1='9.5' x2='10' y2='9.5' stroke='#202020'/></svg>`,
        },
        right: {
          width: 49,
          height: 15,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='49' height='15' viewBox='0 0 49 15'>
            <g transform='translate(0,0)'><rect x='0.5' y='0.5' width='14' height='14' fill='#D0D0D0' stroke='#202020'/><path d='M1.5 13.5V1.5H13.5' fill='none' stroke='#FFFFFF'/><path d='M13.5 1.5V13.5H1.5' fill='none' stroke='#707070'/><rect x='5' y='8.5' width='5' height='4' fill='#FFFFFF' stroke='#202020'/></g>
            <g transform='translate(17,0)'><rect x='0.5' y='0.5' width='14' height='14' fill='#D0D0D0' stroke='#202020'/><path d='M1.5 13.5V1.5H13.5' fill='none' stroke='#FFFFFF'/><path d='M13.5 1.5V13.5H1.5' fill='none' stroke='#707070'/><rect x='3' y='3' width='9' height='9' fill='#FFFFFF' stroke='#202020'/><rect x='3.5' y='3.5' width='8' height='2.5' fill='#004080'/></g>
            <g transform='translate(34,0)'><rect x='0.5' y='0.5' width='14' height='14' fill='#D0D0D0' stroke='#202020'/><path d='M1.5 13.5V1.5H13.5' fill='none' stroke='#FFFFFF'/><path d='M13.5 1.5V13.5H1.5' fill='none' stroke='#707070'/><path d='M4.5 4.5L10.5 10.5M10.5 4.5L4.5 10.5' stroke='#111111' stroke-width='1.8' stroke-linecap='square'/></g>
          </svg>`,
        },
      };
    case 'workplace':
      return {
        left: {
          width: 15,
          height: 15,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='15' height='15' viewBox='0 0 15 15'><rect x='0.5' y='0.5' width='14' height='14' fill='#D6DBE0' stroke='#2F3A45'/><path d='M1.5 13.5V1.5H13.5' fill='none' stroke='#F4F7FA'/><path d='M13.5 1.5V13.5H1.5' fill='none' stroke='#7A8694'/><rect x='3' y='6' width='9' height='3' fill='#1B344D'/></svg>`,
        },
        right: {
          width: 49,
          height: 15,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='49' height='15' viewBox='0 0 49 15'>
            <g transform='translate(0,0)'><rect x='0.5' y='0.5' width='14' height='14' fill='#D6DBE0' stroke='#2F3A45'/><path d='M1.5 13.5V1.5H13.5' fill='none' stroke='#F4F7FA'/><path d='M13.5 1.5V13.5H1.5' fill='none' stroke='#7A8694'/><rect x='5' y='5' width='5' height='5' fill='#FFFFFF' stroke='#1B344D' stroke-width='1.3'/></g>
            <g transform='translate(17,0)'><rect x='0.5' y='0.5' width='14' height='14' fill='#D6DBE0' stroke='#2F3A45'/><path d='M1.5 13.5V1.5H13.5' fill='none' stroke='#F4F7FA'/><path d='M13.5 1.5V13.5H1.5' fill='none' stroke='#7A8694'/><rect x='3' y='3.5' width='9' height='8' fill='#FFFFFF' stroke='#1B344D'/><rect x='3.5' y='4' width='8' height='2' fill='#2B4C6F'/></g>
            <g transform='translate(34,0)'><rect x='0.5' y='0.5' width='14' height='14' fill='#D6DBE0' stroke='#2F3A45'/><path d='M1.5 13.5V1.5H13.5' fill='none' stroke='#F4F7FA'/><path d='M13.5 1.5V13.5H1.5' fill='none' stroke='#7A8694'/><path d='M4.5 4.5L10.5 10.5M10.5 4.5L4.5 10.5' stroke='#121820' stroke-width='1.7' stroke-linecap='square'/></g>
          </svg>`,
        },
      };
    case 'amigaos39':
      return {
        left: {
          width: 15,
          height: 15,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='15' height='15' viewBox='0 0 15 15'><rect x='0.5' y='0.5' width='14' height='14' fill='#B2B2B2' stroke='#000000'/><path d='M1.5 13.5V1.5H13.5' fill='none' stroke='#FFFFFF'/><path d='M13.5 1.5V13.5H1.5' fill='none' stroke='#555555'/><rect x='5' y='5' width='5' height='5' fill='#000000'/></svg>`,
        },
        right: {
          width: 32,
          height: 15,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='32' height='15' viewBox='0 0 32 15'>
            <g transform='translate(0,0)'><rect x='0.5' y='0.5' width='14' height='14' fill='#B2B2B2' stroke='#000000'/><path d='M1.5 13.5V1.5H13.5' fill='none' stroke='#FFFFFF'/><path d='M13.5 1.5V13.5H1.5' fill='none' stroke='#555555'/><rect x='3' y='3' width='9' height='9' fill='none' stroke='#000000'/><rect x='3' y='3' width='4' height='4' fill='#FFFFFF' stroke='#000000'/></g>
            <g transform='translate(17,0)'><rect x='0.5' y='0.5' width='14' height='14' fill='#B2B2B2' stroke='#000000'/><path d='M1.5 13.5V1.5H13.5' fill='none' stroke='#FFFFFF'/><path d='M13.5 1.5V13.5H1.5' fill='none' stroke='#555555'/><rect x='3' y='3' width='6' height='5' fill='#555555' stroke='#000000'/><rect x='6' y='7' width='6' height='5' fill='#FFFFFF' stroke='#000000'/></g>
          </svg>`,
        },
      };
    case 'nextstep':
      return {
        left: {
          width: 15,
          height: 14,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='15' height='14' viewBox='0 0 15 14'><rect x='0' y='0' width='15' height='14' fill='#AAAAAA'/><path d='M0.5 13.5V0.5H14.5' fill='none' stroke='#FFFFFF'/><path d='M14.5 0.5V13.5H0.5' fill='none' stroke='#000000'/><path d='M13.5 1.5V12.5H1.5' fill='none' stroke='#555555'/><rect x='3.5' y='3.5' width='8' height='7' fill='#FFFFFF' stroke='#000000'/><rect x='4' y='4' width='7' height='2' fill='#000000'/></svg>`,
        },
        right: {
          width: 32,
          height: 14,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='32' height='14' viewBox='0 0 32 14'>
            <g transform='translate(0,0)'><rect x='0' y='0' width='15' height='14' fill='#AAAAAA'/><path d='M0.5 13.5V0.5H14.5' fill='none' stroke='#FFFFFF'/><path d='M14.5 0.5V13.5H0.5' fill='none' stroke='#000000'/><path d='M13.5 1.5V12.5H1.5' fill='none' stroke='#555555'/><rect x='3.5' y='3' width='8' height='8' fill='none' stroke='#000000' stroke-width='1.5'/></g>
            <g transform='translate(17,0)'><rect x='0' y='0' width='15' height='14' fill='#AAAAAA'/><path d='M0.5 13.5V0.5H14.5' fill='none' stroke='#FFFFFF'/><path d='M14.5 0.5V13.5H0.5' fill='none' stroke='#000000'/><path d='M13.5 1.5V12.5H1.5' fill='none' stroke='#555555'/><path d='M4.5 4L10.5 10M10.5 4L4.5 10' stroke='#000000' stroke-width='1.7' stroke-linecap='square'/></g>
          </svg>`,
        },
      };
    case 'openstep':
      return {
        left: {
          width: 15,
          height: 14,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='15' height='14' viewBox='0 0 15 14'><rect x='0.5' y='0.5' width='14' height='13' fill='#FFFFFF' stroke='#000000'/><rect x='1' y='1' width='6' height='3' fill='#1E7E8C'/><rect x='7' y='1' width='7' height='3' fill='#D8A820'/><line x1='1' y1='4' x2='14' y2='4' stroke='#000000'/></svg>`,
        },
        right: {
          width: 32,
          height: 14,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='32' height='14' viewBox='0 0 32 14'>
            <g transform='translate(0,0)'><rect x='0.5' y='0.5' width='14' height='13' fill='#6E70A0' stroke='#000000'/><path d='M1.5 12.5V1.5H13.5' fill='none' stroke='#C4C6EA'/><path d='M13.5 1.5V12.5H1.5' fill='none' stroke='#26284C'/><rect x='3.5' y='3' width='8' height='8' fill='none' stroke='#FFFFFF' stroke-width='1.5'/></g>
            <g transform='translate(17,0)'><rect x='0.5' y='0.5' width='14' height='13' fill='#6E70A0' stroke='#000000'/><path d='M1.5 12.5V1.5H13.5' fill='none' stroke='#C4C6EA'/><path d='M13.5 1.5V12.5H1.5' fill='none' stroke='#26284C'/><path d='M4.5 4L10.5 10M10.5 4L4.5 10' stroke='#FFFFFF' stroke-width='1.7' stroke-linecap='square'/></g>
          </svg>`,
        },
      };
    case 'windowmaker':
      return {
        left: {
          width: 15,
          height: 15,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='15' height='15' viewBox='0 0 15 15'><rect x='0' y='0' width='15' height='15' fill='#AEAAAE'/><path d='M0.5 14.5V0.5H14.5' fill='none' stroke='#F4F4F6'/><path d='M14.5 0.5V14.5H0.5' fill='none' stroke='#000000'/><path d='M13.5 1.5V13.5H1.5' fill='none' stroke='#5A5A60'/><rect x='3.5' y='4' width='8' height='7' fill='#FFFFFF' stroke='#000000'/><rect x='4' y='4.5' width='7' height='2' fill='#000000'/></svg>`,
        },
        right: {
          width: 15,
          height: 15,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='15' height='15' viewBox='0 0 15 15'><rect x='0' y='0' width='15' height='15' fill='#AEAAAE'/><path d='M0.5 14.5V0.5H14.5' fill='none' stroke='#F4F4F6'/><path d='M14.5 0.5V14.5H0.5' fill='none' stroke='#000000'/><path d='M13.5 1.5V13.5H1.5' fill='none' stroke='#5A5A60'/><path d='M4.5 4.5L10.5 10.5M10.5 4.5L4.5 10.5' stroke='#111111' stroke-width='1.75' stroke-linecap='square'/></svg>`,
        },
      };
    case 'macos85':
      return {
        left: {
          width: 17,
          height: 17,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='17' height='17' viewBox='0 0 17 17'><rect x='0' y='0' width='17' height='17' fill='#CCCCCC'/><rect x='2.5' y='2.5' width='12' height='12' fill='#D8D8D8' stroke='#333333'/><path d='M3.5 13.5V3.5H13.5' fill='none' stroke='#FFFFFF'/><path d='M13.5 3.5V13.5H3.5' fill='none' stroke='#777777'/></svg>`,
        },
        right: {
          width: 33,
          height: 17,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='33' height='17' viewBox='0 0 33 17'><rect x='0' y='0' width='33' height='17' fill='#CCCCCC'/>
            <g transform='translate(2,2)'><rect x='0.5' y='0.5' width='12' height='12' fill='#D8D8D8' stroke='#333333'/><path d='M1.5 11.5V1.5H11.5' fill='none' stroke='#FFFFFF'/><path d='M11.5 1.5V11.5H1.5' fill='none' stroke='#777777'/><rect x='2.5' y='2.5' width='5' height='5' fill='#EEEEEE' stroke='#222222'/></g>
            <g transform='translate(18,2)'><rect x='0.5' y='0.5' width='12' height='12' fill='#D8D8D8' stroke='#333333'/><path d='M1.5 11.5V1.5H11.5' fill='none' stroke='#FFFFFF'/><path d='M11.5 1.5V11.5H1.5' fill='none' stroke='#777777'/><rect x='2' y='5' width='9' height='3' fill='#FFFFFF' stroke='#222222'/></g>
          </svg>`,
        },
      };
    case 'cdemotif':
    case 'motif':
    case 'fvwm': {
      const bg = theme.id === 'fvwm' ? '#00DD66' : theme.id === 'motif' ? '#5F9EA0' : theme.windowBg;
      const hi = theme.id === 'fvwm' ? '#68FFA8' : theme.id === 'motif' ? '#A6D2D4' : theme.borderLight;
      const sh = theme.id === 'fvwm' ? '#007032' : theme.id === 'motif' ? '#2F4F50' : theme.borderDark;
      return {
        left: {
          width: 17,
          height: 17,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='17' height='17' viewBox='0 0 17 17'><rect x='0' y='0' width='17' height='17' fill='${bg}'/><path d='M1 16V1H16' fill='none' stroke='${hi}' stroke-width='2'/><path d='M16 1V16H1' fill='none' stroke='${sh}' stroke-width='2'/><rect x='4' y='7' width='9' height='3' fill='${bg}'/><path d='M4 10V7H13' fill='none' stroke='${hi}'/><path d='M13 7V10H4' fill='none' stroke='${sh}'/></svg>`,
        },
        right: {
          width: 36,
          height: 17,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='36' height='17' viewBox='0 0 36 17'>
            <g transform='translate(0,0)'><rect x='0' y='0' width='17' height='17' fill='${bg}'/><path d='M1 16V1H16' fill='none' stroke='${hi}' stroke-width='2'/><path d='M16 1V16H1' fill='none' stroke='${sh}' stroke-width='2'/><rect x='6.5' y='6.5' width='4' height='4' fill='${bg}'/><path d='M6.5 10.5V6.5H10.5' fill='none' stroke='${hi}'/><path d='M10.5 6.5V10.5H6.5' fill='none' stroke='${sh}'/></g>
            <g transform='translate(19,0)'><rect x='0' y='0' width='17' height='17' fill='${bg}'/><path d='M1 16V1H16' fill='none' stroke='${hi}' stroke-width='2'/><path d='M16 1V16H1' fill='none' stroke='${sh}' stroke-width='2'/><path d='M4.5 12.5V4.5H12.5' fill='none' stroke='${hi}' stroke-width='1.5'/><path d='M12.5 4.5V12.5H4.5' fill='none' stroke='${sh}' stroke-width='1.5'/></g>
          </svg>`,
        },
      };
    }
    case 'javaos':
      return {
        left: null,
        right: {
          width: 58,
          height: 17,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='58' height='17' viewBox='0 0 58 17'>
            <g transform='translate(0,0)'><circle cx='8.5' cy='8.5' r='8' fill='#DFDFF0' stroke='#666699'/><line x1='5' y1='8.5' x2='12' y2='8.5' stroke='#222244' stroke-width='1.5'/></g>
            <g transform='translate(20,0)'><circle cx='8.5' cy='8.5' r='8' fill='#DFDFF0' stroke='#666699'/><rect x='5' y='5' width='7' height='7' fill='none' stroke='#222244' stroke-width='1.3'/></g>
            <g transform='translate(40,0)'><circle cx='8.5' cy='8.5' r='8' fill='#DFDFF0' stroke='#666699'/><path d='M5.5 5.5L11.5 11.5M11.5 5.5L5.5 11.5' stroke='#222244' stroke-width='1.4'/></g>
          </svg>`,
        },
      };
    case 'bluecurve':
      return {
        left: {
          width: 15,
          height: 15,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='15' height='15' viewBox='0 0 15 15'><rect x='0.5' y='0.5' width='14' height='14' rx='2' fill='#4B74B2' stroke='#1E375B'/><rect x='4' y='4.5' width='7' height='6' fill='none' stroke='#FFFFFF'/><rect x='4' y='4.5' width='7' height='2' fill='#FFFFFF'/></svg>`,
        },
        right: {
          width: 51,
          height: 15,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='51' height='15' viewBox='0 0 51 15'>
            <g transform='translate(0,0)'><rect x='0.5' y='0.5' width='14' height='14' rx='2' fill='#4B74B2' stroke='#1E375B'/><rect x='4' y='10' width='7' height='2' fill='#FFFFFF'/></g>
            <g transform='translate(18,0)'><rect x='0.5' y='0.5' width='14' height='14' rx='2' fill='#4B74B2' stroke='#1E375B'/><rect x='3.5' y='3.5' width='8' height='8' fill='none' stroke='#FFFFFF'/><rect x='3.5' y='3.5' width='8' height='2' fill='#FFFFFF'/></g>
            <g transform='translate(36,0)'><rect x='0.5' y='0.5' width='14' height='14' rx='2' fill='#4B74B2' stroke='#1E375B'/><path d='M4.5 4.5L10.5 10.5M10.5 4.5L4.5 10.5' stroke='#FFFFFF' stroke-width='1.8' stroke-linecap='square'/></g>
          </svg>`,
        },
      };
    case 'blackbox':
      return {
        left: {
          width: 14,
          height: 14,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 14 14'><path d='M3 4L7 8L11 4' fill='none' stroke='#F0F4F8' stroke-width='1.5' stroke-linecap='square'/><line x1='3' y1='10.5' x2='11' y2='10.5' stroke='#F0F4F8' stroke-width='1.5'/></svg>`,
        },
        right: {
          width: 30,
          height: 14,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='30' height='14' viewBox='0 0 30 14'><rect x='2.5' y='3' width='8' height='8' fill='none' stroke='#F0F4F8' stroke-width='1.5'/><path d='M18.5 3.5L25.5 10.5M25.5 3.5L18.5 10.5' stroke='#F0F4F8' stroke-width='1.75' stroke-linecap='square'/></svg>`,
        },
      };
    case 'openbox':
      return {
        left: {
          width: 14,
          height: 14,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 14 14'><rect x='3' y='3' width='8' height='8' fill='none' stroke='#F4F6F8' stroke-width='1.2'/><rect x='6' y='6' width='2' height='2' fill='#F4F6F8'/></svg>`,
        },
        right: {
          width: 46,
          height: 14,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='46' height='14' viewBox='0 0 46 14'><line x1='2' y1='10' x2='10' y2='10' stroke='#F4F6F8' stroke-width='2'/><rect x='17' y='3' width='9' height='8' fill='none' stroke='#F4F6F8'/><rect x='17' y='3' width='9' height='2.5' fill='#F4F6F8'/><path d='M34 3.5L41 10.5M41 3.5L34 10.5' stroke='#F4F6F8' stroke-width='1.6' stroke-linecap='square'/></svg>`,
        },
      };
    case 'kde1':
      return {
        left: {
          width: 15,
          height: 14,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='15' height='14' viewBox='0 0 15 14'><path d='M1.5 7H5.5M5.5 7L8.5 4V10L5.5 7Z' fill='none' stroke='#FFFFFF' stroke-width='1.3'/><rect x='9.5' y='3' width='2.5' height='8' fill='#E4E4E4' stroke='#202020'/></svg>`,
        },
        right: {
          width: 44,
          height: 14,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='44' height='14' viewBox='0 0 44 14'><rect x='4' y='5' width='4' height='4' fill='#C4C4C4' stroke='#FFFFFF'/><rect x='17' y='2.5' width='9' height='9' fill='none' stroke='#FFFFFF' stroke-width='1.3'/><path d='M33 3L40 10M40 3L33 10' stroke='#FFFFFF' stroke-width='1.6' stroke-linecap='square'/></svg>`,
        },
      };
    case 'riscos':
      return {
        left: {
          width: 32,
          height: 15,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='32' height='15' viewBox='0 0 32 15'>
            <g transform='translate(0,0)'><rect x='0.5' y='0.5' width='14' height='14' fill='#D0D0C8' stroke='#000000'/><path d='M1.5 13.5V1.5H13.5' fill='none' stroke='#F8F8F4'/><path d='M13.5 1.5V13.5H1.5' fill='none' stroke='#666660'/><rect x='3' y='3' width='5' height='5' fill='#7A7A72' stroke='#111111'/><rect x='6' y='6' width='5' height='5' fill='#FFFFFF' stroke='#111111'/></g>
            <g transform='translate(17,0)'><rect x='0.5' y='0.5' width='14' height='14' fill='#D0D0C8' stroke='#000000'/><path d='M1.5 13.5V1.5H13.5' fill='none' stroke='#F8F8F4'/><path d='M13.5 1.5V13.5H1.5' fill='none' stroke='#666660'/><path d='M4 4L11 11M11 4L4 11' stroke='#111111' stroke-width='1.6' stroke-linecap='square'/></g>
          </svg>`,
        },
        right: {
          width: 32,
          height: 15,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='32' height='15' viewBox='0 0 32 15'>
            <g transform='translate(0,0)'><rect x='0.5' y='0.5' width='14' height='14' fill='#D0D0C8' stroke='#000000'/><path d='M1.5 13.5V1.5H13.5' fill='none' stroke='#F8F8F4'/><path d='M13.5 1.5V13.5H1.5' fill='none' stroke='#666660'/><rect x='3' y='3.5' width='9' height='2' fill='#111111'/><rect x='5' y='7.5' width='5' height='4' fill='#FFFFFF' stroke='#111111'/></g>
            <g transform='translate(17,0)'><rect x='0.5' y='0.5' width='14' height='14' fill='#D0D0C8' stroke='#000000'/><path d='M1.5 13.5V1.5H13.5' fill='none' stroke='#F8F8F4'/><path d='M13.5 1.5V13.5H1.5' fill='none' stroke='#666660'/><rect x='3' y='3' width='9' height='9' fill='none' stroke='#111111'/><rect x='3' y='7.5' width='4.5' height='4.5' fill='#FFFFFF' stroke='#111111'/></g>
          </svg>`,
        },
      };
    case 'ataritos':
      return {
        left: {
          width: 16,
          height: 15,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='16' height='15' viewBox='0 0 16 15'><rect x='0.5' y='0.5' width='15' height='14' fill='#FFFFFF' stroke='#000000'/><path d='M4.5 4L11.5 11M11.5 4L4.5 11' stroke='#000000' stroke-width='1.6' stroke-linecap='square'/></svg>`,
        },
        right: {
          width: 16,
          height: 15,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='16' height='15' viewBox='0 0 16 15'><rect x='0.5' y='0.5' width='15' height='14' fill='#FFFFFF' stroke='#000000'/><rect x='3.5' y='3' width='9' height='9' fill='#E4E7E4' stroke='#000000'/><path d='M5 10L10.5 4.5M7.5 4.5H10.5V7.5' fill='none' stroke='#000000' stroke-width='1.2' stroke-linecap='square'/></svg>`,
        },
      };
    case 'twm':
      return {
        left: {
          width: 14,
          height: 14,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 14 14'><rect x='0.5' y='0.5' width='13' height='13' fill='#D8DEDB' stroke='#000000'/><circle cx='7' cy='7' r='2.5' fill='#000000'/></svg>`,
        },
        right: {
          width: 14,
          height: 14,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 14 14'><rect x='0.5' y='0.5' width='13' height='13' fill='#D8DEDB' stroke='#000000'/><line x1='7' y1='1' x2='7' y2='13' stroke='#000000'/><line x1='1' y1='7' x2='13' y2='7' stroke='#000000'/></svg>`,
        },
      };
    default:
      return {
        left: null,
        right: {
          width: 48,
          height: 14,
          svg: `<svg xmlns='http://www.w3.org/2000/svg' width='48' height='14' viewBox='0 0 48 14'>
            <g transform='translate(0,0)'><rect x='0.5' y='0.5' width='13' height='13' fill='${theme.windowBg}' stroke='${theme.borderOuter}'/><line x1='4' y1='10' x2='10' y2='10' stroke='${theme.textColor}' stroke-width='1.4'/></g>
            <g transform='translate(17,0)'><rect x='0.5' y='0.5' width='13' height='13' fill='${theme.windowBg}' stroke='${theme.borderOuter}'/><rect x='4' y='4' width='6' height='6' fill='none' stroke='${theme.textColor}'/></g>
            <g transform='translate(34,0)'><rect x='0.5' y='0.5' width='13' height='13' fill='${theme.windowBg}' stroke='${theme.borderOuter}'/><path d='M4 4L10 10M10 4L4 10' stroke='${theme.textColor}' stroke-width='1.4'/></g>
          </svg>`,
        },
      };
  }
}

const INFOBOX_TABLE_CONTAINERS = [
  'table.infobox',
  'table.infobox_v2',
  'table.sinottico',
  'table.sinopse',
  'table.taxobox',
  'table.tietolaatikko',
  'table.caixa',
  'table.sidebar',
  'table.vertical-navbox',
];

const INFOBOX_DIV_CONTAINERS = ['div.infobox_v2', 'div.infobox_v3'];

function cellClassSelectors(
  prefix: string,
  container: string,
  cls: string,
  suffix: string
): string[] {
  return [
    `${prefix}${container} th.${cls}${suffix}`,
    `${prefix}${container} td.${cls}${suffix}`,
    `${prefix}${container} caption.${cls}${suffix}`,
    `${prefix}${container} tr.${cls} > th:only-child${suffix}`,
    `${prefix}${container} tr.${cls} > td:only-child${suffix}`,
    `${prefix}${container} tr.${cls} > th[colspan]:not([colspan="1"])${suffix}`,
    `${prefix}${container} tr.${cls} > td[colspan]:not([colspan="1"])${suffix}`,
  ];
}

function getInfoboxContainerSelectors(scopePrefix: string): string[] {
  const p = scopePrefix ? `${scopePrefix} ` : '';
  return [...INFOBOX_TABLE_CONTAINERS, ...INFOBOX_DIV_CONTAINERS].map((box) => `${p}${box}`);
}

function getInfoboxDescendantSelectors(scopePrefix: string, descendants: string[]): string[] {
  const containers = getInfoboxContainerSelectors(scopePrefix);
  const out: string[] = [];
  for (const container of containers) {
    for (const desc of descendants) {
      out.push(`${container} ${desc}`);
    }
  }
  return out;
}

function getInfoboxTopTitlebarSelectors(scopePrefix: string, excludeReactPreview: boolean): string[] {
  const p = scopePrefix ? `${scopePrefix} ` : '';
  const suffix = excludeReactPreview ? ':not(.retrowikios-has-gadgets)' : '';
  const targets: string[] = [
    ...cellClassSelectors(p, 'table.infobox', 'infobox-above', suffix),
    ...cellClassSelectors(p, 'table.infobox', 'infobox-title', suffix),
    ...cellClassSelectors(p, 'table.infobox', 'topo', suffix),
    ...cellClassSelectors(p, 'table.infobox', 'cabecera', suffix),
    ...cellClassSelectors(p, 'table.infobox', 'capcalera', suffix),
    ...cellClassSelectors(p, 'table.infobox', 'entete', suffix),
    ...cellClassSelectors(p, 'table.infobox', 'naglowek', suffix),
    ...cellClassSelectors(p, 'table.infobox', 'infobox-titel', suffix),
    ...cellClassSelectors(p, 'table.infobox', 'infobox-kop', suffix),
    ...cellClassSelectors(p, 'table.infobox', 'infobox-nadpis', suffix),
    ...cellClassSelectors(p, 'table.infobox', 'fejlec', suffix),
    ...cellClassSelectors(p, 'table.infobox', 'antet', suffix),
    ...cellClassSelectors(p, 'table.infobox', 'infobox-baslik', suffix),
    ...cellClassSelectors(p, 'table.infobox', 'otsikko', suffix),
    ...cellClassSelectors(p, 'table.infobox', 'hode', suffix),
    ...cellClassSelectors(p, 'table.infobox', 'rubrik', suffix),
    ...cellClassSelectors(p, 'table.infobox_v2', 'infobox-above', suffix),
    ...cellClassSelectors(p, 'table.infobox_v2', 'topo', suffix),
    ...cellClassSelectors(p, 'table.infobox_v2', 'entete', suffix),
    ...cellClassSelectors(p, 'table.sinopse', 'topo', suffix),
    ...cellClassSelectors(p, 'table.caixa', 'topo', suffix),
    ...cellClassSelectors(p, 'table.tietolaatikko', 'otsikko', suffix),
    ...cellClassSelectors(p, 'table.sinottico', 'sinottico_testata', suffix),
    ...cellClassSelectors(p, 'table.sidebar', 'sidebar-title', suffix),
    ...cellClassSelectors(p, 'table.vertical-navbox', 'sidebar-title', suffix),
  ];

  for (const tbl of INFOBOX_TABLE_CONTAINERS) {
    targets.push(
      `${p}${tbl} > caption${suffix}`,
      `${p}${tbl} > thead > tr:first-child > th:only-child${suffix}`,
      `${p}${tbl} > tbody > tr:first-child > th:only-child${suffix}`,
      `${p}${tbl} > tr:first-child > th:only-child${suffix}`,
      `${p}${tbl} > thead > tr:first-child > th[colspan]:not([colspan="1"])${suffix}`,
      `${p}${tbl} > tbody > tr:first-child > th[colspan]:not([colspan="1"])${suffix}`,
      `${p}${tbl} > tr:first-child > th[colspan]:not([colspan="1"])${suffix}`
    );
  }

  for (const div of INFOBOX_DIV_CONTAINERS) {
    targets.push(
      `${p}${div} > .entete${suffix}`,
      `${p}${div} > div.entete${suffix}`,
      `${p}${div} > p.entete${suffix}`
    );
  }

  return Array.from(new Set(targets));
}

function getInfoboxHeaderSelectors(scopePrefix: string): string[] {
  const p = scopePrefix ? `${scopePrefix} ` : '';
  const selectors: string[] = [
    ...getInfoboxTopTitlebarSelectors(scopePrefix, false),
    `${p}table.infobox th.infobox-header`,
    `${p}table.infobox td.infobox-header`,
    `${p}table.infobox_v2 th.infobox-header`,
    `${p}table.infobox_v2 td.infobox-header`,
    `${p}table.sinottico tr.sinottico_testata > th`,
    `${p}table.sinottico tr.sinottico_testata > td`,
    `${p}table.sinottico th.sinottico_divisione`,
    `${p}table.sinottico td.sinottico_divisione`,
    `${p}table.sinottico tr.sinottico_divisione > th`,
    `${p}table.sinottico tr.sinottico_divisione > td`,
    `${p}table.sidebar th.sidebar-heading`,
    `${p}table.sidebar td.sidebar-heading`,
    `${p}table.vertical-navbox th.sidebar-heading`,
    `${p}table.vertical-navbox td.sidebar-heading`,
    `${p}div.infobox_v2 > .bloc`,
    `${p}div.infobox_v2 > p.bloc`,
    `${p}div.infobox_v3 > .bloc`,
    `${p}div.infobox_v3 > p.bloc`,
    `${p}div.infobox_v2 th.infobox-header`,
    `${p}div.infobox_v3 th.infobox-header`,
    `${p}div.infobox_v2 > table > caption`,
    `${p}div.infobox_v3 > table > caption`,
  ];

  for (const tbl of INFOBOX_TABLE_CONTAINERS) {
    selectors.push(
      `${p}${tbl} > thead > tr > th:only-child`,
      `${p}${tbl} > tbody > tr > th:only-child`,
      `${p}${tbl} > tr > th:only-child`,
      `${p}${tbl} > thead > tr > th[colspan]:not([colspan="1"])`,
      `${p}${tbl} > tbody > tr > th[colspan]:not([colspan="1"])`,
      `${p}${tbl} > tr > th[colspan]:not([colspan="1"])`
    );
  }

  for (const div of INFOBOX_DIV_CONTAINERS) {
    selectors.push(
      `${p}${div} > table > tbody > tr > th:only-child`,
      `${p}${div} > table > tbody > tr > th[colspan]:not([colspan="1"])`
    );
  }

  return Array.from(new Set(selectors));
}

function getInfoboxHeaderDescendantSelectors(scopePrefix: string): string[] {
  const childTags = ['span', 'b', 'strong', 'i', 'em', 'a', 'div', 'p'];
  const headerRoots = getInfoboxHeaderSelectors(scopePrefix).map((sel) =>
    sel.includes('div.infobox_') ? sel : `${sel}:not(.retrowikios-has-gadgets)`
  );

  const out: string[] = [];
  for (const root of headerRoots) {
    for (const tag of childTags) {
      out.push(`${root} ${tag}`);
    }
  }
  return out;
}

function getInfoboxHeaderLinkSelectors(scopePrefix: string, hover = false): string[] {
  const headerRoots = getInfoboxHeaderSelectors(scopePrefix).map((sel) =>
    sel.includes('div.infobox_') ? sel : `${sel}:not(.retrowikios-has-gadgets)`
  );
  if (hover) {
    return headerRoots.map((root) => `${root} a:hover`);
  }
  const out: string[] = [];
  for (const root of headerRoots) {
    out.push(`${root} a`, `${root} a:link`, `${root} a:visited`);
  }
  return out;
}

function getInfoboxDataCellSelectors(scopePrefix: string): string[] {
  const p = scopePrefix ? `${scopePrefix} ` : '';
  const tdExclusions =
    ':not(.infobox-above):not(.infobox-header):not(.infobox-title):not(.topo):not(.cabecera):not(.capcalera):not(.entete):not(.sinottico_testata):not(.sinottico_divisione):not(.naglowek):not(.sidebar-title):not(.sidebar-heading):not(.otsikko):not(.infobox-titel):not(.infobox-kop):not(.infobox-nadpis):not(.fejlec):not(.antet):not(.infobox-baslik):not(.hode):not(.rubrik)';
  const thExclusions = `${tdExclusions}:not(:only-child):not([colspan="2"]):not([colspan="3"]):not([colspan="4"]):not([colspan="5"]):not([colspan="6"])`;

  const out: string[] = [];
  for (const box of [...INFOBOX_TABLE_CONTAINERS, ...INFOBOX_DIV_CONTAINERS]) {
    if (box === 'table.sinottico') {
      out.push(
        `${p}table.sinottico tr:not(.sinottico_testata):not(.sinottico_divisione) > td${tdExclusions}`,
        `${p}table.sinottico tr:not(.sinottico_testata):not(.sinottico_divisione) > th${thExclusions}`
      );
    } else {
      out.push(`${p}${box} td${tdExclusions}`, `${p}${box} th${thExclusions}`);
    }
  }
  return out;
}

function getInfoboxCaptionResetTargets(): string[] {
  const captionResetTargets: string[] = [
    ...cellClassSelectors('', 'table.infobox', 'infobox-above', ':not(.retrowikios-has-gadgets)').map(
      (s) => s.replace('table.infobox ', 'table.infobox > caption ~ tbody ')
    ),
    ...cellClassSelectors('', 'table.infobox', 'infobox-title', ':not(.retrowikios-has-gadgets)').map(
      (s) => s.replace('table.infobox ', 'table.infobox > caption ~ tbody ')
    ),
    ...cellClassSelectors('', 'table.infobox', 'topo', ':not(.retrowikios-has-gadgets)').map((s) =>
      s.replace('table.infobox ', 'table.infobox > caption ~ tbody ')
    ),
    ...cellClassSelectors('', 'table.infobox', 'cabecera', ':not(.retrowikios-has-gadgets)').map(
      (s) => s.replace('table.infobox ', 'table.infobox > caption ~ tbody ')
    ),
    ...cellClassSelectors('', 'table.infobox', 'capcalera', ':not(.retrowikios-has-gadgets)').map(
      (s) => s.replace('table.infobox ', 'table.infobox > caption ~ tbody ')
    ),
    ...cellClassSelectors('', 'table.infobox', 'entete', ':not(.retrowikios-has-gadgets)').map(
      (s) => s.replace('table.infobox ', 'table.infobox > caption ~ tbody ')
    ),
    ...cellClassSelectors('', 'table.infobox', 'naglowek', ':not(.retrowikios-has-gadgets)').map(
      (s) => s.replace('table.infobox ', 'table.infobox > caption ~ tbody ')
    ),
    ...cellClassSelectors('', 'table.infobox_v2', 'topo', ':not(.retrowikios-has-gadgets)').map(
      (s) => s.replace('table.infobox_v2 ', 'table.infobox_v2 > caption ~ tbody ')
    ),
    ...cellClassSelectors('', 'table.infobox_v2', 'entete', ':not(.retrowikios-has-gadgets)').map(
      (s) => s.replace('table.infobox_v2 ', 'table.infobox_v2 > caption ~ tbody ')
    ),
    ...cellClassSelectors('', 'table.sinottico', 'sinottico_testata', ':not(.retrowikios-has-gadgets)').map(
      (s) => s.replace('table.sinottico ', 'table.sinottico > caption ~ tbody ')
    ),
    ...cellClassSelectors('', 'table.sidebar', 'sidebar-title', ':not(.retrowikios-has-gadgets)').map(
      (s) => s.replace('table.sidebar ', 'table.sidebar > caption ~ tbody ')
    ),
    ...cellClassSelectors('', 'table.vertical-navbox', 'sidebar-title', ':not(.retrowikios-has-gadgets)').map(
      (s) => s.replace('table.vertical-navbox ', 'table.vertical-navbox > caption ~ tbody ')
    ),
  ];
  for (const tbl of INFOBOX_TABLE_CONTAINERS) {
    captionResetTargets.push(
      `${tbl} > caption ~ thead > tr:first-child > th:only-child:not(.retrowikios-has-gadgets)`,
      `${tbl} > caption ~ tbody > tr:first-child > th:only-child:not(.retrowikios-has-gadgets)`,
      `${tbl} > caption ~ tr:first-child > th:only-child:not(.retrowikios-has-gadgets)`,
      `${tbl} > caption ~ thead > tr:first-child > th[colspan]:not([colspan="1"]):not(.retrowikios-has-gadgets)`,
      `${tbl} > caption ~ tbody > tr:first-child > th[colspan]:not([colspan="1"]):not(.retrowikios-has-gadgets)`,
      `${tbl} > caption ~ tr:first-child > th[colspan]:not([colspan="1"]):not(.retrowikios-has-gadgets)`,
      `${tbl} table > caption:not(.retrowikios-has-gadgets)`,
      `${tbl} table > thead > tr:first-child > th:only-child:not(.retrowikios-has-gadgets)`,
      `${tbl} table > tbody > tr:first-child > th:only-child:not(.retrowikios-has-gadgets)`,
      `${tbl} table > tr:first-child > th:only-child:not(.retrowikios-has-gadgets)`,
      `${tbl} table > thead > tr:first-child > th[colspan]:not([colspan="1"]):not(.retrowikios-has-gadgets)`,
      `${tbl} table > tbody > tr:first-child > th[colspan]:not([colspan="1"]):not(.retrowikios-has-gadgets)`,
      `${tbl} table > tr:first-child > th[colspan]:not([colspan="1"]):not(.retrowikios-has-gadgets)`
    );
  }
  return Array.from(new Set(captionResetTargets));
}

function buildInfoboxTitlebarGadgetsStaticCSS(): string {
  const targets = getInfoboxTopTitlebarSelectors('', true);
  const afterSelectors = targets.map((s) => `${s}::after`).join(',\n');
  const beforeSelectors = targets.map((s) => `${s}::before`).join(',\n');
  const captionResetTargets = getInfoboxCaptionResetTargets();
  const captionResetPseudo = captionResetTargets
    .flatMap((s) => [`${s}::before`, `${s}::after`])
    .join(',\n');

  return `
${targets.join(',\n')} {
  position: relative !important;
  box-sizing: border-box !important;
  text-align: center !important;
  vertical-align: middle !important;
  height: auto !important;
  line-height: 1.25 !important;
  min-height: 24px !important;
}

${beforeSelectors} {
  position: absolute !important;
  left: 5px !important;
  top: 50% !important;
  transform: translateY(-50%) !important;
  background-repeat: no-repeat !important;
  background-position: center !important;
  background-size: contain !important;
  pointer-events: none !important;
  z-index: 2 !important;
  filter: none !important;
}

${afterSelectors} {
  content: "" !important;
  position: absolute !important;
  right: 5px !important;
  top: 50% !important;
  transform: translateY(-50%) !important;
  background-repeat: no-repeat !important;
  background-position: center !important;
  background-size: contain !important;
  pointer-events: none !important;
  z-index: 2 !important;
  filter: none !important;
}

${captionResetTargets.join(',\n')} {
  padding: 4px 8px !important;
  min-height: 0 !important;
}

${INFOBOX_TABLE_CONTAINERS.flatMap((tbl) => [
  `${tbl} > thead > tr:first-child`,
  `${tbl} > tbody > tr:first-child`,
  `${tbl} > tr:first-child`,
]).join(',\n')} {
  height: auto !important;
  min-height: 0 !important;
}

${captionResetPseudo} {
  content: none !important;
  display: none !important;
}`;
}

function buildInfoboxTitlebarGadgetsCSS(
  theme: OSTheme,
  isScopedPreview: boolean,
  dynamicBranchOnly = false
): string {
  if (isScopedPreview) {
    return '';
  }

  const { left, right } = getInfoboxTitlebarGadgets(theme);
  const padLeft = left ? left.width + 12 : 10;
  const padRight = right.width + 12;

  const targets = getInfoboxTopTitlebarSelectors('', true);
  const afterSelectors = targets.map((s) => `${s}::after`).join(',\n');
  const beforeSelectors = targets.map((s) => `${s}::before`).join(',\n');

  if (dynamicBranchOnly) {
    const leftRule = left
      ? `
${beforeSelectors} {
  content: "" !important;
  width: ${left.width}px !important;
  height: ${left.height}px !important;
  background-image: ${svgToDataUri(left.svg)} !important;
}`
      : `
${beforeSelectors} {
  content: none !important;
  display: none !important;
}`;

    return `
${targets.join(',\n')} {
  padding: 4px ${padRight}px 4px ${padLeft}px !important;
}
${leftRule}
${afterSelectors} {
  width: ${right.width}px !important;
  height: ${right.height}px !important;
  background-image: ${svgToDataUri(right.svg)} !important;
}`;
  }

  const captionResetTargets = getInfoboxCaptionResetTargets();
  const captionResetPseudo = captionResetTargets
    .flatMap((s) => [`${s}::before`, `${s}::after`])
    .join(',\n');

  const leftRule = left
    ? `
${beforeSelectors} {
  content: "" !important;
  position: absolute !important;
  left: 5px !important;
  top: 50% !important;
  transform: translateY(-50%) !important;
  width: ${left.width}px !important;
  height: ${left.height}px !important;
  background-image: ${svgToDataUri(left.svg)} !important;
  background-repeat: no-repeat !important;
  background-position: center !important;
  background-size: contain !important;
  pointer-events: none !important;
  z-index: 2 !important;
  filter: none !important;
}`
    : '';

  return `
${targets.join(',\n')} {
  position: relative !important;
  box-sizing: border-box !important;
  text-align: center !important;
  vertical-align: middle !important;
  padding: 4px ${padRight}px 4px ${padLeft}px !important;
  height: auto !important;
  line-height: 1.25 !important;
  min-height: 24px !important;
}
${leftRule}
${afterSelectors} {
  content: "" !important;
  position: absolute !important;
  right: 5px !important;
  top: 50% !important;
  transform: translateY(-50%) !important;
  width: ${right.width}px !important;
  height: ${right.height}px !important;
  background-image: ${svgToDataUri(right.svg)} !important;
  background-repeat: no-repeat !important;
  background-position: center !important;
  background-size: contain !important;
  pointer-events: none !important;
  z-index: 2 !important;
  filter: none !important;
}

${captionResetTargets.join(',\n')} {
  padding: 4px 8px !important;
  min-height: 0 !important;
}

${INFOBOX_TABLE_CONTAINERS.flatMap((tbl) => [
  `${tbl} > thead > tr:first-child`,
  `${tbl} > tbody > tr:first-child`,
  `${tbl} > tr:first-child`,
]).join(',\n')} {
  height: auto !important;
  min-height: 0 !important;
}

${captionResetPseudo} {
  content: none !important;
  display: none !important;
}`;
}

function getDarkIconAccentFilter(theme: OSTheme): string {
  if (theme.id === 'fvwm') {
    return 'brightness(0) invert(0.68) sepia(1) saturate(5.5) hue-rotate(96deg) brightness(0.95)';
  }
  if (theme.id === 'blackbox') {
    return 'brightness(0) invert(0.72) sepia(1) saturate(3.2) hue-rotate(186deg) brightness(0.92)';
  }
  return 'brightness(0) invert(0.9)';
}

function isDarkActiveButtonTheme(theme: OSTheme): boolean {
  return (
    theme.buttonStyle === 'beos' ||
    theme.buttonStyle === 'platinum' ||
    theme.buttonStyle === 'amiga39' ||
    theme.buttonStyle === 'ataritos' ||
    theme.buttonStyle === 'fvwm2'
  );
}

function withClientPrefPrefixes(
  selectors: string[],
  isScopedPreview: boolean,
  scopePrefix: string
): string {
  const out: string[] = [];
  if (!isScopedPreview) {
    for (const sel of selectors) {
      out.push(`html.skin-theme-clientpref-day ${sel}`);
      out.push(`html.skin-theme-clientpref-night ${sel}`);
      out.push(`html.skin-theme-clientpref-os ${sel}`);
    }
  }
  for (const sel of selectors) {
    out.push(`${scopePrefix}${scopePrefix ? ' ' : ''}${sel}`);
  }
  return out.join(',\n');
}

function buildThemeIconAndLogoCSS(
  theme: OSTheme,
  options: GeneratorOptions,
  isScopedPreview: boolean
): string {
  const scopePrefix = isScopedPreview ? '.wiki-preview-scope' : '';
  const darkChrome = isDarkHex(theme.windowBg);
  const includeMinerva = options.skinTarget === 'both' || options.skinTarget === 'minerva-neue';

  if (darkChrome) {
    const darkAccentFilter = getDarkIconAccentFilter(theme);
    const keepUninverted = [
      '.mw-logo-container',
      '.mw-logo',
      ...(includeMinerva ? ['.skin-minerva .branding-box'] : []),
    ];
    const wordmarkTargets = [
      '.mw-logo-wordmark',
      '.mw-logo-tagline',
      ...(includeMinerva ? ['.skin-minerva .branding-box img'] : []),
    ];
    const accentedIconTargets = [
      '.oo-ui-iconElement-icon',
      '.oo-ui-indicatorElement-indicator',
      '.vector-icon',
      '.vector-icon::before',
      '.cdx-icon',
      '.cdx-icon::before',
      '.mw-ui-icon::before',
      '.vector-dropdown-label::after',
      '.vector-menu-heading::after',
      '#vector-user-links-dropdown .vector-icon',
      '#vector-user-links-dropdown-label .vector-icon',
      '#vector-user-links-dropdown-label::after',
      '#p-personal .vector-icon',
      '.vector-user-menu-logged-in .vector-dropdown-label .vector-icon',
      '.vector-user-menu-logged-in .vector-menu-content-list .vector-icon',
      '.vector-dropdown-content .vector-menu-content-list .vector-icon',
      '.uls-menu .uls-icon',
      '.uls-search-label::before',
      '.imeselector-toggle',
      '.imeselector-toggle::before',
      '.imeselector-toggle .ime-icon',
      '#vector-main-menu-dropdown .vector-icon',
      '#vector-main-menu-dropdown-label .vector-icon',
      '#vector-main-menu-dropdown-label::before',
      '#vector-main-menu-dropdown-label::after',
      '.mw-header #vector-main-menu-dropdown .vector-icon',
      '#p-lang-btn .vector-icon',
      '#p-lang-btn .vector-dropdown-label .vector-icon',
      '#p-lang-btn .vector-dropdown-label::after',
      '.vector-page-titlebar #p-lang-btn .vector-dropdown-label::after',
      '.vector-page-titlebar #p-lang-btn .vector-icon',
      '#vector-page-tools-dropdown .vector-icon',
      '#vector-page-tools-dropdown-label::after',
      '#vector-appearance-dropdown .vector-icon',
      '#vector-appearance-dropdown-label::after',
      '.mw-mmv-wrapper button::before',
      '.mw-mmv-wrapper button::after',
      '.mw-mmv-wrapper button svg',
      '.mw-mmv-wrapper button > span',
      '.mw-mmv-wrapper button > span::before',
      '.mw-mmv-wrapper button > span::after',
      '.mw-mmv-wrapper button > span > *',
      '.mw-mmv-wrapper .mw-mmv-icon',
      '.mw-mmv-wrapper .cdx-icon',
      '.mw-mmv-wrapper .cdx-icon::before',
      '.mw-mmv-wrapper .cdx-button__icon',
      '.mw-mmv-wrapper .cdx-button__icon::before',
      '.mw-mmv-wrapper .oo-ui-iconElement-icon',
      '.mw-mmv-wrapper .mw-ui-icon::before',
      '.mw-mmv-close::before',
      '.mw-mmv-fullscreen::before',
      '.mw-mmv-next-image::before',
      '.mw-mmv-prev-image::before',
      '.mw-mmv-download-button::before',
      '.mw-mmv-reuse-button::before',
      '.mw-mmv-options-button::before',
      '.mw-mmv-stripe-button::before',
      '.mw-mmv-stripe-button > span',
      '.mw-mmv-stripe-button svg',
      '.mw-mmv-close > span',
      '.mw-mmv-fullscreen > span',
      '.mw-mmv-next-image > span',
      '.mw-mmv-prev-image > span',
      '.mw-mmv-download-button > span',
      '.mw-mmv-reuse-button > span',
      '.mw-mmv-options-button > span',
      ...(includeMinerva
        ? ['.skin-minerva .minerva-icon', '.skin-minerva .mw-ui-icon::before']
        : []),
    ];
    const stickyHeaderBtnIcons = [
      '.vector-sticky-header button .vector-icon',
      '.vector-sticky-header .cdx-button .vector-icon',
      '.vector-sticky-header a.cdx-button .vector-icon',
      '.vector-sticky-header .mw-ui-button .vector-icon',
      '.vector-sticky-header .vector-dropdown-label .vector-icon',
      '.vector-sticky-header .vector-sticky-header-icons .vector-icon',
      '.vector-sticky-header button .cdx-icon',
      '.vector-sticky-header .cdx-button .cdx-icon',
    ];
    const activeBtnIcons = [
      'button:active .vector-icon',
      '.cdx-button:active .vector-icon',
      '.mw-ui-button:active .vector-icon',
      'button:active .cdx-icon',
      '.cdx-button:active .cdx-icon',
    ];

    return `
${withClientPrefPrefixes(keepUninverted, isScopedPreview, scopePrefix)} {
  filter: none !important;
}

${withClientPrefPrefixes(wordmarkTargets, isScopedPreview, scopePrefix)} {
  filter: invert(1) brightness(1.8) !important;
}

${withClientPrefPrefixes(accentedIconTargets, isScopedPreview, scopePrefix)} {
  opacity: 1 !important;
  filter: ${darkAccentFilter} !important;
}

${scopePrefix} .vector-icon,
${scopePrefix} .cdx-icon,
${scopePrefix} .vector-header .vector-icon,
${scopePrefix} .vector-user-links .vector-icon,
${scopePrefix} .mw-echo-notifications-badge .vector-icon,
${scopePrefix} button .vector-icon,
${scopePrefix} .cdx-button .vector-icon,
${scopePrefix} .mw-ui-button .vector-icon,
${scopePrefix} .vector-dropdown-label .vector-icon {
  color: ${theme.textColor} !important;
}

${scopePrefix} a:not(.cdx-button):not(.mw-ui-button) .vector-icon,
${scopePrefix} .mw-watchlink .vector-icon,
${scopePrefix} .vector-menu-content-list a:not(.cdx-button) .vector-icon,
${scopePrefix} .cdx-button--action-progressive .vector-icon,
${scopePrefix} .vector-icon.mw-ui-icon-language-progressive,
${scopePrefix} .vector-icon.mw-ui-icon-wikimedia-language-progressive {
  color: ${theme.linkColor} !important;
}

${scopePrefix} .cdx-text-input__icon,
${scopePrefix} .vector-search-box-input ~ .cdx-text-input__icon {
  color: ${theme.textMuted} !important;
  filter: ${darkAccentFilter} !important;
}
${
  theme.id === 'fvwm'
    ? `
${withClientPrefPrefixes(['.vector-sticky-header .vector-icon'], isScopedPreview, scopePrefix)} {
  color: ${theme.titlebarText} !important;
  filter: brightness(0) !important;
}

${withClientPrefPrefixes(stickyHeaderBtnIcons, isScopedPreview, scopePrefix)} {
  color: ${theme.textColor} !important;
  filter: ${darkAccentFilter} !important;
}

${withClientPrefPrefixes(activeBtnIcons, isScopedPreview, scopePrefix)} {
  color: #000000 !important;
  filter: brightness(0) !important;
}`
    : `
${withClientPrefPrefixes(stickyHeaderBtnIcons, isScopedPreview, scopePrefix)} {
  color: ${theme.textColor} !important;
  filter: ${darkAccentFilter} !important;
}`
}
${
  includeMinerva
    ? `
${scopePrefix} .skin-minerva .mw-logo-wordmark {
  color: ${theme.textColor} !important;
}`
    : ''
}`;
  }

  // Light OS themes: keep Wikipedia chrome un-inverted and force all icons inside buttons/menus to dark ink
  const uninvertedTargets = [
    '.skin-invert',
    '.skin-invert-image img',
    '.mw-logo',
    '.mw-logo-container',
    '.mw-logo-wordmark',
    '.mw-logo-tagline',
    '.mw-logo-icon',
    '.oo-ui-iconElement-icon',
    '.oo-ui-indicatorElement-indicator',
    '.mw-echo-notifications-badge',
    '.mw-echo-notifications-badge::before',
    '.mw-echo-notifications-badge::after',
    ...(includeMinerva
      ? [
          '.skin-minerva .skin-invert',
          '.skin-minerva .branding-box',
          '.skin-minerva .branding-box img',
        ]
      : []),
  ];
  const baseVectorIconTargets = ['.vector-icon', '.cdx-icon'];
  const darkButtonIconTargets = [
    'button .vector-icon',
    '.cdx-button .vector-icon',
    'a.cdx-button .vector-icon',
    '.mw-ui-button .vector-icon',
    '.vector-dropdown-label .vector-icon',
    '.vector-dropdown-label::after',
    '.vector-menu-heading::after',
    '.vector-header .vector-icon',
    '.vector-user-links .vector-icon',
    '#vector-user-links-dropdown .vector-icon',
    '#vector-user-links-dropdown-label .vector-icon',
    '#vector-user-links-dropdown-label::after',
    '#p-personal .vector-icon',
    '.vector-user-menu-logged-in .vector-dropdown-label .vector-icon',
    '.vector-user-menu-logged-in .vector-menu-content-list .vector-icon',
    '.vector-dropdown-content .vector-menu-content-list .vector-icon',
    '.vector-menu-content-list a .vector-icon',
    '.vector-menu-content-list a .vector-icon::before',
    '.vector-icon::before',
    '.cdx-icon::before',
    '.mw-ui-icon::before',
    '.mw-echo-notifications-badge .vector-icon',
    '.vector-sticky-header button .vector-icon',
    '.vector-sticky-header .cdx-button .vector-icon',
    '.vector-sticky-header a.cdx-button .vector-icon',
    '.vector-sticky-header .mw-ui-button .vector-icon',
    '.vector-sticky-header .vector-dropdown-label .vector-icon',
    '.vector-sticky-header .vector-sticky-header-icons .vector-icon',
    'button .cdx-icon',
    '.cdx-button .cdx-icon',
    '.vector-sticky-header .cdx-icon',
    '.uls-menu .uls-icon',
    '.uls-search-label::before',
    '.imeselector-toggle .ime-icon',
    '.imeselector-toggle::before',
    '#vector-main-menu-dropdown .vector-icon',
    '#vector-main-menu-dropdown-label .vector-icon',
    '#vector-main-menu-dropdown-label::before',
    '#vector-main-menu-dropdown-label::after',
    '#vector-main-menu-dropdown .cdx-button .vector-icon',
    '.mw-header #vector-main-menu-dropdown .vector-icon',
    '.vector-header-start .vector-dropdown .vector-dropdown-label .vector-icon',
    '#p-lang-btn .vector-icon',
    '#p-lang-btn .vector-dropdown-label .vector-icon',
    '#p-lang-btn .vector-dropdown-label::after',
    '.vector-page-titlebar #p-lang-btn .vector-dropdown-label::after',
    '.vector-page-titlebar #p-lang-btn .vector-icon',
    '#vector-page-tools-dropdown .vector-icon',
    '#vector-page-tools-dropdown-label::after',
    '#vector-appearance-dropdown .vector-icon',
    '#vector-appearance-dropdown-label::after',
    '.vector-dropdown .vector-dropdown-label::after',
    '.mw-header .vector-dropdown .vector-dropdown-label::after',
    '.vector-header .cdx-button .vector-icon',
    '.vector-header a.cdx-button .vector-icon',
    '.mw-mmv-wrapper button::before',
    '.mw-mmv-wrapper button::after',
    '.mw-mmv-wrapper button svg',
    '.mw-mmv-wrapper button > span',
    '.mw-mmv-wrapper button > span::before',
    '.mw-mmv-wrapper button > span::after',
    '.mw-mmv-wrapper button > span > *',
    '.mw-mmv-wrapper .mw-mmv-icon',
    '.mw-mmv-wrapper .cdx-icon',
    '.mw-mmv-wrapper .cdx-icon::before',
    '.mw-mmv-wrapper .cdx-button__icon',
    '.mw-mmv-wrapper .cdx-button__icon::before',
    '.mw-mmv-wrapper .oo-ui-iconElement-icon',
    '.mw-mmv-wrapper .mw-ui-icon::before',
    '.mw-mmv-close::before',
    '.mw-mmv-fullscreen::before',
    '.mw-mmv-next-image::before',
    '.mw-mmv-prev-image::before',
    '.mw-mmv-download-button::before',
    '.mw-mmv-reuse-button::before',
    '.mw-mmv-options-button::before',
    '.mw-mmv-stripe-button::before',
    '.mw-mmv-stripe-button > span',
    '.mw-mmv-stripe-button svg',
    '.mw-mmv-close > span',
    '.mw-mmv-fullscreen > span',
    '.mw-mmv-next-image > span',
    '.mw-mmv-prev-image > span',
    '.mw-mmv-download-button > span',
    '.mw-mmv-reuse-button > span',
    '.mw-mmv-options-button > span',
    ...(includeMinerva
      ? [
          '.skin-minerva .minerva-icon',
          '.skin-minerva .mw-ui-icon::before',
          '.skin-minerva .cdx-icon',
        ]
      : []),
  ];
  const activeBtnIcons = [
    'button:active .vector-icon',
    '.cdx-button:active .vector-icon',
    '.mw-ui-button:active .vector-icon',
    'button:active .cdx-icon',
    '.cdx-button:active .cdx-icon',
    '.vector-sticky-header button:active .vector-icon',
    '.vector-sticky-header .cdx-button:active .vector-icon',
    '.vector-sticky-header a.cdx-button:active .vector-icon',
  ];
  const darkActive = isDarkActiveButtonTheme(theme);

  return `
${withClientPrefPrefixes(uninvertedTargets, isScopedPreview, scopePrefix)} {
  filter: none !important;
}

${withClientPrefPrefixes(baseVectorIconTargets, isScopedPreview, scopePrefix)} {
  opacity: 1 !important;
  filter: none !important;
  color: ${theme.textColor} !important;
}

${scopePrefix} a:not(.cdx-button):not(.mw-ui-button) .vector-icon,
${scopePrefix} .mw-watchlink > a:not(.cdx-button) .vector-icon {
  color: ${theme.linkColor} !important;
}

${withClientPrefPrefixes(['', '.vector-header', '.mw-header', '.mw-page-container', '.vector-page-titlebar'], isScopedPreview, scopePrefix)} {
  --filter-invert-icon: 0 !important;
  --filter-invert-primary-button-icon: 0 !important;
}

${withClientPrefPrefixes(darkButtonIconTargets, isScopedPreview, scopePrefix)} {
  opacity: 1 !important;
  color: ${theme.textColor} !important;
  filter: brightness(0) invert(0.08) !important;
}

${withClientPrefPrefixes(['.vector-dropdown-label', '#vector-user-links-dropdown-label', '#vector-main-menu-dropdown-label', '#p-lang-btn .vector-dropdown-label'], isScopedPreview, scopePrefix)} {
  color: ${theme.textColor} !important;
}

${withClientPrefPrefixes(['.cdx-text-input__icon', '.vector-search-box-input ~ .cdx-text-input__icon'], isScopedPreview, scopePrefix)} {
  color: ${theme.textMuted} !important;
  filter: brightness(0) invert(0.32) !important;
}

${withClientPrefPrefixes(activeBtnIcons, isScopedPreview, scopePrefix)} {
  color: ${darkActive ? '#FFFFFF' : theme.textColor} !important;
  filter: ${darkActive ? 'brightness(0) invert(1)' : 'brightness(0) invert(0.08)'} !important;
}
${
  includeMinerva
    ? `
${scopePrefix} .skin-minerva .mw-logo-wordmark {
  color: ${theme.textColor} !important;
}`
    : ''
}`;
}

function buildSharedWikipediaRules(
  theme: OSTheme,
  options: GeneratorOptions,
  isScopedPreview: boolean,
  isDynamicStylusBundle = false
): string {
  const scopePrefix = isScopedPreview ? '.wiki-preview-scope' : '';
  const bodySel = isScopedPreview ? '.wiki-preview-scope' : 'body';
  const rootSel = isScopedPreview
    ? '.wiki-preview-scope'
    : `:root,
html.skin-theme-clientpref-day,
html.skin-theme-clientpref-night,
html.skin-theme-clientpref-os,
html.skin-theme-clientpref-day.skin-theme-clientpref-day,
html.skin-theme-clientpref-night.skin-theme-clientpref-night,
html.skin-theme-clientpref-os.skin-theme-clientpref-os,
html.skin-theme-clientpref-night body,
html.skin-theme-clientpref-os body`;

  const desktopCSS = getDesktopPatternCSS(theme, options.includeDesktopPattern);
  const titlebarBg = getTitlebarBackgroundCSS(theme);
  const titlebarParts = buildTitlebarHeadingCSS(theme);
  const linkDecoration = options.underlineLinks ? 'underline' : 'none';
  const linkHoverDecoration = 'underline';
  const darkChrome = !isDynamicStylusBundle && isDarkHex(theme.windowBg);
  const includeVector = options.skinTarget === 'both' || options.skinTarget === 'vector-2022';
  const includeMinerva = options.skinTarget === 'both' || options.skinTarget === 'minerva-neue';

  const scanlinesRule = options.crtScanlines
    ? `
${bodySel}::after {
  content: "";
  position: ${isScopedPreview ? 'absolute' : 'fixed'};
  inset: 0;
  pointer-events: none;
  z-index: 99999;
  background: repeating-linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0) 0px,
    rgba(0, 0, 0, 0) 2px,
    rgba(0, 0, 0, 0.055) 2px,
    rgba(0, 0, 0, 0.055) 4px
  );
}`
    : '';

  // Outer header + page container shell:
  // On real Wikipedia, .vector-header-container sits directly above .mw-page-container,
  // so both share identical max-width and window framing to look like one unified OS window.
  const headerContainerRule = isScopedPreview
    ? ''
    : options.layoutChrome === 'windowed'
    ? `
.vector-header-container {
  width: calc(100% - 24px) !important;
  max-width: 1320px !important;
  margin: 16px auto 0 auto !important;
  box-sizing: border-box !important;
  background: var(--os-window-bg) !important;
  border: var(--os-border-width) solid var(--os-border-outer) !important;
  border-bottom: 1px solid var(--os-border-dark) !important;
  box-shadow: inset 1px 1px 0 var(--os-border-light), inset -1px 0 0 var(--os-border-dark), 4px 4px 0 rgba(0, 0, 0, 0.28) !important;
  border-radius: var(--os-radius) var(--os-radius) 0 0 !important;
  padding: 2px 10px !important;
}`
    : options.layoutChrome === 'tiled'
    ? `
.vector-header-container {
  width: calc(100% - 16px) !important;
  max-width: 100% !important;
  margin: 8px 8px 0 8px !important;
  box-sizing: border-box !important;
  background: var(--os-window-bg) !important;
  border: var(--os-border-width) solid var(--os-border-outer) !important;
  border-bottom: 1px solid var(--os-border-dark) !important;
  box-shadow: inset 1px 1px 0 var(--os-border-light), inset -1px 0 0 var(--os-border-dark) !important;
  padding: 2px 10px !important;
}`
    : `
.vector-header-container {
  width: 100% !important;
  max-width: 100% !important;
  margin: 0 !important;
  box-sizing: border-box !important;
  background: var(--os-window-bg) !important;
  border-bottom: 1px solid var(--os-border-dark) !important;
  padding: 0 10px !important;
}`;

  const windowContainerRule =
    options.layoutChrome === 'windowed'
      ? isScopedPreview
        ? `
  max-width: 1320px;
  margin: 14px auto;
  background: var(--os-window-bg);
  border: var(--os-border-width) solid var(--os-border-outer);
  box-shadow: var(--os-bevel-outset), 4px 4px 0 rgba(0, 0, 0, 0.28);
  border-radius: var(--os-radius);
  padding: 8px;`
        : `
  width: calc(100% - 24px) !important;
  max-width: 1320px !important;
  margin: 0 auto 18px auto !important;
  box-sizing: border-box !important;
  background: var(--os-window-bg) !important;
  border: var(--os-border-width) solid var(--os-border-outer) !important;
  border-top: none !important;
  box-shadow: inset 1px 0 0 var(--os-border-light), inset -1px -1px 0 var(--os-border-dark), 4px 4px 0 rgba(0, 0, 0, 0.28) !important;
  border-radius: 0 0 var(--os-radius) var(--os-radius) !important;
  padding: 12px 14px 18px 14px !important;`
      : options.layoutChrome === 'tiled'
      ? isScopedPreview
        ? `
  max-width: 100%;
  margin: 8px;
  background: var(--os-window-bg);
  border: var(--os-border-width) solid var(--os-border-outer);
  box-shadow: var(--os-bevel-outset);
  padding: 6px;`
        : `
  width: calc(100% - 16px) !important;
  max-width: 100% !important;
  margin: 0 8px 8px 8px !important;
  box-sizing: border-box !important;
  background: var(--os-window-bg) !important;
  border: var(--os-border-width) solid var(--os-border-outer) !important;
  border-top: none !important;
  box-shadow: inset 1px 0 0 var(--os-border-light), inset -1px -1px 0 var(--os-border-dark) !important;
  padding: 10px 12px 14px 12px !important;`
      : `
  width: 100% !important;
  max-width: 100% !important;
  margin: 0 !important;
  box-sizing: border-box !important;
  background: var(--os-window-bg) !important;
  padding: 10px 16px !important;`;

  const vector2022Rules = includeVector
    ? `
/* --- Vector 2022 Shell & Chrome --- */
${headerContainerRule}

${scopePrefix} .mw-page-container {
  ${windowContainerRule}
  color: var(--os-text) !important;
}

${
  isScopedPreview
    ? `${scopePrefix} .mw-header {
  background: var(--os-window-bg) !important;
  border-bottom: 1px solid var(--os-border-dark) !important;
  box-shadow: inset 0 1px 0 var(--os-border-light) !important;
  color: var(--os-text) !important;
}`
    : `.mw-header {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
  width: 100% !important;
  max-width: 100% !important;
  margin: 0 !important;
  padding: 4px 4px !important;
  box-sizing: border-box !important;
  color: var(--os-text) !important;
}

.mw-page-container-inner {
  column-gap: 16px !important;
  padding-top: 2px !important;
}

.mw-footer-container,
footer#footer {
  background: var(--os-window-bg) !important;
  color: var(--os-text-muted) !important;
  border-top: 1px solid var(--os-border-dark) !important;
  padding-top: 12px !important;
}`
}

${scopePrefix} .vector-sticky-header {
  ${isDynamicStylusBundle ? 'background: var(--os-titlebar-bg);' : titlebarBg}
  color: var(--os-titlebar-text) !important;
  border-bottom: 1px solid var(--os-border-outer) !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.25) !important;
}

${
  isDynamicStylusBundle ? '' : buildThemeIconAndLogoCSS(theme, options, isScopedPreview)
}

${scopePrefix} .vector-page-titlebar #p-lang-btn .vector-dropdown-label {
  color: var(--os-text) !important;
}

${
  isDynamicStylusBundle
    ? `${scopePrefix} .cdx-text-input__icon,
${scopePrefix} .vector-search-box-input ~ .cdx-text-input__icon {
  color: var(--os-text-muted) !important;
}`
    : ''
}

${scopePrefix} .vector-menu-heading,
${scopePrefix} .vector-menu-portal .vector-menu-heading,
${scopePrefix} .vector-pinnable-header-label {
  color: var(--os-text-muted) !important;
}

/* --- Sidebars & Pinned Panels (Clean Retro Tool Windows) --- */
${scopePrefix} .vector-column-start,
${scopePrefix} .vector-column-end,
${scopePrefix} .vector-pinned-container,
${scopePrefix} .vector-sticky-pinned-container,
${scopePrefix} .vector-main-menu-container,
${scopePrefix} .vector-page-tools-container,
${scopePrefix} .vector-appearance-landmark {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
  color: var(--os-text) !important;
  min-width: 0;
}

${scopePrefix} .vector-sticky-pinned-container::after,
${scopePrefix} .vector-pinned-container::after {
  display: none !important;
  content: none !important;
}

${scopePrefix} #vector-main-menu-pinned-container,
${scopePrefix} #vector-page-tools-pinned-container,
${scopePrefix} #vector-appearance-pinned-container {
  max-height: none !important;
  overflow: visible !important;
}

${scopePrefix} .vector-main-menu,
${scopePrefix} .vector-page-tools,
${scopePrefix} .vector-appearance,
${scopePrefix} .vector-toc {
  background: var(--os-window-bg) !important;
  color: var(--os-text) !important;
  border: 1px solid var(--os-border-outer) !important;
  box-shadow: var(--os-bevel-outset) !important;
  border-radius: var(--os-radius) !important;
  padding: 10px 12px !important;
  margin: 0 0 12px 0 !important;
  box-sizing: border-box !important;
  max-height: none !important;
  overflow: visible !important;
}

/* Keep Wikipedia's TOC collapse toggles cleanly inside the TOC panel */
${scopePrefix} .vector-toc .vector-toc-contents {
  padding-left: 20px !important;
  margin-left: 0 !important;
}

${scopePrefix} .vector-toc .vector-toc-toggle {
  left: -20px !important;
  top: 2px !important;
  width: 15px !important;
  height: 15px !important;
  min-width: 15px !important;
  min-height: 15px !important;
  padding: 0 !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
}

${scopePrefix} .vector-pinnable-header {
  display: flex !important;
  align-items: center !important;
  justify-content: space-between !important;
  gap: 6px !important;
  border-bottom: 1px solid var(--os-border-dark) !important;
  padding-bottom: 6px !important;
  margin-bottom: 8px !important;
}

${scopePrefix} .vector-pinnable-header-toggle-button {
  padding: 1px 6px !important;
  font-size: 11px !important;
  line-height: 1.3 !important;
}

${withClientPrefPrefixes(
  [
    '.vector-toc .vector-toc-list-item:not(.vector-toc-list-item-active) > .vector-toc-link',
    '.vector-toc .vector-toc-list-item:not(.vector-toc-list-item-active) > .vector-toc-link:link',
    '.vector-toc .vector-toc-list-item:not(.vector-toc-list-item-active) > .vector-toc-link:visited',
    '.vector-toc .vector-toc-list-item:not(.vector-toc-list-item-active) > .vector-toc-link:focus',
    '.vector-toc .vector-toc-list-item:not(.vector-toc-list-item-active) > .vector-toc-link .vector-toc-text',
    '.vector-toc .vector-toc-list-item:not(.vector-toc-list-item-active) > .vector-toc-link .vector-toc-numb',
    '.vector-toc .vector-toc-list-item:not(.vector-toc-list-item-active) > .vector-toc-link span',
    '.vector-toc .vector-toc-list-item:not(.vector-toc-list-item-active) > .vector-toc-link div',
  ],
  isScopedPreview,
  scopePrefix
)} {
  color: var(--os-link) !important;
  opacity: 1 !important;
}

${withClientPrefPrefixes(
  [
    '.vector-toc .vector-toc-list-item:not(.vector-toc-list-item-active) > .vector-toc-link:hover',
    '.vector-toc .vector-toc-list-item:not(.vector-toc-list-item-active) > .vector-toc-link:hover .vector-toc-text',
    '.vector-toc .vector-toc-list-item:not(.vector-toc-list-item-active) > .vector-toc-link:hover .vector-toc-numb',
  ],
  isScopedPreview,
  scopePrefix
)} {
  color: var(--os-heading) !important;
  text-decoration: underline !important;
  opacity: 1 !important;
}

${withClientPrefPrefixes(
  [
    '.vector-toc .vector-pinnable-header-label',
    '.vector-main-menu .vector-pinnable-header-label',
    '.vector-page-tools .vector-pinnable-header-label',
    '.vector-appearance .vector-pinnable-header-label',
    '.vector-appearance .cdx-radio__label',
    '.vector-appearance label',
  ],
  isScopedPreview,
  scopePrefix
)} {
  color: var(--os-text) !important;
  opacity: 1 !important;
}

${withClientPrefPrefixes(
  [
    '.vector-toc .vector-toc-list-item-active > .vector-toc-link',
    '.vector-toc .vector-toc-list-item-active > .vector-toc-link:link',
    '.vector-toc .vector-toc-list-item-active > .vector-toc-link:visited',
    '.vector-toc .vector-toc-list-item-active > .vector-toc-link:hover',
    '.vector-toc .vector-toc-list-item-active > .vector-toc-link:focus',
    '.vector-toc .vector-toc-list-item-active > .vector-toc-link:active',
  ],
  isScopedPreview,
  scopePrefix
)} {
  background: var(--os-accent) !important;
  color: var(--os-accent-text) !important;
  padding: 2px 6px !important;
  border-radius: var(--os-radius) !important;
  opacity: 1 !important;
}

${withClientPrefPrefixes(
  [
    '.vector-toc .vector-toc-list-item-active > .vector-toc-link .vector-toc-text',
    '.vector-toc .vector-toc-list-item-active > .vector-toc-link .vector-toc-numb',
    '.vector-toc .vector-toc-list-item-active > .vector-toc-link *',
  ],
  isScopedPreview,
  scopePrefix
)} {
  color: var(--os-accent-text) !important;
  background: transparent !important;
  opacity: 1 !important;
}

/* --- Center Article Window (.mw-content-container stays unpadded wrapper) --- */
${scopePrefix} .mw-content-container {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
  padding: 0 !important;
  margin: 0 !important;
  min-width: 0;
}

${scopePrefix} .mw-page-container main#content,
${scopePrefix} .mw-page-container #content,
${scopePrefix} .mw-page-container .mw-body,
${scopePrefix} main#content,
${scopePrefix} .mw-body {
  background: var(--os-surface-bg) !important;
  color: var(--os-text) !important;
  border: 1px solid var(--os-border-outer) !important;
  box-shadow: var(--os-bevel-inset) !important;
  padding: 1px 1px 22px 1px !important;
  padding-inline: 1px !important;
  border-radius: var(--os-radius) !important;
  box-sizing: border-box !important;
  min-width: 0 !important;
  column-gap: 0 !important;
  grid-template-columns: minmax(0, 1fr) auto !important;
  grid-template-rows: min-content min-content min-content 1fr !important;
  grid-template-areas:
    'titlebar-cx titlebar-cx'
    'titlebar titlebar'
    'toolbar toolbar'
    'content columnEnd' !important;
}

${scopePrefix} .mw-page-container main#content > :not(.vector-page-titlebar):not(.vector-page-toolbar):not(.vector-column-end),
${scopePrefix} .mw-page-container #content > :not(.vector-page-titlebar):not(.vector-page-toolbar):not(.vector-column-end),
${scopePrefix} .mw-page-container .mw-body > :not(.vector-page-titlebar):not(.vector-page-toolbar):not(.vector-column-end) {
  padding-left: 21px !important;
  padding-right: 21px !important;
  box-sizing: border-box !important;
  min-width: 0 !important;
}

${scopePrefix} #content > #bodyContent,
${scopePrefix} #content > .vector-body,
${scopePrefix} .mw-body > #bodyContent,
${scopePrefix} .mw-body > .vector-body {
  grid-area: content !important;
  grid-column: 1 !important;
}

${scopePrefix} #content > .vector-column-end,
${scopePrefix} .mw-body > .vector-column-end {
  grid-area: columnEnd !important;
  grid-column: 2 !important;
  box-sizing: border-box !important;
}

${scopePrefix} #content > .vector-column-end:has(.vector-pinnable-element),
${scopePrefix} .mw-body > .vector-column-end:has(.vector-pinnable-element) {
  padding: 0 12px 0 16px !important;
}

/* --- Article Titlebar --- */
${scopePrefix} .vector-page-titlebar,
${scopePrefix} .mw-body > .vector-page-titlebar,
${scopePrefix} #content > .vector-page-titlebar {
  ${
    isDynamicStylusBundle
      ? `background: var(--os-titlebar-bg);
  color: var(--os-titlebar-text) !important;
  padding: 3px 10px !important;`
      : titlebarParts.barCSS
  }
  grid-area: titlebar !important;
  grid-column: 1 / -1 !important;
  width: 100% !important;
  max-width: none !important;
  min-width: 0 !important;
  margin: 0 0 16px 0 !important;
  margin-inline: 0 !important;
  justify-self: stretch !important;
  border-bottom: 1px solid var(--os-border-outer) !important;
  display: flex !important;
  align-items: center !important;
  justify-content: space-between !important;
  gap: 8px !important;
  flex-wrap: nowrap !important;
  min-height: 28px !important;
  box-sizing: border-box !important;
  position: relative !important;
  z-index: 3 !important;
}

${scopePrefix} .vector-page-titlebar:has(+ .vector-page-toolbar),
${scopePrefix} .mw-body > .vector-page-titlebar:has(+ .vector-page-toolbar),
${scopePrefix} #content > .vector-page-titlebar:has(+ .vector-page-toolbar) {
  margin: 0 !important;
  margin-inline: 0 !important;
}

${scopePrefix} .vector-page-titlebar::after {
  display: none !important;
  content: none !important;
}

${scopePrefix} .vector-page-titlebar > * {
  flex-shrink: 0;
}

${scopePrefix} .vector-page-titlebar h1#firstHeading,
${scopePrefix} .vector-page-titlebar .mw-first-heading {
  color: var(--os-titlebar-text) !important;
  font-family: var(--os-ui-font) !important;
  font-size: 1.05rem !important;
  font-weight: 700 !important;
  line-height: 1.15 !important;
  flex: 1 1 auto !important;
  min-width: 0 !important;
  margin: 0 !important;
  ${
    isDynamicStylusBundle
      ? `padding: 0 !important;
  background: transparent !important;
  border: none !important;`
      : titlebarParts.headingCSS
  }
}

${scopePrefix} .vector-page-titlebar #p-lang-btn {
  margin: 0 !important;
  position: relative !important;
  z-index: 4 !important;
  flex-shrink: 0 !important;
}

${scopePrefix} .vector-page-titlebar #p-lang-btn .vector-dropdown-label {
  margin: 0 !important;
  padding: 2px 7px !important;
  font-size: 11px !important;
  line-height: 1.15 !important;
  white-space: nowrap !important;
}

${scopePrefix} .vector-dropdown-content {
  background: var(--os-window-bg) !important;
  color: var(--os-text) !important;
  border: 1px solid var(--os-border-outer) !important;
  box-shadow: var(--os-bevel-outset) !important;
  border-radius: var(--os-radius) !important;
}

/* --- Page Toolbar & Folder Tabs --- */
${scopePrefix} .vector-page-toolbar {
  background: var(--os-window-bg) !important;
  border-bottom: 1px solid var(--os-border-dark) !important;
  box-shadow: inset 0 1px 0 var(--os-border-light) !important;
  padding: 6px 12px 0 12px !important;
  margin: 0 0 6px 0 !important;
  box-sizing: border-box !important;
}

${scopePrefix} .mw-body .vector-page-toolbar,
${scopePrefix} .mw-body > .vector-page-toolbar,
${scopePrefix} #content > .vector-page-toolbar {
  grid-area: toolbar !important;
  grid-column: 1 / -1 !important;
  width: 100% !important;
  max-width: none !important;
  min-width: 0 !important;
  margin: 0 0 16px 0 !important;
  margin-inline: 0 !important;
  justify-self: stretch !important;
  position: relative !important;
  z-index: 2 !important;
}

${scopePrefix} .vector-page-toolbar-container {
  display: flex !important;
  align-items: flex-end !important;
  justify-content: space-between !important;
  flex-wrap: wrap !important;
  gap: 8px !important;
  box-shadow: none !important;
  margin: 0 !important;
  padding: 0 !important;
  border: none !important;
}

${scopePrefix} #left-navigation,
${scopePrefix} #right-navigation {
  display: flex !important;
  align-items: flex-end !important;
  gap: 6px !important;
  margin: 0 !important;
  padding: 0 !important;
  float: none !important;
}

${scopePrefix} .vector-menu-tabs {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
  padding: 0 !important;
  margin: 0 !important;
  float: none !important;
  height: auto !important;
}

${scopePrefix} .vector-menu-tabs .vector-menu-content-list {
  display: flex !important;
  align-items: flex-end !important;
  gap: 2px !important;
  list-style: none !important;
  margin: 0 !important;
  padding: 0 !important;
}

${scopePrefix} .vector-menu-tabs .mw-list-item {
  margin: 0 !important;
  padding: 0 !important;
  border: none !important;
  background: transparent !important;
  float: none !important;
  display: flex !important;
  align-items: flex-end !important;
}

${scopePrefix} .vector-menu-tabs .mw-list-item:not(.mw-watchlink) > a:not(.cdx-button) {
  display: inline-flex !important;
  align-items: center !important;
  background: var(--os-window-bg) !important;
  color: var(--os-text) !important;
  border: 1px solid var(--os-border-outer) !important;
  border-bottom: none !important;
  box-shadow: inset 1px 1px 0 var(--os-border-light), inset -1px 0 0 var(--os-border-dark) !important;
  padding: 4px 10px !important;
  margin: 0 !important;
  font-family: var(--os-ui-font) !important;
  font-size: 12px !important;
  line-height: 1.35 !important;
  height: auto !important;
  text-decoration: none !important;
}

${scopePrefix} .vector-menu-tabs .mw-list-item.selected:not(.mw-watchlink) > a:not(.cdx-button) {
  background: var(--os-surface-bg) !important;
  color: var(--os-heading) !important;
  font-weight: 700 !important;
  position: relative !important;
  top: 1px !important;
  padding-bottom: 5px !important;
  z-index: 2 !important;
}

${scopePrefix} .vector-page-toolbar .mw-watchlink > a,
${scopePrefix} .vector-page-toolbar .vector-dropdown {
  margin-bottom: 3px !important;
}`
    : '';

  const minervaRoot = isScopedPreview
    ? `${scopePrefix} .skin-minerva`
    : `body.skin-minerva, .skin-minerva`;

  const minervaPageFrame =
    options.layoutChrome === 'windowed'
      ? `max-width: 980px !important;
  margin: 14px auto !important;
  background: var(--os-window-bg) !important;
  border: var(--os-border-width) solid var(--os-border-outer) !important;
  box-shadow: var(--os-bevel-outset), 4px 4px 0 rgba(0, 0, 0, 0.28) !important;
  border-radius: var(--os-radius) !important;
  padding: 6px !important;`
      : options.layoutChrome === 'tiled'
      ? `max-width: 100% !important;
  margin: 6px !important;
  background: var(--os-window-bg) !important;
  border: var(--os-border-width) solid var(--os-border-outer) !important;
  box-shadow: var(--os-bevel-outset) !important;
  padding: 5px !important;`
      : `max-width: 100% !important;
  margin: 0 !important;
  background: var(--os-window-bg) !important;
  padding: 4px !important;`;

  const minervaRules = includeMinerva
    ? `
/* --- MinervaNeue (Mobile / ?useskin=minerva) Shell & Chrome --- */
${minervaRoot} {
  ${isScopedPreview ? '' : desktopCSS}
  color: var(--os-text) !important;
  font-family: var(--os-article-font) !important;
}

${scopePrefix} .skin-minerva #mw-mf-viewport {
  background: transparent !important;
}

${scopePrefix} .skin-minerva #mw-mf-page-center {
  ${minervaPageFrame}
  color: var(--os-text) !important;
  box-sizing: border-box !important;
  overflow-x: hidden !important;
}

@media (max-width: 720px) {
  ${scopePrefix} .skin-minerva #mw-mf-page-center {
    margin: ${options.layoutChrome === 'full-bleed' ? '0' : '4px'} !important;
    padding: 4px !important;
  }
}

/* Remove MinervaNeue's desktop max-width caps so content and titlebar fill the OS window cleanly */
${scopePrefix} .skin-minerva .minerva-header,
${scopePrefix} .skin-minerva .pre-content,
${scopePrefix} .skin-minerva .heading-holder,
${scopePrefix} .skin-minerva .content,
${scopePrefix} .skin-minerva .content-unstyled,
${scopePrefix} .skin-minerva .post-content,
${scopePrefix} .skin-minerva .banner-container {
  max-width: none !important;
  box-sizing: border-box !important;
}

${scopePrefix} .skin-minerva .content,
${scopePrefix} .skin-minerva .content-unstyled,
${scopePrefix} .skin-minerva .post-content,
${scopePrefix} .skin-minerva .banner-container {
  margin-left: 0 !important;
  margin-right: 0 !important;
  width: auto !important;
}

${scopePrefix} .skin-minerva .header-container,
${scopePrefix} .skin-minerva .header-chrome {
  background: var(--os-window-bg) !important;
  color: var(--os-text) !important;
  border: 1px solid var(--os-border-outer) !important;
  box-shadow: inset 1px 1px 0 var(--os-border-light), inset -1px -1px 0 var(--os-border-dark) !important;
  font-family: var(--os-ui-font) !important;
  margin: 0 0 6px 0 !important;
  padding: 0 !important;
  height: auto !important;
  min-height: 0 !important;
}

${scopePrefix} .skin-minerva .minerva-header {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
  width: 100% !important;
  height: auto !important;
  min-height: 38px !important;
  margin: 0 !important;
  padding: 4px 8px !important;
  display: flex !important;
  align-items: center !important;
  justify-content: space-between !important;
  gap: 8px !important;
}

${scopePrefix} .skin-minerva .minerva-header .navigation-drawer {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
  margin: 0 !important;
  padding: 0 !important;
  width: auto !important;
  height: auto !important;
  display: inline-flex !important;
  align-items: center !important;
  overflow: visible !important;
}

${scopePrefix} .skin-minerva .minerva-header #mw-mf-main-menu-button {
  margin: 0 6px 0 0 !important;
  padding: 3px 6px !important;
  min-width: 28px !important;
  min-height: 28px !important;
  height: 28px !important;
  width: auto !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  box-sizing: border-box !important;
}

${scopePrefix} .skin-minerva .minerva-header .branding-box {
  margin: 0 10px 0 0 !important;
  padding: 0 !important;
  height: auto !important;
  width: auto !important;
  display: inline-flex !important;
  align-items: center !important;
  flex-shrink: 0 !important;
}

${scopePrefix} .skin-minerva .minerva-header .search-box {
  margin: 0 auto 0 0 !important;
  padding: 0 !important;
  flex: 1 1 220px !important;
  max-width: 420px !important;
  display: flex !important;
  align-items: center !important;
}

${scopePrefix} .skin-minerva .minerva-header .search-box .search,
${scopePrefix} .skin-minerva .minerva-header .search-box input[type="search"] {
  height: 28px !important;
  min-height: 28px !important;
  padding-top: 2px !important;
  padding-bottom: 2px !important;
  box-sizing: border-box !important;
}

${scopePrefix} .skin-minerva .minerva-user-notifications,
${scopePrefix} .skin-minerva .header-action {
  display: inline-flex !important;
  align-items: center !important;
  gap: 4px !important;
  margin: 0 0 0 auto !important;
  height: auto !important;
}

${scopePrefix} .skin-minerva .minerva-header .minerva-user-notifications .cdx-button,
${scopePrefix} .skin-minerva .minerva-header .header-action .cdx-button,
${scopePrefix} .skin-minerva .minerva-header .cdx-button--icon-only {
  min-height: 28px !important;
  height: 28px !important;
  padding: 2px 7px !important;
  margin: 0 !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  box-sizing: border-box !important;
}

${scopePrefix} .skin-minerva .mw-logo-wordmark,
${scopePrefix} .skin-minerva .minerva-icon,
${scopePrefix} .skin-minerva .cdx-icon {
  color: var(--os-text) !important;
}

${scopePrefix} .skin-minerva main#content,
${scopePrefix} .skin-minerva .mw-body,
${scopePrefix} .skin-minerva .content {
  background: var(--os-surface-bg) !important;
  color: var(--os-text) !important;
  font-family: var(--os-article-font) !important;
}

${scopePrefix} .skin-minerva main#content,
${scopePrefix} .skin-minerva .mw-body {
  border: 1px solid var(--os-border-outer) !important;
  box-shadow: var(--os-bevel-inset) !important;
  border-radius: var(--os-radius) !important;
  padding: 0 16px 18px 16px !important;
  padding-inline: 16px !important;
  margin: 0 !important;
  box-sizing: border-box !important;
}

${scopePrefix} .skin-minerva .pre-content.heading-holder,
${scopePrefix} .skin-minerva .heading-holder {
  background: var(--os-window-bg) !important;
  color: var(--os-text) !important;
  border-bottom: 1px solid var(--os-border-dark) !important;
  box-shadow: inset 0 -1px 0 var(--os-border-light) !important;
  width: auto !important;
  margin: 0 -15px 14px -15px !important;
  padding: 0 !important;
}

${scopePrefix} .skin-minerva .page-heading,
${scopePrefix} .skin-minerva .heading-holder .mw-heading1 {
  margin: 0 !important;
  padding: 0 !important;
  border: none !important;
  background: transparent !important;
  box-shadow: none !important;
}

${scopePrefix} .skin-minerva .minerva-titlebar {
  ${
    isDynamicStylusBundle
      ? `background: var(--os-titlebar-bg);
  color: var(--os-titlebar-text) !important;
  padding: 3px 10px !important;`
      : titlebarParts.barCSS
  }
  border-bottom: 1px solid var(--os-border-outer) !important;
  display: flex !important;
  align-items: center !important;
  justify-content: space-between !important;
  gap: 8px !important;
  min-height: 28px !important;
  box-sizing: border-box !important;
}

${scopePrefix} .skin-minerva .heading-holder h1#firstHeading,
${scopePrefix} .skin-minerva .heading-holder .mw-first-heading,
${scopePrefix} .skin-minerva main#content h1#firstHeading {
  color: var(--os-titlebar-text) !important;
  font-family: var(--os-ui-font) !important;
  font-size: 1.05rem !important;
  font-weight: 700 !important;
  line-height: 1.2 !important;
  margin: 0 !important;
  width: 100% !important;
  box-sizing: border-box !important;
  ${
    isDynamicStylusBundle
      ? `padding: 4px 12px !important;
  background: var(--os-titlebar-bg) !important;
  border-bottom: 1px solid var(--os-border-outer) !important;`
      : `${
          isScopedPreview
            ? titlebarParts.headingCSS
            : `${theme.titlebarStyle === 'gem-stripe' ? 'background: #FFFFFF !important;' : titlebarBg}\n  padding: 4px 12px !important;\n  border-bottom: 1px solid var(--os-border-outer) !important;`
        }`
  }
}

${scopePrefix} .skin-minerva .minerva-titlebar h1#firstHeading,
${scopePrefix} .skin-minerva .minerva-titlebar .mw-first-heading {
  width: auto !important;
  border-bottom: none !important;
  ${isDynamicStylusBundle ? 'padding: 0 !important; background: transparent !important;' : titlebarParts.headingCSS}
}

${scopePrefix} .skin-minerva .tagline,
${scopePrefix} .skin-minerva .minerva-subtitle,
${scopePrefix} .skin-minerva .heading-holder > a {
  padding: 3px 12px 2px 12px !important;
  margin: 0 !important;
  font-family: var(--os-ui-font) !important;
  font-size: 11px !important;
  color: var(--os-text-muted) !important;
  background: transparent !important;
  display: inline-block !important;
}

${scopePrefix} .skin-minerva .minerva__tab-container {
  display: flex !important;
  align-items: flex-end !important;
  gap: 3px !important;
  padding: 4px 12px 0 12px !important;
  margin: 2px 0 0 0 !important;
  border-bottom: 1px solid var(--os-border-dark) !important;
}

${scopePrefix} .skin-minerva .minerva__tab {
  display: inline-flex !important;
  align-items: center !important;
  padding: 3px 10px !important;
  margin: 0 !important;
  background: var(--os-window-bg) !important;
  color: var(--os-text) !important;
  border: 1px solid var(--os-border-outer) !important;
  border-bottom: none !important;
  box-shadow: inset 1px 1px 0 var(--os-border-light), inset -1px 0 0 var(--os-border-dark) !important;
  font-family: var(--os-ui-font) !important;
  font-size: 11.5px !important;
  text-decoration: none !important;
}

${scopePrefix} .skin-minerva .minerva__tab.selected {
  background: var(--os-surface-bg) !important;
  color: var(--os-heading) !important;
  font-weight: 700 !important;
  position: relative !important;
  top: 1px !important;
  padding-bottom: 4px !important;
  z-index: 2 !important;
}

${scopePrefix} .skin-minerva #page-actions,
${scopePrefix} .skin-minerva .page-actions-menu {
  background: var(--os-window-bg) !important;
  border-top: 1px solid var(--os-border-light) !important;
  padding: 5px 12px !important;
  margin: 0 !important;
  width: 100% !important;
  box-sizing: border-box !important;
}

${scopePrefix} .skin-minerva .page-actions-menu__list {
  display: flex !important;
  align-items: center !important;
  justify-content: flex-start !important;
  flex-wrap: wrap !important;
  gap: 6px !important;
  margin: 0 !important;
  padding: 0 !important;
  list-style: none !important;
}

${scopePrefix} .skin-minerva .page-actions-menu__list > li {
  margin: 0 !important;
  padding: 0 !important;
  flex: 0 0 auto !important;
}

${scopePrefix} .skin-minerva .page-actions-menu__list > li > a,
${scopePrefix} .skin-minerva .page-actions-menu__list > li > button {
  ${isDynamicStylusBundle ? '' : getButtonSurfaceCSS(theme).normal}
  color: var(--os-text) !important;
  font-family: var(--os-ui-font) !important;
  font-size: 11.5px !important;
  padding: 3px 8px !important;
  text-decoration: none !important;
  display: inline-flex !important;
  align-items: center !important;
  gap: 4px !important;
  height: auto !important;
  width: auto !important;
}

${scopePrefix} .skin-minerva .section-heading {
  display: flex !important;
  align-items: center !important;
  gap: 6px !important;
  cursor: pointer;
}

${scopePrefix} .skin-minerva .collapsible-block {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

/* MinervaNeue Navigation Drawer, Overlays & Footer */
${scopePrefix} .skin-minerva #mw-mf-page-left,
${scopePrefix} .skin-minerva nav.navigation-drawer,
${scopePrefix} .skin-minerva .toggle-list__list {
  background: var(--os-window-bg) !important;
  color: var(--os-text) !important;
  border-right: 1px solid var(--os-border-outer) !important;
  box-shadow: var(--os-bevel-outset) !important;
  font-family: var(--os-ui-font) !important;
}

${scopePrefix} .skin-minerva .navigation-drawer a,
${scopePrefix} .skin-minerva .toggle-list-item__anchor {
  color: var(--os-text) !important;
  border-bottom: 1px solid var(--os-border-dark) !important;
}

${scopePrefix} .skin-minerva .navigation-drawer a:hover,
${scopePrefix} .skin-minerva .toggle-list-item__anchor:hover {
  background: var(--os-accent) !important;
  color: var(--os-accent-text) !important;
}

${scopePrefix} .skin-minerva .overlay,
${scopePrefix} .skin-minerva .overlay-content,
${scopePrefix} .skin-minerva .search-overlay .results {
  background: var(--os-surface-bg) !important;
  color: var(--os-text) !important;
}

${scopePrefix} .skin-minerva .overlay-header-container,
${scopePrefix} .skin-minerva .overlay-header {
  background: var(--os-window-bg) !important;
  color: var(--os-text) !important;
  border-bottom: 1px solid var(--os-border-dark) !important;
}

${scopePrefix} .skin-minerva footer.mw-footer,
${scopePrefix} .skin-minerva .minerva-footer {
  background: var(--os-window-bg) !important;
  color: var(--os-text-muted) !important;
  border-top: 1px solid var(--os-border-dark) !important;
  box-shadow: inset 0 1px 0 var(--os-border-light) !important;
  margin-top: 8px !important;
  padding: 10px 12px !important;
  font-family: var(--os-ui-font) !important;
}`
    : '';;

  return `
${rootSel} {
  ${isScopedPreview || isDynamicStylusBundle ? '' : `color-scheme: ${darkChrome ? 'dark' : 'light'} !important;\n  `}${buildThemeVariablesBlock(theme, options)}
  /* Override Wikipedia Codex / Vector 2022 core color tokens (Day, Night & OS modes) */
  --background-color-base: var(--os-surface-bg);
  --background-color-neutral: var(--os-window-bg);
  --background-color-neutral-subtle: var(--os-surface-alt);
  --background-color-interactive: var(--os-window-bg);
  --background-color-interactive-subtle: var(--os-surface-alt);
  --background-color-disabled: var(--os-surface-alt);
  --background-color-disabled-subtle: var(--os-surface-alt);
  --background-color-progressive: var(--os-accent);
  --background-color-progressive-subtle: var(--os-surface-alt);
  --background-color-inverted: var(--os-heading);
  --color-base: var(--os-text);
  --color-base--hover: var(--os-heading);
  --color-base--subtle: var(--os-text-muted);
  --color-base-fixed: var(--os-text);
  --color-emphasized: var(--os-heading);
  --color-subtle: var(--os-text-muted);
  --color-placeholder: var(--os-text-muted);
  --color-disabled: var(--os-text-muted);
  --color-inverted: var(--os-surface-bg);
  --color-inverted-fixed: var(--os-surface-bg);
  --color-progressive: var(--os-link);
  --color-progressive--hover: var(--os-link);
  --color-progressive--active: var(--os-link);
  --color-visited: var(--os-link-visited);
  --color-visited--hover: var(--os-link-visited);
  --color-destructive: ${darkChrome ? '#f87171' : '#b91c1c'};
  --color-link-red: ${darkChrome ? '#f87171' : '#b91c1c'};
  --color-link-red--visited: ${darkChrome ? '#fca5a5' : '#991b1b'};
  --filter-invert-icon: 0 !important;
  --filter-invert-primary-button-icon: 0 !important;
  --opacity-icon-base: 1;
  --opacity-icon-base--hover: 1;
  --opacity-icon-base--selected: 1;
  --opacity-icon-base--disabled: 0.5;
  --opacity-icon-subtle: 0.85;
  --opacity-icon-accessory: 0.85;
  --border-color-base: var(--os-border-dark);
  --border-color-subtle: var(--os-border-dark);
  --border-color-muted: var(--os-border-dark);
  --border-color-interactive: var(--os-border-outer);
  --font-family-sans: var(--os-article-font);
}

${bodySel} {
  ${desktopCSS}
  color: var(--os-text) !important;
  font-family: var(--os-article-font) !important;
  line-height: 1.6;
}
${scanlinesRule}
${vector2022Rules}
${minervaRules}

/* --- Article Content & MediaWiki Elements --- */
${scopePrefix} #mw-content-text,
${scopePrefix} .mw-parser-output {
  font-family: var(--os-article-font) !important;
  color: var(--os-text) !important;
  font-size: 14.5px;
}

${withClientPrefPrefixes(
  [
    '.mw-parser-output a',
    '.vector-menu-content-list a',
    '.vector-menu-content-list a:link',
    '.vector-menu-content-list a:visited',
    '#footer a',
  ],
  isScopedPreview,
  scopePrefix
)} {
  color: var(--os-link) !important;
  text-decoration: ${linkDecoration};
  opacity: 1 !important;
}

${withClientPrefPrefixes(['.mw-parser-output a:visited'], isScopedPreview, scopePrefix)} {
  color: var(--os-link-visited) !important;
}

${scopePrefix} .mw-parser-output a:hover {
  text-decoration: ${linkHoverDecoration};
}

${withClientPrefPrefixes(['.mw-parser-output a.new'], isScopedPreview, scopePrefix)} {
  color: var(--color-link-red, #b91c1c) !important;
}

/* Prevent Wikipedia #coordinates (e.g. de.wikipedia) from overlapping .vector-page-titlebar / #p-lang-btn */
${scopePrefix} #coordinates,
${scopePrefix} .mw-parser-output #coordinates,
${scopePrefix} #mw-content-text #coordinates,
${scopePrefix} #bodyContent #coordinates,
${scopePrefix} .mw-body #coordinates,
${scopePrefix} #mw-indicator-coordinates {
  position: static !important;
  top: auto !important;
  right: auto !important;
  bottom: auto !important;
  left: auto !important;
  transform: none !important;
  float: right !important;
  clear: right !important;
  margin: 2px 0 4px 12px !important;
  padding: 2px 6px !important;
  background: var(--os-surface-alt) !important;
  color: var(--os-text) !important;
  border: 1px solid var(--os-border-dark) !important;
  border-radius: var(--os-radius) !important;
  font-size: 11.5px !important;
  line-height: 1.35 !important;
  width: auto !important;
  max-width: 100% !important;
  z-index: 1 !important;
}

${scopePrefix} #coordinates a {
  color: var(--os-link) !important;
}

${scopePrefix} .mw-indicators {
  position: relative !important;
  top: auto !important;
  right: auto !important;
  float: right !important;
  clear: right !important;
  display: inline-flex !important;
  align-items: center !important;
  gap: 6px !important;
  margin: 2px 0 4px 12px !important;
  z-index: 1 !important;
}

${scopePrefix} .mw-indicators #coordinates,
${scopePrefix} .mw-indicators #mw-indicator-coordinates {
  float: none !important;
  margin: 0 !important;
}

/* Section headings: avoid double-boxing Parsoid div.mw-heading2 > h2 */
${scopePrefix} .mw-parser-output .mw-heading2,
${scopePrefix} .mw-parser-output h2:not(.mw-heading2 h2) {
  font-family: var(--os-ui-font) !important;
  color: var(--os-heading) !important;
  background: var(--os-window-bg) !important;
  border: 1px solid var(--os-border-outer) !important;
  box-shadow: var(--os-bevel-outset) !important;
  padding: 4px 10px !important;
  margin-top: 1.5rem !important;
  margin-bottom: 0.75rem !important;
  font-size: 1.15rem !important;
  font-weight: 700 !important;
}

${scopePrefix} .mw-parser-output .mw-heading2 {
  display: flex !important;
  align-items: baseline !important;
  justify-content: space-between !important;
  gap: 8px !important;
}

${scopePrefix} .mw-parser-output .mw-heading2 h2 {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
  padding: 0 !important;
  margin: 0 !important;
  font-family: var(--os-ui-font) !important;
  color: var(--os-heading) !important;
  font-size: 1.15rem !important;
  font-weight: 700 !important;
}

${scopePrefix} .mw-parser-output .mw-heading3,
${scopePrefix} .mw-parser-output h3:not(.mw-heading3 h3) {
  font-family: var(--os-ui-font) !important;
  color: var(--os-heading) !important;
  border-bottom: 1px solid var(--os-border-dark) !important;
  padding-bottom: 2px !important;
  margin-top: 1.15rem !important;
  font-size: 1rem !important;
  font-weight: 700 !important;
}

${scopePrefix} .mw-parser-output .mw-heading3 {
  display: flex !important;
  align-items: baseline !important;
  justify-content: space-between !important;
  gap: 8px !important;
}

${scopePrefix} .mw-parser-output .mw-heading3 h3 {
  border: none !important;
  padding: 0 !important;
  margin: 0 !important;
  font-family: var(--os-ui-font) !important;
  color: var(--os-heading) !important;
  font-size: 1rem !important;
  font-weight: 700 !important;
}

/* --- Infoboxes, Sideboxes, Wikitables, TOC, & Navboxes (All Wikipedia Languages) --- */
${getInfoboxContainerSelectors(scopePrefix).join(',\n')} {
  background: var(--os-window-bg) !important;
  color: var(--os-text) !important;
  border: var(--os-border-width) solid var(--os-border-outer) !important;
  box-shadow: var(--os-bevel-outset) !important;
  border-collapse: separate !important;
  border-spacing: 1px !important;
  font-family: var(--os-ui-font) !important;
  font-size: 12.5px !important;
  border-radius: var(--os-radius) !important;
  max-width: 100% !important;
  box-sizing: border-box !important;
}

${getInfoboxDescendantSelectors(scopePrefix, [
  '.nowrap',
  '.error',
  '[style*="white-space:nowrap"]',
  '[style*="white-space: nowrap"]',
]).join(',\n')} {
  white-space: normal !important;
  overflow-wrap: break-word !important;
  word-break: break-word !important;
}

${getInfoboxDescendantSelectors(scopePrefix, ['a', 'code', '.url']).join(',\n')} {
  overflow-wrap: break-word !important;
  word-wrap: break-word !important;
}

${getInfoboxHeaderSelectors(scopePrefix).join(',\n')} {
  ${isDynamicStylusBundle ? 'background: var(--os-titlebar-bg);' : titlebarBg}
  color: var(--os-titlebar-text) !important;
  font-weight: 700 !important;
  padding: 4px 8px !important;
  height: auto !important;
  line-height: 1.25 !important;
  border: 1px solid var(--os-border-outer) !important;
}

${getInfoboxHeaderDescendantSelectors(scopePrefix).join(',\n')} {
  color: var(--os-titlebar-text) !important;
  background: transparent !important;
  background-color: transparent !important;
  background-image: none !important;
  margin-top: 0 !important;
  margin-bottom: 0 !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  line-height: 1.25 !important;
  height: auto !important;
  min-height: 0 !important;
}

${getInfoboxHeaderLinkSelectors(scopePrefix, false).join(',\n')} {
  color: var(--os-titlebar-text) !important;
  text-decoration: none !important;
}

${getInfoboxHeaderLinkSelectors(scopePrefix, true).join(',\n')} {
  color: var(--os-titlebar-text) !important;
  text-decoration: underline !important;
}

${scopePrefix} div.infobox_v2 > .entete,
${scopePrefix} div.infobox_v3 > .entete,
${scopePrefix} div.infobox_v2 > div.entete,
${scopePrefix} div.infobox_v3 > div.entete,
${scopePrefix} div.infobox_v2 > p.entete,
${scopePrefix} div.infobox_v3 > p.entete {
  display: flex !important;
  flex-direction: column !important;
  align-items: center !important;
  justify-content: center !important;
  width: 100% !important;
  height: auto !important;
  min-height: 24px !important;
}
${isDynamicStylusBundle ? buildInfoboxTitlebarGadgetsStaticCSS() : buildInfoboxTitlebarGadgetsCSS(theme, isScopedPreview)}

${getInfoboxDataCellSelectors(scopePrefix).join(',\n')} {
  background: var(--os-surface-bg) !important;
  color: var(--os-text) !important;
  border: 1px solid var(--os-border-dark) !important;
  padding: 4px 7px !important;
}

${scopePrefix} table.wikitable {
  background: var(--os-window-bg) !important;
  color: var(--os-text) !important;
  border: 1px solid var(--os-border-outer) !important;
  box-shadow: var(--os-bevel-outset) !important;
  font-family: var(--os-ui-font) !important;
  font-size: 13px !important;
}

${scopePrefix} table.wikitable > tr > th,
${scopePrefix} table.wikitable > * > tr > th {
  background: var(--os-window-bg) !important;
  color: var(--os-heading) !important;
  border: 1px solid var(--os-border-dark) !important;
  box-shadow: inset 1px 1px 0 var(--os-border-light) !important;
  padding: 5px 8px !important;
}

${scopePrefix} table.wikitable > tr > td,
${scopePrefix} table.wikitable > * > tr > td {
  background: var(--os-surface-bg) !important;
  color: var(--os-text) !important;
  border: 1px solid var(--os-border-dark) !important;
  padding: 5px 8px !important;
}

${scopePrefix} #toc,
${scopePrefix} .toc,
${scopePrefix} .thumbinner,
${scopePrefix} figure[typeof~="mw:File/Thumb"],
${scopePrefix} .catlinks,
${scopePrefix} .hatnote,
${scopePrefix} .dablink,
${scopePrefix} .relarticle,
${scopePrefix} .rellink,
${scopePrefix} .ambox,
${scopePrefix} .ombox,
${scopePrefix} .tmbox,
${scopePrefix} .cmbox,
${scopePrefix} .imbox,
${scopePrefix} .mbox-small,
${scopePrefix} .bandeau-article,
${scopePrefix} .bandeau-niveau-information,
${scopePrefix} .avviso,
${scopePrefix} .NavFrame {
  background: var(--os-window-bg) !important;
  color: var(--os-text) !important;
  border: 1px solid var(--os-border-outer) !important;
  box-shadow: var(--os-bevel-outset) !important;
  border-radius: var(--os-radius) !important;
}

${scopePrefix} .thumbcaption,
${scopePrefix} figure[typeof~="mw:File/Thumb"] > figcaption {
  color: var(--os-text) !important;
}

${scopePrefix} .navbox,
${scopePrefix} .navbox-subgroup {
  background: var(--os-window-bg) !important;
  color: var(--os-text) !important;
  border: 1px solid var(--os-border-outer) !important;
}

${scopePrefix} .navbox-title,
${scopePrefix} .NavFrame > .NavHead {
  background: var(--os-window-bg) !important;
  color: var(--os-heading) !important;
  border-bottom: 1px solid var(--os-border-dark) !important;
}

${scopePrefix} .navbox-group,
${scopePrefix} .navbox-abovebelow {
  background: var(--os-surface-alt) !important;
  color: var(--os-heading) !important;
}

${scopePrefix} .navbox-list,
${scopePrefix} .navbox-even,
${scopePrefix} .navbox-odd,
${scopePrefix} .NavFrame > .NavContent {
  background: var(--os-surface-bg) !important;
  color: var(--os-text) !important;
}

${scopePrefix} pre,
${scopePrefix} code,
${scopePrefix} .mw-highlight {
  font-family: var(--os-mono-font) !important;
  background: var(--os-surface-alt) !important;
  color: var(--os-text) !important;
  border: 1px solid var(--os-border-dark) !important;
  box-shadow: var(--os-bevel-inset) !important;
}

${scopePrefix} blockquote {
  background: var(--os-surface-alt) !important;
  color: var(--os-text) !important;
  border: 1px solid var(--os-border-dark) !important;
  box-shadow: var(--os-bevel-inset) !important;
  padding: 10px 14px !important;
  margin: 12px 0 !important;
}

/* --- Wikipedia Dropdowns, Popups & Universal Language Selector (ULS) --- */
${withClientPrefPrefixes(
  [
    '.uls-menu',
    '.uls-menu.uls-wide',
    '.uls-menu.notheme',
    '.uls-mobile',
  ],
  isScopedPreview,
  scopePrefix
)} {
  --background-color-base: var(--os-surface-bg) !important;
  --background-color-neutral: var(--os-window-bg) !important;
  --background-color-neutral-subtle: var(--os-surface-alt) !important;
  --background-color-interactive: var(--os-window-bg) !important;
  --background-color-interactive-subtle: var(--os-surface-alt) !important;
  --color-base: var(--os-text) !important;
  --color-emphasized: var(--os-heading) !important;
  --color-subtle: var(--os-text-muted) !important;
  --color-progressive: var(--os-link) !important;
  --border-color-base: var(--os-border-dark) !important;
  background: var(--os-window-bg) !important;
  background-color: var(--os-window-bg) !important;
  background-image: none !important;
  color: var(--os-text) !important;
  border: var(--os-border-width) solid var(--os-border-outer) !important;
  box-shadow: var(--os-bevel-outset), 4px 4px 0 rgba(0, 0, 0, 0.28) !important;
  border-radius: var(--os-radius) !important;
  font-family: var(--os-ui-font) !important;
}

${withClientPrefPrefixes(
  [
    '.uls-menu .uls-search',
    '.uls-menu .uls-search-wrapper',
    '.uls-menu .uls-title-region',
    '.uls-menu .uls-language-settings-close-block',
    '.uls-menu .uls-settings-block',
    '.uls-menu #uls-settings-block',
    '.uls-search',
    '.uls-search-wrapper',
    '.uls-title-region',
    '.uls-language-settings-close-block',
    '.uls-settings-block',
    '#uls-settings-block',
    '.imeselector',
    '.imeselector-toggle',
    '.imeselector-menu',
    '.vector-dropdown-content',
    '.vector-menu-content',
    '.vector-pinnable-element',
    '.cdx-menu',
    '.cdx-typeahead-search__menu',
    '.oo-ui-popupWidget-popup',
    '.oo-ui-menuSelectWidget',
    '.mw-echo-ui-notificationsInboxWidget',
    '.mwe-popups',
    '.mwe-popups-container',
  ],
  isScopedPreview,
  scopePrefix
)} {
  background: var(--os-window-bg) !important;
  background-color: var(--os-window-bg) !important;
  background-image: none !important;
  color: var(--os-text) !important;
  border-color: var(--os-border-outer) !important;
}

${withClientPrefPrefixes(
  [
    '.vector-dropdown-content',
    '.cdx-menu',
    '.oo-ui-popupWidget-popup',
    '.mwe-popups',
    '.imeselector-menu',
  ],
  isScopedPreview,
  scopePrefix
)} {
  border: var(--os-border-width) solid var(--os-border-outer) !important;
  box-shadow: var(--os-bevel-outset), 4px 4px 0 rgba(0, 0, 0, 0.28) !important;
  border-radius: var(--os-radius) !important;
}

${withClientPrefPrefixes(
  [
    'div.uls-menu.uls-wide .uls-lcd',
    'div.uls-menu.uls-wide .uls-language-list',
    '.uls-menu .uls-lcd',
    '.uls-menu .uls-language-list',
    '.uls-menu .row.uls-language-list',
    '.uls-menu .uls-no-results-view',
    '.uls-menu .uls-empty-state',
    '.uls-lcd',
    '.uls-language-list',
    '.uls-no-results-view',
    '.uls-menu .uls-search-input-wrapper',
    '.uls-search-input-wrapper',
  ],
  isScopedPreview,
  scopePrefix
)} {
  background: var(--os-surface-bg) !important;
  background-color: var(--os-surface-bg) !important;
  background-image: none !important;
  color: var(--os-text) !important;
  border-color: var(--os-border-dark) !important;
}

${withClientPrefPrefixes(
  [
    '.uls-menu .uls-lcd-region-section',
    '.uls-menu #uls-lcd-quicklist',
    '.uls-menu .uls-language-block',
    '.uls-menu .uls-language-block ul',
    '.uls-menu .uls-language-block li',
    '.uls-menu .columns',
    '.uls-lcd-region-section',
    '#uls-lcd-quicklist',
    '.uls-language-block',
    '.uls-filtersuggestion',
  ],
  isScopedPreview,
  scopePrefix
)} {
  background: transparent !important;
  background-color: transparent !important;
  background-image: none !important;
  color: var(--os-text) !important;
  border-color: var(--os-border-dark) !important;
}

${withClientPrefPrefixes(
  [
    '.uls-menu #uls-languagefilter',
    '.uls-menu .uls-filterinput',
    '.uls-menu input.uls-filtersuggestion',
    '#uls-languagefilter',
    '.uls-filterinput',
    'input.uls-filtersuggestion',
  ],
  isScopedPreview,
  scopePrefix
)} {
  background: transparent !important;
  background-color: transparent !important;
  color: var(--os-text) !important;
  box-shadow: none !important;
  border-color: transparent !important;
}

${withClientPrefPrefixes(
  [
    '.uls-menu .uls-filtersuggestion',
    '.uls-menu input.uls-filtersuggestion',
    '.uls-filtersuggestion',
  ],
  isScopedPreview,
  scopePrefix
)} {
  color: var(--os-text-muted) !important;
}

${withClientPrefPrefixes(
  [
    '.uls-menu .uls-lcd-region-title',
    '.uls-menu .uls-lcd h3',
    '.uls-menu h3',
    '.uls-lcd-region-title',
    '.uls-lcd h3',
    '.uls-no-results-found-title',
    '.uls-menu .uls-no-results-found-title',
  ],
  isScopedPreview,
  scopePrefix
)} {
  color: var(--os-heading) !important;
  background: transparent !important;
  opacity: 1 !important;
}

${withClientPrefPrefixes(
  [
    '.uls-menu .uls-lcd a',
    '.uls-menu .uls-lcd a:link',
    '.uls-menu .uls-lcd a:visited',
    '.uls-menu .uls-language-list a',
    '.uls-menu .uls-language-block a',
    '.uls-menu a',
    '.uls-menu .autonym',
    '.uls-lcd a',
    '.uls-lcd a:link',
    '.uls-lcd a:visited',
    '.uls-language-list a',
    '.uls-language-block a',
    '.uls-menu .uls-no-results-view a',
  ],
  isScopedPreview,
  scopePrefix
)} {
  color: var(--os-link) !important;
  opacity: 1 !important;
}

${withClientPrefPrefixes(
  [
    '.uls-menu .uls-lcd li:hover',
    '.uls-menu .uls-lcd li:hover a',
    '.uls-menu .uls-lcd a:hover',
    '.uls-menu .uls-language-list a:hover',
    '.uls-menu .uls-language-block li:hover',
    '.uls-menu .uls-language-block li:hover a',
    '.uls-lcd li:hover',
    '.uls-lcd li:hover a',
    '.uls-lcd a:hover',
    '.uls-language-list a:hover',
    '.uls-language-block li:hover',
    '.uls-language-block li:hover a',
    '.cdx-menu-item--highlighted',
    '.cdx-menu-item:hover',
    '.cdx-menu-item--highlighted .cdx-menu-item__text__label',
    '.oo-ui-optionWidget-highlighted',
  ],
  isScopedPreview,
  scopePrefix
)} {
  background: var(--os-accent) !important;
  color: var(--os-accent-text) !important;
}

${withClientPrefPrefixes(
  [
    '.cdx-menu-item__content',
    '.cdx-menu-item__text__label',
    '.cdx-menu-item__text__description',
    '.mwe-popups-extract',
    '.mwe-popups p',
    '.oo-ui-menuOptionWidget',
    '.oo-ui-labelElement-label',
    '.mw-echo-ui-notificationItemWidget',
  ],
  isScopedPreview,
  scopePrefix
)} {
  color: var(--os-text) !important;
}

/* MediaViewer (image view mode) controls & metadata panel */
${scopePrefix} .mw-mmv-wrapper button,
${scopePrefix} .mw-mmv-close,
${scopePrefix} .mw-mmv-fullscreen,
${scopePrefix} .mw-mmv-next-image,
${scopePrefix} .mw-mmv-prev-image,
${scopePrefix} .mw-mmv-download-button,
${scopePrefix} .mw-mmv-reuse-button,
${scopePrefix} .mw-mmv-options-button,
${scopePrefix} .mw-mmv-stripe-button {
  opacity: 1 !important;
  color: var(--os-text) !important;
}

${scopePrefix} .mw-mmv-post-image,
${scopePrefix} .mw-mmv-image-metadata,
${scopePrefix} .mw-mmv-dialog {
  background: var(--os-window-bg) !important;
  color: var(--os-text) !important;
  border-color: var(--os-border-outer) !important;
}

${scopePrefix} .mw-mmv-post-image a,
${scopePrefix} .mw-mmv-dialog a {
  color: var(--os-link) !important;
}

/* --- Retro Controls: Inputs, Buttons & Scrollbars --- */
${withClientPrefPrefixes(
  [
    '.vector-search-box',
    '.vector-search-box-inner',
    '#searchform',
    '.cdx-search-input',
    '.cdx-search-input__input-wrapper',
    '.cdx-text-input',
  ],
  isScopedPreview,
  scopePrefix
)} {
  background: transparent !important;
  background-color: transparent !important;
  background-image: none !important;
  border: none !important;
  box-shadow: none !important;
}

${scopePrefix} .cdx-search-input {
  gap: 4px !important;
  align-items: center !important;
}

${scopePrefix} .cdx-search-input__end-button {
  margin-left: 0 !important;
}

${scopePrefix} input[type="search"],
${scopePrefix} input[type="text"],
${scopePrefix} #searchInput,
${scopePrefix} .cdx-text-input__input,
${scopePrefix} .vector-search-box-input {
  background: var(--os-surface-bg) !important;
  color: var(--os-text) !important;
  border: 1px solid var(--os-border-outer) !important;
  box-shadow: var(--os-bevel-inset) !important;
  border-radius: var(--os-radius) !important;
  font-family: var(--os-ui-font) !important;
}

${scopePrefix} input::placeholder,
${scopePrefix} input::-webkit-input-placeholder,
${scopePrefix} .cdx-text-input__input::placeholder,
${scopePrefix} .vector-search-box-input::placeholder {
  color: var(--os-text-muted) !important;
  opacity: 1 !important;
}

${scopePrefix} button,
${scopePrefix} .cdx-button,
${scopePrefix} input[type="submit"],
${scopePrefix} .mw-ui-button {
  ${isDynamicStylusBundle ? '' : getButtonSurfaceCSS(theme).normal}
  color: var(--os-text) !important;
  font-family: var(--os-ui-font) !important;
  cursor: pointer;
}
${
  !isDynamicStylusBundle && getButtonSurfaceCSS(theme).hover
    ? `
${scopePrefix} button:hover,
${scopePrefix} .cdx-button:hover,
${scopePrefix} input[type="submit"]:hover,
${scopePrefix} .mw-ui-button:hover,
${scopePrefix} .skin-minerva .page-actions-menu__list > li > a:hover,
${scopePrefix} .skin-minerva .page-actions-menu__list > li > button:hover {
  ${getButtonSurfaceCSS(theme).hover}
}`
    : ''
}
${
  isDynamicStylusBundle
    ? ''
    : `
${scopePrefix} button:active,
${scopePrefix} .cdx-button:active,
${scopePrefix} input[type="submit"]:active,
${scopePrefix} .skin-minerva .page-actions-menu__list > li > a:active,
${scopePrefix} .skin-minerva .page-actions-menu__list > li > button:active {
  ${getButtonSurfaceCSS(theme).active}
  transform: translate(1px, 1px);
}`
}

${scopePrefix} ::-webkit-scrollbar {
  width: 14px;
  height: 14px;
}
${scopePrefix} ::-webkit-scrollbar-track {
  ${
    !isDynamicStylusBundle && theme.id === 'openstep'
      ? `background-color: #8E8E8E;
  background-image: repeating-conic-gradient(#A6A6A6 0% 25%, #7C7C7C 0% 50%);
  background-size: 2px 2px;`
      : 'background: var(--os-surface-alt);'
  }
  border: 1px solid ${!isDynamicStylusBundle && theme.id === 'openstep' ? '#000000' : 'var(--os-border-dark)'};
}
${scopePrefix} ::-webkit-scrollbar-thumb {
  background: var(--os-window-bg);
  border: 1px solid var(--os-border-outer);
  box-shadow: var(--os-bevel-outset);
}${
    !isDynamicStylusBundle && theme.id === 'openstep'
      ? `
${scopePrefix} .vector-menu-tabs .mw-list-item:not(.selected):not(.mw-watchlink) > a:not(.cdx-button) {
  background: linear-gradient(180deg, #B2B2B2 0%, #989898 100%) !important;
}
${scopePrefix} .vector-menu-tabs .mw-list-item.selected:not(.mw-watchlink) > a:not(.cdx-button) {
  background: linear-gradient(180deg, #E2E2E4 0%, #D8D8DC 100%) !important;
  border-top: 2px solid #0FD482 !important;
  box-shadow: inset 0 1px 0 #0FD482, inset 1px 0 0 #FFFFFF, inset -1px 0 0 #6A6A6A !important;
}`
      : ''
  }
`;
}

export function generatePreviewCSS(theme: OSTheme, options: GeneratorOptions): string {
  return buildSharedWikipediaRules(theme, options, true, false);
}

export function generateStylusExport(
  selectedTheme: OSTheme,
  allThemes: OSTheme[],
  options: GeneratorOptions
): string {
  const domainList = options.includeWikimediaCommons
    ? ['wikipedia.org', 'wikimedia.org', 'wiktionary.org']
    : ['wikipedia.org'];
  const domains = domainList.map((d) => `domain("${d}")`).join(', ');

  if (options.exportFormat === 'stylus-json') {
    const stylusStyles = allThemes.map((t) => ({
      enabled: t.id === selectedTheme.id,
      name: `RetroWikiOS — ${t.name} (${t.year})`,
      sections: [
        {
          domains: domainList,
          code: buildSharedWikipediaRules(t, options, false, false).trim(),
        },
      ],
      updateUrl: null,
      md5Url: null,
      url: null,
      originalMd5: null,
    }));
    return JSON.stringify(stylusStyles, null, 2);
  }

  if (options.exportFormat === 'plain-css') {
    const cssBody = buildSharedWikipediaRules(selectedTheme, options, false, false);
    return `/* ==========================================================================
   RetroWikiOS — ${selectedTheme.name} (${selectedTheme.year})
   Paste into Stylus (Plain CSS) · Applies to ${domainList.join(', ')}
   ========================================================================== */

@-moz-document ${domains} {
${cssBody}
}
`;
  }

  // Build Stylus UserCSS Bundle with @var select osTheme dropdown inside Stylus
  const selectEntries = allThemes
    .map((t, index) => {
      const star = t.id === selectedTheme.id ? '*' : '';
      const comma = index < allThemes.length - 1 ? ',' : '';
      return `  "${t.name} (${t.year})${star}": "${t.id}"${comma}`;
    })
    .join('\n');

  const includeVector = options.skinTarget === 'both' || options.skinTarget === 'vector-2022';
  const includeMinerva = options.skinTarget === 'both' || options.skinTarget === 'minerva-neue';

  // Generate brace-delimited Stylus conditionals wrapping pure @css blocks per theme
  const themeBranches = allThemes
    .map((t, idx) => {
      const prefix = idx === 0 ? 'if' : '} else if';
      const fonts = getFontStacks(t, options.fontPreference);
      const desktopBg = getDesktopPatternCSS(t, options.includeDesktopPattern);
      const titlebarBg = getTitlebarBackgroundCSS(t);
      const titlebarParts = buildTitlebarHeadingCSS(t);
      const btnCss = getButtonSurfaceCSS(t);
      const darkTheme = isDarkHex(t.windowBg);

      const darkLogoCss = buildThemeIconAndLogoCSS(t, options, false);

      const hoverCss = btnCss.hover
        ? `
  button:hover,
  .cdx-button:hover,
  input[type="submit"]:hover,
  .mw-ui-button:hover${includeMinerva ? ',\n  .skin-minerva .page-actions-menu__list > li > a:hover,\n  .skin-minerva .page-actions-menu__list > li > button:hover' : ''} {
    ${btnCss.hover}
  }
`
        : '';

      const vectorTitlebarCss = includeVector
        ? `
  .vector-page-titlebar {
    ${titlebarParts.barCSS}
  }

  .vector-page-titlebar h1#firstHeading,
  .vector-page-titlebar .mw-first-heading {
    ${titlebarParts.headingCSS}
  }

  .vector-sticky-header,
`
        : '';

      const minervaCss = includeMinerva
        ? `
  .skin-minerva .heading-holder h1#firstHeading,
  .skin-minerva .heading-holder .mw-first-heading,
  .skin-minerva main#content h1#firstHeading {
    ${t.titlebarStyle === 'gem-stripe' ? 'background: #FFFFFF !important;' : titlebarBg}
    color: ${t.titlebarText} !important;
    padding: 4px 12px !important;
    border-bottom: 1px solid ${t.borderOuter} !important;
  }

  .skin-minerva .page-actions-menu__list > li > a,
  .skin-minerva .page-actions-menu__list > li > button {
    ${btnCss.normal}
  }
`
        : '';

      const openstepExtraCss =
        t.id === 'openstep'
          ? `
  ::-webkit-scrollbar-track {
    background-color: #8E8E8E;
    background-image: repeating-conic-gradient(#A6A6A6 0% 25%, #7C7C7C 0% 50%);
    background-size: 2px 2px;
    border: 1px solid #000000;
  }

  .vector-menu-tabs .mw-list-item:not(.selected):not(.mw-watchlink) > a:not(.cdx-button) {
    background: linear-gradient(180deg, #B2B2B2 0%, #989898 100%) !important;
  }

  .vector-menu-tabs .mw-list-item.selected:not(.mw-watchlink) > a:not(.cdx-button) {
    background: linear-gradient(180deg, #E2E2E4 0%, #D8D8DC 100%) !important;
    border-top: 2px solid #0FD482 !important;
    box-shadow: inset 0 1px 0 #0FD482, inset 1px 0 0 #FFFFFF, inset -1px 0 0 #6A6A6A !important;
  }
`
          : '';

      return `${prefix} osTheme == "${t.id}" {
@css {
  /* ${t.name} (${t.year}, ${t.vendor}) */
  :root,
  html.skin-theme-clientpref-day,
  html.skin-theme-clientpref-night,
  html.skin-theme-clientpref-os,
  html.skin-theme-clientpref-day.skin-theme-clientpref-day,
  html.skin-theme-clientpref-night.skin-theme-clientpref-night,
  html.skin-theme-clientpref-os.skin-theme-clientpref-os,
  html.skin-theme-clientpref-night body,
  html.skin-theme-clientpref-os body {
    color-scheme: ${darkTheme ? 'dark' : 'light'} !important;
    --os-desktop-bg: ${t.desktopBg};
    --os-window-bg: ${t.windowBg};
    --os-surface-bg: ${t.surfaceBg};
    --os-surface-alt: ${t.surfaceAltBg};
    --os-text: ${t.textColor};
    --os-text-muted: ${t.textMuted};
    --os-heading: ${t.headingColor};
    --os-link: ${t.linkColor};
    --os-link-visited: ${t.linkVisited};
    --os-accent: ${t.accentColor};
    --os-accent-text: ${t.accentText};
    --os-titlebar-bg: ${t.titlebarBg};
    --os-titlebar-end: ${t.titlebarBgEnd};
    --os-titlebar-text: ${t.titlebarText};
    --os-border-light: ${t.borderLight};
    --os-border-dark: ${t.borderDark};
    --os-border-outer: ${t.borderOuter};
    --os-border-width: ${t.borderWidth};
    --os-radius: ${t.borderRadius};
    --os-btn-radius: ${t.buttonRadius ?? t.borderRadius};
    --os-ui-font: ${fonts.ui};
    --os-article-font: ${fonts.article};
    --os-mono-font: ${fonts.mono};
    --os-bevel-outset: inset 1px 1px 0 ${t.borderLight}, inset -1px -1px 0 ${t.borderDark}, 0 0 0 1px ${t.borderOuter};
    --os-bevel-inset: inset 1px 1px 0 ${t.borderDark}, inset -1px -1px 0 ${t.borderLight}, 0 0 0 1px ${t.borderOuter};
    --color-destructive: ${darkTheme ? '#f87171' : '#b91c1c'};
    --color-link-red: ${darkTheme ? '#f87171' : '#b91c1c'};
    --color-link-red--visited: ${darkTheme ? '#fca5a5' : '#991b1b'};
  }

  body {
    ${desktopBg}
  }
${darkLogoCss}${vectorTitlebarCss}  ${getInfoboxHeaderSelectors('').join(',\n  ')} {
    ${titlebarBg}
    color: ${t.titlebarText} !important;
  }
${buildInfoboxTitlebarGadgetsCSS(t, false, true)}
${minervaCss}
  button,
  .cdx-button,
  input[type="submit"],
  .mw-ui-button {
    ${btnCss.normal}
  }

  button:active,
  .cdx-button:active,
  input[type="submit"]:active${includeMinerva ? ',\n  .skin-minerva .page-actions-menu__list > li > a:active,\n  .skin-minerva .page-actions-menu__list > li > button:active' : ''} {
    ${btnCss.active}
    transform: translate(1px, 1px);
  }
${hoverCss}${openstepExtraCss}
}
`;
    })
    .join('\n');

  const sharedCss = buildSharedWikipediaRules(selectedTheme, options, false, true);

  return `/* ==UserStyle==
@name           RetroWikiOS — 90s Operating System Suite
@namespace      github.com/retro-wiki-os
@version        1.2.0
@description    Transform Wikipedia (Vector 2022 & MinervaNeue) into classic 90s & early-2000s desktop GUIs (BeOS, Win9x, Win2k, Win3.11, OS/2, AmigaOS 3.9, NeXTSTEP, OPENSTEP, Window Maker, Mac OS 8.5, OSF/Motif, CDE, FVWM2, TWM, Atari TOS, JavaOS, Bluecurve, Blackbox, Openbox, KDE 1.1.2, and more).
@author         RetroWikiOS Studio
@preprocessor   stylus
@var select osTheme "Operating System Theme" {
${selectEntries}
}
@var checkbox scanlines "Subtle CRT Scanlines" ${options.crtScanlines ? '1' : '0'}
@var checkbox underlineLinks "Always Underline Links" ${options.underlineLinks ? '1' : '0'}
==/UserStyle== */

@-moz-document ${domains} {
/* --- Shared Wikipedia Structural Styles --- */
@css {
${sharedCss}
}

/* --- Dynamic Retro OS Theme Selection (Stylus @var) --- */
${themeBranches}
}

if scanlines {
@css {
  body::after {
    content: "";
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 99999;
    background: repeating-linear-gradient(to bottom, rgba(0, 0, 0, 0) 0px, rgba(0, 0, 0, 0) 2px, rgba(0, 0, 0, 0.055) 2px, rgba(0, 0, 0, 0.055) 4px);
  }
}
}

if underlineLinks {
@css {
  .mw-parser-output a {
    text-decoration: underline !important;
  }
}
}
}
`;
}
