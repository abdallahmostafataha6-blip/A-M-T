// Writes into the pages what search engines and AI apps cannot see when it is only loaded by JavaScript.
//
//   node tools/build_static.mjs      (run before AND after tools/build_ar.py; running it again changes nothing)
//
// 1. release data from version.json: download link, version, size, SHA-256 (pages, README.md and i18n/ar.json)
// 2. the MCP tools and CODE CHECK rules, from reference-mcp.json / reference-rules.json, as plain HTML.
//    reference.js replaces that list with the searchable one in the browser.
// 3. canonical, hreflang and og:url without .html (Cloudflare Pages redirects /page.html to /page), and sitemap.xml
//    Links between pages are written without .html too, and hreflang is worked out from the page's own address.
// 4. page titles and descriptions from tools/seo.json (English and Arabic; the Arabic goes into i18n/ar.json)
// 5. llms.txt and llms-full.txt
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

process.chdir(path.join(path.dirname(fileURLToPath(import.meta.url)), '..'))
const SITE = 'https://a-m-t-tools.pages.dev'
const REPO = 'https://github.com/abdallahmostafataha6-blip/A-M-T'
const read = f => fs.readFileSync(f, 'utf8')
const write = (f, text) => { if (!fs.existsSync(f) || read(f) !== text) { fs.writeFileSync(f, text); console.log('updated ' + f) } }
const esc = v => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const htmlIn = dir => fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith('.html') && !f.startsWith('google')).map(f => path.posix.join(dir, f)) : []

const release = JSON.parse(read('version.json'))
const mcp = JSON.parse(read('reference-mcp.json'))
const rules = JSON.parse(read('reference-rules.json'))
const apps = { Revit: mcp.tools, ...Object.fromEntries(Object.entries(mcp.apps).map(([app, list]) =>
  [app, list.map(([name, read, description, ar]) => ({ name, read, description, ar }))])) }
const toolCount = Object.values(apps).reduce((n, list) => n + list.length, 0)
const V = release.version
const SIZE = (release.size / 1048576).toFixed(1) + ' MB'
const PACKAGE = release.package_url || release.installer
if (!/^\d+(\.\d+){1,3}$/.test(V) || !/^[0-9a-f]{64}$/.test(release.sha256) || !PACKAGE) throw Error('version.json is not complete')

// ---- 1. release data. The same changes are made in ar.json, so its keys keep matching the English pages.
const VER = '\\d+\\.\\d+(?:\\.\\d+)+'
function releaseData(text) {
  return text
    .replace(new RegExp('A-M-T-Setup-' + VER + '(?=\\.(?:zip|exe))', 'g'), 'A-M-T-Setup-' + V)
    .replace(new RegExp('(/releases/(?:download|tag)/V\\.)' + VER, 'g'), '$1' + V)
    .replace(new RegExp('(Manual installation required for )' + VER, 'g'), '$1' + V)
    .replace(new RegExp('(إصدار )' + VER + '(?= محتاج تثبيت)', 'g'), '$1' + V)
    .replace(new RegExp('((?:Download|## A-M-T|Download A-M-T) )' + VER + '(?=( ZIP| ·|["<]))', 'g'), '$1' + V)
    .replace(new RegExp('((?:تحميل A-M-T|تحميل ZIP لإصدار) )' + VER + '(?=["<])', 'g'), '$1' + V)
    .replace(new RegExp('(Open Revit and check version |افتح Revit واتأكد من رقم )' + VER, 'g'), '$1' + V)
    .replace(new RegExp('(data-amt=\\\\?"(?:version|version-text|release-title)\\\\?"[^>]*>[^<0-9]*)' + VER, 'g'), '$1' + V)
    .replace(/(data-amt=\\?"release-size\\?"[^>]*>)[\d.]+ MB/g, '$1' + SIZE)
    .replace(/\b[0-9a-f]{64}\b/g, release.sha256)
}
const arJson = text => releaseData(text)
  .replace(new RegExp('"((?:Version |الإصدار |A-M-T V )?)' + VER + '"', 'g'), '"$1' + V + '"')
  .replace(/"[\d.]+ MB"/g, '"' + SIZE + '"')

// ---- 2. catalogs
const sheets = { 'الباركينج': 'Parking', 'السلالم': 'Stairs', 'الدرابزين والهاندريل': 'Guards and handrails', 'الغرف': 'Rooms',
  'الإضاءة والتهوية': 'Lighting and ventilation', 'الطرقات واللوبي': 'Corridors', 'الأبواب': 'Doors', 'ذوي الهمم': 'Accessibility',
  'السلامة': 'Safety', 'الإنشائي': 'Structure', 'الكهرباء': 'Electrical', 'المباني التعليمية': 'Education', 'التكييف': 'HVAC',
  'الصحي': 'Plumbing', 'Structural': 'Structural editions' }
