// forge/hand/brutal/citrus.mjs — a citrus half face-on in brutal: an orange rind ring round a pale pith with six yellow
// segments fanned from the centre, ringed in ink with one hard ink shadow. Replaces the generated drawing, a half-moon
// with tiny segments that read as a watermelon slice or a bowl. Roles: rind accent, pith shine, segments c1, outline +
// shadow ink. Motion: whole slice wm-k (the spec rocks it about 12 17).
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

const C = [12, 12], RO = 9.4, RP = 6.6, RS = 5.8, G = 0.55
// one segment: two edges offset G from the spokes, closed by an arc at RS
function seg(i) {
  const t = (i * 60 - 90) * Math.PI / 180, half = Math.PI / 6
  const al = half - Math.asin(G / RS), apex = G / Math.sin(half)
  const pt = (a, r) => [C[0] + Math.cos(a) * r, C[1] + Math.sin(a) * r]
  const A = pt(t, apex), P0 = pt(t - al, RS), P1 = pt(t + al, RS)
  const k = 4 / 3 * Math.tan(al / 2) * RS
  const c0 = [P0[0] - Math.sin(t - al) * k, P0[1] + Math.cos(t - al) * k], c1 = [P1[0] + Math.sin(t + al) * k, P1[1] - Math.cos(t + al) * k]
  const q = p => `${f(p[0])} ${f(p[1])}`
  return `M${q(A)}L${q(P0)}C${q(c0)} ${q(c1)} ${q(P1)}Z`
}
const SHAPES = [
  { c: [C[0], C[1], RO], fill: ACC },
  { c: [C[0], C[1], RP], fill: pal('shine', '#FFFDF5'), bare: true, ns: true },
  ...[0, 1, 2, 3, 4, 5].map(i => ({ d: seg(i), fill: C1, bare: true, sw: 0.5, ns: true })),
]
export default function render() {
  return build(SHAPES)
}
