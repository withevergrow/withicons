// forge/hand/coquette/plumbob.mjs — a vivid green floating crystal in coquette satin: a tall slim double pyramid (taller upper point) seen slightly turned, lime lit left facets, a deep green right facet, a fine ridge and girdle, a satin sheen edge and one gold twinkle.
const v = (r, h) => `var(--with-coquette-${r}, ${h})`
const INK = v('ink', '#0E4A1E'), MID = v('c1', '#2FB33A'), LIME = v('c2', '#B6F24A'), DEEP = v('c3', '#0B6B1E')
const SOFT = v('c4', '#7EE05A'), TINT = v('tint', '#E6FBD8'), SH = v('shine', '#FFFFFF'), SD = v('shadow', '#053A12'), GOLD = v('accent', '#D9A45B')
// T top, L left girdle, F front girdle (turned right of centre), R right girdle, B bottom
const T = '12 1.4', L = '6.2 13.2', F = '13.1 14.3', R = '17.8 13', B = '12 22.6'
const tri = (a, b, c) => `M${a}L${b}L${c}Z`
export default function render() {
  return [
    ['path', { d: 'M12.3 2.2L18.1 13.8L12.3 23.3L6.5 14Z', fill: SD, 'fill-opacity': 0.2, class: 'wm-shadow' }],
    ['path', { d: tri(T, F, R), fill: MID, class: 'wm-k' }],
    ['path', { d: tri(T, L, F), fill: LIME, class: 'wm-k' }],
    ['path', { d: tri(L, B, F), fill: SOFT, class: 'wm-k' }],
    ['path', { d: tri(F, B, R), fill: DEEP, class: 'wm-k' }],
    ['path', { d: 'M12 3.6L7.8 12.6L10.2 13.1Z', fill: TINT, 'fill-opacity': 0.6, class: 'wm-k' }],
    ['path', { d: 'M14.2 6.4L16.4 12.6L13.6 13.4Z', fill: LIME, 'fill-opacity': 0.35, class: 'wm-k' }],
    ['path', { d: 'M13.1 15.6L12.2 21L16.6 14Z', fill: INK, 'fill-opacity': 0.22, class: 'wm-k' }],
    ['path', { d: `M${T}L${F}L${B}M${L}L${F}L${R}`, stroke: INK, 'stroke-width': 0.5, 'stroke-opacity': 0.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: `M${T}L${R}L${B}L${L}Z`, stroke: INK, 'stroke-width': 0.75, 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: 'M11.2 3.9L7.5 11.9', stroke: SH, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.95, class: 'wm-shine' }],
    ['path', { d: 'M7.8 14.6L10.4 19.2', stroke: SH, 'stroke-width': 0.6, 'stroke-linecap': 'round', 'stroke-opacity': 0.7, class: 'wm-shine' }],
    ['path', { d: 'M19.6 2.6L20.1 4.4L21.9 4.9L20.1 5.4L19.6 7.2L19.1 5.4L17.3 4.9L19.1 4.4Z', fill: GOLD, class: 'wm-deco' }],
  ]
}
