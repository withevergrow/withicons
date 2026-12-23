// forge/hand/soft3d/megaphone.mjs: a real soft 3D megaphone: a blue cone with an open pale-lipped mouth, a slate back cap and a pistol grip.
const N = 'megaphone'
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
const C = v('c1', '#3B82F6'), GRIP = v('c3', '#4A5672'), LIP = v('c4', '#E3ECFA')
// back cap, pistol grip, cone, then the open mouth: pale lip, shaded inside, driver
const mega = [...ground(12, 21.5, 8),
  ...solid('M7.13 15.38Q6.63 14.19 7.88 13.83L9.23 13.44Q10.48 13.08 10.87 14.32L12.23 18.61Q12.62 19.85 11.38 20.21L10.61 20.43Q9.36 20.79 8.86 19.59Z', GRIP),
  ...solid('M1.33 13.11Q0.86 11.47 2.44 10.86L4.6 10.02Q4.98 9.87 5.09 10.26L6.58 15.45Q6.69 15.83 6.29 15.91L4.01 16.34Q2.35 16.66 1.88 15.03Z', GRIP),
  ...solid('M3.77 10.01C8.03 8.17 12.67 5.48 16.12 2.31L20.15 16.34C15.53 15.48 10.18 15.67 5.59 16.36C4.89 16.45 4.53 15.93 3.81 13.43C3.1 10.93 3.12 10.3 3.77 10.01Z', C, 'wm-k', 0, -0.15, 0.6),
  S('M6.38 8.95C6.53 11.3 7.25 13.8 8.36 15.87', SH, 0.6, 0.22),
  ...solid('M15.35 10.13C14.22 6.2 14.56 2.65 16.1 2.21C17.64 1.77 19.8 4.6 20.92 8.53C22.05 12.46 21.72 16 20.18 16.44C18.64 16.88 16.48 14.05 15.35 10.13Z', LIP, 'wm-k', 1, 0.3, 0.4),
  P('M16.41 9.82C15.49 6.64 15.61 3.81 16.68 3.5C17.74 3.2 19.34 5.53 20.25 8.72C21.16 11.9 21.04 14.73 19.98 15.04C18.92 15.34 17.32 13.01 16.41 9.82Z', { fill: C }), tone('M16.41 9.82C15.49 6.64 15.61 3.81 16.68 3.5C17.74 3.2 19.34 5.53 20.25 8.72C21.16 11.9 21.04 14.73 19.98 15.04C18.92 15.34 17.32 13.01 16.41 9.82Z', SH, 0.42), tone('M17.51 10.03C16.74 7.37 16.75 5.04 17.52 4.82C18.29 4.6 19.53 6.57 20.29 9.23C21.05 11.88 21.05 14.21 20.28 14.43C19.51 14.65 18.27 12.68 17.51 10.03Z', SH, 0.2),
  ...solid('M16.94 9.67C16.62 8.56 16.81 7.52 17.37 7.36C17.92 7.2 18.63 7.98 18.95 9.09C19.27 10.21 19.08 11.24 18.52 11.4C17.97 11.56 17.25 10.79 16.94 9.67Z', LIP, 'wm-k', 0, 0.12, 0.2),
  S('M5.32 10.71C8.58 9.36 11.76 7.41 13.96 5.63', SN, 0.95, 0.75, 'wm-shine')]
export default () => [GR, ...mega]
