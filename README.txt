A LIFE — standalone app build
==============================

WHAT'S IN THIS FOLDER
  index.html            the app shell
  life-sim.bundle.js     the whole game, precompiled
  manifest.json          tells the phone this is an installable app
  sw.js                  lets it work offline once installed
  icon.svg               home-screen icon

WHY YOU CAN'T JUST DOUBLE-CLICK index.html
  "Add to Home Screen" full-screen mode requires the manifest.json to be
  loaded over http(s), not from a local file:// path. So this needs to be
  hosted somewhere — but it costs nothing and takes a few minutes.

EASIEST FREE HOSTING — GitHub Pages
  1. Create a free GitHub account if you don't have one.
  2. Create a new repository (public, any name — e.g. "a-life").
  3. Upload all 5 files in this folder to it (drag-and-drop works on
     github.com — use "Add file" -> "Upload files").
  4. Go to the repo's Settings -> Pages.
  5. Under "Source", pick the main branch, root folder, and save.
  6. GitHub gives you a URL like:
     https://yourname.github.io/a-life/
     (takes ~1 minute to go live after the first save)

ALTERNATIVE — Netlify Drop (no account needed)
  1. Go to https://app.netlify.com/drop
  2. Drag this whole folder onto the page.
  3. It gives you a live URL immediately.

ADD TO HOME SCREEN (do this on your phone, using the hosted URL)

  iPhone (Safari):
    1. Open the URL in Safari (must be Safari, not Chrome, for this to work).
    2. Tap the Share icon (square with an arrow).
    3. Tap "Add to Home Screen".
    4. Open it from the home screen icon — it launches full-screen,
       no address bar, no browser chrome.

  Android (Chrome):
    1. Open the URL in Chrome.
    2. Tap the ⋮ menu -> "Add to Home screen" (or Chrome may prompt
       automatically with "Install app").
    3. Open it from the home screen — same full-screen effect.

YOUR SAVE DATA
  The game saves via the same storage system as before, tied to this
  specific hosted URL. If you move it to a different URL later, saves
  won't carry over automatically.

UPDATING
  Whenever you get a new version of life-sim.jsx, ask Claude to rebuild
  this same bundle and re-upload just life-sim.bundle.js to your host.
