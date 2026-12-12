// forge/hand/rangoli/tractor.mjs — a side-view farm tractor facing right: a saffron cab with a roof and a cream window over
// a big violet rear wheel, a long hood with a grille line and an exhaust pipe, and a small front wheel, both wheels cut
// free of the body by a gap and given cream hubs (the generated drawing merged cab, engine and wheels into a blob).
// Motion: the tractor chugs and bounces as one (wm-k); the wheels are wm-a.
import { parsePath, circle, setD } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, translateSet } from '../../kernel/bool.mjs'
import { col } from '../../styles/_rangoli-core.mjs'
import { disc, sparkle } from '../../styles/_rangoli-motifs.mjs'

const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}Q${x1} ${y0} ${x1} ${y0 + r}V${y1 - r}Q${x1} ${y1} ${x1 - r} ${y1}H${x0 + r}Q${x0} ${y1} ${x0} ${y1 - r}V${y0 + r}Q${x0} ${y0} ${x0 + r} ${y0}Z`
const ring = d => normalize(parsePath(d)[0].pts)
const RW = [7, 15.6, 4.8], FW = [18.6, 18.2, 2.6]

export default function render(icon) {
  const name = (icon && icon.name) || 'tractor'
  const id = n => `wg-rangoli-${name}-${n}`, url = n => `url(#${id(n)})`
  const cab = ring('M4.4 12.6V5.4Q4.4 4.4 5.4 4.4H11.2Q12.2 4.4 12.4 5.4L13.6 10.6H20.6Q21.8 10.6 21.8 11.8V14.8Q21.8 15.8 20.8 15.8H4.4Z')
  const roof = ring(rr(3.2, 2.8, 13, 4.4, 0.8))
  const wheels = unionSets([normalize(circle(RW[0], RW[1], RW[2])), normalize(circle(FW[0], FW[1], FW[2]))])
  const gaps = unionSets([normalize(circle(RW[0], RW[1], RW[2] + 0.9)), normalize(circle(FW[0], FW[1], FW[2] + 0.9))])
  const body = differenceSets(unionSets([cab, roof]), gaps)
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 7, cy: 4.5, r: 17, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 3, y1: 10, x2: 21, y2: 21, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: setD(translateSet(unionSets([body, wheels]), 0, 0.55)), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    // exhaust pipe behind the hood
    ['path', { d: 'M16.6 10.8V6.4', fill: 'none', stroke: url(1), 'stroke-width': 1.4, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: setD(body), fill: url(0), class: 'wm-k' }],
    ['path', { d: 'M5.8 9.6V6.3Q5.8 5.8 6.3 5.8H10.4Q10.9 5.8 11 6.3L11.8 9.6Z', fill: col('tint'), class: 'wm-k' }],
    ['path', { d: 'M19.8 12V14.4M18.4 12V14.4', fill: 'none', stroke: col('shadow'), 'stroke-opacity': 0.45, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M4.2 3.6H8.4', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-shine' }],
    // wheels
    ['path', { d: setD(wheels), fill: url(1), class: 'wm-a' }],
    ['path', { d: disc(RW[0], RW[1], 1.9) + disc(FW[0], FW[1], 1), fill: col('tint'), class: 'wm-a' }],
    ['path', { d: disc(RW[0], RW[1], 0.7) + disc(FW[0], FW[1], 0.4), fill: col('c3'), class: 'wm-a' }],
    ['path', { d: sparkle(20.4, 3.6, 1.6), fill: col('accent'), class: 'wm-deco' }],
  ]
}
