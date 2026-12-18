import React, { useMemo, useState } from 'react';
import { OSTheme } from '../themes/osThemes';
import { GeneratorOptions, SkinTarget, generatePreviewCSS } from '../utils/cssGenerator';

export type SampleArticleId = 'beos' | 'gui' | 'x11';

interface WikipediaPreviewProps {
  theme: OSTheme;
  options: GeneratorOptions;
  sampleArticle: SampleArticleId;
  onSelectArticle: (id: SampleArticleId) => void;
  onChangeSkinTarget?: (skin: SkinTarget) => void;
}

interface ArticleData {
  id: SampleArticleId;
  title: string;
  subtitle: string;
  hatnote: string;
  infoboxTitle: string;
  infoboxRows: Array<{ label: string; value: string }>;
  lead: string;
  quote: string;
  sections: Array<{
    id: string;
    heading: string;
    paragraphs: string[];
    codeSnippet?: string;
    table?: {
      headers: string[];
      rows: string[][];
    };
  }>;
  categories: string[];
}

const SAMPLE_ARTICLES: Record<SampleArticleId, ArticleData> = {
  beos: {
    id: 'beos',
    title: 'BeOS',
    subtitle: 'From Wikipedia, the free encyclopedia',
    hatnote: 'This article is about the operating system by Be Inc. For its open-source successor, see Haiku.',
    infoboxTitle: 'BeOS',
    infoboxRows: [
      { label: 'Developer', value: 'Be Inc.' },
      { label: 'Written in', value: 'C++, C' },
      { label: 'OS family', value: 'POSIX-compatible' },
      { label: 'Initial release', value: 'October 1995' },
      { label: 'Final release', value: 'R5.0.3 (2000)' },
      { label: 'Kernel type', value: 'Modular hybrid' },
      { label: 'Default UI', value: 'Tracker & Deskbar' },
      { label: 'License', value: 'Proprietary' },
    ],
    lead: 'BeOS is a discontinued operating system for personal computers first developed by Be Inc. in 1990. Initially written to run on BeBox hardware, it was later ported to Apple Power Macintosh and x86 PCs. Engineered from the ground up for digital media and symmetric multiprocessing, BeOS earned a devoted following for its responsive microsecond UI latency and clean C++ object-oriented API.',
    quote: 'Every window in BeOS runs its own dedicated thread — ensuring that a stalled background task never locks the desktop compositor.',
    sections: [
      {
        id: 'architecture',
        heading: 'Architecture & Interface Kit',
        paragraphs: [
          'Unlike legacy Unix windowing environments such as X11, the BeOS Application Server directly manages double-buffered drawing primitives, font anti-aliasing, and multi-threaded message loops via BLooper and BHandler classes.',
          'The Tracker file manager and Deskbar introduced the iconic canary-yellow tabbed window frames, allowing users to stack and drag windows by their compact top tab without sacrificing screen real estate.',
        ],
        codeSnippet: `BWindow *win = new BWindow(BRect(80, 80, 520, 380),\n  "Wikipedia Viewer", B_TITLED_WINDOW, B_QUIT_ON_WINDOW_CLOSE);\nwin->Show();`,
      },
      {
        id: 'releases',
        heading: 'Notable Release History',
        paragraphs: [
          'Following the BeBox Developer Releases, BeOS transitioned cleanly across PowerPC and Intel IA-32 architectures before Palm acquired Be Inc. intellectual property in 2001.',
        ],
        table: {
          headers: ['Release', 'Date', 'Architecture', 'Milestone'],
          rows: [
            ['DR8', '1996-09', 'PowerPC', 'First BeBox & PowerMac developer preview'],
            ['R3', '1998-03', 'x86 / PPC', 'First Intel Pentium release'],
            ['R4', '1998-11', 'x86 / PPC', 'Improved POSIX layer & networking'],
            ['R5 PE', '2000-03', 'x86', 'Free Personal Edition disk-image launch'],
          ],
        },
      },
    ],
    categories: ['BeOS', '1995 software', 'Discontinued operating systems', 'Microkernel-based operating systems'],
  },
  gui: {
    id: 'gui',
    title: 'Graphical user interface',
    subtitle: 'From Wikipedia, the free encyclopedia',
    hatnote: 'For the classic WIMP paradigm, see WIMP (computing).',
    infoboxTitle: 'Desktop Environments (1993–2002)',
    infoboxRows: [
      { label: 'Paradigm', value: 'WIMP (Windows, Icons, Menus, Pointer)' },
      { label: 'Pioneered by', value: 'Xerox PARC Alto (1973)' },
      { label: '90s Toolkits', value: 'Win32, Motif, Qt, GTK, AppKit' },
      { label: 'Depth style', value: '3D Chiseled Bevels & Titlebars' },
      { label: 'Resolutions', value: '800×600 · 1024×768 · 1280×1024' },
    ],
    lead: 'During the 1990s, graphical user interfaces converged around crisp 3D chiseled borders, rectangular scrollbars, and unmistakable window titlebars. Operating systems from Windows 95 and OS/2 Warp 4 to NeXTSTEP, IRIX 4Dwm, and Mac OS 8.5 Platinum balanced 256-color and 16-bit palettes with tactile depth cues so buttons, tabs, and inset text fields remained legible on CRT monitors.',
    quote: 'Before flat minimalism dominated web design, light-top/dark-bottom pixel bevels communicated clickability without requiring hover animations.',
    sections: [
      {
        id: 'bevels',
        heading: 'Chiseled Bevels & Titlebar Identity',
        paragraphs: [
          'Whether rendered by Microsoft Win32, IBM Presentation Manager, or OSF/Motif, a 1-to-2 pixel white highlight along the top and left edges paired with dark gray and black shadows on the bottom and right created immediate spatial hierarchy.',
          'Each platform distinguished active windows through unique titlebars: Mac OS 8.5 used 6-line Platinum pinstripes, Java Swing Metal drew stippled bump matrices, and Red Hat Bluecurve smoothed GTK2 and Qt3 into a unified royal-blue desktop.',
        ],
      },
      {
        id: 'comparison',
        heading: 'Classic Toolkit Comparison',
        paragraphs: [
          'Workstation Unix environments favored configurable window managers decoupled from widget toolkits, while personal computer operating systems integrated chrome directly into the display server.',
        ],
        table: {
          headers: ['OS / Environment', 'Year', 'Widget Toolkit', 'Signature Chrome'],
          rows: [
            ['NeXTSTEP 3.3', '1995', 'AppKit', '4-shade grayscale, solid black titlebar'],
            ['CDE / Motif', '1993', 'OSF/Motif', 'Slate-lavender panels, rose-burgundy frame'],
            ['Windows 95', '1995', 'Win32 Classic', 'Silver #C0C0C0, 2px bevels, navy-to-azure'],
            ['KDE 2', '2000', 'Qt 2.2', 'HighColor gradients, Konqueror tabs'],
          ],
        },
      },
    ],
    categories: ['Graphical user interfaces', 'History of computing', 'Desktop environments', 'User interface design'],
  },
  x11: {
    id: 'x11',
    title: 'X Window System',
    subtitle: 'From Wikipedia, the free encyclopedia',
    hatnote: 'This article covers X11 window managers and Unix workstations. See also: Wayland.',
    infoboxTitle: 'X Window System (X11)',
    infoboxRows: [
      { label: 'Original authors', value: 'Bob Scheifler, Jim Gettys' },
      { label: 'Initial release', value: 'June 1984 (X11: 1987)' },
      { label: 'Protocol', value: 'Network-transparent client-server' },
      { label: 'Notable WMs', value: '4Dwm, dtwm, Blackbox, KWin' },
      { label: 'Desktops', value: 'CDE, KDE 1/2, IRIX Indigo Magic' },
    ],
    lead: 'The X Window System (X11) is a windowing system for bitmap displays common on Unix-like operating systems. By separating the display server from window management policy, X11 enabled dramatically different 1990s desktop aesthetics—ranging from Silicon Graphics IRIX 4Dwm and Sun OpenWindows to lightweight Blackbox and early KDE.',
    quote: 'X provides mechanism, not policy — leaving window decorations, focus models, and workspace pagers to interchangeable window managers.',
    sections: [
      {
        id: 'workstations',
        heading: 'Commercial Unix & Lightweight WMs',
        paragraphs: [
          'Commercial workstation vendors built richly sculpted environments atop Motif and XView. SGI Indigo Magic (4Dwm) introduced overview desks and ochre-framed windows, while CDE standardized Motif across Solaris, HP-UX, and AIX.',
          'By 1999, Linux desktop users split between full suites like KDE 1.1.2 / KDE 2 and ultra-minimalist Xlib window managers such as Blackbox and Fluxbox, prized for dark gradient slits and crisp 1px borders.',
        ],
        codeSnippet: `/* Minimal ~/.blackboxrc slit & style configuration */\nsession.styleFile: /usr/share/blackbox/styles/Artbox\nsession.screen0.toolbar.placement: BottomCenter`,
      },
      {
        id: 'wm-table',
        heading: 'Selected 1990s X11 Window Managers',
        paragraphs: [
          'Each window manager translated X11 reparenting into an iconic visual signature still emulated by desktop customizers today.',
        ],
        table: {
          headers: ['Window Manager', 'OS / Suite', 'Year', 'Memory Footprint'],
          rows: [
            ['olwm', 'Solaris OpenWindows', '1989', '~1.2 MB'],
            ['4Dwm', 'IRIX Indigo Magic', '1993', '~2.8 MB'],
            ['kwm', 'KDE 1.1.2', '1999', '~3.5 MB'],
            ['Blackbox', 'X11 / Linux / BSD', '1999', '~0.8 MB'],
          ],
        },
      },
    ],
    categories: ['X Window System', 'Unix software', 'Window managers', 'Linux desktop environments'],
  },
};

