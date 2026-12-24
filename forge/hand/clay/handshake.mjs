// forge/hand/clay/handshake.mjs: a clay handshake. A violet hand from the right folds four plump finger rolls over a
// peach hand from the left, whose thumb lies across the top; candy-pink and teal cuffs. Every part is one lump from the
// style's own model and light (_clay-core.mjs), stacked back to front with a soft contact shadow under each.
import { parsePath, resample, distToPolyline, pointInRing } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build, ellD } from '../../styles/_clay-core.mjs'

const r2 = n => Math.round(n * 100) / 100
// tiny closed rings just inside the edge, so the model claims the fill exactly as drawn
function anchors(f, r = 1.33) {
  const out = []
  for (const s of parsePath(f)) for (const o of resample(s.pts, 0.8, true)) for (const sg of [1, -1]) {
    const p = [o.p[0] - sg * o.t[1] * (r + 0.02), o.p[1] + sg * o.t[0] * (r + 0.02)]
    if (pointInRing(p, s.pts) && distToPolyline(p, s.pts, true) >= r) out.push(p)
  }
  return out.map(([x, y]) => `M${r2(x)} ${r2(y)}h0.02v0.02h-0.02Z`).join('')
}
const lump = (name, { f }) => {
  const c = anchors(f), subs = parsePath(c)
  const fills = [{ d: f, subs: parsePath(f), set: setOf(parsePath(f).map(s => resample(s.pts, 0.25, true).map(o => o.p))) }]
  return { name, paths: [{ id: 'p0', d: c, plate: 'K', subs }], fills, cutouts: [], lines: subs.map(s => ({ pts: s.pts, closed: s.closed, plate: 'K', pathId: 'p0' })) }
}
// each lump swaps the body role c1 for its own, with fallback tint and shade in the same hue
const HEX = {
  c1: { c1: '#7B6CFF', tint: '#E3DEFF', shadow: '#24166B' },
  c2: { c1: '#FFB084', tint: '#FFE8D8', shadow: '#7A3216' },
  c3: { c1: '#FF6FA3', tint: '#FFE1EF', shadow: '#6A1041' },
  c4: { c1: '#2CCDB6', tint: '#D0F7F0', shadow: '#09474E' },
}

const THUMB = 'M5.6 6.8 L9.4 6.9 C11.6 7.2 13.7 8.1 15.5 9.2 C16.7 10 16.5 11.9 14.9 12.2 C13.2 12.3 11.6 11.3 10.2 11.4 C9.2 11.5 8.4 12.6 7 13.2 L3.6 12.6 Z'
const RIGHT = 'M18.2 6.8 C16.4 7.1 14.6 6 12.7 6.3 C11 6.6 9.8 7.6 8.8 9.4 L13.8 17 C15.6 17.4 17.8 16 20.2 13.2 Z'
// a finger: a capsule from knuckle to tip
const cap = (x0, y0, x1, y1, r = 1.55) => {
  const l = Math.hypot(x1 - x0, y1 - y0), nx = r2((y0 - y1) / l * r), ny = r2((x1 - x0) / l * r)
  return { finger: true, f: `M${r2(x0 + nx)} ${r2(y0 + ny)}A${r} ${r} 0 0 1 ${r2(x0 - nx)} ${r2(y0 - ny)}L${r2(x1 - nx)} ${r2(y1 - ny)}A${r} ${r} 0 0 1 ${r2(x1 + nx)} ${r2(y1 + ny)}Z` }
}
const PARTS = [
  ['c2', cap(17, 15.6, 15.2, 17.6)],
  ['c1', { f: RIGHT }],
  ['c1', cap(14.8, 14.8, 13, 19.1)],
  ['c1', cap(13, 13, 10.4, 17.9)],
  ['c1', cap(11.4, 11.4, 8.2, 16)],
  ['c1', cap(9.8, 10.2, 6.5, 13.9)],
  ['c2', { f: THUMB }],
  ['c3', { f: 'M4.4 4.5 Q5 4.2 5.6 4.5 L6.8 5.2 Q7.5 5.7 7.2 6.5 L4.6 13.6 Q4.2 14.5 3.3 14 L1.5 13 Q0.7 12.5 1 11.7 L3.6 5.2 Q3.9 4.7 4.4 4.5 Z' }],
  ['c4', { f: 'M19.6 4.5 Q19 4.2 18.4 4.5 L17.2 5.2 Q16.5 5.7 16.8 6.5 L19.4 13.6 Q19.8 14.5 20.7 14 L22.5 13 Q23.3 12.5 23 11.7 L20.4 5.2 Q20.1 4.7 19.6 4.5 Z' }],
]
export default function render(icon) {
  const name = (icon && icon.name) || 'handshake'
  const defs = [], body = [], seen = new Map()
  // identical gradients (shine, rim, walls) are shared by all lumps
  const add = ([t, { id, ...a }, stops]) => {
    const k = JSON.stringify([t, a, stops])
    if (!seen.has(k)) { seen.set(k, `wg-clay-${name}-${seen.size}`); defs.push([t, { id: seen.get(k), ...a }, stops]) }
    return seen.get(k)
  }
  add(['radialGradient', { id: '', cx: 12, cy: 19.5, r: 8, gradientUnits: 'userSpaceOnUse' }, [[0, 0.3], [0.55, 0.2], [1, 0]].map(([offset, o]) => ['stop', { offset, 'stop-color': 'var(--with-clay-shadow, #24166B)', 'stop-opacity': o }])])
  body.push(['path', { d: ellD(12, 19.5, 8, 1.6), fill: `url(#wg-clay-${name}-0)`, class: 'wm-shadow' }])
  body.push(['path', { d: ellD(12, 19.4, 5, 0.75), fill: 'var(--with-clay-shadow, #24166B)', 'fill-opacity': 0.13, class: 'wm-shadow' }])
  for (const [role, p] of PARTS) {
    const [[, , grads], ...nodes] = build(lump(name, p))
    const paint = v => typeof v !== 'string' ? v : v.replace(/var\(--with-clay-(c1|tint|shadow), #\w+\)/g, (m, r) => `var(--with-clay-${r === 'c1' ? role : r}, ${HEX[role][r]})`)
    const all = a => Object.fromEntries(Object.entries(a).map(([k, v]) => [k, paint(v)]))
    const byId = new Map(grads.map(g => [g[1].id, [g[0], all(g[1]), g[2].map(([s, b]) => [s, all(b)])]]))
    nodes.filter(n => n[1].class !== 'wm-shadow').forEach((n, i) => {
      if (p.finger && (i === 2 || i === 4)) return   // a finger is small: one shade band and the lit lip carry it
      const a = all(n[1])
      for (const k of ['fill', 'stroke']) if (a[k]) a[k] = a[k].replace(/#(wg-[\w-]+)/, (m, id) => '#' + add(byId.get(id)))
      body.push([n[0], a])
    })
  }
  return [['defs', {}, defs], ...body]
}
