// forge/hand/soft3d/send-horizontal.mjs: the send paper plane flying straight to the right: lit wing, shaded wing and a dark centre fold.
const N = 'send-horizontal'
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
const C = v('c1', '#3B9CF6')
const UP = 'M21 11.33Q22.3 11.4 21.1 10.91L3 3.53Q1.7 3 2.33 4.25L5.36 10.23Q5.5 10.5 5.8 10.52Z', FOLD = 'M21 11.43Q21.3 11.4 21 11.37L5.7 9.93Q5.4 9.9 5.2 10.13L4.43 11.02Q4.1 11.4 4.43 11.78L5.2 12.67Q5.4 12.9 5.7 12.87Z'
export default () => [GR, ...ground(11.6, 21.5, 7.4), ...solid('M21.1 11.89Q22.3 11.4 21.1 10.91L3 3.53Q1.7 3 2.28 4.28L5.29 10.94Q5.5 11.4 5.29 11.86L2.28 18.52Q1.7 19.8 3 19.27Z', C, 'wm-k', 1, 0.4, 0.9, 10),
  // the lit wing, the shaded wing, the centre fold
  tone(UP, SN, 0.34), tone('M21.1 11.89Q22.3 11.4 21 11.47L5.8 12.28Q5.5 12.3 5.36 12.57L2.33 18.55Q1.7 19.8 3 19.27Z', SH, 0.12),
  P(FOLD, { fill: C }), tone(FOLD, SH, 0.36),
  S('M20.7 11L5.7 10', SN, 0.4, 0.55), S('M15.3 9.2L4.1 4.7', SN, 0.7, 0.8, 'wm-shine')]
