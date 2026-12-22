<p align="center">
  <img src="Assets/A-M-T-LOGO.png" width="112" alt="A-M-T logo">
</p>

<h1 align="center">A-M-T | Architectural Modeling Toolkit</h1>

<p align="center"><b>Revit automation, MCP integrations and model-based CODE CHECK · English / العربية</b></p>

<p align="center">
  <a href="https://github.com/abdallahmostafataha6-blip/A-M-T/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/abdallahmostafataha6-blip/A-M-T?label=release&color=16cce0"></a>
  <a href="https://github.com/abdallahmostafataha6-blip/A-M-T/releases"><img alt="Downloads" src="https://img.shields.io/github/downloads/abdallahmostafataha6-blip/A-M-T/total?color=0f6f99"></a>
  <img alt="Free" src="https://img.shields.io/badge/price-free-2e7d32">
</p>

<p align="center">
  <a href="https://a-m-t-tools.pages.dev/">Website</a> ·
  <a href="https://a-m-t-tools.pages.dev/ar/">الموقع بالعربي</a> ·
  <a href="https://a-m-t-tools.pages.dev/download.html">Download</a> ·
  <a href="https://a-m-t-tools.pages.dev/tools.html">All tools</a> ·
  <a href="https://a-m-t-tools.pages.dev/changelog.html">Changelog</a> ·
  <a href="https://a-m-t-tools.pages.dev/faq.html">FAQ</a>
</p>

---

## A-M-T 3.1.2 · Manual ZIP installation

