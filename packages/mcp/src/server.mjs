// MCP server definition (transport-agnostic). Used by the stdio bin and the Lambda handler.
import { McpServer, ResourceTemplate } from '@modelcontextprotocol/sdk/server/mcp.js'
import { z } from 'zod'
import { exportIcon, EXPORT_FORMATS } from './export-tool.mjs'
import { registerPreviewTool } from './preview-tool.mjs'
import { registerLoaderTool } from './loaders-tool.mjs'
import { FORMATS, IconError, data, getIcon, info, listCategories, listStyles, resolveIcon, searchIcons, svgOf, checkStyle, resolveName, animateIcon, listMotion, motionData, TRIGGERS, MOTION_FORMATS, listPalettes, PALETTE_ROLES, recommendStyles, styleGroups, styleUses, iconMotions, styleColours, brandExactness } from './lib.mjs'

export const SERVER_NAME = 'withicons'
export const VERSION = typeof __VERSION__ !== 'undefined' ? __VERSION__ : '0.0.0-dev'

// How to put icons in a deck or a document: one paragraph of the instructions, worded for the local or the hosted server
const slideRecipe = remote => 'Making slides and docs: call recommend_styles({ use: \'slides\' }) first, then make the whole set in one call: ' +
  `export_icon({ names: [...], style, format: 'png', size: 512, colors: { ... }${remote ? '' : ', out_dir'} }) ` +
  `(one colors set for every icon; the background stays transparent unless you set one)${remote ? '; the PNGs come back inline as base64 resources (save each under its filename), a large set in pages (next.cursor)' : ''}. ` +
  'Embed PNG, not SVG (pptxgenjs slide.addImage({ path }) or python-pptx add_picture): a 512 px PNG stays crisp from 0.5 to 3 in on a slide; use size 1024 for larger or printed icons. ' +
  "'pptx' is a one-slide deck with the icon to copy from, 'pptx-sheet' a deck of one icon in every style for choosing a look, 'pptx-animated' a ready slide with the moving icon: none of them merges into your own deck. " +
  'Single-colour styles (solid, line: color sets the ink) match a brand hex exactly; gradient and shadow styles (clay, glass, liquid, soft3d, suite ...) shade the colours you give, so they never match a brand colour exactly.'

// colour facts for the descriptions, all read from the rendered icons (lib.styleColours: the bundle-time role table)
function colourFacts(d) {
  const one = d.styleNames.filter(s => { const c = styleColours(s); return c && !c.roles.length })
  // multi-colour styles that are not palette styles (duo, blueprint): their roles, in plain words
  const extra = d.meta.styles.filter(s => !s.palette).map(s => [s.name, styleColours(s.name)]).filter(([, c]) => c && c.roles.length)
  return { one, extra, ...brandExactness() }
}
const themeText = f => 'Brand colours (hex): "#0ea5e9" or { primary, secondary?, tertiary?, ink? }, put on each icon\'s own parts by size (primary on the largest part, ' +
  'secondary the next, tertiary the third; further parts, tint and shadow take primary\'s hue) in any style, so one theme fits a mixed set. ' +
  `Exact hex (flat): ${f.exact.join(', ')}; shaded (gradients, see-through tones or shading, so the hex is one tone of several): ${f.shaded.join(', ')}. Not with palette.`

