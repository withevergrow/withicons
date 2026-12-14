// forge/hand/soft3d/gallery-horizontal.mjs: a soft3d carousel: one blue centre photo card (sky, sun, green hills) as a thick rounded slab, with two pale side cards peeking out behind it at the left and right; fewer details than before so it reads at 24px.
const N = 'gallery-horizontal'
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF'), INK = v('ink', '#232733')
const f = n => { const r = Math.round(n * 100) / 100; return String(Object.is(r, -0) ? 0 : r) }
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const gid = n => `wg-soft3d-${N}-${n}`
const G = `url(#wg-soft3d-${N}-0)`
// the style's curvature light: upper left lit, lower right shaded
const LIGHT = () => ['radialGradient', { id: gid(0), cx: 0.32, cy: 0.26, r: 0.95 }, [stop(0, SN, 0.58), stop(0.4, SN, 0.06), stop(0.7, SH, 0), stop(1, SH, 0.28)]]
const mv = (d, dx, dy) => d.replace(/([MLCQAHVZ])([^MLCQAHVZ]*)/g, (m, c, a) => {
  const n = a.trim() ? a.trim().split(/[\s,]+/).map(Number) : []
  return c + n.map((x, i) => f(c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx))).join(' ')
})
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const ln = (d, c, w, op = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const tone = (d, c, op, cls = 'wm-k') => P(d, { fill: c, 'fill-opacity': op }, cls)
const oval = (cx, cy, rx, ry) => `M${f(cx - rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx + rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx - rx)} ${f(cy)}Z`
const circ = (cx, cy, r) => oval(cx, cy, r, r)
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
const arc = (cx, cy, r, a0, a1) => { const p = a => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)]; const [x0, y0] = p(a0), [x1, y1] = p(a1)
  return `M${f(x0)} ${f(y0)}A${f(r)} ${f(r)} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} 1 ${f(x1)} ${f(y1)}` }
const ground = (cx, cy, rx, ry) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].map(([s, o]) => tone(oval(cx, cy, rx * s, ry * s), SH, o, 'wm-shadow'))
// a soft body: its wall dropped below, then the face with the curvature light and an optional soft edge
const body = (d, c, { dy = 0.8, cls = 'wm-k', edge = 0 } = {}) => [
  ...(dy ? [P(mv(d, 0, dy), { fill: c }, cls), tone(mv(d, 0, dy), SH, 0.32, cls)] : []),
  P(d, { fill: c }, cls), P(d, { fill: G }, cls),
  ...(edge ? [P(d, { fill: 'none', stroke: SH, 'stroke-width': 0.4, 'stroke-opacity': edge, 'stroke-linejoin': 'round' }, cls)] : []),
]
// a round 3D token (badge): soft shadow on what it sits on, a wall, glossy face
const token = (cx, cy, r, c, cls = 'wm-s') => [
  tone(circ(cx + 0.4, cy + 0.9, r + 0.3), SH, 0.24, cls),
  ...body(circ(cx, cy, r), c, { dy: 0.8, cls }),
  ln(arc(cx, cy, r - 0.7, 195, 255), SN, 0.6, 0.6, 'wm-shine'),
]
const PAGE = 'M6.3 2.5H13.6L19 7.9V18.7C19 19.9 18.1 20.8 16.9 20.8H6.3C5.1 20.8 4.2 19.9 4.2 18.7V4.6C4.2 3.4 5.1 2.5 6.3 2.5Z'
const FOLD = 'M13.6 2.5V6.4C13.6 7.2 14.3 7.9 15.1 7.9H19Z'
const page = c => [...body(PAGE, c, { dy: 0.9 }), tone(FOLD, SH, 0.25), P(FOLD, { fill: SN, 'fill-opacity': 0.6 }), ln('M5 5.2C5.1 4 5.6 3.4 6.6 3.3', SN, 0.6, 0.55, 'wm-shine')]
const C1 = v('c1', '#5B8DEF'), SIDE = v('c4', '#BCCDF3'), SKY = v('tint', '#E1EEFC'), SUN = v('c2', '#F2B84B'), HILL = v('c3', '#4FB463')
export default function render() {
  const WIN = rr(8, 6.2, 8, 10.6, 1.2)
  const HILLS = 'M8 14.6L10.6 11.4Q11.1 10.8 11.6 11.4L13.6 13.9L14.3 13.1Q14.75 12.6 15.2 13.1L16 14V15.6C16 16.26 15.46 16.8 14.8 16.8H9.2C8.54 16.8 8 16.26 8 15.6Z'
  return [['defs', {}, [LIGHT()]], ...ground(12, 21.7, 9.8, 1.2),
    ...body(rr(1.6, 7, 7, 11.4, 1.6), SIDE, { dy: 0.8, cls: 'wm-a' }),
    ...body(rr(15.4, 7, 7, 11.4, 1.6), SIDE, { dy: 0.8, cls: 'wm-a' }),
    tone(rr(5.4, 4.6, 13.2, 16, 2.4), SH, 0.22),
    ...body(rr(6, 4, 12, 15.2, 2.2), C1, { dy: 1 }),
    ln('M6.9 6.4C7 5.4 7.6 4.9 8.6 4.85', SN, 0.6, 0.55, 'wm-shine'),
    tone(mv(WIN, 0, -0.35), SH, 0.38),
    P(WIN, { fill: SKY }),
    ...body(circ(13.9, 8.7, 1.3), SUN, { dy: 0 }),
    P(HILLS, { fill: HILL }), P(HILLS, { fill: G }),
  ]
}
