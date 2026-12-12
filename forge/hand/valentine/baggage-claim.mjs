// forge/hand/valentine/baggage-claim.mjs — a rosy suitcase with a chocolate handle and cream straps riding a chocolate conveyor belt with cream rollers on legs; the generated brown bag on a thin line read as a shelf.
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

const G = 'url(#wg-valentine-baggage-claim-0)'
const CASE = 'M8 7.5H16A2 2 0 0 1 18 9.5V14.75A1.75 1.75 0 0 1 16.25 16.5H7.75A1.75 1.75 0 0 1 6 14.75V9.5A2 2 0 0 1 8 7.5Z'

export default function render() {
  const k = kit()
  // belt legs, belt, rollers
  k.tube('M5.5 19.5V21.5M18.5 19.5V21.5', 1.2, C.c3)
  k.body('rect', { x: 2.5, y: 16.75, width: 19, height: 3, rx: 1.5 }, C.c3)
  for (const x of [4.75, 8.25, 11.75, 15.25, 18.75]) k.body('circle', { cx: x + 0.25, cy: 18.25, r: 0.8 }, C.c4, 'wm-k', 0.5)
  // suitcase riding the belt (wm-a: it passes along)
  k.tube('M10 7.5V5.75A1 1 0 0 1 11 4.75H13A1 1 0 0 1 14 5.75V7.5', 1.3, C.c3, 'wm-a')
  k.body('path', { d: CASE }, G, 'wm-a')
  k.add(shade('M17.6 10V14.75A1.35 1.35 0 0 1 16.25 16.1H9.5V15.6H16C16.8 15.6 17.15 15.2 17.15 14.4V10Z', 0.55, 'wm-a wm-shadow'))
  k.add(['path', { d: 'M9.5 7.75V16.25M14.5 7.75V16.25', fill: 'none', stroke: C.c4, 'stroke-width': 1.1, 'stroke-linecap': 'butt', class: 'wm-a' }])
  k.add(['path', { d: heartD(12, 11.9, 1.25), fill: C.c4, stroke: C.ink, 'stroke-width': 0.5, 'stroke-linejoin': 'round', class: 'wm-a' }])
  k.add(shine('M7 13.5V9.6A1.1 1.1 0 0 1 8 8.5', 'wm-a wm-shine'))
  return [
    ['defs', {}, [lin('wg-valentine-baggage-claim-0', 10, 7.5, 13, 16.5)]],
    ...k.h,
    heart(20, 6, 1.3),
    ...k.b,
  ]
}
