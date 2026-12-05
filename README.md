<div align="center">
  <img src="assets/oryvexcore-256.png" width="96" height="96" alt="OryvexVPN Logo" />
  <h1>OryvexVirtualVP</h1>
  <p><strong>Official Public Mirror, Release Distribution &amp; Edge Failover CDN for OryvexVPN</strong></p>

  <p>
    <a href="https://oryvex.top"><img src="https://img.shields.io/badge/Main%20Site-oryvex.top-2563EB?style=for-the-badge&labelColor=0A101D" alt="Website" /></a>
    <img src="https://img.shields.io/badge/Connections-13%20Engines-3B82F6?style=for-the-badge&labelColor=0A101D" alt="13 Engines" />
    <img src="https://img.shields.io/badge/Auto%20Sync-Every%206%20Hours-22C55E?style=for-the-badge&labelColor=0A101D" alt="6h Sync" />
    <img src="https://img.shields.io/badge/CDN-GitHub%20Raw%20%7C%20jsDelivr-60A5FA?style=for-the-badge&labelColor=0A101D" alt="CDN" />
  </p>

  <p>
    <img src="assets/protocols/auto.svg" width="30" height="30" alt="Auto" />&nbsp;&nbsp;
    <img src="assets/protocols/wg.svg" width="30" height="30" alt="WireGuard" />&nbsp;&nbsp;
    <img src="assets/protocols/masque.svg" width="30" height="30" alt="MASQUE" />&nbsp;&nbsp;
    <img src="assets/protocols/mim.svg" width="30" height="30" alt="MASQUE²" />&nbsp;&nbsp;
    <img src="assets/protocols/gool.svg" width="30" height="30" alt="Gool" />&nbsp;&nbsp;
    <img src="assets/protocols/bypass.svg" width="30" height="30" alt="Bypass" />&nbsp;&nbsp;
    <img src="assets/protocols/cbypass.svg" width="30" height="30" alt="CBypass" />&nbsp;&nbsp;
    <img src="assets/protocols/dns.svg" width="30" height="30" alt="Direct DNS" />&nbsp;&nbsp;
    <img src="assets/protocols/fox.svg" width="30" height="30" alt="Fox" />&nbsp;&nbsp;
    <img src="assets/protocols/towix.svg" width="30" height="30" alt="Towix" />&nbsp;&nbsp;
    <img src="assets/protocols/astral.svg" width="30" height="30" alt="Astral" />&nbsp;&nbsp;
    <img src="assets/protocols/vpngate.svg" width="30" height="30" alt="VPNGate" />&nbsp;&nbsp;
    <img src="assets/protocols/xray.svg" width="30" height="30" alt="Xray" />
  </p>
</div>

---

## Purpose

**OryvexVirtualVP** is the official public failover mirror for **OryvexVPN** (`oryvex.top`). Whenever primary endpoints face ISP filtering, `oryvex.top` Cloudflare Workers and OryvexVPN clients fail over seamlessly to this repository via **GitHub Raw** and **jsDelivr CDN** to fetch signed releases, Towix &amp; VPNGate exit directories, relay worker templates, changelogs, and split-tunnel bypass lists.

---

## Mirrored Assets & Live Feeds

