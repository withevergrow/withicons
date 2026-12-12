// forge/hand/brutal/drumstick.mjs — a chicken drumstick in brutal: a plump orange teardrop of meat up-right on a cream
// bone shaft that ends in a clean two-lobed knuckle down-left, every shape ringed in ink with one hard ink shadow.
// Replaces the generated drawing, whose bone end was two lumpy blobs and whose meat read as a leaf or a spoon.
// Roles: meat accent, bone shine, outline + shadow ink. Motion: whole drumstick wm-k (the spec rocks it about 6 18).
import { K } from '../../styles/_brutal-core.mjs'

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

// the bone in its own frame (x along the shaft from inside the meat to the knuckle, y across), placed on the diagonal
const O = [10.2, 13.8], U = [-Math.SQRT1_2, Math.SQRT1_2], N = [-Math.SQRT1_2, -Math.SQRT1_2]
const BONE = [[0, -1.6], 'L', [4.4, -1.6], 'C', [3.9, -3.1], [5.1, -4], [6.2, -3.8], 'C', [7.7, -3.6], [8.3, -2.1], [7.6, -0.9],
  'C', [7.45, -0.45], [7.35, -0.2], [7.3, 0], 'C', [7.35, 0.2], [7.45, 0.45], [7.6, 0.9], 'C', [8.3, 2.1], [7.7, 3.6], [6.2, 3.8],
  'C', [5.1, 4], [3.9, 3.1], [4.4, 1.6], 'L', [0, 1.6]]
const at = ([x, y]) => `${f(O[0] + U[0] * x + N[0] * y)} ${f(O[1] + U[1] * x + N[1] * y)}`
const bone = 'M' + BONE.map(p => typeof p === 'string' ? p : at(p) + ' ').join('').replace(/ ([LC])/g, '$1').trim() + 'Z'
const MEAT = 'M9.2 15.6C7.4 12.2 8 7.6 10.4 5.2C12.8 2.8 17.4 2.4 19.7 4.8C22 7.2 21.4 11.5 18.7 13.7C16.4 15.6 12.4 16.6 9.2 15.6Z'
const SHAPES = [
  { d: bone, fill: pal('shine', '#FFFDF5') },
  { d: MEAT, fill: ACC },
  { d: 'M12.6 6.6C13.9 5.6 15.7 5.4 17 6', w: 1.6, ns: true },
]
export default function render() {
  return build(SHAPES)
}