const values = r => Object.entries(r.values || {}).map(([k, v]) => k + ' = ' + JSON.stringify(v)).join(', ')
const params = t => Object.keys(t.inputSchema?.properties || {}).map(k => k + (t.inputSchema.required?.includes(k) ? '*' : '')).join(', ')
const bySheet = Object.groupBy(rules, r => r.sheet)

function toolsHtml(ar) {
  return Object.entries(apps).map(([app, list]) => `<details><summary>${esc(app)} · ${list.length} ${ar ? 'أداة' : 'tools'}</summary><ul>\n` +
    list.map(t => `<li><bdi dir="ltr"><code>${esc(t.name)}</code></bdi> · ${esc(ar && t.ar ? t.ar : t.description)}</li>`).join('\n') + '\n</ul></details>').join('\n')
}
function rulesHtml(ar) {
  return Object.entries(bySheet).map(([sheet, list]) => `<details><summary>${esc(ar ? (sheet === 'Structural' ? 'الإصدارات الإنشائية' : sheet) : sheets[sheet] || sheet)} · ${list.length} ${ar ? 'قاعدة' : 'rules'}</summary><ul>\n` +
    list.map(r => `<li><bdi dir="ltr"><code>${esc(r.id)}</code> ${esc(r.code)} · ${esc(r.key)}</bdi> · <span lang="ar" dir="rtl">${esc(r.item)}</span>` +
      (values(r) ? ` · <bdi dir="ltr">${esc(values(r))}</bdi>` : '') + (r.clause ? ` · ${esc(r.clause)}` : '') +
      (r.approved ? '' : ar ? ' · قيد المراجعة' : ' · pending review') + '</li>').join('\n') + '\n</ul></details>').join('\n')
}
function catalogs(text, ar) {
  return text.replace(/(<div data-reference="(mcp|rules)">)(?:\s*<p>[^<]*<\/p>\s*|<!--catalog-->[\s\S]*?<!--\/catalog-->)(<\/div>)/g,
    (_, open, kind, close) => open + '<!--catalog-->\n' + (kind === 'mcp' ? toolsHtml(ar) : rulesHtml(ar)) + '\n<!--/catalog-->' + close)
}

