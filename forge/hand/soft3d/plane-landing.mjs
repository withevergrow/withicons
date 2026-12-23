// forge/hand/soft3d/plane-landing.mjs: the family airliner coming down nose-first onto the runway.
const N = 'plane-landing'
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
const plane = [...solid('M14.92 8.68Q15.57 9 15.9 8.34L15.93 8.27Q16.25 7.61 15.6 7.29L14.13 6.57Q13.47 6.25 13.15 6.91L13.11 6.99Q12.79 7.64 13.45 7.96ZM12.28 14.09Q12.94 14.41 12.62 15.07L12.58 15.14Q12.26 15.8 11.6 15.48L10.13 14.76Q9.47 14.44 9.79 13.79L9.83 13.71Q10.15 13.05 10.81 13.37Z', GLASS, 'wm-k', 1),
  ...solid('M15.25 11.43Q15.48 11.54 15.43 11.28L13.51 2.55Q13.35 1.79 12.65 1.45L12.11 1.19Q11.49 0.89 11.43 1.57L10.72 8.95Q10.69 9.2 10.92 9.31Z', C, 'wm-k', 1, 0.35, 0.75, 6), ...solid('M14.65 12.66Q14.88 12.78 14.64 12.89L6.59 16.76Q5.89 17.1 5.19 16.76L4.65 16.49Q4.03 16.19 4.53 15.72L9.91 10.62Q10.09 10.44 10.32 10.55Z', C, 'wm-k', 1, 0.35, 0.75, 6),
  ...solid('M7.14 7.85Q7.29 7.93 7.26 7.76L6.64 4.41Q6.52 3.82 5.98 3.56L5.75 3.44Q5.36 3.25 5.3 3.68L4.85 6.55Q4.82 6.72 4.98 6.8ZM6.84 8.47Q6.99 8.55 6.84 8.62L3.82 10.19Q3.28 10.47 2.74 10.2L2.51 10.09Q2.12 9.9 2.42 9.59L4.4 7.46Q4.52 7.34 4.67 7.41Z', C, 'wm-k', 1, 0.3, 0.6, 5),
  ...solid('M20.83 14.91C21.2 14.14 20.27 12.72 18.1 11.67L10.84 8.12C8.13 7 5.86 6.56 4.24 6.34Q3.59 6.5 3.86 7.11C5.03 8.26 6.77 9.78 9.33 11.21L16.59 14.76C18.76 15.81 20.45 15.68 20.83 14.91Z', HULL, 'wm-k', 1, 0.35, 0.8, 5),
  // the fin, the cockpit glass and a long shine on the hull
  S('M7.3 8.31L4.36 6.88', C, 0.9),
  P('M19.42 13.08C19.77 13.54 19.82 14.03 19.67 14.34C19.52 14.65 19.09 14.93 18.52 14.93C18.17 14.67 17.9 14.63 17.48 14.52C18.01 14.01 18.39 13.24 18.46 12.51C18.8 12.78 19 12.97 19.42 13.08Z', { fill: GLASS }),
  S('M17.11 12.14L9.38 8.37', SN, 0.52, 1, 'wm-shine')]
const TAR = v('c4', '#7A8396')
const runway = [...ground(12.2, 21.9, 9.4), ...solid(rr(2.2, 18.9, 19.6, 2.2, 1), TAR, 'wm-a', 1, 0.2, 0.6), S('M4.6 20H7M10.8 20H13.2M17 20H19.4', SN, 0.6, 1, 'wm-a')]
export default () => [GR, ...runway, ...plane]
