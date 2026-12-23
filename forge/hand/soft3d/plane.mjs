// forge/hand/soft3d/plane.mjs: a clean airliner seen from above, climbing to the upper right: pale hull, blue swept wings and tail, two engines, a dark cockpit.
const N = 'plane'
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
const C = v('c1', '#3D93EE'), HULL = v('tint', '#EAF0F9'), GLASS = v('c3', '#33415E')
const plane = [...solid('M11.65 6.2Q12.24 5.61 11.65 5.02L11.58 4.95Q10.99 4.36 10.4 4.95L9.08 6.27Q8.5 6.86 9.08 7.45L9.15 7.52Q9.74 8.11 10.33 7.52ZM16.5 11.05Q17.09 10.46 17.68 11.05L17.75 11.12Q18.34 11.71 17.75 12.3L16.43 13.62Q15.84 14.2 15.25 13.62L15.18 13.55Q14.59 12.96 15.18 12.37Z', GLASS, 'wm-k', 1),
  ...solid('M14.73 6.86Q14.94 6.65 14.64 6.62L4.53 5.44Q3.64 5.33 3.02 5.96L2.54 6.44Q1.98 7 2.7 7.32L10.38 10.82Q10.64 10.95 10.85 10.74Z', C, 'wm-k', 1, 0.35, 0.75, 6), ...solid('M15.84 7.97Q16.05 7.76 16.08 8.06L17.26 18.17Q17.37 19.06 16.74 19.68L16.26 20.16Q15.7 20.72 15.38 20L11.88 12.32Q11.75 12.06 11.96 11.85Z', C, 'wm-k', 1, 0.35, 0.75, 6),
  ...solid('M7.87 14.27Q8.01 14.13 7.82 14.11L3.98 13.54Q3.3 13.44 2.81 13.93L2.61 14.13Q2.26 14.48 2.7 14.71L5.62 16.26Q5.79 16.35 5.93 16.21ZM8.43 14.83Q8.57 14.69 8.59 14.88L9.16 18.72Q9.26 19.4 8.77 19.89L8.57 20.09Q8.22 20.44 7.99 20L6.44 17.08Q6.35 16.91 6.49 16.77Z', C, 'wm-k', 1, 0.3, 0.6, 5),
  ...solid('M20.55 2.15C19.86 1.45 17.99 1.94 16.05 3.88L9.54 10.39C7.32 12.89 6 15.17 5.17 16.84Q5.1 17.6 5.86 17.53C7.53 16.7 9.81 15.38 12.31 13.16L18.82 6.65C20.76 4.71 21.25 2.84 20.55 2.15Z', HULL, 'wm-k', 1, 0.35, 0.8, 5),
  // the fin, the cockpit glass and a long shine on the hull
  S('M8.43 14.27L5.79 16.91', C, 1.03),
  P('M18.06 2.98C18.68 2.77 19.24 2.91 19.51 3.19C19.79 3.46 19.93 4.02 19.72 4.64C19.31 4.92 19.17 5.2 18.89 5.61C18.54 4.85 17.85 4.16 17.09 3.81C17.5 3.53 17.78 3.39 18.06 2.98Z', { fill: GLASS }),
  S('M16.19 5.13L9.26 12.06', SN, 0.59, 1, 'wm-shine')]
export default () => [GR, ...ground(12, 21.8, 6.6), ...plane]