const instructions = (d, remote) => {
  const cf = colourFacts(d)
  const groups = styleGroups(), uses = styleUses()
  const cats = new Set(d.meta.categories.map(c => c.name))
  const fest = ['indian-festivals', 'christmas', 'lunar-new-year', 'valentines', 'halloween'].filter(c => cats.has(c))
  return `with icons (withicons.com): ${d.meta.icons.length} open-source (MIT) icons, each drawn in ${d.styleNames.length} styles${groups.length ? `, in ${groups.length} groups: ${groups.map(g => `${g.title} (${g.styles.join(', ')})`).join('; ')}` : ` (${d.styleNames.join(', ')})`}.
Workflow: search_icons with what the icon should show ("delete", "throw away", "user settings") -> pick a name -> get_icon(name, style, format) for paste-ready code.
Look before you choose: preview_icons(names, styles) returns ONE labelled picture (${remote ? 'an SVG sheet' : 'a PNG'}) of several icons in several styles, rows = icons, columns = styles, optionally on a dark or brand-colour background; use it to compare styles and pick between candidates instead of guessing.
Choosing a style: recommend_styles(for: "what you are making", e.g. "Diwali sale banner", "avatar picker for a kids app", "AI landing page") returns the best styles with packages, snippets, presets and palettes.${uses.length ? ` Best per job: ${uses.map(u => `${u.title.toLowerCase()}: ${u.styles.join(', ')}`).join('; ')}.` : ''} One style per page or UI region; only line, solid and duo go in 16-24px controls, the others at 32px+.
${fest.length ? `Festivals: icon categories ${fest.join(', ')} plus holiday styles with festival palettes. ` : ''}${cats.has('avatars') ? 'Avatars: category avatars (people with true-to-life skin-tone and hair palettes: offer several; animals; friendly monsters). ' : ''}Style words in a query pick the style ("cute heart" -> kawaii, "8-bit star" -> pixel, "isometric server" -> soft3d, "claymorphism" -> clay, "manga" -> anime, "toy" or "kids" -> plush).
Colours: ${cf.one.length ? `${cf.one.join(', ')} draw in one colour (currentColor: set color); the` : 'The'} others paint colour roles as CSS variables with defaults (the ink follows currentColor). list_styles gives each style's roles as its icons paint them${cf.extra.length ? ` (${cf.extra.map(([n, c]) => `${n}: ${c.summary}`).join('; ')})` : ''}. ` +
`Each icon has 20-30 colour palettes picked for it: list_palettes(name, style) shows them; get_icon / export_icon take palette: "<id>" or colors: { c1, c2, ink, ... }. ` +
`Brand colours: theme: { primary, secondary?, tertiary?, ink? } (hex) puts them on each icon's own parts, largest first, in any style (per_icon on export_icon colours single icons); the hex shows exactly in ${cf.exact.join(', ')}, shaded in the rest.
Animation: animate_icon(name, trigger loop|hover|once|inview|swap, format, style) returns code for the optional @withicons/motion package (loops, hover effects, icon-to-icon swaps); 3D styles (clay, glass, liquid, chrome, soft3d, luxe, skeuo ...) play it in 3D and soft3d returns 3-5 moves per icon.
Loading states: get_loader(query or name, style) returns an animated loader (spinners, dots, creative, festival, icon morph sequences) as one URL / one line of code (@withicons/loaders, no JS).
Whole styles as files: https://withicons.com/downloads/with-icons-<style>.zip (every SVG + an offline viewer) and with-icons-all.zip.
Files: export_icon(name, style, format) makes files: svg, pdf, png, pptx, docx, favicons, app assets, Lottie, and animated ones for slides and docs: gif (plays in PowerPoint, Keynote, Google Slides, email, chat), apng, animated-svg, pptx-animated (a slide with the moving icon). Set background to the slide colour for GIFs. ${remote ? 'This hosted server makes PNG, every still format, animated-svg and Lottie itself and returns the files inline (base64 resources named by filename); gif, apng, pptx-animated and pptx-sheet come back as the exact `npx withicons export ...` command to run.' : 'Pass out_dir to save files to disk.'}
${slideRecipe(remote)}
Formats: ${FORMATS.join(', ')}. Packages: @withicons/react|vue|svelte|angular|solid|web|classes|core|static|motion|dynamic (web = <with-icon> element, classes = <i class="with with-home"> CSS icons); every framework package, <with-icon> and the class loader carry every style. Raw files of the newest styles live in companions: @withicons/core-plus, soft3d, holiday (SVG + node data), static-plus (prebuilt SVG, sprites; soft3d's in @withicons/soft3d dist/static/), classes-plus; recommend_styles names the package per style. Names and common aliases both work (e.g. "delete" -> trash).`
}

