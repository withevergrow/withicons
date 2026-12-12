// forge/hand/rangoli/plumbob.mjs — a floating faceted crystal in the rangoli voice: a tall slim double pyramid seen slightly
// turned (taller upper pyramid), a lime-lit left facet and a deep green right facet split by the centre ridge, a cream
// girdle line where the halves meet, a white highlight edge, the style's soft depth lip and two gold sparkles. Vivid green
// by default; every tone is a role variable (c2 light, c1 mid, c3 deep, as the plumbob palettes set them).
import { sparkle } from '../../styles/_rangoli-motifs.mjs'

const V = (r, h) => `var(--with-rangoli-${r}, ${h})`
const HI = V('c2', '#B8F04A'), MID = V('c1', '#2DB443'), DEEP = V('c3', '#11743A')
const SHADOW = V('shadow', '#0A4A22'), SHINE = V('shine', '#FFFFFF'), EDGE = V('edge', '#F1FFD6'), ACC = V('accent', '#FFC21A')
const T = [12, 1.6], B = [12, 21.4], L = [6.4, 13.5], R = [17.6, 13.05], F = [10.85, 14.15]
const r2 = v => Math.round(v * 100) / 100
const P = ([x, y], dy = 0) => `${r2(x)} ${r2(y + dy)}`
const poly = (pts, dy = 0) => 'M' + pts.map(p => P(p, dy)).join('L') + 'Z'
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]

export default function render(icon) {
  const name = (icon && icon.name) || 'plumbob'
  const id = n => `wg-rangoli-${name}-${n}`, url = n => `url(#${id(n)})`
  return [
    ['defs', {}, [
      ['linearGradient', { id: id(0), x1: 7.5, y1: 4, x2: 11.5, y2: 14, gradientUnits: 'userSpaceOnUse' }, [st(0, SHINE), st(0.28, HI), st(1, HI)]],
      ['linearGradient', { id: id(1), x1: 12, y1: 2, x2: 16.5, y2: 14, gradientUnits: 'userSpaceOnUse' }, [st(0, MID), st(1, DEEP)]],
      ['linearGradient', { id: id(2), x1: 8, y1: 13.5, x2: 12, y2: 21, gradientUnits: 'userSpaceOnUse' }, [st(0, HI), st(0.55, MID), st(1, MID)]],
    ]],
    ['path', { d: poly([T, R, B, L], 0.6), fill: SHADOW, 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: poly([T, F, R]), fill: url(1), class: 'wm-k' }],
    ['path', { d: poly([F, B, R]), fill: DEEP, class: 'wm-k' }],
    ['path', { d: poly([L, B, F]), fill: url(2), class: 'wm-k' }],
    ['path', { d: poly([T, L, F]), fill: url(0), class: 'wm-k' }],
    // centre ridge and girdle
    ['path', { d: `M${P(T)}L${P(F)}L${P(B)}`, fill: 'none', stroke: EDGE, 'stroke-opacity': 0.55, 'stroke-width': 0.35, 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: `M${P(L)}L${P(F)}L${P(R)}`, fill: 'none', stroke: EDGE, 'stroke-width': 0.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', class: 'wm-k' }],
    // highlight edge down the lit facet
    ['path', { d: 'M11.35 3.6L7.75 12.1', fill: 'none', stroke: SHINE, 'stroke-opacity': 0.85, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: sparkle(18.9, 5.2, 2.1), fill: ACC, class: 'wm-deco' }],
    ['path', { d: sparkle(5.2, 19.4, 1.25), fill: ACC, class: 'wm-deco' }],
  ]
}
