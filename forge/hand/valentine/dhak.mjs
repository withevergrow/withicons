// forge/hand/valentine/dhak.mjs — the big Durga Puja dhak seen three-quarter: a red-pink barrel with cream rope lacing in
// a clear zig-zag, its pink skin facing out on the left and a plume of cream kash feathers on top (plate A); the generated one was mush.
import { C, heartD } from '../../styles/_valentine-core.mjs'

const LJ = { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }
const rim = (d, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, ...LJ, class: cls }]
const ink = (d, fill, cls = 'wm-k', w = 0.72) => ['path', { d, fill, stroke: C.ink, 'stroke-width': w, ...LJ, class: cls }]
// a round tube: cream halo, ink outline, coloured core (w = visible width)
const tubeRim = (d, w, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': w + 1.82, ...LJ, class: cls }]
const tube = (d, w, color, cls = 'wm-k') => [
  ['path', { d, fill: 'none', stroke: C.ink, 'stroke-width': w + 0.72, ...LJ, class: cls }],
  ['path', { d, fill: 'none', stroke: color, 'stroke-width': w - 0.72, ...LJ, class: cls }],
]
const shine = (d, cls = 'wm-shine') => ['path', { d, fill: 'none', stroke: C.shine, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: cls }]
const shade = (d, cls = 'wm-shadow') => ['path', { d, fill: 'none', stroke: C.shadow, 'stroke-width': 0.9, 'stroke-linecap': 'round', 'stroke-opacity': 0.5, class: cls }]
const heart = (x, y, r) => ['path', { d: heartD(x, y, r), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }]
const lin = (id, x1, y1, x2, y2, a = C.c1, b = C.c2) => ['linearGradient', { id, x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, [
  ['stop', { offset: 0, 'stop-color': a }], ['stop', { offset: 0.4, 'stop-color': a }], ['stop', { offset: 1, 'stop-color': b }]]]
const f = v => Math.round(v * 100) / 100
const G = 'url(#wg-valentine-dhak-0)'
const BODY = 'M5.75 10H17.5C20.4 12 20.4 19 17.5 21H5.75Z'
const FACE = 'M5.75 10A2.5 5.5 0 1 0 5.75 21A2.5 5.5 0 1 0 5.75 10Z'
const SKIN = 'M5.75 11.3A1.8 4.2 0 1 0 5.75 19.7A1.8 4.2 0 1 0 5.75 11.3Z'
const HOOPS = 'M9 10.1C9.6 13.3 9.6 17.7 9 20.9M16.6 10.1C17.2 13.3 17.2 17.7 16.6 20.9'
const ROPE = 'M9.3 10.9L11.1 20.1L12.9 10.9L14.7 20.1L16.5 10.9'
// kash feathers: slim pointed plumes fanning up from (14.5, 10)
function plume(t, L, w) {
  const a = t * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a), nx = -uy, ny = ux, bx = 14.5, by = 9.6
  const tx = bx + ux * L, ty = by + uy * L, mx = bx + ux * L * 0.55, my = by + uy * L * 0.55
  const P = (x, y) => `${f(x)} ${f(y)}`
  return `M${P(bx, by)}Q${P(mx + nx * w * 2, my + ny * w * 2)} ${P(tx, ty)}Q${P(mx - nx * w * 2, my - ny * w * 2)} ${P(bx, by)}Z`
}
const PLUME = [plume(-122, 7, 0.95), plume(-90, 7.6, 1), plume(-58, 7, 0.95)].join(' ')
const STEMS = 'M14.5 9.9L11.2 4.4M14.5 9.9V3.4M14.5 9.9L17.8 4.4'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-dhak-0', 11, 10, 13, 21)]],
    rim(PLUME, 'wm-a'), rim(BODY), rim(FACE),
    heart(4.75, 4.75, 1.3),
    ink(PLUME, C.c4, 'wm-a', 0.6),
    ['path', { d: STEMS, fill: 'none', stroke: C.edge, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-a' }],
    ink(BODY, G),
    shade('M18.9 15.3C18.8 17.1 18.3 18.7 17.4 19.9'),
    ['path', { d: HOOPS, fill: 'none', stroke: C.c4, 'stroke-width': 1, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: ROPE, fill: 'none', stroke: C.c4, 'stroke-width': 0.85, ...LJ, class: 'wm-a' }],
    ink(FACE, C.tint),
    ink(SKIN, C.c1, 'wm-k', 0.5),
    ['path', { d: 'M4.55 13.1C4.4 14.1 4.4 15.3 4.55 16.3', fill: 'none', stroke: C.shine, 'stroke-width': 0.75, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: 'wm-shine' }],
  ]
}