// ---- 3. addresses
const clean = url => url.replace(/\/index\.html$/, '/').replace(/\.html$/, '')
// also used on ar.json, where the quotes are escaped
const pageLinks = text => text.replace(/(href=\\?")(\/(?!Documentation\/|Assets\/)[^"\\#?]*\.html)(?=[#?"\\])/g, (_, start, url) => start + clean(url))
function addresses(text, file) {
  text = pageLinks(text.replace(new RegExp(SITE.replace(/\./g, '\\.') + '/[^"<>\\s)]*\\.html(?=["<)])', 'g'), clean))
  if (file) {
    const page = clean('/' + file.replace(/^ar\//, '')), to = { en: SITE + page, ar: SITE + '/ar' + page, 'x-default': SITE + page }
    text = text.replace(/(<link rel="alternate" hreflang="(en|ar|x-default)" href=")[^"]*/g, (_, start, lang) => start + to[lang])
  }
  const canonical = text.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
  return canonical ? text.replace(/(<meta property="og:url" content=")[^"]*/, '$1' + canonical) : text
}
const ABOUT = {
  alternateName: ['A-M-T Revit MCP', 'A-M-T Revit Plugin'],
  description: "A free Revit add-in with a local MCP server. An office teaches A-M-T its own workflow, saves its own tools and lets an AI app run them in the open Revit model. It includes a read-only CODE CHECK for Saudi, Egyptian and international rules.",
  featureList: ['Teach a workflow step by explaining it or by doing it in Revit', 'Save your own tools and run them again', `MCP server with ${toolCount} operations for ${Object.keys(apps).length} apps, ${apps.Revit.length} of them for Revit`, 'Short tool list that uses fewer tokens', `CODE CHECK with ${rules.length} rule records`, 'Revit ribbon tools for modeling, dimensions, sheets, finishes and export'],
}
const about = text => text.replace(/(<script type="application\/ld\+json">\s*)(\{[\s\S]*?\})(\s*<\/script>)/g, (all, open, body, close) => {
  const data = JSON.parse(body)
  return data['@type'] === 'SoftwareApplication' ? open + JSON.stringify({ ...data, ...ABOUT }) + close : all
})
const structured = text => about(text)
  .replace(new RegExp('("softwareVersion":\\s*")' + VER, 'g'), '$1' + V)
  .replace(/("@type":"SoftwareApplication"(?:(?!softwareVersion|<\/script>)[\s\S])*?"operatingSystem":"[^"]*")(?!,"softwareVersion")/g, '$1,"softwareVersion":"' + V + '"')

// ---- 4. titles and descriptions of the English pages; tools/build_ar.py translates them from ar.json
const attrText = v => esc(v).replace(/"/g, '&quot;')
const counts = { revit: apps.Revit.length, all: toolCount, apps: Object.keys(apps).length, rules: rules.length }
const seo = JSON.parse(read('tools/seo.json').replace(/\{(revit|all|apps|rules)\}/g, (_, k) => counts[k]))
function head(text, file) {
  const { title, description } = seo[file] || {}
  if (title) text = text.replace(/(<title>)[^<]*/, (_, a) => a + esc(title[0]))
    .replace(/(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*/g, (_, a) => a + attrText(title[0]))
  if (description) text = text.replace(/(<meta (?:property="og:description"|name="twitter:description"|name="description") content=")[^"]*/g, (_, a) => a + attrText(description[0]))
  return text
}
function seoArabic(text) {
  const known = JSON.parse(text).text, end = text.lastIndexOf('"\n }\n}')
  if (end < 0) throw Error('ar.json does not end as expected')
  const add = Object.values(seo).flatMap(p => Object.values(p)).filter(([en]) => !(en in known)).map(([en, ar]) => ',\n  ' + JSON.stringify(en) + ': ' + JSON.stringify(ar)).join('')
  return text.slice(0, end + 1) + add + text.slice(end + 1)
}
for (const f of Object.keys(seo)) if (!fs.existsSync(f)) throw Error('seo.json: no page ' + f)

for (const f of [...htmlIn('.'), ...htmlIn('guides'), ...htmlIn('ar'), ...htmlIn('ar/guides')])
  write(f, head(structured(addresses(catalogs(releaseData(read(f)), f.startsWith('ar/')), f)), f))
write('README.md', addresses(releaseData(read('README.md'))))
write('i18n/ar.json', seoArabic(pageLinks(arJson(read('i18n/ar.json')))))
JSON.parse(read('i18n/ar.json'))
write('sitemap.xml', addresses(read('sitemap.xml')))

// ---- 5. files for AI apps
const summary = `# A-M-T Revit MCP (Architectural Modeling Toolkit)

> A free Revit add-in with a local MCP server. An architecture or engineering office teaches A-M-T its own workflow steps, saves its own tools, and lets an AI app run them inside the open model. It also has a read-only CODE CHECK for Saudi, Egyptian and international rules, in English and Arabic.

- Version: ${V} (${release.released})
- System: Windows 10 and 11. Autodesk Revit 2023, 2024, 2025, 2026 and 2027
- MCP integrations: ${Object.keys(apps).join(', ')} (${toolCount} operations, ${apps.Revit.length} of them for Revit)
- CODE CHECK: ${rules.length} rule records. It helps a review and does not certify compliance
- Price: free. Source code of the add-in is not published
- Developer: Abdallah Mostafa

## What makes it different

- Workflow: teach a step by explaining it or by doing it while A-M-T watches. The step is saved as a function with its own check, for one engineer or the whole office, and runs again on the next project. The functions belong to the office that taught them.
- Project setup: the stage, LOD, disciplines and required sheets of a project are recorded, with the progress of each sheet.
- Saved tools: code that worked can be saved as a named tool with inputs, and used again without writing it again.
- Compact tool list: by default the AI app sees a short list and finds the other operations when it needs them, which keeps tool descriptions out of the conversation.
- Preview and approval: supported changes can be tried and rolled back first, and need the engineer's approval according to the settings.
`
write('llms.txt', summary + `
## Pages

- [MCP guide and tool list](${SITE}/mcp): connecting an AI app, permissions, teaching a workflow, every operation
- [CODE CHECK](${SITE}/code-check): disciplines, results and every rule
- [Revit tools](${SITE}/tools): the ribbon tools
- [Installation](${SITE}/guides/installation)
- [Download](${SITE}/download)
- [FAQ](${SITE}/faq)
- [Changelog](${SITE}/changelog)
- [Privacy](${SITE}/privacy)
- [Arabic site](${SITE}/ar/)
- [GitHub](${REPO})

## Data

- [All tools and rules in one text file](${SITE}/llms-full.txt)
- [Tools as JSON](${SITE}/reference-mcp.json)
- [Rules as JSON](${SITE}/reference-rules.json)
`)
const line = v => String(v ?? '').replace(/\s+/g, ' ').trim()
write('llms-full.txt', summary + '\n# MCP operations\n\nAn asterisk marks a required input.\n' +
  Object.entries(apps).map(([app, list]) => `\n## ${app} (${list.length})\n\n` + list.map(t =>
    `- ${t.name} [${t.read ? 'read' : 'change'}]: ${line(t.description)}${params(t) ? ' Inputs: ' + params(t) : ''}`).join('\n') + '\n').join('') +
  '\n# CODE CHECK rules\n\nLengths are in mm unless the rule says otherwise. Confirm every value with the responsible engineer and the original source.\n' +
  Object.entries(bySheet).map(([sheet, list]) => `\n## ${sheets[sheet] || sheet} (${list.length})\n\n` + list.map(r =>
    `- ${r.id} [${r.code}, ${r.use}] ${r.key}: ${line(r.item)}. ${values(r)}. ${[line(r.doc), line(r.clause)].filter(Boolean).join(', ')}${r.approved ? '' : '. Pending review'}`).join('\n') + '\n').join(''))