// structuredContent carries the result; the text block is the same JSON once, compact (the MCP spec's fallback for
// clients that do not read structuredContent), or a short summary where the JSON would be long (search_icons)
const json = (v, text) => ({ content: [{ type: 'text', text: text || JSON.stringify(v) }], structuredContent: v })
const fail = e => {
  if (e instanceof IconError) { const { message, name, stack, ...rest } = e; return { isError: true, content: [{ type: 'text', text: JSON.stringify({ error: e.message, ...rest }) }] } }
  return { isError: true, content: [{ type: 'text', text: `Error: ${e && e.message ? e.message : String(e)}` }] }
}
// search_icons as text: one line per icon and the top icon's snippet (snippets and urls of all are in structuredContent).
// The rule for code, in every format: each exact match carries a snippet in structuredContent, this text shows the first
// result's only, additional and outside results never carry any; format "none" leaves the code out of both.
export function searchSummary(r) {
  // similar icons, kept apart from the matches: never mistaken for what the query names
  const extra = r.additional && r.additional.length
    ? ['', 'Additional results (loosely related, not exact matches):', ...r.additional.map(x => `- ${x.name} (${x.category}): ${x.reason}`)] : []
  if (!r.count) {
    if (extra.length) return [`No exact match for "${r.query}".`, ...extra, '', 'Use one only if it fits, or try a simpler or more general word, or browse a category (list_categories). get_icon(name, style, format) returns any icon as code.'].join('\n')
    return `No icons for "${r.query}".${r.suggestions && r.suggestions.length ? ` Did you mean: ${r.suggestions.join(', ')}?` : ''}${r.hint ? ` ${r.hint}` : ''}`
  }
  const lines = [`${r.count} icon${r.count === 1 ? '' : 's'} for "${r.query}"${r.didYouMean ? ` (showing results for "${r.didYouMean}")` : ''}, style ${r.style}:`]
  r.results.forEach((x, i) => lines.push(`${i + 1}. ${x.name} (${x.category}): ${x.reason}`))
  lines.push(...extra)
  if (r.results[0].snippet === undefined) lines.push('', 'No code in this answer (format: none). get_icon(name, style, format) returns any of them as code; structuredContent has every page url.')
  else lines.push('', `${r.results[0].name}:`, r.results[0].snippet, '', 'get_icon(name, style, format) returns any of them as code; structuredContent has every snippet and page url.')
  return lines.join("\n")
}
const safe = fn => async args => { try { return await fn(args || {}) } catch (e) { return fail(e) } }

