// forge/hand/valentine/blinds.mjs — window blinds: a chocolate header box, five four rosy slats and a bottom rail, with a pull cord and pink handle on the side; the generated slats with a side bar read as a ladder.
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

const G = 'url(#wg-valentine-blinds-0)'
const SLATS = [6.25, 9, 11.75, 14.5]

export default function render() {
  const k = kit()
  // pull cord with a heart-pink handle
  k.add(['path', { d: 'M19.75 4.5V18.25', fill: 'none', stroke: C.ink, 'stroke-width': 0.7, 'stroke-linecap': 'round', class: 'wm-k' }])
  k.h.push(['path', { d: 'M19.75 4.5V18.25', fill: 'none', stroke: C.c4, 'stroke-width': 1.8, 'stroke-linecap': 'round', class: 'wm-k' }])
  k.body('rect', { x: 18.9, y: 18, width: 1.7, height: 3.25, rx: 0.85 }, C.c2)
  // slats (they slide with wm-a)
  for (const y of SLATS) {
    k.body('rect', { x: 4, y, width: 14, height: 1.75, rx: 0.875 }, G, 'wm-a', 0.6)
    k.add(['path', { d: `M5.25 ${y + 0.55}H11.5`, fill: 'none', stroke: C.shine, 'stroke-width': 0.5, 'stroke-linecap': 'round', 'stroke-opacity': 0.85, class: 'wm-a wm-shine' }])
  }
  // bottom rail
  k.body('rect', { x: 3.5, y: 17.25, width: 15, height: 2.25, rx: 1.1 }, C.c2, 'wm-a')
  // header box
  k.body('rect', { x: 2.5, y: 2.5, width: 19, height: 3, rx: 1.25 }, C.c3)
  k.add(shine('M4 3.75H9'))
  return [
    ['defs', {}, [lin('wg-valentine-blinds-0', 8, 5, 12, 20)]],
    ...k.h,
    ...k.b,
  ]
}