[Download A-M-T-Setup-3.1.2.zip](https://github.com/abdallahmostafataha6-blip/A-M-T/releases/download/V.3.1.2/A-M-T-Setup-3.1.2.zip) · [Release notes](https://github.com/abdallahmostafataha6-blip/A-M-T/releases/tag/V.3.1.2)

**Manual installation required.** Download the ZIP under Assets, extract it, then run the included setup. Select A-M-T for Revit and A-M-T MCP separately. Choose “Add or change something” to review integrations when upgrading.

**التثبيت اليدوي مطلوب.** نزّل الحزمة من الرابط وفك الضغط وشغّل المثبّت. اختار أدوات Revit ومكوّن MCP بشكل منفصل. للتحديث ومراجعة المكوّنات اختار Add or change something.

ZIP SHA-256 · `22265159e56f374bcef983982b831039b13288c95e59afa0990ff3e3a8af3857`


| Guide | English | العربية |
|---|---|---|
| MCP | [Connect a client](https://a-m-t-tools.pages.dev/mcp.html#setup) · [Tool explorer](https://a-m-t-tools.pages.dev/mcp.html#tools) | [الربط](https://a-m-t-tools.pages.dev/ar/mcp.html#setup) · [كتالوج الأدوات](https://a-m-t-tools.pages.dev/ar/mcp.html#tools) |
| Workflow | [Teach steps](https://a-m-t-tools.pages.dev/mcp.html#learn) · [Permissions and undo](https://a-m-t-tools.pages.dev/mcp.html#safety) | [تعليم الخطوات](https://a-m-t-tools.pages.dev/ar/mcp.html#learn) · [الصلاحيات والتراجع](https://a-m-t-tools.pages.dev/ar/mcp.html#safety) |
| CODE CHECK | [Discipline guide](https://a-m-t-tools.pages.dev/code-check.html#disciplines) · [Rule library](https://a-m-t-tools.pages.dev/code-check.html#sources) | [التخصصات](https://a-m-t-tools.pages.dev/ar/code-check.html#disciplines) · [مكتبة القواعد](https://a-m-t-tools.pages.dev/ar/code-check.html#sources) |

### MCP

![MCP Host](Assets/Screenshots/21-MCP-Host-Connect.png)

Explore **70 Revit operations**, with input schemas, JSON examples and access flags. The compact list uses discovery and routing helpers, so the number of tools displayed by a client can differ. The application selector also covers **AutoCAD, 3ds Max, Navisworks, ETABS, SAFE, Excel, Word and PowerPoint**.

1. Open a test model, start MCP Host and connect the client. Start with read-only access.
2. Ask for the active model and view, then ask for door counts grouped by level.
3. To try an edit, choose approval before every change and request a preview. Review affected IDs, warnings and any dependent deletions. Apply only after checking the result. Undo support depends on the operation and application.

The bridge runs locally. Review your AI provider’s data policy before sharing project content. In MCP Host, scroll to Saved Tools. Version 3.1.2 reads encrypted tool descriptions and use counts under your Windows account. An unreadable file shows a warning while the other tools stay listed. Keep the original files and check the Windows account before trying to restore a backup.

### CODE CHECK


![CODE CHECK results](Assets/Screenshots/31-Structural-Results.png)
Run a read-only review for architecture, structure, electrical, HVAC, plumbing or model quality. Search **369 records** across SA, EG, INT and the additional Saudi 2024 and Egyptian 2025 structural editions. The internal review flag is set on 361 records, with 8 pending. This count describes reference records, not independently certified checks.

Example arguments for **amt_code_check** in an Egyptian structural model

~~~json
{"section":"str","code":"EG","structural_edition":"2025","status":"all","show_window":true}
~~~

Compare measured and required values and review missing model or analysis inputs with the responsible engineer. Export HTML, Excel or BCF and compare with a previous Excel report using the same scope.

## Install

Already on the 3.1.2 preview? Run the final setup and choose **Repair everything I have** to install the Saved Tools fix.

1. Download the setup ZIP. The automatic Source code links are for the website.
2. Verify its SHA-256, close the target apps, extract all files and run the included EXE. The publisher certificate is self-signed.
3. Choose the components and programs you use. Reopen Revit and your AI client to verify the installation.

Full steps: [installation guide](https://a-m-t-tools.pages.dev/guides/installation.html).

## Tools

| Panel | Tools |
|---|---|
| Parameters | Renumber · Rename · Numbering with Line (all with a preview before applying) |
| Sheets & Views | Create Sheets · Wet Area Views · Curtain Wall · Master & Parts · **DIMS EX&IN** |
| Print | PDF / DWG export, or everything combined into one PDF |
| Walls | Snap Walls to Grid · Column Dims · CW Types · Join in Views |
| Finishes | Finishes by Room · Room Finish · Create Threshold |
| Settings | Language (English / العربية) · TAP Coloring · Check for Updates |
| Review | CODE CHECK · results, reports and comparison |
| MCP | MCP Host · client connections, preview and permission settings |

Browse illustrated guides on the [website](https://a-m-t-tools.pages.dev/tools.html).

## Report a problem or suggest an idea

[Open an issue](https://github.com/abdallahmostafataha6-blip/A-M-T/issues/new/choose) (forms in English and Arabic).

---

## This repository

This repository holds the website (Cloudflare Pages deploys it from `main`) and the installers in **Releases**.

| Path | What it is |
|---|---|
| `*.html` | Main pages: home, features, tools, gallery, documentation, download, changelog, FAQ, privacy, contact |
| `guides/` | One guide page per tool, plus the installation guide |
| `ar/` | Arabic site. **Generated** by `tools/build_ar.py`: do not edit by hand |
| `i18n/ar.json` | Arabic translations ("English text": "النص العربي"). `i18n/missing.txt` lists texts still without one |
| `reference-mcp.json`, `reference-rules.json` | Documentation snapshots. Keep separate from the live updater feed in `codecheck/rules.json`. |
| `reference.js`, `reference.css` | Bilingual catalog search, filters and example copying |
| `Assets/` | Logo, screenshots, tool icons, videos |
| `Documentation/` | PDF guides |
| `amt-release.js` | Reads the latest GitHub release (version, notes, download link, size, SHA-256, downloads) for every page |
| `amt-site.css` | Shared styles: language switch, Arabic layout, changelog, FAQ |
| `version.json` | Backup update info for the A-M-T updater. **Written automatically** when a release is published |
| `_redirects`, `_headers` | Cloudflare Pages rules (old guide addresses keep working) |
| `.github/workflows/` | `version-json.yml` (release → version.json) and `build-ar.yml` (page change → Arabic pages) |

### Publishing a new version

1. Build the setup (`build.ps1` in the add-in project).
2. On GitHub: **Releases → Draft a new release**, tag `V.x.y.z`, title `A-M-T V x.y.z`.
3. Attach the setup ZIP for manual releases or the EXE for automatic installation. Keep the manifest installer field null for a ZIP.
4. Write the notes: English first, then a line with only `---`, then Arabic. The website and the updater show the part in the reader's language.
5. Publish. The site, the changelog and `version.json` update by themselves.

### Changing a page

Edit the English page. If you add or change text, add its Arabic in `i18n/ar.json` (the Action lists any missing text in `i18n/missing.txt`). The Arabic page is rebuilt automatically after the push.

---

<p align="center">Developed by <a href="https://www.linkedin.com/in/abdallah-m0stafa/">Abdallah Mostafa</a> · © 2026 A-M-T</p>
