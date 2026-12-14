// forge/hand/soft3d/tram-front.mjs: a front-facing soft3d tram: an even teal body with a rounded roof, a dark pantograph rising to the wire, two clear windscreen panes, a cream belt, two round headlights and dark bogies.
const N = 'tram-front'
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
const C1 = v('c1', '#1FA88A'), C2 = v('c2', '#3A404C'), C3 = v('c3', '#F3E7D3'), INK = v('ink', '#232733'), TINT = v('tint', '#A9D8F2')
const GL = `url(#${gid(1)})`
const rr4 = (x, y, w, h, [a, b, c, d]) => {
  const A = (r, X, Y) => (r ? `A${f(r)} ${f(r)} 0 0 1 ${f(X)} ${f(Y)}` : '')
  return `M${f(x + a)} ${f(y)}H${f(x + w - b)}${A(b, x + w, y + b)}V${f(y + h - c)}${A(c, x + w - c, y + h)}H${f(x + d)}${A(d, x, y + h - d)}V${f(y + a)}${A(a, x + a, y)}Z`
}
export default function render() {
  const bd = rr4(5, 5.2, 14, 13.6, [3.6, 3.6, 1.8, 1.8])
  const wL = rr4(6.5, 7, 4.7, 4.6, [2.2, 0.7, 0.7, 0.7]), wR = rr4(12.8, 7, 4.7, 4.6, [0.7, 2.2, 0.7, 0.7])
  return [['defs', {}, [LIGHT, ['linearGradient', { id: gid(1), x1: 0, y1: 0, x2: 0.4, y2: 1 }, [stop(0, TINT), stop(1, INK)]]]],
    ...ground(12, 21.2, 9, 1.1),
    // pantograph and its roof pad
    ln('M8.6 1.9H15.4', C2, 0.9),
    ln('M10.2 4.9L12 2.2L13.8 4.9', C2, 0.85),
    P(rr4(9.3, 4.2, 5.4, 1.4, [0.6, 0.6, 0, 0]), { fill: C2 }),
    // bogies
    P(rr4(6.6, 18.2, 3.6, 2.8, [0.6, 0.6, 1.2, 1.2]), { fill: C2 }),
    P(rr4(13.8, 18.2, 3.6, 2.8, [0.6, 0.6, 1.2, 1.2]), { fill: C2 }),
    ...body(bd, C1, { dy: 1 }),
    // windscreen panes
    tone(rr4(6.2, 6.7, 5.3, 5.2, [2.4, 0.9, 0.9, 0.9]), SH, 0.4), tone(rr4(12.5, 6.7, 5.3, 5.2, [0.9, 2.4, 0.9, 0.9]), SH, 0.4),
    P(wL, { fill: INK }), P(wR, { fill: INK }), P(wL, { fill: GL }), P(wR, { fill: GL }),
    tone('M7.2 10.9L9.1 7.6H10.4L8.4 10.9Z', SN, 0.3, 'wm-shine'), tone('M13.5 10.9L15.4 7.6H16.7L14.7 10.9Z', SN, 0.3, 'wm-shine'),
    // cream belt and headlights
    ln('M5.6 13.3H18.4', C3, 0.9),
    tone(circ(8.4, 15.9, 1.55), SH, 0.4), tone(circ(15.6, 15.9, 1.55), SH, 0.4),
    ...body(circ(8.4, 15.8, 1.3), C3, { dy: 0 }), ...body(circ(15.6, 15.8, 1.3), C3, { dy: 0 }),
    P(circ(7.95, 15.35, 0.38), { fill: SN, 'fill-opacity': 0.85 }, 'wm-shine'), P(circ(15.15, 15.35, 0.38), { fill: SN, 'fill-opacity': 0.85 }, 'wm-shine'),
    ln('M5.7 9V15.6', SN, 0.55, 0.5, 'wm-shine'), ln('M7.6 5.9H12', SN, 0.55, 0.6, 'wm-shine'),
  ]
}
