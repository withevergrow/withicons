// forge/hand/soft3d/paint-bucket.mjs: an upright soft 3D paint pail: a blue tapered bucket with a raised wire handle, an open rim full of coral paint that spills over the front in drips, and one drop falling at the side.
const N = 'paint-bucket'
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
const PAIL = v('c1', '#3D7EE0'), WIRE = v('c2', '#BFC7D2'), PAINT = v('accent', '#FF6A4D')
const BODY = 'M4.4 8.2L5.9 18.9A5.1 1.9 0 0 0 16.1 18.9L17.6 8.2Z'
const DRIPS = 'M4.45 8A6.55 2 0 0 0 17.55 8L17.45 9.2C17.3 10 17.15 10.9 17.05 11.8A0.85 0.85 0 0 1 15.4 11.6V10.6C14.8 10.9 14.2 11.05 13.6 11.15V12.4A0.9 0.9 0 0 1 11.8 12.4V11.3C11.2 11.32 10.6 11.3 10 11.25V14A1 1 0 0 1 8 14V10.9C7.1 10.7 6.2 10.3 5.4 9.8V10.8A0.8 0.8 0 0 1 3.8 10.8V9.4Z'
const DROP = 'M18.3 13.6C18.9 14.6 19.5 15.3 19.5 16.1A1.2 1.2 0 0 1 17.1 16.1C17.1 15.3 17.7 14.6 18.3 13.6Z'
export default function render() {
  return [
    ['defs', {}, [GLOSS, ['linearGradient', { id: gid(1), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.45), stop(0.3, SN, 0.08), stop(0.65, SH, 0), stop(1, SH, 0.3)]]]],
    ...ground(11, 21.2, 8.2, 1.2),
    // the wire handle, behind the pail
    ln('M4.9 8.6C4.9 3.4 7.6 2.2 11 2.2S17.1 3.4 17.1 8.6', WIRE, 1.2),
    ln('M5.7 6.3C6.2 3.8 8.1 3 11 3', SN, 0.4, 0.7, 'wm-shine'),
    // pail body with a round lit side
    P(BODY, { fill: PAIL }), P(BODY, { fill: `url(#${gid(1)})` }),
    ln('M6.4 12.6L6.9 17.6', SN, 0.6, 0.6, 'wm-shine'),
    // the rim lip, the dark inside and the paint surface
    P(oval(11, 8, 6.6, 2), { fill: PAIL }), P(oval(11, 8, 6.6, 2), { fill: G }),
    tone(oval(11, 8, 5.7, 1.5), SH, 0.55),
    P(oval(11, 8.25, 5.5, 1.3), { fill: PAINT }),
    ln('M7.4 7.6C8.6 7.2 10 7.1 11.4 7.15', SN, 0.5, 0.6, 'wm-shine'),
    // paint spilling over the front rim
    P(DRIPS, { fill: PAINT }), P(DRIPS, { fill: G }),
    ln('M5.3 8.8C6.6 9.6 8.4 10 10.4 10.1', SN, 0.45, 0.55, 'wm-shine'),
    // falling drop
    P(DROP, { fill: PAINT }, 'wm-s'), P(DROP, { fill: G }, 'wm-s'),
    ln('M17.7 15.4C17.8 15 18 14.7 18.2 14.4', SN, 0.35, 0.8, 'wm-shine'),
  ]
}
