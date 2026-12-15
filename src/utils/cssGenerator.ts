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
  isDynamicStylusBundle
    ? ''
    : darkChrome
    ? `
${
  isScopedPreview
    ? ''
    : `html.skin-theme-clientpref-day .mw-logo-container,
html.skin-theme-clientpref-night .mw-logo-container,
html.skin-theme-clientpref-os .mw-logo-container,
html.skin-theme-clientpref-day .mw-logo,
html.skin-theme-clientpref-night .mw-logo,
html.skin-theme-clientpref-os .mw-logo,
`
}${scopePrefix} .mw-logo-container,
${scopePrefix} .mw-logo {
  filter: none !important;
}

${
  isScopedPreview
    ? ''
    : `html.skin-theme-clientpref-day .mw-logo-wordmark,
html.skin-theme-clientpref-night .mw-logo-wordmark,
html.skin-theme-clientpref-os .mw-logo-wordmark,
html.skin-theme-clientpref-day .mw-logo-tagline,
html.skin-theme-clientpref-night .mw-logo-tagline,
html.skin-theme-clientpref-os .mw-logo-tagline,
html.skin-theme-clientpref-day .oo-ui-iconElement-icon,
html.skin-theme-clientpref-night .oo-ui-iconElement-icon,
html.skin-theme-clientpref-os .oo-ui-iconElement-icon,
html.skin-theme-clientpref-day .oo-ui-indicatorElement-indicator,
html.skin-theme-clientpref-night .oo-ui-indicatorElement-indicator,
html.skin-theme-clientpref-os .oo-ui-indicatorElement-indicator,
`
}${scopePrefix} .mw-logo-wordmark,
${scopePrefix} .mw-logo-tagline,
${scopePrefix} .oo-ui-iconElement-icon,
${scopePrefix} .oo-ui-indicatorElement-indicator {
  filter: invert(1) brightness(1.8) !important;
}`
    : `
${
  isScopedPreview
    ? ''
    : `html.skin-theme-clientpref-day .skin-invert,
