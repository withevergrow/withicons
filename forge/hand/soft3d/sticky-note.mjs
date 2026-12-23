// forge/hand/soft3d/sticky-note.mjs: a yellow sticky note with two dark lines of writing and its lower right corner peeling up.
const N = 'sticky-note'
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
const NOTE = v('c1', '#FFD84D'), CURL = v('c4', '#FFF0B0'), INK = v('ink', '#5A4420')
export default function render() {
  return [['defs', {}, [LIGHT]],
    ...ground(12, 21.4, 9.4, 1.1),
    ...body('M5 3.2H19Q20.8 3.2 20.8 5V14.2L14.4 20.4H5Q3.2 20.4 3.2 18.6V5Q3.2 3.2 5 3.2Z', NOTE, { dy: 0.7 }),
    tone('M3.2 6.2V5Q3.2 3.2 5 3.2H19Q20.8 3.2 20.8 5V6.2Z', SH, 0.07),
    ln('M4.2 5.2Q4.3 4.1 5.4 4H18', SN, 0.6, 0.7, 'wm-shine'),
    ln('M7 9.2H17M7 12.8H13', INK, 1.6),
    tone('M13.6 20.4C14.2 18.4 14 16.6 13.6 14.9C13.4 14 14 13.4 15 13.5C17 13.8 18.9 14 20.8 13.4V14.2L14.4 20.4Z', SH, 0.16, 'wm-a'),
    P('M14.4 20.4C15.2 18.9 15.1 17.2 14.8 15.6C14.7 14.8 15.2 14.4 15.9 14.5C17.6 14.8 19.3 14.9 20.8 14.2Z', { fill: CURL }, 'wm-a'),
    P('M14.4 20.4C15.2 18.9 15.1 17.2 14.8 15.6C14.7 14.8 15.2 14.4 15.9 14.5C17.6 14.8 19.3 14.9 20.8 14.2Z', { fill: G }, 'wm-a'),
    ln('M15.3 15.1C16.8 15.4 18.2 15.5 19.4 15.2', SN, 0.5, 0.8, 'wm-shine'),
  ]
}
