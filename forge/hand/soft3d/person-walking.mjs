// forge/hand/soft3d/person-walking.mjs: a whole soft3d figure in an easy stride to the right, arms swinging against the legs.
import { parsePath, setD } from '../../kernel/geom.mjs'
import { unionSets, intersectSets, setOf } from '../../kernel/bool.mjs'
const N = 'person-walking'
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
// one figure: the far limbs in shade, then torso and near leg as one smooth body, the near arm on top, the head
const FIG = (c, far, near, arm, [hx, hy, hr]) => {
  const A = U(arm), B = U(...near), FR = far.length ? U(...far) : ''
  return [
    ...(FR ? [...solid(FR, c, { dy: 0.5, rim: 0 }), F(FR, SH, 0.3)] : []),
    ...solid(B, c, { dy: 0.55, rim: 0.2 }),
    F(INT(mv(A, 0.25, 0.75), B), SH, 0.2),
    ...solid(A, c, { dy: 0.4, rim: 0.2 }),
    ...solid(ell(hx, hy, hr), c, { dy: 0.5, rim: 0.2, cls: 'wm-a' }),
    F(ell(hx - hr * 0.36, hy - hr * 0.42, hr * 0.22), SN, 0.7, 'wm-shine'),
  ]
}
export default function render() {
  return done([GRADS(), ...ground(12, 22, 7, 0.9),
    ...FIG(v('c1', '#2BA88F'),
      [limb([12.4, 9.6, 1.35], [15.3, 12.2, 1.15], [18, 12.9, 1]), limb([11.6, 14, 1.9], [10.6, 17.2, 1.45], [7.6, 20, 1.15], [8.6, 20.9, 0.85])],
      [limb([12.6, 9.6, 2.2], [11.9, 13.8, 2]), limb([12, 14, 1.95], [14.3, 17, 1.5], [15.2, 20.2, 1.2], [17.2, 20.5, 0.95])],
      limb([12, 9.6, 1.45], [9.1, 12.2, 1.2], [8.2, 15.2, 1.05]), [13.4, 4.5, 2.6])])
}
