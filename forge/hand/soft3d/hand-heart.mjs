// forge/hand/soft3d/hand-heart.mjs: an open skin-tone hand, palm up, out of a blue sleeve cuff with a glossy red heart floating above it.
import { parsePath, setD } from '../../kernel/geom.mjs'
import { unionSets, intersectSets, setOf } from '../../kernel/bool.mjs'
const N = 'hand-heart'
const f = n => { const r = Math.round(n * 100) / 100; return Object.is(r, -0) ? 0 : r }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130')
const SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`
const url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const F = (d, c, o = 1, cls = 'wm-k') => P(d, o < 1 ? { fill: c, 'fill-opacity': o } : { fill: c }, cls)
const S = (d, c, w, o = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(o < 1 ? { 'stroke-opacity': o } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const toSet = s => typeof s === 'string' ? setOf(parsePath(s, 0.08).map(p => p.pts)) : s
const U = (...ss) => setD(unionSets(ss.map(toSet)), 0.012)
const INT = (a, b) => setD(intersectSets(toSet(a), toSet(b)), 0.012)
// a tapered limb: round joints [x, y, r] joined by their common tangents
const limb = (...js) => {
  const hull = ([ax, ay, ar], [bx, by, br]) => {
    const L = Math.hypot(bx - ax, by - ay), t = Math.atan2(by - ay, bx - ax), k = Math.acos((ar - br) / L), pts = [], n = 40
    for (let i = 0; i <= n; i++) { const a = t + k + (2 * Math.PI - 2 * k) * i / n; pts.push([ax + ar * Math.cos(a), ay + ar * Math.sin(a)]) }
    for (let i = 0; i <= n; i++) { const a = t - k + 2 * k * i / n; pts.push([bx + br * Math.cos(a), by + br * Math.sin(a)]) }
    return setOf([pts])
  }
  return unionSets(js.slice(1).map((j, i) => hull(js[i], j)))
}
// a polygon with every corner rounded (radius r, or one per corner)
const rpoly = (pts, r) => 'M' + pts.map(([x, y], i) => {
  const n = pts.length, [px, py] = pts[(i + n - 1) % n], [nx, ny] = pts[(i + 1) % n], a = Math.hypot(px - x, py - y), b = Math.hypot(nx - x, ny - y), k = Array.isArray(r) ? r[i] : r
  return `${f(x + (px - x) * k / a)} ${f(y + (py - y) * k / a)}Q${f(x)} ${f(y)} ${f(x + (nx - x) * k / b)} ${f(y + (ny - y) * k / b)}`
}).join('L') + 'Z'
// move absolute path data
const mv = (d, dx, dy) => d.replace(/([MLHVCSQTAZ])([^MLHVCSQTAZ]*)/g, (m, c, a) => {
  const n = (a.match(/-?\d*\.?\d+/g) || []).map(Number)
  return c + n.map((x, i) => f(c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx))).join(' ')
})
// 0 the soft dome light (upper left), 1 the diagonal face light
const GRADS = () => ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.95 }, [stop(0, SN, 0.58), stop(0.4, SN, 0.06), stop(0.7, SH, 0), stop(1, SH, 0.28)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.36), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
]]
// keep only the gradients the drawing uses
const done = n => { const s = JSON.stringify(n.slice(1)); n[0][2] = n[0][2].filter(g => s.includes(`#${g[1].id})`)); return n }
const ground = (cx, cy, rx, ry = 1) => [[1, 0.06], [0.78, 0.08], [0.56, 0.11]].map(([k, o]) => F(ell(cx, cy, rx * k, ry * k), SH, o, 'wm-shadow'))
// a soft solid: its thickness (a shaded copy dropped below), the face, the light, a thin contact rim
const solid = (d, c, { dx = 0, dy = 0.75, g = 0, cls = 'wm-k', rim = 0.28, dark = 0.34 } = {}) => [
  ...(dx || dy ? [F(mv(d, dx, dy), c, 1, cls), F(mv(d, dx, dy), SH, dark, cls)] : []),
  F(d, c, 1, cls), F(d, url(g), 1, cls),
  ...(rim ? [S(d, SH, 0.4, rim, cls)] : []),
]
// the family heart outline at centre (cx, cy), k = half its width
const HEART = (cx, cy, k) => 'M12 19.8C10.2 18.7 2.4 14.4 2.4 8.4C2.4 5.2 4.8 2.9 7.7 2.9C9.5 2.9 11.1 3.8 12 5.3C12.9 3.8 14.5 2.9 16.3 2.9C19.2 2.9 21.6 5.2 21.6 8.4C21.6 14.4 13.8 18.7 12 19.8Z'.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${f(cx + (x - 12) * k / 9.6)} ${f(cy + (y - 11.3) * k / 9.6)}`)
// an open palm-up hand reaching right out of a sleeve cuff, turned by deg about (12, 16) and moved by (dx, dy)
const PALM = (deg, dx, dy, skin, deep, cuff) => {
  const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), T = (x, y, ...r) => [12 + (x - 12) * c - (y - 16) * s + dx, 16 + (x - 12) * s + (y - 16) * c + dy, ...r]
  const t = d => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => T(+x, +y).map(f).join(' '))
  const FI = [[[11.4, 15.2, 1.7], [16.6, 14.3, 1.35], [20.9, 13.1, 1.1]], [[11.6, 16.9, 1.6], [17, 16.3, 1.35], [21.4, 15.4, 1.1]], [[11.4, 18.2, 1.6], [16.4, 18.2, 1.3], [20.3, 17.6, 1.05]]]
  const HAND = U(limb(T(6.4, 16.3, 2.9), T(11, 16.7, 3.1)), ...FI.map(l => limb(...l.map(j => T(...j)))))
  const TH = U(limb(T(7.4, 15.4, 1.9), T(10.6, 13.3, 1.5), T(14.3, 12.6, 1.15)))
  return [
    ...solid(HAND, skin, { dy: 0.7 }),
    S(t('M14 15.9C16.6 15.7 18.8 15 20.8 14.4M14 17.6C16.4 17.5 18.6 17.1 20.6 16.5'), deep, 0.5, 0.8),
    F(INT(mv(TH, 0.2, 0.9), HAND), SH, 0.16),
    ...solid(TH, skin, { dy: 0.4 }),
    S(t('M9.4 12.9C10.8 12.3 12.4 12 14 11.9'), SN, 0.55, 0.65, 'wm-shine'), S(t('M16.4 13.6C17.8 13.3 19.2 12.9 20.5 12.5'), SN, 0.5, 0.6, 'wm-shine'),
    ...solid(rpoly([T(1.9, 12.2), T(5.9, 12.2), T(5.9, 20.4), T(1.9, 20.4)], 1.3), cuff, { g: 1 }),
    S(t('M3 13.8L3 18.6'), SN, 0.55, 0.55, 'wm-shine'),
  ]
}
export default function render() {
  const H = HEART(12, 6, 4.8)
  return done([GRADS(), ...ground(12, 22, 9.4, 0.9), ...PALM(0, 0, 0, v('c2', '#F2C29B'), v('c4', '#C98563'), v('c3', '#3D7EE0')),
    ...solid(H, v('c1', '#E8344A'), { dy: 0.7, cls: 'wm-a', rim: 0.2 }), S('M8.5 4.7C8.6 3.8 9.2 3.2 10 3.1', SN, 0.75, 0.8, 'wm-shine')])
}