function TitlebarLeftGadget({ theme }: { theme: OSTheme }) {
  if (theme.id === 'beos') {
    return (
      <span
        className="inline-flex items-center justify-center w-[15px] h-[15px] shrink-0"
        style={{
          background: 'linear-gradient(135deg, #FFE666 0%, #FFCC00 58%, #D9A600 100%)',
          border: '1px solid #594400',
          boxShadow: 'inset 1px 1px 0 #FFF8B8, inset -1px -1px 0 #9E7800',
        }}
        aria-hidden="true"
      >
        <span
          className="inline-block w-[7px] h-[7px]"
          style={{
            border: '1px solid #8A6800',
            boxShadow: 'inset 1px 1px 0 #FFF8B8',
            background: '#FFD52A',
          }}
        />
      </span>
    );
  }

  if (theme.id === 'macos85') {
    return (
      <span
        className="inline-flex items-center justify-center p-[2px] shrink-0"
        style={{ background: '#CCCCCC' }}
        aria-hidden="true"
      >
        <span
          className="inline-block w-[13px] h-[13px]"
          style={{
            background: 'linear-gradient(135deg, #F6F6F6 0%, #B4B4B4 100%)',
            border: '1px solid #333333',
            boxShadow: 'inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #777777',
          }}
        />
      </span>
    );
  }

  if (theme.id === 'cdemotif') {
    return (
      <span
        className="inline-flex items-center justify-center w-[18px] h-[18px] shrink-0"
        style={{
          background: theme.windowBg,
          borderWidth: '2px',
          borderStyle: 'solid',
          borderColor: `${theme.borderLight} ${theme.borderDark} ${theme.borderDark} ${theme.borderLight}`,
        }}
        aria-hidden="true"
      >
        <span
          className="inline-block w-[10px] h-[4px]"
          style={{
            background: theme.windowBg,
            borderWidth: '1px',
            borderStyle: 'solid',
            borderColor: `${theme.borderLight} ${theme.borderDark} ${theme.borderDark} ${theme.borderLight}`,
          }}
        />
      </span>
    );
  }

  if (theme.id === 'os2') {
    return (
      <span
        className="inline-flex items-center justify-center w-[15px] h-[15px] shrink-0"
        style={{
          background: '#CCCCCC',
          border: '1px solid #202020',
          boxShadow: 'inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #707070',
        }}
        aria-hidden="true"
      >
        <span
          className="inline-flex flex-col w-[9px] h-[9px]"
          style={{
            background: '#FFFFFF',
            border: '1px solid #202020',
          }}
        >
          <span className="block w-full h-[2px]" style={{ background: '#004080' }} />
          <span className="block w-[5px] h-[1px] mx-auto mt-[1.5px]" style={{ background: '#202020' }} />
          <span className="block w-[5px] h-[1px] mx-auto mt-[1px]" style={{ background: '#202020' }} />
        </span>
      </span>
    );
  }

  if (theme.id === 'workplace') {
    return (
      <span
        className="inline-flex items-center justify-center w-[15px] h-[15px] shrink-0"
        style={{
          background: 'linear-gradient(180deg, #E8ECF0 0%, #D6DBE0 55%, #C6CCD4 100%)',
          border: '1px solid #2F3A45',
          borderRadius: '1px',
          boxShadow: 'inset 1px 1px 0 #F4F7FA, inset -1px -1px 0 #7A8694',
        }}
        aria-hidden="true"
      >
        <span
          className="inline-block w-[9px] h-[3px]"
          style={{
            background: '#1B344D',
            boxShadow: '1px 1px 0 #F4F7FA',
          }}
        />
      </span>
    );
  }

  if (theme.id === 'riscos') {
    const wimpSlabStyle: React.CSSProperties = {
      background: 'linear-gradient(180deg, #DADAD4 0%, #C6C6BE 100%)',
      border: '1px solid #000000',
      boxShadow: 'inset 1.5px 1.5px 0 #F8F8F4, inset -1.5px -1.5px 0 #666660',
    };
    return (
      <div className="flex items-center gap-[2px] shrink-0" aria-hidden="true">
        {/* Acorn RISC OS Back gadget (two overlapping squares) */}
        <span className="inline-flex items-center justify-center w-[15px] h-[15px]" style={wimpSlabStyle}>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
            <rect x="1.5" y="1.5" width="5" height="5" fill="#7A7A72" stroke="#111111" strokeWidth="1" />
            <rect x="3.5" y="3.5" width="5" height="5" fill="#FFFFFF" stroke="#111111" strokeWidth="1" />
          </svg>
        </span>
        {/* Acorn RISC OS Close gadget (left side) */}
        <span className="inline-flex items-center justify-center w-[15px] h-[15px]" style={wimpSlabStyle}>
          <svg width="9" height="9" viewBox="0 0 10 10" fill="none" aria-hidden="true">
            <path d="M2 2L8 8M8 2L2 8" stroke="#111111" strokeWidth="1.7" strokeLinecap="square" />
          </svg>
        </span>
      </div>
    );
  }

  if (theme.id === 'win31') {
    return (
      <span
        className="inline-flex items-center justify-center w-[19px] h-[18px] shrink-0"
        style={{
          background: '#C0C0C0',
          border: '1px solid #000000',
        }}
        aria-hidden="true"
      >
        <span
          className="inline-block w-[11px] h-[4px]"
          style={{
            background: '#FFFFFF',
            border: '1px solid #000000',
            boxShadow: '1px 1px 0 #808080',
          }}
        />
      </span>
    );
  }

  if (theme.id === 'motif') {
    return (
      <span
        className="inline-flex items-center justify-center w-[18px] h-[18px] shrink-0"
        style={{
          background: '#5F9EA0',
          borderWidth: '2px',
          borderStyle: 'solid',
          borderColor: '#A6D2D4 #2F4F50 #2F4F50 #A6D2D4',
        }}
        aria-hidden="true"
      >
        <span
          className="inline-block w-[10px] h-[4px]"
          style={{
            background: '#5F9EA0',
            borderWidth: '1px',
            borderStyle: 'solid',
            borderColor: '#A6D2D4 #2F4F50 #2F4F50 #A6D2D4',
          }}
        />
      </span>
    );
  }

  if (theme.id === 'fvwm') {
    return (
      <span
        className="inline-flex items-center justify-center w-[18px] h-[18px] shrink-0"
        style={{
          background: '#00DD66',
          borderWidth: '2px',
          borderStyle: 'solid',
          borderColor: '#68FFA8 #007032 #007032 #68FFA8',
        }}
        aria-hidden="true"
      >
        <span
          className="inline-block w-[10px] h-[4px]"
          style={{
            background: '#00DD66',
            borderWidth: '1px',
            borderStyle: 'solid',
            borderColor: '#68FFA8 #007032 #007032 #68FFA8',
          }}
        />
      </span>
    );
  }

  if (theme.id === 'ataritos') {
    return (
      <span
        className="inline-flex items-center justify-center w-[16px] h-[15px] shrink-0"
        style={{
          background: '#FFFFFF',
          border: '1px solid #000000',
          boxShadow: 'inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #B0B8B0',
        }}
        aria-hidden="true"
      >
        <svg width="9" height="9" viewBox="0 0 9 9" fill="none" aria-hidden="true">
          <path d="M1.5 1.5L7.5 7.5M7.5 1.5L1.5 7.5" stroke="#000000" strokeWidth="1.6" strokeLinecap="square" />
        </svg>
      </span>
    );
  }

  if (theme.id === 'twm') {
    return (
      <span
        className="inline-flex items-center justify-center w-[14px] h-[14px] shrink-0"
        style={{
          background: '#D8DEDB',
          border: '1px solid #000000',
        }}
        aria-hidden="true"
      >
        <span
          className="inline-block w-[5px] h-[5px] rounded-full"
          style={{ background: '#000000' }}
        />
      </span>
    );
  }

  if (theme.id === 'amigaos39') {
    return (
      <span
        className="inline-flex items-center justify-center w-[15px] h-[15px] shrink-0"
        style={{
          background: '#B2B2B2',
          border: '1px solid #000000',
          boxShadow: 'inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #555555',
        }}
        aria-hidden="true"
      >
        <span
          className="inline-block w-[5px] h-[5px]"
          style={{ background: '#000000' }}
        />
      </span>
    );
  }

  if (theme.id === 'windowmaker') {
    return (
      <span
        className="inline-flex items-center justify-center w-[15px] h-[15px] shrink-0"
        style={{
          background: 'linear-gradient(180deg, #C6C4C8 0%, #AEAAAE 60%, #9A969C 100%)',
          borderTop: '1px solid #F4F4F6',
          borderLeft: '1px solid #F4F4F6',
          borderRight: '1px solid #000000',
          borderBottom: '1px solid #000000',
          boxShadow: 'inset -1px -1px 0 #5A5A60',
        }}
        aria-hidden="true"
      >
        {/* Window Maker Miniaturize glyph (OPENSTEP-beveled tile with solid top bar) */}
        <span
          className="inline-flex flex-col w-[8px] h-[7px]"
          style={{
            background: '#FFFFFF',
            border: '1px solid #000000',
          }}
        >
          <span className="block w-full h-[2px]" style={{ background: '#000000' }} />
        </span>
      </span>
    );
  }

  if (theme.id === 'bluecurve') {
    return (
      <span
        className="inline-flex items-center justify-center w-[15px] h-[15px] shrink-0"
        style={{
          background: 'linear-gradient(180deg, #7AA2DA 0%, #446BA6 55%, #315387 100%)',
          border: '1px solid #1E375B',
          borderRadius: '2px',
          boxShadow: 'inset 1px 1px 0 rgba(255,255,255,0.45)',
        }}
        aria-hidden="true"
      >
        <span
          className="inline-flex flex-col w-[7px] h-[6px]"
          style={{
            border: '1px solid #FFFFFF',
            boxShadow: '0 1px 0 #1A3154',
          }}
        >
          <span className="block w-full h-[2px]" style={{ background: '#FFFFFF' }} />
        </span>
      </span>
    );
  }

  if (theme.id === 'nextstep') {
    return (
      <span
        className="inline-flex items-center justify-center w-[15px] h-[14px] shrink-0"
        style={{
          background: 'linear-gradient(180deg, #C8C8C8 0%, #AAAAAA 60%, #929292 100%)',
          borderTop: '1px solid #FFFFFF',
          borderLeft: '1px solid #FFFFFF',
          borderRight: '1px solid #000000',
          borderBottom: '1px solid #000000',
          boxShadow: 'inset -1px -1px 0 #555555',
        }}
        aria-hidden="true"
      >
        <span
          className="inline-flex flex-col w-[8px] h-[7px]"
          style={{
            background: '#FFFFFF',
            border: '1px solid #000000',
          }}
        >
          <span className="block w-full h-[2px]" style={{ background: '#000000' }} />
        </span>
      </span>
    );
  }

  if (theme.id === 'openstep') {
    return (
      <span
        className="inline-flex items-center justify-center w-[15px] h-[14px] shrink-0"
        style={{
          background: '#FFFFFF',
          border: '1px solid #000000',
          boxShadow: '1px 1px 0 rgba(0, 0, 0, 0.45)',
        }}
        aria-hidden="true"
      >
        <span
          className="w-full h-full flex flex-col"
        >
          <span
            className="block w-full h-[3px]"
            style={{ background: 'linear-gradient(90deg, #1E7E8C 0%, #D8A820 100%)', borderBottom: '1px solid #000000' }}
          />
        </span>
      </span>
    );
  }

  // KDE 1.1.2 (KWM): Unboxed 3D shaded pushpin / sticky arrow icon directly on #C4C4C4 bar
  if (theme.id === 'kde1') {
    return (
      <span className="inline-flex items-center justify-center w-[18px] h-[18px] shrink-0" aria-hidden="true">
        <svg width="14" height="12" viewBox="0 0 14 12" fill="none" aria-hidden="true">
          <path d="M1 6H5M5 6L8 3V9L5 6Z" stroke="#505050" strokeWidth="1.2" strokeLinejoin="miter" />
          <path d="M1 5H5M8 3.5V8.5" stroke="#FFFFFF" strokeWidth="1" />
          <rect x="9" y="2" width="2" height="8" fill="#B8B8B8" stroke="#505050" strokeWidth="1" />
          <line x1="9" y1="2" x2="9" y2="10" stroke="#FFFFFF" strokeWidth="1" />
        </svg>
      </span>
    );
  }

  // Blackbox: Unboxed Shade glyph (top bar + downward chevron) on outer dark titlebar
  if (theme.id === 'blackbox') {
    return (
      <span className="inline-flex items-center justify-center w-[16px] h-[16px] shrink-0" aria-hidden="true">
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
          <path d="M1.5 2L5 5.5L8.5 2" stroke="#F0F4F8" strokeWidth="1.4" strokeLinecap="square" />
          <line x1="1.5" y1="7.5" x2="8.5" y2="7.5" stroke="#F0F4F8" strokeWidth="1.4" />
        </svg>
      </span>
    );
  }

  // Openbox 3: Unboxed XBM window/omnipresent indicator glyph
  if (theme.id === 'openbox') {
    return (
      <span className="inline-flex items-center justify-center w-[15px] h-[15px] shrink-0" aria-hidden="true">
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
          <rect x="1.5" y="1.5" width="7" height="7" stroke={theme.titlebarText} strokeWidth="1.2" />
          <rect x="4" y="4" width="2" height="2" fill={theme.titlebarText} />
        </svg>
      </span>
    );
  }

  // Windows 95/98 & Windows 2000: Classic 14x14 mini document/window program icon
  if (theme.id === 'win9x' || theme.id === 'win2k') {
    const accent = theme.id === 'win9x' ? '#008080' : '#3A6EA5';
    return (
      <span className="inline-flex items-center justify-center w-[14px] h-[14px] shrink-0" aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <rect x="1" y="2" width="12" height="10" fill="#FFFFFF" stroke="#000000" strokeWidth="1" />
          <rect x="2" y="3" width="10" height="2" fill={accent} />
          <line x1="3" y1="7" x2="10" y2="7" stroke="#808080" strokeWidth="1" />
          <line x1="3" y1="9" x2="8" y2="9" stroke="#808080" strokeWidth="1" />
        </svg>
      </span>
    );
  }

  return null;
}

