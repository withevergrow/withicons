// forge/hand/soft3d/server-off.mjs: a light grey two-unit server stack drawn whole, with a small glossy "off" button at the lower right instead of a red slash on a black stack that vanished on dark backgrounds.
// The base object is built by the style's own solid builder (so it matches server in soft3d), slightly smaller to make
// room; the "off" badge is a glossy accent token with a white bar and a soft contact shadow, the same badge as bell-off.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf, unionSets } from '../../kernel/bool.mjs'
import { build } from '../../styles/_soft3d-core.mjs'

const N = 'server-off', AS = 'server'
const f = n => +(+n).toFixed(2)
// scale an absolute skeleton path (M L H V C A Z) by k about (ox, oy)
const sc = (d, k, ox, oy) => d.replace(/([MLHVCA])([^MLHVCAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? ox + (x - ox) * k : c === 'V' ? oy + (x - oy) * k : c === 'A' ? (i % 7 < 2 ? x * k : i % 7 === 5 ? ox + (x - ox) * k : i % 7 === 6 ? oy + (x - oy) * k : x) : i % 2 ? oy + (x - oy) * k : ox + (x - ox) * k).map(f).join(' '))
const K = 0.88, O = [3,2.5]
const PATHS = [["M5 2.5 H19 A2 2 0 0 1 21 4.5 V8 A2 2 0 0 1 19 10 H5 A2 2 0 0 1 3 8 V4.5 A2 2 0 0 1 5 2.5 Z","K"],["M5 14 H19 A2 2 0 0 1 21 16 V19.5 A2 2 0 0 1 19 21.5 H5 A2 2 0 0 1 3 19.5 V16 A2 2 0 0 1 5 14 Z","K"],["M7 6.25 V6.26 M11 6.25 H17","A"],["M7 17.75 V17.76 M11 17.75 H17","A"]]
const FILLS = ["M5 2.5 H19 A2 2 0 0 1 21 4.5 V8 A2 2 0 0 1 19 10 H5 A2 2 0 0 1 3 8 V4.5 A2 2 0 0 1 5 2.5 Z","M5 14 H19 A2 2 0 0 1 21 16 V19.5 A2 2 0 0 1 19 21.5 H5 A2 2 0 0 1 3 19.5 V16 A2 2 0 0 1 5 14 Z"]
const CUTS = ["M8 6.25 A1 1 0 1 1 6 6.25 A1 1 0 1 1 8 6.25 Z","M8 17.75 A1 1 0 1 1 6 17.75 A1 1 0 1 1 8 17.75 Z","M11 6.25 H17","M11 17.75 H17"]

function skeleton() {
  const ps = PATHS.map(([d, plate], i) => { const dd = sc(d, K, ...O); return { id: 'p' + i, d: dd, plate, subs: parsePath(dd) } })
  const fs = FILLS.map(d0 => { const d = sc(d0, K, ...O), subs = parsePath(d); return { d, subs, set: setOf(subs.map(s => s.pts)) } })
  return {
    name: N, __as: AS, category: 'x', paths: ps, fills: fs,
    cutouts: CUTS.map(d0 => { const d = sc(d0, K, ...O); return { d, subs: parsePath(d) } }),
    lines: ps.flatMap(p => p.subs.map(s => ({ pts: s.pts, closed: s.closed, plate: p.plate, pathId: p.id }))),
    fillSet: fs.length ? unionSets(fs.map(x => x.set)) : [],
  }
}
function fit(sk) {
  let last = null
  for (const lite of [0, 1, 2, 3]) {
    try { const n = build(sk, lite, { mods: true }); if (n && n.length > 1) { last = n; if (JSON.stringify(n).length < 15000) return n } } catch { /* next */ }
  }
  return last
}
// fallback colours by role (the base's palette, re-tuned for the "off" state)
const HEX = {"c1":"#AEB8C8","c3":"#8590A3"}
const recolour = n => Array.isArray(n) ? n.map(recolour) : n && typeof n === 'object'
  ? Object.fromEntries(Object.entries(n).map(([k, v]) => [k, typeof v === 'string'
    ? v.replace(/var\(--with-soft3d-(\w+), #[0-9A-Fa-f]{3,8}\)/g, (m, r) => HEX[r] ? `var(--with-soft3d-${r}, ${HEX[r]})` : m) : recolour(v)]))
  : n

// the "off" badge
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF'), RED = v('accent', '#E8392E')
const gid = 90, gu = `url(#wg-soft3d-${N}-${gid})`
const stop = (o, c, op) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': op }]
const GRAD = ['radialGradient', { id: `wg-soft3d-${N}-${gid}`, cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.3)]]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const badge = (cx, cy, r = 3.3) => [
  P(ell(cx + 0.45, cy + 0.85, r + 0.3), { fill: SH, 'fill-opacity': 0.14 }, 'wm-s'),
  P(ell(cx + 0.25, cy + 0.5, r + 0.1), { fill: SH, 'fill-opacity': 0.16 }, 'wm-s'),
  P(ell(cx, cy, r + 0.55), { fill: SN, 'fill-opacity': 0.92 }, 'wm-s'),
  P(ell(cx + 0.2, cy + 0.4, r), { fill: RED }, 'wm-s'), P(ell(cx + 0.2, cy + 0.4, r), { fill: SH, 'fill-opacity': 0.3 }, 'wm-s'),
  P(ell(cx, cy, r), { fill: RED }, 'wm-s'), P(ell(cx, cy, r), { fill: gu }, 'wm-s'),
  S(`M${f(cx - r * 0.5)} ${f(cy + r * 0.5)}L${f(cx + r * 0.5)} ${f(cy - r * 0.5)}`, SH, 1.35, 0.25, 'wm-s'),
  S(`M${f(cx - r * 0.52)} ${f(cy + r * 0.42)}L${f(cx + r * 0.48)} ${f(cy - r * 0.58)}`, SN, 1.3, 1, 'wm-s'),
  S(`M${f(cx - r * 0.62)} ${f(cy - r * 0.2)}A${f(r * 0.68)} ${f(r * 0.68)} 0 0 1 ${f(cx - r * 0.15)} ${f(cy - r * 0.66)}`, SN, 0.45, 0.55, 'wm-shine'),
]

export default function render() {
  const nodes = recolour(fit(skeleton()) || [])
  const out = nodes[0] && nodes[0][0] === 'defs' ? [['defs', nodes[0][1] || {}, [...(nodes[0][2] || []), GRAD]], ...nodes.slice(1)] : [['defs', {}, [GRAD]], ...nodes]
  return [...out, ...badge(17.8,17.8)]
}
