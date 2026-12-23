// forge/hand/soft3d/book-open-check.mjs: the open book of book-open with text on the left page and a raised green check disc on the right page.
const N = 'book-open-check'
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
const arc = (cx, cy, r, a, b) => { const p = t => `${f(cx + r * Math.cos(t * Math.PI / 180))} ${f(cy + r * Math.sin(t * Math.PI / 180))}`; return `M${p(a)}A${f(r)} ${f(r)} 0 0 1 ${p(b)}` }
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
// the open book: a coloured hardcover behind two cream page blocks that curve down into the centre fold
const LP = 'M12 6.3C10.3 4.7 7.2 4.1 3.9 4.4Q3.3 4.5 3.3 5.1V16.4Q3.3 17 3.9 17C7.2 16.8 10.3 17.4 12 19Z'
const RP = 'M12 6.3C13.7 4.7 16.8 4.1 20.1 4.4Q20.7 4.5 20.7 5.1V16.4Q20.7 17 20.1 17C16.8 16.8 13.7 17.4 12 19Z'
const COVER = 'M3.4 5.4H20.6Q22.2 5.4 22.2 7V17.5Q22.2 19 20.7 19C17.4 18.9 15.3 19.3 13.6 20.3Q12 21.1 10.4 20.3C8.7 19.3 6.6 18.9 3.3 19Q1.8 19 1.8 17.5V7Q1.8 5.4 3.4 5.4Z'
const fold = (n, a, b) => ['linearGradient', { id: gid(n), x1: a, y1: 0, x2: b, y2: 0 }, [stop(0, SN, 0.5), stop(0.55, SN, 0), stop(0.72, SH, 0.03), stop(1, SH, 0.34)]]
const openBook = (cover, paper) => [
  ...ground(12, 21.6, 9.6, 1.1),
  ...body(COVER, cover, { dy: 0.8 }),
  ln('M2.4 16.6V7.1Q2.4 6.1 3.2 6', SN, 0.5, 0.5, 'wm-shine'),
  ...[LP, RP].flatMap((d, i) => [
    tone(mv(d, 0, 1.35), SH, 0.22),
    P(mv(d, 0, 0.95), { fill: paper }), tone(mv(d, 0, 0.95), SH, 0.24),
    P(mv(d, 0, 0.5), { fill: paper }), tone(mv(d, 0, 0.5), SH, 0.1),
    P(d, { fill: paper }), P(d, { fill: `url(#${gid(i + 1)})` }),
  ]),
  ln('M12 6.6V19.2', SH, 0.45, 0.3),
]
const COV = v('c4', '#3E7EDC'), PAPER = v('c1', '#FFF8E8'), INK = v('ink', '#1D2130'), GREEN_MIX = [v('c2', '#2FAE6B'), v('ink', '#2FAE6B'), 0.4], GREEN = `url(#${gid(3)})`, CHECK = v('edge', '#FFFFFF')
export default function render() {
  return [['defs', {}, [LIGHT, fold(1, 0, 1), fold(2, 1, 0), blend(3, GREEN_MIX)]],
    ...openBook(COV, PAPER),
    ln('M5.2 7.4C7 7.3 8.6 7.6 10.1 8.4M5.2 10.4C7 10.3 8.6 10.6 10.1 11.4M5.2 13.4C6.4 13.3 7.4 13.4 8.4 13.8', INK, 1.15, 0.5),
    tone(oval(16.9, 12.2, 3.7), SH, 0.22, 'wm-a'),
    ...body(oval(16.6, 11.3, 3.7), GREEN, { dy: 0.7, cls: 'wm-a' }),
    ln('M14.7 11.3L16.1 12.7L18.8 9.8', CHECK, 1.4, 1, 'wm-a'),
    ln(arc(16.6, 11.3, 3, 195, 255), SN, 0.55, 0.6, 'wm-shine'),
  ]
}