function TitlebarRightGadgets({ theme }: { theme: OSTheme }) {
  // Mac OS 8.5 Platinum: Zoom box + WindowShade collapse box inside pinstripe cutout
  if (theme.id === 'macos85') {
    return (
      <div
        className="flex items-center gap-[3px] p-[2px] shrink-0"
        style={{ background: '#CCCCCC' }}
        aria-hidden="true"
      >
        {/* Zoom Box */}
        <span
          className="inline-flex items-start justify-start w-[13px] h-[13px] p-[1px]"
          style={{
            background: 'linear-gradient(135deg, #F6F6F6 0%, #B4B4B4 100%)',
            border: '1px solid #333333',
            boxShadow: 'inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #777777',
          }}
        >
          <span
            className="inline-block w-[6px] h-[6px]"
            style={{ border: '1px solid #222222', background: '#EEEEEE' }}
          />
        </span>
        {/* WindowShade Collapse Box */}
        <span
          className="inline-flex items-center justify-center w-[13px] h-[13px]"
          style={{
            background: 'linear-gradient(135deg, #F6F6F6 0%, #B4B4B4 100%)',
            border: '1px solid #333333',
            boxShadow: 'inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #777777',
          }}
        >
          <span
            className="inline-block w-[9px] h-[3px]"
            style={{ borderTop: '1px solid #222222', borderBottom: '1px solid #222222', background: '#FFFFFF' }}
          />
        </span>
      </div>
    );
  }

  // CDE / Motif: Pure sculpted 3D Motif geometric shapes (dot + hollow square)
  if (theme.id === 'cdemotif') {
    const motifBoxStyle: React.CSSProperties = {
      background: theme.windowBg,
      borderWidth: '2px',
      borderStyle: 'solid',
      borderColor: `${theme.borderLight} ${theme.borderDark} ${theme.borderDark} ${theme.borderLight}`,
    };
    const motifGlyphBorder = `${theme.borderLight} ${theme.borderDark} ${theme.borderDark} ${theme.borderLight}`;
    return (
      <div className="flex items-center gap-[2px] shrink-0" aria-hidden="true">
        {/* Minimize (small centered 3D dot) */}
        <span className="inline-flex items-center justify-center w-[18px] h-[18px]" style={motifBoxStyle}>
          <span
            className="inline-block w-[5px] h-[5px]"
            style={{
              background: theme.windowBg,
              borderWidth: '1px',
              borderStyle: 'solid',
              borderColor: motifGlyphBorder,
            }}
          />
        </span>
        {/* Maximize (large inner 3D square frame) */}
        <span className="inline-flex items-center justify-center w-[18px] h-[18px]" style={motifBoxStyle}>
          <span
            className="inline-block w-[10px] h-[10px]"
            style={{
              background: 'transparent',
              borderWidth: '2px',
              borderStyle: 'solid',
              borderColor: motifGlyphBorder,
            }}
          />
        </span>
      </div>
    );
  }

  // OS/2 Warp 4 (Merlin): Iconic mini-window titlebar gadgets with #004080 cap & crisp bold X
  if (theme.id === 'os2') {
    const warp4BtnStyle: React.CSSProperties = {
      background: 'linear-gradient(180deg, #DADADA 0%, #C8C8C8 100%)',
      color: '#111111',
      border: '1px solid #202020',
      boxShadow: 'inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #707070',
    };
    return (
      <div className="flex items-center gap-[2px] shrink-0" aria-hidden="true">
        {/* OS/2 Warp 4 Minimize / Hide */}
        <span className="inline-flex items-end justify-center pb-[2px] w-[15px] h-[15px]" style={warp4BtnStyle}>
          <span
            className="inline-block w-[5px] h-[4px]"
            style={{
              background: '#FFFFFF',
              border: '1px solid #202020',
              boxShadow: '0 1px 0 #707070',
            }}
          />
        </span>
        {/* OS/2 Warp 4 Maximize */}
        <span className="inline-flex items-center justify-center w-[15px] h-[15px]" style={warp4BtnStyle}>
          <span
            className="inline-flex flex-col w-[9px] h-[9px]"
            style={{
              background: '#FFFFFF',
              border: '1px solid #202020',
            }}
          >
            <span className="block w-full h-[2.5px]" style={{ background: '#004080' }} />
          </span>
        </span>
        {/* OS/2 Warp 4 Close */}
        <span className="inline-flex items-center justify-center w-[15px] h-[15px]" style={warp4BtnStyle}>
          <svg width="8" height="8" viewBox="0 0 9 9" fill="none" aria-hidden="true">
            <path d="M1.5 1.5L7.5 7.5M7.5 1.5L1.5 7.5" stroke="#111111" strokeWidth="1.9" strokeLinecap="square" />
          </svg>
        </span>
      </div>
    );
  }

  // Workplace OS: IBM / Taligent steel-slate geometric control buttons
  if (theme.id === 'workplace') {
    const wpBtnStyle: React.CSSProperties = {
      background: 'linear-gradient(180deg, #E8ECF0 0%, #D6DBE0 55%, #C6CCD4 100%)',
      color: '#121820',
      border: '1px solid #2F3A45',
      borderRadius: '1px',
      boxShadow: 'inset 1px 1px 0 #F4F7FA, inset -1px -1px 0 #7A8694',
    };
    return (
      <div className="flex items-center gap-[2px] shrink-0" aria-hidden="true">
        {/* Minimize (crisp centered square) */}
        <span className="inline-flex items-center justify-center w-[15px] h-[15px]" style={wpBtnStyle}>
          <span
            className="inline-block w-[5px] h-[5px]"
            style={{ border: '1.5px solid #1B344D', background: '#FFFFFF' }}
          />
        </span>
        {/* Maximize (mini-window frame with cobalt header) */}
        <span className="inline-flex items-center justify-center w-[15px] h-[15px]" style={wpBtnStyle}>
          <span
            className="inline-flex flex-col w-[9px] h-[8px]"
            style={{
              background: '#FFFFFF',
              border: '1px solid #1B344D',
            }}
          >
            <span className="block w-full h-[2px]" style={{ background: '#2B4C6F' }} />
          </span>
        </span>
        {/* Close (crisp SVG X) */}
        <span className="inline-flex items-center justify-center w-[15px] h-[15px]" style={wpBtnStyle}>
          <svg width="8" height="8" viewBox="0 0 9 9" fill="none" aria-hidden="true">
            <path d="M1.5 1.5L7.5 7.5M7.5 1.5L1.5 7.5" stroke="#121820" strokeWidth="1.75" strokeLinecap="square" />
          </svg>
        </span>
      </div>
    );
  }

  // RISC OS 3 / 4: Acorn Wimp 3D slab Iconise & Toggle-Size gadgets
  if (theme.id === 'riscos') {
    const wimpSlabStyle: React.CSSProperties = {
      background: 'linear-gradient(180deg, #DADAD4 0%, #C6C6BE 100%)',
      border: '1px solid #000000',
      boxShadow: 'inset 1.5px 1.5px 0 #F8F8F4, inset -1.5px -1.5px 0 #666660',
    };
    return (
      <div className="flex items-center gap-[2px] shrink-0" aria-hidden="true">
        {/* Iconise (RISC OS 4) */}
        <span className="inline-flex items-center justify-center w-[15px] h-[15px]" style={wimpSlabStyle}>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
            <rect x="1.5" y="2" width="7" height="1.8" fill="#111111" />
            <rect x="3" y="5" width="4" height="3" fill="#FFFFFF" stroke="#111111" strokeWidth="1" />
          </svg>
        </span>
        {/* Toggle Size (RISC OS 3/4 outer frame + inner lower-left box) */}
        <span className="inline-flex items-center justify-center w-[15px] h-[15px]" style={wimpSlabStyle}>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
            <rect x="1.5" y="1.5" width="7" height="7" fill="none" stroke="#111111" strokeWidth="1.2" />
            <rect x="1.5" y="5" width="3.5" height="3.5" fill="#FFFFFF" stroke="#111111" strokeWidth="1" />
          </svg>
        </span>
      </div>
    );
  }

  // JavaOS / Swing Metal: Circular glossy Metal control buttons
  if (theme.id === 'javaos') {
    const metalBtnStyle: React.CSSProperties = {
      background: 'linear-gradient(180deg, #FFFFFF 0%, #DFDFF0 48%, #A8A8D0 100%)',
      color: '#222244',
      border: '1px solid #666699',
      borderRadius: '9999px',
      boxShadow: 'inset 1px 1px 0 #FFFFFF',
    };
    return (
      <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
        {['–', '□', '×'].map((glyph) => (
          <span
            key={glyph}
            className="inline-flex items-center justify-center w-[18px] h-[18px] text-[11px] font-bold leading-none select-none"
            style={metalBtnStyle}
          >
            {glyph}
          </span>
        ))}
      </div>
    );
  }

  // OSF/Motif (mwm): CadetBlue (#5F9EA0) 3D beveled Minimize dot & Maximize frame
  if (theme.id === 'motif') {
    const mwmBoxStyle: React.CSSProperties = {
      background: '#5F9EA0',
      borderWidth: '2px',
      borderStyle: 'solid',
      borderColor: '#A6D2D4 #2F4F50 #2F4F50 #A6D2D4',
    };
    const mwmGlyphBorder = '#A6D2D4 #2F4F50 #2F4F50 #A6D2D4';
    return (
      <div className="flex items-center gap-[2px] shrink-0" aria-hidden="true">
        <span className="inline-flex items-center justify-center w-[18px] h-[18px]" style={mwmBoxStyle}>
          <span
            className="inline-block w-[5px] h-[5px]"
            style={{
              background: '#5F9EA0',
              borderWidth: '1px',
              borderStyle: 'solid',
              borderColor: mwmGlyphBorder,
            }}
          />
        </span>
        <span className="inline-flex items-center justify-center w-[18px] h-[18px]" style={mwmBoxStyle}>
          <span
            className="inline-block w-[10px] h-[10px]"
            style={{
              background: 'transparent',
              borderWidth: '2px',
              borderStyle: 'solid',
              borderColor: mwmGlyphBorder,
            }}
          />
        </span>
      </div>
    );
  }

  // FVWM2 (Phosphor Green): Neon #00DD66 MWMDecor Minimize dot & Maximize frame
  if (theme.id === 'fvwm') {
    const fvwmBoxStyle: React.CSSProperties = {
      background: '#00DD66',
      borderWidth: '2px',
      borderStyle: 'solid',
      borderColor: '#68FFA8 #007032 #007032 #68FFA8',
    };
    const fvwmGlyphBorder = '#68FFA8 #007032 #007032 #68FFA8';
    return (
      <div className="flex items-center gap-[2px] shrink-0" aria-hidden="true">
        <span className="inline-flex items-center justify-center w-[18px] h-[18px]" style={fvwmBoxStyle}>
          <span
            className="inline-block w-[5px] h-[5px]"
            style={{
              background: '#00DD66',
              borderWidth: '1px',
              borderStyle: 'solid',
              borderColor: fvwmGlyphBorder,
            }}
          />
        </span>
        <span className="inline-flex items-center justify-center w-[18px] h-[18px]" style={fvwmBoxStyle}>
          <span
            className="inline-block w-[10px] h-[10px]"
            style={{
              background: 'transparent',
              borderWidth: '2px',
              borderStyle: 'solid',
              borderColor: fvwmGlyphBorder,
            }}
          />
        </span>
      </div>
    );
  }

  // Atari TOS (GEM): Right-side Fuller (full-screen expand arrow/frame) box
  if (theme.id === 'ataritos') {
    return (
      <div className="flex items-center shrink-0" aria-hidden="true">
        <span
          className="inline-flex items-center justify-center w-[16px] h-[15px]"
          style={{
            background: '#FFFFFF',
            border: '1px solid #000000',
            boxShadow: 'inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #B0B8B0',
          }}
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
            <rect x="1.5" y="1.5" width="7" height="7" stroke="#000000" strokeWidth="1" fill="#E4E7E4" />
            <path d="M3 7L7 3M4.5 3H7V5.5" stroke="#000000" strokeWidth="1.2" strokeLinecap="square" />
          </svg>
        </span>
      </div>
    );
  }

  // MIT X11 TWM: Right-side 2x2 resize grid button
  if (theme.id === 'twm') {
    return (
      <div className="flex items-center shrink-0" aria-hidden="true">
        <span
          className="inline-grid grid-cols-2 grid-rows-2 w-[14px] h-[14px]"
          style={{ background: '#D8DEDB', border: '1px solid #000000' }}
        >
          <span className="border-r border-b border-black" />
          <span className="border-b border-black" />
          <span className="border-r border-black" />
          <span />
        </span>
      </div>
    );
  }

  // Windows 3.11: Minimize (▼) and Maximize (▲)
  if (theme.id === 'win31') {
    const win31BtnStyle: React.CSSProperties = {
      background: '#C0C0C0',
      border: '1px solid #000000',
      boxShadow: 'inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #808080',
    };
    return (
      <div className="flex items-center shrink-0" aria-hidden="true">
        <span
          className="inline-flex items-center justify-center w-[18px] h-[18px]"
          style={win31BtnStyle}
        >
          <span
            className="inline-block w-0 h-0"
            style={{
              borderLeft: '4px solid transparent',
              borderRight: '4px solid transparent',
              borderTop: '5.5px solid #000000',
            }}
          />
        </span>
        <span
          className="inline-flex items-center justify-center w-[18px] h-[18px] -ml-[1px]"
          style={win31BtnStyle}
        >
          <span
            className="inline-block w-0 h-0"
            style={{
              borderLeft: '4px solid transparent',
              borderRight: '4px solid transparent',
              borderBottom: '5.5px solid #000000',
            }}
          />
        </span>
      </div>
    );
  }

  if (theme.id === 'beos') {
    return (
      <div className="flex items-center shrink-0" aria-hidden="true">
        {/* BeOS R5 Zoom gadget (two overlapping yellow beveled rectangles) */}
        <span
          className="relative inline-block w-[15px] h-[15px]"
          style={{
            background: 'linear-gradient(135deg, #FFE666 0%, #FFCC00 58%, #D9A600 100%)',
            border: '1px solid #594400',
            boxShadow: 'inset 1px 1px 0 #FFF8B8, inset -1px -1px 0 #9E7800',
          }}
        >
          <span
            className="absolute bottom-[2px] right-[2px] w-[7px] h-[7px]"
            style={{
              background: '#FFCC00',
              border: '1px solid #594400',
              boxShadow: 'inset 1px 1px 0 #FFF8B8',
            }}
          />
          <span
            className="absolute top-[2px] left-[2px] w-[5px] h-[5px]"
            style={{
              background: '#FFE875',
              border: '1px solid #594400',
              boxShadow: 'inset 1px 1px 0 #FFFFFF',
            }}
          />
        </span>
      </div>
    );
  }

  // AmigaOS 3.9 Intuition: Zoom gadget + Depth gadget
  if (theme.id === 'amigaos39') {
    const amigaBtnStyle: React.CSSProperties = {
      background: '#B2B2B2',
      border: '1px solid #000000',
      boxShadow: 'inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #555555',
    };
    return (
      <div className="flex items-center gap-[2px] shrink-0" aria-hidden="true">
        <span className="relative inline-block w-[15px] h-[15px]" style={amigaBtnStyle}>
          <span
            className="absolute inset-[2.5px]"
            style={{ border: '1px solid #000000', background: 'transparent' }}
          />
          <span
            className="absolute top-[2.5px] left-[2.5px] w-[4px] h-[4px]"
            style={{ background: '#FFFFFF', borderRight: '1px solid #000000', borderBottom: '1px solid #000000' }}
          />
        </span>
        <span className="relative inline-block w-[15px] h-[15px]" style={amigaBtnStyle}>
          <span
            className="absolute top-[2.5px] left-[2.5px] w-[6px] h-[5px]"
            style={{ background: '#555555', border: '1px solid #000000' }}
          />
          <span
            className="absolute bottom-[2.5px] right-[2.5px] w-[6px] h-[5px]"
            style={{ background: '#FFFFFF', border: '1px solid #000000' }}
          />
        </span>
      </div>
    );
  }

  // Window Maker (WINGs): OPENSTEP-beveled right-side Close button with crisp X glyph
  if (theme.id === 'windowmaker') {
    return (
      <div className="flex items-center shrink-0" aria-hidden="true">
        <span
          className="inline-flex items-center justify-center w-[15px] h-[15px]"
          style={{
            background: 'linear-gradient(180deg, #C6C4C8 0%, #AEAAAE 60%, #9A969C 100%)',
            borderTop: '1px solid #F4F4F6',
            borderLeft: '1px solid #F4F4F6',
            borderRight: '1px solid #000000',
            borderBottom: '1px solid #000000',
            boxShadow: 'inset -1px -1px 0 #5A5A60',
          }}
        >
          <svg width="8" height="8" viewBox="0 0 9 9" fill="none" aria-hidden="true">
            <path d="M1.5 1.5L7.5 7.5M7.5 1.5L1.5 7.5" stroke="#111111" strokeWidth="1.75" strokeLinecap="square" />
          </svg>
        </span>
      </div>
    );
  }

  // Red Hat Bluecurve (Metacity): Rounded blue-beveled buttons with crisp white engraved glyphs
  if (theme.id === 'bluecurve') {
    const bcBtnStyle: React.CSSProperties = {
      background: 'linear-gradient(180deg, #7AA2DA 0%, #446BA6 55%, #315387 100%)',
      border: '1px solid #1E375B',
      borderRadius: '2px',
      boxShadow: 'inset 1px 1px 0 rgba(255, 255, 255, 0.45)',
    };
    return (
      <div className="flex items-center gap-[3px] shrink-0" aria-hidden="true">
        <span className="inline-flex items-end justify-center pb-[3px] w-[15px] h-[15px]" style={bcBtnStyle}>
          <span
            className="inline-block w-[7px] h-[2px]"
            style={{ background: '#FFFFFF', boxShadow: '0 1px 0 #1A3154' }}
          />
        </span>
        <span className="inline-flex items-center justify-center w-[15px] h-[15px]" style={bcBtnStyle}>
          <span
            className="inline-block w-[8px] h-[8px]"
            style={{
              border: '1px solid #FFFFFF',
              borderTopWidth: '2px',
              boxShadow: '0 1px 0 #1A3154',
            }}
          />
        </span>
        <span className="inline-flex items-center justify-center w-[15px] h-[15px]" style={bcBtnStyle}>
          <svg
            width="8"
            height="8"
            viewBox="0 0 9 9"
            fill="none"
            style={{ filter: 'drop-shadow(0 1px 0 #1A3154)' }}
            aria-hidden="true"
          >
            <path d="M1.5 1.5L7.5 7.5M7.5 1.5L1.5 7.5" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="square" />
          </svg>
        </span>
      </div>
    );
  }

  // NeXTSTEP 3.3: Monochrome OPENSTEP-beveled Maximize & Close square buttons
  if (theme.id === 'nextstep') {
    const nsBtnStyle: React.CSSProperties = {
      background: 'linear-gradient(180deg, #C8C8C8 0%, #AAAAAA 60%, #929292 100%)',
      borderTop: '1px solid #FFFFFF',
      borderLeft: '1px solid #FFFFFF',
      borderRight: '1px solid #000000',
      borderBottom: '1px solid #000000',
      boxShadow: 'inset -1px -1px 0 #555555',
    };
    return (
      <div className="flex items-center gap-[2px] shrink-0" aria-hidden="true">
        <span className="inline-flex items-center justify-center w-[15px] h-[15px]" style={nsBtnStyle}>
          <span
            className="inline-block w-[8px] h-[8px]"
            style={{ border: '1.5px solid #000000' }}
          />
        </span>
        <span className="inline-flex items-center justify-center w-[15px] h-[15px]" style={nsBtnStyle}>
          <svg width="8" height="8" viewBox="0 0 9 9" fill="none" aria-hidden="true">
            <path d="M1.5 1.5L7.5 7.5M7.5 1.5L1.5 7.5" stroke="#000000" strokeWidth="1.8" strokeLinecap="square" />
          </svg>
        </span>
      </div>
    );
  }

  // OPENSTEP 4.x: Shaded indigo-slate right-side Maximize & Close square buttons
  if (theme.id === 'openstep') {
    const osBtnStyle: React.CSSProperties = {
      background: 'linear-gradient(180deg, #8688B6 0%, #56588A 100%)',
      border: '1px solid #000000',
      boxShadow: 'inset 1px 1px 0 #C4C6EA, inset -1px -1px 0 #26284C',
    };
    return (
      <div className="flex items-center gap-[2px] shrink-0" aria-hidden="true">
        {/* OPENSTEP Maximize */}
        <span className="inline-flex items-center justify-center w-[15px] h-[15px]" style={osBtnStyle}>
          <span
            className="inline-block w-[8px] h-[8px]"
            style={{ border: '1.5px solid #FFFFFF' }}
          />
        </span>
        {/* OPENSTEP Close */}
        <span className="inline-flex items-center justify-center w-[15px] h-[15px]" style={osBtnStyle}>
          <svg width="8" height="8" viewBox="0 0 9 9" fill="none" aria-hidden="true">
            <path d="M1.5 1.5L7.5 7.5M7.5 1.5L1.5 7.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="square" />
          </svg>
        </span>
      </div>
    );
  }

  // KDE 1.1.2 (KWM): Flat unboxed 3D engraved dot (minimize), 3D square (maximize), and 3D X (close)
  if (theme.id === 'kde1') {
    return (
      <div className="flex items-center gap-[4px] pl-1 shrink-0" aria-hidden="true">
        <span className="inline-flex items-center justify-center w-[13px] h-[14px]">
          <span
            className="inline-block w-[4px] h-[4px]"
            style={{
              background: '#C4C4C4',
              borderTop: '1px solid #505050',
              borderLeft: '1px solid #505050',
              borderRight: '1px solid #FFFFFF',
              borderBottom: '1px solid #FFFFFF',
            }}
          />
        </span>
        <span className="inline-flex items-center justify-center w-[13px] h-[14px]">
          <span
            className="inline-block w-[9px] h-[9px]"
            style={{
              background: 'transparent',
              borderTop: '1px solid #505050',
              borderLeft: '1px solid #505050',
              borderRight: '1px solid #FFFFFF',
              borderBottom: '1px solid #FFFFFF',
              boxShadow: 'inset 1px 1px 0 #FFFFFF, inset -1px -1px 0 #505050',
            }}
          />
        </span>
        <span className="inline-flex items-center justify-center w-[13px] h-[14px]">
          <svg width="10" height="10" viewBox="0 0 11 11" fill="none" aria-hidden="true">
            <path d="M2.5 2.5L9.5 9.5M9.5 2.5L2.5 9.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="square" />
            <path d="M1.5 1.5L8.5 8.5M8.5 1.5L1.5 8.5" stroke="#383838" strokeWidth="1.5" strokeLinecap="square" />
          </svg>
        </span>
      </div>
    );
  }

  // Blackbox: Unboxed crisp hollow Maximize square & bold Close X sitting on outer dark bar
  if (theme.id === 'blackbox') {
    return (
      <div className="flex items-center gap-[5px] pl-1 pr-0.5 shrink-0" aria-hidden="true">
        <span className="inline-flex items-center justify-center w-[13px] h-[14px]">
          <span
            className="inline-block w-[8px] h-[8px]"
            style={{ border: `1.5px solid ${theme.titlebarText}` }}
          />
        </span>
        <span className="inline-flex items-center justify-center w-[13px] h-[14px]">
          <svg width="8" height="8" viewBox="0 0 9 9" fill="none" aria-hidden="true">
            <path d="M1.5 1.5L7.5 7.5M7.5 1.5L1.5 7.5" stroke={theme.titlebarText} strokeWidth="1.75" strokeLinecap="square" />
          </svg>
        </span>
      </div>
    );
  }

  // Openbox 3: Unboxed crisp XBM bitmap glyphs (Iconify, Maximize, Close)
  if (theme.id === 'openbox') {
    return (
      <div className="flex items-center gap-[5px] pl-1 pr-0.5 shrink-0" aria-hidden="true">
        {/* Iconify */}
        <span className="inline-flex items-end justify-center pb-[3px] w-[13px] h-[14px]">
          <span className="inline-block w-[8px] h-[2px]" style={{ background: theme.titlebarText }} />
        </span>
        {/* Maximize (box with 2px top bar) */}
        <span className="inline-flex items-center justify-center w-[13px] h-[14px]">
          <span
            className="inline-block w-[9px] h-[8px]"
            style={{
              border: `1px solid ${theme.titlebarText}`,
              borderTopWidth: '2.5px',
            }}
          />
        </span>
        {/* Close */}
        <span className="inline-flex items-center justify-center w-[13px] h-[14px]">
          <svg width="8" height="8" viewBox="0 0 9 9" fill="none" aria-hidden="true">
            <path d="M1.5 1.5L7.5 7.5M7.5 1.5L1.5 7.5" stroke={theme.titlebarText} strokeWidth="1.6" strokeLinecap="square" />
          </svg>
        </span>
      </div>
    );
  }

  // Windows 95/98 & Windows 2000: Authentic 16x14 Marlett caption buttons ([_][□]  [×])
  if (theme.id === 'win9x' || theme.id === 'win2k') {
    const isWin2k = theme.id === 'win2k';
    const winCaptionBtnStyle: React.CSSProperties = {
      background: isWin2k ? '#D4D0C8' : '#C0C0C0',
      borderTop: '1px solid #FFFFFF',
      borderLeft: '1px solid #FFFFFF',
      borderRight: `1px solid ${isWin2k ? '#404040' : '#000000'}`,
      borderBottom: `1px solid ${isWin2k ? '#404040' : '#000000'}`,
      boxShadow: `inset 1px 1px 0 ${isWin2k ? '#ECE9E2' : '#DFDFDF'}, inset -1px -1px 0 #808080`,
    };
    return (
      <div className="flex items-center shrink-0" aria-hidden="true">
        {/* Minimize */}
        <span className="inline-flex items-end justify-start pl-[3px] pb-[3px] w-[16px] h-[14px]" style={winCaptionBtnStyle}>
          <span className="inline-block w-[6px] h-[2px]" style={{ background: '#000000' }} />
        </span>
        {/* Maximize (touches Minimize edge-to-edge in Win9x/2k) */}
        <span className="inline-flex items-center justify-center w-[16px] h-[14px]" style={winCaptionBtnStyle}>
          <span
            className="inline-block w-[9px] h-[8px]"
            style={{
              border: '1px solid #000000',
              borderTopWidth: '2px',
            }}
          />
        </span>
        {/* Close (2px gap before Close) */}
        <span className="inline-flex items-center justify-center w-[16px] h-[14px] ml-[2px]" style={winCaptionBtnStyle}>
          <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
            <path d="M1 1L7 7M7 1L1 7" stroke="#000000" strokeWidth="1.5" strokeLinecap="square" />
          </svg>
        </span>
      </div>
    );
  }

  // Default classic 3-button right cluster (_, [], X) styled with current OS bevels
  return (
    <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
      {['_', '□', '×'].map((glyph) => (
        <span
          key={glyph}
          className="inline-flex items-center justify-center w-[14px] h-[14px] text-[9px] font-bold leading-none select-none"
          style={{
            background: theme.windowBg,
            color: theme.textColor,
            border: `1px solid ${theme.borderOuter}`,
            boxShadow: `inset 1px 1px 0 ${theme.borderLight}, inset -1px -1px 0 ${theme.borderDark}`,
          }}
        >
          {glyph}
        </span>
      ))}
    </div>
  );
}

