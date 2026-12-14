// forge/hand/soft3d/globe-lock.mjs: a complete glossy soft3d globe (meridian band, axis, equator) at the upper left with a small separate golden padlock badge at the lower right corner; replaces the distorted, clipped globe under a red blob.
const N = 'globe-lock'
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
const C1 = v('c1', '#3E8EE0'), MER = v('c2', '#4FB463'), LK = v('accent', '#F2B705'), SHK = v('c4', '#A9B3C2'), KEY = v('ink', '#3A2C05')
export default function render() {
  const X = 10.4, Y = 10.4, R = 8.2
  const BALL = circ(X, Y, R), ELL = oval(X, Y, 3.6, R)
  const LB = rr(14.2, 15.4, 7.6, 6, 1.5)
  return [['defs', {}, [LIGHT()]], ...ground(11.6, 21.7, 9.4, 1.1),
    P(BALL, { fill: C1 }),
    P(ELL, { fill: MER }), tone(ELL, SH, 0.1),
    ln(`M${f(X - R + 0.4)} ${f(Y)}H${f(X + R - 0.4)}M${f(X)} ${f(Y - R + 0.3)}V${f(Y + R - 0.3)}`, SN, 1.05, 0.9),
    P(ELL, { fill: 'none', stroke: SN, 'stroke-width': 1.05, 'stroke-opacity': 0.9 }),
    P(BALL, { fill: G }),
    P(BALL, { fill: 'none', stroke: SH, 'stroke-width': 0.8, 'stroke-opacity': 0.35 }),
    ln(arc(X, Y, R - 1.2, 200, 250), SN, 0.8, 0.7, 'wm-shine'),
    // padlock badge: soft halo shadow, metal shackle, golden body with a keyhole
    tone(rr(13.7, 15.6, 8.6, 6.6, 2), SH, 0.22, 'wm-s'),
    ln('M15.6 15.6V14.2C15.6 12.9 16.6 11.9 18 11.9C19.4 11.9 20.4 12.9 20.4 14.2V15.6', SH, 1.9, 0.3, 'wm-s'),
    ln('M15.6 15.4V14C15.6 12.7 16.6 11.7 18 11.7C19.4 11.7 20.4 12.7 20.4 14V15.4', SHK, 1.5, 1, 'wm-s'),
    ln('M16.1 14C16.2 13.1 16.9 12.4 17.8 12.3', SN, 0.45, 0.7, 'wm-shine'),
    ...body(LB, LK, { dy: 0.8, cls: 'wm-s' }),
    P(circ(18, 17.9, 0.85), { fill: KEY }, 'wm-s'), P('M17.6 18.3H18.4L18.7 20.1H17.3Z', { fill: KEY }, 'wm-s'),
    ln('M15 16.6C15.1 16.1 15.4 15.9 15.9 15.9', SN, 0.5, 0.6, 'wm-shine'),
  ]
}