// opts.remote: the HTTP / Lambda server (PNG from resvg-wasm; export_icon answers the frame-by-frame formats with a command)
export function createServer(opts = {}) {
  const remote = !!opts.remote
  const d = data()
  const styleNames = d.styleNames
  const categoryNames = d.meta.categories.map(c => c.name)
  const server = new McpServer({ name: SERVER_NAME, version: VERSION, title: 'with icons', websiteUrl: 'https://withicons.com' }, { instructions: instructions(d, remote), capabilities: { tools: {}, resources: {} } })
  const ro = { readOnlyHint: true, openWorldHint: false }
  const cf = colourFacts(d)
  const hex = z.string().max(40)
  const themeShape = z.union([hex, z.object({ primary: hex, secondary: hex.optional(), tertiary: hex.optional(), ink: hex.optional() }).strict()])

  server.registerTool('search_icons', {
    title: 'Search icons',
    description: 'Find icons by meaning. Understands plain English, synonyms, plurals, phrases and typos ("trash can", "throw away", "settigns", "money"). Returns ranked exact matches (icon name, title, category, confidence, why it matched, page url and a ready-to-paste snippet); didYouMean when the query was spell-corrected. When no icon carries the words it says noExactMatch and lists a few similar icons under additional (loosely related, never with a snippet): use one only if it fits, otherwise try a simpler word or browse a category. A hint says where to browse when nothing is close; suggestions (names a typo away) appear only when a name really is close. ' +
      'Snippets: every exact match carries one in structuredContent (in the format you ask for, default react) and the text shows the first one only; format "none" returns names only, with no snippet in either, so pick a name here and call get_icon for the code (use it for lists, comparisons and long queries; svg snippets are large).',
    inputSchema: {
      query: z.string().min(1).describe('What the icon should show, in plain words'),
      limit: z.number().int().min(1).max(100).optional().describe('Max results (default 10)'),
      style: z.enum(styleNames).optional().describe('Style for the snippet (default line)'),
      category: z.enum(categoryNames).optional().describe('Only icons in this category'),
      format: z.enum([...FORMATS, 'none']).optional().describe('Snippet format (default react), or "none" for names only: no snippet in the result or the text'),
    },
    annotations: { title: 'Search icons', ...ro },
  }, safe(a => { const r = searchIcons(a); return json(r, searchSummary(r)) }))

  server.registerTool('get_icon', {
    title: 'Get icon code',
    description: `Get one icon as paste-ready code or SVG. name takes a canonical name or an alias ("delete" -> trash). format: ${FORMATS.join(', ')} (default svg). ` +
      'Colours: palette (an id from list_palettes) and/or colors (roles ink, c1-c4, tint, accent, shadow, shine, edge -> hex; merged over the palette); theme puts brand colours on this icon\'s own parts; color replaces currentColor in svg / data-uri; flat bakes the CSS variables into the svg (for <img>, Figma, slides). ' +
      'The result has colors.mainRole (the colour role that paints the largest part, measured on the render) and colors.roleAreas (each role\'s share), warnings (colours that change nothing in this style), notes (e.g. a colour this style paints only as a see-through tone), appliedTheme (where each theme colour went; exact: primary shows unmixed), motion (whether animate_icon has a tuned animation) and, with include_palettes (default: a palette style with no format), the icon palette ids. list_styles says which roles each style paints.',
    inputSchema: {
      name: z.string().min(1).describe('Icon name or alias, e.g. "home", "arrow-right", "delete"'),
      style: z.enum(styleNames).optional().describe('Style (default line)'),
      format: z.enum(FORMATS).optional().describe('Output format (default svg)'),
      size: z.number().int().min(8).max(1024).optional().describe('Pixel size (default 24)'),
      color: z.string().max(40).optional().describe('Replace currentColor (svg / data-uri only), e.g. "#e11d48"'),
      flat: z.boolean().optional().describe('svg only: bake CSS-variable colours into the file (for <img>, Figma, slides, rasterizers)'),
      palette: z.string().max(60).optional().describe('Apply one of the icon colour palettes by id (see colors.suggestions in the result, or list_palettes), e.g. "classic-red"'),
      colors: z.object(Object.fromEntries(PALETTE_ROLES.map(r => [r, z.string().max(40).optional()]))).catchall(z.string().max(40)).optional()
        .describe('Change any colour: roles ink (outline), c1 (main), c2, c3, c4, tint, accent, shadow, shine, edge -> "#hex" or a CSS colour name; also accepts --with-* variable names. Merged over palette (or theme). Which roles a style paints: list_styles colours.'),
      theme: themeShape.optional().describe(themeText(cf)),
      include_palettes: z.boolean().optional().describe("List the icon's palette ids (colors.suggestions). Default: only for a palette style when no format is given"),
    },
    annotations: { title: 'Get icon code', ...ro },
  }, safe(a => {
    const { include_palettes: inc, ...rest } = a
    const pal = (d.meta.styles.find(s => s.name === (a.style || 'line')) || {}).palette
    return json(getIcon({ ...rest, includePalettes: inc !== undefined ? !!inc : !!(pal && !a.format) }))
  }))

  server.registerTool('list_styles', {
    title: 'List styles',
    description: `The ${styleNames.length} visual styles every icon is drawn in (${styleNames.join(', ')}), with their group (Essentials, Product & brand, 3D & glass, Playful, Artistic, Holidays), goodFor, what each looks like, minSize (the smallest px it reads well at: 16 for UI styles, 32 creative and palette, 48 studio and storybook) and onDark (how to use it on dark backgrounds); palette styles list their colour variables. ` +
      'Every style has colours: the roles its icons really paint, read from the rendered icons (each role\'s variables, whether it is a solid, see-through tone or gradient fill / stroke, on how many icons; empty for one-colour styles), ' +
      'and exact (whether a brand hex shows unmixed, see theme on get_icon / export_icon).',
    inputSchema: {},
    annotations: { title: 'List styles', ...ro },
  }, safe(() => json({ styles: listStyles(), groups: styleGroups().map(g => ({ id: g.id, title: g.title, blurb: g.blurb, styles: g.styles })), uses: styleUses(), next: 'recommend_styles(for: "what you are making") picks the best styles for a job, with packages and presets.' })))

  server.registerTool('recommend_styles', {
    title: 'Recommend styles',
    description: 'Which style(s) to use for a job. for: plain words about what you are making ("Diwali sale banner", "avatar picker for a kids app", "animated 3D icons for an AI landing page", "admin dashboard", "Christmas email"); or use: one of the "What are you making?" ids from withicons.com. ' +
      'Ranks by your own words: a festival named in for wins ("Halloween party app" -> halloween, "Christmas email" -> christmas, "Diwali sale" -> rangoli, utsav), then the job (AI, SaaS, kids, print ...) and look words (isometric, claymorphism, neo-brutalism); use: "festive" lists every festival with its style. ' +
      'Returns ranked styles, each with its group, what it is good for, the React import, <with-icon> and class snippets, the npm packages holding its raw files, its download-all zip, 3D motion support, holiday palettes and Duo presets; plus festival icon categories, avatar advice (inclusive skin-tone palettes) and notes. ' +
      'Several festivals named ("Diwali, Eid, Holi and Christmas"): styles rank by how many of them each covers, and a note says which style covers which festival (and that Eid has none): use a festival style per festival, or one neutral style across them. ' +
      '"Exact brand colours", a brand palette or a hex in for: flat styles (solid, line, duo ...) rank first, each entry says exactColours true or false, and a note says gradient and shadow styles cannot match a hex exactly. ' +
      'compact: true returns per style only the name, group, what it suits and the React and <with-icon> snippets (no palettes, packages, presets or downloads; about a third of the size). ' +
      'Then search_icons / get_icon(name, style) for the icons themselves.',
    inputSchema: {
      for: z.string().max(300).optional().describe('What you are making, in plain words'),
      use: z.enum(styleUses().map(u => u.id).length ? styleUses().map(u => u.id) : ['app']).optional().describe('A job id: ' + styleUses().map(u => `${u.id} (${u.title})`).join(', ')),
      icon: z.string().max(60).optional().describe('Icon the snippets show (default home), e.g. "diya" or "avatar-woman"'),
      limit: z.number().int().min(1).max(12).optional().describe('Max styles (default 6)'),
      compact: z.boolean().optional().describe('Short answer: per style only name, group, what it suits and the React and <with-icon> snippets, with no palette lists, packages, presets or downloads (default false)'),
    },
    annotations: { title: 'Recommend styles', ...ro },
  }, safe(a => json(recommendStyles(a))))

  server.registerTool('list_categories', {
    title: 'List categories',
    description: 'All icon categories with counts, or (with category) every icon in that category. Festival icons: indian-festivals (Diwali, Holi, Durga Puja), christmas, lunar-new-year, valentines, halloween; avatars: people (true-to-life skin-tone and hair palettes via list_palettes), animals and friendly monsters; ai: AI and assistant icons.',
    inputSchema: { category: z.enum(categoryNames).optional().describe('List the icons in this category') },
    annotations: { title: 'List categories', ...ro },
  }, safe(a => json(listCategories(a.category))))

  server.registerTool('resolve_icon', {
    title: 'Resolve icon name',
    description: 'Check whether a name or alias maps to exactly one icon. Returns the canonical name (status resolved), the ambiguous candidates, ' +
      'a match by meaning (status synonym: a word that is not a name or alias but means an icon, e.g. "favourites" -> star / heart, "orders" -> receipt; ' +
      'with candidates and a note; use the canonical name), or for unknown words the nearest names, didYouMean (a spelling correction) and a hint.',
    inputSchema: { name: z.string().min(1).describe('Name or alias to check') },
    annotations: { title: 'Resolve icon name', ...ro },
  }, safe(a => json(resolveIcon(a.name))))

  server.registerTool('list_palettes', {
    title: 'List colour palettes',
    description: 'The 20-30 colour palettes picked for one icon (true-to-life first, then moods: pastel, neon, retro, earthy, luxe, ...), each with its ten role colours ' +
      '(ink, c1-c4, tint, accent, shadow, shine, edge). With a style, every palette also lists the exact CSS variables it sets on that icon in that style, the icon variables with their roles and defaults, mainRole (the colour role that paints the largest part of the icon, measured on the render, e.g. c2) and roleAreas (each role\'s share of the drawn icon). ' +
      `Multi-colour styles: ${d.meta.styles.filter(x => x.palette).map(x => x.name).join(', ')}${cf.extra.length ? `, plus ${cf.extra.map(([n]) => n).join(' and ')} (their roles: list_styles)` : ''}; one-colour styles only take the ink. Apply one with get_icon(name, style, format, palette: "<id>"); for brand colours across a set use theme (get_icon / export_icon).`,
    inputSchema: {
      name: z.string().min(1).describe('Icon name or alias'),
      style: z.enum(styleNames).optional().describe('Style to map the palettes onto (e.g. kawaii, sticker, retro)'),
      tag: z.string().max(30).optional().describe('Only palettes with this tag (true-to-life, pastel, vivid, neon, earthy, retro, vintage, mono, grayscale, dark, on-dark, luxe, seasonal, nature, ocean, sunset, candy, accessible, corporate, y2k)'),
      limit: z.number().int().min(1).max(30).optional().describe('Max palettes (default all)'),
    },
    annotations: { title: 'List colour palettes', ...ro },
  }, safe(a => json(listPalettes(a))))

  const mo = motionData()
  server.registerTool('animate_icon', {
    title: 'Animate icon',
    description: 'Paste-ready animation code for an icon, using the optional @withicons/motion package (CSS, works with every style and package). ' +
      'trigger: loop = continuous (spinner, ringing bell), hover = one-shot on hover/focus (or of a .wm-trigger button), once = plays on load, inview = plays when scrolled into view, ' +
      'swap = the icon turns into another one (play -> pause, menu -> close, heart -> heart@solid). Icons with a tuned motion use it by default; preset overrides it. ' +
      'The result has intent (what the motion shows), alternates (other tuned presets of this icon, e.g. a livelier one for a title slide) and lively (the most energetic presets); pass one as preset. ' +
      `${Object.keys(mo.icons).length} icons have tuned motion. ` +
      'Pass the style the page uses: 3D styles (clay, glass, liquid, chrome, soft3d, luxe, skeuo, dock, plush) play the motion in 3D (the code adds wm-3d, motion3d: true) and the result lists moves: the moves the icon offers in that style (soft3d: 3-5, e.g. pop-up, press, hop, turn, gleam); pass one as preset. ' +
      'For a moving icon as a FILE (slides, docs, email, social) use export_icon with format gif, apng, animated-svg, pptx-animated or lottie and the same motion (motion: "loop", "hover", "swap" or a preset).',
    inputSchema: {
      name: z.string().min(1).describe('Icon name or alias'),
      trigger: z.enum(TRIGGERS).optional().describe('loop (default), hover, once, inview or swap'),
      preset: z.enum(mo.presets).optional().describe('Override the motion (e.g. spin, ring, beat, float, bounce, pop)'),
      to: z.string().max(60).optional().describe('swap only: target icon, "name" or "name@style" (default: the icon\'s suggested swap)'),
      effect: z.enum(mo.effects).optional().describe('swap only: transition (default from the spec, else fade)'),
      style: z.enum(styleNames).optional().describe('Icon style (default line)'),
      format: z.enum(MOTION_FORMATS).optional().describe('Code format (default html)'),
      duration: z.number().min(0.2).max(10).optional().describe('Seconds per cycle'),
    },
    annotations: { title: 'Animate icon', ...ro },
  }, safe(a => {
    const r = animateIcon(a)
    r.files = { tool: 'export_icon', formats: ['gif', 'apng', 'animated-svg', 'pptx-animated', 'lottie', 'dotlottie'],
      example: { name: r.name, style: r.style, format: 'gif', motion: a.trigger === 'swap' ? 'swap' : (a.preset || (a.trigger && a.trigger !== 'inview' ? a.trigger : 'loop')), ...(a.trigger === 'swap' && r.to ? { to: r.to } : {}), background: '#ffffff' } }
    return json(r)
  }))

  const colorShape = z.object(Object.fromEntries(PALETTE_ROLES.map(r => [r, z.string().max(40).optional()]))).catchall(z.string().max(40))
  server.registerTool('export_icon', {
    title: 'Export icon files',
    description: 'Make icon FILES (not code) for slides, documents, design tools, apps and social posts. ' +
      'Animated: gif (plays everywhere; set background to the slide colour), apng, animated-svg, pptx-animated (a ready 16:9 slide), lottie / dotlottie; motion picks the movement. ' +
      'Still: svg, svg-flat (colours baked in), pdf, eps, png, png-set, ico, favicon-pack, android, ios, pptx, pptx-sheet (every style), docx, and code (jsx, tsx, vue, svelte, html, css, data-uri ...). ' +
      (remote
        ? 'This hosted server makes png and every other still format, animated-svg and Lottie itself, returned inline (base64 resources named by filename); for gif, apng, pptx-animated and pptx-sheet (too slow for one request) it returns the exact `npx withicons export …` command to run. ' +
          'Large exports come in pages: when the result has next ({ cursor, remaining }), call again with the same arguments plus cursor; plain svg-flat files then come back as urls[] to the prebuilt @withicons/static SVGs on jsDelivr. '
        : 'Files are saved to out_dir when given and returned inline when small. ') +
      'Colours are baked in: set palette / colors / color, or theme (brand colours put on each icon\'s own parts, in any style) and per_icon (different colours for some icons) here. Several icons: names: ["home", "settings"], or a map { "receipt": "orders" } to name each file; icons without the palette borrow it from the first that has it, matched by part size (strict_palette: true fails instead). ' +
      'colorReport says per icon and style which colours changed nothing there (ignored), where the theme colours went (and whether primary shows exactly) and what a borrowed palette put on which part; warnings come first. ' +
      'File names default to <name>-<style>[-<variant>].<ext>; filename takes a template ({name} {style} {format} {variant} {default}) or an exact name.',
    inputSchema: {
      name: z.string().min(1).optional().describe('Icon name or alias'),
      names: z.union([z.array(z.string().min(1)).max(50), z.record(z.string().min(1), z.string().min(1).max(120))]).optional()
        .describe('List, or map icon -> file base name'),
      style: z.enum(styleNames).optional().describe('Style (default line)'),
      format: z.string().max(200).optional().describe('One format or a comma list (see the tool description). Slides and docs: png at size 512, transparent, embedded as a picture (PNG, not SVG)'),
      filename: z.string().max(120).optional().describe('Template or exact name; extension added'),
      all_styles: z.boolean().optional().describe('One file per style'),
      size: z.number().int().min(8).max(2048).optional().describe('Pixels (animated formats up to 2048)'),
      background: z.string().max(40).optional().describe('Background colour (default transparent)'),
      matte: z.string().max(40).optional().describe('gif: edge colour to blend with, kept transparent'),
      palette: z.string().max(60).optional().describe('Palette id (list_palettes)'),
      strict_palette: z.boolean().optional().describe('Fail when an icon lacks the palette'),
      colors: colorShape.optional().describe('Role -> colour (ink, c1-c4, tint, accent, shadow, shine, edge); wins over theme'),
      color: z.string().max(40).optional().describe('Ink colour (currentColor)'),
      theme: themeShape.optional().describe(themeText(cf)),
      per_icon: z.record(z.string().min(1), z.union([hex, z.object(Object.fromEntries([...['primary', 'secondary', 'tertiary'], ...PALETTE_ROLES].map(k => [k, hex.optional()]))).strict()])).optional()
        .describe('Colours for single icons, over theme: { "heart": "#e11d48", "star": { "primary": "#f59e0b", "secondary": "#fde68a" } } (a string is the primary); role keys (c1 ...) set that role on that icon only, ' +
          'e.g. keep a people avatar\'s skin (c1; hair c2, clothes c4): { "avatar-woman": { "c1": "#f6d2b6" } }. Names among the exported icons.'),
      motion: z.string().max(40).optional().describe('loop (default), hover, once, swap, none or a preset'),
      to: z.string().max(60).optional().describe('swap target, "name" or "name@style"'),
      effect: z.enum(mo.effects).optional().describe('swap transition'),
      hold: z.number().min(0).max(10).optional().describe('swap: seconds to rest on each icon'),
      duration: z.number().min(0.2).max(10).optional().describe('Seconds per motion cycle'),
      fps: z.number().int().min(1).max(60).optional().describe('gif / apng frames per second'),
      seconds: z.number().min(0.1).max(30).optional().describe('gif / apng loop length in seconds'),
      loop: z.number().int().min(0).max(100).optional().describe('gif / apng plays: 0 = forever'),
      padding: z.number().min(0).max(0.6).optional().describe('Space around the icon, share of its size'),
      stroke_width: z.number().min(0.25).max(4).optional().describe('Outline styles: stroke width (default 1.75)'),
      ...(remote ? {
        cursor: z.number().int().min(0).optional().describe('next.cursor of the previous page (same arguments)'),
      } : {
        out_dir: z.string().max(500).optional().describe('Folder to save the files in'),
        inline: z.boolean().optional().describe('Also return files inline'),
      }),
    },
    annotations: { title: 'Export icon files', readOnlyHint: remote, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  }, safe(a => exportIcon(a, { remote })))

  registerPreviewTool(server, { remote })
  registerLoaderTool(server, { json, safe, ro })

  // icon://<style>/<name>.svg
  server.registerResource('icon', new ResourceTemplate('icon://{style}/{name}.svg', {
    list: undefined,
    complete: { style: () => styleNames, name: v => d.engine.search(v || '', { limit: 20 }).map(r => r.name) },
  }), { title: 'Icon SVG', description: 'One icon in one style as SVG, e.g. icon://solid/home.svg', mimeType: 'image/svg+xml' },
  async (uri, vars) => {
    const style = checkStyle(String(vars.style))
    const name = resolveName(String(vars.name).replace(/\.svg$/, ''))
    return { contents: [{ uri: uri.href, mimeType: 'image/svg+xml', text: svgOf(name, style) }] }
  })
  server.registerResource('about', 'icon://about', { title: 'About with icons', mimeType: 'application/json' },
    async uri => ({ contents: [{ uri: uri.href, mimeType: 'application/json', text: JSON.stringify({ ...info(), styles: listStyles(), categories: listCategories().categories, motion: listMotion() }, null, 2) }] }))

  return server
}
