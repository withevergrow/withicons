// @withicons/mcp — icon library logic shared by the MCP server (stdio + Lambda), the JSON API and the `withicons` CLI.
// No MCP SDK in here. Data comes from '#data' (files on disk for npm, inlined JSON for the Lambda bundle).
import { create, titleOf } from '../../search/src/engine.mjs'
import { loadData } from '#data'
import { rolesFor, ROLES, ROLE_LABELS } from '../../../forge/lib/palette-map.mjs'
import { paintModel, mainRoleOf, roleShares, resolveTheme, rankParts, paintsOf, HUE_ROLES } from './colour-model.mjs'
import STYLE_ROLES from '#style-roles'
import GUIDE from './style-guide.mjs'
import { is3dStyle, isBackdropStyle, styleMoves, motion3d, hasParts, MOVE_PROFILES } from '../../motion/src/meta.js'

export const FORMATS = ['svg', 'react', 'vue', 'svelte', 'angular', 'solid', 'html-class', 'web-component', 'data-uri']
export const FRAMEWORKS = ['react', 'vue', 'svelte', 'angular', 'solid', 'web-component', 'html-class', 'svg']
export const SITE = 'https://withicons.com'
export { previewSheet, PREVIEW_LIMITS } from './preview-sheet.mjs'   // the preview_icons sheet as SVG (preview-tool.mjs adds the PNG and the MCP tool)
const CDN = 'https://cdn.jsdelivr.net/npm/@withicons'

let state = null
export function data() {
  if (state) return state
  const d = loadData()
  const byName = new Map(d.meta.icons.map(i => [i.name, i]))
  state = { ...d, byName, engine: create(d.index), styleNames: d.meta.styles.map(s => s.name) }
  return state
}

export class IconError extends Error {
  constructor(message, extra) { super(message); this.name = 'IconError'; Object.assign(this, extra) }
}

const pascal = n => n.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join('')
const cap = s => s[0].toUpperCase() + s.slice(1)

export function checkStyle(style) {
  const { styleNames } = data()
  const s = (style || 'line').toLowerCase()
  if (!styleNames.includes(s)) throw new IconError(`Unknown style "${style}". Styles: ${styleNames.join(', ')}`, { code: 'unknown_style', styles: styleNames })
  return s
}
export function checkFormat(format) {
  const f = (format || 'svg').toLowerCase().replace(/^(html|class|classes|css)$/, 'html-class').replace(/^(wc|webcomponent|web)$/, 'web-component').replace(/^(datauri|data-url|uri)$/, 'data-uri').replace(/^(jsx|tsx|next|nextjs|preact)$/, 'react').replace(/^(solidjs|solid-js)$/, 'solid')
  if (!FORMATS.includes(f)) throw new IconError(`Unknown format "${format}". Formats: ${FORMATS.join(', ')}`, { code: 'unknown_format', formats: FORMATS })
  return f
}

// name or alias -> canonical name; throws IconError with candidates otherwise
export function resolveName(name) {
  const r = data().engine.resolve(String(name || ''))
  if (r.name) return r.name
  if (r.ambiguous) throw new IconError(`"${name}" is ambiguous: ${r.ambiguous.join(', ')}`, { code: 'ambiguous', candidates: r.ambiguous })
  const nearest = nearestNames(String(name || ''))
  throw new IconError(`No icon named "${name}".${nearest.length ? ` Did you mean: ${nearest.join(', ')}?` : ''}`, { code: 'unknown_icon', nearest })
}

// CSS variables -> their defaults (palette colours, --with-duo, --with-accent): for files, <img>, data URIs and rasterizers
export function flatten(s) {
  let p
  do { p = s; s = s.replace(/var\(\s*--[\w-]+\s*,\s*([^()]*?)\s*\)/g, '$1').replace(/var\(\s*--[\w-]+\s*\)/g, 'currentColor') } while (s !== p)
  return s
}
export const isPaletteStyle = style => !!(data().meta.styles.find(s => s.name === style) || {}).palette

