// forge/hand/soft3d/laptop.mjs: an open soft 3D laptop: a silver lid standing up with a glowing blue screen, hinged to a wide keyboard deck seen in perspective with rows of keys and a touchpad.
const N = 'laptop'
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
const ALU = v('c1', '#C9CFD8'), SCREEN = v('c2', '#3D7EE0'), BEZEL = v('ink', '#262A36'), KEYS = v('c4', '#7A818B')
const LID = 'M6 2.6H18A1.6 1.6 0 0 1 19.6 4.2V13.8H4.4V4.2A1.6 1.6 0 0 1 6 2.6Z'
const DECK = 'M4.4 13.6H19.6L22.4 18.8A0.9 0.9 0 0 1 21.6 19.8H2.4A0.9 0.9 0 0 1 1.6 18.8Z'
export default function render() {
  const keys = []
  // three key rows in perspective: each row a little wider and lower
  const rows = [[14.6, 5.6, 18.4, 9], [15.9, 4.9, 19.1, 10], [17.2, 4.2, 19.8, 10]]
  for (const [y, x0, x1, n] of rows) {
    const w = (x1 - x0) / n
    for (let i = 0; i < n; i++) keys.push(P(rr(x0 + i * w + 0.12, y, w - 0.24, 0.85, 0.25), { fill: KEYS }))
  }
  return [
    ['defs', {}, [GLOSS, ['linearGradient', { id: gid(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.4), stop(0.45, SN, 0), stop(1, SH, 0.3)]]]],
    ...ground(12, 21.7, 10.6, 1.2),
    // lid and screen
    P(LID, { fill: ALU }), P(LID, { fill: G }),
    P(rr(5.5, 3.7, 13, 9.3, 0.8), { fill: BEZEL }),
    P(rr(6.1, 4.3, 11.8, 8.1, 0.5), { fill: SCREEN }), P(rr(6.1, 4.3, 11.8, 8.1, 0.5), { fill: `url(#${gid(1)})` }),
    P('M7 11.6L12 5H14.6L9.6 11.6Z', { fill: SN, 'fill-opacity': 0.22 }, 'wm-shine'),
    ln('M6.2 3.3H17.8', SN, 0.5, 0.7, 'wm-shine'),
    // deck: front wall, top face, keys, touchpad
    P(mv(DECK, 0, 1), { fill: ALU }), tone(mv(DECK, 0, 1), SH, 0.38),
    P(DECK, { fill: ALU }), P(DECK, { fill: G }),
    ...keys,
    P(rr(9.6, 18.4, 4.8, 0.9, 0.3), { fill: KEYS, 'fill-opacity': 0.55 }),
    ln('M4.4 13.8H19.6', SH, 0.6, 0.35),
    ln('M2.6 19.1H21.4', SN, 0.4, 0.6, 'wm-shine'),
  ]
}
