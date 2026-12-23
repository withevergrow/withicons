// forge/hand/soft3d/pencil-ruler.mjs: a soft3d crossed pair: an amber ruler lying from lower left to upper right with dark tick marks, and a blue pencil (wood cone, graphite point, silver ferrule, pink eraser; wm-a) crossing over it from upper left to lower right, lifted off the ruler by its thickness and occlusion shadow; replaces a ruler and pencil fused into one lumpy mass.
const N = 'pencil-ruler'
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
const RULER = v('c1', '#F5A524'), TICK = v('ink', '#3A404C'), BODY = v('c2', '#3D7EE0'), ERASER = v('c3', '#F27BA5'), FERR = v('c4', '#BFC7D2'), WOOD = v('edge', '#F4D6A6')
const A = Math.SQRT1_2
// ruler frame: x along the ruler (towards the upper right), y across (towards the lower right)
const RC = [11.6, 12.6]
const rq = (x, y) => [RC[0] + A * (x + y), RC[1] + A * (y - x)]
// pencil frame: u from the tip (lower right) towards the eraser (upper left), w across (towards the upper right)
const T = [20.4, 20]
const pq = (u, w) => [T[0] - A * u + A * w, T[1] - A * u - A * w]
const part = (q, uv, r) => rpoly(uv.map(p => q(...p)), r)
const seg = (q, a, b) => { const p = q(...a), e = q(...b); return `M${f(p[0])} ${f(p[1])}L${f(e[0])} ${f(e[1])}` }
const H = 2.05, L = 9.8, W = 2.9
export default function render() {
  const RUL = part(rq, [[-L, -W], [L, -W], [L, W], [-L, W]], 1.3)
  let ticks = ''
  for (let i = 0; i < 9; i++) { const x = -7.6 + i * 1.9; ticks += seg(rq, [x, -W + 0.6], [x, -W + 0.6 + (i % 2 ? 1.2 : 2.1)]) }
  const CONE = part(pq, [[0, 0], [4.3, -H], [4.3, H]], [0.5, 0.25, 0.25])
  const LEAD = part(pq, [[0, 0], [1.7, -0.85], [1.7, 0.85]], [0.4, 0.12, 0.12])
  const PB = part(pq, [[4.1, -H], [13.8, -H], [13.8, H], [4.1, H]], 0.25)
  const PF = part(pq, [[13.6, -H], [15.9, -H], [15.9, H], [13.6, H]], 0.25)
  const PE = part(pq, [[15.7, -H], [18.8, -H], [18.8, H], [15.7, H]], [0.25, 1.2, 1.2, 0.25])
  const pen = { dx: 0.35, dy: 0.65, g: 1, cls: 'wm-a', dark: 0.3 }
  return done([GRADS(),
    ...ground(12, 21.4, 9.4, 1),
    // the ruler
    ...solid(RUL, RULER, { dx: 0.35, dy: 0.75, g: 1, rim: 0.15 }),
    S(ticks, TICK, 0.75, 0.85),
    S(seg(rq, [-8.6, W - 0.55], [8.6, W - 0.55]), SH, 0.5, 0.18),
    // the pencil's occlusion shadow on the ruler, then the pencil
    F(mv(PB + PF + PE, 0.55, 1.15), SH, 0.22, 'wm-a'),
    ...solid(CONE, WOOD, pen), ...solid(LEAD, TICK, { ...pen, dx: 0, dy: 0 }),
    ...solid(PB, BODY, pen), ...solid(PF, FERR, pen), ...solid(PE, ERASER, pen),
    S(seg(pq, [14.4, -1.6], [14.4, 1.6]) + seg(pq, [15.1, -1.6], [15.1, 1.6]), SH, 0.4, 0.3, 'wm-a'),
    S(seg(pq, [5, 1.35], [13.2, 1.35]), SN, 0.55, 0.6, 'wm-shine'),
    S(seg(pq, [16.3, 1.35], [18, 1.35]), SN, 0.5, 0.55, 'wm-shine'),
    S(seg(pq, [5, -1.4], [13.2, -1.4]), SH, 0.5, 0.2, 'wm-a'),
  ])
}
