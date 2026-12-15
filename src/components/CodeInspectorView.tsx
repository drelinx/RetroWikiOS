import React, { useMemo, useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import { OSTheme } from '../themes/osThemes';
import { ExportFormat, GeneratorOptions } from '../utils/cssGenerator';

interface CodeInspectorViewProps {
  theme: OSTheme;
  themeCount: number;
  options: GeneratorOptions;
  generatedCode: string;
  onChangeFormat: (format: ExportFormat) => void;
  onCopy: () => void;
  onDownload: () => void;
  copied: boolean;
}

export const CodeInspectorView: React.FC<CodeInspectorViewProps> = ({
  theme,
  themeCount,
  options,
  generatedCode,
  onChangeFormat,
  onCopy,
  onDownload,
  copied,
}) => {
  const [lineWrap, setLineWrap] = useState(false);

  const stats = useMemo(() => {
    const lines = generatedCode.split('\n').length;
    const kb = (new Blob([generatedCode]).size / 1024).toFixed(1);
    return { lines, kb };
  }, [generatedCode]);

  const filename =
    options.exportFormat === 'stylus-json'
      ? 'retrowikios-stylus.json'
      : options.exportFormat === 'usercss-bundle'
      ? 'retro-os-wikipedia.user.css'
      : `wikipedia-${theme.id}.css`;

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-200 bg-slate-50/70">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 p-1 bg-slate-200/80 rounded-lg">
            <button
              type="button"
              onClick={() => onChangeFormat('stylus-json')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                options.exportFormat === 'stylus-json'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Stylus JSON (All {themeCount} Themes)
            </button>
            <button
              type="button"
              onClick={() => onChangeFormat('usercss-bundle')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                options.exportFormat === 'usercss-bundle'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Stylus UserCSS (All {themeCount} Themes)
            </button>
            <button
              type="button"
              onClick={() => onChangeFormat('plain-css')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                options.exportFormat === 'plain-css'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Plain CSS ({theme.shortName} Only)
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
            <span>{filename}</span>
            <span aria-hidden="true">·</span>
            <span>{stats.lines} lines</span>
            <span aria-hidden="true">·</span>
            <span>{stats.kb} KB</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLineWrap((v) => !v)}
            className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {lineWrap ? 'Disable Wrap' : 'Wrap Lines'}
          </button>

          <button
            type="button"
            onClick={onDownload}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Download File
          </button>

          <button
            type="button"
            onClick={onCopy}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy Code'}
          </button>
        </div>
      </div>

      {/* Explainer Strip */}
      <div className="px-5 py-2.5 bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
        {options.exportFormat === 'stylus-json' ? (
          <span>
            Stylus <code className="font-mono text-slate-800">.json</code> import bundle containing all{' '}
            {themeCount} themes as standalone CSS styles ({theme.name} enabled by default). Open Stylus{' '}
            <strong className="text-slate-900">Manage → Import</strong> and select this file—no preprocessor required.
          </span>
        ) : options.exportFormat === 'usercss-bundle' ? (
          <span>
            Includes Stylus <code className="font-mono text-slate-800">@var select osTheme</code>{' '}
            metadata so you can switch between all {themeCount} retro operating systems directly from the Stylus extension popup.
          </span>
        ) : (
          <span>
            Standard <code className="font-mono text-slate-800">@-moz-document domain(&quot;wikipedia.org&quot;)</code>{' '}
            plain CSS for <strong className="text-slate-900">{theme.name}</strong> — paste directly into Stylus&apos;s classic CSS editor without UserCSS preprocessor headers.
          </span>
        )}
      </div>

      {/* Code Viewport */}
      <div className="flex-1 overflow-auto studio-scroll bg-slate-950 text-slate-100 p-5">
        <pre
          className={`font-mono text-xs leading-6 ${
            lineWrap ? 'whitespace-pre-wrap break-words' : 'whitespace-pre'
          }`}
        >
          <code>{generatedCode}</code>
        </pre>
      </div>
    </div>
  );
};
