// forge/hand/soft3d/mehndi-hand.mjs: a warm soft3d open palm with henna: dark-tipped fingers, a round mandala with a dot ring on the palm, fine bands on the fingers and a dotted cuff at the wrist, replacing the generated teal glove with a star button.
const N = 'mehndi-hand'
import { parsePath, setD } from '../../kernel/geom.mjs'
import { unionSets, setOf, roundStrokeSet } from '../../kernel/bool.mjs'
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF'), INK = v('ink', '#2B2F3A')
const f = n => { const r = Math.round(n * 100) / 100; return String(Object.is(r, -0) ? 0 : r) }
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const gid = n => `wg-soft3d-${N}-${n}`
const G = `url(#${gid(0)})`
// the style's curvature light: lit at the upper left, shaded toward the lower right
const GLOSS = ['radialGradient', { id: gid(0), cx: 0.32, cy: 0.26, r: 0.95 }, [stop(0, SN, 0.58), stop(0.4, SN, 0.06), stop(0.7, SH, 0), stop(1, SH, 0.28)]]
// union of closed shapes (path strings or region sets) -> one outline
const toSet = s => typeof s === 'string' ? setOf(parsePath(s).map(p => p.pts)) : s
const U = (...ss) => setD(unionSets(ss.map(toSet)), 0.03)
const pill = (pts, w) => roundStrokeSet(pts, w)
// shift absolute path data
const mv = (d, dx, dy) => d.replace(/([MLCQAHVZ])([^MLCQAHVZ]*)/g, (m, c, a) => {
  const n = a.trim() ? a.trim().split(/[\s,]+/).map(Number) : []
  return c + n.map((x, i) => f(c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx))).join(' ')
})
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const ln = (d, c, w, op = 1, cls = 'wm-k', cap = 'round') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': cap, 'stroke-linejoin': 'round' }, cls)
const tone = (d, c, op, cls = 'wm-k') => P(d, { fill: c, 'fill-opacity': op }, cls)
const oval = (cx, cy, rx, ry) => `M${f(cx - rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx + rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx - rx)} ${f(cy)}Z`
const circ = (cx, cy, r) => oval(cx, cy, r, r)
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
// soft contact shadow on the floor
const ground = (cx, cy, rx, ry) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].map(([s, o]) => tone(oval(cx, cy, rx * s, ry * s), SH, o, 'wm-shadow'))
// a soft body: its wall (thickness) dropped below, then the face with the curvature light and an optional soft edge
const body = (d, c, { dy = 0.8, cls = 'wm-k', g = G, edge = 0 } = {}) => [
  ...(dy ? [P(mv(d, 0, dy), { fill: c }, cls), tone(mv(d, 0, dy), SH, 0.32, cls)] : []),
  P(d, { fill: c }, cls), P(d, { fill: g }, cls),
  ...(edge ? [P(d, { fill: 'none', stroke: INK, 'stroke-width': 0.6, 'stroke-opacity': edge, 'stroke-linejoin': 'round' }, cls)] : []),
]
const SKIN = v('c1', '#EBA57E'), HENNA = v('c2', '#9A3B1E')
const FING = [[6.5, 4.6, 7.6], [9.35, 2.8, 9.4], [12.2, 3.4, 8.8], [15.05, 5.6, 6.6]]
const FW = 2.5
const HAND = U(rr(6.5, 9.6, 11.05, 9.4, 3), rr(8.2, 15, 7.6, 5.8, 1.6), pill([[8.2, 16.2], [4, 11.4]], 2.7),
  ...FING.map(([x, y, h]) => rr(x, y, FW, h, 1.25)))
const tipD = (x, y) => `M${x} ${f(y + 1.25)}A1.25 1.25 0 0 1 ${f(x + FW)} ${f(y + 1.25)}V${f(y + 2.1)}H${x}Z`
const dots = (cx, cy, r, n, s, a0 = 0) => Array.from({ length: n }, (_, i) => { const a = a0 + i * 2 * Math.PI / n; return circ(cx + r * Math.cos(a), cy + r * Math.sin(a), s) }).join('')
export default function render() {
  return [
    ['defs', {}, [GLOSS]],
    ...ground(12, 21.7, 7, 0.9),
    ...body(HAND, SKIN, { dy: 0.7, edge: 0.25 }),
    // finger gaps
    ln('M9.2 9.2V11M12.05 9.2V11M14.9 9.2V11', SH, 0.5, 0.3),
    // henna: dyed fingertips, a band on each finger and a dotted cuff
    ...FING.map(([x, y]) => P(tipD(x, y), { fill: HENNA, 'fill-opacity': 0.9 })),
    ln(FING.map(([x, y]) => `M${f(x + 0.5)} ${f(y + 3.4)}H${f(x + FW - 0.5)}M${f(x + 0.5)} ${f(y + 4.3)}H${f(x + FW - 0.5)}`).join(''), HENNA, 0.4, 0.85),
    P(FING.map(([x, y]) => circ(x + FW / 2, y + 5.6, 0.32)).join(''), { fill: HENNA, 'fill-opacity': 0.85 }),
    P(circ(4.9, 11.6, 0.95), { fill: HENNA, 'fill-opacity': 0.9 }),
    ln('M9 18.8C10.8 19.4 13.2 19.4 15 18.8', HENNA, 0.45, 0.85),
    // the palm mandala
    ln(circ(12.05, 14.1, 2.5), HENNA, 0.5, 0.9, 'wm-a'),
    P(circ(12.05, 14.1, 1.05), { fill: HENNA, 'fill-opacity': 0.9 }, 'wm-a'),
    P(dots(12.05, 14.1, 3.45, 10, 0.3), { fill: HENNA, 'fill-opacity': 0.85 }, 'wm-a'),
    P(dots(12.05, 14.1, 1.75, 6, 0.22, 0.5), { fill: HENNA, 'fill-opacity': 0.85 }, 'wm-a'),
    ln('M7.3 7.2V11.4', SN, 0.6, 0.55, 'wm-shine'),
  ]
}
