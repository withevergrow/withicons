// forge/hand/soft3d/hand-sanitizer.mjs: an upright soft3d pump bottle: a rounded teal body with a white label carrying a blue drop, a darker collar and a clean pump head with a stem and a nozzle; replaces the lumpy jug with a tilted pump.
const N = 'hand-sanitizer'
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
const BOT = v('c1', '#5CC3DE'), LAB = v('c2', '#F4F6F8'), DEEP = v('c3', '#2C83C6'), STEM = v('c4', '#AEBBC8')
export default function render() {
  const BODY = 'M8.6 9.4H15.4C16.9 9.4 17.9 10.5 17.9 12V18.6C17.9 20 16.9 21 15.5 21H8.5C7.1 21 6.1 20 6.1 18.6V12C6.1 10.5 7.1 9.4 8.6 9.4Z'
  const COL = rr(9.4, 6.8, 5.2, 3.1, 0.9)
  const HEAD = 'M9.7 2.2H15.3C16.6 2.2 17.7 2.8 18.3 3.8L18.5 4.3C18.7 4.8 18.4 5.2 17.9 5.2H9.7C9.1 5.2 8.6 4.7 8.6 4.1V3.3C8.6 2.7 9.1 2.2 9.7 2.2Z'
  const DROP = 'M12 12.6C12.9 13.8 13.6 14.7 13.6 15.6C13.6 16.5 12.9 17.2 12 17.2C11.1 17.2 10.4 16.5 10.4 15.6C10.4 14.7 11.1 13.8 12 12.6Z'
  return [['defs', {}, [LIGHT()]], ...ground(12, 22, 7.4, 1),
    ...body(rr(10.8, 4.8, 2.4, 2.4, 0.5), STEM, { dy: 0, cls: 'wm-a' }),
    ...body(HEAD, DEEP, { dy: 0.7, cls: 'wm-a' }),
    ln('M9.6 3H14.8', SN, 0.5, 0.6, 'wm-shine'),
    ...body(COL, DEEP, { dy: 0.5 }),
    ...body(BODY, BOT, { dy: 0.9 }),
    tone(rr(8, 11.6, 8, 7.4, 1.2), SH, 0.2),
    ...body(rr(8, 11.3, 8, 7.4, 1.2), LAB, { dy: 0, edge: 0.15 }),
    P(DROP, { fill: DEEP }), ln('M11.5 14.6C11.6 14.2 11.8 13.9 12 13.6', SN, 0.4, 0.75, 'wm-shine'),
    ln('M7 12.4C7.1 11.1 7.6 10.4 8.6 10.3', SN, 0.6, 0.6, 'wm-shine'),
  ]
}
