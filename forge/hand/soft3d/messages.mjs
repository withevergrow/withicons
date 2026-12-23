// forge/hand/soft3d/messages.mjs: two glossy round speech bubbles in conversation: a sky-blue one behind on the right, a violet one in front on the left, overlapping without a gap.
const N = 'messages'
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
const C = v('c1', '#8B5CF0'), CB = v('c2', '#38B6F1')
const BACK = 'M17.85 14.35A6.35 6.35 0 1 1 21.45 10.63C21.13 11.89 21.39 13.13 22.15 14.33C22.59 15.03 22.26 15.54 21.46 15.43C20.07 15.28 18.91 14.95 17.85 14.35Z'
const FRONT = 'M6.35 19.75A6.35 6.35 0 1 0 2.75 16.03C3.07 17.29 2.81 18.53 2.05 19.73C1.61 20.43 1.94 20.94 2.74 20.83C4.13 20.68 5.29 20.35 6.35 19.75Z'
export default () => [GR, ...ground(12, 21.6, 9.4),
  ...solid(BACK, CB, 'wm-a', 0, 0.4, 0.85),
  S('M11.17 7.51A5.11 5.11 0 0 1 14.82 3.71', SN, 0.75, 0.7, 'wm-a'),
  // the front bubble, covering the back one completely where they meet
  ...solid(FRONT, C, 'wm-k', 0, 0.4, 0.85), S('M3.69 12.91A5.11 5.11 0 0 1 7.34 9.11', SN, 0.75, 0.75, 'wm-shine')]
