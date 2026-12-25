// KAWAII per-icon tuning. Skeletons are never edited for a style: everything
// icon-specific (expression, colour, face position, no-face) lives here.
//
//   face:   false            -> no face
//           { x, y, s }      -> force the face centre (eye line) and scale
//           { dx, dy, s }    -> nudge the automatic position / cap its scale
//   expr:   smile | cat | joy | wink | sleepy | shock | sad | dizzy | love | calm
//   color:  1..6             -> palette slot of the main body
//   accent: 'heart' | 'sparkle' -> a floating accent (Live icons and avatars only; none by default)
//   blush:  false            -> keep the face, drop the cheeks
//   cheeks: [[x, y], ...]    -> blush only, for icons that already draw a face
//   hide:   [i, ...]         -> skip these skeleton paths (a padlock's keyhole makes way for a face)
//   hideCuts: [i, ...]       -> skip these cutouts too (the hole a hidden path left behind)
//   fills:  false            -> no pastel body (fills authored as slabs that the outline does not hold)
//           true             -> keep the pastel body even where no outline holds it (a scanned face disc)
//   Read by ./_kawaii-draw.mjs: tube: n -> outer width of the candy tubes; tubes / panels: false -> keep plain ink /
//           do not colour ink-enclosed regions; redraw + topTok / topTube -> a front part redrawn whole and its colour;
//           badgeR, badgeTok -> badge radius and colour token; solidDots: true -> dots stay solid ink

// The candy box. Body colours are mid-pastels laid at FILL_OPACITY so they read
// as soft pastels on white and as muted jewel tones on #0B0B12, where the light
// outline and face still contrast.
export const PALETTE = [
  // [var role, colour, opacity]  warm hues sit more opaque so they stay sunny on dark
  ['fill-1', '#FF6FA5', 0.55],   // strawberry milk
  ['fill-2', '#FF9A66', 0.66],   // peach
  ['fill-3', '#FFD23A', 0.72],   // lemon custard
  ['fill-4', '#45D99A', 0.55],   // mint
  ['fill-5', '#5AB4FF', 0.55],   // baby blue
  ['fill-6', '#A98BFF', 0.58],   // lavender
]
export const BLUSH = ['blush', '#FF6F9C']
export const BLUSH_OPACITY = 0.55
export const SHINE = ['shine', '#FFFFFF']
export const ACCENT = ['accent', '#FF5C9A']
export const SPARKLE = ['sparkle', '#FFB627']

// colour by meaning first (a sun is lemon, a cloud is baby blue), else by name hash
const MEANING = [
  [/heart|gift|bookmark|tag|ticket|flag|smile|award|crown|trophy|pill|music|palette|sparkle/, 1],
  [/flame|fire|coffee|cookie|package|box|archive|bread|gauge|hammer|briefcase|store|truck|car/, 2],
  [/sun|star|zap|bolt|light|bulb|lightbulb|bell|key|coin|dollar|banknote|wallet|lemon|sticky|folder|lock|unlock|award/, 3],
  [/leaf|tree|plant|sprout|recycle|battery|check|map|landmark|globe|mountain|cactus|clipboard|calculator/, 4],
  [/cloud|droplet|water|snow|wind|umbrella|mail|message|send|wifi|phone|cloud|database|server|shield|anchor|plane|navigation/, 5],
  [/moon|night|magic|wand|brain|gamepad|headphones|camera|video|film|image|book|bot|user|crystal|planet/, 6],
]
export function colorFor(name, hash) {
  const t = TUNE[name]
  if (t && t.color) return t.color - 1
  for (const [re, c] of MEANING) if (re.test(name)) return c - 1
  return hash % PALETTE.length
}

// glyphs that should never wear a face: directional, typographic, punctuation
export const NO_FACE = /(-off$)|^((alert|check|plus|minus|x|help|info|play|pause|stop|arrow|chevron)-(circle|square|triangle)|(circle|square)-|arrow|chevron|corner|move|hash|at-sign|percent|bold|italic|underline|strikethrough|heading|type|text|align|list|quote|code|braces|pilcrow|minus|plus|check$|close|x$|menu|more-|drag-|maximize|minimize|sort|swap|shuffle|repeat|redo|undo|reply|rotate|refresh|trending|activity|chart-line|signal|loader|equal|divide|asterisk|slash|terminal|sliders|columns|sidebar|layout|table$|kanban|barcode|qr-code|link|unlink|external-link|log-in|log-out|share|git-|route|webhook|wifi|rss|fingerprint|scissors|crop|crosshair|filter|percent)/

