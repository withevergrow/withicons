// forge/hand/soft3d/messages-square.mjs: two glossy rounded-square speech bubbles in conversation: a light blue one behind, a blue one in front, overlapping without a gap.
const N = 'messages-square'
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
const C = v('c1', '#3B82F6'), CB = v('c2', '#8FC2FB')
const BACK = 'M19.29 2.02H11.23A2.59 2.59 0 0 0 8.64 4.61V9.5A2.59 2.59 0 0 0 11.23 12.1H15.55L18.21 14.54C18.72 14.98 19.36 14.69 19.36 13.97V12.1A2.59 2.59 0 0 0 21.88 9.5V4.61A2.59 2.59 0 0 0 19.29 2.02Z'
const FRONT = 'M4.41 7.72H12.47A2.59 2.59 0 0 1 15.06 10.31V15.2A2.59 2.59 0 0 1 12.47 17.8H8.15L5.49 20.24C4.98 20.68 4.34 20.39 4.34 19.67V17.8A2.59 2.59 0 0 1 1.82 15.2V10.31A2.59 2.59 0 0 1 4.41 7.72Z'
export default () => [GR, ...ground(12, 21.6, 9.4),
  ...solid(BACK, CB, 'wm-a', 0, 0.4, 0.85),
  S('M9.86 5.9V4.82A1.66 1.66 0 0 1 11.52 3.17H13.24', SN, 0.75, 0.7, 'wm-a'),
  // the front bubble, covering the back one completely where they meet
  ...solid(FRONT, C, 'wm-k', 0, 0.4, 0.85), S('M3.04 11.6V10.52A1.66 1.66 0 0 1 4.7 8.87H6.42', SN, 0.75, 0.75, 'wm-shine')]