html.skin-theme-clientpref-night .skin-invert,
html.skin-theme-clientpref-os .skin-invert,
html.skin-theme-clientpref-day .skin-invert-image img,
html.skin-theme-clientpref-night .skin-invert-image img,
html.skin-theme-clientpref-os .skin-invert-image img,
html.skin-theme-clientpref-day .mw-logo,
html.skin-theme-clientpref-night .mw-logo,
html.skin-theme-clientpref-os .mw-logo,
html.skin-theme-clientpref-day .mw-logo-container,
html.skin-theme-clientpref-night .mw-logo-container,
html.skin-theme-clientpref-os .mw-logo-container,
html.skin-theme-clientpref-day .mw-logo-wordmark,
html.skin-theme-clientpref-night .mw-logo-wordmark,
html.skin-theme-clientpref-os .mw-logo-wordmark,
html.skin-theme-clientpref-day .mw-logo-tagline,
html.skin-theme-clientpref-night .mw-logo-tagline,
html.skin-theme-clientpref-os .mw-logo-tagline,
html.skin-theme-clientpref-day .mw-logo-icon,
html.skin-theme-clientpref-night .mw-logo-icon,
html.skin-theme-clientpref-os .mw-logo-icon,
html.skin-theme-clientpref-day [class*="mw-ui-icon"],
html.skin-theme-clientpref-night [class*="mw-ui-icon"],
html.skin-theme-clientpref-os [class*="mw-ui-icon"],
html.skin-theme-clientpref-day [class*="mw-ui-icon"]::before,
html.skin-theme-clientpref-night [class*="mw-ui-icon"]::before,
html.skin-theme-clientpref-os [class*="mw-ui-icon"]::before,
html.skin-theme-clientpref-day [class*="mw-ui-icon"]::after,
html.skin-theme-clientpref-night [class*="mw-ui-icon"]::after,
html.skin-theme-clientpref-os [class*="mw-ui-icon"]::after,
html.skin-theme-clientpref-day .oo-ui-iconElement-icon,
html.skin-theme-clientpref-night .oo-ui-iconElement-icon,
html.skin-theme-clientpref-os .oo-ui-iconElement-icon,
html.skin-theme-clientpref-day .oo-ui-indicatorElement-indicator,
html.skin-theme-clientpref-night .oo-ui-indicatorElement-indicator,
html.skin-theme-clientpref-os .oo-ui-indicatorElement-indicator,
html.skin-theme-clientpref-day .mw-echo-notifications-badge,
html.skin-theme-clientpref-night .mw-echo-notifications-badge,
html.skin-theme-clientpref-os .mw-echo-notifications-badge,
html.skin-theme-clientpref-day .mw-echo-notifications-badge::before,
html.skin-theme-clientpref-night .mw-echo-notifications-badge::before,
html.skin-theme-clientpref-os .mw-echo-notifications-badge::before,
html.skin-theme-clientpref-day .mw-echo-notifications-badge::after,
html.skin-theme-clientpref-night .mw-echo-notifications-badge::after,
html.skin-theme-clientpref-os .mw-echo-notifications-badge::after,
`
}${scopePrefix} .skin-invert,
${scopePrefix} .skin-invert-image img,
${scopePrefix} .mw-logo,
${scopePrefix} .mw-logo-container,
${scopePrefix} .mw-logo-wordmark,
${scopePrefix} .mw-logo-tagline,
${scopePrefix} .mw-logo-icon,
${scopePrefix} [class*="mw-ui-icon"],
${scopePrefix} [class*="mw-ui-icon"]::before,
${scopePrefix} [class*="mw-ui-icon"]::after,
${scopePrefix} .oo-ui-iconElement-icon,
${scopePrefix} .oo-ui-indicatorElement-indicator,
${scopePrefix} .mw-echo-notifications-badge,
${scopePrefix} .mw-echo-notifications-badge::before,
${scopePrefix} .mw-echo-notifications-badge::after,
${scopePrefix} .vector-dropdown-label::after,
${scopePrefix} .vector-menu-heading::after {
  filter: none !important;
}`
}

${
  isScopedPreview
    ? ''
    : `html.skin-theme-clientpref-day .vector-icon,
html.skin-theme-clientpref-night .vector-icon,
html.skin-theme-clientpref-os .vector-icon,
html.skin-theme-clientpref-day .vector-icon::before,
html.skin-theme-clientpref-night .vector-icon::before,
html.skin-theme-clientpref-os .vector-icon::before,
html.skin-theme-clientpref-day .vector-icon::after,
html.skin-theme-clientpref-night .vector-icon::after,
html.skin-theme-clientpref-os .vector-icon::after,
html.skin-theme-clientpref-day .cdx-icon,
html.skin-theme-clientpref-night .cdx-icon,
html.skin-theme-clientpref-os .cdx-icon,
`
}${scopePrefix} .vector-icon,
${scopePrefix} .vector-icon::before,
${scopePrefix} .vector-icon::after,
${scopePrefix} .cdx-icon {
  opacity: 1 !important;
  filter: none !important;
}

${scopePrefix} .vector-icon,
${scopePrefix} .cdx-icon,
${scopePrefix} .vector-header .vector-icon,
${scopePrefix} .vector-user-links .vector-icon,
${scopePrefix} .mw-echo-notifications-badge .vector-icon {
  color: var(--os-text) !important;
}

${scopePrefix} a:not(.cdx-button) .vector-icon,
${scopePrefix} .mw-watchlink .vector-icon,
${scopePrefix} .vector-menu-content-list a:not(.cdx-button) .vector-icon,
${scopePrefix} .cdx-button--action-progressive .vector-icon,
${scopePrefix} .vector-icon.mw-ui-icon-language-progressive,
${scopePrefix} .vector-icon.mw-ui-icon-wikimedia-language-progressive {
  color: var(--os-link) !important;
}

