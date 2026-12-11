// forge/hand/valentine/person-dancing.mjs — a dancer mid-move in the person-walking weight: one arm thrown up, one low, a standing leg and a kicking leg, with a round head; the generated stick figure was thin and inconsistent.
import { C, heartD } from '../../styles/_valentine-core.mjs'

const r2 = v => Math.round(v * 100) / 100
const LJ = { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }
// halos (cream die-cut rim) go behind every body; bodies carry the berry outline
function kit() {
  const h = [], b = []
  return {
    h, b,
    body(tag, g, fill, cls = 'wm-k', w = 0.72) {
      h.push([tag, { ...g, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, ...LJ, class: cls }])
      b.push([tag, { ...g, fill, stroke: C.ink, 'stroke-width': w, 'stroke-linejoin': 'round', class: cls }])
    },
    // a round tube: ink outline under a coloured core (w = outer width without the ink)
    tube(d, w, color, cls = 'wm-k') {
      h.push(['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': r2(w + 1.82), ...LJ, class: cls }])
      b.push(['path', { d, fill: 'none', stroke: C.ink, 'stroke-width': r2(w + 0.72), ...LJ, class: cls }])
      b.push(['path', { d, fill: 'none', stroke: color, 'stroke-width': r2(w - 0.72), ...LJ, class: cls }])
    },
    add(...n) { b.push(...n) },
  }
}
const shine = (d, cls = 'wm-shine') => ['path', { d, fill: 'none', stroke: C.shine, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: cls }]
const dot = (cx, cy, r = 0.4, cls = 'wm-shine') => ['circle', { cx, cy, r, fill: C.shine, 'fill-opacity': 0.9, class: cls }]
const shade = (d, o = 0.5, cls = 'wm-shadow') => ['path', { d, fill: C.shadow, 'fill-opacity': o, class: cls }]
const heart = (x, y, r) => ['path', { d: heartD(x, y, r), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }]
const lin = (id, x1, y1, x2, y2, a = C.c1, b = C.c2) => ['linearGradient', { id, x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, [
  ['stop', { offset: 0, 'stop-color': a }], ['stop', { offset: 0.4, 'stop-color': a }], ['stop', { offset: 1, 'stop-color': b }]]]

const G = 'url(#wg-valentine-person-dancing-0)'
// one continuous limb set: torso, raised arm, low arm, standing leg, kicking leg
const LIMBS = 'M12.75 8L11.75 13.25M12.75 8.5L15.75 7.25L18 3.5M12.75 8.5L9.5 11L6.75 11.5M11.75 13.25L9 16.5L9.25 20.75M11.75 13.25L15 15.75L18.25 17.5'
const W = 1.95

export default function render() {
  const k = kit()
  k.h.push(['path', { d: LIMBS, fill: 'none', stroke: C.c4, 'stroke-width': r2(W + 1.82), ...LJ, class: 'wm-k' }])
  k.body('circle', { cx: 13.5, cy: 4.25, r: 2.2 }, G)
  k.add(['path', { d: LIMBS, fill: 'none', stroke: C.ink, 'stroke-width': r2(W + 0.72), ...LJ, class: 'wm-k' }])
  k.add(['path', { d: LIMBS, fill: 'none', stroke: G, 'stroke-width': r2(W - 0.72), ...LJ, class: 'wm-k' }])
  k.add(dot(12.8, 3.5, 0.45))
  return [
    ['defs', {}, [lin('wg-valentine-person-dancing-0', 10, 2, 14, 21)]],
    ...k.h,
    heart(5.25, 4.75, 1.35),
    heart(20.25, 11, 1.05),
    ...k.b,
  ]
}
