<p align="center">
  <img src="Assets/A-M-T-LOGO.png" width="130" alt="A-M-T logo">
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

## A-M-T 3.1.1 documentation preview

The guides below describe the 3.1.1 build. [GitHub Releases](https://github.com/abdallahmostafataha6-blip/A-M-T/releases/latest) determines which installer is available. Check the installed version before following the examples.

المراجع دي بتشرح نسخة 3.1.1. راجع رقم الإصدار المنشور قبل التحميل، لأن بعض الأدوات ممكن تختلف عن النسخة المثبتة عندك.

| Guide | English | العربية |
|---|---|---|
| MCP | [Connect a client](https://a-m-t-tools.pages.dev/mcp.html#setup) · [Tool explorer](https://a-m-t-tools.pages.dev/mcp.html#tools) | [الربط](https://a-m-t-tools.pages.dev/ar/mcp.html#setup) · [كتالوج الأدوات](https://a-m-t-tools.pages.dev/ar/mcp.html#tools) |
| Workflow | [Teach steps](https://a-m-t-tools.pages.dev/mcp.html#learn) · [Permissions and undo](https://a-m-t-tools.pages.dev/mcp.html#safety) | [تعليم الخطوات](https://a-m-t-tools.pages.dev/ar/mcp.html#learn) · [الصلاحيات والتراجع](https://a-m-t-tools.pages.dev/ar/mcp.html#safety) |
| CODE CHECK | [Discipline guide](https://a-m-t-tools.pages.dev/code-check.html#disciplines) · [Rule library](https://a-m-t-tools.pages.dev/code-check.html#sources) | [التخصصات](https://a-m-t-tools.pages.dev/ar/code-check.html#disciplines) · [مكتبة القواعد](https://a-m-t-tools.pages.dev/ar/code-check.html#sources) |

### MCP

Explore **70 Revit operations**, with input schemas, JSON examples and access flags. The compact list uses discovery and routing helpers, so the number of tools displayed by a client can differ. The application selector also covers **AutoCAD, 3ds Max, Navisworks, ETABS, SAFE, Excel, Word and PowerPoint**.

1. Open a test model, start MCP Host and connect the client. Start with read-only access.
2. Ask for the active model and view, then ask for door counts grouped by level.
3. To try an edit, choose approval before every change and request a preview. Review affected IDs, warnings and any dependent deletions. Apply only after checking the result. Undo support depends on the operation and application.

The bridge runs locally. Review your AI provider’s data policy before sharing project content. Saved Tools encountered a window error during a 3.1.1 spot check. Verify it in your environment.

### CODE CHECK

Run a read-only review for architecture, structure, electrical, HVAC, plumbing or model quality. Search **369 records** across SA, EG, INT and the additional Saudi 2024 and Egyptian 2025 structural editions. The internal review flag is set on 361 records, with 8 pending. This count describes reference records, not independently certified checks.

Example arguments for **amt_code_check** in an Egyptian structural model

~~~json
{"section":"str","code":"EG","structural_edition":"2025","status":"all","show_window":true}
~~~

Compare measured and required values and review missing model or analysis inputs with the responsible engineer. Export HTML, Excel or BCF and compare with a previous Excel report using the same scope.

## Install

1. Download **A-M-T-Setup** from the [latest release](https://github.com/abdallahmostafataha6-blip/A-M-T/releases/latest).
2. Verify the installer against the published release, close the target applications and run the setup.
3. Open Revit and use the **A-M-T** tab. Later updates: **Settings → Check for Updates** inside Revit.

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
3. Attach `A-M-T-Setup-x.y.z.exe`.
4. Write the notes: English first, then a line with only `---`, then Arabic. The website and the updater show the part in the reader's language.
5. Publish. The site, the changelog and `version.json` update by themselves.

### Changing a page

Edit the English page. If you add or change text, add its Arabic in `i18n/ar.json` (the Action lists any missing text in `i18n/missing.txt`). The Arabic page is rebuilt automatically after the push.

---

<p align="center">Developed by <a href="https://www.linkedin.com/in/abdallah-m0stafa/">Abdallah Mostafa</a> · © 2026 A-M-T</p>
