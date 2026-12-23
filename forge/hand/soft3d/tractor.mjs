// forge/hand/soft3d/tractor.mjs: a side-on soft3d tractor facing right: a red cab with a glass window over a big dark rear wheel, a long red hood with an exhaust stack, and a small dark front wheel, both wheels with silver hubs.
const N = 'tractor'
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
const C1 = v('c1', '#E5483F'), C2 = v('c2', '#2F333D'), C4 = v('c4', '#C9D0DA'), INK = v('ink', '#232733'), TINT = v('tint', '#A9D8F2')
const GL = `url(#${gid(1)})`
const wheel = (cx, cy, r, hr) => [
  ...body(circ(cx, cy, r), C2, { dy: 0.5 }),
  ln(arc(cx, cy, r - 0.55, 200, 260), SN, 0.5, 0.35, 'wm-shine'),
  tone(circ(cx + 0.15, cy + 0.3, hr + 0.2), SH, 0.35),
  ...body(circ(cx, cy, hr), C4, { dy: 0 }),
  P(circ(cx, cy, hr * 0.38), { fill: C2 }),
]
export default function render() {
  const cab = 'M4.3 3.2H10.6A1.2 1.2 0 0 1 11.8 4.4V11.4H3.1V4.4A1.2 1.2 0 0 1 4.3 3.2Z'
  const hood = 'M10.5 9H19.8A1.4 1.4 0 0 1 21.2 10.4V14.4A1.2 1.2 0 0 1 20 15.6H10.5Z'
  const win = 'M5.1 4.6H10.1V8.8H4.5V5.2A0.6 0.6 0 0 1 5.1 4.6Z'
  return [['defs', {}, [LIGHT, ['linearGradient', { id: gid(1), x1: 0, y1: 0, x2: 0.5, y2: 1 }, [stop(0, TINT), stop(1, INK)]]]],
    ...ground(12, 21.7, 10, 1),
    // exhaust stack
    ...body(U(pill([17.6, 9.2], [17.6, 4.6], 1.3)), C2, { dy: 0 }),
    ...body(hood, C1, { dy: 0.8 }),
    ln('M12 10.2H19.4', SN, 0.55, 0.55, 'wm-shine'),
    ln('M20 11.4V13.6', SH, 0.6, 0.3),
    ...body(cab, C1, { dy: 0.8 }),
    P(win, { fill: INK }), P(win, { fill: GL }),
    tone('M5.4 8.2L7.4 5.2H8.6L6.6 8.2Z', SN, 0.35, 'wm-shine'),
    ln('M3.9 4.6V10.2', SN, 0.5, 0.5, 'wm-shine'),
    ...wheel(7.4, 16, 5.3, 2.1),
    ...wheel(18.3, 18.4, 3.1, 1.25),
  ]
}
