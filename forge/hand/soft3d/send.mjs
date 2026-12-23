// forge/hand/soft3d/send.mjs: a folded paper plane flying to the upper right: lit wing, shaded wing and a dark centre fold.
const N = 'send'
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
const UP = 'M20.16 3.35Q21.02 2.58 19.96 3.02L3.92 9.77Q2.77 10.26 3.96 10.65L9.63 12.5Q9.88 12.58 10.08 12.41Z', FOLD = 'M20.22 3.41Q20.39 3.21 20.19 3.38L9.65 12.1Q9.44 12.27 9.46 12.54L9.54 13.58Q9.57 14.03 10.02 14.06L11.06 14.14Q11.33 14.16 11.5 13.95Z'
export default () => [GR, ...ground(11.6, 21.5, 7.4), ...solid('M20.58 3.64Q21.02 2.58 19.96 3.02L3.92 9.77Q2.77 10.26 3.94 10.7L10.03 12.99Q10.45 13.15 10.61 13.57L12.9 19.66Q13.34 20.83 13.83 19.68Z', C, 'wm-k', 1, 0.4, 0.9, 10),
  // the lit wing, the shaded wing, the centre fold
  tone(UP, SN, 0.34), tone('M20.58 3.64Q21.02 2.58 20.25 3.44L11.19 13.52Q11.02 13.72 11.1 13.97L12.95 19.64Q13.34 20.83 13.83 19.68Z', SH, 0.12),
  P(FOLD, { fill: C }), tone(FOLD, SH, 0.36),
  S('M19.76 3.33L9.69 12.14', SN, 0.4, 0.55), S('M15.23 5.6L5.35 9.81', SN, 0.7, 0.8, 'wm-shine')]
