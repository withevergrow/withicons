// forge/hand/soft3d/user-cog.mjs: a soft3d person (blue head sphere over pillowy shoulders) with a smaller amber gear token, eight rounded teeth and a dark hub, sitting clear of the shoulders at the lower right.
const N = 'user-cog'
import { parsePath, setD } from '../../kernel/geom.mjs'
import { unionSets, setOf, roundStrokeSet } from '../../kernel/bool.mjs'
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const f = n => { const r = Math.round(n * 100) / 100; return String(Object.is(r, -0) ? 0 : r) }
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const gid = n => `wg-soft3d-${N}-${n}`
const G = `url(#${gid(0)})`
// the style's curvature light: upper left lit, lower right shaded
const LIGHT = ['radialGradient', { id: gid(0), cx: 0.32, cy: 0.26, r: 0.95 }, [stop(0, SN, 0.58), stop(0.4, SN, 0.06), stop(0.7, SH, 0), stop(1, SH, 0.28)]]
const toSet = s => typeof s === 'string' ? setOf(parsePath(s).map(p => p.pts)) : s
const U = (...ss) => setD(unionSets(ss.map(toSet)), 0.03)
const pill = (a, b, w) => roundStrokeSet([a, b], w)
const mv = (d, dx, dy) => d.replace(/([MLCQAHVZ])([^MLCQAHVZ]*)/g, (m, c, a) => {
  const n = a.trim() ? a.trim().split(/[\s,]+/).map(Number) : []
  return c + n.map((x, i) => f(c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx))).join(' ')
})
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const ln = (d, c, w, op = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const tone = (d, c, op, cls = 'wm-k') => P(d, { fill: c, 'fill-opacity': op }, cls)
const oval = (cx, cy, rx, ry) => `M${f(cx - rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx + rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx - rx)} ${f(cy)}Z`
const circ = (cx, cy, r) => oval(cx, cy, r, r)
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
const arc = (cx, cy, r, a0, a1) => { const p = a => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)]; const [x0, y0] = p(a0), [x1, y1] = p(a1)
  return `M${f(x0)} ${f(y0)}A${f(r)} ${f(r)} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} 1 ${f(x1)} ${f(y1)}` }
const ground = (cx, cy, rx, ry) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].map(([s, o]) => tone(oval(cx, cy, rx * s, ry * s), SH, o, 'wm-shadow'))
// a soft body: its wall dropped below, then the face with the curvature light
const body = (d, c, { dy = 0.8, cls = 'wm-k' } = {}) => [
  ...(dy ? [P(mv(d, 0, dy), { fill: c }, cls), tone(mv(d, 0, dy), SH, 0.32, cls)] : []),
  P(d, { fill: c }, cls), P(d, { fill: G }, cls),
]
// a round 3D token (badge): soft shadow on what it sits on, a wall, glossy face
const token = (cx, cy, r, c, cls = 'wm-s') => [
  tone(circ(cx + 0.5, cy + 1.1, r + 0.3), SH, 0.22, cls),
  ...body(circ(cx, cy, r), c, { dy: 0.8, cls }),
  ln(arc(cx, cy, r - 0.7, 195, 255), SN, 0.6, 0.6, 'wm-shine'),
]
// a soft person: pillowy shoulders under a glossy head sphere, kept left so a badge sits clear at the lower right
const person = (hx, hy, hr, x0, x1, y0, c, cls = 'wm-k') => {
  const m = (x0 + x1) / 2, w = (x1 - x0) / 2
  const d = `M${f(x0)} 19.9C${f(x0)} ${f(y0 + 2.6)} ${f(m - w * 0.55)} ${f(y0)} ${f(m)} ${f(y0)}C${f(m + w * 0.55)} ${f(y0)} ${f(x1)} ${f(y0 + 2.6)} ${f(x1)} 19.9C${f(x1)} 20.7 ${f(x1 - 0.6)} 21.2 ${f(x1 - 1.4)} 21.2H${f(x0 + 1.4)}C${f(x0 + 0.6)} 21.2 ${f(x0)} 20.7 ${f(x0)} 19.9Z`
  return [
    ...body(d, c, { dy: 0.8, cls }),
    ln(`M${f(x0 + 1.9)} ${f(y0 + 3.6)}C${f(x0 + 2.5)} ${f(y0 + 2.2)} ${f(x0 + 3.7)} ${f(y0 + 1.4)} ${f(x0 + 5)} ${f(y0 + 1.2)}`, SN, 0.8, 0.55, 'wm-shine'),
    tone(oval(m, y0 - 0.2, hr * 0.78, 0.9), SH, 0.25, cls),
    ...body(circ(hx, hy, hr), c, { dy: 0.6, cls }),
    P(circ(hx - hr * 0.37, hy - hr * 0.42, 0.9), { fill: SN, 'fill-opacity': 0.7 }, 'wm-shine'),
  ]
}
const C1 = v('c1', '#3D7EE0'), ACC = v('accent', '#F2A23A'), INK = v('ink', '#2B2F3A')
// a gear: n trapezoid teeth between radii ri and ro
const gear = (cx, cy, ri, ro, n) => {
  const pts = [], step = 360 / n
  for (let i = 0; i < n; i++) {
    const a = i * step - 90
    for (const [da, r] of [[-step * 0.5, ri], [-step * 0.2, ri], [-step * 0.13, ro], [step * 0.13, ro], [step * 0.2, ri]]) {
      const t = (a + da) * Math.PI / 180; pts.push([cx + r * Math.cos(t), cy + r * Math.sin(t)])
    }
  }
  return 'M' + pts.map(p => `${f(p[0])} ${f(p[1])}`).join('L') + 'Z'
}
export default function render() {
  const x = 17.6, y = 16.6
  return [['defs', {}, [LIGHT]], ...ground(11.5, 21.9, 9.2, 1.1),
    ...person(8, 7.6, 3.9, 2.4, 13.4, 13.7, C1),
    tone(circ(x + 0.5, y + 1.1, 4.1), SH, 0.22, 'wm-s'),
    ...body(gear(x, y, 3.05, 4, 8), ACC, { dy: 0.8, cls: 'wm-s' }),
    ln(arc(x, y, 2.4, 195, 260), SN, 0.6, 0.6, 'wm-shine'),
    tone(circ(x + 0.15, y + 0.3, 1.55), SH, 0.3, 'wm-s'),
    P(circ(x, y, 1.35), { fill: INK }, 'wm-s'),
    ln(arc(x, y, 1.0, 20, 110), SN, 0.4, 0.35, 'wm-s'),
  ]
}
