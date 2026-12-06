import React from 'react';
import { OSTheme } from '../themes/osThemes';

interface ThemeMiniWindowProps {
  theme: OSTheme;
  compact?: boolean;
}

export function getMiniTitlebarStyle(theme: OSTheme): React.CSSProperties {
  switch (theme.titlebarStyle) {
    case 'mac-pinstripe':
      return {
        backgroundImage:
          'repeating-linear-gradient(to bottom, #ffffff 0px, #ffffff 1px, #a8a8a8 1px, #a8a8a8 2px)',
        backgroundColor: theme.titlebarBg,
        color: theme.titlebarText,
      };
    case 'java-stipple':
      return {
        backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.48) 0.75px, transparent 0.75px), radial-gradient(rgba(102, 102, 153, 0.2) 0.75px, transparent 0.75px), linear-gradient(to bottom, ${theme.titlebarBg}, ${theme.titlebarBgEnd})`,
        backgroundSize: '3px 3px, 3px 3px, 100% 100%',
        backgroundPosition: '0 0, 1.5px 1.5px, 0 0',
        color: theme.titlebarText,
      };
    case 'gradient':
    case 'openstep-grad':
      return {
        background: `linear-gradient(90deg, ${theme.titlebarBg} 0%, ${theme.titlebarBgEnd} 100%)`,
        color: theme.titlebarText,
      };
    case 'kwm-frame':
      return {
        backgroundColor: theme.windowBg,
        color: theme.titlebarText,
      };
    case 'gem-stripe':
      return {
        backgroundImage:
          'repeating-conic-gradient(#B6BEB6 0% 25%, #F6F8F6 0% 50%)',
        backgroundSize: '2px 2px',
        backgroundColor: '#EBEEEB',
        color: theme.titlebarText,
      };
    case 'twm-bars':
      return {
        backgroundImage:
          'repeating-linear-gradient(to bottom, #2B5B4E 0px, #2B5B4E 2px, #16332B 2px, #16332B 3px)',
        backgroundColor: theme.titlebarBg,
        color: theme.titlebarText,
      };
    case 'beos-tab':
    case 'wmaker-grad':
    case 'openbox':
      return {
        background: `linear-gradient(180deg, ${theme.titlebarBg} 0%, ${theme.titlebarBgEnd} 100%)`,
        color: theme.titlebarText,
      };
    case 'blackbox-label':
    case 'mwm-frame':
    case 'fvwm2':
      return {
        backgroundColor:
          theme.titlebarStyle === 'mwm-frame' || theme.titlebarStyle === 'fvwm2'
            ? theme.titlebarBg
            : theme.windowBg,
        color: theme.titlebarText,
      };
    case 'amiga-wb':
      return {
        background: `linear-gradient(180deg, ${theme.titlebarBgEnd} 0%, ${theme.titlebarBg} 100%)`,
        color: theme.titlebarText,
      };
    case 'bluecurve':
      return {
        background: 'linear-gradient(180deg, #6B94CF 0%, #4A73B0 48%, #34588F 100%)',
        color: theme.titlebarText,
      };
    default:
      return {
        backgroundColor: theme.titlebarBg,
        color: theme.titlebarText,
      };
  }
}

export const ThemeMiniWindow: React.FC<ThemeMiniWindowProps> = ({ theme, compact = false }) => {
  const titlebarStyle = getMiniTitlebarStyle(theme);

  if (compact) {
    return (
      <div
        className="w-11 h-8 shrink-0 overflow-hidden flex flex-col"
        style={{
          backgroundColor: theme.desktopBg,
          border: `1px solid ${theme.borderOuter}`,
          padding: '2px',
        }}
        aria-hidden="true"
      >
        <div
          className="flex-1 flex flex-col overflow-hidden"
          style={{
            backgroundColor: theme.windowBg,
            border: `1px solid ${theme.borderOuter}`,
            boxShadow: `inset 1px 1px 0 ${theme.borderLight}, inset -1px -1px 0 ${theme.borderDark}`,
          }}
        >
          <div className="h-2.5 w-full" style={titlebarStyle} />
          <div
            className="flex-1 m-0.5"
            style={{
              backgroundColor: theme.surfaceBg,
              border: `1px solid ${theme.borderDark}`,
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className="w-full h-24 p-2.5 flex items-center justify-center overflow-hidden"
      style={{
        backgroundColor: theme.desktopBg,
        borderBottom: '1px solid #e2e8f0',
      }}
      aria-hidden="true"
    >
      <div
        className="w-full h-full flex flex-col"
        style={{
          backgroundColor: theme.windowBg,
          border: `1px solid ${theme.borderOuter}`,
          boxShadow: `inset 1px 1px 0 ${theme.borderLight}, inset -1px -1px 0 ${theme.borderDark}, 2px 2px 0 rgba(0,0,0,0.22)`,
          padding: '2px',
        }}
      >
        <div
          className="px-2 py-0.5 flex items-center justify-between text-[10px] font-bold leading-tight"
          style={{
            ...titlebarStyle,
            borderBottom: `1px solid ${theme.borderOuter}`,
          }}
        >
          <span
            className={
              theme.titlebarStyle === 'mac-pinstripe'
                ? 'px-1.5 bg-[#CCCCCC]'
                : theme.titlebarStyle === 'gem-stripe'
                ? 'px-1.5 bg-white'
                : theme.titlebarStyle === 'twm-bars'
                ? 'px-1.5 bg-[#2B5B4E]'
                : theme.titlebarStyle === 'kwm-frame' || theme.titlebarStyle === 'blackbox-label' || theme.titlebarStyle === 'mwm-frame' || theme.titlebarStyle === 'fvwm2'
                ? 'px-1.5 flex-1 mr-1 text-center'
                : ''
            }
            style={
              theme.titlebarStyle === 'kwm-frame'
                ? {
                    background: `linear-gradient(90deg, ${theme.titlebarBg} 0%, ${theme.titlebarBgEnd} 100%)`,
                    borderTop: `1px solid ${theme.borderDark}`,
                    borderLeft: `1px solid ${theme.borderDark}`,
                    borderRight: `1px solid ${theme.borderLight}`,
                    borderBottom: `1px solid ${theme.borderLight}`,
                  }
                : theme.titlebarStyle === 'mwm-frame'
                ? {
                    background: theme.titlebarBg,
                    borderTop: '1px solid #A6D2D4',
                    borderLeft: '1px solid #A6D2D4',
                    borderRight: '1px solid #2F4F50',
                    borderBottom: '1px solid #2F4F50',
                  }
                : theme.titlebarStyle === 'fvwm2'
                ? {
                    background: theme.titlebarBg,
                    borderTop: '1px solid #68FFA8',
                    borderLeft: '1px solid #68FFA8',
                    borderRight: '1px solid #007032',
                    borderBottom: '1px solid #007032',
                  }
                : theme.titlebarStyle === 'blackbox-label'
                ? {
                    background: `linear-gradient(180deg, ${theme.titlebarBg} 0%, ${theme.titlebarBgEnd} 100%)`,
                    borderTop: `1px solid ${theme.borderLight}`,
                    borderLeft: `1px solid ${theme.borderLight}`,
                    borderRight: `1px solid ${theme.borderDark}`,
                    borderBottom: `1px solid ${theme.borderDark}`,
                  }
                : undefined
            }
          >
            {theme.shortName}
          </span>
          <span
            className="text-[9px] opacity-85"
            style={theme.titlebarStyle === 'kwm-frame' ? { color: theme.textColor } : undefined}
          >
            ×
          </span>
        </div>
        <div
          className="flex-1 m-1 p-1.5 flex flex-col justify-between"
          style={{
            backgroundColor: theme.surfaceBg,
            border: `1px solid ${theme.borderDark}`,
            boxShadow: `inset 1px 1px 0 ${theme.borderDark}`,
          }}
        >
          <div className="h-1.5 w-2/3" style={{ backgroundColor: theme.headingColor, opacity: 0.75 }} />
          <div className="h-1 w-full" style={{ backgroundColor: theme.textMuted, opacity: 0.45 }} />
          <div className="h-1 w-4/5" style={{ backgroundColor: theme.linkColor, opacity: 0.8 }} />
        </div>
      </div>
    </div>
  );
};
