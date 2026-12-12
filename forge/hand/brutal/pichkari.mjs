// forge/hand/brutal/pichkari.mjs — a Holi pichkari in brutal: a chunky pink water pistol with a blue colour tank on top,
// a slanted grip, an orange pump under the barrel and a yellow spray tip, firing three blue colour drops; every shape
// ringed in ink with one hard ink shadow and the paper keyline so the outline holds on dark pages. Replaces the generated
// drawing, a fussy syringe whose tip and outline were lost on dark. Roles: body c2, tank c3, pump accent, tip c1,
// drops c3, outline + shadow ink. Motion: gun wm-k, drops wm-s (the spec flickers parts.S about 19.5 7.5).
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

const GRIP = 'M3.9 12L9.5 12L8.5 19.4C8.4 20.3 7.8 20.9 6.9 20.9L4.8 20.9C3.8 20.9 3.1 20.1 3.3 19.2Z'
const SHAPES = [
  { d: rr(4.5, 2.5, 11.5, 8, 2), fill: C3 },
  { d: GRIP, fill: ACC },
  { d: rr(13.5, 8.5, 18.5, 12, 1.2), fill: C1 },
  { d: rr(2, 6.75, 15, 13.75, 2.5), fill: C2 },
  { d: 'M20.6 7.6L21.7 6.5M21.1 10.25L22.2 10.25M20.6 12.9L21.7 14', w: 1.8, cls: 'wm-s', flat: true },
]
export default function render() {
  return build(SHAPES)
}
