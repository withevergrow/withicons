// forge/hand/soft3d/phone-missed.mjs: the smooth family handset, whole and uncut, with a red badge with the bounced missed-call arrow raised at its upper right.
const N = 'phone-missed'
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
const C = v('c1', '#F0604A')
// one smooth handset: thickness, face, ear and mouth pads, a long soft shine
const phone = [...ground(10.6, 21.5, 7.87), ...solid('M6.95 16.45C3.82 13.33 1.92 9.8 2.13 6.48C2.26 4.71 3.21 3.76 4.71 3.49L5.99 3.29C7.28 3.08 8.37 3.9 8.51 5.25L8.78 7.43C8.91 8.65 8.37 9.19 8.1 10.01C7.76 11.16 8.57 12.38 9.8 13.6C11.02 14.83 12.24 15.64 13.39 15.3C14.21 15.03 14.75 14.49 15.97 14.62L18.15 14.89C19.5 15.03 20.32 16.12 20.11 17.41L19.91 18.69C19.64 20.19 18.69 21.14 16.92 21.27C13.6 21.48 10.07 19.58 6.95 16.45Z', C, 'wm-k', 0, 0.45, 0.95),
  S('M3.89 5.12C2.87 7.49 3.75 10.41 5.66 13.13', SN, 0.91, 0.7, 'wm-shine')]
const BG = v('accent', '#E5484D')
export default () => [GR, ...phone, ...badge(17.6, 6.2, 4.35, BG, [['M15.4 7L15.4 4.9L17.5 4.9M15.6 5.1L17.8 7.3L20 5.1', 1.3]])]
