// forge/hand/soft3d/map.mjs: a chunky tri-fold paper map in soft 3D: thick zigzag panels (middle folded back and shaded), saturated tan paper with a green park, a blue river, a red dashed route and a red pin.
const N = 'map'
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
const PAPER = v('c1', '#F0D3A0'), PARK = v('c3', '#3FAE5A'), RIVER = v('c4', '#3D9BE0'), RED = v('accent', '#E5483F')
const P1 = 'M2.5 6.4L9 3.6V17.6L2.5 20.4Z', P2 = 'M9 3.6L15 6.4V20.4L9 17.6Z', P3 = 'M15 6.4L21.5 3.6V17.6L15 20.4Z'
const ALL = 'M2.5 6.4L9 3.6L15 6.4L21.5 3.6V17.6L15 20.4L9 17.6L2.5 20.4Z'
const PIN = 'M18.2 13.2C16.9 11.4 15.9 10.1 15.9 8.7A2.3 2.3 0 0 1 20.5 8.7C20.5 10.1 19.5 11.4 18.2 13.2Z'
export default function render() {
  return [
    ['defs', {}, [['linearGradient', { id: gid(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.45), stop(0.4, SN, 0), stop(0.65, SH, 0), stop(1, SH, 0.22)]]]],
    ...ground(12, 22, 10, 1.2),
    // paper thickness under the folds
    P(mv(ALL, 0, 1.2), { fill: PAPER }), tone(mv(ALL, 0, 1.2), SH, 0.42),
    P(ALL, { fill: PAPER }),
    // the folded-back middle panel and the slightly turned right panel
    tone(P2, SH, 0.24), tone(P3, SH, 0.07),
    // park, river, route
    P('M3.6 10.4L7.9 8.6V12.9L3.6 14.8Z', { fill: PARK }),
    tone('M3.6 14.2L7.9 12.3V12.9L3.6 14.8Z', SH, 0.2),
    ln('M2.9 18.2C5 16.6 7 16.8 9 14.6C11.2 12.2 13 15.6 15 13.6C17 11.6 19 15.4 21.1 14.2', RIVER, 1.5),
    P('M4.8 7.6C7 7 8.6 6.8 10.6 8.6C12 9.9 13.6 10 15.4 10.6', { fill: 'none', stroke: RED, 'stroke-width': 0.9, 'stroke-linecap': 'round', 'stroke-dasharray': '1.2 1.2' }),
    P(ALL, { fill: G }),
    // pin with its own little shadow
    tone(oval(18.2, 13.3, 1.2, 0.35), SH, 0.3, 'wm-s'),
    P(PIN, { fill: RED }, 'wm-s'), P(mv(PIN, 0, 0), { fill: G }, 'wm-s'),
    P(oval(18.2, 8.7, 0.85, 0.85), { fill: SN }, 'wm-s'),
    // fold creases and edges
    ln('M9 4.3V17M15 7.1V19.7', SN, 0.8, 0.85, 'wm-shine'),
    P(ALL, { fill: 'none', stroke: SH, 'stroke-width': 0.6, 'stroke-opacity': 0.3, 'stroke-linejoin': 'round' }),
    ln('M3.1 6.1L8.6 3.8', SN, 0.8, 0.8, 'wm-shine'),
  ]
}
