// forge/hand/soft3d/contactless.mjs: four even concentric tap-to-pay waves, clean round blue tubes of one width.
const N = 'contactless'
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
// a round tube along a centre line: wall, body, light, a thin lit ridge
const tube = (d, c, w, cls = 'wm-k', ridge = 0.5) => [S(mv(d, 0.3, 0.65), c, w, 1, cls), S(mv(d, 0.3, 0.65), SH, w, 0.34, cls), S(d, c, w, 1, cls), S(d, u(0), w, 1, cls),
  ...(ridge ? [S(mv(d, -w * 0.12, -w * 0.18), SN, w * 0.24, ridge, cls)] : [])]
const C = v('c1', '#3B82F6')
export default () => [GR, ...ground(12, 21.9, 7.6),
  ...tube('M5.4 8.52A5.6 5.6 0 0 1 5.4 14.28', C, 2.3, 'wm-k', 0), S('M5.72 8.68A5.8 5.8 0 0 1 6.34 10.59', SN, 0.65, 0.7, 'wm-shine'),
  ...tube('M8.91 6.4A9.7 9.7 0 0 1 8.91 16.4', C, 2.3, 'wm-k', 0), S('M9.34 6.75A9.899999999999999 9.899999999999999 0 0 1 10.4 10.02', SN, 0.65, 0.7, 'wm-shine'),
  ...tube('M12.43 4.29A13.8 13.8 0 0 1 12.43 18.51', C, 2.3, 'wm-a', 0), S('M12.96 4.83A14 14 0 0 1 14.46 9.45', SN, 0.65, 0.7, 'wm-a'),
  ...tube('M15.94 2.18A17.9 17.9 0 0 1 15.94 20.62', C, 2.3, 'wm-a', 0), S('M16.58 2.9A18.099999999999998 18.099999999999998 0 0 1 18.52 8.88', SN, 0.65, 0.7, 'wm-a')]
