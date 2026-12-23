// forge/hand/soft3d/sparkles.mjs: one large and two small solid golden four-point stars, all one shape and one gold.
const N = 'sparkles'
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
const C = v('c1', '#FBB81F')
export default () => [GR, ...ground(11, 21.8, 7.4),
  ...solid('M10.26 4.16C10.86 8.63 12.67 10.44 17.14 11.04Q18.17 11.9 17.14 12.76C12.67 13.36 10.86 15.17 10.26 19.64Q9.4 20.67 8.54 19.64C7.94 15.17 6.13 13.36 1.66 12.76Q0.63 11.9 1.66 11.04C6.13 10.44 7.94 8.63 8.54 4.16Q9.4 3.13 10.26 4.16Z', C, 'wm-k', 0, 0.45, 0.9, 5), S('M8.4 7.7C7.9 9.3 6.9 10.3 5.3 10.9', SN, 0.8, 0.75, 'wm-shine'),
  ...solid('M19.11 1.71C19.4 3.84 20.26 4.7 22.39 4.99Q22.88 5.4 22.39 5.81C20.26 6.1 19.4 6.96 19.11 9.09Q18.7 9.58 18.29 9.09C18 6.96 17.14 6.1 15.01 5.81Q14.52 5.4 15.01 4.99C17.14 4.7 18 3.84 18.29 1.71Q18.7 1.22 19.11 1.71Z', C, 'wm-a', 0, 0.35, 0.65), ...solid('M19.25 14.45C19.49 16.27 20.23 17.01 22.05 17.25Q22.47 17.6 22.05 17.95C20.23 18.2 19.49 18.93 19.25 20.75Q18.9 21.17 18.55 20.75C18.31 18.93 17.57 18.2 15.75 17.95Q15.33 17.6 15.75 17.25C17.57 17.01 18.31 16.27 18.55 14.45Q18.9 14.03 19.25 14.45Z', C, 'wm-a', 0, 0.35, 0.65)]
