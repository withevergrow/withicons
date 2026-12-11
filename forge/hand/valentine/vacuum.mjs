// forge/hand/valentine/vacuum.mjs — a canister vacuum: a rosy cylinder body with a cream wheel, a ribbed chocolate hose, a pink wand with a grip and a wide floor head; the generated head and hose merged.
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

const G = 'url(#wg-valentine-vacuum-0)'
const CAN = 'M6.25 11.75H8.75A4 4 0 0 1 12.75 15.75V16.75A2.25 2.25 0 0 1 10.5 19H4.5A2.25 2.25 0 0 1 2.25 16.75V15.75A4 4 0 0 1 6.25 11.75Z'

export default function render() {
  const k = kit()
  // wand and floor head
  k.tube('M15.5 5.25L18.25 18.25', 1.6, C.c1)
  k.body('path', { d: 'M15.75 18H20.75A1.25 1.25 0 0 1 22 19.25V19.5A1.25 1.25 0 0 1 20.75 20.75H14.75A1.25 1.25 0 0 1 13.5 19.5A1.5 1.5 0 0 1 15 18Z' }, C.c2)
  k.add(['path', { d: 'M15 20.75H21', fill: 'none', stroke: C.c3, 'stroke-width': 0.6, 'stroke-dasharray': '0.6 0.7', class: 'wm-k' }])
  // hose (wm-a: it wiggles)
  k.tube('M10.5 12.25C10.5 7.25 12.5 4.25 15.5 5.25', 1.5, C.c3, 'wm-a')
  k.add(['path', { d: 'M10.9 9.4L9.9 9.2M11.7 7.1L10.8 6.6M13.1 5.6L12.6 4.7', fill: 'none', stroke: C.c4, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-a' }])
  // handle grip
  k.tube('M14.75 5.75L15.25 3.25', 1.7, C.c2)
  // canister body with a cream wheel
  k.body('path', { d: CAN }, G)
  k.add(shade('M12.35 15.75V16.75A1.85 1.85 0 0 1 10.5 18.6H7V18.1H10.3C11.3 18.1 11.85 17.5 11.85 16.5V15.3Z', 0.55))
  k.body('rect', { x: 5.25, y: 11, width: 4.5, height: 1.5, rx: 0.75 }, C.c3, 'wm-k', 0.6)
  k.body('circle', { cx: 5.25, cy: 19.5, r: 1.75 }, C.c4, 'wm-k', 0.6)
  k.add(['circle', { cx: 5.25, cy: 19.5, r: 0.6, fill: C.c2, class: 'wm-k' }])
  k.add(['circle', { cx: 9.75, cy: 15.25, r: 1, fill: C.c4, stroke: C.ink, 'stroke-width': 0.5, class: 'wm-k' }])
  k.add(shine('M3.4 15.6C3.5 14.3 4.5 13.1 5.8 12.9'))
  return [
    ['defs', {}, [lin('wg-valentine-vacuum-0', 6, 11.75, 9, 19)]],
    ...k.h,
    heart(20.25, 4.5, 1.3),
    ...k.b,
  ]
}
