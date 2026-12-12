// forge/hand/rangoli/hockey.mjs — an ice-hockey stick and puck: a saffron stick leaning down from a violet taped grip at
// the top right to a long low blade that runs left along the ice, cream tape bands on the blade, and a small dark puck
// lying in front of the blade (the generated drawing read as a hammer and a pill). Motion: the stick rocks from the
// grip (wm-k); the puck slides (wm-a).
import { parsePath, setD } from '../../kernel/geom.mjs'
import { normalize, unionSets, translateSet } from '../../kernel/bool.mjs'
import { col } from '../../styles/_rangoli-core.mjs'
import { sparkle } from '../../styles/_rangoli-motifs.mjs'

const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const ring = d => normalize(parsePath(d)[0].pts)
// shaft + blade as one outline: shaft from (16.6,1.8) to the heel, blade running left to a rounded toe
const STICK = 'M15.4 1.8Q16.5 1.1 17.6 1.8Q18.1 2.3 17.7 3.1L11.3 17.4Q10.7 19.3 9.2 19.8L4.4 21.1Q1.8 21.7 1.6 19.6Q1.5 17.6 3.6 17.2L8.3 16.6Q8.9 16.5 9.1 15.9Z'
const GRIP = 'M15.4 1.8Q16.5 1.1 17.6 1.8Q18.1 2.3 17.7 3.1L15.4 8.2L13.1 7Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'hockey'
  const id = n => `wg-rangoli-${name}-${n}`, url = n => `url(#${id(n)})`
  const stick = ring(STICK)
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 8, cy: 8, r: 15, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 13, y1: 1, x2: 22, y2: 21, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: setD(translateSet(stick, 0, 0.55)), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: setD(stick), fill: url(0), class: 'wm-k' }],
    ['path', { d: GRIP, fill: url(1), class: 'wm-k' }],
    ['path', { d: 'M14.5 4.6L16.4 5.45M13.85 6.1L15.75 6.95', fill: 'none', stroke: col('tint'), 'stroke-opacity': 0.8, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-k' }],
    // tape bands on the blade
    ['path', { d: 'M4.8 17.5L5.3 20.5M6.8 17.2L7.3 20', fill: 'none', stroke: col('tint'), 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M12.9 9.4L10.5 14.8', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-shine' }],
    // puck: a short dark cylinder with a violet top face
    ['path', { d: 'M14.6 18.4V19.8C14.6 20.9 16.2 21.6 18 21.6C19.8 21.6 21.4 20.9 21.4 19.8V18.4Z', fill: col('shadow'), class: 'wm-a' }],
    ['ellipse', { cx: 18, cy: 18.4, rx: 3.4, ry: 1.5, fill: url(1), class: 'wm-a' }],
    ['path', { d: 'M16 17.9Q17 17.4 18.4 17.4', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.6, 'stroke-width': 0.4, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: sparkle(5.6, 5.4, 1.8), fill: col('accent'), class: 'wm-deco' }],
    ['path', { d: sparkle(21, 11.6, 1.1), fill: col('c3'), class: 'wm-deco' }],
  ]
}
