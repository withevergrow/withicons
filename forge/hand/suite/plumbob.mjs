// forge/hand/suite/plumbob.mjs — a tall faceted green crystal (upper point taller) seen slightly turned: lime lit left facets,
// deep green right facets split by a centre ridge and a girdle, a thin highlight edge, the suite lip and sheen, one twinkle.
const NAME = 'plumbob'
const g = (role, hex) => `var(--with-suite-${role}, ${hex})`
const id = n => `wg-suite-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const st = (offset, c, op) => ['stop', op == null ? { offset, 'stop-color': c } : { offset, 'stop-color': c, 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]

const LIME = g('c2', '#B6F24A'), MID = g('c1', '#2FB33A'), LEAF = g('c4', '#7EE05A'), DEEP = g('c3', '#0B6B1E')
const SHADOW = g('shadow', '#053A12'), SHINE = g('shine', '#E8FFB0'), EDGE = g('edge', '#FFFFFF')

// apex T, girdle L / F (front, turned left of centre) / R, bottom point B
const T = '12 1.5', L = '6.5 13', F = '10.75 14', R = '17.5 13', B = '12 22.5'
const gem = dy => `M12 ${1.5 + dy}L17.5 ${13 + dy}L12 ${22.5 + dy}L6.5 ${13 + dy}Z`

export default function render() {
  return [
    ['defs', {}, [
      lin(0, 0, -40, 0, 80, [st(0, DEEP), st(1, SHADOW)]),
      lin(1, 6.5, 1.5, 17.5, 22.5, [st(0, SHINE, 0.35), st(0.5, SHINE, 0), st(0.5, SHADOW, 0), st(1, SHADOW, 0.22)]),
    ]],
    ['path', { d: gem(0.6), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: gem(0), fill: MID, class: 'wm-k' }],
    // four facets: lit upper left, mid upper right, light lower left, deep lower right
    ['path', { d: `M${T}L${L}L${F}Z`, fill: LIME, class: 'wm-k' }],
    ['path', { d: `M${T}L${F}L${R}Z`, fill: MID, class: 'wm-k' }],
    ['path', { d: `M${L}L${F}L${B}Z`, fill: LEAF, class: 'wm-k' }],
    ['path', { d: `M${F}L${R}L${B}Z`, fill: DEEP, class: 'wm-k' }],
    ['path', { d: gem(0), fill: url(1), class: 'wm-k' }],
    // girdle and ridge, then the highlight edge down the lit side
    ['path', { d: `M${L}L${F}L${R}`, stroke: EDGE, 'stroke-width': 0.5, 'stroke-opacity': 0.55, 'stroke-linejoin': 'round', fill: 'none', class: 'wm-k' }],
    ['path', { d: `M${T}L${F}`, stroke: SHINE, 'stroke-width': 0.45, 'stroke-opacity': 0.7, fill: 'none', class: 'wm-shine' }],
    ['path', { d: 'M11.5 3.4L7.7 12.3', stroke: EDGE, 'stroke-width': 0.7, 'stroke-linecap': 'round', 'stroke-opacity': 0.85, fill: 'none', class: 'wm-shine' }],
    // twinkle
    ['path', { d: 'M19.5 2.6C19.7 3.9 20.1 4.3 21.4 4.5C20.1 4.7 19.7 5.1 19.5 6.4C19.3 5.1 18.9 4.7 17.6 4.5C18.9 4.3 19.3 3.9 19.5 2.6Z', fill: LEAF, class: 'wm-deco' }],
  ]
}
