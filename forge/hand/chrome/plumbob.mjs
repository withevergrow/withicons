// forge/hand/chrome/plumbob.mjs — a floating faceted crystal in polished chrome-and-gem: a tall slim double pyramid
// (the upper pyramid taller), turned a little so a centre ridge splits a lit lime facet on the left from a darker green
// facet on the right, a bright girdle where the halves meet, the lower facets falling into deep green. Painted in the
// style's voice: a dark outer edge, a light inner bevel rim, a white sheen up the lit edge, one specular glint, a soft
// cast shadow below (it floats) and a small twinkle beside it. Green by default through the chrome role variables'
// fallbacks (light lime, mid green, deep green), so palettes still recolour it. Original drawing, no game branding.
// Motion: the gem floats and flips (wm-k), the twinkle sparkles (wm-deco), shadow and highlights keep their classes.

// the roles this drawing uses, with green fallbacks (forge/palettes/plumbob.json "classic-green")
const G = {
  ink: '#06300F', c1: '#2FB33A', c2: '#B6F24A', c3: '#0B6B1E', c4: '#7EE05A',
  tint: '#E6FBD8', shadow: '#053A12', shine: '#FFFFFF', edge: '#F2FFE0',
}
const gc = r => `var(--with-chrome-${r}, ${G[r]})`
const stop = (o, r, op) => ['stop', op == null ? { offset: o, 'stop-color': gc(r) } : { offset: o, 'stop-color': gc(r), 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: `wg-chrome-plumbob-${n}`, x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const url = n => `url(#wg-chrome-plumbob-${n})`

// the crystal: apex, girdle left / right, the front ridge vertex on the girdle (turned a little left), the bottom point
const T = '12 1.25', GL = '6.75 12.75', GR = '17.25 12.75', V = '11 13.75', B = '12 21'

export default function render() {
  const defs = ['defs', {}, [
    // upper left, the lit facet: pale lime at the apex into a bright lime
    lin(0, 9, 2, 10, 13.5, [stop(0, 'tint'), stop(0.4, 'c2'), stop(1, 'c4')]),
    // upper right: mid green deepening to the girdle, with a sharp dark horizon just above it
    lin(1, 14, 2, 15, 13.5, [stop(0, 'c4'), stop(0.45, 'c1'), stop(0.72, 'c3'), stop(0.8, 'ink'), stop(0.86, 'c3'), stop(1, 'c1')]),
    // lower left: green under the girdle into deep green, a bounce of lime at the point
    lin(2, 9, 13, 11.5, 21, [stop(0, 'c1'), stop(0.65, 'c3'), stop(1, 'c4')]),
    // lower right, the shadow facet
    lin(3, 15, 13, 12.5, 21, [stop(0, 'c3'), stop(0.7, 'ink'), stop(1, 'c3')]),
  ]]
  return [
    defs,
    // soft cast shadow: the gem floats above it
    ['ellipse', { cx: 12, cy: 22.75, rx: 3.75, ry: 0.7, fill: gc('shadow'), 'fill-opacity': 0.22, class: 'wm-shadow' }],
    // the dark outer edge (the whole silhouette, a little proud of the facets)
    ['path', { d: `M${T}L${GR}L${B}L${GL}Z`, fill: gc('shadow'), stroke: gc('shadow'), 'stroke-width': 0.9, 'stroke-linejoin': 'round', class: 'wm-k' }],
    // the four facets
    ['path', { d: `M${T}L${V}L${GL}Z`, fill: url(0), class: 'wm-k' }],
    ['path', { d: `M${T}L${GR}L${V}Z`, fill: url(1), class: 'wm-k' }],
    ['path', { d: `M${GL}L${V}L${B}Z`, fill: url(2), class: 'wm-k' }],
    ['path', { d: `M${V}L${GR}L${B}Z`, fill: url(3), class: 'wm-k' }],
    // the light bevel rim just inside the edge
    ['path', { d: 'M12 2.5L16.15 12.75L12 19.75L7.85 12.75Z', stroke: gc('edge'), 'stroke-width': 0.3, 'stroke-opacity': 0.45, 'stroke-linejoin': 'round', class: 'wm-k' }],
    // the girdle catching the light, and the thin highlight up the centre ridge
    ['path', { d: `M${GL}L${V}L${GR}`, stroke: gc('c2'), 'stroke-width': 0.4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: `M${T}L${V}`, stroke: gc('edge'), 'stroke-width': 0.3, 'stroke-opacity': 0.75, 'stroke-linecap': 'round', class: 'wm-k' }],
    // white sheen up the lit edge
    ['path', { d: 'M11.6 2.9L7.7 11.55L8.4 11.45Z', fill: gc('shine'), 'fill-opacity': 0.9, class: 'wm-shine' }],
    // the specular glint
    ['path', { d: 'M10 6.75Q10.2 8.3 11.75 8.5Q10.2 8.7 10 10.25Q9.8 8.7 8.25 8.5Q9.8 8.3 10 6.75Z', fill: gc('shine'), class: 'wm-shine' }],
    // a small twinkle beside the gem
    ['path', { d: 'M19.5 3Q19.66 4.34 21 4.5Q19.66 4.66 19.5 6Q19.34 4.66 18 4.5Q19.34 4.34 19.5 3Z', fill: gc('c2'), stroke: gc('c3'), 'stroke-width': 0.25, 'stroke-linejoin': 'round', class: 'wm-deco' }],
  ]
}