${scopePrefix} button .vector-icon,
${scopePrefix} .cdx-button:not(.cdx-button--action-progressive) .vector-icon,
${scopePrefix} button:active .vector-icon,
${scopePrefix} .cdx-button:active .vector-icon,
${scopePrefix} button:active .cdx-icon,
${scopePrefix} .cdx-button:active .cdx-icon {
  color: currentColor !important;
}

${scopePrefix} .vector-sticky-header .vector-icon {
  color: var(--os-titlebar-text) !important;
}

${scopePrefix} .vector-sticky-header .cdx-button .vector-icon {
  color: currentColor !important;
}

${scopePrefix} .vector-page-titlebar #p-lang-btn .vector-dropdown-label {
  color: var(--os-text) !important;
}

${scopePrefix} .cdx-text-input__icon,
${scopePrefix} .vector-search-box-input ~ .cdx-text-input__icon {
  color: var(--os-text-muted) !important;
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

${scopePrefix} .vector-toc .vector-toc-list-item-active > .vector-toc-link {
  background: var(--os-accent) !important;
  color: var(--os-accent-text) !important;
  padding: 2px 6px !important;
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

${scopePrefix} main#content,
${scopePrefix} .mw-body {
  background: var(--os-surface-bg) !important;
  color: var(--os-text) !important;
  border: 1px solid var(--os-border-outer) !important;
  box-shadow: var(--os-bevel-inset) !important;
  padding: 1px 22px 22px 22px !important;
  border-radius: var(--os-radius) !important;
  box-sizing: border-box !important;
}

/* --- Article Titlebar --- */
${scopePrefix} .vector-page-titlebar {
  ${
    isDynamicStylusBundle
      ? `background: var(--os-titlebar-bg);
  color: var(--os-titlebar-text) !important;
  padding: 3px 10px !important;`
      : titlebarParts.barCSS
  }
  margin: 0 -21px 16px -21px !important;
  border-bottom: 1px solid var(--os-border-outer) !important;
  display: flex !important;
  align-items: center !important;
  justify-content: space-between !important;
  gap: 8px !important;
  flex-wrap: nowrap !important;
  min-height: 28px !important;
  box-sizing: border-box !important;
}

${scopePrefix} .vector-page-titlebar:has(+ .vector-page-toolbar) {
  margin: 0 -21px 0 -21px !important;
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
}

${scopePrefix} .vector-page-titlebar #p-lang-btn .vector-dropdown-label {
  margin: 0 !important;
  padding: 2px 7px !important;
  font-size: 11px !important;
  line-height: 1.15 !important;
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

${scopePrefix} .mw-body .vector-page-toolbar {
  margin: 0 -21px 16px -21px !important;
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

${
  isDynamicStylusBundle
    ? ''
    : darkChrome
    ? `
${
  isScopedPreview
    ? ''
    : `html.skin-theme-clientpref-day .skin-minerva .branding-box,
html.skin-theme-clientpref-night .skin-minerva .branding-box,
html.skin-theme-clientpref-os .skin-minerva .branding-box,
`
}${scopePrefix} .skin-minerva .branding-box {
  filter: none !important;
}

${
  isScopedPreview
    ? ''
    : `html.skin-theme-clientpref-day .skin-minerva .branding-box img,
html.skin-theme-clientpref-night .skin-minerva .branding-box img,
html.skin-theme-clientpref-os .skin-minerva .branding-box img,
html.skin-theme-clientpref-day .skin-minerva .minerva-icon,
html.skin-theme-clientpref-night .skin-minerva .minerva-icon,
html.skin-theme-clientpref-os .skin-minerva .minerva-icon,
html.skin-theme-clientpref-day .skin-minerva .mw-ui-icon::before,
html.skin-theme-clientpref-night .skin-minerva .mw-ui-icon::before,
html.skin-theme-clientpref-os .skin-minerva .mw-ui-icon::before,
`
}${scopePrefix} .skin-minerva .branding-box img,
${scopePrefix} .skin-minerva .minerva-icon,
${scopePrefix} .skin-minerva .mw-ui-icon::before {
  filter: invert(1) brightness(1.8) !important;
}`
    : `
${
  isScopedPreview
    ? ''
    : `html.skin-theme-clientpref-day .skin-minerva .skin-invert,
html.skin-theme-clientpref-night .skin-minerva .skin-invert,
html.skin-theme-clientpref-os .skin-minerva .skin-invert,
html.skin-theme-clientpref-day .skin-minerva .branding-box,
html.skin-theme-clientpref-night .skin-minerva .branding-box,
html.skin-theme-clientpref-os .skin-minerva .branding-box,
html.skin-theme-clientpref-day .skin-minerva .branding-box img,
html.skin-theme-clientpref-night .skin-minerva .branding-box img,
html.skin-theme-clientpref-os .skin-minerva .branding-box img,
html.skin-theme-clientpref-day .skin-minerva .minerva-icon,
html.skin-theme-clientpref-night .skin-minerva .minerva-icon,
html.skin-theme-clientpref-os .skin-minerva .minerva-icon,
html.skin-theme-clientpref-day .skin-minerva .minerva-icon::before,
html.skin-theme-clientpref-night .skin-minerva .minerva-icon::before,
html.skin-theme-clientpref-os .skin-minerva .minerva-icon::before,
html.skin-theme-clientpref-day .skin-minerva .mw-ui-icon::before,
html.skin-theme-clientpref-night .skin-minerva .mw-ui-icon::before,
html.skin-theme-clientpref-os .skin-minerva .mw-ui-icon::before,
`
}${scopePrefix} .skin-minerva .skin-invert,
${scopePrefix} .skin-minerva .branding-box,
${scopePrefix} .skin-minerva .branding-box img,
${scopePrefix} .skin-minerva .minerva-icon,
${scopePrefix} .skin-minerva .minerva-icon::before,
${scopePrefix} .skin-minerva .mw-ui-icon::before {
  filter: none !important;
}`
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
  --filter-invert-icon: 0;
  --filter-invert-primary-button-icon: 0;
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

${scopePrefix} .mw-parser-output a,
${scopePrefix} .vector-menu-content-list a,
${scopePrefix} #footer a {
  color: var(--os-link) !important;
  text-decoration: ${linkDecoration};
}

${scopePrefix} .mw-parser-output a:visited {
  color: var(--os-link-visited) !important;
}

${scopePrefix} .mw-parser-output a:hover {
  text-decoration: ${linkHoverDecoration};
}

${scopePrefix} .mw-parser-output a.new {
  color: var(--color-link-red, #b91c1c) !important;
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

/* --- Infoboxes, Wikitables, TOC, & Navboxes --- */
${scopePrefix} table.infobox {
  background: var(--os-window-bg) !important;
  color: var(--os-text) !important;
  border: var(--os-border-width) solid var(--os-border-outer) !important;
  box-shadow: var(--os-bevel-outset) !important;
  border-collapse: separate !important;
  border-spacing: 1px !important;
  font-family: var(--os-ui-font) !important;
  font-size: 12.5px !important;
  border-radius: var(--os-radius) !important;
}

${scopePrefix} table.infobox .infobox-above,
${scopePrefix} table.infobox th.infobox-header,
${scopePrefix} table.infobox caption {
  ${isDynamicStylusBundle ? 'background: var(--os-titlebar-bg);' : titlebarBg}
  color: var(--os-titlebar-text) !important;
  font-weight: 700 !important;
  padding: 4px 8px !important;
  border: 1px solid var(--os-border-outer) !important;
}

${scopePrefix} table.infobox td,
${scopePrefix} table.infobox th:not(.infobox-header):not(.infobox-above) {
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
${scopePrefix} .ambox {
  background: var(--os-window-bg) !important;
  color: var(--os-text) !important;
  border: 1px solid var(--os-border-outer) !important;
  box-shadow: var(--os-bevel-outset) !important;
  border-radius: var(--os-radius) !important;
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

/* --- Retro Controls: Inputs, Buttons & Scrollbars --- */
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

      const darkLogoCss = darkTheme
        ? `
  html.skin-theme-clientpref-day .mw-logo-container,
  html.skin-theme-clientpref-night .mw-logo-container,
  html.skin-theme-clientpref-os .mw-logo-container,
  html.skin-theme-clientpref-day .mw-logo,
  html.skin-theme-clientpref-night .mw-logo,
  html.skin-theme-clientpref-os .mw-logo,
  .mw-logo-container,
  .mw-logo {
    filter: none !important;
  }

  html.skin-theme-clientpref-day .mw-logo-wordmark,
  html.skin-theme-clientpref-night .mw-logo-wordmark,
  html.skin-theme-clientpref-os .mw-logo-wordmark,
  html.skin-theme-clientpref-day .mw-logo-tagline,
  html.skin-theme-clientpref-night .mw-logo-tagline,
  html.skin-theme-clientpref-os .mw-logo-tagline,
  html.skin-theme-clientpref-day .oo-ui-iconElement-icon,
  html.skin-theme-clientpref-night .oo-ui-iconElement-icon,
  html.skin-theme-clientpref-os .oo-ui-iconElement-icon,
  html.skin-theme-clientpref-day .oo-ui-indicatorElement-indicator,
  html.skin-theme-clientpref-night .oo-ui-indicatorElement-indicator,
  html.skin-theme-clientpref-os .oo-ui-indicatorElement-indicator,
  .mw-logo-wordmark,
  .mw-logo-tagline,
  .oo-ui-iconElement-icon,
  .oo-ui-indicatorElement-indicator,
  .skin-minerva .branding-box img,
  .skin-minerva .minerva-icon,
  .skin-minerva .mw-ui-icon::before {
    filter: invert(1) brightness(1.8) !important;
  }

  html.skin-theme-clientpref-day .vector-icon,
  html.skin-theme-clientpref-night .vector-icon,
  html.skin-theme-clientpref-os .vector-icon,
  .vector-icon,
  .cdx-icon {
    filter: none !important;
  }

  .skin-minerva .mw-logo-wordmark {
    color: ${t.textColor} !important;
  }
`
        : `
  html.skin-theme-clientpref-day .skin-invert,
  html.skin-theme-clientpref-night .skin-invert,
  html.skin-theme-clientpref-os .skin-invert,
  html.skin-theme-clientpref-day .skin-invert-image img,
  html.skin-theme-clientpref-night .skin-invert-image img,
  html.skin-theme-clientpref-os .skin-invert-image img,
  html.skin-theme-clientpref-day .mw-logo,
  html.skin-theme-clientpref-night .mw-logo,
  html.skin-theme-clientpref-os .mw-logo,
  html.skin-theme-clientpref-day .mw-logo-container,
  html.skin-theme-clientpref-night .mw-logo-container,
  html.skin-theme-clientpref-os .mw-logo-container,
  html.skin-theme-clientpref-day .mw-logo-wordmark,
  html.skin-theme-clientpref-night .mw-logo-wordmark,
  html.skin-theme-clientpref-os .mw-logo-wordmark,
  html.skin-theme-clientpref-day .mw-logo-tagline,
  html.skin-theme-clientpref-night .mw-logo-tagline,
  html.skin-theme-clientpref-os .mw-logo-tagline,
  html.skin-theme-clientpref-day .mw-logo-icon,
  html.skin-theme-clientpref-night .mw-logo-icon,
  html.skin-theme-clientpref-os .mw-logo-icon,
  html.skin-theme-clientpref-day .vector-icon,
  html.skin-theme-clientpref-night .vector-icon,
  html.skin-theme-clientpref-os .vector-icon,
  html.skin-theme-clientpref-day .vector-icon::before,
  html.skin-theme-clientpref-night .vector-icon::before,
  html.skin-theme-clientpref-os .vector-icon::before,
  html.skin-theme-clientpref-day .vector-icon::after,
  html.skin-theme-clientpref-night .vector-icon::after,
  html.skin-theme-clientpref-os .vector-icon::after,
  html.skin-theme-clientpref-day .cdx-icon,
  html.skin-theme-clientpref-night .cdx-icon,
  html.skin-theme-clientpref-os .cdx-icon,
  html.skin-theme-clientpref-day [class*="mw-ui-icon"],
  html.skin-theme-clientpref-night [class*="mw-ui-icon"],
  html.skin-theme-clientpref-os [class*="mw-ui-icon"],
  html.skin-theme-clientpref-day [class*="mw-ui-icon"]::before,
  html.skin-theme-clientpref-night [class*="mw-ui-icon"]::before,
  html.skin-theme-clientpref-os [class*="mw-ui-icon"]::before,
  html.skin-theme-clientpref-day [class*="mw-ui-icon"]::after,
  html.skin-theme-clientpref-night [class*="mw-ui-icon"]::after,
  html.skin-theme-clientpref-os [class*="mw-ui-icon"]::after,
  html.skin-theme-clientpref-day .oo-ui-iconElement-icon,
  html.skin-theme-clientpref-night .oo-ui-iconElement-icon,
  html.skin-theme-clientpref-os .oo-ui-iconElement-icon,
  html.skin-theme-clientpref-day .oo-ui-indicatorElement-indicator,
  html.skin-theme-clientpref-night .oo-ui-indicatorElement-indicator,
  html.skin-theme-clientpref-os .oo-ui-indicatorElement-indicator,
  html.skin-theme-clientpref-day .mw-echo-notifications-badge,
  html.skin-theme-clientpref-night .mw-echo-notifications-badge,
  html.skin-theme-clientpref-os .mw-echo-notifications-badge,
  html.skin-theme-clientpref-day .mw-echo-notifications-badge::before,
  html.skin-theme-clientpref-night .mw-echo-notifications-badge::before,
  html.skin-theme-clientpref-os .mw-echo-notifications-badge::before,
  html.skin-theme-clientpref-day .mw-echo-notifications-badge::after,
  html.skin-theme-clientpref-night .mw-echo-notifications-badge::after,
  html.skin-theme-clientpref-os .mw-echo-notifications-badge::after,
  .skin-invert,
  .skin-invert-image img,
  .mw-logo,
  .mw-logo-container,
  .mw-logo-wordmark,
  .mw-logo-tagline,
  .mw-logo-icon,
  .vector-icon,
  .vector-icon::before,
  .vector-icon::after,
  .cdx-icon,
  [class*="mw-ui-icon"],
  [class*="mw-ui-icon"]::before,
  [class*="mw-ui-icon"]::after,
  .oo-ui-iconElement-icon,
  .oo-ui-indicatorElement-indicator,
  .mw-echo-notifications-badge,
  .mw-echo-notifications-badge::before,
  .mw-echo-notifications-badge::after,
  .vector-dropdown-label::after,
  .vector-menu-heading::after,
  .skin-minerva .branding-box img,
  .skin-minerva .minerva-icon,
  .skin-minerva .mw-ui-icon::before {
    filter: none !important;
  }

  .skin-minerva .mw-logo-wordmark {
    color: ${t.textColor} !important;
  }
`;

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
${darkLogoCss}${vectorTitlebarCss}  table.infobox .infobox-above,
  table.infobox th.infobox-header,
  table.infobox caption {
    ${titlebarBg}
    color: ${t.titlebarText} !important;
  }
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
