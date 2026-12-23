// forge/hand/soft3d/mail-plus.mjs: the closed amber soft 3D envelope with a small raised plus badge standing on its lower-right corner.
const N = 'mail-plus'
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
// the badge: a small raised disc standing ON TOP of the object, pale rim, white glyph
const badge = (cx, cy, r, c, list, cls = 'wm-s') => [
  tone(ell(cx + 0.4, cy + 0.75, r + 0.4), SH, 0.24, cls),
  P(ell(cx, cy, r + 0.55), { fill: SN }, cls),
  ...solid(ell(cx, cy, r), c, cls, 0, 0.2, 0.45),
  ...list.map(([d, w]) => S(mv(d, 0.12, 0.32), SH, w, 0.32, cls)), ...list.map(([d, w]) => S(d, SN, w, 1, cls)),
  S(`M${f(cx - r + 0.75)} ${f(cy - 0.6)}A${f(r - 0.7)} ${f(r - 0.7)} 0 0 1 ${f(cx - 0.6)} ${f(cy - r + 0.75)}`, SN, 0.5, 0.6, cls),
]
const PAPER = v('c1', '#F5A524'), FLAP = v('c2', '#FFD27A')
const FL = 'M2.8 4.15L19.4 4.15Q20.1 4.7 19.4 5.3L12.1 11.07Q11.1 11.87 10.1 11.07L2.8 5.3Q2.1 4.7 2.8 4.15Z'
// the closed envelope: body, two lower folds, the top flap with its shadow, a lit top edge
const envelope = [...ground(11.4, 19.3, 9.3), ...solid(rr(1.8, 3.8, 18.6, 13.8, 1.5), PAPER, 'wm-k', 0, 0.35, 0.9),
  S('M3 16.5L8.5 10.77M19.2 16.5L13.7 10.77', SH, 0.65, 0.22),
  tone(mv(FL, 0, 0.6), SH, 0.24), P(FL, { fill: FLAP }), P(FL, { fill: u(0) }),
  S('M3.5 4.75L18.7 4.75', SN, 0.7, 0.65, 'wm-shine')]
const BG = v('accent', '#2EB56B')
export default () => [GR, ...envelope, ...badge(17.7, 17, 4.35, BG, [['M15.399999999999999 17H20M17.7 14.7V19.3', 1.3]])]