// currentColor -> the ink, except inside an element with its own `color` (blueprint paints its accent strokes that way:
// color="var(--with-accent, …)" stroke="currentColor"), where currentColor is that colour
function inkCurrentColor(svg, ink) {
  return svg.replace(/<[a-zA-Z][^>]*>/g, tag => {
    if (!/currentColor/.test(tag)) return tag
    const own = /\scolor="([^"]*)"/.exec(tag)
    return own && !/currentColor/.test(own[1]) ? tag.replace(/(\s(?!color=)[\w:-]+=")currentColor"/g, `$1${own[1]}"`) : tag.replace(/currentColor/g, ink)
  })
}
export function svgOf(name, style, { size, color, strokeWidth, flat } = {}) {
  const d = data()
  let svg = d.svg(style)[name]
  if (!svg) throw new IconError(`"${name}" is not available in style "${style}"`, { code: 'missing_style' })
  if (flat) svg = stripMotion(flatten(svg))   // a flat SVG is a file: no motion hooks
  if (size && +size !== 24) svg = svg.replace(/^<svg([^>]*?) width="24" height="24"/, `<svg$1 width="${+size}" height="${+size}"`)
  if (color) svg = flat ? inkCurrentColor(svg, String(color).replace(/[^#\w(),.%\s-]/g, '')) : svg.replace(/currentColor/g, String(color).replace(/[^#\w(),.%\s-]/g, ''))
  if (strokeWidth) svg = svg.replace(/stroke-width="[\d.]+"/, `stroke-width="${+strokeWidth}"`)
  return svg
}

// Ready-to-paste code for one icon in one format.
export function snippet(name, style = 'line', format = 'svg', opts = {}) {
  style = checkStyle(style); format = checkFormat(format)
  const size = opts.size ? +opts.size : 24
  const P = pascal(name)
  const sub = style === 'line' ? '' : '/' + style
  const local = style === 'line' ? P : P + cap(style)
  const imp = pkg => style === 'line' ? `import { ${P} } from '@withicons/${pkg}'` : `import { ${P} as ${local} } from '@withicons/${pkg}${sub}'`
  const sizeAttr = size !== 24
  switch (format) {
    case 'svg': return svgOf(name, style, opts)
    case 'data-uri': {
      const svg = svgOf(name, style, { ...opts, color: opts.color || '#000', flat: true })
      return 'data:image/svg+xml,' + svg.replace(/"/g, "'").replace(/[\r\n%#{}<>]/g, c => encodeURIComponent(c))
    }
    case 'react':
    case 'solid':
      return `${imp(format)}\n\n<${local}${sizeAttr ? ` size={${size}}` : ''} />`
    case 'vue':
      return `<script setup>\n${imp('vue')}\n</script>\n\n<template>\n  <${local}${sizeAttr ? ` :size="${size}"` : ''} />\n</template>`
    case 'svelte':
      return `<script>\n  ${imp('svelte')}\n</script>\n\n<${local}${sizeAttr ? ` size={${size}}` : ''} />`
    case 'angular':
      return (style === 'line' ? `import { WithIconComponent, ${P} } from '@withicons/angular'` : `import { WithIconComponent } from '@withicons/angular'\nimport { ${P} as ${local} } from '@withicons/angular${sub}'`) +
        `\n\n// @Component({ imports: [WithIconComponent], ... })  then in the class: ${local} = ${local}\n<with-icon [icon]="${local}"${sizeAttr ? ` [size]="${size}"` : ''} />`
    case 'html-class':
      return `<script src="${CDN}/classes@latest/dist/with-loader.js" defer></script>\n\n<i class="with with-${name}${style === 'line' ? '' : ' with-' + style}"${sizeAttr ? ` style="font-size:${size}px"` : ''}></i>`
    case 'web-component':
      return `<script type="module" src="${CDN}/web@latest/dist/cdn.js"></script>\n\n<with-icon name="${name}"${style === 'line' ? '' : ` variant="${style}"`}${sizeAttr ? ` size="${size}"` : ''}></with-icon>`
  }
}

// one-line import for `withicons add` / snippets for several icons at once
export function importLine(names, framework = 'react', style = 'line') {
  style = checkStyle(style)
  const f = checkFormat(framework)
  const sub = style === 'line' ? '' : '/' + style
  const spec = names.map(n => style === 'line' ? pascal(n) : `${pascal(n)} as ${pascal(n)}${cap(style)}`).join(', ')
  switch (f) {
    case 'react': case 'vue': case 'svelte': case 'solid': return `import { ${spec} } from '@withicons/${f}${sub}'`
    case 'angular': return `import { WithIconComponent } from '@withicons/angular'\nimport { ${spec} } from '@withicons/angular${sub}'`
    case 'web-component': return `<script type="module" src="${CDN}/web@latest/dist/cdn.js"></script>`
    case 'html-class': return `<script src="${CDN}/classes@latest/dist/with-loader.js" defer></script>`
    default: return null
  }
}
export function usageLine(name, framework = 'react', style = 'line') {
  const f = checkFormat(framework)
  const local = style === 'line' ? pascal(name) : pascal(name) + cap(style)
  switch (f) {
    case 'react': case 'solid': case 'svelte': case 'vue': return `<${local} />`
    case 'angular': return `<with-icon [icon]="${local}" />`
    case 'web-component': return `<with-icon name="${name}"${style === 'line' ? '' : ` variant="${style}"`}></with-icon>`
    case 'html-class': return `<i class="with with-${name}${style === 'line' ? '' : ' with-' + style}"></i>`
    default: return null
  }
}

const REASON = { name: 'name', alias: 'alias', synonym: 'related word', tag: 'tag', category: 'category', description: 'description' }
// an exact match is what the query names (high) or a sound, direct match (medium: a spelling fix, a stem, a partial match
// that misses a modifier). What the engine only reached through a related concept ("bread" -> bakery icons, kind
// "concept") or guessed (low) is similar, not exact: it goes to `additional`, never into `results`.
const isExact = x => x.confidence === 'high' || (x.confidence === 'medium' && x.match.kind !== 'concept')
const ADDITIONAL_MAX = 5
const ADDITIONAL_POOL = 12   // extra ranked results fetched so loose ones cannot push exact matches out of the limit

// ---- no-match suggestions ("did you mean"): the engine's nearest names, kept only when they really are near ----
// engine.suggest ranks every name by distance and then pads with loosely related icons, so "nervous" got angry and
// arrow-left and "wheat" got thermometer and heart. A name passes the floor when the query (or one of its words) is
// near the name, one of its words or a one-word alias of 6+ letters (names first: aliases only when no name is near):
// the same compact spelling; most of the start of a name ("calend"); a name plus an ending ("thermometers"); or a typo
// away: a missing or extra letter, two letters swapped, a wrong letter only on words of 8+ ("calandar"; on short words
// it is another word: sheep / sleep, shark / share), two slips on a long word that starts the same, or two missing
// letters in one of 7 ("gaepd" -> gamepad). The first letter must agree: typos rarely hit it, and it keeps "wheat"
// away from "heat", "heart" and "wreath".
const compactOf = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '')
function osaDistance(a, b) {   // Damerau-Levenshtein (optimal string alignment): a swap of two letters costs 1
  const m = a.length, n = b.length
  let p2 = null, p1 = Array.from({ length: n + 1 }, (_, j) => j)
  for (let i = 1; i <= m; i++) {
    const cur = [i]
    for (let j = 1; j <= n; j++) {
      let v = Math.min(p1[j] + 1, cur[j - 1] + 1, p1[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, p2[j - 2] + 1)
      cur.push(v)
    }
    p2 = p1; p1 = cur
  }
  return p1[n]
}
function nearSpelling(q, t) {
  const lq = q.length, lt = t.length
  if (lq < 3 || lt < 3) return false
  if (q === t) return true
  // the start of a name with most of it typed ("calend"), or a name plus an ending ("thermometers")
  if (lq >= 4 && t.startsWith(q) && lq >= lt * 0.75) return true
  if (lt >= 5 && q.startsWith(t) && lt >= lq * 0.7) return true
  if (q[0] !== t[0] && !(q[0] === t[1] && q[1] === t[0])) return false
  const dist = osaDistance(q, t)
  if (dist === 1) {
    if (lq !== lt) return true   // a missing or an extra letter
    // same length: two letters swapped is a typo; one wrong letter is usually another word (sheep / sleep, shark / share)
    let i = 0
    while (q[i] === t[i]) i++
    return (q[i] === t[i + 1] && q[i + 1] === t[i]) || Math.min(lq, lt) >= 8
  }
  const longest = Math.max(lq, lt)
  return dist === 2 && q[1] === t[1] && (longest >= 8 || (longest >= 7 && Math.abs(lq - lt) === 2))
}
// 1: near the name or one of its words; 2: near a one-word alias only; 0: not near
function nearRank(forms, name) {
  const words = name.split('-').filter(w => w.length >= 3)
  if (forms.some(q => [compactOf(name), ...words].some(t => nearSpelling(q, t)))) return 1
  const ic = data().byName.get(name)
  const aliases = ((ic && ic.aliases) || []).filter(a => /^[a-z0-9]{6,}$/i.test(a)).map(a => a.toLowerCase())   // 6+ letters: "sing" is not a typo of "swing", "comet" is not "comment"
  return forms.some(q => q.length >= 6 && aliases.some(t => nearSpelling(q, t))) ? 2 : 0
}
// names close to the query, closest kind first: when some are near by name, aliases are left out ("keybord" is a letter
// from the alias "keyword" of tag, but keyboard is what was typed)
function nearNames(query, max = 5) {
  const words = String(query).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)
  const forms = [...new Set([words.join(''), ...words.filter(w => w.length >= 5)])]
  const ranked = data().engine.suggest(query, 15).map(n => [n, nearRank(forms, n)]).filter(x => x[1])
  const best = Math.min(...ranked.map(x => x[1]))
  return ranked.filter(x => x[1] === best).map(x => x[0]).slice(0, max)
}

// the "nearest" icons of an unknown word: what it means (exact search hits) plus names really near its spelling; never the
// engine's padding ("sheep" -> moon, radar, table)
function nearestNames(q, hits) {
  const found = hits || (q.trim() ? data().engine.search(q, { limit: 8 }) : [])
  return [...new Set([...found.filter(isExact).map(h => h.name), ...nearNames(q)])].slice(0, 5)
}

// format "none" (also "names"): a result carries no snippet at all, in structuredContent or in the text block
const isNoCode = f => /^(none|names?)$/i.test(String(f == null ? '' : f).trim())
export function searchIcons({ query, limit = 10, style, category, format = 'react' } = {}) {
  const d = data()
  const st = style ? checkStyle(style) : null
  const noCode = isNoCode(format)
  const fmt = noCode ? 'none' : checkFormat(format)
  const lim = Math.max(1, Math.min(100, +limit || 10))
  if (category && !d.meta.categories.some(c => c.name === category)) throw new IconError(`Unknown category "${category}". Categories: ${d.meta.categories.map(c => c.name).join(', ')}`, { code: 'unknown_category' })
  const q = String(query || '')
  // one call: ranked results with a calibrated confidence, the best matches the category filter hid, and the
  // spelling the engine understood
  const r = d.engine.query(q, { limit: lim + ADDITIONAL_POOL, category, style: st || undefined })
  const useStyle = st || r.parsed.style || 'line'
  const results = r.results.filter(isExact).slice(0, lim)
  // beside real matches, low-confidence guesses are noise ("trash can" -> calendar-x via "cancel"): they are offered only
  // when nothing matches exactly, where a guess is better than silence
  const similar = r.results.filter(x => !isExact(x) && (!results.length || x.confidence !== 'low')).slice(0, ADDITIONAL_MAX)
  // "Showing results for ...": only when the top result needed a spelling correction
  const dym = results.length && results[0].match.typo ? r.didYouMean || null : null
  const hint = results.length ? null
    : similar.length ? `No exact match for "${q}". The additional results are only loosely related: use one only if it fits, or try a simpler or more general word, or browse a category (list_categories).`
    : browseHint(r.parsed.category)
  return {
    query, style: useStyle, format: fmt, count: results.length,
    ...(results.length ? {} : { noExactMatch: true }),
    confidence: results.length ? results[0].confidence : null,
    ...(dym ? { didYouMean: dym } : {}),
    ...(hint ? { hint } : {}),
    results: results.map(x => ({
      name: x.name, title: x.title, category: x.category, ...(noCode ? {} : { score: x.score }), confidence: x.confidence,
      reason: `matched ${REASON[x.match.field]} "${x.match.term}"${x.match.typo ? ' (typo-tolerant)' : ''}`,
      ...(noCode ? {} : { match: x.match }),
      // every exact match carries a snippet; format "none" leaves it out (names, titles, reasons and urls only)
      ...(noCode ? {} : { snippet: snippet(x.name, useStyle, fmt) }),
      url: `${SITE}/icons/${x.name}.html`,
    })),
    // similar icons, clearly apart from the matches and short (no snippet: get_icon returns the code of the one that fits)
    ...(similar.length ? { additional: similar.map(x => ({
      name: x.name, title: x.title, category: x.category, ...(noCode ? {} : { score: x.score }), confidence: x.confidence, ...(x.weak ? { weak: true } : {}),
      reason: `matched ${REASON[x.match.field]} "${x.match.term}" (loosely related${x.confidence === 'low' ? ', low confidence' : ''})`,
      url: `${SITE}/icons/${x.name}.html`,
    })) } : {}),
    // a category filter hid stronger matches: name them so the caller can widen the search
    ...(r.outside && r.outside.length ? { outside: r.outside.map(x => ({ name: x.name, title: x.title, category: x.category, ...(noCode ? {} : { score: x.score }), confidence: x.confidence, url: `${SITE}/icons/${x.name}.html` })) } : {}),
    // names one typo away from the query, above a similarity floor (nearNames); never the engine's padding
    suggestions: results.length || similar.length ? [] : nearNames(q),
  }
}

// includePalettes: false leaves out colors.suggestions (the 20-30 palette ids) and keeps a one-line hint instead
// theme: brand colours resolved onto this icon's own roles in this style (themeColors); not with a palette
export function getIcon({ name, style = 'line', format = 'svg', size, color, strokeWidth, flat, palette, colors, theme, includePalettes = true } = {}) {
  const canonical = resolveName(name)
  style = checkStyle(style); format = checkFormat(format)
  const m = data().byName.get(canonical)
  const mo = motionFor(canonical)
  const pal = isPaletteStyle(style)
  const vars = colorVars(canonical, style)
  const custom = colors && typeof colors === 'object' && Object.keys(colors).length
  let themed = null
  if (theme != null && theme !== '') {
    if (palette) throw new IconError('theme and palette both recolour the icon: pass one (theme for brand colours, palette for a set picked for this icon).', { code: 'theme_and_palette' })
    themed = themeColors(canonical, style, theme)
  }
  // with a palette, `color` is the ink (unless colors.ink says otherwise); a theme's colours come first, colors win
  const roleCols = themed ? { ...themed.colors, ...(color ? { ink: color } : {}), ...(colors || {}) } : color ? { ink: color, ...(colors || {}) } : colors
  const applied = palette || custom || themed ? applyColors(canonical, style, { palette, colors: roleCols }) : null
  const notes = []
  let code
  if (applied) {
    code = paletteSnippet(canonical, style, format, { size, strokeWidth, flat }, applied)
    if (format === 'html-class' && vars.length) notes.push('CSS-class icons bake their colours into a data URI, so only the ink (color) applies there; use svg, web-component or a framework format for the full palette.')
    if (!vars.length && (palette || Object.keys(colors || {}).some(k => String(k).toLowerCase() !== 'ink'))) notes.push(`The ${style} style draws "${canonical}" in one colour (the ink), so only the palette's ink applies. Multi-colour styles for this icon: ${multiColourStyles(canonical).join(', ')}.`)
    for (const t of tonesOf(canonical, style, applied)) notes.push(toneText(style, t.role, [canonical], t.opacity))
    if (themed && themed.inkLeads && !color && !(colors && colors.ink)) notes.push(inkLeadText(style, [canonical]))
  } else code = snippet(canonical, style, format, { size, color, strokeWidth, flat })
  // one-colour styles: the note above says it once (no second, per-role warning)
  const warning = vars.length ? colorWarning(canonical, style, applied) : null
  const list = iconPalettes(canonical).list
  return {
    name: canonical, ...(canonical !== String(name) ? { requested: String(name) } : {}),
    title: titleOf(canonical), category: m.category, style, format, size: size ? +size : 24,
    code,
    ...(applied ? { appliedPalette: applied } : {}),
    ...(themed ? { appliedTheme: { theme: themed.theme, parts: themed.parts, exact: themed.exact, exactShare: themed.exactShare, ...(themed.inkLeads ? { inkLeads: true } : {}) } } : {}),
    url: `${SITE}/icons/${canonical}.html`,
    ...(pal ? { palette: (data().meta.styles.find(s => s.name === style) || {}).vars || {} } : {}),
    ...(vars.length ? {
      colors: {
        note: 'Every colour is a CSS variable with a default (override any of them on the icon or a parent); the ink follows currentColor. Recolour with palette: "<id>" (one of suggestions), colors: { c1: "#hex", ink: "#hex", ... }, or theme: { primary: "#hex", ... } for brand colours (put on this icon\'s own parts); flat: true bakes the colours into the file (for <img>, Figma, slides). list_palettes shows every palette\'s colours.',
        variables: vars,
        // the colour role that paints the largest visible part of the icon in this style (measured on the render)
        mainRole: mainRole(canonical, style).role,
        roleAreas: roleAreas(canonical, style),
        palettes: list.length,
        ...(includePalettes ? { suggestions: list.map(p => ({ id: p.id, name: p.name, tags: p.tags })) }
          : { hint: `${list.length} palettes picked for ${canonical}: list_palettes(name: "${canonical}", style: "${style}") or get_icon(..., include_palettes: true) lists them.` }),
      },
    } : {}),
    ...(notes.length ? { notes } : {}),
    ...(warning ? { warnings: [warning] } : {}),
    motion: mo ? {
      intent: mo.intent, loop: mo.loop && mo.loop.preset, hover: mo.hover && mo.hover.preset,
      alt: (mo.alt || []).map(a => a.preset), swap: (mo.swap || []).map(s => s.to + (s.effect ? ` (${s.effect})` : '')),
      howTo: 'animate_icon(name, trigger: loop|hover|once|inview|swap, format) returns paste-ready code (@withicons/motion).',
    } : null,
  }
}

export function resolveIcon(name) {
  const r = data().engine.resolve(String(name || ''))
  if (r.name) {
    const m = data().byName.get(r.name)
    return { status: 'resolved', name: r.name, ...(r.alias ? { via: 'alias', alias: r.alias } : { via: 'name' }), title: titleOf(r.name), category: m.category, aliases: m.aliases }
  }
  if (r.ambiguous) return { status: 'ambiguous', candidates: r.ambiguous }
  // not a name or alias: ask the search engine what the word means (synonyms, tags, everyday words, typos),
  // so "favourites" -> star / heart and "orders" -> receipt, not names that merely look alike
  const q = String(name || '')
  const hits = q.trim() ? data().engine.search(q, { limit: 8 }) : []
  const dym = q.trim() ? data().engine.didYouMean(q) : null
  const strong = h => !h.match.typo && h.confidence !== 'low' && (h.match.kind === 'exact' || h.match.kind === 'stem') && RESOLVE_FIELDS.has(h.match.field) && h.score >= 55
  const nearest = nearestNames(q, hits)
  if (hits.length && strong(hits[0])) {
    const top = hits[0], m = data().byName.get(top.name)
    // other icons that carry the same word as a whole entry, about as strongly ("favourites": star and heart, not a "favourites playlist")
    const span = s => String(s).split(/[^a-z0-9]+/i).filter(Boolean).length
    const candidates = hits.filter(h => strong(h) && h.score >= 0.85 * top.score && span(h.match.term) <= span(q)).map(h => h.name)
    return {
      status: 'synonym', name: top.name, via: top.match.field, term: top.match.term, title: titleOf(top.name), category: m.category, aliases: m.aliases,
      ...(candidates.length > 1 ? { candidates } : {}), nearest,
      note: `"${q}" is not an icon name or alias; it means ${candidates.length > 1 ? candidates.join(' / ') : top.name} (matched ${REASON[top.match.field]} "${top.match.term}"). Use the canonical name.`,
    }
  }
  return { status: 'unknown', nearest, ...(dym ? { didYouMean: dym } : {}), ...(nearest.length ? {} : { hint: browseHint() }) }
}
const RESOLVE_FIELDS = new Set(['name', 'alias', 'synonym', 'tag'])
const browseHint = (cat) => `No icon for this.${cat ? ` The query names the "${cat}" category: list_categories / withicons categories ${cat} shows every icon in it.` : ''} Browse a category instead (MCP: list_categories; CLI: withicons categories <name>): ${data().meta.categories.map(c => c.name).join(', ')}.`

// Smallest size a style reads well at (the skill's "Choose the style" rules): interface styles 16 px, creative and
// palette styles 32 px, the role-named studio / storybook styles (--with-<style>-c1 ...) 48 px.
const SLOT_STYLES = new Set(['glass', 'kawaii', 'sticker', 'pixel', 'retro'])
function minSizeOf(s) {
  if (s.kind === 'universal') return 16
  // the slot-coloured palette styles stay 32 px even where a hand-drawn icon (people, snowman, piggy bank) adds role variables
  if (SLOT_STYLES.has(s.name)) return 32
  if (s.palette && Object.keys(s.vars || {}).some(v => /-c1$/.test(v))) return 48
  return 32
}
const ON_DARK_INK = 'Drawn in currentColor: on a dark background set a light color (e.g. color: #f1f5f9).'
const ON_DARK_PALETTE = 'The fills keep their own colours; the outline ink follows currentColor, so set a light color on dark backgrounds, or apply a palette tagged "on-dark" (list_palettes with tag: "on-dark").'
export function listStyles() {
  return data().meta.styles.map(s => ({
    name: s.name, title: s.title, kind: s.kind, description: s.description, default: s.name === 'line',
    group: groupOf(s.name).title, ...(((GUIDE.styles || {})[s.name] || {}).good ? { goodFor: GUIDE.styles[s.name].good } : {}),
    minSize: minSizeOf(s), onDark: s.palette ? ON_DARK_PALETTE : ON_DARK_INK,
    ...(is3dStyle(s.name) ? { motion3d: true } : {}),
    ...(s.palette ? { palette: true, vars: s.vars || {} } : {}),
    ...(styleColours(s.name) ? { colours: styleColours(s.name) } : {}),
  }))
}

export function listCategories(category) {
  const d = data()
  if (category) {
    const c = d.meta.categories.find(x => x.name === String(category).toLowerCase())
    if (!c) throw new IconError(`Unknown category "${category}". Categories: ${d.meta.categories.map(c => c.name).join(', ')}`, { code: 'unknown_category' })
    return { category: c.name, count: c.count, icons: d.meta.icons.filter(i => i.category === c.name).map(i => ({ name: i.name, title: titleOf(i.name), description: i.description })) }
  }
  return { total: d.meta.icons.length, categories: d.meta.categories.map(c => ({ name: c.name, count: c.count, examples: d.meta.icons.filter(i => i.category === c.name).slice(0, 6).map(i => i.name) })) }
}

export function info() {
  const d = data()
  const m = motionData()
  const pal = Object.values(paletteStore().icons)
  return { version: d.meta.version, icons: d.meta.icons.length, styles: d.styleNames, groups: styleGroups().map(g => ({ id: g.id, title: g.title, styles: g.styles })), uses: styleUses().map(u => ({ id: u.id, title: u.title, styles: u.styles })), paletteStyles: d.meta.styles.filter(s => s.palette).map(s => s.name), formats: FORMATS, site: SITE, animated: Object.keys(m.icons).length, palettes: pal.reduce((n, x) => n + x.p.length, 0) }
}

// ---------------------------------------------------------------- colour palettes (@withicons/core/palettes)
// Data: dist/data/palettes.json, written by forge/lib/emit-mcp.mjs from @withicons/core's dist/palettes/** (20-30 palettes
// picked per icon, forge/PALETTES.md). A palette gives colours to roles (ink, c1..c4, tint, accent, shadow, shine, edge);
// forge/lib/palette-map.mjs maps the roles to the --with-* variables one icon uses in one style.
export const PALETTE_ROLES = ROLES
function paletteStore() {
  const d = data()
  const st = typeof d.palettes === 'function' ? d.palettes() : null
  return st && st.icons ? st : { roles: [], roleLabels: {}, tags: [], icons: {} }
}
const paletteCache = new Map()
function iconPalettes(name) {
  if (paletteCache.has(name)) return paletteCache.get(name)
  const st = paletteStore(), e = st.icons[name]
  const r = e ? {
    auto: !!e.auto,
    list: e.p.map(([id, nm, tags, cols]) => ({ id, name: nm, tags, colors: Object.fromEntries(st.roles.map((role, i) => [role, cols[i]]).filter(([, v]) => v)) })),
  } : { auto: true, list: [] }
  paletteCache.set(name, r)
  return r
}
const DEF_RE = /var\(\s*(--with-[\w-]+)\s*,\s*([^()]*?)\s*\)/g
// the --with-* colour variables one icon uses in one style: [{ var, role, label, default }] (empty = one colour, the ink)
export function colorVars(name, style) {
  const svg = svgOf(name, style)
  const roles = rolesFor(svg), defaults = {}
  for (const m of svg.matchAll(DEF_RE)) if (!(m[1] in defaults)) defaults[m[1]] = m[2]
  return Object.keys(defaults).map(v => ({ var: v, role: roles[v] || null, label: roles[v] ? ROLE_LABELS[roles[v]] : null, default: defaults[v] }))
}
// styles in which this icon has more than one colour
export function multiColourStyles(name) {
  // the Lambda data layer precomputes this table (same test), so it never reads every style's SVG file for one answer
  if (typeof data().multiColour === 'function') return data().multiColour(name)
  return data().styleNames.filter(st => { try { return /var\(\s*--with-/.test(svgOf(name, st)) } catch { return false } })
}
const HEX = /^#?(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i
function cleanColor(v, what) {
  const s = String(v == null ? '' : v).trim()
  if (HEX.test(s)) return s[0] === '#' ? s : '#' + s
  if (/^[a-z]{3,24}$/i.test(s)) return s.toLowerCase()   // CSS named colour (red, rebeccapurple, transparent)
  throw new IconError(`Invalid colour for ${what}: "${v}". Use hex (#e11d48) or a CSS colour name.`, { code: 'invalid_color' })
}
// palette id (or name) and/or role colours -> what to apply to one icon in one style
export function applyColors(name, style, { palette, colors } = {}) {
  let base = null
  if (palette) {
    const { list } = iconPalettes(name)
    const want = String(palette).trim().toLowerCase()
    base = list.find(p => p.id === want) || list.find(p => p.name.toLowerCase() === want)
    if (!base) throw new IconError(`"${name}" has no palette "${palette}".${list.length ? ` Palettes: ${list.map(p => p.id).join(', ')}` : ''}`, { code: 'unknown_palette', palettes: list.map(p => p.id) })
  }
  const roleColors = {}, direct = {}
  for (const [k, v] of Object.entries(colors && typeof colors === 'object' ? colors : {})) {
    if (v == null || v === '') continue
    const key = String(k).trim()
    if (ROLES.includes(key.toLowerCase())) roleColors[key.toLowerCase()] = cleanColor(v, key)
    else if (/^--with-[\w-]+$/.test(key)) direct[key] = cleanColor(v, key)
    else throw new IconError(`Unknown colour role "${k}". Roles: ${ROLES.join(', ')} (or a --with-* variable name).`, { code: 'unknown_role', roles: ROLES })
  }
  const merged = { ...(base ? base.colors : {}), ...roleColors }
  const vars = {}
  const svg = svgOf(name, style), roleMap = rolesFor(svg)
  for (const [v, role] of Object.entries(roleMap)) if (merged[role]) vars[v] = merged[role]
  Object.assign(vars, direct)
  // colours that change nothing here: a role this style does not paint this icon with, or a variable it does not use
  const used = [...new Set(['ink', ...Object.values(roleMap).filter(Boolean)])]
  const present = new Set([...svg.matchAll(/var\(\s*(--with-[\w-]+)/g)].map(m => m[1]))
  const ignored = [...Object.keys(roleColors).filter(r => !used.includes(r)), ...Object.keys(direct).filter(v => !present.has(v))]
  const color = merged.ink || null
  const decl = [...(color ? [`color: ${color}`] : []), ...Object.entries(vars).map(([k, v]) => `${k}: ${v}`)].join('; ')
  const tweaked = Object.keys(roleColors).length || Object.keys(direct).length
  const id = base ? base.id + (tweaked ? '-custom' : '') : 'custom'
  const className = `icon-${name}-${id}`
  return { ...(base ? { id: base.id, name: base.name, tags: base.tags } : { id: 'custom' }), colors: merged, vars, color, inlineStyle: decl, className, css: `.${className} { ${decl}; }`, usedRoles: used, ...(ignored.length ? { ignored } : {}) }
}
// bake applied colours into SVG markup: var(--with-x, d) -> chosen colour, currentColor -> ink, other variables -> defaults
/** A warning for colours that applyColors() could not use on this icon in this style (null when every one applies). */
export function colorWarning(name, style, applied) {
  if (!applied || !applied.ignored || !applied.ignored.length) return null
  const list = applied.ignored.map(k => `"${k}"`).join(', ')
  const roles = applied.usedRoles || ['ink']
  return `${list} ${applied.ignored.length === 1 ? 'changes' : 'change'} nothing on ${name} in the ${style} style: it is painted with ${roles.join(', ')}` +
    (roles.length > 1 ? '.' : ` only. Multi-colour styles for ${name}: ${multiColourStyles(name).join(', ')}.`)
}

/**
 * Colour notes for a whole command (several icons and/or styles), one line each instead of one per icon:
 *   entries: [{ name, style, applied }] (applied = applyColors() for that icon in that style, or null)
 *   o.keys:  the colours the user set by hand (role names or --with-* variables; the ink is left out: it always applies)
 *   o.palette: a palette was given; o.label(key) -> how to name a key ("--accent" for the CLI, "colors.accent" for MCP)
 * -> { notes, warnings }:
 *   - one-colour styles, when a palette or a non-ink colour was set: ONE note naming the styles and icons
 *   - per key: nothing when it applies everywhere; "<key> applies to: phone-call (14 others don't use it)" when it
 *     applies to some (a note: never discourage a colour that works somewhere); a warning when it applies to none.
 */
export function colorSummary(entries, { keys = [], palette = false, label = k => (k.startsWith('--') ? k : '--' + k) } = {}) {
  const notes = [], warnings = []
  const set = keys.filter(k => k !== 'ink')
  const multi = [], one = []
  for (const e of entries) (isMultiColour(e.name, e.style) ? multi : one).push(e)
  const styles = [...new Set(entries.map(e => e.style))]
  const who = e => styles.length > 1 ? `${e.name} (${e.style})` : e.name
  const listOf = (xs, n = 6) => xs.length <= n ? xs.join(', ') : `${xs.slice(0, n).join(', ')} and ${xs.length - n} more`
  if (one.length && (palette || set.length)) {
    const st = [...new Set(one.map(e => e.style))], nm = [...new Set(one.map(e => e.name))]
    const what = set.length ? ` (${set.map(label).join(', ')} ${set.length > 1 ? 'change' : 'changes'} nothing there)` : ''
    notes.push(`${st.join(', ')} ${st.length === 1 ? 'draws' : 'draw'} ${listOf(nm)} in one colour, so only the ${palette ? "palette's " : ''}ink applies${what}. ` +
      `Multi-colour styles: ${multiColourStyles(nm[0]).join(', ')}`)
  }
  // brand themes: how many icons show primary unmixed, and where it is one tone of several
  const themed = entries.filter(e => e.theme)
  if (themed.length) {
    const exact = themed.filter(e => e.theme.exact), shaded = [...new Set(themed.filter(e => !e.theme.exact).map(e => e.style))]
    notes.push(`theme: primary shows exactly (unmixed) on ${exact.length} of ${themed.length} ${themed.length === 1 ? 'icon' : 'icons'}` +
      (shaded.length ? `; ${shaded.join(', ')} ${shaded.length === 1 ? 'shades' : 'shade'} it (gradients, see-through tones or shading), so the brand hex is one tone of several there` : '') +
      '. colorReport names the part each colour went on.')
    for (const k of ['secondary', 'tertiary']) {
      const unused = themed.filter(e => e.theme.theme && e.theme.theme[k] && !e.theme.parts[k])
      if (unused.length) notes.push(`theme.${k} has no part of its own on ${listOf([...new Set(unused.map(who))])} (fewer colour parts there).`)
    }
    const inked = themed.filter(e => e.theme.inkLeads)
    for (const st of [...new Set(inked.map(e => e.style))]) notes.push(inkLeadText(st, [...new Set(inked.filter(e => e.style === st).map(e => e.name))], listOf))
  }
  // a colour painted only as a see-through tone (duo's c1 at 20%) shows much lighter than the hex that was set
  const tones = new Map()
  for (const e of multi) for (const t of tonesOf(e.name, e.style, e.applied)) {
    const k = `${e.style}|${t.role}|${t.opacity}`
    if (!tones.has(k)) tones.set(k, { style: e.style, role: t.role, opacity: t.opacity, names: [] })
    tones.get(k).names.push(e.name)
  }
  for (const t of tones.values()) notes.push(toneText(t.style, t.role, [...new Set(t.names)], t.opacity, listOf))
  if (!multi.length) return { notes, warnings }
  for (const k of set) {
    const yes = multi.filter(e => e.applied && !(e.applied.ignored || []).includes(k)), no = multi.filter(e => !yes.includes(e))
    if (!no.length) continue
    if (yes.length) {
      notes.push(`${label(k)} applies to: ${listOf(yes.map(who))} (${no.length} other${no.length === 1 ? " doesn't" : "s don't"} use it)`)
      continue
    }
    if (multi.length === 1) { const e = multi[0]; warnings.push(colorWarning(e.name, e.style, { ...e.applied, ignored: [k] }).replace(`"${k}"`, label(k))); continue }
    const roles = [...new Set(multi.flatMap(e => (e.applied && e.applied.usedRoles) || ['ink']))]
    warnings.push(`${label(k)} changes nothing on ${listOf([...new Set(multi.map(who))])}${styles.length === 1 ? ` in the ${styles[0]} style` : ''}: ` +
      `they are painted with ${roles.join(', ')}. withicons palettes <name> --style <style> (MCP list_palettes) shows each icon's roles.`)
  }
  return { notes, warnings }
}
const isMultiColour = (name, style) => /var\(\s*--with-/.test(svgOf(name, style))

// hue roles that received a colour but are painted only as a see-through tone on this icon (duo's c1 at 20%):
// [{ role, opacity }]; under half opacity the colour shows much lighter than the hex that was set
function tonesOf(name, style, applied) {
  if (!applied || !applied.vars) return []
  const svg = svgOf(name, style), roles = rolesFor(svg), how = paintsOf(svg)
  const got = new Set(Object.keys(applied.vars).map(v => roles[v]).filter(r => HUE_ROLES.includes(r)))
  return [...got].filter(r => how[r] && !how[r].solid && !how[r].gradient && how[r].tone && how[r].opacity < 0.5)
    .map(r => ({ role: r, opacity: Math.round(how[r].opacity * 100) / 100 }))
}
const toneText = (style, role, names, opacity, listOf = xs => xs.join(', ')) =>
  `${style} paints ${role} on ${listOf(names)} as a see-through tone (about ${Math.round(opacity * 100)}% opacity), so that colour shows much lighter than the hex you set; ` +
  'the outline is the ink (color). For a full-strength fill pick a style that paints it solid (list_styles: colours.roles).'

const inkLeadText = (style, names, listOf = xs => xs.join(', ')) =>
  `${style} draws ${listOf(names)} mostly in the ink (the outline colour): the theme keeps the style's ink so every icon of a set matches; theme.ink (or color) colours it.`

// ---------------------------------------------------------------- the colour roles of each style (list_styles)
// Read at bundle time from every icon each style renders (forge/lib/emit-mcp.mjs, colour-model.mjs styleColourTable).
const PAINT_WORD = { solid: 'a solid', gradient: 'gradient' }
const roleText = (r, total) => `${r.role} = ${r.paints === 'tone' ? `a ${Math.round((r.opacity || 0) * 100)}% tone` : PAINT_WORD[r.paints] || r.paints} ${r.as}` +
  (r.icons < total ? ` (${r.icons} of ${total} icons)` : '')
/**
 * What colours a style really paints, from its rendered icons: { icons, roles: [{ role, label, vars, icons, paints, as,
 * opacity? }], inkFollowsColor, exact, exactShare, summary } (null without the table). roles is empty for one-colour styles.
 */
export function styleColours(style) {
  const t = (STYLE_ROLES || {})[style]
  if (!t) return null
  const hue = t.roles.filter(r => r.role !== 'ink')
  return {
    icons: t.icons,
    roles: t.roles.map(r => ({ role: r.role, label: ROLE_LABELS[r.role] || null, vars: r.vars, icons: r.icons, paints: r.paints, as: r.as, ...(r.opacity != null ? { opacity: r.opacity } : {}) })),
    inkFollowsColor: t.currentColor > 0,
    // a theme's primary shows unmixed on most of what it paints (flat styles); else it is one tone of several
    exact: !!t.exact, exactShare: t.exactShare,
    summary: hue.length ? hue.map(r => roleText(r, t.icons)).join(', ') : 'one colour: the ink (color / currentColor)',
  }
}
/** styles a theme's primary shows exactly in (flat), and the ones that shade it (gradients, tones, shading) */
export function brandExactness() {
  const exact = [], shaded = []
  for (const s of data().styleNames) { const c = styleColours(s); (c && c.exact ? exact : shaded).push(s) }
  return { exact, shaded }
}

// ---------------------------------------------------------------- brand themes
export const THEME_KEYS = ['primary', 'secondary', 'tertiary', 'ink']
const THEME_HEX = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i
/**
 * "#hex" or { primary, secondary?, tertiary?, ink? } -> the same with clean #rrggbb values (IconError otherwise).
 * o.partial: primary may be left out (a per-icon override of a theme).
 */
export function checkTheme(theme, { partial = false, what = 'theme' } = {}) {
  const t = typeof theme === 'string' ? { primary: theme } : theme
  if (!t || typeof t !== 'object' || Array.isArray(t)) throw new IconError(`${what}: give a hex colour ("#0ea5e9") or { primary, secondary?, tertiary?, ink? }`, { code: 'invalid_theme', keys: THEME_KEYS })
  const out = {}
  for (const [k, v] of Object.entries(t)) {
    if (v == null || v === '') continue
    if (!THEME_KEYS.includes(k)) throw new IconError(`${what}: unknown key "${k}". Keys: ${THEME_KEYS.join(', ')} (hex colours).`, { code: 'invalid_theme', keys: THEME_KEYS })
    const m = THEME_HEX.exec(String(v).trim())
    if (!m) throw new IconError(`${what}.${k}: "${v}" is not a hex colour (e.g. #0ea5e9)`, { code: 'invalid_color' })
    out[k] = '#' + (m[1].length === 3 ? m[1].split('').map(c => c + c).join('') : m[1]).toLowerCase()
  }
  if (!partial && !out.primary) throw new IconError(`${what} needs primary (a hex colour, e.g. "#0ea5e9")`, { code: 'invalid_theme', keys: THEME_KEYS })
  return out
}
/**
 * Brand colours onto ONE icon in ONE style, through its own roles (colour-model.mjs resolveTheme): primary on the part
 * that paints the largest area, secondary on the next, tertiary on the third; the other parts, tint, shadow and edge in
 * their default lightness but the primary's hue; the ink where it is the drawing (one-colour styles, duo, blueprint).
 * -> { colors (for applyColors), parts: { primary: 'c2', ... }, exact, exactShare, theme }
 */
export function themeColors(name, style, theme, { shades } = {}) {
  const canonical = resolveName(name)
  style = checkStyle(style)
  const t = checkTheme(theme)
  const r = resolveTheme(svgOf(canonical, style), t, { model: modelOf(canonical, style), inkDraws: !isPaletteStyle(style), shades })
  return { ...r, theme: t }
}
/**
 * A palette of `donor` worn by an icon that lacks it (export with a palette several icons share only in part): the donor's
 * colours go on the icon's parts by size, as a theme (the donor's largest part's colour on the icon's largest part ...),
 * never role by role, plus the palette's ink, tint, shadow, shine and edge. One-colour styles take the palette's ink.
 * -> { colors (for applyColors), parts: { <icon role>: <donor role> }, from, palette }
 */
export function borrowColors(name, style, donor, palette) {
  const canonical = resolveName(name), from = resolveName(donor)
  style = checkStyle(style)
  const { list } = iconPalettes(from)
  const want = String(palette).trim().toLowerCase()
  const p = list.find(x => x.id === want) || list.find(x => x.name.toLowerCase() === want)
  if (!p) throw new IconError(`"${from}" has no palette "${palette}".`, { code: 'unknown_palette', palettes: list.map(x => x.id) })
  if (!colorVars(canonical, style).length) return { colors: p.colors.ink ? { ink: p.colors.ink } : {}, parts: {}, from, palette: p.id }
  const dm = modelOf(from, style)
  let ranked = rankParts(dm, dm.roles).filter(r => p.colors[r])
  if (!ranked.length) ranked = HUE_ROLES.filter(r => p.colors[r])
  const keys = ['primary', 'secondary', 'tertiary'], theme = {}, src = {}
  ranked.slice(0, 3).forEach((r, i) => { theme[keys[i]] = p.colors[r]; src[keys[i]] = r })
  if (p.colors.ink) theme.ink = p.colors.ink
  const shades = Object.fromEntries(['tint', 'shadow', 'shine', 'edge'].filter(r => p.colors[r]).map(r => [r, p.colors[r]]))
  const r = resolveTheme(svgOf(canonical, style), theme, { model: modelOf(canonical, style), inkDraws: !isPaletteStyle(style), shades })
  const parts = {}
  for (const k of keys) if (r.parts[k] && src[k]) parts[r.parts[k]] = src[k]
  return { colors: r.colors, parts, from, palette: p.id }
}

// ---- the main colour of an icon in a style, from what a render shows (packages/mcp/src/colour-model.mjs) ----
// Every role's visible area is measured on the rendered SVG (paint order, opacities, gradients, strokes); the main role
// is the hue role (c1-c4, accent) that paints the largest area, else the largest of tint / shadow / edge / shine, else
// the ink. test/colours.test.mjs checks it against resvg renders.
const modelCache = new Map()
function modelOf(name, style) {
  const key = name + '|' + style
  let m = modelCache.get(key)
  if (!m) { m = paintModel(svgOf(name, style)); modelCache.set(key, m) }
  return m
}
/** { role, share } of the colour role that paints the largest visible part of the icon in this style ({ role: 'ink' } for one-colour styles). */
export function mainRole(name, style) {
  return mainRoleOf(modelOf(name, style))
}
/** each role's share of the icon's drawn area in this style, largest first: { c2: 0.38, c1: 0.14, ink: 0.09, ... } */
export function roleAreas(name, style) {
  return roleShares(modelOf(name, style))
}
// ---- motion hooks (class="wm-a", wm-k, wm-s, wm-deco, wm-shadow, wm-shine) are for inline SVG + @withicons/motion only ----
/** Removes the motion part classes from SVG markup (files, flat SVG, data URIs): they do nothing outside the page's motion CSS. */
export function stripMotion(svg) {
  return String(svg).replace(/\sclass="([^"]*)"/g, (all, v) => {
    const keep = v.split(/\s+/).filter(t => t && !/^wm(?:-|$)/.test(t))
    return keep.length ? ` class="${keep.join(' ')}"` : ''
  })
}
function bakeColors(svg, applied) {
  let s = flatten(svg.replace(DEF_RE, (all, v, d) => applied.vars[v] || d))
  if (applied.color) s = inkCurrentColor(s, applied.color)
  return stripMotion(s)
}
// keep the variables but set them on the root <svg> (inline SVG stays themeable)
const styleOnRoot = (svg, decl) => /^<svg[^>]*\sstyle="/.test(svg) ? svg.replace(/^(<svg[^>]*\sstyle=")/, `$1${decl}; `) : svg.replace(/^<svg/, `<svg style="${decl}"`)
function paletteSnippet(name, style, format, opts, applied) {
  const decl = applied.inlineStyle, cls = applied.className
  const sized = svg => opts.size && +opts.size !== 24 ? svg.replace(/^<svg([^>]*?) width="24" height="24"/, `<svg$1 width="${+opts.size}" height="${+opts.size}"`) : svg
  const base = svgOf(name, style, { strokeWidth: opts.strokeWidth })
  const plain = snippet(name, style, format, opts)
  if (!decl) return plain
  switch (format) {
    case 'svg': return sized(opts.flat ? bakeColors(base, applied) : styleOnRoot(base, decl))
    case 'data-uri': return 'data:image/svg+xml,' + sized(bakeColors(base, { ...applied, color: applied.color || '#000' })).replace(/"/g, "'").replace(/[\r\n%#{}<>]/g, c => encodeURIComponent(c))
    case 'web-component': return plain.replace('<with-icon ', `<with-icon style="${decl}" `)
    case 'html-class': return applied.color ? plain.replace(/<i class="([^"]*)"(?: style="([^"]*)")?/, (a, c, st) => `<i class="${c}" style="${[st, `color: ${applied.color}`].filter(Boolean).join('; ')}"`) : plain
    case 'react': case 'solid': {
      const attr = format === 'react' ? 'className' : 'class'
      return plain.replace(/<(\w+)( [^>]*)? \/>$/, `<$1 ${attr}="${cls}"$2 />`) + `\n\n/* in your CSS */\n${applied.css}`
    }
    case 'vue': return plain.replace(/<(\w+)( [^>]*)? \/>\n<\/template>$/, `<$1 class="${cls}"$2 />\n</template>`) + `\n\n<style>\n${applied.css}\n</style>`
    case 'svelte': return plain.replace(/<(\w+)( [^>]*)? \/>$/, `<$1 class="${cls}"$2 />`) + `\n\n<style>\n  :global(${applied.css.replace(/ \{/, ') {')}\n</style>`
    case 'angular': return plain.replace('<with-icon ', `<with-icon class="${cls}" `) + `\n\n/* in the component styles (or styles.css) */\n${applied.css}`
  }
  return plain
}

// { mainRole, mainRoleShare, mainRoleNote } for list_palettes / `withicons palettes --style`
function mainRoleInfo(name, style) {
  const m = mainRole(name, style)
  if (m.role === 'ink') return { mainRole: 'ink', roleAreas: roleAreas(name, style), mainRoleNote: `${style} draws ${name} in one colour: set the ink (color), or theme: "#hex".` }
  return { mainRole: m.role, ...(m.share != null ? { mainRoleShare: m.share } : {}), roleAreas: roleAreas(name, style),
    mainRoleNote: `${m.role} (${ROLE_LABELS[m.role] || m.role}) paints the largest part of ${name} in ${style}${m.share != null ? ` (about ${Math.round(m.share * 100)}% of the drawn area)` : ''}: ` +
      `colors: { ${m.role}: "#hex" } recolours it. roleAreas has every role's share. For brand colours across several icons use theme: { primary, secondary } (get_icon / export_icon), which finds each icon's own parts.` }
}
// Palettes picked for one icon. With a style: each palette also says which CSS variables it sets on that icon in that style.
export function listPalettes({ name, style, tag, limit } = {}) {
  const canonical = resolveName(name)
  const st = style ? checkStyle(style) : null
  const store = paletteStore()
  if (tag && store.tags.length && !store.tags.includes(String(tag))) throw new IconError(`Unknown tag "${tag}". Tags: ${store.tags.join(', ')}`, { code: 'unknown_tag', tags: store.tags })
  const { auto, list } = iconPalettes(canonical)
  let pals = tag ? list.filter(p => p.tags.includes(String(tag))) : list
  if (limit) pals = pals.slice(0, Math.max(1, +limit || 1))
  return {
    name: canonical, ...(canonical !== String(name) ? { requested: String(name) } : {}),
    auto, count: pals.length, total: list.length,
    roles: Object.fromEntries(ROLES.map(r => [r, ROLE_LABELS[r]])),
    multiColourStyles: multiColourStyles(canonical),
    ...(st ? { style: st, variables: colorVars(canonical, st), ...mainRoleInfo(canonical, st) } : {}),
    palettes: pals.map(p => {
      if (!st) return p
      const a = applyColors(canonical, st, { palette: p.id })
      return { ...p, vars: a.vars, css: a.css }
    }),
    howTo: 'get_icon(name, style, format, palette: "<id>") returns the code with that palette applied; colors: { c1: "#hex", ink: "#hex", ... } overrides any role (or any --with-* variable).',
    ...(auto && list.length ? { note: 'No hand-picked palettes for this icon yet: these are the general set.' } : {}),
  }
}

// ---------------------------------------------------------------- motion (@withicons/motion)
// Data: dist/data/motion.json, written by forge/lib/emit-mcp.mjs from @withicons/motion (or forge/motion/*.json).
// Animations wrap any icon: <span class="wm wm-loop" data-wm="bell">…icon…</span>. Spec: forge/MOTION.md.
export const TRIGGERS = ['loop', 'hover', 'once', 'inview', 'swap']
export const MOTION_FORMATS = ['html', 'react', 'vue', 'svelte', 'solid', 'angular', 'web-component', 'js']
const FALLBACK_PRESETS = ['spin', 'spin-once', 'tick', 'pulse', 'beat', 'breathe', 'float', 'bounce', 'sway', 'ring', 'wiggle', 'shake', 'nod', 'nudge', 'pass', 'rise', 'drop', 'blink', 'flicker', 'twinkle', 'pop', 'tada', 'jelly', 'flip', 'rock', 'tilt', 'zoom', 'orbit', 'glow', 'draw', 'type', 'fill']
const FALLBACK_EFFECTS = ['fade', 'scale', 'rotate', 'flip', 'slide-up', 'slide-down', 'slide-left', 'slide-right', 'blur', 'spin', 'morph', 'draw']
let motionState = null
export function motionData() {
  if (motionState) return motionState
  const raw = data().motion || {}
  motionState = {
    icons: raw.icons || {},
    presets: raw.presets && raw.presets.length ? raw.presets : FALLBACK_PRESETS,
    effects: raw.effects && raw.effects.length ? raw.effects : FALLBACK_EFFECTS,
    css: raw.css || ['@withicons/motion/motion.css', '@withicons/motion/icons.css'],
    // from a CDN: the presets plus each animated icon's own defaults (icons/<name>.css), never the all-icons icons.css
    cdn: (raw.cdn || [`${CDN}/motion@latest/dist/motion.css`]).filter(u => !/\/icons\.css$/.test(u)),
    cdnIcon: raw.cdnIcon || `${CDN}/motion@latest/dist/icons/<name>.css`,
    source: raw.source || 'none',
  }
  return motionState
}
export const motionFor = name => motionData().icons[name] || null

// "pause" | "heart@solid" -> { name, style }
function swapTarget(to, style) {
  const [n, s] = String(to).split('@')
  return { name: resolveName(n), style: s ? checkStyle(s) : style }
}
const fmtMotion = f => {
  const x = String(f || 'html').toLowerCase().replace(/^(jsx|tsx|next|nextjs|preact)$/, 'react').replace(/^(wc|webcomponent|web)$/, 'web-component').replace(/^(javascript|vanilla)$/, 'js').replace(/^(solidjs|solid-js)$/, 'solid').replace(/^(svg|html-class|class)$/, 'html')
  if (!MOTION_FORMATS.includes(x)) throw new IconError(`Unknown format "${f}". Formats: ${MOTION_FORMATS.join(', ')}`, { code: 'unknown_format', formats: MOTION_FORMATS })
  return x
}

// Paste-ready animation code for one icon. trigger: loop (continuous), hover (one-shot on hover/focus of the icon or a
// .wm-trigger ancestor), once (plays on load), inview (JS, plays when scrolled into view), swap (turns into another icon).
export function animateIcon({ name, style = 'line', trigger = 'loop', preset, to, effect, format = 'html', duration } = {}) {
  const canonical = resolveName(name)
  style = checkStyle(style)
  format = fmtMotion(format)
  const m = motionData()
  trigger = String(trigger || 'loop').toLowerCase()
  if (!TRIGGERS.includes(trigger)) throw new IconError(`Unknown trigger "${trigger}". Triggers: ${TRIGGERS.join(', ')}`, { code: 'unknown_trigger', triggers: TRIGGERS })
  if (preset && !m.presets.includes(preset)) throw new IconError(`Unknown preset "${preset}". Presets: ${m.presets.join(', ')}`, { code: 'unknown_preset', presets: m.presets })
  if (effect && !m.effects.includes(effect)) throw new IconError(`Unknown effect "${effect}". Effects: ${m.effects.join(', ')}`, { code: 'unknown_effect', effects: m.effects })
  const spec = motionFor(canonical)
  const dur = duration && +duration > 0 ? Math.min(10, +duration) : null
  const notes = []
  const P = pascal(canonical)
  const comp = (n, st) => (st === 'line' ? pascal(n) : pascal(n) + cap(st))
  const imp = (fw, list) => {
    const by = {}
    for (const [n, st] of list) (by[st] ||= new Set()).add(st === 'line' ? pascal(n) : `${pascal(n)} as ${comp(n, st)}`)
    return Object.entries(by).map(([st, set]) => `import { ${[...set].join(', ')} } from '@withicons/${fw}${st === 'line' ? '' : '/' + st}'`).join('\n')
  }
  const cssImports = m.css.map(c => `import '${c}'`).join('\n')
  // CDN links: motion.css + icons/<name>.css for the icon whose tuned defaults (data-wm) the code uses
  const links = [...m.cdn, ...(spec && trigger !== 'swap' ? [m.cdnIcon.replace('<name>', canonical)] : [])].map(c => `<link rel="stylesheet" href="${c}">`).join('\n')
  const attrCls = format === 'react' ? 'className' : 'class'
  // <with-icon motion="…">: motion.css, then @withicons/web, then the @withicons/motion element upgrade (which links the
  // icon's own icons/<name>.css by itself), as in the @withicons/motion README
  const wcHead = () => [...m.cdn.map(c => `<link rel="stylesheet" href="${c}">`),
    `<script type="module" src="${CDN}/web@latest/dist/cdn.js"></script>`,
    `<script type="module" src="${CDN}/motion@latest/dist/element.js"></script>`].join('\n')

  // ---- swap: icon A turns into icon B
  if (trigger === 'swap') {
    const pick = to ? { to: String(to), effect: effect || 'fade' } : (spec && spec.swap && spec.swap[0]) || null
    if (!pick) throw new IconError(`"${canonical}" has no suggested swap target; pass to (an icon name or "name@style", e.g. "${canonical}@solid").`, { code: 'missing_swap_target' })
    const B = swapTarget(pick.to, style)
    const fx = effect || pick.effect || 'fade'
    const wrap = `wm-swap wm-fx-${fx}`
    let code
    if (format === 'html' || format === 'js') {
      const a = svgOf(canonical, style).replace(/^<svg/, '<svg class="wm-a"')
      const b = svgOf(B.name, B.style).replace(/^<svg/, '<svg class="wm-b"')
      code = format === 'js'
        ? `import { swap } from '@withicons/motion'\n${cssImports}\n\n// returns { toggle(on?), destroy() }\nconst s = swap(document.querySelector('#my-icon'), { from: ${JSON.stringify(svgOf(canonical, style))}, to: ${JSON.stringify(svgOf(B.name, B.style))}, effect: '${fx}', trigger: 'click' })`
        : `${links}\n\n<!-- shows ${B.name} on hover/focus of the button; add class "is-on" to the .wm-swap span (a toggle) to keep it -->\n<button type="button" class="wm-trigger" aria-label="${titleOf(canonical)}">\n  <span class="${wrap}">${a}${b}</span>\n</button>`
    } else if (format === 'web-component') {
      // the @withicons/motion element upgrade swaps inside <with-icon>'s shadow root (a wrapper span cannot reach it)
      const target = B.name + (B.style !== style ? '@' + B.style : '')
      code = `${wcHead()}\n\n<!-- shows ${B.name} on hover/focus; swap-trigger="click" makes the button a toggle (aria-pressed) -->\n<button type="button" aria-label="${titleOf(canonical)}">\n  <with-icon name="${canonical}"${style === 'line' ? '' : ` variant="${style}"`} swap-to="${target}" swap-effect="${fx}" swap-trigger="hover"${dur ? ` swap-duration="${dur}"` : ''}></with-icon>\n</button>`
    } else if (format === 'angular') {
      code = `${imp('angular', [[canonical, style], [B.name, B.style]])}\n// angular.json "styles": [${m.css.map(c => `"${c}"`).join(', ')}]\n\n<button type="button" class="wm-trigger" [class.is-on]="on" (click)="on = !on" aria-label="${titleOf(canonical)}">\n  <span class="${wrap}" [class.is-on]="on">\n    <with-icon class="wm-a" [icon]="${comp(canonical, style)}" />\n    <with-icon class="wm-b" [icon]="${comp(B.name, B.style)}" />\n  </span>\n</button>`
    } else {
      const A = comp(canonical, style), Bc = comp(B.name, B.style)
      const on = format === 'vue' ? `:class="['${wrap}', { 'is-on': on }]"` : format === 'svelte' ? `class="${wrap}" class:is-on={on}` : `${attrCls}={'${wrap}' + (on ? ' is-on' : '')}`
      const click = format === 'vue' ? '@click="on = !on"' : format === 'svelte' ? 'on:click={() => (on = !on)}' : 'onClick={() => setOn(!on)}'
      let body = `<button type="button" ${click} ${format === 'vue' ? ':aria-pressed="on"' : 'aria-pressed={on}'} aria-label="${titleOf(canonical)}">\n  <span ${on}><${A} ${attrCls}="wm-a" /><${Bc} ${attrCls}="wm-b" /></span>\n</button>`
      if (format === 'solid') body = body.replace(/\{on\}/g, '{on()}').replace('(on ?', '(on() ?').replace('setOn(!on)', 'setOn(!on())')
      code = format === 'vue'
        ? `<script setup>\nimport { ref } from 'vue'\n${imp('vue', [[canonical, style], [B.name, B.style]])}\n${cssImports}\nconst on = ref(false)\n</script>\n\n<template>\n  ${body.replace(/\n/g, '\n  ')}\n</template>`
        : format === 'svelte'
          ? `<script>\n  ${imp('svelte', [[canonical, style], [B.name, B.style]]).replace(/\n/g, '\n  ')}\n  ${cssImports.replace(/\n/g, '\n  ')}\n  let on = false\n</script>\n\n${body}`
          : `${imp(format, [[canonical, style], [B.name, B.style]])}\n${cssImports}\n${format === 'solid' ? "import { createSignal } from 'solid-js'\nconst [on, setOn] = createSignal(false)" : "import { useState } from 'react'\nconst [on, setOn] = useState(false)"}\n\n${body}`
    }
    return { name: canonical, style, trigger, format, to: B.name + (B.style !== style ? '@' + B.style : ''), effect: fx, intent: spec ? spec.intent : null, code, motion: spec, effects: m.effects, notes, install: installOf(m) }
  }

  // ---- loop / hover / once / inview on one icon
  // 3D styles (forge/MOTION.md "3D motion"): the icon's own motion plays as its 3D counterpart (class wm-3d; icons.css
  // has the 3D variables per icon), a backdrop style keeps its tile still (wm-backdrop); an explicit preset is literal
  const d3 = is3dStyle(style), backdrop = isBackdropStyle(style)
  const generic = trigger === 'loop' ? 'pulse' : 'pop'
  const chosen = preset || (spec && spec[trigger === 'loop' ? 'loop' : 'hover'] && (d3 ? motion3d(spec[trigger === 'loop' ? 'loop' : 'hover']) : spec[trigger === 'loop' ? 'loop' : 'hover']).preset) || (d3 ? motion3d({ preset: generic }).preset : generic)
  if (!spec) notes.push(`"${canonical}" has no tuned motion yet; using the generic "${chosen}" preset.`)
  const classes = ['wm', `wm-${trigger}`]
  if (d3) classes.push('wm-3d')
  if (backdrop) classes.push('wm-backdrop')
  if (d3) notes.push(`${style} is a 3D style: the icon's motion plays in 3D (class wm-3d${format === 'web-component' ? ', added by <with-icon> from variant' : ''}); its highlight and ground shadow move with it.`)
  if (preset || !spec) classes.push(`wm-p-${chosen}`)
  const dataWm = spec ? ` data-wm="${canonical}"` : ''
  const styleVar = dur ? `--wm-dur:${dur}s` : ''
  // inview and the draw preset only run through the JS runtime: motion(el, name, options) from @withicons/motion
  const needsJs = trigger === 'inview' || chosen === 'draw'
  if (trigger === 'inview' && format === 'web-component') notes.push('inview plays when the icon scrolls into view (the @withicons/motion element upgrade watches it).')
  else if (trigger === 'inview') notes.push('inview plays when the icon scrolls into view; it needs the JS runtime, so the code calls motion(el, name, { trigger: "inview" }) from @withicons/motion.')
  if (trigger === 'hover') notes.push('Plays on hover/focus of the icon, or of any ancestor with class "wm-trigger" (e.g. the button).')
  if (chosen === 'draw') notes.push('"draw" animates strokes and runs through the JS runtime (motion()): use a stroked style (line, duo, blueprint, sketch, kawaii); other styles fall back to "pop".')
  const span = (inner, c = 'class', extra = '') => `<span${extra} ${c}="${classes.join(' ')}"${dataWm}${styleVar ? (c === 'className' ? ` style={{ '--wm-dur': '${dur}s' }}` : ` style="${styleVar}"`) : ''}>${inner}</span>`
  const button = (inner, c = 'class') => trigger === 'hover' ? `<button type="button" ${c}="wm-trigger" aria-label="${titleOf(canonical)}">${inner}</button>` : inner
  const mArgs = `${spec ? `'${canonical}'` : 'null'}, { trigger: '${trigger}'${preset || !spec ? `, preset: '${chosen}'` : ''}${dur ? `, duration: ${dur}` : ''}${d3 || backdrop ? `, style: '${style}'` : ''} }`
  let code
  if (format === 'web-component') {
    // attributes on <with-icon> itself: the element upgrade animates the SVG inside its shadow root (a wrapper span
    // would only move the outer box); hover, inview and draw included
    const el = `<with-icon name="${canonical}"${style === 'line' ? '' : ` variant="${style}"`} motion="${trigger}"${preset || !spec ? ` preset="${chosen}"` : ''}${styleVar ? ` style="${styleVar}"` : ''}></with-icon>`
    code = `${wcHead()}\n\n${button(el)}`
  } else if (needsJs && format !== 'js') {
    const id = `${canonical}-icon`
    const run = el => `const m = motion(${el}, ${mArgs})`
    const motionImport = "import { motion } from '@withicons/motion'"
    switch (format) {
      case 'html': code = `${links}\n\n${button(span(svgOf(canonical, style), 'class', ` id="${id}"`))}\n\n<script type="module">\n  import { motion } from '${CDN}/motion@latest/dist/runtime.js'\n  motion(document.getElementById('${id}'), ${mArgs})\n</script>`; break
      case 'react': code = `${imp('react', [[canonical, style]])}\n${motionImport}\n${cssImports}\nimport { useEffect, useRef } from 'react'\n\nconst ref = useRef(null)\nuseEffect(() => { ${run('ref.current')}; return () => m.destroy() }, [])\n\n${button(span(`<${comp(canonical, style)} />`, 'className', ' ref={ref}'), 'className')}`; break
      case 'solid': code = `${imp('solid', [[canonical, style]])}\n${motionImport}\n${cssImports}\nimport { onMount, onCleanup } from 'solid-js'\n\nlet el\nonMount(() => { ${run('el')}; onCleanup(() => m.destroy()) })\n\n${button(span(`<${comp(canonical, style)} />`, 'class', ' ref={el}'))}`; break
      case 'vue': code = `<script setup>\n${imp('vue', [[canonical, style]])}\n${motionImport}\n${cssImports}\nimport { ref, onMounted, onBeforeUnmount } from 'vue'\nconst el = ref(null)\nlet m\nonMounted(() => { m = motion(el.value, ${mArgs}) })\nonBeforeUnmount(() => m && m.destroy())\n</script>\n\n<template>\n  ${button(span(`<${comp(canonical, style)} />`, 'class', ' ref="el"'))}\n</template>`; break
      case 'svelte': code = `<script>\n  ${imp('svelte', [[canonical, style]])}\n  ${motionImport}\n  ${cssImports.replace(/\n/g, '\n  ')}\n  import { onMount } from 'svelte'\n  let el\n  onMount(() => { ${run('el')}; return () => m.destroy() })\n</script>\n\n${button(span(`<${comp(canonical, style)} />`, 'class', ' bind:this={el}'))}`; break
      case 'angular': code = `${imp('angular', [[canonical, style]])}\n${motionImport}\nimport { ElementRef, ViewChild, AfterViewInit, OnDestroy } from '@angular/core'\n// angular.json "styles": [${m.css.map(c => `"${c}"`).join(', ')}]\n\n// in the component class:\n//   @ViewChild('icon') icon!: ElementRef<HTMLElement>\n//   private m?: { destroy(): void }\n//   ngAfterViewInit() { this.m = motion(this.icon.nativeElement, ${mArgs}) }\n//   ngOnDestroy() { this.m?.destroy() }\n\n${button(span(`<with-icon [icon]="${comp(canonical, style)}" />`, 'class', ' #icon'))}`; break
    }
  } else switch (format) {
    case 'html': code = `${links}\n\n${button(span(svgOf(canonical, style)))}`; break
    case 'react': case 'solid': code = `${imp(format, [[canonical, style]])}\n${cssImports}\n\n${button(span(`<${comp(canonical, style)} />`, format === 'react' ? 'className' : 'class'), format === 'react' ? 'className' : 'class')}`; break
    case 'vue': code = `<script setup>\n${imp('vue', [[canonical, style]])}\n${cssImports}\n</script>\n\n<template>\n  ${button(span(`<${comp(canonical, style)} />`))}\n</template>`; break
    case 'svelte': code = `<script>\n  ${imp('svelte', [[canonical, style]])}\n  ${cssImports.replace(/\n/g, '\n  ')}\n</script>\n\n${button(span(`<${comp(canonical, style)} />`))}`; break
    case 'angular': code = `${imp('angular', [[canonical, style]])}\n// angular.json "styles": [${m.css.map(c => `"${c}"`).join(', ')}]\n\n${button(span(`<with-icon [icon]="${comp(canonical, style)}" />`))}`; break
    case 'js': code = `import { motion } from '@withicons/motion'\n${cssImports}\n\n// returns { play(), pause(), destroy() }\nmotion(document.querySelector('#my-icon'), ${mArgs})`; break
  }
  return { name: canonical, style, trigger, format, preset: chosen, intent: spec ? spec.intent : null,
    // the icon's other tuned motions (preset: "<one>"), and the most energetic presets for a title slide
    alternates: spec ? (spec.alt || []).map(slotOf) : [], lively: LIVELY_PRESETS.filter(p => m.presets.includes(p)),
    ...(d3 || MOVE_PROFILES[style] ? { motion3d: d3, moves: movesOf(canonical, style, spec) } : {}),
    code, motion: spec, presets: m.presets, notes, install: installOf(m) }
}
const installOf = m => ({ npm: 'npm i @withicons/motion', css: m.css, cdn: [...m.cdn, m.cdnIcon] })
// the moves an icon offers in a style (the studio's "Made for <icon>" chips): soft3d 3-5, other 3D styles their 3D own moves
function movesOf(name, style, spec) {
  let parts
  try { parts = hasParts(svgOf(name, style)) } catch { parts = undefined }
  return styleMoves(spec, style, { parts }).map(slotOf)
}

// presets with the most energy, for a title slide or a celebration (any preset works on any icon)
export const LIVELY_PRESETS = ['tada', 'jelly', 'bounce', 'beat', 'wiggle', 'pop']
const slotOf = s => s ? { preset: s.preset, ...(s.duration != null ? { duration: s.duration } : {}), ...(s.amount != null ? { amount: s.amount } : {}), ...(s.dir != null ? { dir: s.dir } : {}) } : null
/** One icon's tuned motions: the default loop and hover presets, the intent, the alternates and the suggested swaps. */
export function iconMotions(name, style) {
  const canonical = resolveName(name)
  const st = style ? checkStyle(style) : null
  const m = motionData(), spec = motionFor(canonical)
  const alternates = spec ? (spec.alt || []).map(slotOf) : []
  const parts = spec && spec.parts ? Object.fromEntries(Object.entries(spec.parts).map(([k, p]) => [k, { ...slotOf(p), ...(p.delay ? { delay: p.delay } : {}) }])) : null
  return {
    name: canonical, tuned: !!spec, intent: spec ? spec.intent : null,
    loop: spec ? slotOf(spec.loop) : { preset: 'pulse' }, hover: spec ? slotOf(spec.hover) : { preset: 'pop' },
    ...(parts ? { parts } : {}), ...(spec && spec.deco ? { deco: spec.deco } : {}),
    alternates, swaps: spec ? (spec.swap || []).map(s => ({ to: s.to, effect: s.effect || 'fade' })) : [],
    lively: LIVELY_PRESETS.filter(p => m.presets.includes(p)), presets: m.presets,
    ...(st ? { style: st, motion3d: is3dStyle(st), moves: movesOf(canonical, st, spec) } : {}),
    howTo: `animate_icon(name: "${canonical}", preset: "<alternate>") or export_icon(..., motion: "<preset>") plays another motion; trigger hover / once plays the one-shot.`,
  }
}

export function listMotion() {
  const m = motionData()
  return { animated: Object.keys(m.icons).length, triggers: TRIGGERS, presets: m.presets, effects: m.effects, formats: MOTION_FORMATS, install: installOf(m) }
}

// ---------------------------------------------------------------- choosing a style (recommend_styles)
// The style guide is data generated by scripts/skill-sync.mjs from site/js/site.js (GROUPS, USES, INFO: the site's
// "What are you making?" picker), forge/lib/emit-core.mjs (which package holds each style), the Duo presets and the
// holiday styles' palettes. Styles the build does not carry are filtered out here, so a stale guide never names one.
const live = list => { const have = new Set(data().styleNames); return (list || []).filter(s => have.has(s)) }
export function styleGroups() {
  return (GUIDE.groups || []).map(g => ({ ...g, styles: live(g.styles) })).filter(g => g.styles.length)
}
export function styleUses() {
  return (GUIDE.uses || []).map(u => ({ ...u, styles: live(u.styles) })).filter(u => u.styles.length)
}
export const groupOf = style => (styleGroups().find(g => g.styles.includes(style)) || { id: 'more', title: 'More' })
export function duoPresets() {
  return Object.entries(GUIDE.duoPresets || {}).map(([id, p]) => ({
    id, title: p.title, description: p.description, vars: p.vars, ...(p.strokeWidth ? { strokeWidth: p.strokeWidth } : {}),
    where: p.render ? 'site and studio only (its downloads and exports bake it into the file); no package API yet' : 'every package: set the variables on the icon or a parent',
    ...(p.render ? {} : { css: Object.entries(p.vars).map(([k, v]) => `${k}: ${v}`).join('; ') }),
  }))
}
/** One style's guide entry: title, plain words, what it is good for, min size, group, packages, zip, 3D motion. */
export function styleInfo(style, icon = 'home') {
  const s = checkStyle(style)
  const g = (GUIDE.styles || {})[s] || {}
  const P = pascal(icon), local = P + (s === 'line' ? '' : cap(s))
  return {
    style: s, ...(g.title ? { title: g.title } : {}), group: groupOf(s).title,
    ...(g.plain ? { looks: g.plain } : {}), ...(g.good ? { goodFor: g.good } : {}),
    ...(g.minSize ? { minSize: g.minSize } : {}),
    motion3d: is3dStyle(s), ...(MOVE_PROFILES[s] ? { moves: `${MOVE_PROFILES[s].min}-${MOVE_PROFILES[s].max} moves per icon (animate_icon returns them)` } : {}),
    react: `import { ${P}${s === 'line' ? '' : ' as ' + local} } from '@withicons/react${s === 'line' ? '' : '/' + s}'`,
    webComponent: `<with-icon name="${icon}"${s === 'line' ? '' : ` variant="${s}"`}></with-icon>`,
    classes: `<i class="with with-${icon}${s === 'line' ? '' : ' with-' + s}"></i>`,
    ...(g.packages ? { files: { svgAndNodes: g.packages.core, prebuiltSvg: g.packages.static, classes: g.packages.classes, nodes: g.nodes, ...(g.dirs && g.dirs.static ? { prebuiltSvgDir: g.dirs.static } : {}) } } : {}),
    zip: g.zip || `${SITE}/downloads/with-icons-${s}.zip`,
    ...((GUIDE.stylePalettes || {})[s] ? { stylePalettes: GUIDE.stylePalettes[s].map(p => ({ id: p.id, name: p.name, tags: p.tags, colors: p.colors })), stylePalettesHow: `role colours: pass colors to get_icon / export_icon (CLI: --colors "c1=#…,c2=#…"), or set --with-${s}-<role> on a parent` } : {}),
    ...(s === 'duo' && GUIDE.duoPresets ? { presets: duoPresets() } : {}),
  }
}
/** The CSS variables of one style palette (holiday styles), e.g. stylePalette('christmas', 'nordic') -> { vars: { '--with-christmas-c1': … }, css } */
export function stylePalette(style, id) {
  const s = checkStyle(style)
  const list = (GUIDE.stylePalettes || {})[s] || []
  const p = id ? list.find(x => x.id === id) : list[0]
  if (!p) throw new IconError(`No style palette "${id}" for ${s}. ${list.length ? 'Palettes: ' + list.map(x => x.id).join(', ') : 'This style has no style palettes.'}`, { code: 'unknown_palette', palettes: list.map(x => x.id) })
  const vars = Object.fromEntries(Object.entries(p.colors).map(([r, v]) => [`--with-${s}-${r}`, v]))
  return { style: s, id: p.id, name: p.name, tags: p.tags, colors: p.colors, vars,
    css: Object.entries(vars).map(([k, v]) => `${k}: ${v}`).join('; '),
    // CLI: withicons get|export … --colors "<flags>"
    flags: Object.entries(p.colors).map(([r, v]) => `${r}=${v}`).join(',') }
}

// words -> a festival (holiday styles + icon category) or a use (USES id); every hit counts.
// `re` finds the festival (and its look: "wedding", "spooky"); `names` are the festival names themselves, what "several
// festivals named" counts and what a style is said to cover.
const FESTIVALS = [
  { re: /\b(diwali|deepavali|dussehra|dasara|navratri|durga|puja|pujo|holi|rakhi|raksha|onam|pongal|lohri|ganesh|ganpati|karva|bhai dooj|chhath|indian (?:festival|festive|wedding)|mehndi|sangeet)\b/i, names: /\b(diwali|deepavali|dussehra|dasara|navratri|durga pujo?|holi|rakhi|raksha bandhan|onam|pongal|lohri|ganesh chaturthi|karva chauth|bhai dooj|chhath)\b/gi, festival: 'Indian festivals', styles: ['rangoli', 'utsav'], category: 'indian-festivals' },
  { re: /\b(halloween|spooky|trick or treat|haunted)\b/i, names: /\b(halloween)\b/gi, festival: 'Halloween', styles: ['halloween'], category: 'halloween' },
  { re: /\b(christmas|xmas|x-mas|santa|noel|yuletide|advent|holiday season|winter holidays?)\b/i, names: /\b(christmas|xmas|x-mas|yuletide)\b/gi, festival: 'Christmas and winter', styles: ['christmas'], category: 'christmas' },
  { re: /\b(lunar new year|chinese new year|spring festival|tet|seollal|year of the|red envelope|hongbao)\b/i, names: /\b(lunar new year|chinese new year|spring festival|tet|seollal|hongbao)\b/gi, festival: 'Lunar New Year', styles: ['lunar'], category: 'lunar-new-year' },
  { re: /\b(valentine'?s?|romance|romantic|love|anniversary|wedding|dating|galentine'?s?)\b/i, names: /\b(valentine'?s?|galentine'?s?)\b/gi, festival: "Valentine's and love", styles: ['valentine', 'coquette'], category: 'valentines' },
]
// festivals no style is drawn for: named in the text they are counted and said so, never ranked
const OTHER_FESTIVALS = /\b(eid|ramadan|ramzan|hanukkah|chanukah|easter|thanksgiving|passover|kwanzaa|oktoberfest|mardi gras|st\.? patrick'?s?)\b/gi
const titleCase = s => s.replace(/(^|[\s-])([a-z])/g, (m, a, b) => a + b.toUpperCase()).replace(/'S\b/g, "'s")
// the festivals the text names, in the order it names them: [{ name, group: FESTIVALS entry | null }]
function namedFestivals(q) {
  const found = [], seen = new Set()
  const take = (re, group) => { for (const m of q.matchAll(re)) { const k = m[1].toLowerCase().replace(/'s$/, ''); if (!seen.has(k)) { seen.add(k); found.push({ name: titleCase(m[1].toLowerCase()), group, at: m.index }) } } }
  for (const f of FESTIVALS) take(f.names, f)
  take(OTHER_FESTIVALS, null)
  return found.sort((a, b) => a.at - b.at)
}
const listOf = xs => xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`

// "exact brand colours" / a hex in the text: flat styles first. These keep the colour you give them (the ink, or one
// flat colour per part); every other style shades it (gradients, glass, soft shadows, materials), so a brand hex lands
// close but never exact. solid / line / duo are the plain choices; gloss, engrave and sketch are one-ink looks; the last
// four are flat role-coloured looks with hard shadows only. (A test checks them against the data: no gradients.)
const FLAT_STYLES = ['solid', 'line', 'duo', 'gloss', 'engrave', 'sketch', 'bauhaus', 'brutal', 'retro', 'pixel']
const EXACT_COLOUR = [
  /\b(?:exact(?:ly)?|precise(?:ly)?|accurate(?:ly)?|specific)\b.{0,30}\b(?:colou?rs?|hex|palette|pantone|swatch(?:es)?|shades?)\b/i,
  /\b(?:brand|company|corporate|official|house)\s+(?:colou?rs?|palette|hex|swatch(?:es)?|guidelines?|pantone)\b/i,
  /\bhex\s+(?:codes?|values?|colou?rs?)\b|#[0-9a-f]{6}\b|\bpantone\b/i,
  /\bmatch(?:es|ing)?\s+(?:our|the|my|their|your)\s+(?:brand|colou?rs?|palette|logo)/i,
]
const USE_WORDS = [
  ['festive', /\b(festival|festive|seasonal|holiday|celebration|greeting card)\b/i],
  ['ai', /\b(ai|llm|gpt|copilot|assistant|chatbot|agents?|machine learning|genai|generative)\b/i],
  ['saas', /\b(saas|landing|startup|b2b|marketing site|homepage|feature grid|pricing|launch)\b/i],
  ['brand', /\b(premium|luxury|luxe|fintech|bank|banking|jewel(?:le)?ry|high[- ]end|elegant|vip)\b/i],
  ['kids', /\b(kids?|child|children|toddler|baby|school|playful|games?|gaming|cute|fun|toys?|family)\b/i],
  ['slides', /\b(slides?|deck|presentation|powerpoint|keynote|documents?|reports?|docs|pdf)\b/i],
  ['print', /\b(print|editorial|magazine|book|poster|invitation|menu|certificate|newspaper)\b/i],
  ['app', /\b(app|website|web ?site|dashboard|ui|admin|navigation|nav|toolbar|sidebar|settings|forms?|buttons?|tab bar)\b/i],
]
// look words -> a style (the search engine's style words, for recommend_styles)
const LOOK_WORDS = [
  [/\b(soft ?3d|isometric|iso ?3d|3d render|blender|memoji)\b/i, 'soft3d'], [/\b(clay(?:morphism|morphic)?|plasticine)\b/i, 'clay'], [/\b(glassmorphism|glassmorphic|frosted)\b/i, 'glass'],
  [/\bliquid ?glass|refractive\b/i, 'liquid'], [/\b(chrome|metallic|liquid metal)\b/i, 'chrome'], [/\b(neo[- ]?brutal(?:ism|ist)?|brutalis[mt])\b/i, 'brutal'],
  [/\bbento\b/i, 'bento'], [/\b(app icons?|macos|squircle|app tiles?|launcher)\b/i, 'dock'], [/\b(skeuomorphi(?:c|sm)|realistic|tactile)\b/i, 'skeuo'],
  [/\b(cute|kawaii|chibi|adorable)\b/i, 'kawaii'], [/\b(8[- ]?bit|16[- ]?bit|pixel(?: art)?|retro games?)\b/i, 'pixel'], [/\b(hand[- ]?drawn|doodles?|whiteboard)\b/i, 'sketch'],
  [/\b(gradients?|ombre)\b/i, 'duo'], [/\b(3d|three[- ]d)\b/i, 'clay'], [/\b(plush(?:ie)?|stuffed|felt)\b/i, 'plush'], [/\b(sticker|y2k|die[- ]cut)\b/i, 'sticker'],
  [/\b(vintage|70s|80s|retro)\b/i, 'retro'], [/\b(manga|anime|cel[- ]shadw*)\b/i, 'anime'], [/\b(goth(?:ic)?|medieval|fantasy|rpg)\b/i, 'gothic'],
  [/\b(pastels?|dreamy)\b/i, 'pastel'], [/\b(coquette|girly|bows?|ballet)\b/i, 'coquette'], [/\b(bauhaus|geometric|modernist)\b/i, 'bauhaus'],
  [/\b(engravw*|etchw*|banknote)\b/i, 'engrave'], [/\b(blueprint|schematic|technical drawing)\b/i, 'blueprint'], [/\b(enterprise|corporate|office|intranet)\b/i, 'suite'],
  [/\b(outline|line icons?|minimal)\b/i, 'line'], [/\b(filled|solid)\b/i, 'solid'], [/\b(duotone|two[- ]tone)\b/i, 'duo'], [/\b(luxury|luxe|gold)\b/i, 'luxe'],
]
const AVATAR_RE = /\b(avatars?|profile (?:pic(?:ture)?|photo|image)s?|people|persons?|team members?|user picker|characters?)\b/i
/**
 * Best styles for a job. opts: { for: free text ("Diwali sale banner", "avatar picker for a kids app"), use: a USES id,
 * icon: the icon the snippets show (default home), limit, compact }. Returns the matched uses and festivals, ranked styles
 * with how to get each, festival categories, avatar advice, Duo presets and holiday palettes where they apply.
 *   - several festivals named: styles rank by how many of them each covers, and a note says who covers what
 *   - "exact brand colours" (or a hex) in the text: flat styles first, every entry says exactColours true / false
 *   - compact: per style only the name, group, what it suits and the React / <with-icon> snippets (no palettes, packages,
 *     presets or downloads), and shorter notes
 */
export function recommendStyles({ for: text = '', use, icon, limit = 6, compact = false } = {}) {
  const uses = styleUses()
  const q = String(text || '')
  const hits = [], festivals = [], scores = new Map()
  const add = (s, w) => { if (data().styleNames.includes(s)) scores.set(s, (scores.get(s) || 0) + w) }
  if (use) {
    const u = uses.find(x => x.id === String(use).toLowerCase())
    if (!u) throw new IconError(`Unknown use "${use}". Uses: ${uses.map(x => x.id).join(', ')}`, { code: 'unknown_use', uses: uses.map(x => x.id) })
    hits.push(u)
  }
  for (const f of FESTIVALS) if (f.re.test(q)) { festivals.push(f); f.styles.forEach((s, i) => add(s, 12 - i * 2)) }
  // the festivals the text names, and which of them each festival style covers
  const named = namedFestivals(q)
  const coverage = new Map()
  for (const n of named) if (n.group) for (const s of live(n.group.styles)) coverage.set(s, [...(coverage.get(s) || []), n.name])
  const several = named.length >= 2
  const others = named.filter(n => !n.group).map(n => n.name)
  // a festival no style is drawn for, or several festivals: a neutral style recoloured per festival is the way out
  if (others.length || several) add('solid', 3)
  // a use named by more words weighs more ("premium fintech pricing page": premium + fintech beat pricing); an explicit use leads
  const found = []
  for (const [id, re] of USE_WORDS) {
    if (id === 'festive' && festivals.length) continue
    const n = (q.match(new RegExp(re.source, 'gi')) || []).length, u = uses.find(x => x.id === id)
    if (n && u && !hits.includes(u)) found.push([u, n])
  }
  found.sort((a, b) => b[1] - a[1]).forEach(([u]) => hits.push(u))
  hits.forEach((u, k) => { const n = (found.find(f => f[0] === u) || [u, 1])[1]; u.styles.forEach((s, i) => add(s, (k === 0 ? 6 : 4) + Math.min(2, n - 1) - i * 0.5)) })
  const name = icon ? resolveName(icon) : null
  const avatars = AVATAR_RE.test(q) || /^avatar-/.test(name || '')
  if (avatars) ['plush', 'kawaii', 'clay', 'pastel', 'duo'].forEach((s, i) => add(s, 5 - i * 0.5))
  // style names and their "good for" words in the text ("isometric", "neo-brutalism", "clay")
  const lower = q.toLowerCase(), asked = new Set()   // asked: styles the text names or describes
  for (const s of data().styleNames) {
    const g = (GUIDE.styles || {})[s] || {}
    if (new RegExp(`\\b${s}\\b`).test(lower)) { add(s, 9); asked.add(s) }
    const words = [...new Set(`${g.good || ''} ${g.who || ''}`.toLowerCase().split(/[^a-z]+/).filter(w => w.length > 3))]
    const n = words.filter(w => new RegExp(`\\b${w}s?\\b`).test(lower)).length
    if (n) add(s, Math.min(2, n * 0.5))
  }
  for (const [re, st] of LOOK_WORDS) if (re.test(q)) { add(st, 7); asked.add(st) }
  // exact brand colours: the plain flat styles are always candidates
  const exact = EXACT_COLOUR.some(re => re.test(q))
  if (exact) { add('solid', 12); add('line', 11.5); add('duo', 10) }
  const matched = scores.size > 0
  // drop stray weak matches (a single "good for" word) when the text clearly named a job
  const top = Math.max(0, ...scores.values())
  let ranked = [...scores.entries()].filter(([, v]) => top < 5 || v >= 1.5).sort((a, b) => b[1] - a[1]).map(([s]) => s)
  // several festivals: the style that covers most of them first, then by score ("christmas" named in the text must not
  // outrank the styles that cover two of the four festivals)
  if (several) { const cov = s => (coverage.get(s) || []).length; ranked = ranked.map((s, i) => [s, i]).sort((a, b) => cov(b[0]) - cov(a[0]) || a[1] - b[1]).map(x => x[0]) }
  // exact colours: a flat style the text asked for, then solid and line (the plain ones), then the other flat styles, then
  // the shaded ones; each group keeps its order
  if (exact) {
    const tier = s => FLAT_STYLES.includes(s) ? (asked.has(s) ? 0 : s === 'solid' || s === 'line' ? 1 : 2) : 3
    ranked = ranked.map((s, i) => [s, i]).sort((a, b) => tier(a[0]) - tier(b[0]) || a[1] - b[1]).map(x => x[0])
  }
  const full = ranked.slice(0, Math.max(1, Math.min(12, +limit || 6))).map(s => ({ ...styleInfo(s, name || 'home'), ...(name ? { page: `${SITE}/icons/${name}.html` } : {}), ...(exact ? { exactColours: FLAT_STYLES.includes(s) } : {}) }))
  // how to apply a style palette is the same for every style: once, at the top
  const paletteHow = full.some(r => r.stylePalettes) ? 'Style palettes: pass colors: { c1: "#hex", ... } to get_icon / export_icon (CLI: --colors "c1=#…,c2=#…"), or set --with-<style>-<role> on a parent.' : null
  for (const r of full) { delete r.stylePalettesHow; if (!r.motion3d) delete r.motion3d }
  const recommendations = compact
    ? full.map(r => ({ style: r.style, group: r.group, suits: r.goodFor || r.looks || '', react: r.react, webComponent: r.webComponent, ...('exactColours' in r ? { exactColours: r.exactColours } : {}) }))
    : full
  const notes = []
  if (festivals.length) {
    notes.push(compact
      ? `Festival icons: list_categories(category: "${festivals[0].category}"). Holiday styles carry festival palettes: recommend_styles without compact lists them.`
      : `Festival icons: list_categories(category: "${festivals[0].category}"), or search_icons for the object; everyday icons (shopping-bag, gift, tag, calendar) render in the holiday styles too. Holiday styles carry festival palettes (stylePalettes on each style): set their CSS variables on a parent, e.g. ${stylePaletteHint(full)}.`)
  }
  for (const u of hits) if (u.note) notes.push(u.note)   // a use's own advice (the guide's uses[].note, e.g. slides: which files)
  if (several || others.length) {
    const shown = new Set(full.map(r => r.style))
    const byCover = new Map()
    for (const s of ranked) { const c = (coverage.get(s) || []); if (c.length && shown.has(s)) byCover.set(c.join('|'), [...(byCover.get(c.join('|')) || []), s]) }
    const clauses = [...byCover].map(([k, ss]) => `${listOf(ss)} ${ss.length > 1 ? 'cover' : 'covers'} ${listOf(k.split('|'))}`)
    const eidPal = others.some(o => /^eid$/i.test(o)) && ((GUIDE.stylePalettes || {}).rangoli || []).some(p => p.id === 'eid-jewels') ? ' rangoli has an eid-jewels palette (jewel tones) you can borrow for Eid.' : ''
    const gap = others.length ? `no dedicated style for ${listOf(others)}` : ''
    if (several) notes.push(`Several festivals named (${listOf(named.map(n => n.name))}): ${[...clauses, gap].filter(Boolean).join('; ')}. Use one festival style per festival (each campaign in its own style), or one neutral style across all of them (solid, line or duo, one ink colour per festival).${eidPal}`)
    else notes.push(`There is no dedicated style for ${listOf(others)}: use a neutral one (solid, line or duo) and set the colours yourself.${eidPal}`)
  }
  if (exact) {
    const shaded = full.filter(r => !FLAT_STYLES.includes(r.style)).map(r => r.style)
    notes.push(compact
      ? `Exact brand colours: gradient and shadow styles (${shaded.join(', ') || 'clay, suite, soft3d ...'}) cannot match a hex exactly; solid and line keep it (color: "#hex").`
      : `Exact brand colours: gradient and shadow styles (${shaded.join(', ') || 'clay, suite, bento, dock, soft3d ...'}) shade the colour you give them, so a brand hex lands close but never exact (exactColours: false). Flat styles keep it: solid and line draw in one ink (get_icon color: "#hex", export_icon colors: { ink: "#hex" }), duo adds a tint of the same hex, and bauhaus, brutal, retro and pixel colour each part with one flat role colour (colors: { c1: "#hex", ... }).`)
  }
  if (avatars) notes.push(compact
    ? 'Avatars: list_categories(category: "avatars"); true-to-life skin-tone palettes (list_palettes tag "true-to-life"): let users choose, never one default skin tone.'
    : 'Avatars: list_categories(category: "avatars") (people, animals, friendly monsters, all avatar-*). People avatars have true-to-life palettes for many skin tones and hair colours: list_palettes(name: "avatar-woman", tag: "true-to-life") and let users choose; never one default skin tone.')
  if (!compact) {
    const more = []
    if (full.some(r => r.style === 'duo')) more.push('duo presets sit on the duo entry (the accent one works in every package, the gradient one is site and studio only)')
    if (full.some(r => r.motion3d)) more.push('3D styles animate in 3D (animate_icon with style)')
    notes.push(`One style per page or UI region; only line, solid and duo belong in 16-24px controls${more.length ? '; ' + more.join('; ') : ''}.`)
  }
  const festivalList = (festivals.length ? festivals : FESTIVALS).map(f => {
    const n = named.filter(x => x.group === f).map(x => x.name)
    return { festival: f.festival, styles: live(f.styles), category: f.category, ...(n.length ? { named: n } : {}) }
  })
  return {
    query: q || null, matched,
    uses: hits.map(u => ({ id: u.id, title: u.title, styles: u.styles })),
    // a festival named in the text: that one; "festive" in general (use festive, or festival / seasonal words): every festival's style
    ...((festivals.length || hits.some(u => u.id === 'festive')) ? { festivals: festivalList } : {}),
    ...(others.length ? { otherFestivals: others } : {}),
    ...(avatars ? { avatars: { category: 'avatars', paletteTag: 'true-to-life' } } : {}),
    recommendations,
    ...(paletteHow && !compact ? { stylePalettesHow: paletteHow } : {}),
    ...(matched ? {} : { hint: 'Nothing in the text named a job, so here is every use: pass use (one of the ids) or describe what you are making.',
      allUses: compact ? uses.map(u => ({ id: u.id, title: u.title })) : uses, ...(compact ? {} : { groups: styleGroups() }) }),
    notes,
    ...(compact ? {} : { downloads: GUIDE.downloads || { style: `${SITE}/downloads/with-icons-<style>.zip`, all: `${SITE}/downloads/with-icons-all.zip` } }),
  }
}
function stylePaletteHint(recs) {
  const r = recs.find(x => x.stylePalettes && x.stylePalettes.length > 1)
  if (!r) return 'see stylePalettes'
  const c = r.stylePalettes[1].colors   // one example is enough: every palette's colours are in stylePalettes
  return `.campaign { --with-${r.style}-c1: ${c.c1}; --with-${r.style}-c2: ${c.c2}; --with-${r.style}-accent: ${c.accent}; ... }`
}