// Avatars (avatar-*) draw their own face: never stamp a second one. People and creatures alike
// get kawaii's blush under their own eyes (a symmetric pair of small closed cutouts), placed just
// below and outside each eye; creatures keep the heart accent, people stay quiet (no accent).
const PEOPLE = /^avatar-(baby|boy|girl|teen|man|woman|older|person)/
const NO_CHEEKS = new Set(['avatar-robot', 'avatar-alien', 'avatar-ghost', 'avatar-monster', 'avatar-owl', 'avatar-dino', 'avatar-frog'])
export function avatarTune(icon) {
  const name = String(icon && icon.name || '')
  if (!name.startsWith('avatar-')) return null
  const t = { face: false }
  if (PEOPLE.test(name)) {
    t.accent = false
    // People: the skeleton's eye dots and smile, filleted at kawaii's chubby weight, melt into the chin
    // (a beard-like blob). Hide them (paths + their cutouts) and stamp kawaii's own tiny face on the eye line.
    // With glasses the lenses are the eyes: only the smile goes, and the blush sits under the lenses.
    const bb = pts => { let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity; for (const [x, y] of pts) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y } return { x0, x1, y0, y1, w: x1 - x0, h: y1 - y0, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 } }
    const feat = (p) => {
      if (p.plate !== 'K' || !p.subs || p.subs.length !== 1 || p.subs[0].closed) return null
      const b = bb(p.subs[0].pts)
      if (b.w > 4.6 || b.h > 1.6 || b.cx < 8 || b.cx > 16 || b.cy < 9.5 || b.cy > 16) return null
      return b.w < 0.6 ? 'eye' : 'mouth'
    }
    const glasses = (icon.paths || []).some(p => p.plate === 'A' && p.subs && p.subs.length === 1 && p.subs[0].closed && (b => b.w > 3 && b.w < 5 && b.cy > 9 && b.cy < 13.5 && b.cx > 6.5 && b.cx < 17.5)(bb(p.subs[0].pts)))
    const hide = [], ds = new Set(), eyeAt = []
    ;(icon.paths || []).forEach((p, i) => {
      const k = feat(p)
      if (!k || (glasses && k === 'eye')) return
      hide.push(i); ds.add(p.d)
      if (k === 'eye') eyeAt.push(bb(p.subs[0].pts))
    })
    const hideCuts = []
    ;(icon.cutouts || []).forEach((c, i) => {
      if (ds.has(c.d)) { hideCuts.push(i); return }
      const s = c.subs && c.subs[0]
      if (!s || !s.closed || c.subs.length !== 1) return
      const b = bb(s.pts)
      if (b.w < 2.2 && b.h < 2.2 && eyeAt.some(e => Math.abs(e.cx - b.cx) < 0.3 && Math.abs(e.cy - b.cy) < 0.6)) hideCuts.push(i)
    })
    // a short highlight stroke on a bald scalp: at 2.2 it is an ink blob; kawaii's own shine arc does its job
    ;(icon.paths || []).forEach((p, i) => {
      if (p.plate !== 'A' || !p.subs || p.subs.length !== 1 || p.subs[0].closed) return
      const b = bb(p.subs[0].pts)
      if (Math.max(b.w, b.h) < 2.6 && b.cy > 5 && b.cy < 9 && b.cx > 7 && b.cx < 17 && b.w > 0.5) hide.push(i)
    })
    if (hide.length) { t.hide = hide; t.hideCuts = hideCuts }
    if (glasses) {
      // Glasses: at kawaii's chubby 2.2 the lens rings swallow the lenses (they read as sunglasses). The frames are
      // drawn by the core at a finer weight round clear, glazed lenses, with dot eyes behind them and a small smile.
      const idx = [], lens = []
      ;(icon.paths || []).forEach((p, i) => {
        if (p.plate !== 'A' || !p.subs || p.subs.length !== 1) return
        const q = p.subs[0], b = bb(q.pts)
        if (q.closed && b.w > 3 && b.w < 5 && b.cy > 9 && b.cy < 13.5 && b.cx > 6.5 && b.cx < 17.5) { idx.push(i); lens.push(b) }
        else if (!q.closed && b.w < 2 && b.h < 0.3 && Math.abs(b.cx - 12) < 0.5 && b.cy > 9 && b.cy < 13.5) idx.push(i) // the bridge
      })
      const mouth = (icon.paths || []).map((p, i) => hide.includes(i) && feat(p) === 'mouth' ? bb(p.subs[0].pts) : null).find(Boolean)
      t.hide = [...(t.hide || []), ...idx]
      t.glass = { idx, eyes: lens.map(b => [b.cx, b.cy]), lensBottom: Math.max(...lens.map(b => b.y1)), mouth: mouth ? [mouth.cx, mouth.cy] : [12, 14.75] }
    }
    if (eyeAt.length === 2 && !glasses) {
      const y = (eyeAt[0].cy + eyeAt[1].cy) / 2, gap = Math.abs(eyeAt[0].cx - eyeAt[1].cx)
      t.face = { x: 12, y: Math.round((y + 0.25) * 100) / 100, s: Math.round(Math.min(1.05, gap / 4.7) * 100) / 100 }
      return t
    }
  }
  if (NO_CHEEKS.has(name)) return t
  const eyes = []
  for (const c of icon.cutouts || []) for (const s of c.subs || []) {
    if (!s.closed || !s.pts.length) continue
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity
    for (const [x, y] of s.pts) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y }
    if (x1 - x0 < 2.2 && y1 - y0 < 2.2) eyes.push([(x0 + x1) / 2, (y0 + y1) / 2])
  }
  // the topmost symmetric pair about x = 12
  eyes.sort((a, b) => a[1] - b[1] || a[0] - b[0])
  for (const L of eyes) {
    if (L[0] >= 12) continue
    const R = eyes.find(e => Math.abs(e[0] - (24 - L[0])) < 0.3 && Math.abs(e[1] - L[1]) < 0.3)
    if (!R) continue
    const dx = 0.95, dy = 2.05
    t.cheeks = [[Math.round((L[0] - dx) * 100) / 100, Math.round((L[1] + dy) * 100) / 100], [Math.round((R[0] + dx) * 100) / 100, Math.round((R[1] + dy) * 100) / 100]]
    break
  }
  return t
}

