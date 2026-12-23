// forge/hand/soft3d/locate-fixed.mjs: the target of crosshair.mjs with short outer ticks and a large solid centre ball (wm-a): position fixed. Roles: ring c1, centre accent.
const N = 'locate-fixed'
const f = n => { const r = Math.round(n * 100) / 100; return Object.is(r, -0) ? 0 : r }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130')
const SN = v('shine', '#FFFFFF')
const INK = v('ink', '#2B2F3A')
const id = n => `wg-soft3d-${N}-${n}`
const u = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const F = (d, c, o = 1, cls = 'wm-k') => P(d, { fill: c, ...(o < 1 ? { 'fill-opacity': o } : {}) }, cls)
const S = (d, c, w, o = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(o < 1 ? { 'stroke-opacity': o } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 1 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 1 ${f(x - rx)} ${f(y)}Z`
// move an absolute path; wall() stacks moved copies into the thickness towards the lower right
const mv = (d, dx, dy) => d.replace(/([MLCQHVA])([^MLCQHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).map(Number)
  .map((x, i) => f(c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx))).join(' '))
const wall = (d, dx, dy, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => F(ell(cx, cy, rx * k, 1.2 * k), SH, o, 'wm-shadow'))
// a solid: thickness wall (its colour, shaded), the face, its light (gradient g), a faint rim
const solid = (d, c, cls = 'wm-k', { g = 0, dx = 0.35, dy = 0.7, rim = 0.16, dark = 0.34 } = {}) => {
  const w = wall(d, dx, dy)
  return [F(w, c, 1, cls), F(w, SH, dark, cls), F(d, c, 1, cls), F(d, u(g), 1, cls), ...(rim ? [S(d, INK, 0.3, rim, cls)] : [])]
}
// light from the upper left on a face (0), diagonal light on flat slabs (1)
const GR = ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.52), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.28)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.38), stop(0.42, SN, 0.02), stop(0.62, SH, 0), stop(1, SH, 0.2)]],
]]
// keep only the gradients the drawing uses
const fin = out => { const s = JSON.stringify(out.slice(1)); out[0] = ['defs', {}, out[0][2].filter(g => s.includes(`#${g[1].id})`))]; return out }
const C = v('c1', '#3F7FEE'), DOT = v('accent', '#3F7FEE')
// a capsule from a to b, half width h (always clockwise)
const pill = (a, b, h) => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l * h, ny = (b[0] - a[0]) / l * h, q = (p, s) => `${f(p[0] + s * nx)} ${f(p[1] + s * ny)}`
  return `M${q(a, -1)}L${q(b, -1)}A${h} ${h} 0 0 1 ${q(b, 1)}L${q(a, 1)}A${h} ${h} 0 0 1 ${q(a, -1)}Z`
}
// a counter-clockwise circle: the hole of a ring
const hole = (x, y, r) => `M${f(x - r)} ${f(y)}A${r} ${r} 0 1 0 ${f(x + r)} ${f(y)}A${r} ${r} 0 1 0 ${f(x - r)} ${f(y)}Z`
const RING = ell(11.9, 11.2, 8) + hole(11.9, 11.2, 5.5) + [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([x, y]) => pill([11.9 + x * 7.4, 11.2 + y * 7.4], [11.9 + x * 9.3, 11.2 + y * 9.3], 1.2)).join('')
const ball = (x, y, r, c, cls = 'wm-k') => [...solid(ell(x, y, r), c, cls), S(`M${f(x - r * 0.6)} ${f(y - r * 0.1)}A${f(r * 0.62)} ${f(r * 0.62)} 0 0 1 ${f(x - r * 0.05)} ${f(y - r * 0.62)}`, SN, f(r * 0.24), 0.75, 'wm-shine')]
export default function render() {
  return fin([GR,
    ...ground(12, 22.6, 6.6),
    ...solid(RING, C, 'wm-k', { rim: 0, dx: 0.3, dy: 0.65 }),
    S('M5.2 9.2A7 7 0 0 1 9.9 4.5', SN, 0.6, 0.75, 'wm-shine'),
    ...ball(11.9, 11.2, 3.3, DOT, 'wm-a'),
  ])
}
