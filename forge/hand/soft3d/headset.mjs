// forge/hand/soft3d/headset.mjs: a support headset seen from the front: a slate headband, two blue padded ear cups and a microphone boom.
const N = 'headset'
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
// a round tube along a centre line: wall, body, light, a thin lit ridge
const tube = (d, c, w, cls = 'wm-k', ridge = 0.5) => [S(mv(d, 0.3, 0.65), c, w, 1, cls), S(mv(d, 0.3, 0.65), SH, w, 0.34, cls), S(d, c, w, 1, cls), S(d, u(0), w, 1, cls),
  ...(ridge ? [S(mv(d, -w * 0.12, -w * 0.18), SN, w * 0.24, ridge, cls)] : [])]
const C = v('c1', '#3B82F6'), BAND = v('c2', '#5B6783')
export default () => [GR, ...ground(12.2, 22.1, 7.4),
  ...tube('M4.6 12.8V11A7.4 7.4 0 0 1 19.4 11V12.8', BAND, 2.1, 'wm-k', 0),
  S('M5 8.6A7.2 7.2 0 0 1 10 3.7', SN, 0.6, 0.7, 'wm-shine'),
  // the boom and its microphone
  ...tube('M19.2 16.5C19.2 19 17.6 20.2 15.4 20.2H13.8', BAND, 1.3, 'wm-k', 0),
  ...solid(rr(10.3, 18.8, 4.6, 2.8, 1.4), C),
  // inner pads, then the cups
  ...solid(rr(6, 11.8, 2.9, 6.2, 1.3), BAND), ...solid(rr(15.1, 11.8, 2.9, 6.2, 1.3), BAND),
  ...solid(rr(2.2, 10.8, 5, 8.2, 2.3), C), ...solid(rr(16.8, 10.8, 5, 8.2, 2.3), C),
  S('M3.5 14.2V13.2A1.2 1.2 0 0 1 4.6 12', SN, 0.7, 0.75, 'wm-shine'), S('M18.1 14.2V13.2A1.2 1.2 0 0 1 19.2 12', SN, 0.7, 0.75, 'wm-shine')]
