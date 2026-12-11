// forge/hand/valentine/plumbob.mjs — a floating faceted crystal in valentine's sugar-glass voice: a tall slim double pyramid turned a little, lime lit facet left of the ridge, deep green facet right, a cream girdle, a white glint edge, a plum outline and the die-cut cream rim; vivid green by default, every tone a role variable.
import { C, heartD } from '../../styles/_valentine-core.mjs'

const r2 = v => Math.round(v * 100) / 100
const LJ = { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }
// the cream die-cut rim behind a shape, an ink-outlined fill, a round ink-cased tube
const rim = (d, cls = 'wm-k', w = 1.82) => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': r2(w), ...LJ, class: cls }]
const ink = (d, fill, cls = 'wm-k', w = 0.72) => ['path', { d, fill, stroke: C.ink, 'stroke-width': w, ...LJ, class: cls }]
const tubeRim = (d, w, cls = 'wm-k') => rim(d, cls, w + 1.82)
const tube = (d, w, color, cls = 'wm-k') => [
  ['path', { d, fill: 'none', stroke: C.ink, 'stroke-width': r2(w + 0.72), ...LJ, class: cls }],
  ['path', { d, fill: 'none', stroke: color, 'stroke-width': r2(w - 0.72), ...LJ, class: cls }],
]
const line = (d, color, w, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: color, 'stroke-width': w, ...LJ, class: cls }]
const shine = (d, cls = 'wm-shine') => ['path', { d, fill: 'none', stroke: C.shine, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: cls }]
const dot = (cx, cy, r = 0.4, cls = 'wm-shine') => ['circle', { cx, cy, r, fill: C.shine, 'fill-opacity': 0.9, class: cls }]
const shade = (d, o = 0.5, cls = 'wm-shadow') => ['path', { d, fill: C.shadow, 'fill-opacity': o, class: cls }]
const heart = (x, y, r) => ['path', { d: heartD(x, y, r), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }]
const lin = (id, x1, y1, x2, y2, a = C.c1, b = C.c2) => ['linearGradient', { id, x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, [
  ['stop', { offset: 0, 'stop-color': a }], ['stop', { offset: 0.4, 'stop-color': a }], ['stop', { offset: 1, 'stop-color': b }]]]

const GR = {
  hi: 'var(--with-valentine-tint, #C6F45E)',   // lit lime facet
  mid: 'var(--with-valentine-accent, #2FBF4F)', // mid green
  deep: 'var(--with-valentine-accent, #138A3A)', // deep facet (palettes: the same role, darkened by the ink veil)
}
const T = [12, 1.5], B = [12, 22.5], L = [6.75, 13.25], R = [17.25, 13.25], F = [10.9, 14.1]
const P = ([x, y]) => `${x} ${y}`
const poly = (...pts) => 'M' + pts.map(P).join('L') + 'Z'
const st = (o, c, op = 1) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': op }]
const id = n => `wg-valentine-plumbob-${n}`, url = n => `url(#${id(n)})`

export default function render() {
  const ALL = poly(T, R, B, L)
  return [
    ['defs', {}, [
      ['linearGradient', { id: id(0), x1: 8, y1: 4, x2: 11.5, y2: 14, gradientUnits: 'userSpaceOnUse' }, [st(0, C.shine, 0.5), st(0.35, GR.hi), st(1, GR.hi)]],
      ['linearGradient', { id: id(1), x1: 12, y1: 2, x2: 17, y2: 13, gradientUnits: 'userSpaceOnUse' }, [st(0, GR.mid), st(1, GR.mid)]],
      ['linearGradient', { id: id(2), x1: 9, y1: 13, x2: 12, y2: 22, gradientUnits: 'userSpaceOnUse' }, [st(0, C.ink, 0), st(1, C.ink, 0.22)]],
    ]],
    rim(ALL),
    heart(19.5, 4.25, 1.4),
    heart(4.25, 19, 1.05),
    ['path', { d: ALL, fill: GR.mid, class: 'wm-k' }],
    ['path', { d: poly(T, L, F), fill: url(0), class: 'wm-k' }],
    ['path', { d: poly(T, F, R), fill: url(1), class: 'wm-k' }],
    ['path', { d: poly(L, B, F), fill: GR.mid, class: 'wm-k' }],
    ['path', { d: poly(L, B, F), fill: url(2), class: 'wm-shadow' }],
    ['path', { d: poly(F, B, R), fill: GR.deep, class: 'wm-k' }],
    ['path', { d: poly(F, B, R), fill: C.ink, 'fill-opacity': 0.18, class: 'wm-shadow' }],
    ['path', { d: poly(T, F, R), fill: C.ink, 'fill-opacity': 0.08, class: 'wm-shadow' }],
    // ridge + girdle facet edges
    line(`M${P(T)}L${P(F)}L${P(B)}`, C.ink, 0.45),
    line(`M${P(L)}L${P(F)}L${P(R)}`, C.c4, 0.7),
    ink(ALL, 'none'),
    // glint along the lit edge and a sparkle dot
    shine('M11.3 3.9L7.9 11.6'),
    dot(10.1, 15.9, 0.45),
  ]
}
