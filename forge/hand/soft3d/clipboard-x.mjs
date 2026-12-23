// forge/hand/soft3d/clipboard-x.mjs: the family wooden clipboard with a raised red disc and a white cross on its sheet.
const N = 'clipboard-x'
const f = n => { const r = Math.round(n * 100) / 100; return String(Object.is(r, -0) ? 0 : r) }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130')
const SN = v('shine', '#FFFFFF')
const stop = (o, c, op) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': op }]
const gid = n => `wg-soft3d-${N}-${n}`
const G = `url(#${gid(0)})`
// the style's curvature light: upper left lit, lower right shaded
const LIGHT = ['radialGradient', { id: gid(0), cx: 0.32, cy: 0.26, r: 0.95 }, [stop(0, SN, 0.58), stop(0.4, SN, 0.06), stop(0.7, SH, 0), stop(1, SH, 0.28)]]
// scale by s, then move an absolute M L H V C Q A Z path
const sc = (d, s, dx = 0, dy = 0) => d.replace(/([MLCQAHV])([^MLCQAHVZ]*)/g, (m, c, a) => {
  const n = a.trim().split(/[\s,]+/).map(Number)
  return c + n.map((x, i) => f(c === 'H' ? x * s + dx : c === 'V' ? x * s + dy : c === 'A' ? [x * s, x * s, x, x, x, x * s + dx, x * s + dy][i % 7] : x * s + (i % 2 ? dy : dx))).join(' ')
})
const mv = (d, dx, dy) => sc(d, 1, dx, dy)
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const ln = (d, c, w, op = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const tone = (d, c, op, cls = 'wm-k') => P(d, { fill: c, 'fill-opacity': op }, cls)
const oval = (cx, cy, rx, ry = rx) => `M${f(cx - rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx + rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx - rx)} ${f(cy)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
const ground = (cx, cy, rx, ry) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].map(([s, o]) => tone(oval(cx, cy, rx * s, ry * s), SH, o, 'wm-shadow'))
// a flat blend of two roles in one paint: a gradient so long that only its value t shows. Both stops share the default hex,
// so the default is a plain colour; under a palette it keeps the colour and still contrasts with what lies on it
const blend = (n, [a, b, t]) => ['linearGradient', { id: gid(n), gradientUnits: 'userSpaceOnUse', x1: f(12 - 960 * t), y1: 0, x2: f(12 + 960 * (1 - t)), y2: 0 }, [['stop', { offset: 0, 'stop-color': a }], ['stop', { offset: 1, 'stop-color': b }]]]
// a soft body: its wall dropped below, then the face with the curvature light and an optional soft edge
const body = (d, c, { dx = 0, dy = 0.8, cls = 'wm-k', edge = 0 } = {}) => [
  ...(dy ? [P(mv(d, dx, dy), { fill: c }, cls), tone(mv(d, dx, dy), SH, 0.32, cls)] : []),
  P(d, { fill: c }, cls), P(d, { fill: G }, cls),
  ...(edge ? [ln(d, SH, 0.4, edge, cls)] : []),
]
// the clipboard of clipboard-list / clipboard-check: wooden board, raised white sheet, silver clip
const WOOD = v('c1', '#C2834A'), PAPER = v('tint', '#FFFFFF'), METAL = v('edge', '#C3CAD5')
const board = () => [
  ...ground(12, 21.6, 9.1, 1.1),
  ...body(rr(4.5, 4.2, 15, 16.8, 2.4), WOOD, { dy: 0.9, edge: 0.14 }),
  ln('M6.1 5.3H17.1', SN, 0.6, 0.45, 'wm-shine'),
  tone(rr(6.45, 6.95, 11.6, 12.8, 1.1), SH, 0.22),
  ...body(rr(6.3, 6.6, 11.4, 12.8, 1.1), PAPER, { dy: 0, edge: 0.12 }),
  ...body(rr(9.8, 2.2, 4.4, 2.8, 1.3), METAL, { dy: 0.4, edge: 0.18 }),
  tone(oval(12, 3.45, 0.6), SH, 0.45),
  ...body(rr(8, 3.9, 8, 2.9, 1.4), METAL, { dy: 0.6, edge: 0.18 }),
  ln('M9.1 4.7H14.6', SN, 0.55, 0.7, 'wm-shine'),
]
const DISC_MIX = [v('accent', '#E5484D'), v('c1', '#E5484D'), 0.45], DISC = `url(#${gid(3)})`, MARK = v('ink', '#FFFFFF')
export default function render() {
  return [['defs', {}, [LIGHT, blend(3, DISC_MIX)]],
    ...board(),
    tone(oval(12.4, 13.9, 3.9), SH, 0.18, 'wm-a'),
    ...body(oval(12, 13.3, 3.9), DISC, { dy: 0.55, cls: 'wm-a', edge: 0.12 }),
    ln('M10.5 11.8L13.5 14.8M13.5 11.8L10.5 14.8', MARK, 1.5, 1, 'wm-a'),
    ln('M9.6 11.6A2.9 2.9 0 0 1 11.2 10.2', SN, 0.6, 0.55, 'wm-shine'),
  ]
}
