// forge/hand/soft3d/message-square-more.mjs: a glossy rounded-square soft 3D speech bubble with a clean tail and three raised white typing dots.
const N = 'message-square-more'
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
const C = v('c1', '#3B82F6'), EDGE = v('ink', '#3B82F6')
const D = 'M6.4 2.8H17.6A3.6 3.6 0 0 1 21.2 6.4V13.2A3.6 3.6 0 0 1 17.6 16.8H11.6L7.9 20.2C7.2 20.8 6.3 20.4 6.3 19.4V16.8A3.6 3.6 0 0 1 2.8 13.2V6.4A3.6 3.6 0 0 1 6.4 2.8Z'
const bubble = [...ground(12.2, 21.4, 8.6), ...solid(D, C, 'wm-k', 0, 0.45, 1),
  S('M20 12.9A2.5 2.5 0 0 1 17.5 15.6H13', SN, 0.7, 0.2), S('M4.5 8.2V6.7A2.3 2.3 0 0 1 6.8 4.4H9.2', SN, 0.95, 0.75, 'wm-shine')]
const GLYPH = [['f','M6.35 9.8C6.35 9.05 6.95 8.45 7.7 8.45C8.45 8.45 9.05 9.05 9.05 9.8C9.05 10.55 8.45 11.15 7.7 11.15C6.95 11.15 6.35 10.55 6.35 9.8ZM10.65 9.8C10.65 9.05 11.25 8.45 12 8.45C12.75 8.45 13.35 9.05 13.35 9.8C13.35 10.55 12.75 11.15 12 11.15C11.25 11.15 10.65 10.55 10.65 9.8ZM14.95 9.8C14.95 9.05 15.55 8.45 16.3 8.45C17.05 8.45 17.65 9.05 17.65 9.8C17.65 10.55 17.05 11.15 16.3 11.15C15.55 11.15 14.95 10.55 14.95 9.8Z',null]]
export default () => [GR, ...bubble, ...emboss(GLYPH, 'wm-a', C, EDGE)]
