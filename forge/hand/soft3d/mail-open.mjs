// forge/hand/soft3d/mail-open.mjs: an opened soft 3D envelope: the amber flap raised up behind, a white letter with blue lines sliding out, and the folded front pocket in front, so it reads as open mail, not a flat diamond.
const N = 'mail-open'
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const f = n => { const r = Math.round(n * 100) / 100; return String(Object.is(r, -0) ? 0 : r) }
const stop = (o, c, op) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': op }]
const gid = n => `wg-soft3d-${N}-${n}`
const G = `url(#${gid(0)})`
// the style's curvature light: lit at the upper left, shaded toward the lower right
const GLOSS = ['radialGradient', { id: gid(0), cx: 0.32, cy: 0.24, r: 0.95 }, [stop(0, SN, 0.58), stop(0.4, SN, 0.06), stop(0.7, SH, 0), stop(1, SH, 0.28)]]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const ln = (d, c, w, op = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const tone = (d, c, op, cls = 'wm-k') => P(d, { fill: c, 'fill-opacity': op }, cls)
const oval = (cx, cy, rx, ry) => `M${f(cx - rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx + rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx - rx)} ${f(cy)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
// shift absolute path data (M L H V C Q A Z)
const mv = (d, dx, dy) => d.replace(/([MLCQAHVZ])([^MLCQAHVZ]*)/g, (m, c, a) => {
  const n = a.trim() ? a.trim().split(/[\s,]+/).map(Number) : []
  return c + n.map((x, i) => f(c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx))).join(' ')
})
// soft contact shadow on the floor
const ground = (cx, cy, rx, ry) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].map(([s, o]) => tone(oval(cx, cy, rx * s, ry * s), SH, o, 'wm-shadow'))
// a soft body: its wall dropped below, then the face with the curvature light
const body = (d, c, { dy = 0.8, cls = 'wm-k', g = G } = {}) => [
  ...(dy ? [P(mv(d, 0, dy), { fill: c }, cls), tone(mv(d, 0, dy), SH, 0.34, cls)] : []),
  P(d, { fill: c }, cls), P(d, { fill: g }, cls),
]
const PAPER = v('c1', '#F5A524'), FLAP = v('c2', '#FFD27A'), SHEET = v('tint', '#FFFFFF'), LINES = v('c4', '#5BB8E8')
const BACK = 'M3 10.4L12 3.2L21 10.4V19A1.6 1.6 0 0 1 19.4 20.6H4.6A1.6 1.6 0 0 1 3 19Z'
const POCKET = 'M3 10.6L12 16.4L21 10.6V19A1.6 1.6 0 0 1 19.4 20.6H4.6A1.6 1.6 0 0 1 3 19Z'
export default function render() {
  return [
    ['defs', {}, [GLOSS]],
    ...ground(12, 21.6, 9.6, 1.2),
    // back of the envelope with its raised flap (inside face, shaded)
    P(BACK, { fill: PAPER }), P(BACK, { fill: FLAP, 'fill-opacity': 0.55 }), tone(BACK, SH, 0.18),
    ln('M3.8 10.1L12 3.9L20.2 10.1', SN, 0.6, 0.55, 'wm-shine'),
    // the letter
    tone(rr(5.6, 6.2, 12.8, 10.6, 1), SH, 0.2),
    P(rr(5.6, 5.6, 12.8, 10.6, 1), { fill: SHEET }), P(rr(5.6, 5.6, 12.8, 10.6, 1), { fill: G }),
    ln('M7.8 8.2H16.2M7.8 10.4H16.2M7.8 12.6H13', LINES, 1),
    // front pocket: wall, face, side folds
    P(mv(POCKET, 0, 0.7), { fill: PAPER }), tone(mv(POCKET, 0, 0.7), SH, 0.34),
    P(POCKET, { fill: PAPER }), P(POCKET, { fill: G }),
    ln('M3.8 19.6L9.6 15M20.2 19.6L14.4 15', SH, 0.6, 0.22),
    ln('M3.6 11.6L11.4 16.6', SN, 0.7, 0.8, 'wm-shine'),
    ln('M12.6 16.6L20.4 11.6', SH, 0.6, 0.2),
  ]
}
