// forge/hand/soft3d/file-json.mjs: the family page in orange with raised white curly braces around two dots.
const N = 'file-json'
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
// the page shared by the file family: folded pale corner, thickness below, one shine
const PAGE = 'M6.3 2.5H13.6L19 7.9V18.7C19 19.9 18.1 20.8 16.9 20.8H6.3C5.1 20.8 4.2 19.9 4.2 18.7V4.6C4.2 3.4 5.1 2.5 6.3 2.5Z'
const FOLD = 'M13.6 2.5V6.4C13.6 7.2 14.3 7.9 15.1 7.9H19Z'
const page = c => [...body(PAGE, c, { dy: 0.9 }), tone(FOLD, SH, 0.25), tone(FOLD, SN, 0.6), ln('M5 5.2C5.1 4 5.6 3.4 6.6 3.3', SN, 0.6, 0.55, 'wm-shine')]
// white by default; under a palette the glyph takes its ink, the one role that contrasts with the page in every palette
const GLYPH = v('ink', '#FFFFFF')
// a raised white glyph: soft cast shadow, a shaded wall, the face
const raisedLine = (d, w, cls = 'wm-a') => [ln(mv(d, 0.2, 0.75), SH, w, 0.2, cls), ln(mv(d, 0, 0.45), GLYPH, w, 1, cls), ln(mv(d, 0, 0.45), SH, w, 0.3, cls), ln(d, GLYPH, w, 1, cls)]
const raisedFill = (d, cls = 'wm-a') => [tone(mv(d, 0.2, 0.8), SH, 0.2, cls), P(mv(d, 0, 0.5), { fill: GLYPH }, cls), tone(mv(d, 0, 0.5), SH, 0.3, cls), P(d, { fill: GLYPH }, cls)]
const PG = v('c1', '#EC7A2C')
export default function render() {
  return [['defs', {}, [LIGHT]],
    ...ground(11.8, 21.9, 8.6, 1.1),
    ...page(PG),
    ln('M6.6 6.6H10.6', GLYPH, 1.1, 0.7),
    ...raisedLine('M9.4 10.2H9.1C8.1 10.2 7.7 10.8 7.7 11.7V12.6C7.7 13.5 7.2 14 6.4 14C7.2 14 7.7 14.5 7.7 15.4V16.3C7.7 17.2 8.1 17.8 9.1 17.8H9.4M13.8 10.2H14.1C15.1 10.2 15.5 10.8 15.5 11.7V12.6C15.5 13.5 16 14 16.8 14C16 14 15.5 14.5 15.5 15.4V16.3C15.5 17.2 15.1 17.8 14.1 17.8H13.8', 1.45),
    ...raisedFill(oval(11.6, 12.6, 0.85)), ...raisedFill(oval(11.6, 15.6, 0.85)),
  ]
}
