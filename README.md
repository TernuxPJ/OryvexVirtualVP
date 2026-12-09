<p align="center">
  <img src="https://oryvex.top/assets/icons/icon-192.png" width="104" height="104" alt="OryvexVPN" />
</p>

<h1 align="center">OryvexVPN — Public Releases &amp; Website Mirror</h1>

<p align="center">
  <strong>Multi-Route Anti-Censorship VPN Client for Windows &amp; Android</strong><br/>
  10 Native Connection Routes · Veylo Serverless Shield · Zero-Shadow Obsidian UI
</p>

<p align="center">
  <a href="https://oryvex.top"><img src="https://img.shields.io/badge/Website-oryvex.top-2F6BFF?style=for-the-badge" alt="Website" /></a>
  <a href="https://oryvex.top/downloads"><img src="https://img.shields.io/badge/Download-Windows%20%7C%20Android-0A101D?style=for-the-badge" alt="Download" /></a>
  <img src="https://img.shields.io/badge/Connections-10%20Routes-16A34A?style=for-the-badge" alt="10 Routes" />
</p>

---

## Download

- **Official Website &amp; Auto-Detector:** [https://oryvex.top/downloads](https://oryvex.top/downloads)
- **GitHub Releases (Windows x64 Installer &amp; Signed Android APK):** [Releases](https://github.com/TernuxPJ/OryvexVirtualVP/releases/latest)
- **Website-Only Bypass List:** [https://oryvex.top/bypass/](https://oryvex.top/bypass/)

---

## 10 Built-in Connection Routes

| Connection | Engine | Routing Type | Highlights |
| --- | --- | --- | --- |
| **Auto** | `oryvexcore` (Rust) | Adaptive | Races WireGuard, MASQUE, MASQUE², and Gool automatically and keeps the first working route. |
| **WireGuard** | `oryvexcore` (Rust) | Single-Hop UDP | Fast userspace WireGuard tunnel with endpoint scanning and Noise obfuscation. |
| **MASQUE** | `oryvexcore` (Rust) | HTTP/2 &amp; HTTP/3 | RFC 9484 HTTPS-disguised tunnel for networks blocking raw UDP. |
| **MASQUE²** | `oryvexcore` (Rust) | Double-Hop | Nested MASQUE-in-MASQUE relay for stronger censorship resistance. |
| **Gool** | `oryvexcore` (Rust) | Cross-Region | WireGuard carried inside MASQUE with a different exit address. |
| **Bypass** | `oryvex-bypass` (C) | Local Direct | Zero-server DPI packet desync + encrypted DoH at full native ISP speed. |
| **Veylo** | Serverless Shield | Local Direct | **100% serverless local shield:** Android Per-App Firewall, Live Network Monitor with 1-click blocking, Encrypted DNS (**DoH · DoT · ODoH · DNSCrypt**), curated Pi-hole style offline blocklists (OISD, HaGeZi, Malware, Telemetry, Social), and local DPI desync. |
| **Fox** | `fox/core` (Go) | Country Relay | 4x parallel HTTP/2 &amp; HTTP/3 relay with country selection and optional personal Cloudflare Worker relay. |
| **Towix** | `oryvexcore` + PT | Multi-Hop Onion | Obfuscated multi-hop routing across 50+ countries and 200+ cities with warm bridge cache. |
| **Xray** | `Xray-core` (Go) | Custom Servers | VLESS, VMess, Trojan, Shadowsocks, Reality, subscriptions, QR/clipboard import, TLS fragment &amp; Real Delay ping. |

---

## Notes on Mirror &amp; Bypass List

- This public repository hosts **GitHub Pages** (`gh-pages`), signed release binaries, and live Towix relay directories (`mirror/tor-exits-cities.json`).
- The **Bypass List** is served exclusively on the website at [https://oryvex.top/bypass/](https://oryvex.top/bypass/) and is no longer fetched from mirror text files or exposed via app/API endpoints.
