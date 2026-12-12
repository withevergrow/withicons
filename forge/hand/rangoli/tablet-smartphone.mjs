// forge/hand/rangoli/tablet-smartphone.mjs — a landscape saffron tablet with a cream screen and home dot, and a smaller
// violet phone standing in front of its lower right corner with its own screen and home dot, cut free of the tablet by a
// gap (the generated drawing was a lumpy L-shape and an unlabelled slab). Motion: the tablet floats (wm-k), the phone
// floats a beat later (wm-a).
import { parsePath, setD } from '../../kernel/geom.mjs'
import { normalize, differenceSets, translateSet, dilate } from '../../kernel/bool.mjs'
import { col } from '../../styles/_rangoli-core.mjs'
import { disc, sparkle } from '../../styles/_rangoli-motifs.mjs'

const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}Q${x1} ${y0} ${x1} ${y0 + r}V${y1 - r}Q${x1} ${y1} ${x1 - r} ${y1}H${x0 + r}Q${x0} ${y1} ${x0} ${y1 - r}V${y0 + r}Q${x0} ${y0} ${x0 + r} ${y0}Z`
const ring = d => normalize(parsePath(d)[0].pts)

export default function render(icon) {
  const name = (icon && icon.name) || 'tablet-smartphone'
  const id = n => `wg-rangoli-${name}-${n}`, url = n => `url(#${id(n)})`
  const PH = rr(14.4, 9.4, 21.6, 21, 1.6)
  const gap = dilate(ring(PH), 1)
  const tab = differenceSets(ring(rr(1.6, 4, 18.4, 17, 2)), gap)
  const scr = differenceSets(ring(rr(3.4, 5.8, 16.6, 15.2, 0.8)), gap)
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 5, cy: 4.5, r: 17, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 14, y1: 9, x2: 22, y2: 21, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: setD(translateSet(tab, 0, 0.55)), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: setD(tab), fill: url(0), class: 'wm-k' }],
    ['path', { d: setD(scr), fill: col('tint'), class: 'wm-k' }],
    ['path', { d: 'M5 8.2Q6.6 7.2 8.4 7.4', fill: 'none', stroke: col('c1'), 'stroke-opacity': 0.55, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M2.5 9.6V5.9Q2.5 4.9 3.6 4.9H6.4', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-shine' }],
    // phone in front
    ['path', { d: rr(14.4, 9.95, 21.6, 21.55, 1.6), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-a' }],
    ['path', { d: PH, fill: url(1), class: 'wm-a' }],
    ['path', { d: rr(15.6, 10.8, 20.4, 18.2, 0.6), fill: col('tint'), class: 'wm-a' }],
    ['path', { d: disc(18, 19.6, 0.6), fill: col('tint'), class: 'wm-a' }],
    ['path', { d: sparkle(21, 3.6, 1.6), fill: col('accent'), class: 'wm-deco' }],
  ]
}
