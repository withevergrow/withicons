// forge/hand/soft3d/message-circle-more.mjs: a glossy round soft 3D speech bubble with a clean curved tail and three raised white typing dots.
const N = 'message-circle-more'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130')
const SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`
const u = n => `url(#${id(n)})`
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const tone = (d, c, op, cls = 'wm-k') => P(d, { fill: c, 'fill-opacity': op }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
// move an absolute path
const mv = (d, dx, dy) => d.replace(/([MLCQHVA])([^MLCQHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
// pillow light from the upper left (0) and a soft diagonal tone (1)
const stop = (o, c, op) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': op }]
const GR = ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
]]
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => tone(ell(cx, cy, rx * k, 1.25 * k), SH, o, 'wm-shadow'))
// a soft solid: its rounded wall to the lower right, the face, the light
const solid = (d, c, cls = 'wm-k', g = 0, dx = 0.35, dy = 0.65, n = 3) => {
  const w = Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
  return [P(w, { fill: c }, cls), tone(w, SH, 0.34, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
}
// a raised white glyph: soft drop, pale side, white face. s = stroke, f = filled
const glyph = (list, cls, c) => [
  ...list.map(([k, d, w]) => k === 's' ? S(mv(d, 0.3, 0.6), SH, w, 0.36, cls) : tone(mv(d, 0.3, 0.6), SH, 0.36, cls)),
  ...list.flatMap(([k, d, w]) => { const e = mv(d, 0.1, 0.28); return k === 's' ? [S(e, SN, w, 1, cls), S(e, c, w, 0.38, cls)] : [P(e, { fill: SN }, cls), tone(e, c, 0.38, cls)] }),
  ...list.map(([k, d, w]) => k === 's' ? S(d, SN, w, 1, cls) : P(d, { fill: SN }, cls)),
]
// a raised white glyph with a soft drop and a pale side. EDGE outlines it: by default the bubble's own colour (it
// melts into the bubble), in a palette the dark ink, so the glyph stays readable on the palest bubbles
const emboss = (list, cls, c, edge) => [
  ...list.map(([k, d, w]) => S(mv(d, 0.05, 0.14), edge, k === 's' ? w + 0.75 : 0.75, 0.45, cls)),
  ...list.map(([k, d, w]) => k === 's' ? S(mv(d, 0.3, 0.6), SH, w, 0.36, cls) : tone(mv(d, 0.3, 0.6), SH, 0.36, cls)),
  ...list.flatMap(([k, d, w]) => { const e = mv(d, 0.1, 0.28); return k === 's' ? [S(e, SN, w, 1, cls), S(e, c, w, 0.38, cls)] : [P(e, { fill: SN }, cls), tone(e, c, 0.38, cls)] }),
  ...list.map(([k, d, w]) => k === 's' ? S(d, SN, w, 1, cls) : P(d, { fill: SN }, cls)),
]
const C = v('c1', '#8B5CF0'), EDGE = v('ink', '#8B5CF0')
const D = 'M9.24 18.97A8.7 8.7 0 1 0 4.32 13.87C4.75 15.6 4.4 17.3 3.35 18.95C2.75 19.9 3.2 20.6 4.3 20.45C6.2 20.25 7.8 19.8 9.24 18.97Z'
const bubble = [...ground(12.4, 21.4, 7.8), ...solid(D, C, 'wm-k', 0, 0.45, 1),
  S('M19.6 13.8A7.6 7.6 0 0 1 14.6 18.3', SN, 0.7, 0.2), S('M5.6 9.6A7 7 0 0 1 10.6 4.4', SN, 0.95, 0.75, 'wm-shine')]
const GLYPH = [['f','M6.85 10.9C6.85 10.15 7.45 9.55 8.2 9.55C8.95 9.55 9.55 10.15 9.55 10.9C9.55 11.65 8.95 12.25 8.2 12.25C7.45 12.25 6.85 11.65 6.85 10.9ZM11.15 10.9C11.15 10.15 11.75 9.55 12.5 9.55C13.25 9.55 13.85 10.15 13.85 10.9C13.85 11.65 13.25 12.25 12.5 12.25C11.75 12.25 11.15 11.65 11.15 10.9ZM15.45 10.9C15.45 10.15 16.05 9.55 16.8 9.55C17.55 9.55 18.15 10.15 18.15 10.9C18.15 11.65 17.55 12.25 16.8 12.25C16.05 12.25 15.45 11.65 15.45 10.9Z',null]]
export default () => [GR, ...bubble, ...emboss(GLYPH, 'wm-a', C, EDGE)]
