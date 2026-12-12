// skeuo / plumbob: a floating cut-glass gem, a tall slim double pyramid turned a little: a lime lit facet and a deep green
// shadow facet on each half split by a centre ridge, a girdle where the halves meet, a polished edge, a glint and a soft
// cast shadow. New icon. Roles (plumbob palettes): light facet c2, mid c1 / c4, shadow facet c3.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, castShadow, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)

// apex, girdle left / front / right, foot (the front girdle point sits left of centre: the gem is turned)
const T = [12, 1.6], GL = [6.4, 14.2], GF = [10.9, 15.1], GR = [17.6, 14.2], B = [12, 22.4]
const p = q => `${q[0]} ${q[1]}`
const tri = (a, b, c) => `M${p(a)}L${p(b)}L${p(c)}Z`
const SIL = `M${p(T)}L${p(GR)}L${p(B)}L${p(GL)}Z`
const P = (d, fill, op, cls = 'wm-k', extra = {}) => ['path', op == null ? { d, fill, ...extra, class: cls } : { d, fill, 'fill-opacity': op, ...extra, class: cls }]
const S = (d, stroke, w, op, cls = 'wm-k') => ['path', { d, fill: 'none', stroke, 'stroke-width': w, 'stroke-opacity': op, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }]

export default function render() {
  const out = new Out()
  out.cls = 'wm-shadow'
  const sil = shape(SIL)
  castShadow(out, sil, sil, 0.9)
  const shine = v('shine', '#FFFFFF'), shadow = v('shadow', '#15110D')
  const n = out.nodes
  // the four facets: lit upper-left lime, upper-right mid green, lower-left mid green, lower-right deep green
  n.push(P(tri(T, GL, GF), v('c2', '#9BE84A')))
  n.push(P(tri(T, GF, GR), v('c1', '#2FB33A')))
  n.push(P(tri(GL, GF, B), v('c4', '#4CC23E')))
  n.push(P(tri(GF, GR, B), v('c3', '#0E6B22')))
  // inner facet play: a slim bright sliver down the lit face, a deeper wedge on the shadow face
  n.push(P(tri(T, [8.6, 12.6], [10.2, 13.4]), shine, 0.42))
  n.push(P(tri([12.6, 4.2], [16.4, 13.4], [14.2, 13.9]), shadow, 0.14))
  n.push(P(tri([11.4, 15.6], [13.6, 18.2], B), shine, 0.16))
  n.push(P(tri([15.4, 15.2], [17.6, 14.2], B), shadow, 0.2))
  // centre ridge and girdle: a lit line on a fine dark line
  n.push(S(`M${p(T)}L${p(GF)}L${p(B)}`, shadow, 0.42, 0.3))
  n.push(S(`M${p(GL)}L${p(GF)}L${p(GR)}`, shadow, 0.5, 0.32))
  n.push(S(`M${p(GL)}L${p(GF)}`, shine, 0.34, 0.75))
  n.push(S(`M11.95 2.6L11 14.3`, shine, 0.34, 0.65))
  // the polished outline
  n.push(['path', { d: SIL, fill: 'none', stroke: v('edge', 'currentColor'), 'stroke-width': 0.36, 'stroke-opacity': 0.42, 'stroke-linejoin': 'round', class: 'wm-k' }])
  // the lit left edge and a glint near the top
  n.push(S('M11.6 2.5L7.1 13.6', shine, 0.55, 0.85, 'wm-shine'))
  n.push(S('M7.3 15.2L10.6 20.4', shine, 0.4, 0.45, 'wm-shine'))
  n.push(P('M19.6 3L20.05 4.35L21.4 4.8L20.05 5.25L19.6 6.6L19.15 5.25L17.8 4.8L19.15 4.35Z', v('c2', '#9BE84A'), null, 'wm-deco', { stroke: v('edge', 'currentColor'), 'stroke-width': 0.3, 'stroke-opacity': 0.5, 'stroke-linejoin': 'round' }))
  return out.nodes
}
