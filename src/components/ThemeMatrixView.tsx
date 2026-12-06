import React from 'react';
import { OSFamily, OSTheme } from '../themes/osThemes';
import { ThemeMiniWindow } from './ThemeMiniWindow';

interface ThemeMatrixViewProps {
  themes: OSTheme[];
  selectedThemeId: string;
  activeFamily: OSFamily | 'All';
  onFilterFamily: (family: OSFamily | 'All') => void;
  onSelectTheme: (theme: OSTheme) => void;
  onCopyThemeCSS: (theme: OSTheme) => void;
}

const FAMILIES: Array<OSFamily | 'All'> = [
  'All',
  'PC & Redmond',
  'Unix & X11',
  'Alternative OS',
  'Apple & Classic',
];

export const ThemeMatrixView: React.FC<ThemeMatrixViewProps> = ({
  themes,
  selectedThemeId,
  activeFamily,
  onFilterFamily,
  onSelectTheme,
  onCopyThemeCSS,
}) => {
  const filtered =
    activeFamily === 'All' ? themes : themes.filter((t) => t.family === activeFamily);

  return (
    <div className="h-full overflow-y-auto studio-scroll bg-slate-50">
      <div className="max-w-6xl mx-auto px-6 py-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-900 tracking-tight">
              {themes.length} Retro Operating System Themes
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Click any OS theme to load it into the live Wikipedia preview or copy its standalone CSS.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
            {FAMILIES.map((fam) => (
              <button
                key={fam}
                type="button"
                onClick={() => onFilterFamily(fam)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeFamily === fam
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {fam}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((theme) => {
            const isSelected = theme.id === selectedThemeId;
            return (
              <div
                key={theme.id}
                className={`bg-white border rounded-lg overflow-hidden flex flex-col transition-colors ${
                  isSelected ? 'border-indigo-600 ring-1 ring-indigo-600' : 'border-slate-200'
                }`}
              >
                <ThemeMiniWindow theme={theme} />

                <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-slate-900">{theme.name}</h3>
                      <div className="flex items-center gap-1" aria-label="Theme color swatches">
                        {[theme.desktopBg, theme.windowBg, theme.titlebarBg, theme.linkColor].map(
                          (hex, idx) => (
                            <span
                              key={idx}
                              className="w-3 h-3 rounded-xs border border-slate-300"
                              style={{ backgroundColor: hex }}
                              title={hex}
                            />
                          )
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-slate-500 tabular-nums">
                      <span>{theme.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{theme.vendor}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{theme.toolkit}</span>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed pt-1">{theme.summary}</p>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => onSelectTheme(theme)}
                      className={`flex-1 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                          : 'bg-slate-900 text-white hover:bg-slate-800'
                      }`}
                    >
                      {isSelected ? 'Active in Preview' : 'Preview Theme'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onCopyThemeCSS(theme)}
                      className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      Copy CSS
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
