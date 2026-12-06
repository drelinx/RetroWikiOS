import React from 'react';
import { OSTheme } from '../themes/osThemes';

interface InstallGuideViewProps {
  theme: OSTheme;
  themeCount: number;
  onDownloadBundle: () => void;
  onCopyPlain: () => void;
}

export const InstallGuideView: React.FC<InstallGuideViewProps> = ({
  theme,
  themeCount,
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
            You can install the complete {themeCount}-theme UserCSS bundle (with a built-in theme selector inside Stylus) or paste standalone plain CSS for {theme.name}.
          </p>
        </div>

        {/* Method A: Recommended UserCSS Bundle */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-lg font-semibold text-slate-900">
              01. Recommended: All-in-One Stylus UserCSS (.user.css)
            </h3>
            <button
              type="button"
              onClick={onDownloadBundle}
              className="px-3.5 py-1.5 text-xs font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 transition-colors cursor-pointer"
            >
              Download retro-os-wikipedia.user.css
            </button>
          </div>

          <ol className="space-y-3 text-sm text-slate-700 list-decimal pl-5 leading-relaxed">
            <li>
              Install the open-source <strong className="text-slate-900">Stylus</strong> browser extension for Chrome, Firefox, Edge, or Brave.
            </li>
            <li>
              Click <strong className="text-slate-900">Download retro-os-wikipedia.user.css</strong> above, or open Stylus and click <strong className="text-slate-900">Manage</strong> → <strong className="text-slate-900">Write new style</strong>.
            </li>
            <li>
              If pasting manually into Stylus, toggle <strong className="text-slate-900">as UserCSS</strong> in the left sidebar of the Stylus editor, replace the editor contents with the copied UserCSS bundle, and click <strong className="text-slate-900">Save</strong>.
            </li>
            <li>
              Visit any page on <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">en.wikipedia.org</code>, click the Stylus toolbar icon, and click the <strong className="text-slate-900">gear icon</strong> next to <em>RetroOS Wikipedia</em> to switch between BeOS, Win9x, Win2k, Win3.11, OS/2, AmigaOS 3.9, NeXTSTEP, OPENSTEP, Window Maker, Mac OS 8.5, OSF/Motif, CDE, FVWM2, TWM, Atari TOS, JavaOS, Bluecurve, Blackbox, Openbox, KDE 1.1.2, and more.
            </li>
          </ol>
        </section>

        {/* Method B: Single-Theme Plain CSS */}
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
              Open Wikipedia, click the Stylus extension icon, and choose <strong className="text-slate-900">Write style for: en.wikipedia.org</strong> (or <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">wikipedia.org</code>).
            </li>
            <li>
              In the plain CSS editor, paste the generated CSS and click <strong className="text-slate-900">Save</strong>. No preprocessor toggle is required.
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
                Modern Wikipedia uses Vector 2022 on desktop and MinervaNeue (<code className="font-mono">.skin-minerva</code>) on mobile or <code className="font-mono">?useskin=minerva</code>. Both skins share Codex tokens that this UserCSS overrides across light and night preferences.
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
