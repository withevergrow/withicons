// forge/hand/soft3d/receipt-text.mjs: the same thick cream slip with item rows, prices in a right column and a bold total.
const N = 'receipt-text'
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
// a soft body: its wall dropped below, then the face with the curvature light and an optional soft edge
const body = (d, c, { dx = 0, dy = 0.8, cls = 'wm-k', edge = 0 } = {}) => [
  ...(dy ? [P(mv(d, dx, dy), { fill: c }, cls), tone(mv(d, dx, dy), SH, 0.32, cls)] : []),
  P(d, { fill: c }, cls), P(d, { fill: G }, cls),
  ...(edge ? [ln(d, SH, 0.4, edge, cls)] : []),
]
const PAPER = v('c1', '#F7F4EC'), INK = v('ink', '#4B5568')
const SLIP = 'M6.5 2.4H17.5Q19 2.4 19 3.9V20.6L17.25 19.1L15.5 20.6L13.75 19.1L12 20.6L10.25 19.1L8.5 20.6L6.75 19.1L5 20.6V3.9Q5 2.4 6.5 2.4Z'
const slip = [...ground(12, 21.8, 8.4, 1), ...body(SLIP, PAPER, { dy: 0.7, edge: 0.2 }), ln('M5.8 4.4Q5.9 3.2 7 3.2H16.6', SN, 0.6, 0.9, 'wm-shine')]
const TOTAL = v('ink', '#2FAE6B')
export default function render() {
  return [['defs', {}, [LIGHT]],
    ...slip,
    ln('M7.8 6.2H11.4M15 6.2H16.2M7.8 9H12.4M15 9H16.2M7.8 11.8H10.8M15 11.8H16.2', INK, 1.25, 0.8, 'wm-a'),
    ln('M7.5 14H16.5', INK, 0.45, 0.45),
    ln('M7.9 16.4H10.4M13.6 16.4H16.1', TOTAL, 1.7, 1, 'wm-a'),
  ]
}
