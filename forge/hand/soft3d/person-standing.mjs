// forge/hand/soft3d/person-standing.mjs: a chunky front-facing soft3d figure standing still: round head, a rounded capsule torso, arms hanging at the sides (wm-a, they nod with the motion part) and two straight legs in a deeper tone; replaces a thin stick figure with oddly bent arms.
const N = 'person-standing'
const f = n => { const r = Math.round(n * 100) / 100; return Object.is(r, -0) ? 0 : r }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const F = (d, c, o = 1, cls = 'wm-k') => P(d, o < 1 ? { fill: c, 'fill-opacity': o } : { fill: c }, cls)
const S = (d, c, w, o = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(o < 1 ? { 'stroke-opacity': o } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const rr = (x, y, w, h, r) => { r = Math.min(r, w / 2, h / 2); return `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + r)} ${f(y)}Z` }
// a polygon with rounded corners (r: one radius or one per corner)
const rpoly = (pts, r) => {
  const n = pts.length, tw = (p, q, t) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [p[0] + (q[0] - p[0]) * t / l, p[1] + (q[1] - p[1]) * t / l] }
  return pts.map((p, i) => {
    const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n], ri = Array.isArray(r) ? r[i] : r
    const t = Math.min(ri, Math.hypot(p[0] - a[0], p[1] - a[1]) / 2, Math.hypot(p[0] - b[0], p[1] - b[1]) / 2)
    const s = tw(p, a, t), e = tw(p, b, t)
    return `${i ? 'L' : 'M'}${f(s[0])} ${f(s[1])}Q${f(p[0])} ${f(p[1])} ${f(e[0])} ${f(e[1])}`
  }).join('') + 'Z'
}
// move absolute path data
const mv = (d, dx, dy) => d.replace(/([MLHVCSQTAZ])([^MLHVCSQTAZ]*)/g, (m, c, a) => {
  const n = (a.match(/-?\d*\.?\d+/g) || []).map(Number)
  return c + n.map((x, i) => f(c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx))).join(' ')
})
// 0 the soft dome light (upper left), 1 the diagonal face light, 2 glass
const GRADS = () => ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.92 }, [stop(0, SN, 0.58), stop(0.38, SN, 0.06), stop(0.7, SH, 0), stop(1, SH, 0.28)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.36), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['radialGradient', { id: id(2), cx: 0.36, cy: 0.3, r: 0.8 }, [stop(0, SN, 0.75), stop(0.3, SN, 0.15), stop(0.6, SH, 0.05), stop(1, SH, 0.45)]],
]]
const done = n => { const s = JSON.stringify(n.slice(1)); n[0][2] = n[0][2].filter(g => s.includes(`#${g[1].id})`)); return n }
const ground = (cx, cy, rx, ry = 1) => [[1, 0.06], [0.78, 0.08], [0.56, 0.11]].map(([k, o]) => F(ell(cx, cy, rx * k, ry * k), SH, o, 'wm-shadow'))
// a soft solid: its thickness (a shaded copy dropped below), the face, the light, a thin contact rim
const solid = (d, c, { dx = 0, dy = 0.8, g = 0, cls = 'wm-k', rim = 0, dark = 0.36 } = {}) => [
  ...(dx || dy ? [F(mv(d, dx, dy), c, 1, cls), F(mv(d, dx, dy), SH, dark, cls)] : []),
  F(d, c, 1, cls), F(d, url(g), 1, cls),
  ...(rim ? [S(d, SH, 0.4, rim, cls)] : []),
]
// a round tube: contact shade, body, dark lower core, lit ridge
const tube = (d, c, w, cls = 'wm-k', shine = 0.6) => [S(mv(d, 0.2, 0.45), SH, w + 0.2, 0.2, cls), S(d, c, w, 1, cls),
  S(mv(d, 0.16, 0.32), SH, w * 0.62, 0.12, cls), S(mv(d, 0.24, 0.46), SH, w * 0.3, 0.1, cls),
  S(mv(d, -0.1, -0.18), SN, w * 0.6, shine * 0.16, 'wm-shine'), S(mv(d, -0.16, -0.3), SN, w * 0.28, shine * 0.3, 'wm-shine')]
const BODY = v('c1', '#F5A524'), LEGS = v('c3', '#C7771A')
export default function render() {
  return done([GRADS(),
    ...ground(12, 21.4, 6, 0.8),
    // legs
    ...tube('M10.6 14L10.4 20.1', LEGS, 2.9, 'wm-k', 0.4),
    ...tube('M13.4 14L13.6 20.1', LEGS, 2.9, 'wm-k', 0.4),
    // arms at the sides
    ...tube('M9 9.4L7.6 12.2L7.3 14.4', BODY, 2.5, 'wm-a'),
    ...tube('M15 9.4L16.4 12.2L16.7 14.4', BODY, 2.5, 'wm-a'),
    // torso
    ...solid(rpoly([[8.3, 7.8], [15.7, 7.8], [15.1, 15.4], [8.9, 15.4]], [2.4, 2.4, 1.6, 1.6]), BODY, { dy: 0.6, rim: 0.12 }),
    // head
    ...solid(ell(12, 4, 2.35), BODY, { dy: 0.5 }),
  ])
}