<table>
  <thead>
    <tr>
      <th align="left">Resource</th>
      <th align="left">Repository Path</th>
      <th align="left">Refresh Policy &amp; Contents</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Towix Exit Directory</strong></td>
      <td><code>mirror/tor-exits-cities.json</code></td>
      <td>Unlimited scan of all ~2,847 live exit relays across 52 countries, 155+ regions, and 200+ cities, refreshed automatically every 6 hours via GitHub Actions.</td>
    </tr>
    <tr>
      <td><strong>VPNGate Relay Directory &amp; OVPN Map</strong></td>
      <td><code>mirror/vpngate-nodes.json</code><br/><code>mirror/vpngate-ovpn.json</code></td>
      <td>Live volunteer OpenVPN relays enriched with real countries, regions, cities, ping, speed, and base64 <code>.ovpn</code> profiles, refreshed automatically every 6 hours.</td>
    </tr>
    <tr>
      <td><strong>Official Releases</strong></td>
      <td>GitHub Releases</td>
      <td>Signed Windows installers (<code>.exe</code>), Android APKs (<code>arm64-v8a</code>, <code>armeabi-v7a</code>, <code>universal</code>), and <code>.sha256</code> verification files mirrored automatically on every tag release.</td>
    </tr>
    <tr>
      <td><strong>Cloudflare Relay Templates</strong></td>
      <td><code>mirror/fox-relay-worker.js</code><br/><code>mirror/towix-relay-worker.js</code><br/><code>mirror/vpngate-relay-worker.js</code></td>
      <td>Ready-to-deploy Cloudflare Worker relay templates for Fox and Towix routes.</td>
    </tr>
    <tr>
      <td><strong>Split-Tunnel Bypass Lists</strong></td>
      <td><code>mirror/bypasslist/*/bypass.txt</code></td>
      <td>Per-route split-tunnel domain and service bypass lists for Windows and Android clients.</td>
    </tr>
    <tr>
      <td><strong>Release Changelogs &amp; Icons</strong></td>
      <td><code>mirror/changelogs/changelog.txt</code><br/><code>assets/protocols/*.svg</code></td>
      <td>Structured in-app release notes and all 13 unified glossy 48&times;48 protocol SVG icons kept in sync with <code>oryvex.top</code>.</td>
    </tr>
  </tbody>
</table>

---

## Direct Failover Endpoints

| Feed | Primary (`oryvex.top`) | GitHub Raw Mirror | jsDelivr CDN Mirror |
| :--- | :--- | :--- | :--- |
| **Towix Exit Cities JSON** | `https://oryvex.top/api/towix/exits` | `https://raw.githubusercontent.com/TernuxPJ/OryvexVirtualVP/main/mirror/tor-exits-cities.json` | `https://cdn.jsdelivr.net/gh/TernuxPJ/OryvexVirtualVP@main/mirror/tor-exits-cities.json` |
| **VPNGate Nodes JSON** | `https://oryvex.top/api/vpngate/nodes` | `https://raw.githubusercontent.com/TernuxPJ/OryvexVirtualVP/main/mirror/vpngate-nodes.json` | `https://cdn.jsdelivr.net/gh/TernuxPJ/OryvexVirtualVP@main/mirror/vpngate-nodes.json` |
| **VPNGate OVPN Map** | `https://oryvex.top/api/vpngate/ovpn?ip=<ip>` | `https://raw.githubusercontent.com/TernuxPJ/OryvexVirtualVP/main/mirror/vpngate-ovpn.json` | `https://cdn.jsdelivr.net/gh/TernuxPJ/OryvexVirtualVP@main/mirror/vpngate-ovpn.json` |
| **Fox Relay Worker** | `https://oryvex.top/api/relay/fox-worker.js` | `https://raw.githubusercontent.com/TernuxPJ/OryvexVirtualVP/main/mirror/fox-relay-worker.js` | `https://cdn.jsdelivr.net/gh/TernuxPJ/OryvexVirtualVP@main/mirror/fox-relay-worker.js` |
| **Towix Relay Worker** | `https://oryvex.top/api/relay/towix-worker.js` | `https://raw.githubusercontent.com/TernuxPJ/OryvexVirtualVP/main/mirror/towix-relay-worker.js` | `https://cdn.jsdelivr.net/gh/TernuxPJ/OryvexVirtualVP@main/mirror/towix-relay-worker.js` |
| **VPNGate Relay Worker** | `https://oryvex.top/api/relay/vpngate-worker.js` | `https://raw.githubusercontent.com/TernuxPJ/OryvexVirtualVP/main/mirror/vpngate-relay-worker.js` | `https://cdn.jsdelivr.net/gh/TernuxPJ/OryvexVirtualVP@main/mirror/vpngate-relay-worker.js` |
