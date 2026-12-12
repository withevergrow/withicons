// forge/hand/brutal/peacock-feather.mjs — a peacock feather in brutal: a long green vane on the diagonal with barbed
// fringe near the quill, a big yellow-and-blue eye near the tip, an ink shaft running up the middle and a bare ink quill
// down-left; every shape ringed in ink with one hard ink shadow. Replaces the generated drawing, a black blob with a pink
// dot that read as a snail or an ear. Roles: vane c4, eye ring c1, eye c3, outline + shadow ink.
// Motion: feather wm-k, eye wm-a (the spec twinkles parts.A about 16.5 7.5).
import { K } from '../../styles/_brutal-core.mjs'

const INK = 'var(--with-brutal-ink, #16130F)', PAPER = 'var(--with-brutal-shine, #FFFDF5)'
const pal = (k, hex) => `var(--with-brutal-${k}, ${hex})`
const C1 = pal('c1', '#FFD23F'), C2 = pal('c2', '#FF6BA8'), C3 = pal('c3', '#4D7CFE'), C4 = pal('c4', '#3DDC97'), ACC = pal('accent', '#FF8A3D')
// lighter pen + shorter shadow than the house 2.2 / 1.25 so the colour fills are not swallowed by ink
const W = 1.6, S = -0.5, SO = 0.45
const f = n => +(+n).toFixed(2)
const LJ = { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }
// shift an absolute M/L/C/Q path by (dx, dy)
const mv = (d, dx, dy) => d.replace(/([MLCQ])([^MLCQZ]*)/g, (m, c, a) => c + a.trim().split(/[\s,]+/).map((v, i) => f(+v + (i % 2 ? dy : dx))).join(' '))
// rounded rectangle as an absolute path
function rr(x0, y0, x1, y1, r) {
  const k = r * 0.45
  return `M${x0 + r} ${y0}L${x1 - r} ${y0}C${x1 - k} ${y0} ${x1} ${y0 + k} ${x1} ${y0 + r}L${x1} ${y1 - r}C${x1} ${y1 - k} ${x1 - k} ${y1} ${x1 - r} ${y1}` +
    `L${x0 + r} ${y1}C${x0 + k} ${y1} ${x0} ${y1 - k} ${x0} ${y1 - r}L${x0} ${y0 + r}C${x0} ${y0 + k} ${x0 + k} ${y0} ${x0 + r} ${y0}Z`
}
// one shape {d | c:[cx,cy,r]} drawn at offset (dx, dy) with attributes o
function put(s, dx, dy, o) {
  const a = { ...o, ...LJ }
  if (s.c) return ['circle', { cx: f(s.c[0] + dx), cy: f(s.c[1] + dy), r: s.c[2], ...a }]
  return ['path', { d: mv(s.d, dx, dy), ...a }]
}
// shapes: {fill} = flat colour ringed in ink; {w} = ink line; {w, core, cw} = fat ink tube with a colour core;
// ns = detail drawn on the body only (no halo, no shadow); flat = halo but no shadow; bare = colour without an ink ring
function build(shapes) {
  const cast = shapes.filter(s => !s.ns)
  const wOf = s => s.w || W
  const halo = cast.flatMap(s => [S, SO].map(o => put(s, o, o, { fill: s.fill ? PAPER : 'none', stroke: PAPER, 'stroke-width': f(wOf(s) + 1.8), class: 'wm-shadow' })))
  const shadow = cast.filter(s => !s.flat).map(s => put(s, SO, SO, { fill: s.fill ? INK : 'none', stroke: INK, 'stroke-width': wOf(s), class: 'wm-shadow' }))
  const body = shapes.flatMap(s => {
    const cls = s.cls || 'wm-k'
    if (s.bare) return [put(s, S, S, s.sw ? { fill: s.fill, stroke: s.fill, 'stroke-width': s.sw, class: cls } : { fill: s.fill, class: cls })]
    const out = [put(s, S, S, { fill: s.fill || 'none', stroke: INK, 'stroke-width': wOf(s), class: cls })]
    if (s.core) out.push(put(s, S, S, { fill: 'none', stroke: s.core, 'stroke-width': s.cw, class: cls }))
    return out
  })
  return [...halo, ...shadow, ...body]
}

// the vane from base B to tip T; profile = [share of length, half-width] up one side, mirrored down the other
const PROFILE = [[0.04, 1.3], [0.12, 2.6], [0.22, 3.6], [0.32, 4.3], [0.43, 4.8], [0.54, 5.1], [0.65, 5.2], [0.75, 4.9], [0.84, 4.2], [0.91, 3.2], [0.97, 1.8]]
function vane(B, T) {
  const L = Math.hypot(T[0] - B[0], T[1] - B[1]), u = [(T[0] - B[0]) / L, (T[1] - B[1]) / L], n = [-u[1], u[0]]
  const P = (a, v) => `${f(B[0] + u[0] * a * L + n[0] * v)} ${f(B[1] + u[1] * a * L + n[1] * v)}`
  const side = PROFILE.map(([a, v]) => `L${P(a, v)}`)
  const back = [...PROFILE].reverse().map(([a, v]) => `L${P(a, -v)}`)
  return `M${P(0, 0)}${side.join('')}L${P(1, 0)}${back.join('')}Z`
}
const B = [7.6, 16.4], T = [20.6, 3.4]
const E = [15.7, 8.3]
const SHAPES = [
  { d: 'M3.2 20.8L8.8 15.2', w: W },
  { d: vane(B, T), fill: C4 },
  { d: `M${B[0] + 1} ${B[1] - 1}L${E[0] - 2.4} ${E[1] + 2.4}`, w: 1.6, ns: true },
  { c: [E[0], E[1], 3.5], fill: C1, cls: 'wm-a', ns: true },
  { c: [E[0], E[1], 1.7], fill: C3, cls: 'wm-a', ns: true, bare: true },
]
export default function render() {
  return build(SHAPES)
}
