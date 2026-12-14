// forge/hand/soft3d/key-round.mjs: a slim golden key with its round bow up at the right (a clearly open hole), a slim shaft running down to the left and two crisp teeth, in the same gold as key.
const N = 'key-round'
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const f = n => { const r = Math.round(n * 100) / 100; return String(Object.is(r, -0) ? 0 : r) }
const stop = (o, c, op) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': op }]
const gid = n => `wg-soft3d-${N}-${n}`
const G = `url(#${gid(0)})`
// the style's curvature light: lit at the upper left, shaded toward the lower right
const GLOSS = ['radialGradient', { id: gid(0), cx: 0.32, cy: 0.24, r: 0.95 }, [stop(0, SN, 0.58), stop(0.4, SN, 0.06), stop(0.7, SH, 0), stop(1, SH, 0.28)]]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const ln = (d, c, w, op = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const tone = (d, c, op, cls = 'wm-k') => P(d, { fill: c, 'fill-opacity': op }, cls)
const oval = (cx, cy, rx, ry) => `M${f(cx - rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx + rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx - rx)} ${f(cy)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
// shift absolute path data (M L H V C Q A Z)
const mv = (d, dx, dy) => d.replace(/([MLCQAHVZ])([^MLCQAHVZ]*)/g, (m, c, a) => {
  const n = a.trim() ? a.trim().split(/[\s,]+/).map(Number) : []
  return c + n.map((x, i) => f(c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx))).join(' ')
})
// soft contact shadow on the floor
const ground = (cx, cy, rx, ry) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].map(([s, o]) => tone(oval(cx, cy, rx * s, ry * s), SH, o, 'wm-shadow'))
// a soft body: its wall dropped below, then the face with the curvature light
const body = (d, c, { dy = 0.8, cls = 'wm-k', g = G } = {}) => [
  ...(dy ? [P(mv(d, 0, dy), { fill: c }, cls), tone(mv(d, 0, dy), SH, 0.34, cls)] : []),
  P(d, { fill: c }, cls), P(d, { fill: g }, cls),
]
const GOLD = v('c1', '#E9B43A')
export default function render() {
  const ring = `${oval(15.5, 8, 5, 5)}${oval(15.5, 8, 2, 2)}`
  const shaft = 'M12 11.5L4.2 19.3', t1 = 'M5.8 17.7L7.9 19.8', t2 = 'M8.3 15.2L10.4 17.3'
  return [
    ['defs', {}, [['linearGradient', { id: gid(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.5), stop(0.35, SN, 0.05), stop(0.65, SH, 0), stop(1, SH, 0.3)]]]],
    ...ground(12, 21.9, 8.4, 1.2),
    ln(shaft, GOLD, 2.5), ln(t1, GOLD, 2.3), ln(t2, GOLD, 2.3),
    ln('M12.7 12.4L5 20.1', SH, 0.7, 0.25), ln('M6.4 18.7L8.2 20.5', SH, 0.6, 0.25), ln('M8.9 16.2L10.7 18', SH, 0.6, 0.25),
    // bow (even-odd ring), then its gloss
    P(ring, { fill: GOLD, 'fill-rule': 'evenodd' }), P(ring, { fill: G, 'fill-rule': 'evenodd' }),
    // hole wall: dark upper-left rim, bright lower-right lip
    ln('M13.5 8A2 2 0 0 1 16.9 6.6', SH, 0.6, 0.45),
    ln('M14.2 9.6A2 2 0 0 0 17.4 8.7', SN, 0.5, 0.6, 'wm-shine'),
    ln('M11.6 6.3C12.3 4.8 13.6 3.8 15.2 3.6', SN, 0.7, 0.85, 'wm-shine'),
    ln('M11.3 11L4.4 17.9', SN, 0.5, 0.55, 'wm-shine'),
    ln('M20.2 9.4C19.7 11 18.5 12.2 16.9 12.7', SH, 0.6, 0.3),
  ]
}
