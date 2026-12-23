// forge/hand/soft3d/bot.mjs: the friendly awake sibling of bot-off: the same rounded robot head, visor, ears and antenna, with bright eyes and a smile.
const N = 'bot'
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
const HEAD = v('c4', '#D5DCE8'), VISOR = v('c3', '#2E3446'), TINT = v('c1', '#5DB6EE'), EYE = v('c2', '#7FE3FF')
const FACE = 'M11.98 6.08C7.01 6.08 3.77 7.81 3.77 12.99C3.77 18.39 7.01 20.34 11.98 20.34C16.95 20.34 20.19 18.39 20.19 12.99C20.19 7.81 16.95 6.08 11.98 6.08Z'
export default () => [GR, ...ground(12.2, 21.6, 8.6),
  // antenna and ears, behind the head
  ...tube('M12 6.6V3.7', HEAD, 1.3, 'wm-a', 0), ...solid(ell(12, 3.1, 1.6), TINT, 'wm-a'),
  ...solid(rr(1.7, 10.4, 3, 5.6, 1.5), TINT, 'wm-a'), ...solid(rr(19.3, 10.4, 3, 5.6, 1.5), TINT, 'wm-a'),
  ...solid(FACE, HEAD), S(FACE, SH, 0.35, 0.16),
  ...solid(rr(6, 9.3, 12, 7.8, 3.7), VISOR, 'wm-k', 1, 0, 0),
  P(ell(9.3, 12.3, 1.15, 1.45), { fill: EYE }, 'wm-a'), P(ell(14.7, 12.3, 1.15, 1.45), { fill: EYE }, 'wm-a'),
  P(ell(8.95, 11.8, 0.4), { fill: SN }, 'wm-a'), P(ell(14.35, 11.8, 0.4), { fill: SN }, 'wm-a'),
  S('M10.7 14.8C11.4 15.5 12.6 15.5 13.3 14.8', EYE, 0.8),
  S('M6.9 8.1C8 7.4 9.4 7.1 10.8 7', SN, 0.8, 0.85, 'wm-shine')]
