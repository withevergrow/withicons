// forge/hand/brutal/toran.mjs — a toran in brutal: an orange bar across the doorway with three broad green mango leaves
// hanging from it, a long one in the middle and a shorter one swung out either side like a garland; every shape ringed in
// ink with one hard ink shadow. Replaces the generated drawing, whose black slabs never read as leaves. Roles: bar
// accent, leaves c4, outline + shadow ink. Motion: bar wm-k, leaves wm-a (the spec sways parts.A about 12 4).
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

// a mango leaf hanging from its stalk at (x, top), length L, half-width hw, swung out by deg
function leaf(x, top, L, hw, deg) {
  const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a)
  const at = (u, v) => `${f(x + u * c + v * s)} ${f(top - u * s + v * c)}`
  return `M${at(-0.6, 0)}C${at(-hw * 1.2, L * 0.12)} ${at(-hw * 1.1, L * 0.58)} ${at(0, L)}` +
    `C${at(hw * 1.1, L * 0.58)} ${at(hw * 1.2, L * 0.12)} ${at(0.6, 0)}Z`
}
const SHAPES = [
  { d: leaf(5.6, 6, 12.5, 2.9, -14), fill: C4, cls: 'wm-a' },
  { d: leaf(18.4, 6, 12.5, 2.9, 14), fill: C4, cls: 'wm-a' },
  { d: leaf(12, 6, 15.5, 2.9, 0), fill: C4, cls: 'wm-a' },
  { d: rr(2.25, 2.5, 21.5, 6.75, 2.1), fill: ACC },
]
export default function render() {
  return build(SHAPES)
}
