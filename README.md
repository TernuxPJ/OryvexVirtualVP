# OryvexVirtualVP — Official Public Mirror

Public CDN and failover mirror for **OryvexVPN** (`oryvex.top`).

## Mirrored Assets

- **Releases:** Official Windows installer (`.exe`), Android APKs (`.apk`), and `.sha256` checksums synced automatically on every release.
- **`mirror/tor-exits-cities.json`:** Complete, verified Towix exit directory (52 countries, 155+ regions, 200+ cities, 2,800+ live relays), refreshed automatically every 6 hours by GitHub Actions.
- **`mirror/fox-relay-worker.js` & `mirror/towix-relay-worker.js`:** Cloudflare Worker relay templates.
- **`mirror/bypasslist/` & `mirror/changelogs/`:** Split-tunnel bypass lists and release changelogs.
