// forge/hand/soft3d/shield-user.mjs: the puffy soft3d shield (same build as shield) carrying a large centred light person, a round head over rounded shoulders, embossed on its face.
const N = 'shield-user'
import { parsePath } from '../../kernel/geom.mjs'
import { setOf, unionSets } from '../../kernel/bool.mjs'
import { build } from '../../styles/_soft3d-core.mjs'
const f = n => { const r = Math.round(n * 100) / 100; return String(Object.is(r, -0) ? 0 : r) }
const SHIELD = 'M12 21.5 C7.5 19.8 4.5 16.5 4.5 12 V5.5 L12 2.5 L19.5 5.5 V12 C19.5 16.5 16.5 19.8 12 21.5 Z'
// the plain shield, built by the style's own solid builder so it matches shield in soft3d
function skeleton() {
  const subs = parsePath(SHIELD), set = setOf(subs.map(s => s.pts))
  const ps = [{ id: 'p0', d: SHIELD, plate: 'K', subs }]
  return {
    name: N, __as: 'shield', category: 'x', paths: ps, fills: [{ d: SHIELD, subs, set }], cutouts: [],
    lines: ps.flatMap(p => p.subs.map(s => ({ pts: s.pts, closed: s.closed, plate: p.plate, pathId: p.id }))),
    fillSet: unionSets([set]),
  }
}
function base() {
  let last = null
  for (const lite of [0, 1, 2, 3]) {
    try { const n = build(skeleton(), lite, { mods: true }); if (n && n.length > 1) { last = n; if (JSON.stringify(n).length < 13000) return n } } catch { /* next */ }
  }
  return last || []
}
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const recolour = (n, hex) => Array.isArray(n) ? n.map(x => recolour(x, hex)) : n && typeof n === 'object'
  ? Object.fromEntries(Object.entries(n).map(([k, x]) => [k, typeof x === 'string'
    ? x.replace(/var\(--with-soft3d-(\w+), #[0-9A-Fa-f]{3,8}\)/g, (m, r) => hex[r] ? `var(--with-soft3d-${r}, ${hex[r]})` : m) : recolour(x, hex)]))
  : n
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const ln = (d, c, w, op = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const tone = (d, c, op, cls = 'wm-k') => P(d, { fill: c, ...(op < 1 ? { 'fill-opacity': op } : {}) }, cls)
const oval = (cx, cy, rx, ry) => `M${f(cx - rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx + rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx - rx)} ${f(cy)}Z`
const circ = (cx, cy, r) => oval(cx, cy, r, r)
const C2 = v('c2', '#F2F6FF')
const SHOULDERS = 'M7.6 17.2C7.6 14.6 9.5 13 12 13C14.5 13 16.4 14.6 16.4 17.2C16.4 17.8 16 18.1 15.4 18.1H8.6C8 18.1 7.6 17.8 7.6 17.2Z'
export default function render() {
  const n = recolour(base(), { c1: '#3D7EE0' })
  const head = circ(12, 9.3, 2.75)
  return [...n,
    tone(circ(12.3, 9.9, 2.75), SH, 0.22, 'wm-a'),
    P(head, { fill: C2 }, 'wm-a'),
    P(circ(11, 8.2, 0.65), { fill: SN, 'fill-opacity': 0.9 }, 'wm-shine'),
    tone('M8.0 17.8C8.0 15.2 9.8 13.6 12.3 13.6C14.8 13.6 16.7 15.2 16.7 17.8C16.7 18.4 16.3 18.7 15.7 18.7H8.9C8.3 18.7 8.0 18.4 8.0 17.8Z', SH, 0.22, 'wm-a'),
    P(SHOULDERS, { fill: C2 }, 'wm-a'),
    ln('M9.2 15.6C9.8 14.6 10.7 14 11.6 13.8', SN, 0.6, 0.9, 'wm-shine'),
  ]
}
