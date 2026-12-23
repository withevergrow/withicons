// forge/hand/soft3d/megaphone-off.mjs: the whole family megaphone, uncut, with the small red off button of the off family in front.
const N = 'megaphone-off'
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
// a raised white glyph: soft drop, pale side, white face. s = stroke, f = filled
const glyph = (list, cls, c) => [
  ...list.map(([k, d, w]) => k === 's' ? S(mv(d, 0.3, 0.6), SH, w, 0.36, cls) : tone(mv(d, 0.3, 0.6), SH, 0.36, cls)),
  ...list.flatMap(([k, d, w]) => { const e = mv(d, 0.1, 0.28); return k === 's' ? [S(e, SN, w, 1, cls), S(e, c, w, 0.38, cls)] : [P(e, { fill: SN }, cls), tone(e, c, 0.38, cls)] }),
  ...list.map(([k, d, w]) => k === 's' ? S(d, SN, w, 1, cls) : P(d, { fill: SN }, cls)),
]
// the badge: a small raised disc standing ON TOP of the object, pale rim, white glyph
const badge = (cx, cy, r, c, list, cls = 'wm-s') => [
  tone(ell(cx + 0.4, cy + 0.75, r + 0.4), SH, 0.24, cls),
  P(ell(cx, cy, r + 0.55), { fill: SN }, cls),
  ...solid(ell(cx, cy, r), c, cls, 0, 0.2, 0.45),
  ...list.map(([d, w]) => S(mv(d, 0.12, 0.32), SH, w, 0.32, cls)), ...list.map(([d, w]) => S(d, SN, w, 1, cls)),
  S(`M${f(cx - r + 0.75)} ${f(cy - 0.6)}A${f(r - 0.7)} ${f(r - 0.7)} 0 0 1 ${f(cx - 0.6)} ${f(cy - r + 0.75)}`, SN, 0.5, 0.6, cls),
]
const C = v('c1', '#3B82F6'), GRIP = v('c3', '#4A5672'), LIP = v('c4', '#E3ECFA')
// back cap, pistol grip, cone, then the open mouth: pale lip, shaded inside, driver
const mega = [...ground(11.5, 21.5, 7.52),
  ...solid('M6.9 14.53Q6.43 13.41 7.6 13.07L8.87 12.71Q10.04 12.37 10.42 13.53L11.69 17.57Q12.06 18.73 10.89 19.07L10.17 19.28Q8.99 19.61 8.52 18.49Z', GRIP),
  ...solid('M1.44 12.39Q1 10.85 2.49 10.28L4.52 9.49Q4.88 9.35 4.98 9.71L6.38 14.59Q6.48 14.96 6.11 15.02L3.97 15.43Q2.4 15.73 1.96 14.2Z', GRIP),
  ...solid('M3.74 9.48C7.74 7.75 12.1 5.23 15.35 2.24L19.14 15.43C14.8 14.62 9.76 14.8 5.45 15.45C4.79 15.54 4.45 15.05 3.78 12.7C3.11 10.35 3.13 9.76 3.74 9.48Z', C, 'wm-k', 0, -0.15, 0.6),
  S('M6.19 8.49C6.34 10.69 7.01 13.04 8.06 14.99', SH, 0.6, 0.22),
  ...solid('M14.62 9.59C13.57 5.9 13.88 2.57 15.33 2.15C16.77 1.74 18.81 4.39 19.86 8.09C20.92 11.78 20.61 15.11 19.16 15.52C17.71 15.94 15.68 13.28 14.62 9.59Z', LIP, 'wm-k', 1, 0.3, 0.4),
  P('M15.62 9.3C14.76 6.31 14.87 3.65 15.87 3.36C16.87 3.08 18.37 5.27 19.23 8.27C20.09 11.26 19.98 13.92 18.98 14.21C17.98 14.49 16.48 12.3 15.62 9.3Z', { fill: C }), tone('M15.62 9.3C14.76 6.31 14.87 3.65 15.87 3.36C16.87 3.08 18.37 5.27 19.23 8.27C20.09 11.26 19.98 13.92 18.98 14.21C17.98 14.49 16.48 12.3 15.62 9.3Z', SH, 0.42), tone('M16.65 9.5C15.94 7 15.94 4.81 16.67 4.6C17.39 4.4 18.56 6.25 19.27 8.75C19.99 11.24 19.98 13.43 19.26 13.64C18.53 13.85 17.37 11.99 16.65 9.5Z', SH, 0.2),
  ...solid('M16.11 9.16C15.81 8.11 16 7.14 16.52 6.99C17.04 6.84 17.71 7.57 18.01 8.62C18.31 9.67 18.13 10.64 17.61 10.79C17.08 10.94 16.42 10.21 16.11 9.16Z', LIP, 'wm-k', 0, 0.12, 0.2),
  S('M5.2 10.14C8.26 8.87 11.25 7.04 13.32 5.37', SN, 0.89, 0.75, 'wm-shine')]
const RED = v('accent', '#E8392E')
export default () => [GR, ...mega, ...badge(18.3, 17.7, 3.5, RED, [['M16.55 19.45L20.05 15.95', 1.35]])]