const person = (x, y, r, w, b, plate = 'K') => [ // head circle and closed bust: head centre, radius, bust width, bottom
  { d: `M${x + r} ${y} A${r} ${r} 0 1 1 ${x - r} ${y} A${r} ${r} 0 1 1 ${x + r} ${y} Z`, plate },
  { d: `M${x - w / 2} ${b} V${b - 1.5} A4 4 0 0 1 ${x - w / 2 + 4} ${b - 5.5} H${x + w / 2 - 4} A4 4 0 0 1 ${x + w / 2} ${b - 1.5} V${b} Z`, plate }]
const FRAME = 'M5.5 4.75 H17 A2 2 0 0 1 19 6.75 V18.5 A2 2 0 0 1 17 20.5 H5.5 A2 2 0 0 1 3.5 18.5 V6.75 A2 2 0 0 1 5.5 4.75 Z'
const K = d => ({ d, plate: 'K' }), A_ = d => ({ d, plate: 'A' }), S_ = d => ({ d, plate: 'S' })
const COPY = 'M5 3 H13 A2 2 0 0 1 15 5 V13 A2 2 0 0 1 13 15 H5 A2 2 0 0 1 3 13 V5 A2 2 0 0 1 5 3 Z', COPY_S = S_('M10.5 8.5 H19 A2 2 0 0 1 21 10.5 V19 A2 2 0 0 1 19 21 H10.5 A2 2 0 0 1 8.5 19 V10.5 A2 2 0 0 1 10.5 8.5 Z')
const TAB = 'M5 3 H15 A2 2 0 0 1 17 5 V17 A2 2 0 0 1 15 19 H5 A2 2 0 0 1 3 17 V5 A2 2 0 0 1 5 3 Z', DIE = 'M12 3 H19 A2 2 0 0 1 21 5 V12 A2 2 0 0 1 19 14 H12 A2 2 0 0 1 10 12 V5 A2 2 0 0 1 12 3 Z', PIC = 'M8 3.5 H20 A2 2 0 0 1 22 5.5 V14.5 A2 2 0 0 1 20 16.5 H8 A2 2 0 0 1 6 14.5 V5.5 A2 2 0 0 1 8 3.5 Z'
const FOLD = 'M3 5 A1.5 1.5 0 0 1 4.5 3.5 H8 L10 5.5 H16 A1.5 1.5 0 0 1 17.5 7 V14 A1.5 1.5 0 0 1 16 15.5 H4.5 A1.5 1.5 0 0 1 3 14 Z'
const back = person(15.75, 7, 3.4, 10, 20.5)
export const TUNE = {
  // drawn whole for kawaii: a front part (plate S) over an unbroken back part, where the line drawing cuts the back away
  copy: { redraw: { paths: [K('M5 3 H13 A2 2 0 0 1 15 5 V13 A2 2 0 0 1 13 15 H5 A2 2 0 0 1 3 13 V5 A2 2 0 0 1 5 3 Z'), S_('M10.5 8.5 H19 A2 2 0 0 1 21 10.5 V19 A2 2 0 0 1 19 21 H10.5 A2 2 0 0 1 8.5 19 V10.5 A2 2 0 0 1 10.5 8.5 Z')], fills: ['M5 3 H13 A2 2 0 0 1 15 5 V13 A2 2 0 0 1 13 15 H5 A2 2 0 0 1 3 13 V5 A2 2 0 0 1 5 3 Z'] }, topTok: ['sky'], face: { x: 14.75, y: 14.4, s: 0.95 } },
  files: { redraw: { paths: [K('M5.5 2.5 H12.5 A2 2 0 0 1 14.5 4.5 V16 A2 2 0 0 1 12.5 18 H5.5 A2 2 0 0 1 3.5 16 V4.5 A2 2 0 0 1 5.5 2.5 Z'), S_('M10 6 H16 L20.5 10.5 V19.5 A2 2 0 0 1 18.5 21.5 H10 A2 2 0 0 1 8 19.5 V8 A2 2 0 0 1 10 6 Z'), S_('M16 6 V10.5 H20.5')], fills: ['M5.5 2.5 H12.5 A2 2 0 0 1 14.5 4.5 V16 A2 2 0 0 1 12.5 18 H5.5 A2 2 0 0 1 3.5 16 V4.5 A2 2 0 0 1 5.5 2.5 Z'] }, topTok: ['milk'], face: { x: 14.25, y: 15, s: 0.95 } },
  paste: { redraw: { paths: [K('M5 4.5 H15 A2 2 0 0 1 17 6.5 V17.5 A2 2 0 0 1 15 19.5 H5 A2 2 0 0 1 3 17.5 V6.5 A2 2 0 0 1 5 4.5 Z'), A_('M8 2.5 H12 A1 1 0 0 1 13 3.5 V5.5 A1 1 0 0 1 12 6.5 H8 A1 1 0 0 1 7 5.5 V3.5 A1 1 0 0 1 8 2.5 Z'), S_('M12 10 H19 A2 2 0 0 1 21 12 V19.5 A2 2 0 0 1 19 21.5 H12 A2 2 0 0 1 10 19.5 V12 A2 2 0 0 1 12 10 Z'), S_('M13.25 14 H17.75'), S_('M13.25 17.5 H16')], fills: ['M5 4.5 H15 A2 2 0 0 1 17 6.5 V17.5 A2 2 0 0 1 15 19.5 H5 A2 2 0 0 1 3 17.5 V6.5 A2 2 0 0 1 5 4.5 Z', 'M8 2.5 H12 A1 1 0 0 1 13 3.5 V5.5 A1 1 0 0 1 12 6.5 H8 A1 1 0 0 1 7 5.5 V3.5 A1 1 0 0 1 8 2.5 Z'] }, topTok: ['milk'] },
  edit: { redraw: { paths: [K('M5 5 H17 A2 2 0 0 1 19 7 V19 A2 2 0 0 1 17 21 H5 A2 2 0 0 1 3 19 V7 A2 2 0 0 1 5 5 Z'), S_('M8.5 15.5 L9.8 10.6 L17.13 3.33 A2.5 2.5 0 0 1 20.67 6.87 L13.35 14.2 Z'), S_('M9.8 10.6 L13.35 14.2')], fills: ['M5 5 H17 A2 2 0 0 1 19 7 V19 A2 2 0 0 1 17 21 H5 A2 2 0 0 1 3 19 V7 A2 2 0 0 1 5 5 Z'] }, topTok: ['lemon'] },
  'external-link': { redraw: { paths: [K(FRAME), S_('M10.5 13.5 L20.25 3.75'), S_('M14 3.75 H20.25 V10')], fills: [FRAME] }, topTube: 'pink' },
  'log-in': { redraw: { paths: [K('M12 3.5 H18 A2 2 0 0 1 20 5.5 V18.5 A2 2 0 0 1 18 20.5 H12 A2 2 0 0 1 10 18.5 V5.5 A2 2 0 0 1 12 3.5 Z'), S_('M2.5 12 H14.5'), S_('M10.5 8 L14.5 12 L10.5 16')], fills: ['M12 3.5 H18 A2 2 0 0 1 20 5.5 V18.5 A2 2 0 0 1 18 20.5 H12 A2 2 0 0 1 10 18.5 V5.5 A2 2 0 0 1 12 3.5 Z'] }, topTube: 'mint' },
  'log-out': { redraw: { paths: [K('M6 3.5 H12 A2 2 0 0 1 14 5.5 V18.5 A2 2 0 0 1 12 20.5 H6 A2 2 0 0 1 4 18.5 V5.5 A2 2 0 0 1 6 3.5 Z'), S_('M9 12 H21.25'), S_('M17.25 8 L21.25 12 L17.25 16')], fills: ['M6 3.5 H12 A2 2 0 0 1 14 5.5 V18.5 A2 2 0 0 1 12 20.5 H6 A2 2 0 0 1 4 18.5 V5.5 A2 2 0 0 1 6 3.5 Z'] }, topTube: 'pink' },
  'copy-check': { redraw: { paths: [K(COPY), COPY_S, S_('M12 15 L14 17 L17.75 12.75')], fills: [COPY] }, topTok: ['mint'] },
  'copy-plus': { redraw: { paths: [K(COPY), COPY_S, S_('M14.75 12.25 V17.25'), S_('M12.25 14.75 H17.25')], fills: [COPY] }, topTok: ['sky'] },
  'tablet-smartphone': { redraw: { paths: [K(TAB), S_('M14.5 9 H19.5 A1.5 1.5 0 0 1 21 10.5 V20 A1.5 1.5 0 0 1 19.5 21.5 H14.5 A1.5 1.5 0 0 1 13 20 V10.5 A1.5 1.5 0 0 1 14.5 9 Z'), S_('M16.25 18.25 H17.75')], fills: [TAB] }, topTok: ['lilac'] },
  dices: { redraw: { paths: [K(DIE), K('M17.5 6.25 V6.75'), S_('M5 10 H12 A2 2 0 0 1 14 12 V19 A2 2 0 0 1 12 21 H5 A2 2 0 0 1 3 19 V12 A2 2 0 0 1 5 10 Z'), S_('M6.5 13.25 V13.75'), S_('M10.5 17.25 V17.75')], fills: [DIE] }, topTok: ['white'] },
  images: { redraw: { paths: [K(PIC), S_('M4 8 H16 A2 2 0 0 1 18 10 V19 A2 2 0 0 1 16 21 H4 A2 2 0 0 1 2 19 V10 A2 2 0 0 1 4 8 Z'), S_('M2 18 L6 14 A1.41 1.41 0 0 1 8 14 L15 21'), S_('M13.25 12.25 V12.5')], fills: [PIC] }, topTok: ['mint'] },
  folders: { redraw: { paths: [K(FOLD), S_('M8 10 A1.5 1.5 0 0 1 9.5 8.5 H12.5 L14.5 10.5 H19.5 A1.5 1.5 0 0 1 21 12 V19 A1.5 1.5 0 0 1 19.5 20.5 H9.5 A1.5 1.5 0 0 1 8 19 Z')], fills: [FOLD] }, topTok: ['lemon'], face: { x: 14.5, y: 15, s: 0.95 } },
  'users-round': { redraw: { paths: [...back, ...person(8.75, 9, 3.75, 12.5, 21.25, 'S')].map(p => ({ ...p, d: p.d.replace(/A4 4 0 0 1 (\S+) (\S+) H(\S+) A4 4/, (_, a, b, c) => `A4 4.5 0 0 1 ${a} ${b} H${c} A4 4.5`) })), fills: back.map(p => p.d) }, topTok: ['skin', 'mint'], face: { x: 8.75, y: 9.1, s: 0.62, blush: false } },
  'user-round': { face: { x: 12, y: 7.1, s: 0.66, blush: false } },
  wifi: { fills: false, tube: 3.3 }, 'wifi-off': { fills: false, tube: 3.3, face: false }, 'wifi-low': { tube: 3.6, fills: false }, bluetooth: { fills: false }, 'bluetooth-connected': { fills: false }, 'bluetooth-off': { fills: false },
  'case-sensitive': { tube: 3.3 }, 'a-large-small': { tube: 3.3 }, 'spell-check': { tube: 3.1 }, waves: { tube: 3.2 }, recycle: { tube: 3.1 }, 'audio-waveform': { tube: 3 },
  'briefcase-business': { panels: false }, 'phone-missed': { tube: 3.2 },
  'avatar-woman-bun': { face: { x: 12, y: 15.5, s: 0.95 }, accent: false },
  'heading-4': { tube: 3.2 },
  refresh: { tube: 3.7 }, link: { tube: 3.7 }, 'link-2': { tube: 3.7 }, 'timer-reset': { tube: 3.4 }, history: { tube: 3.6 }, 'list-checks': { tube: 3 }, 'list-ordered': { tube: 2.9 },
  power: { fills: false }, circle: { hide: [1] }, 'battery-charging': { hide: [2, 3] }, ban: { panels: false }, unlink: { panels: false }, film: { panels: false }, crosshair: { panels: false },
  users: { redraw: { paths: [...back, ...person(8.75, 9, 3.75, 12.5, 21.25, 'S')], fills: back.map(p => p.d) }, topTok: ['skin', 'lilac'], face: { x: 8.75, y: 9.1, s: 0.62, blush: false } },

  star: { expr: 'wink' },
  sparkles: { face: false, accent: false },
  moon: { expr: 'sleepy' },
  sun: { expr: 'joy' },
  heart: { expr: 'joy' },
  'heart-pulse': { face: false },
  // the dragon trades its angry brows and eyes for kawaii's own face; antlers and whiskers stay
  'dragon-head': { hide: [3, 4, 5, 6, 7], hideCuts: [0, 1, 2, 3, 4, 5], face: { x: 12, y: 15.25, s: 1 }, expr: 'smile', color: 1, accent: false },
  smile: { face: false, accent: false, cheeks: [[6.6, 12.9], [17.4, 12.9]] },
  bot: { face: false, accent: false, cheeks: [[7.5, 16.7], [16.5, 16.7]] },
  signal: { fills: false },
  battery: { face: false, panels: false },
  camera: { face: { near: [12, 7.4, 1.6], sMin: 0.6 } },
  lock: { hide: [2] },
  unlock: { hide: [2] },
  user: { face: { near: [12, 7.8, 1.6] } },
  'user-plus': { face: { x: 8.5, y: 7.8, s: 0.6, blush: false } },
  'user-check': { face: { x: 8.5, y: 7.8, s: 0.6, blush: false } },
  'user-minus': { face: { x: 8.5, y: 7.8, s: 0.6, blush: false } },
  'user-x': { face: { x: 8.5, y: 7.8, s: 0.6, blush: false } },
  'user-circle': { face: { x: 12, y: 9.75, s: 0.56, blush: false } },
  'calendar-days': { face: false },
  'calendar-plus': { face: false },
  'calendar-check': { face: false },
  'zoom-out': { face: false },
  'zoom-in': { face: false },
  wrench: { face: false },
  'video-call': { face: false },
  'file-video': { face: false },
  'bell-off': { face: false },
  'shield-alert': { face: false },
  'phone-off': { face: false },
  'microphone-off': { face: false },
  cloud: { expr: 'calm' },
  'cloud-rain': { expr: 'sad' },
  'cloud-lightning': { expr: 'shock' },
  'cloud-snow': { expr: 'calm' },
  'alert-triangle': { face: false },
  'alert-circle': { face: false },
  'info-circle': { face: false },
  'help-circle': { face: false },
  'x-circle': { face: false },
  'plus-circle': { face: false },
  'minus-circle': { face: false },
  'check-circle': { face: false },
  'check-square': { face: false },
  ban: { face: false },
  trash: { expr: 'sad' },
  'thumbs-down': { expr: 'sad' },
  'thumbs-up': { expr: 'joy' },
  bug: { expr: 'dizzy' },
  gift: { face: false },
  coffee: { expr: 'calm' },
  rocket: { expr: 'joy' },
  bell: { expr: 'joy' },
  'bell-ring': { expr: 'shock' },
  'bell-off': { expr: 'sleepy' },
  'volume-off': { face: true, expr: 'sleepy' },
  'eye-off': { expr: 'sleepy' },
  clock: { face: false },
  'alarm-clock': { face: false },
  timer: { face: false },
  watch: { face: false },
  compass: { face: false },
  gauge: { face: false },
  target: { face: false, panels: false },
  globe: { face: false },
  'chart-pie': { face: false },
  'pause': { face: false },
  'stop': { expr: 'calm' },
  // ---- final QA (all 500 icons) ---------------------------------------------
  // icons that already draw a face: never stamp a second one, blush their own
  cat: { face: false, accent: false, cheeks: [[6.3, 14.9], [17.7, 14.9]] },
  frown: { face: false, accent: false, cheeks: [[6.4, 12.6], [17.6, 12.6]] },
  meh: { face: false, accent: false, cheeks: [[6.4, 12.6], [17.6, 12.6]] },
  laugh: { face: false, accent: false, cheeks: [[6.1, 12.4], [17.9, 12.4]] },
  angry: { face: false, accent: false },
  dog: { face: false },
  rabbit: { face: false },
  'scan-face': { fills: true, face: false, accent: false, cheeks: [[7.3, 12.6], [16.7, 12.6]] },
  // a face crammed beside an inner glyph, or right above one (reads as two mouths)
  'address-book': { face: false },
  'id-card': { face: false },
  'sticky-note': { face: false },
  'folder-search': { face: false },
  'folder-minus': { face: false },
  'file-minus': { face: false },
  'message-circle-more': { face: false },
  'cloud-upload': { face: false },
  'cloud-download': { face: false },
  // placed by hand
  'piggy-bank': { hide: [5, 7], hideCuts: [1], fills: true, color: 1, face: { x: 14.25, y: 13.75, s: 0.8 } },
  hotel: { face: { x: 13.5, y: 10.4, s: 0.74 } },
  bus: { face: { x: 12, y: 9.25, s: 0.8 } },
  'user-cog': { face: { x: 8.5, y: 7.8, s: 0.6, blush: false } },
  'user-search': { face: { x: 8.5, y: 7.8, s: 0.6, blush: false } },
  'user-pen': { face: { x: 8.5, y: 7.8, s: 0.6, blush: false } },
  // body colours for the run 14 icons: bakery in peach and lemon custard, baby pastels, a mint clinic chair and mosque,
  // a strawberry crayon, a tooth-crown in the tooth's peach, a peach worried face like frown
  baguette: { color: 2 },
  croissant: { color: 3 },
  wheat: { color: 3 },
  'rolling-pin': { color: 3 },
  oven: { color: 2 },
  playground: { color: 3 },
  crayon: { color: 1 },
  stroller: { color: 1 },
  'baby-bottle': { color: 5 },
  'dental-chair': { color: 4 },
  'tooth-crown': { color: 2 },
  worried: { color: 2 },
  mosque: { color: 4 },
}
