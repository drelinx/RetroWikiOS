import React from 'react';
import { OSTheme } from '../themes/osThemes';

interface InstallGuideViewProps {
  theme: OSTheme;
  themeCount: number;
  onDownloadJson: () => void;
  onDownloadBundle: () => void;
  onCopyPlain: () => void;
}

export const InstallGuideView: React.FC<InstallGuideViewProps> = ({
  theme,
  themeCount,
  onDownloadJson,
  onDownloadBundle,
  onCopyPlain,
}) => {
  return (
    <div className="h-full overflow-y-auto studio-scroll bg-white">
      <div className="max-w-3xl mx-auto px-6 py-8 space-y-8">
        <div className="space-y-2 border-b border-slate-200 pb-6">
          <h2 className="text-2xl font-semibold text-slate-900 tracking-tight">
            Installing in Stylus for Wikipedia
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Import all {themeCount} OS themes at once via a Stylus <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">.json</code> file (no preprocessor required), paste standalone plain CSS for {theme.name}, or use the all-in-one UserCSS bundle.
          </p>
        </div>

        {/* Method 01: Recommended Stylus JSON Import */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-lg font-semibold text-slate-900">
              01. Recommended: Import Stylus JSON (.json)
            </h3>
            <button
              type="button"
              onClick={onDownloadJson}
              className="px-3.5 py-1.5 text-xs font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 transition-colors cursor-pointer"
            >
              Download retrowikios-stylus.json
            </button>
          </div>

          <ol className="space-y-3 text-sm text-slate-700 list-decimal pl-5 leading-relaxed">
            <li>
              Install the open-source <strong className="text-slate-900">Stylus</strong> browser extension for Chrome, Firefox, Edge, or Brave.
            </li>
            <li>
              Click <strong className="text-slate-900">Download retrowikios-stylus.json</strong> above. This bundles all {themeCount} retro OS styles as clean plain CSS (with <strong className="text-slate-900">{theme.name}</strong> enabled and the others ready to toggle).
            </li>
            <li>
              Click the Stylus extension icon → <strong className="text-slate-900">Manage</strong> → under <em>Backup</em> in the left sidebar click <strong className="text-slate-900">Import</strong>, and choose <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">retrowikios-stylus.json</code>.
            </li>
            <li>
              Visit any Wikipedia language edition (e.g. <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">en.wikipedia.org</code>, <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">pt.wikipedia.org</code>) and toggle themes on or off directly from the Stylus popup.
            </li>
          </ol>
        </section>

        {/* Method 02: Quick Method Single-Theme Plain CSS */}
        <section className="space-y-4 border-t border-slate-200 pt-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-lg font-semibold text-slate-900">
              02. Quick Method: Plain CSS ({theme.name} Only)
            </h3>
            <button
              type="button"
              onClick={onCopyPlain}
              className="px-3.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Copy Plain CSS for {theme.shortName}
            </button>
          </div>

          <ol className="space-y-3 text-sm text-slate-700 list-decimal pl-5 leading-relaxed">
            <li>
              Open Wikipedia, click the Stylus extension icon, and choose <strong className="text-slate-900">Write style for: wikipedia.org</strong>.
            </li>
            <li>
              In the plain CSS editor, paste the generated CSS and click <strong className="text-slate-900">Save</strong>. No preprocessor toggle is required.
            </li>
          </ol>
        </section>

        {/* Method 03: Alternative UserCSS Bundle */}
        <section className="space-y-4 border-t border-slate-200 pt-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-lg font-semibold text-slate-900">
              03. Alternative: All-in-One Stylus UserCSS (.user.css)
            </h3>
            <button
              type="button"
              onClick={onDownloadBundle}
              className="px-3.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Download retro-os-wikipedia.user.css
            </button>
          </div>

          <ol className="space-y-3 text-sm text-slate-700 list-decimal pl-5 leading-relaxed">
            <li>
              Open Stylus → <strong className="text-slate-900">Manage</strong> → <strong className="text-slate-900">Write new style</strong>, toggle <strong className="text-slate-900">Write new style as UserCSS</strong> in the left sidebar, paste the <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">.user.css</code> contents, and click <strong className="text-slate-900">Save</strong>.
            </li>
            <li>
              Click the <strong className="text-slate-900">gear icon</strong> next to <em>RetroWikiOS</em> in the Stylus popup to switch OS themes from a single dropdown.
            </li>
          </ol>
        </section>

        {/* Compatibility Notes */}
        <section className="space-y-3 border-t border-slate-200 pt-6">
          <h3 className="text-base font-semibold text-slate-900">
            Vector 2022 &amp; MinervaNeue Compatibility Notes
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-600 leading-relaxed">
            <div className="p-4 border border-slate-200 rounded-lg bg-slate-50/50 space-y-1.5">
              <div className="font-semibold text-slate-900">Vector 2022 &amp; MinervaNeue</div>
              <p>
                Modern Wikipedia uses Vector 2022 on desktop and MinervaNeue (<code className="font-mono">.skin-minerva</code>) on mobile or <code className="font-mono">?useskin=minerva</code>. Both skins share Codex tokens that RetroWikiOS overrides across Day, Night, and OS color preferences.
              </p>
            </div>
            <div className="p-4 border border-slate-200 rounded-lg bg-slate-50/50 space-y-1.5">
              <div className="font-semibold text-slate-900">Windowed &amp; Mobile Chrome</div>
              <p>
                Styles <code className="font-mono">.mw-page-container</code>, <code className="font-mono">#mw-mf-page-center</code>, the Minerva header, <code className="font-mono">#page-actions</code>, collapsible headings, and pinned Vector panels cleanly without breaking tables or infoboxes.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
