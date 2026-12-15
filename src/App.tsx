/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import { Check, Copy, Search, SlidersHorizontal, X } from 'lucide-react';
import { OS_THEMES, OSFamily, OSTheme } from './themes/osThemes';
import {
  DEFAULT_OPTIONS,
  ExportFormat,
  FontPreference,
  GeneratorOptions,
  LayoutChrome,
  SkinTarget,
  generateStylusExport,
} from './utils/cssGenerator';
import { SampleArticleId, WikipediaPreview } from './components/WikipediaPreview';
import { ThemeMiniWindow } from './components/ThemeMiniWindow';
import { CodeInspectorView } from './components/CodeInspectorView';
import { InstallGuideView } from './components/InstallGuideView';
import { ThemeMatrixView } from './components/ThemeMatrixView';
import { AboutView } from './components/AboutView';

type ActiveView = 'preview' | 'code' | 'matrix' | 'guide' | 'about';
type SidebarTab = 'themes' | 'options';

export default function App() {
  const [selectedThemeId, setSelectedThemeId] = useState<string>('beos');
  const [options, setOptions] = useState<GeneratorOptions>(DEFAULT_OPTIONS);
  const [activeView, setActiveView] = useState<ActiveView>('preview');
  const [sidebarTab, setSidebarTab] = useState<SidebarTab>('themes');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [familyFilter, setFamilyFilter] = useState<OSFamily | 'All'>('All');
  const [sampleArticle, setSampleArticle] = useState<SampleArticleId>('beos');
  const [copied, setCopied] = useState<boolean>(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);

  const selectedTheme = useMemo(
    () => OS_THEMES.find((t) => t.id === selectedThemeId) ?? OS_THEMES[0],
    [selectedThemeId]
  );

  const filteredThemes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return OS_THEMES.filter((t) => {
      const matchesFamily = familyFilter === 'All' || t.family === familyFilter;
      const matchesQuery =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.vendor.toLowerCase().includes(q) ||
        t.toolkit.toLowerCase().includes(q) ||
        t.year.includes(q);
      return matchesFamily && matchesQuery;
    });
  }, [searchQuery, familyFilter]);

  const generatedCode = useMemo(
    () => generateStylusExport(selectedTheme, OS_THEMES, options),
    [selectedTheme, options]
  );

  const handleCopyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for restricted clipboard contexts
      const area = document.createElement('textarea');
      area.value = text;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownloadFile = (formatOverride?: ExportFormat) => {
    const fmt = formatOverride ?? options.exportFormat;
    const code = generateStylusExport(selectedTheme, OS_THEMES, {
      ...options,
      exportFormat: fmt,
    });
    const filename =
      fmt === 'stylus-json'
        ? 'retrowikios-stylus.json'
        : fmt === 'usercss-bundle'
        ? 'retro-os-wikipedia.user.css'
        : `wikipedia-${selectedTheme.id}.css`;
    const mimeType =
      fmt === 'stylus-json' ? 'application/json;charset=utf-8' : 'text/css;charset=utf-8';
    const blob = new Blob([code], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleSelectTheme = (theme: OSTheme, switchToPreview = false) => {
    setSelectedThemeId(theme.id);
    if (switchToPreview) {
      setActiveView('preview');
    }
    setMobileSidebarOpen(false);
  };

  const handleCopyPlainForTheme = (theme: OSTheme) => {
    const plain = generateStylusExport(theme, OS_THEMES, {
      ...options,
      exportFormat: 'plain-css',
    });
    void handleCopyText(plain);
  };

  const updateOption = <K extends keyof GeneratorOptions>(key: K, value: GeneratorOptions[K]) => {
    setOptions((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="min-h-screen h-screen flex flex-col bg-slate-50 text-slate-900 overflow-hidden">
      {/* Top Bar: 1-row, 3-zone contract */}
      <header className="h-14 shrink-0 bg-white border-b border-slate-200 px-4 lg:px-6 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileSidebarOpen((v) => !v)}
            className="lg:hidden p-1.5 -ml-1 text-slate-600 hover:text-slate-900 rounded-md hover:bg-slate-100 cursor-pointer"
            aria-label="Toggle theme sidebar"
          >
            {mobileSidebarOpen ? <X className="w-5 h-5" /> : <SlidersHorizontal className="w-5 h-5" />}
          </button>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveView('preview');
            }}
            className="font-display text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            RetroWikiOS
          </a>
        </div>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
          {(
            [
              { id: 'preview', label: 'Preview' },
              { id: 'code', label: 'Inspect CSS' },
              { id: 'matrix', label: 'Theme Matrix' },
              { id: 'guide', label: 'Install Guide' },
              { id: 'about', label: 'About' },
            ] as const
          ).map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveView(item.id)}
                className={`py-4 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'border-indigo-600 text-slate-900'
                    : 'border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => void handleCopyText(generatedCode)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied
              ? 'Copied'
              : options.exportFormat === 'stylus-json'
              ? 'Copy JSON'
              : options.exportFormat === 'usercss-bundle'
              ? 'Copy UserCSS'
              : 'Copy CSS'}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Strip (visible below md) */}
      <div className="md:hidden shrink-0 bg-white border-b border-slate-200 px-3 py-1.5 flex items-center gap-2 overflow-x-auto">
        {(
          [
            { id: 'preview', label: 'Preview' },
            { id: 'code', label: 'Inspect CSS' },
            { id: 'matrix', label: 'Theme Matrix' },
            { id: 'guide', label: 'Install Guide' },
            { id: 'about', label: 'About' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveView(item.id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === item.id
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Main Studio Workspace */}
      <div className="flex-1 flex min-h-0 relative">
        {/* Sidebar Backdrop on Mobile */}
        {mobileSidebarOpen && (
          <div
            className="fixed inset-0 bg-slate-900/30 z-20 lg:hidden"
            onClick={() => setMobileSidebarOpen(false)}
          />
        )}

        {/* Left Sidebar (280px) */}
        <aside
          className={`${
            mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          } fixed lg:static inset-y-0 left-0 z-30 w-72 shrink-0 bg-white border-r border-slate-200 flex flex-col transition-transform duration-150 ease-out`}
        >
          {/* Sidebar Mode Switch */}
          <div className="p-3 border-b border-slate-200">
            <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => setSidebarTab('themes')}
                className={`py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  sidebarTab === 'themes'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                OS Themes ({OS_THEMES.length})
              </button>
              <button
                type="button"
                onClick={() => setSidebarTab('options')}
                className={`py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  sidebarTab === 'options'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Options
              </button>
            </div>
          </div>

          {sidebarTab === 'themes' ? (
            <div className="flex-1 flex flex-col min-h-0">
              {/* Search & Family Filter */}
              <div className="p-3 space-y-2.5 border-b border-slate-200">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter OS themes..."
                    aria-label="Filter OS themes"
                    className="w-full pl-8 pr-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:border-indigo-500 focus:bg-white"
                  />
                </div>

                <select
                  value={familyFilter}
                  onChange={(e) => setFamilyFilter(e.target.value as OSFamily | 'All')}
                  aria-label="Filter by OS family"
                  className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-md text-slate-700 focus:outline-none focus:border-indigo-500"
                >
                  <option value="All">All Families ({OS_THEMES.length})</option>
                  <option value="PC & Redmond">PC &amp; Redmond (Win / OS/2)</option>
                  <option value="Unix & X11">Unix &amp; X11 (Motif / FVWM2 / Openbox / KDE)</option>
                  <option value="Alternative OS">Alternative OS (BeOS / Amiga / RISC OS / JavaOS)</option>
                  <option value="Apple & Classic">Apple &amp; Classic (Mac OS 8.5)</option>
                </select>
              </div>

              {/* Scrollable OS Theme List */}
              <div className="flex-1 overflow-y-auto studio-scroll divide-y divide-slate-100">
                {filteredThemes.length === 0 ? (
                  <div className="p-6 text-center text-xs text-slate-500 space-y-2">
                    <p>No OS themes matched &ldquo;{searchQuery}&rdquo;.</p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setFamilyFilter('All');
                      }}
                      className="text-indigo-600 font-medium hover:underline cursor-pointer"
                    >
                      Clear filters
                    </button>
                  </div>
                ) : (
                  filteredThemes.map((theme) => {
                    const isSelected = theme.id === selectedTheme.id;
                    return (
                      <button
                        key={theme.id}
                        type="button"
                        onClick={() => handleSelectTheme(theme)}
                        className={`w-full text-left px-3 py-2.5 flex items-center gap-3 transition-colors cursor-pointer ${
                          isSelected ? 'bg-indigo-50/80' : 'hover:bg-slate-50'
                        }`}
                      >
                        <ThemeMiniWindow theme={theme} compact />
                        <div className="min-w-0 flex-1">
                          <div
                            className={`text-xs font-semibold truncate ${
                              isSelected ? 'text-indigo-700' : 'text-slate-900'
                            }`}
                          >
                            {theme.name}
                          </div>
                          <div className="text-[11px] text-slate-500 truncate tabular-nums">
                            {theme.year} · {theme.vendor}
                          </div>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          ) : (
            /* Options Panel */
            <div className="flex-1 overflow-y-auto studio-scroll p-4 space-y-5 text-xs">
              <div className="space-y-1.5">
                <label htmlFor="opt-export-format" className="block font-semibold text-slate-800">
                  Export Format
                </label>
                <select
                  id="opt-export-format"
                  value={options.exportFormat}
                  onChange={(e) => updateOption('exportFormat', e.target.value as ExportFormat)}
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-md text-slate-800"
                >
                  <option value="stylus-json">Stylus JSON Import (All {OS_THEMES.length} Themes)</option>
                  <option value="usercss-bundle">Stylus UserCSS (All {OS_THEMES.length} Themes)</option>
                  <option value="plain-css">Plain CSS (Current Theme Only)</option>
                </select>
                <p className="text-[11px] text-slate-500 leading-normal">
                  Stylus JSON imports all {OS_THEMES.length} themes at once via Manage → Import with zero preprocessor setup.
                </p>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="opt-skin-target" className="block font-semibold text-slate-800">
                  Target Wikipedia Skin
                </label>
                <select
                  id="opt-skin-target"
                  value={options.skinTarget}
                  onChange={(e) => updateOption('skinTarget', e.target.value as SkinTarget)}
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-md text-slate-800"
                >
                  <option value="both">Vector 2022 + MinervaNeue (All Skins)</option>
                  <option value="vector-2022">Vector 2022 (Desktop Default)</option>
                  <option value="minerva-neue">MinervaNeue (Mobile / useskin=minerva)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="opt-font-pref" className="block font-semibold text-slate-800">
                  Typography Mode
                </label>
                <select
                  id="opt-font-pref"
                  value={options.fontPreference}
                  onChange={(e) => updateOption('fontPreference', e.target.value as FontPreference)}
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-md text-slate-800"
                >
                  <option value="os-authentic">OS Authentic Fonts</option>
                  <option value="retro-bitmap">Classic 90s UI Sans / Bitmap</option>
                  <option value="editorial-serif">Serif Article + OS Chrome</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="opt-layout-chrome" className="block font-semibold text-slate-800">
                  Desktop Window Framing
                </label>
                <select
                  id="opt-layout-chrome"
                  value={options.layoutChrome}
                  onChange={(e) => updateOption('layoutChrome', e.target.value as LayoutChrome)}
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-md text-slate-800"
                >
                  <option value="windowed">Windowed Frame on Desktop</option>
                  <option value="tiled">Tiled Full-Width Panels</option>
                  <option value="full-bleed">Full-Bleed (No Outer Margin)</option>
                </select>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-slate-200">
                <label className="flex items-center gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={options.includeDesktopPattern}
                    onChange={(e) => updateOption('includeDesktopPattern', e.target.checked)}
                    className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="text-slate-700">OS Desktop Pattern / Dither</span>
                </label>

                <label className="flex items-center gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={options.underlineLinks}
                    onChange={(e) => updateOption('underlineLinks', e.target.checked)}
                    className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="text-slate-700">Always Underline Article Links</span>
                </label>

                <label className="flex items-center gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={options.crtScanlines}
                    onChange={(e) => updateOption('crtScanlines', e.target.checked)}
                    className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="text-slate-700">Subtle CRT Scanlines Overlay</span>
                </label>

                <label className="flex items-center gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={options.includeWikimediaCommons}
                    onChange={(e) => updateOption('includeWikimediaCommons', e.target.checked)}
                    className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="text-slate-700">Include Wikimedia &amp; Wiktionary</span>
                </label>
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setOptions(DEFAULT_OPTIONS)}
                  className="w-full px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Reset Options
                </button>
              </div>
            </div>
          )}

          {/* Sidebar Footer Quick Actions */}
          <div className="p-3 border-t border-slate-200 bg-slate-50 flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleDownloadFile('stylus-json')}
              className="flex-1 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-100 transition-colors whitespace-nowrap cursor-pointer"
            >
              Download .json
            </button>
            <button
              type="button"
              onClick={() => setActiveView('code')}
              className="px-3 py-1.5 text-xs font-medium text-indigo-700 bg-indigo-50 border border-indigo-200 rounded-md hover:bg-indigo-100 transition-colors whitespace-nowrap cursor-pointer"
            >
              View Code
            </button>
          </div>
        </aside>

        {/* Main Viewport */}
        <main className="flex-1 min-w-0 flex flex-col bg-slate-100 overflow-hidden">
          {activeView === 'preview' && (
            <WikipediaPreview
              theme={selectedTheme}
              options={options}
              sampleArticle={sampleArticle}
              onSelectArticle={setSampleArticle}
              onChangeSkinTarget={(skin) => updateOption('skinTarget', skin)}
            />
          )}

          {activeView === 'code' && (
            <CodeInspectorView
              theme={selectedTheme}
              themeCount={OS_THEMES.length}
              options={options}
              generatedCode={generatedCode}
              onChangeFormat={(fmt) => updateOption('exportFormat', fmt)}
              onCopy={() => void handleCopyText(generatedCode)}
              onDownload={() => handleDownloadFile()}
              copied={copied}
            />
          )}

          {activeView === 'matrix' && (
            <ThemeMatrixView
              themes={OS_THEMES}
              selectedThemeId={selectedTheme.id}
              activeFamily={familyFilter}
              onFilterFamily={setFamilyFilter}
              onSelectTheme={(t) => handleSelectTheme(t, true)}
              onCopyThemeCSS={handleCopyPlainForTheme}
            />
          )}

          {activeView === 'guide' && (
            <InstallGuideView
              theme={selectedTheme}
              themeCount={OS_THEMES.length}
              onDownloadJson={() => handleDownloadFile('stylus-json')}
              onDownloadBundle={() => handleDownloadFile('usercss-bundle')}
              onCopyPlain={() => handleCopyPlainForTheme(selectedTheme)}
            />
          )}

          {activeView === 'about' && <AboutView themes={OS_THEMES} />}
        </main>
      </div>
    </div>
  );
}
