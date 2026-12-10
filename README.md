<div align="center">

<img src="branding/banner.jpg" alt="OryvexVirtualVP Banner" width="100%" />

<br />

<img src="branding/oryvexcore-256.png" alt="OryvexVirtualVP Icon" width="92" height="92" />

# OryvexVirtualVP

**Official automated public mirror & directory CDN for OryvexVPN releases, Towix exit nodes, and Astral Core server lists.**

[![Releases](https://img.shields.io/badge/Releases-Official%20Mirror-0284C7?style=for-the-badge&logo=github&logoColor=white)](https://github.com/TernuxPJ/OryvexVirtualVP/releases)
[![Website](https://img.shields.io/badge/Website-oryvex.top-2563EB?style=for-the-badge&logo=googlechrome&logoColor=white)](https://oryvex.top)
[![Sync](https://img.shields.io/badge/Mirror%20Sync-Every%2012h-10B981?style=for-the-badge&logo=githubactions&logoColor=white)](https://github.com/TernuxPJ/OryvexVPN/actions)

[Mirror Endpoints](#-mirror-endpoints) · [Multi-CDN Fallback](#-multi-cdn-client-fallback) · [Verify Checksums](#-verify-release-checksums) · [Oryvex Ecosystem](#-oryvex-ecosystem)

</div>

---

## Overview

**OryvexVirtualVP** serves as the high-availability public distribution and directory mirror for the **OryvexVPN** ecosystem. Automated GitHub Actions pipelines keep release binaries, SHA-256 manifests, **Towix** exit directories, and **Astral Core** server/country lists continuously synchronized so Windows and Android clients stay updated even on restricted networks.

---

## Mirror Endpoints

| Path | Refresh Cadence | Description |
| :--- | :--- | :--- |
| `mirror/astral-countries.json` | Every 12 hours | Live **Astral Core** country directory (45+ exit regions with ISO codes & active node counts) |
| `mirror/astral-servers.dat` | Every 12 hours | Signed compressed **Astral Core** server list consumed by OryvexVPN |
| `Releases` | Every build | Official Windows `.exe` installers, Android `.apk` builds & standalone `.sha256` checksum manifests |

---

## Multi-CDN Client Fallback

OryvexVPN automatically loads live server directories using resilient fallback ordering:
1. **jsDelivr CDN:** `https://cdn.jsdelivr.net/gh/TernuxPJ/OryvexVirtualVP@main/mirror/astral-countries.json`
2. **GitHub Raw:** `https://raw.githubusercontent.com/TernuxPJ/OryvexVirtualVP/main/mirror/astral-countries.json`
3. **Primary Site Fallback:** `https://oryvex.top`

---

## Verify Release Checksums

Every release includes standalone SHA-256 manifests so you can independently verify every binary:

```powershell
# Windows PowerShell
Get-FileHash .\OryvexVPN-Setup-x64.exe -Algorithm SHA256
```

```bash
# Android / Termux / Linux
sha256sum OryvexVPN-arm64-v8a.apk
```

---

## Oryvex Ecosystem

| Project | Platform | Role | Links |
| :--- | :--- | :--- | :--- |
| **OryvexVPN** | Windows 10/11 & Android 7.0+ | Flagship multi-route VPN client with 11 built-in routing engines | [Website](https://oryvex.top) · [GitHub](https://github.com/TernuxPJ/OryvexVPN) |
| **OryvexPulse** | Windows · macOS · Linux | Native Rust desktop adaptive tunnel & **Astral Core** client | [GitHub](https://github.com/TernuxPJ/OryvexPulse) · [Releases](https://github.com/TernuxPJ/OryvexPulse/releases) |
| **OryvexSNI** | Windows · macOS · Linux (x64 / ARM64) | High-speed Rust TLS/SNI scanner & DPI bypass toolkit | [GitHub](https://github.com/TernuxPJ/OryvexSNI) · [Releases](https://github.com/TernuxPJ/OryvexSNI/releases) |
| **OryvexVirtualVP** | Public Mirror | Automated public mirror for release manifests & server directories | [GitHub](https://github.com/TernuxPJ/OryvexVirtualVP) · [Releases](https://github.com/TernuxPJ/OryvexVirtualVP/releases) |

---

<div align="center">

**© 2026 OryvexVPN** · *Ink Obsidian & Royal Blue · Zero Trackers*

</div>
