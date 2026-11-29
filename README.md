Daybook

A fast, offline-first personal journal web app and Progressive Web App (PWA) designed for effortless daily writing, photo memories, mood tracking, and location mapping—with optional private backup to your own Google Drive.

Live App: charausej.github.io/daybook

Features

Three Ways to Browse:

Timeline: Chronological feed grouped by month with automatic pagination (50 entries per page) for smooth performance even with thousands of entries.

Calendar: Interactive monthly calendar with entry indicators and quick day-by-day entry creation.

Map: Interactive OpenStreetMap view (powered by Leaflet) plotting entries that have saved locations or coordinates.

Rich Journal Entries:

Add titles, freeform text, timestamps, mood check-ins (Rough to Great), custom tags, and ★ Favorites.

Attach multiple photos per entry (automatically compressed client-side to save storage) with a built-in full-screen lightbox viewer.

Tag places via OpenStreetMap Nominatim search or one-tap device geolocation.

Instant Search & Filtering: Debounced real-time search across titles, entry bodies, places, and tags, plus a one-tap Favorites filter.

Local-First Storage: Entries are stored locally in localStorage and photos in IndexedDB so the app works reliably offline.

Optional Google Drive Sync: Connect your own Google OAuth Client ID to sync entries and photos privately to your Google Drive appDataFolder (hidden from normal Drive clutter and accessible only by the app).

Journal Import: Bulk-import entries and matching photos from JSON exports of compatible journal apps.

Adaptive Dark Mode & Mobile PWA: Automatically matches system light/dark themes, respects mobile safe-area insets, and installs as a standalone app on Android and iOS.

Project Structure

daybook/
├── index.html        # Complete self-contained application (HTML, CSS, and JS)
├── manifest.json     # PWA web app manifest (icons, display mode, theme colors)
├── sw.js             # Network-first Service Worker for offline support
├── favicon.ico       # Legacy browser tab icon
├── favicon.svg       # Scalable vector favicon
├── icon-192.png      # Android home screen icon (192x192)
└── icon-512.png      # Splash screen & Play Store icon (512x512)


Getting Started

Run Locally

Because Daybook has zero build steps or external bundlers, you can run it with any static file server:

git clone https://github.com/charausej/daybook.git
cd daybook
npx serve .


Then open the local URL shown in your terminal.

Install on Mobile (PWA)

Open https://charausej.github.io/daybook/ in Chrome (Android) or Safari (iOS).

Tap Install app or Add to Home screen from the browser menu.

Setting Up Google Drive Sync (Optional)

Daybook syncs directly from your browser to Google Drive without a middleman server:

Open the Google Cloud Console and create a project.

Enable the Google Drive API.

Configure the OAuth consent screen (External) and add the https://www.googleapis.com/auth/drive.appdata scope.

Create an OAuth 2.0 Client ID (Web application) and add https://charausej.github.io under Authorized JavaScript origins.

In Daybook, click Connect Google Drive in the header and paste your .apps.googleusercontent.com Client ID.

Built With

Vanilla HTML5, CSS3, and ES6+ JavaScript (single-file architecture)

Leaflet & OpenStreetMap for interactive maps and place search

Google Identity Services & Google Drive REST API (appDataFolder)

Google Fonts (Newsreader & Figtree)
