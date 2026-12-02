/* ==========================================================================
   VALEDITS — FEATURED WINDOWS DOWNLOAD
   This is the only file you need to edit for the "Download for Windows" panel
   on the Studio page.

   HOW TO CONNECT YOUR .EXE
   Option A — host it with the site:
     1. Put your executable in this folder (downloads/), e.g. downloads/MyTool.exe
     2. Set   url: 'downloads/MyTool.exe'   below (use your real file name).
     The site checks that the file exists and shows its real size automatically.

   Option B — host it elsewhere (e.g. a GitHub Release asset):
     Set url to the full link, e.g. 'https://github.com/<you>/<repo>/releases/download/v1.0.0/MyTool.exe'

   While url is empty, the button stays visibly disabled ("Windows download coming soon")
   so visitors never get a broken download.
   ========================================================================== */
window.VALEDITS_DOWNLOAD = {
  url: 'downloads/valedits.exe',   // ← path or link to your .exe
  fileName: 'valedits.exe',        // optional: name the browser saves the file as (same-site files only)
  version: 'v4.0.0',               // optional: shown as a small pill (matches the exe's built-in file version 4.0.0.0)
  size: '',                // optional: e.g. '~5.2 MB' (auto-detected for same-site files when left empty)

  // Text shown in the panel. Edit it to describe your application accurately.
  description: 'A lightweight Windows application for higher quality TikTok exports.',
  highlights: ['No setup', 'Optimized presets', '1080p / 60 FPS']
};
