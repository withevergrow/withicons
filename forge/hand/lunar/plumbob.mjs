// forge/hand/lunar/plumbob.mjs — a floating jade-green crystal: a tall slim double pyramid seen slightly turned, a lime-lit
// left facet and a deep green right facet split by a centre ridge, a girdle, set in a gold-foil rim with one foil glint.
import { C } from '../../styles/_lunar-core.mjs'

const r2 = v => Math.round(v * 100) / 100
const glint = (x, y, r) => {
  const w = r * 0.09
  return `M${r2(x)} ${r2(y - r)}Q${r2(x + w)} ${r2(y - w)} ${r2(x + r)} ${r2(y)}Q${r2(x + w)} ${r2(y + w)} ${r2(x)} ${r2(y + r)}` +
    `Q${r2(x - w)} ${r2(y + w)} ${r2(x - r)} ${r2(y)}Q${r2(x - w)} ${r2(y - w)} ${r2(x)} ${r2(y - r)}z`
}
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
// green by default, still role variables so every lunar palette recolours the gem
const LIME = 'var(--with-lunar-shine, #D8FF8A)', LEAF = 'var(--with-lunar-c3, #2EB84A)', DEEP = 'var(--with-lunar-ink, #0B4F22)'

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const T = [12, 1.5], B = [12, 22.5], L = [6.25, 13.75], M = [11.1, 14.6], R = [17.75, 13.6]
  const p = (...pts) => 'M' + pts.map(q => q.join(' ')).join('L') + 'Z'
  const gem = p(T, R, B, L)
  return [
    ['defs', {}, [
      ['linearGradient', { id: id(0), x1: 6.5, y1: 2, x2: 11, y2: 14, gradientUnits: 'userSpaceOnUse' }, [st(0, LIME), st(0.35, LIME), st(1, LEAF)]],
      ['linearGradient', { id: id(1), x1: 3.5, y1: 1.5, x2: 20.5, y2: 22.5, gradientUnits: 'userSpaceOnUse' },
        [st(0, C.accent), st(0.28, C.shine), st(0.5, C.accent), st(0.78, C.edge), st(1, C.accent)]],
      ['linearGradient', { id: id(2), x1: 0, y1: 14, x2: 0, y2: 22.5, gradientUnits: 'userSpaceOnUse' }, [st(0, LEAF), st(1, DEEP)]],
    ]],
    // body: the whole crystal in mid green, rimmed in gold foil
    ['path', { d: gem, fill: LEAF, stroke: url(1), 'stroke-width': 0.7, 'stroke-linejoin': 'round', class: 'wm-k' }],
    // upper left: the lit facet
    ['path', { d: p(T, M, L), fill: url(0), class: 'wm-k' }],
    // upper right: shaded facet
    ['path', { d: p(T, R, M), fill: DEEP, opacity: 0.45, class: 'wm-k' }],
    // lower left: mid, falling into shadow
    ['path', { d: p(L, M, B), fill: url(2), opacity: 0.55, class: 'wm-k' }],
    // lower right: the deepest facet
    ['path', { d: p(M, R, B), fill: DEEP, opacity: 0.75, class: 'wm-k' }],
    // ridge + girdle: fine gold foil lines
    ['path', { d: `M${T.join(' ')}L${M.join(' ')}L${B.join(' ')}M${L.join(' ')}L${M.join(' ')}L${R.join(' ')}`, fill: 'none', stroke: C.accent, 'stroke-width': 0.4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', opacity: 0.9, class: 'wm-k' }],
    // highlight edge down the lit side
    ['path', { d: 'M11.25 3.6L7.9 12.9', fill: 'none', stroke: LIME, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: glint(9.4, 6.4, 1.1), fill: C.shine, class: 'wm-shine' }],
    ['path', { d: glint(19.4, 5, 0.9) + glint(4.6, 19, 0.7), fill: C.accent, class: 'wm-deco' }],
  ]
}
