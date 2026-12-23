// forge/hand/soft3d/phone-call.mjs: the family handset with two raised green signal arcs coming off the earpiece.
const N = 'phone-call'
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
// a round tube along a centre line: wall, body, light, a thin lit ridge
const tube = (d, c, w, cls = 'wm-k', ridge = 0.5) => [S(mv(d, 0.3, 0.65), c, w, 1, cls), S(mv(d, 0.3, 0.65), SH, w, 0.34, cls), S(d, c, w, 1, cls), S(d, u(0), w, 1, cls),
  ...(ridge ? [S(mv(d, -w * 0.12, -w * 0.18), SN, w * 0.24, ridge, cls)] : [])]
const C = v('c1', '#F0604A')
// one smooth handset: thickness, face, ear and mouth pads, a long soft shine
const phone = [...ground(10.2, 21.5, 7.22), ...solid('M6.8 16.8C3.94 13.94 2.2 10.7 2.38 7.65C2.51 6.04 3.38 5.16 4.75 4.92L5.93 4.73C7.11 4.54 8.11 5.29 8.23 6.53L8.48 8.52C8.6 9.64 8.11 10.14 7.86 10.89C7.55 11.95 8.29 13.07 9.41 14.19C10.53 15.31 11.65 16.05 12.71 15.74C13.46 15.49 13.96 15 15.08 15.12L17.07 15.37C18.31 15.49 19.06 16.49 18.87 17.67L18.68 18.85C18.44 20.22 17.56 21.09 15.95 21.22C12.9 21.4 9.66 19.66 6.8 16.8Z', C, 'wm-k', 0, 0.45, 0.95),
  S('M4 6.41C3.07 8.59 3.88 11.26 5.62 13.75', SN, 0.84, 0.7, 'wm-shine')]
const SIG = v('accent', '#2EB56B')
export default () => [GR, ...phone, ...tube('M14 6.7A4.2 4.2 0 0 1 17.6 10.3', SIG, 1.8, 'wm-s'), ...tube('M14.2 2.7A8.2 8.2 0 0 1 21.5 10', SIG, 1.8, 'wm-s')]
