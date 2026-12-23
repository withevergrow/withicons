// forge/hand/soft3d/smartphone-message.mjs: the family slate smartphone with a pale screen and the glossy blue typing bubble of message-square-more popping out of its upper-right corner.
const N = 'smartphone-message'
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
// a raised white glyph: soft drop, pale side, white face. s = stroke, f = filled
const glyph = (list, cls, c) => [
  ...list.map(([k, d, w]) => k === 's' ? S(mv(d, 0.3, 0.6), SH, w, 0.36, cls) : tone(mv(d, 0.3, 0.6), SH, 0.36, cls)),
  ...list.flatMap(([k, d, w]) => { const e = mv(d, 0.1, 0.28); return k === 's' ? [S(e, SN, w, 1, cls), S(e, c, w, 0.38, cls)] : [P(e, { fill: SN }, cls), tone(e, c, 0.38, cls)] }),
  ...list.map(([k, d, w]) => k === 's' ? S(d, SN, w, 1, cls) : P(d, { fill: SN }, cls)),
]
const C = v('c1', '#7A8396'), SCR = v('tint', '#CFE3FF'), MSG = v('accent', '#3B82F6')
const BUB = 'M13.24 1.48H19.96A2.16 2.16 0 0 1 22.12 3.64V7.72A2.16 2.16 0 0 1 19.96 9.88H16.36L14.14 11.92C13.72 12.28 13.18 12.04 13.18 11.44V9.88A2.16 2.16 0 0 1 11.08 7.72V3.64A2.16 2.16 0 0 1 13.24 1.48Z'
const DOTS = [['f', 'M12.78 5.7C12.78 5.19 13.19 4.78 13.7 4.78C14.21 4.78 14.62 5.19 14.62 5.7C14.62 6.21 14.21 6.62 13.7 6.62C13.19 6.62 12.78 6.21 12.78 5.7ZM15.68 5.7C15.68 5.19 16.09 4.78 16.6 4.78C17.11 4.78 17.52 5.19 17.52 5.7C17.52 6.21 17.11 6.62 16.6 6.62C16.09 6.62 15.68 6.21 15.68 5.7ZM18.58 5.7C18.58 5.19 18.99 4.78 19.5 4.78C20.01 4.78 20.42 5.19 20.42 5.7C20.42 6.21 20.01 6.62 19.5 6.62C18.99 6.62 18.58 6.21 18.58 5.7Z']]
export default () => [GR, ...ground(9, 22, 6.4),
  ...solid(rr(2.9, 3.2, 11, 18, 2.7), C, 'wm-k', 0, 0.35, 0.75),
  tone(rr(4.05, 5.2, 8.4, 13.5, 1.3), SH, 0.35), P(rr(4.2, 5.5, 8.4, 13.3, 1.3), { fill: SCR }), P(rr(4.2, 5.5, 8.4, 13.3, 1.3), { fill: u(1) }),
  S('M7.4 20H9.4', SH, 0.7, 0.6), S('M4.1 6.2V5.6A1.5 1.5 0 0 1 5.6 4.1H8', SN, 0.6, 0.7, 'wm-shine'),
  // the bubble and its soft shadow on the phone
  tone(mv(BUB, 0.5, 1.1), SH, 0.2, 'wm-s'), ...solid(BUB, MSG, 'wm-s', 0, 0.35, 0.75),
  S('M12.1 4.72V3.82A1.38 1.38 0 0 1 13.48 2.44H14.92', SN, 0.65, 0.75, 'wm-s'), ...glyph(DOTS, 'wm-s', MSG)]