function InfoboxTitlebarHeader({ theme, title }: { theme: OSTheme; title: string }) {
  const titlePlateStyle: React.CSSProperties | undefined =
    theme.titlebarStyle === 'gem-stripe'
      ? {
          background: '#FFFFFF',
          color: theme.titlebarText,
          padding: '0 8px',
          borderLeft: '1px solid #000000',
          borderRight: '1px solid #000000',
        }
      : theme.titlebarStyle === 'mac-pinstripe' || theme.titlebarStyle === 'twm-bars'
      ? {
          background: theme.titlebarBg,
          color: theme.titlebarText,
          padding: '0 6px',
        }
      : undefined;

  return (
    <tr>
      <th colSpan={2} className="infobox-above retrowikios-has-gadgets">
        <div className="flex items-center justify-between gap-2 min-w-0">
          <div className="flex items-center shrink-0">
            <TitlebarLeftGadget theme={theme} />
          </div>
          <span className="truncate font-bold text-center flex-1" style={titlePlateStyle}>
            {title}
          </span>
          <TitlebarRightGadgets theme={theme} />
        </div>
      </th>
    </tr>
  );
}

export const WikipediaPreview: React.FC<WikipediaPreviewProps> = ({
  theme,
  options,
  sampleArticle,
  onSelectArticle,
  onChangeSkinTarget,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'read' | 'edit' | 'history'>('read');
  const [activeTocId, setActiveTocId] = useState<string>('top');
  const [previewSkin, setPreviewSkin] = useState<'vector-2022' | 'minerva-neue'>(
    options.skinTarget === 'minerva-neue' ? 'minerva-neue' : 'vector-2022'
  );
  const [minervaMenuOpen, setMinervaMenuOpen] = useState(false);
  const [minervaWatched, setMinervaWatched] = useState(false);
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});

  const activeSkin: 'vector-2022' | 'minerva-neue' =
    options.skinTarget === 'both' ? previewSkin : options.skinTarget;

  const previewCSS = useMemo(
    () =>
      generatePreviewCSS(theme, {
        ...options,
        skinTarget: options.skinTarget === 'both' ? 'both' : activeSkin,
      }),
    [theme, options, activeSkin]
  );
  const article = SAMPLE_ARTICLES[sampleArticle];

  const toggleSection = (id: string) => {
    setCollapsedSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchTerm.trim().toLowerCase();
    if (!q) return;
    if (q.includes('be') || q.includes('haiku')) onSelectArticle('beos');
    else if (q.includes('x11') || q.includes('unix') || q.includes('wm')) onSelectArticle('x11');
    else if (q.includes('gui') || q.includes('win') || q.includes('mac')) onSelectArticle('gui');
  };

  return (
    <div className="flex flex-col h-full">
      {/* Live injected CSS identical to exported Stylus styles */}
      <style>{previewCSS}</style>

      {/* Preview Sub-Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-white border-b border-slate-200 text-xs">
        <div className="flex items-center gap-2 text-slate-600">
          <span className="font-medium text-slate-900">{theme.name}</span>
          <span aria-hidden="true">·</span>
          <span>{theme.year}</span>
          <span aria-hidden="true">·</span>
          <span>{theme.toolkit}</span>
          <span aria-hidden="true">·</span>
          <span className="text-slate-500 hidden xl:inline">{theme.signatureNote}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-md" role="group" aria-label="Preview Wikipedia skin">
            {(
              [
                { id: 'vector-2022', label: 'Vector 2022' },
                { id: 'minerva-neue', label: 'MinervaNeue' },
              ] as const
            ).map((skin) => (
              <button
                key={skin.id}
                type="button"
                onClick={() => {
                  setPreviewSkin(skin.id);
                  if (options.skinTarget !== 'both' && options.skinTarget !== skin.id) {
                    onChangeSkinTarget?.(skin.id);
                  }
                }}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeSkin === skin.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {skin.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-md">
            {(
              [
                { id: 'beos', label: 'BeOS' },
                { id: 'gui', label: 'GUI History' },
                { id: 'x11', label: 'X Window System' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectArticle(item.id);
                  setActiveTocId('top');
                  setActiveTab('read');
                }}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  sampleArticle === item.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live Simulated Wikipedia Viewport */}
      <div
        className="wiki-preview-scope relative flex-1 overflow-y-auto studio-scroll p-2 sm:p-4"
        style={{ minHeight: '560px' }}
      >
        {activeSkin === 'minerva-neue' ? (
          <div className="skin-minerva">
            <div id="mw-mf-viewport" className="relative">
              <div id="mw-mf-page-center" className="relative">
                {/* Optional Slide-out Navigation Drawer */}
                {minervaMenuOpen && (
                  <nav
                    id="mw-mf-page-left"
                    className="navigation-drawer mb-2 p-2 text-xs"
                    aria-label="Minerva navigation menu"
                  >
                    <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b" style={{ borderColor: theme.borderDark }}>
                      <span className="font-bold">Main Menu</span>
                      <button
                        type="button"
                        onClick={() => setMinervaMenuOpen(false)}
                        className="cdx-button px-1.5 py-0.5 text-[10px] font-bold"
                      >
                        ×
                      </button>
                    </div>
                    <ul className="space-y-1">
                      {['Home', 'Random', 'Nearby', 'Log in', 'Settings'].map((navLabel) => (
                        <li key={navLabel}>
                          <a
                            href={`#minerva-${navLabel.toLowerCase()}`}
                            onClick={(e) => {
                              e.preventDefault();
                              setMinervaMenuOpen(false);
                            }}
                            className="toggle-list-item__anchor block px-2 py-1"
                          >
                            {navLabel}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                )}

                {/* MinervaNeue Mobile Header */}
                <header className="header-container header-chrome">
                  <div className="minerva-header flex flex-wrap items-center justify-between gap-2 px-2.5 py-2">
                    <div className="flex items-center gap-2.5">
                      <button
                        id="mw-mf-main-menu-button"
                        type="button"
                        onClick={() => setMinervaMenuOpen((v) => !v)}
                        className="cdx-button px-2 py-1 text-xs font-bold"
                        aria-label="Open main menu"
                      >
                        ☰
                      </button>
                      <div className="branding-box leading-tight">
                        <span className="mw-logo-wordmark font-bold text-sm tracking-tight" style={{ fontFamily: 'var(--os-ui-font)' }}>
                          WIKIPEDIA
                        </span>
                      </div>
                    </div>

                    <form onSubmit={handleSearchSubmit} className="minerva-search-form flex items-center gap-1.5">
                      <input
                        type="search"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search Wikipedia..."
                        aria-label="Search Wikipedia MinervaNeue preview"
                        className="vector-search-box-input px-2 py-1 text-xs w-36 sm:w-56 outline-none"
                      />
                      <button type="submit" className="cdx-button px-2.5 py-1 text-xs font-semibold">
                        Search
                      </button>
                    </form>
                  </div>
                </header>

                {/* MinervaNeue Article Body */}
                <main id="content" className="mw-body">
                  <div className="pre-content heading-holder">
                    <div className="page-heading">
                      <div className="minerva-titlebar">
                        <div className="flex items-center gap-2 min-w-0 flex-1">
                          <TitlebarLeftGadget theme={theme} />
                          <h1 id="firstHeading" className="mw-first-heading truncate">
                            {article.title}
                          </h1>
                        </div>
                        <TitlebarRightGadgets theme={theme} />
                      </div>
                      <div className="tagline">{article.subtitle}</div>
                    </div>

                    <div className="minerva__tab-container">
                      <a
                        href="#minerva-article"
                        onClick={(e) => e.preventDefault()}
                        className="minerva__tab selected"
                      >
                        Article
                      </a>
                      <a
                        href="#minerva-talk"
                        onClick={(e) => e.preventDefault()}
                        className="minerva__tab"
                      >
                        Talk
                      </a>
                    </div>

                    <nav id="page-actions" className="page-actions-menu" aria-label="Page actions">
                      <ul className="page-actions-menu__list">
                        <li>
                          <button
                            type="button"
                            onClick={() => setActiveTab('read')}
                            className={activeTab === 'read' ? 'font-bold' : undefined}
                          >
                            Read
                          </button>
                        </li>
                        <li>
                          <button
                            type="button"
                            onClick={() => setActiveTab('edit')}
                            className={activeTab === 'edit' ? 'font-bold' : undefined}
                          >
                            Edit
                          </button>
                        </li>
                        <li>
                          <button
                            type="button"
                            onClick={() => setActiveTab('history')}
                            className={activeTab === 'history' ? 'font-bold' : undefined}
                          >
                            History
                          </button>
                        </li>
                        <li>
                          <button
                            type="button"
                            onClick={() => setMinervaWatched((w) => !w)}
                          >
                            {minervaWatched ? '★ Watched' : '☆ Watch'}
                          </button>
                        </li>
                      </ul>
                    </nav>
                  </div>

                  {activeTab === 'edit' ? (
                    <div className="space-y-3 py-2">
                      <div className="text-xs font-semibold" style={{ color: 'var(--os-text-muted)' }}>
                        Editing {article.title} (MinervaNeue source editor)
                      </div>
                      <pre className="p-3 text-xs overflow-x-auto leading-relaxed">
{`{{Infobox OS
| name = ${article.infoboxTitle}
| developer = ${article.infoboxRows[0]?.value ?? ''}
}}
'''${article.title}''' — ${article.lead}`}
                      </pre>
                      <button
                        type="button"
                        onClick={() => setActiveTab('read')}
                        className="cdx-button px-3 py-1.5 text-xs font-semibold"
                      >
                        Return to Read View
                      </button>
                    </div>
                  ) : activeTab === 'history' ? (
                    <div className="space-y-3 py-2">
                      <div className="text-xs font-semibold" style={{ color: 'var(--os-text-muted)' }}>
                        Revision history of &ldquo;{article.title}&rdquo;
                      </div>
                      <table className="wikitable w-full text-left">
                        <thead>
                          <tr>
                            <th>Timestamp</th>
                            <th>Contributor</th>
                            <th>Bytes</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="tabular-nums">2026-11-18 14:22</td>
                            <td>RetroArchivist</td>
                            <td className="tabular-nums">42,810</td>
                          </tr>
                          <tr>
                            <td className="tabular-nums">2026-09-04 09:15</td>
                            <td>SysOp_1997</td>
                            <td className="tabular-nums">42,490</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div id="bodyContent" className="content">
                      <div id="mw-content-text" className="mw-parser-output">
                        <div className="hatnote px-3 py-1.5 mb-3 text-xs italic">
                          {article.hatnote}
                        </div>

                        <p className="mb-3">{article.lead}</p>

                        <table className="infobox md:float-right md:ml-5 mb-4 w-full md:w-64">
                          <tbody>
                            <InfoboxTitlebarHeader theme={theme} title={article.infoboxTitle} />
                            {article.infoboxRows.map((row) => (
                              <tr key={row.label}>
                                <th className="text-left align-top font-semibold w-28">
                                  {row.label}
                                </th>
                                <td className="align-top">{row.value}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>

                        <blockquote>{article.quote}</blockquote>

                        {article.sections.map((section) => {
                          const isCollapsed = !!collapsedSections[section.id];
                          return (
                            <section key={section.id} className="mb-4">
                              <h2
                                className="section-heading"
                                onClick={() => toggleSection(section.id)}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    toggleSection(section.id);
                                  }
                                }}
                                aria-expanded={!isCollapsed}
                              >
                                <span className="text-xs opacity-80" aria-hidden="true">
                                  {isCollapsed ? '▸' : '▾'}
                                </span>
                                <span>{section.heading}</span>
                              </h2>
                              {!isCollapsed && (
                                <div className="collapsible-block">
                                  {section.paragraphs.map((p, idx) => (
                                    <p key={idx} className="my-3">
                                      {p}
                                    </p>
                                  ))}
                                  {section.codeSnippet && (
                                    <pre className="p-3 my-3 text-xs overflow-x-auto">
                                      <code>{section.codeSnippet}</code>
                                    </pre>
                                  )}
                                  {section.table && (
                                    <div className="overflow-x-auto my-3">
                                      <table className="wikitable w-full border-collapse">
                                        <thead>
                                          <tr>
                                            {section.table.headers.map((h) => (
                                              <th key={h} className="text-left">
                                                {h}
                                              </th>
                                            ))}
                                          </tr>
                                        </thead>
                                        <tbody>
                                          {section.table.rows.map((row, rIdx) => (
                                            <tr key={rIdx}>
                                              {row.map((cell, cIdx) => (
                                                <td
                                                  key={cIdx}
                                                  className={cIdx === 1 ? 'tabular-nums' : undefined}
                                                >
                                                  {cell}
                                                </td>
                                              ))}
                                            </tr>
                                          ))}
                                        </tbody>
                                      </table>
                                    </div>
                                  )}
                                </div>
                              )}
                            </section>
                          );
                        })}

                        <div className="clear-both" />

                        <div id="catlinks" className="catlinks px-3 py-2 mt-4 text-xs">
                          <span className="font-semibold mr-2">Categories:</span>
                          {article.categories.map((cat, idx) => (
                            <React.Fragment key={cat}>
                              <a href={`#cat-${idx}`} onClick={(e) => e.preventDefault()}>
                                {cat}
                              </a>
                              {idx < article.categories.length - 1 && (
                                <span className="mx-1.5" aria-hidden="true">
                                  |
                                </span>
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </main>

                <footer className="mw-footer minerva-footer text-[11px] flex flex-wrap items-center justify-between gap-2">
                  <span>Wikipedia · MinervaNeue mobile skin</span>
                  <span>RetroWikiOS ({theme.shortName})</span>
                </footer>
              </div>
            </div>
          </div>
        ) : (
        <div className="mw-page-container">
          {/* Vector 2022 Top Header */}
          <header className="mw-header flex flex-wrap items-center justify-between gap-3 px-3 py-2 mb-2">
            <div className="flex items-center gap-3">
              <div
                className="w-7 h-7 flex items-center justify-center font-serif font-bold text-sm select-none"
                style={{
                  background: theme.surfaceBg,
                  color: theme.headingColor,
                  border: `1px solid ${theme.borderOuter}`,
                  boxShadow: `inset 1px 1px 0 ${theme.borderLight}, inset -1px -1px 0 ${theme.borderDark}`,
                }}
              >
                W
              </div>
              <div className="leading-tight">
                <div className="font-bold text-sm" style={{ fontFamily: 'var(--os-ui-font)' }}>
                  WIKIPEDIA
                </div>
                <div className="text-[11px]" style={{ color: 'var(--os-text-muted)' }}>
                  The Free Encyclopedia
                </div>
              </div>
            </div>

            <form onSubmit={handleSearchSubmit} className="flex items-center gap-1.5">
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search Wikipedia (try BeOS, X11, GUI)..."
                aria-label="Search Wikipedia preview"
                className="vector-search-box-input px-2.5 py-1 text-xs w-52 sm:w-64 outline-none"
              />
              <button type="submit" className="cdx-button px-3 py-1 text-xs font-semibold">
                Search
              </button>
            </form>

            <div className="hidden xl:flex items-center gap-3 text-xs" style={{ fontFamily: 'var(--os-ui-font)' }}>
              <a href="#preview-donate" onClick={(e) => e.preventDefault()}>
                Donate
              </a>
              <a href="#preview-create" onClick={(e) => e.preventDefault()}>
                Create account
              </a>
              <a href="#preview-login" onClick={(e) => e.preventDefault()}>
                Log in
              </a>
            </div>
          </header>

          {/* Main Grid: Left TOC / Navigation + Article Window */}
          <div className="grid grid-cols-1 lg:grid-cols-[210px_1fr] gap-3 items-start">
            {/* Left Sidebar */}
            <aside className="vector-column-start space-y-3 text-xs">
              <nav className="vector-toc" aria-label="Contents">
                <div
                  className="font-bold pb-1.5 mb-2 border-b text-xs"
                  style={{
                    borderColor: theme.borderDark,
                    fontFamily: 'var(--os-ui-font)',
                  }}
                >
                  Contents
                </div>
                <ul className="space-y-1">
                  <li>
                    <a
                      href="#top"
                      onClick={(e) => {
                        e.preventDefault();
                        setActiveTocId('top');
                      }}
                      className={`vector-toc-link block px-1.5 py-0.5 ${
                        activeTocId === 'top' ? 'font-bold' : ''
                      }`}
                      style={
                        activeTocId === 'top'
                          ? { background: theme.accentColor, color: theme.accentText }
                          : undefined
                      }
                    >
                      (Top)
                    </a>
                  </li>
                  {article.sections.map((sec, idx) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          setActiveTocId(sec.id);
                          const el = document.getElementById(`preview-sec-${sec.id}`);
                          el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                        }}
                        className={`vector-toc-link block px-1.5 py-0.5 ${
                          activeTocId === sec.id ? 'font-bold' : ''
                        }`}
                        style={
                          activeTocId === sec.id
                            ? { background: theme.accentColor, color: theme.accentText }
                            : undefined
                        }
                      >
                        {idx + 1}. {sec.heading}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href="#categories"
                      onClick={(e) => {
                        e.preventDefault();
                        setActiveTocId('categories');
                      }}
                      className={`vector-toc-link block px-1.5 py-0.5 ${
                        activeTocId === 'categories' ? 'font-bold' : ''
                      }`}
                      style={
                        activeTocId === 'categories'
                          ? { background: theme.accentColor, color: theme.accentText }
                          : undefined
                      }
                    >
                      {article.sections.length + 1}. Categories
                    </a>
                  </li>
                </ul>
              </nav>

              <div className="vector-toc hidden lg:block">
                <div
                  className="font-bold pb-1.5 mb-2 border-b text-xs"
                  style={{ borderColor: theme.borderDark, fontFamily: 'var(--os-ui-font)' }}
                >
                  Navigation
                </div>
                <ul className="space-y-1 text-xs">
                  <li>
                    <a href="#main" onClick={(e) => e.preventDefault()}>
                      Main page
                    </a>
                  </li>
                  <li>
                    <a href="#contents" onClick={(e) => e.preventDefault()}>
                      Current events
                    </a>
                  </li>
                  <li>
                    <a href="#random" onClick={(e) => e.preventDefault()}>
                      Random article
                    </a>
                  </li>
                  <li>
                    <a href="#about" onClick={(e) => e.preventDefault()}>
                      About Wikipedia
                    </a>
                  </li>
                </ul>
              </div>
            </aside>

            {/* Right Column: Tabs + Article Surface */}
            <div className="min-w-0">
              {/* Article Toolbar Tabs */}
              <div className="vector-page-toolbar flex flex-wrap items-center justify-between gap-2">
                <ul className="vector-menu-tabs flex items-center list-none m-0 p-0">
                  <li className="mw-list-item selected">
                    <a href="#article" onClick={(e) => e.preventDefault()}>
                      Article
                    </a>
                  </li>
                  <li className="mw-list-item">
                    <a href="#talk" onClick={(e) => e.preventDefault()}>
                      Talk
                    </a>
                  </li>
                </ul>

                <ul className="vector-menu-tabs flex items-center list-none m-0 p-0">
                  {(
                    [
                      { id: 'read', label: 'Read' },
                      { id: 'edit', label: 'Edit' },
                      { id: 'history', label: 'View history' },
                    ] as const
                  ).map((tab) => (
                    <li
                      key={tab.id}
                      className={`mw-list-item ${activeTab === tab.id ? 'selected' : ''}`}
                    >
                      <a
                        href={`#${tab.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          setActiveTab(tab.id);
                        }}
                      >
                        {tab.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Article Body */}
              <main id="content" className="mw-body">
                {/* OS Window Titlebar acting as Article Titlebar */}
                <div className="vector-page-titlebar">
                  <div className="flex items-center gap-2 min-w-0 flex-1">
                    <TitlebarLeftGadget theme={theme} />
                    <h1 id="firstHeading" className="mw-first-heading truncate">
                      {article.title}
                    </h1>
                  </div>
                  <TitlebarRightGadgets theme={theme} />
                </div>

                {activeTab === 'edit' ? (
                  <div className="space-y-3 py-2">
                    <div className="text-xs font-semibold" style={{ color: 'var(--os-text-muted)' }}>
                      Editing {article.title} (Wikitext source preview)
                    </div>
                    <pre className="p-3 text-xs overflow-x-auto leading-relaxed">
{`{{Infobox OS
| name = ${article.infoboxTitle}
| developer = ${article.infoboxRows[0]?.value ?? ''}
}}
'''${article.title}''' — ${article.lead}`}
                    </pre>
                    <button
                      type="button"
                      onClick={() => setActiveTab('read')}
                      className="cdx-button px-3 py-1.5 text-xs font-semibold"
                    >
                      Return to Read View
                    </button>
                  </div>
                ) : activeTab === 'history' ? (
                  <div className="space-y-3 py-2">
                    <div className="text-xs font-semibold" style={{ color: 'var(--os-text-muted)' }}>
                      Revision history of &ldquo;{article.title}&rdquo;
                    </div>
                    <table className="wikitable w-full text-left">
                      <thead>
                        <tr>
                          <th>Timestamp</th>
                          <th>Contributor</th>
                          <th>Bytes</th>
                          <th>Edit summary</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="tabular-nums">2026-11-18 14:22</td>
                          <td>RetroArchivist</td>
                          <td className="tabular-nums">42,810</td>
                          <td>Updated toolkit references and citations</td>
                        </tr>
                        <tr>
                          <td className="tabular-nums">2026-09-04 09:15</td>
                          <td>SysOp_1997</td>
                          <td className="tabular-nums">42,490</td>
                          <td>Added release chronology table</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div id="mw-content-text" className="mw-parser-output">
                    <div className="text-xs mb-3" style={{ color: 'var(--os-text-muted)' }}>
                      {article.subtitle}
                    </div>

                    <div className="hatnote px-3 py-1.5 mb-4 text-xs italic">
                      {article.hatnote}
                    </div>

                    {/* Infobox floated right on desktop */}
                    <table className="infobox md:float-right md:ml-5 mb-4 w-full md:w-64">
                      <tbody>
                        <InfoboxTitlebarHeader theme={theme} title={article.infoboxTitle} />
                        {article.infoboxRows.map((row) => (
                          <tr key={row.label}>
                            <th className="text-left align-top font-semibold w-28">
                              {row.label}
                            </th>
                            <td className="align-top">{row.value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    <p className="mb-4">{article.lead}</p>

                    <blockquote>{article.quote}</blockquote>

                    {article.sections.map((section) => (
                      <section key={section.id} id={`preview-sec-${section.id}`} className="mb-5">
                        <h2>{section.heading}</h2>
                        {section.paragraphs.map((p, idx) => (
                          <p key={idx} className="my-3">
                            {p}
                          </p>
                        ))}
                        {section.codeSnippet && (
                          <pre className="p-3 my-3 text-xs overflow-x-auto">
                            <code>{section.codeSnippet}</code>
                          </pre>
                        )}
                        {section.table && (
                          <div className="overflow-x-auto my-3">
                            <table className="wikitable w-full border-collapse">
                              <thead>
                                <tr>
                                  {section.table.headers.map((h) => (
                                    <th key={h} className="text-left">
                                      {h}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {section.table.rows.map((row, rIdx) => (
                                  <tr key={rIdx}>
                                    {row.map((cell, cIdx) => (
                                      <td
                                        key={cIdx}
                                        className={cIdx === 1 ? 'tabular-nums' : undefined}
                                      >
                                        {cell}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </section>
                    ))}

                    <div className="clear-both" />

                    <div id="catlinks" className="catlinks px-3 py-2 mt-5 text-xs">
                      <span className="font-semibold mr-2">Categories:</span>
                      {article.categories.map((cat, idx) => (
                        <React.Fragment key={cat}>
                          <a href={`#cat-${idx}`} onClick={(e) => e.preventDefault()}>
                            {cat}
                          </a>
                          {idx < article.categories.length - 1 && (
                            <span className="mx-1.5" aria-hidden="true">
                              |
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                )}
              </main>
            </div>
          </div>
        </div>
        )}
      </div>
    </div>
  );
};
