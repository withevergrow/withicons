// forge/hand/brutal/clover.mjs — a four-leaf clover in brutal: four green heart leaves on the diagonals meeting at the
// centre, on a short curved ink stem; every shape ringed in ink with one hard ink shadow, all one green. Replaces the
// generated drawing, whose four colours and cross seam read as a puzzle or a flower. Roles: leaves c4, stem + outline +
// shadow ink. Motion: whole clover wm-k (the spec sways it about 12 11.5).
import { K as K0 } from '../../styles/_brutal-core.mjs'
// thinner ink and a shorter hard shadow than the generated recipe, so the colour fields stay readable
const K = { ...K0, W: 1.4, SHIFT: -0.45, OFF: 0.9, BOFF: 0.7, TUBE: 3.6, CORE: 1.8 }

const INK = 'var(--with-brutal-ink, #16130F)', PAPER = 'var(--with-brutal-shine, #FFFDF5)'
const pal = (k, hex) => `var(--with-brutal-${k}, ${hex})`
const C1 = pal('c1', '#FFD23F'), C2 = pal('c2', '#FF6BA8'), C3 = pal('c3', '#4D7CFE'), C4 = pal('c4', '#3DDC97'), ACC = pal('accent', '#FF8A3D')
const W = K.W, S = K.SHIFT, SO = K.SHIFT + K.OFF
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

// a heart leaf with its point at the origin, lobes up (-y), then turned by a and placed at the centre
const HEART = [[0, -0.5], 'C', [-1.4, -1.9], [-4.3, -3], [-4.3, -5.5], 'C', [-4.3, -7.2], [-3, -8.2], [-1.8, -8.2], 'C', [-0.9, -8.2], [-0.3, -7.7], [0, -7],
  'C', [0.3, -7.7], [0.9, -8.2], [1.8, -8.2], 'C', [3, -8.2], [4.3, -7.2], [4.3, -5.5], 'C', [4.3, -3], [1.4, -1.9], [0, -0.5]]
const C = [11.6, 10.4]
function heart(deg) {
  const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a)
  const at = ([x, y]) => `${f(C[0] + x * c - y * s)} ${f(C[1] + x * s + y * c)}`
  return 'M' + HEART.map(p => typeof p === 'string' ? p : at(p) + ' ').join('').replace(/ ([LC])/g, '$1').trim() + 'Z'
}
const SHAPES = [
  { d: 'M12.6 12.2C13.6 15.6 15.4 18.4 18 20.6', w: W },
  ...[-45, 45, 135, 225].map(d => ({ d: heart(d), fill: C4 })),
]
export default function render() {
  return build(SHAPES)
}
