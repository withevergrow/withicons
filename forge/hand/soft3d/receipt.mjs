// forge/hand/soft3d/receipt.mjs: a thick cream paper slip with a torn zigzag edge, printed lines and a barcode.
const N = 'receipt'
const f = n => { const r = Math.round(n * 100) / 100; return String(Object.is(r, -0) ? 0 : r) }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130')
const SN = v('shine', '#FFFFFF')
const stop = (o, c, op) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': op }]
const gid = n => `wg-soft3d-${N}-${n}`
const G = `url(#${gid(0)})`
// the style's curvature light: upper left lit, lower right shaded
const LIGHT = ['radialGradient', { id: gid(0), cx: 0.32, cy: 0.26, r: 0.95 }, [stop(0, SN, 0.58), stop(0.4, SN, 0.06), stop(0.7, SH, 0), stop(1, SH, 0.28)]]
// scale by s, then move an absolute M L H V C Q A Z path
const sc = (d, s, dx = 0, dy = 0) => d.replace(/([MLCQAHV])([^MLCQAHVZ]*)/g, (m, c, a) => {
  const n = a.trim().split(/[\s,]+/).map(Number)
  return c + n.map((x, i) => f(c === 'H' ? x * s + dx : c === 'V' ? x * s + dy : c === 'A' ? [x * s, x * s, x, x, x, x * s + dx, x * s + dy][i % 7] : x * s + (i % 2 ? dy : dx))).join(' ')
})
const mv = (d, dx, dy) => sc(d, 1, dx, dy)
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const ln = (d, c, w, op = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const tone = (d, c, op, cls = 'wm-k') => P(d, { fill: c, 'fill-opacity': op }, cls)
const oval = (cx, cy, rx, ry = rx) => `M${f(cx - rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx + rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx - rx)} ${f(cy)}Z`
const ground = (cx, cy, rx, ry) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].map(([s, o]) => tone(oval(cx, cy, rx * s, ry * s), SH, o, 'wm-shadow'))
// a flat blend of two roles in one paint: a gradient so long that only its value t shows. Both stops share the default hex,
// so the default is a plain colour; under a palette it keeps the colour and still contrasts with what lies on it
const blend = (n, [a, b, t]) => ['linearGradient', { id: gid(n), gradientUnits: 'userSpaceOnUse', x1: f(12 - 960 * t), y1: 0, x2: f(12 + 960 * (1 - t)), y2: 0 }, [['stop', { offset: 0, 'stop-color': a }], ['stop', { offset: 1, 'stop-color': b }]]]
// a soft body: its wall dropped below, then the face with the curvature light and an optional soft edge
const body = (d, c, { dx = 0, dy = 0.8, cls = 'wm-k', edge = 0 } = {}) => [
  ...(dy ? [P(mv(d, dx, dy), { fill: c }, cls), tone(mv(d, dx, dy), SH, 0.32, cls)] : []),
  P(d, { fill: c }, cls), P(d, { fill: G }, cls),
  ...(edge ? [ln(d, SH, 0.4, edge, cls)] : []),
]
const PAPER = v('c1', '#F7F4EC'), INK = v('ink', '#4B5568')
const SLIP = 'M6.5 2.4H17.5Q19 2.4 19 3.9V20.6L17.25 19.1L15.5 20.6L13.75 19.1L12 20.6L10.25 19.1L8.5 20.6L6.75 19.1L5 20.6V3.9Q5 2.4 6.5 2.4Z'
const slip = [...ground(12, 21.8, 8.4, 1), ...body(SLIP, PAPER, { dy: 0.7, edge: 0.2 }), ln('M5.8 4.4Q5.9 3.2 7 3.2H16.6', SN, 0.6, 0.9, 'wm-shine')]
const HEADING_MIX = [v('accent', '#3D7EE0'), v('ink', '#3D7EE0'), 0.45], HEADING = `url(#${gid(3)})`
export default function render() {
  return [['defs', {}, [LIGHT, blend(3, HEADING_MIX)]],
    ...slip,
    ln('M9 5.9H15', HEADING, 1.6, 1, 'wm-a'),
    ln('M7.7 9H16.3M7.7 11.5H13', INK, 1.1, 0.6, 'wm-a'),
    ...[[7.4, 0.9], [9, 0.5], [10.2, 1.3], [12.2, 0.5], [13.4, 0.9], [15, 0.5], [16, 0.7]].map(([x, w]) => P(`M${x} 14H${f(x + w)}V17.6H${x}Z`, { fill: INK }, 'wm-a')),
  ]
}
