// forge/hand/brutal/bluetooth-off.mjs — the bluetooth rune as brutal's fat ink tube with a yellow core (the bluetooth
// recipe), struck by one plain ink slash that takes the place of the rune's own down-stroke, with a paper moat so the
// slash clears the rune pieces. Replaces the generated drawing, where slash and rune ran together into a jumble.
// Roles: rune core c1, outline + shadow + slash ink. Motion: rune wm-k, slash + moat wm-s (the spec pulses parts.S).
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

const RUNE = 'M7.5 16.75L16.5 8.75L12 4.25L12 19.75L16.5 15.25L14.5 13.25'
const TW = 3.4, CW = 1.8
const SLASH = 'M3.5 3.5L20.5 20.5'
export default function render() {
  return [
    ...build([{ d: RUNE, w: TW, core: C1, cw: CW }]),
    ['path', { d: mv(SLASH, S, S), fill: 'none', stroke: PAPER, 'stroke-width': f(W + 2.4), ...LJ, class: 'wm-s' }],
    ['path', { d: mv(SLASH, S, S), fill: 'none', stroke: INK, 'stroke-width': W, ...LJ, class: 'wm-s' }],
  ]
}
