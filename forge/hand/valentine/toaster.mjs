// forge/hand/valentine/toaster.mjs — a rosy toaster with two light golden toast slices popping up, a dial, a heart button, a side lever and chocolate feet; the generated one had dark bread and a muddy cream slot.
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

const G = 'url(#wg-valentine-toaster-0)'
const BODY = 'M5.5 10H17.5A3 3 0 0 1 20.5 13V17A2.5 2.5 0 0 1 18 19.5H5A2.5 2.5 0 0 1 2.5 17V13A3 3 0 0 1 5.5 10Z'
// a toast slice: a soft two-lobed top, straight sides going into the slot
const slice = x => `M${x} 11V7.1C${x - 0.9} 6.6 ${x - 0.75} 4 ${x + 1.5} 4H${x + 3}C${x + 5.25} 4 ${x + 5.4} 6.6 ${x + 4.5} 7.1V11Z`
const crumb = x => `M${x + 0.8} 11V6.6C${x + 0.1} 6.3 ${x + 0.25} 4.85 ${x + 1.6} 4.85H${x + 2.9}C${x + 4.25} 4.85 ${x + 4.4} 6.3 ${x + 3.7} 6.6V11Z`

export default function render() {
  const k = kit()
  // two slices popping up (wm-a: they bounce)
  for (const x of [5.5, 12]) {
    k.body('path', { d: slice(x) }, C.tint, 'wm-a')
    k.add(['path', { d: crumb(x), fill: C.c4, class: 'wm-a' }])
  }
  // feet and the side lever
  k.body('rect', { x: 4.5, y: 18.75, width: 3, height: 2.25, rx: 0.9 }, C.c3)
  k.body('rect', { x: 15.5, y: 18.75, width: 3, height: 2.25, rx: 0.9 }, C.c3)
  k.tube('M20.25 12.5H21.75', 1.5, C.c3)
  // body
  k.body('path', { d: BODY }, G)
  k.add(shade('M20.1 13V17A2.1 2.1 0 0 1 18 19.1H6.5V18.6H17.6C18.9 18.6 19.6 17.9 19.6 16.6V13.4Z', 0.55))
  // slot lips on the top
  k.add(['path', { d: 'M5.75 10.75H10.75M12.25 10.75H17.25', fill: 'none', stroke: C.ink, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.75, class: 'wm-k' }])
  // dial and a heart button
  k.body('circle', { cx: 7.25, cy: 15.25, r: 1.75 }, C.c4, 'wm-k', 0.6)
  k.add(['path', { d: 'M7.25 15.25L8.1 14.25', fill: 'none', stroke: C.c2, 'stroke-width': 0.7, 'stroke-linecap': 'round', class: 'wm-k' }])
  k.add(['path', { d: heartD(15.75, 15.25, 1.2), fill: C.c4, stroke: C.ink, 'stroke-width': 0.5, 'stroke-linejoin': 'round', class: 'wm-k' }])
  k.add(shine('M3.6 16.5V13.2A2 2 0 0 1 5.6 11.2'))
  k.add(shine('M6.6 7.2C6.3 6 6.7 5.3 7.4 5.2', 'wm-a wm-shine'))
  return [
    ['defs', {}, [lin('wg-valentine-toaster-0', 9, 10, 12, 19.5)]],
    ...k.h,
    heart(20.5, 5.25, 1.25),
    ...k.b,
  ]
}
