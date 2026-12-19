<div align="center">

<img src="./branding/banner.png" alt="OryvexVPN Banner" width="100%" />

<br />

<img src="./branding/oryvexcore-256.png" alt="OryvexVPN Icon" width="88" height="88" />

# OryvexVPN — Official Releases & Live Mirror

**Private, adaptive multi-route VPN & DPI-bypass client for Windows 10/11 (x64) and Android 7.0+ (ARM64 / ARMv7 / Universal APK).**

[![Website](https://img.shields.io/badge/Website-oryvex.top-2563EB?style=for-the-badge&logo=googlechrome&logoColor=white)](https://oryvex.top)
[![Latest Release](https://img.shields.io/badge/Downloads-Latest%20Stable-1D4ED8?style=for-the-badge&logo=github&logoColor=white)](https://github.com/TernuxPJ/OryvexVirtualVP/releases/latest)
[![Engines](https://img.shields.io/badge/Routing%20Engines-15%20Built--In-0F172A?style=for-the-badge&logo=cloudflare&logoColor=60A5FA)](https://oryvex.top/protocols/)
[![Themes](https://img.shields.io/badge/Themes-20%20Flat%20Presets-0F172A?style=for-the-badge&logo=palette&logoColor=60A5FA)](https://oryvex.top/)
[![Privacy](https://img.shields.io/badge/Telemetry-Zero%20Trackers-10B981?style=for-the-badge&logo=shield&logoColor=white)](https://oryvex.top/privacy/)

[Downloads](#-downloads) · [15 Engines](#15-adaptive-routing-engines) · [SHARD & Wildcard Whitelist](#-key-capabilities) · [Verify SHA-256](#-verify-your-download-sha-256)

</div>

---

## Downloads

Get the latest signed stable builds directly from **[GitHub Releases](https://github.com/TernuxPJ/OryvexVirtualVP/releases/latest)** or **[oryvex.top/downloads](https://oryvex.top/downloads/)**:

| Platform | Package | Notes |
| :--- | :--- | :--- |
| **Windows 10 / 11 (x64)** | `OryvexVPN-Setup-*-x64.exe` & Portable `.zip` | Local SOCKS5/HTTP system proxy + bundled xray & cloudflared + zero port conflicts |
| **Android 7.0+** | Universal, `arm64-v8a`, `armeabi-v7a` APKs | Full-device `VpnService`, per-app split tunnel, clean Play Protect manifest |
| **Verification** | `SHA256SUMS.txt` & `release-manifest.json` | Published alongside every release for full binary verification |

---

## 15 Adaptive Routing Engines

| Icon | # | Engine | Architecture |
| :---: | :-: | :--- | :--- |
| <img src="./assets/protocols/auto.svg" width="22" alt="Auto" /> | 1 | **Auto** | Adaptive failover across WireGuard, MASQUE, MASQUE², and Gool |
| <img src="./assets/protocols/wg.svg" width="22" alt="WireGuard" /> | 2 | **WireGuard** | High-speed UDP tunnel with automated Cloudflare endpoint scanning |
| <img src="./assets/protocols/masque.svg" width="22" alt="MASQUE" /> | 3 | **MASQUE** | HTTP/3 (QUIC) & HTTP/2 HTTPS-camouflaged tunnel with 17-SNI rotation |
| <img src="./assets/protocols/mim.svg" width="22" alt="MASQUE²" /> | 4 | **MASQUE² (MIM)** | Double-hop MASQUE-over-MASQUE routing |
| <img src="./assets/protocols/gool.svg" width="22" alt="Gool" /> | 5 | **Gool** | WireGuard encapsulated inside MASQUE |
| <img src="./assets/protocols/bypass.svg" width="22" alt="Bypass" /> | 6 | **Bypass** | Zero-hop native C11 DPI Bypass v2 + encrypted DoH |
| <img src="./assets/protocols/veylo.svg" width="22" alt="Veylo" /> | 7 | **Veylo** | Serverless local shield (Per-App Firewall, DoH/DoT/ODoH/DNSCrypt, offline blocklists) |
| <img src="./assets/protocols/fox.svg" width="22" alt="Fox" /> | 8 | **Fox** | Native Firefox Account VPN bridge with personal Cloudflare relay |
| <img src="./assets/protocols/towix.svg" width="22" alt="Towix" /> | 9 | **Towix** | Obfuscated onion engine with warm-cache resume & **76+ exit countries** |
| <img src="./assets/protocols/xray.svg" width="22" alt="Xray" /> | 10 | **Xray** | VLESS, VMess, Trojan, Shadowsocks, Reality & subscription importer |
| <img src="./assets/protocols/shard.svg" width="22" alt="SHARD" /> | 11 | **SHARD** | 22-source pool (up to 5,000 nodes) × 50 live Cloudflare edges, 8-wave real-test failover |
| <img src="./assets/protocols/astral.svg" width="22" alt="Astral" /> | 12 | **Astral** | Multi-carrier (**MASQUE / WG / Gool / MIM**) + **45+ exit countries** |
| <img src="./assets/protocols/snispoof.svg" width="22" alt="SNI Spoofing" /> | 13 | **SNI Spoofing** | Rust packet-level fake TLS `ClientHello` SNI injection + 50 Mirror/Built-in clean SNIs |
| <img src="./assets/protocols/mitm.svg" width="22" alt="MITM" /> | 14 | **MITM** | Local Xray v26 TLS-repack Domain Fronting (Windows & Android CA + DoH + Clean Google IPs) |
| <img src="./assets/protocols/umbra.svg" width="22" alt="Umbra" /> | 15 | **Umbra** | Double-hop **Outer Carrier + Shadow Relay** chain (`MASQUE / WG / Gool / MIM` + 76+ exit countries) |

---

## Key Capabilities

- **Remote Share (Serverless AnyDesk-Style VPN Relay):** 100% protocol-agnostic VPN sharing over bundled `xray` (VLESS + WS) & `cloudflared` (TryCloudflare) with offline AES-256-GCM + Base58 invite codes (`RS-...`), real `CF-Connecting-IP` unique client counting, Max Users / Kick / Block controls, instant Kill Switch, and Smart Clean-IP Modal fallback.
- **Tools — Cloudflare IP Scanner:** Modular plugin-based `Tools` section featuring a concurrent TCP+TLS Handshake Cloudflare IPv4/IPv6 scanner with Jitter, Packet Loss, Download Speed Test, TXT/CSV/JSON export/import, live mirror sync (`mirror/cloudflare-ip-ranges.json`) + built-in offline fallback, and 1-click handoff to Remote Share.

- **Windows System Proxy & Android VpnService:** Local SOCKS5/HTTP system proxy on Windows and full-device Android `VpnService` with per-app split tunneling across all 15 engines.
- **Discord Rich Presence:** Enabled by default on Windows via official local Discord IPC (and optional Gateway mode on Android), displaying live connection status, active protocol, exit location, country flag badge, and session timer.
- **SHARD 6-Hour Auto-Pool:** `mirror/shard-nodes.txt` & `mirror/shard-policy.json` are refreshed every 6 hours across 22 curated sources and 50 live Cloudflare edges, backed by built-in offline app snapshots and atomic disk caching.
- **Global `*.` Wildcard Whitelist & Direct Routing:** Supports `*.domain.com` (root + all subdomains), mid-wildcards (`*.google.*`, `api-*.bank.ir`), pasted URLs, and IP/CIDR across all 15 engines including SHARD and Windows proxy overrides.
- **20 Curated Flat Themes & Zero Trackers:** Bundled offline Plus Jakarta Sans + JetBrains Mono typography, crisp SVG protocol icons, zero analytics, and reproducible SHA-256 release manifests.

---

## Verify Your Download (SHA-256)

**Windows (PowerShell):**
```powershell
Get-FileHash .\OryvexVPN-Setup-x64.exe -Algorithm SHA256
```

**Android / Termux / Linux:**
```bash
sha256sum OryvexVPN-arm64-v8a.apk
```

---

<div align="center">

© **OryvexVPN** · [oryvex.top](https://oryvex.top) · [Releases](https://github.com/TernuxPJ/OryvexVirtualVP/releases/latest)

</div>
