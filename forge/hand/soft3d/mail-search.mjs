// forge/hand/soft3d/mail-search.mjs: the closed amber soft 3D envelope with a real magnifying glass, steel rim and blue lens, lying on its lower-right corner.
const N = 'mail-search'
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
const PAPER = v('c1', '#F5A524'), FLAP = v('c2', '#FFD27A')
const FL = 'M2.8 4.15L19.4 4.15Q20.1 4.7 19.4 5.3L12.1 11.07Q11.1 11.87 10.1 11.07L2.8 5.3Q2.1 4.7 2.8 4.15Z'
// the closed envelope: body, two lower folds, the top flap with its shadow, a lit top edge
const envelope = [...ground(11.4, 19.3, 9.3), ...solid(rr(1.8, 3.8, 18.6, 13.8, 1.5), PAPER, 'wm-k', 0, 0.35, 0.9),
  S('M3 16.5L8.5 10.77M19.2 16.5L13.7 10.77', SH, 0.65, 0.22),
  tone(mv(FL, 0, 0.6), SH, 0.24), P(FL, { fill: FLAP }), P(FL, { fill: u(0) }),
  S('M3.5 4.75L18.7 4.75', SN, 0.7, 0.65, 'wm-shine')]
const RIM = v('c4', '#5B6680'), LENS = v('accent', '#8CCBF7')
export default () => [GR, ...envelope,
  tone(ell(17.3, 16.9, 4.4), SH, 0.2, 'wm-s'),
  ...tube('M19.9 19.2L22 21.3', RIM, 2, 'wm-s', 0),
  P(ell(16.7, 16, 3.5), { fill: LENS }, 'wm-s'), P(ell(16.7, 16, 3.5), { fill: u(0) }, 'wm-s'),
  ...tube(ell(16.7, 16, 3.5), RIM, 1.25, 'wm-s', 0),
  S('M14.6 15.6A2.2 2.2 0 0 1 16.2 13.9', SN, 0.7, 0.95, 'wm-s'), S('M13.2 15.2A3.6 3.6 0 0 1 15.6 12.65', SN, 0.4, 0.6, 'wm-s')]
