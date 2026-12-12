// forge/hand/valentine/ferris-wheel.mjs — a ferris wheel: a rosy rim ring on six thin red spokes with six cream and gold gondolas, standing on a chocolate A-frame and ground bar; the generated pink disc read as a pie or clock.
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

const CX = 12, CY = 9.5, R = 6.75
const G = 'url(#wg-valentine-ferris-wheel-0)'

export default function render() {
  const k = kit()
  // A-frame stand and ground bar (behind the wheel)
  k.tube('M12 9.5L7 20.25M12 9.5L17 20.25', 1.5, C.c3)
  k.body('rect', { x: 3.5, y: 19.75, width: 17, height: 2, rx: 1 }, C.c3)
  // spokes (thin, chocolate) and the rim ring
  let sp = ''
  for (let i = 0; i < 6; i++) {
    const a = (i * 60 + 30) * Math.PI / 180
    sp += `M${CX} ${CY}L${r2(CX + Math.cos(a) * R)} ${r2(CY + Math.sin(a) * R)}`
  }
  k.add(['path', { d: sp, fill: 'none', stroke: C.c2, 'stroke-width': 0.8, 'stroke-linecap': 'round', class: 'wm-a' }])
  k.h.push(['circle', { cx: CX, cy: CY, r: R, fill: 'none', stroke: C.c4, 'stroke-width': 3.32, class: 'wm-a' }])
  k.add(['circle', { cx: CX, cy: CY, r: R, fill: 'none', stroke: C.ink, 'stroke-width': 2.22, class: 'wm-a' }])
  k.add(['circle', { cx: CX, cy: CY, r: R, fill: 'none', stroke: G, 'stroke-width': 0.78, class: 'wm-a' }])
  // hub
  k.body('circle', { cx: CX, cy: CY, r: 1.35 }, C.c2, 'wm-a', 0.6)
  k.add(dot(11.6, 9.1, 0.35, 'wm-a wm-shine'))
  // six gondolas riding the rim
  for (let i = 0; i < 6; i++) {
    const a = i * 60 * Math.PI / 180
    const x = r2(CX + Math.cos(a) * R), y = r2(CY + Math.sin(a) * R)
    k.body('circle', { cx: x, cy: y, r: 1.4 }, i % 2 ? C.tint : C.c4, 'wm-a', 0.6)
    k.add(['path', { d: `M${r2(x - 1.39)} ${r2(y + 0.1)}H${r2(x + 1.39)}`, fill: 'none', stroke: C.c2, 'stroke-width': 0.7, class: 'wm-a' }])
  }
  return [
    ['defs', {}, [lin('wg-valentine-ferris-wheel-0', 7, 3, 17, 16)]],
    ...k.h,
    heart(20.6, 2.9, 1.2),
    ...k.b,
  ]
}
