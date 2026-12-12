// forge/hand/brutal/jalebi.mjs — a jalebi in brutal: an even-weight coil of fat ink tube with an orange core, close to
// two turns, with a glossy syrup glint on the outer turn and one hard ink shadow. Replaces the generated drawing, whose
// uneven spiral read as a snail shell. Roles: coil core accent, glaze shine, outline + shadow ink.
// Motion: coil wm-k, glaze wm-shine (the spec breathes it about 12 12).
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

// an Archimedean coil r = R0 + B * turns, sampled and smoothed into cubics (Catmull-Rom)
const C = [11.9, 12], R0 = 0.8, B = 4.4, TURNS = 1.25, STEP = 30
function coil(t0, t1) {
  const pts = []
  for (let d = t0; d <= t1 + 1e-6; d += STEP) {
    const a = (d - 90) * Math.PI / 180, r = R0 + B * Math.min(d, TURNS * 360) / 360
    pts.push([C[0] + Math.cos(a) * r, C[1] + Math.sin(a) * r])
  }
  const q = p => `${f(p[0])} ${f(p[1])}`
  let d = `M${q(pts[0])}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)]
    d += `C${q([p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6])} ${q([p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6])} ${q(p2)}`
  }
  return d
}
// the spiral winds out, then its outer turn closes into a full ring (no snail tail)
const COIL = coil(0, TURNS * 360 + 360)
const GLAZE = coil(TURNS * 360 + 190, TURNS * 360 + 260)
const SHAPES = [
  { d: COIL, w: 4, core: ACC, cw: 2 },
  { d: GLAZE, w: 1, ns: true },
]
export default function render() {
  const out = build(SHAPES)
  // the glaze is a paper glint, not ink
  const g = out[out.length - 1]
  g[1] = { ...g[1], stroke: PAPER, class: 'wm-shine' }
  return out
}
