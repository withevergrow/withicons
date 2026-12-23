// forge/hand/soft3d/plane-takeoff.mjs: the family airliner climbing nose-up away from the runway.
const N = 'plane-takeoff'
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
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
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
const plane = [...solid('M12.48 3.81Q13.14 3.49 12.82 2.83L12.78 2.76Q12.46 2.1 11.8 2.42L10.33 3.14Q9.67 3.46 9.99 4.11L10.03 4.19Q10.35 4.85 11.01 4.53ZM15.12 9.22Q15.77 8.9 16.1 9.56L16.13 9.63Q16.45 10.29 15.8 10.61L14.33 11.33Q13.67 11.65 13.35 10.99L13.31 10.91Q12.99 10.26 13.65 9.94Z', GLASS, 'wm-k', 1),
  ...solid('M14.85 5.24Q15.08 5.12 14.84 5.01L6.79 1.14Q6.09 0.8 5.39 1.14L4.85 1.41Q4.23 1.71 4.73 2.18L10.11 7.28Q10.29 7.46 10.52 7.35Z', C, 'wm-k', 1, 0.35, 0.75, 6), ...solid('M15.45 6.47Q15.68 6.36 15.63 6.62L13.71 15.35Q13.55 16.11 12.85 16.45L12.31 16.71Q11.69 17.01 11.63 16.33L10.92 8.95Q10.89 8.7 11.12 8.59Z', C, 'wm-k', 1, 0.35, 0.75, 6),
  ...solid('M7.04 9.43Q7.19 9.35 7.04 9.28L4.02 7.71Q3.48 7.43 2.94 7.7L2.71 7.81Q2.32 8 2.62 8.31L4.6 10.44Q4.72 10.56 4.87 10.49ZM7.34 10.05Q7.49 9.97 7.46 10.14L6.84 13.49Q6.72 14.08 6.18 14.34L5.95 14.46Q5.56 14.65 5.5 14.22L5.05 11.35Q5.02 11.18 5.18 11.1Z', C, 'wm-k', 1, 0.3, 0.6, 5),
  ...solid('M21.03 2.99C20.65 2.22 18.96 2.09 16.79 3.14L9.53 6.69C6.97 8.12 5.23 9.64 4.06 10.79Q3.79 11.4 4.44 11.56C6.06 11.34 8.33 10.9 11.04 9.78L18.3 6.23C20.47 5.18 21.4 3.76 21.03 2.99Z', HULL, 'wm-k', 1, 0.35, 0.8, 5),
  // the fin, the cockpit glass and a long shine on the hull
  S('M7.5 9.59L4.56 11.02', C, 0.9),
  P('M18.72 2.97C19.29 2.97 19.72 3.25 19.87 3.56C20.02 3.87 19.97 4.36 19.62 4.82C19.2 4.93 19 5.12 18.66 5.39C18.59 4.66 18.21 3.89 17.68 3.38C18.1 3.27 18.37 3.23 18.72 2.97Z', { fill: GLASS }),
  S('M16.55 4.22L8.82 7.99', SN, 0.52, 1, 'wm-shine')]
const TAR = v('c4', '#7A8396')
const runway = [...ground(12.2, 21.9, 9.4), ...solid(rr(2.2, 18.9, 19.6, 2.2, 1), TAR, 'wm-a', 1, 0.2, 0.6), S('M4.6 20H7M10.8 20H13.2M17 20H19.4', SN, 0.6, 1, 'wm-a')]
export default () => [GR, ...runway, ...plane]
