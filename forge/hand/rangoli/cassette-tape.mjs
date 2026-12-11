// forge/hand/rangoli/cassette-tape.mjs — a saffron cassette: a cream label band across the top, a dark tape window
// below it holding two violet reel hubs with cream spokes joined by the brown tape strip, a trapezoid foot plate along
// the bottom edge with two cream guide holes and corner screws (the generated drawing read as a robot face).
// Motion: the cassette floats (wm-k); the reels turn as the A part.
import { col } from '../../styles/_rangoli-core.mjs'
import { disc, sparkle } from '../../styles/_rangoli-motifs.mjs'

const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const rr = (x0, y0, x1, y1, r, dy = 0) => { y0 += dy; y1 += dy; return `M${x0 + r} ${y0}H${x1 - r}Q${x1} ${y0} ${x1} ${y0 + r}V${y1 - r}Q${x1} ${y1} ${x1 - r} ${y1}H${x0 + r}Q${x0} ${y1} ${x0} ${y1 - r}V${y0 + r}Q${x0} ${y0} ${x0 + r} ${y0}Z` }

export default function render(icon) {
  const name = (icon && icon.name) || 'cassette-tape'
  const id = n => `wg-rangoli-${name}-${n}`, url = n => `url(#${id(n)})`
  const spokes = (x, y) => `M${x} ${y - 0.75}V${y + 0.75}M${x - 0.75} ${y}H${x + 0.75}`
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 5, cy: 5, r: 19, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 6, y1: 9, x2: 18, y2: 15, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: rr(1.6, 4.5, 22.4, 19.5, 2, 0.55), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: rr(1.6, 4.5, 22.4, 19.5, 2), fill: url(0), class: 'wm-k' }],
    // label band and window
    ['path', { d: rr(3.6, 6.2, 20.4, 14.6, 1.2), fill: col('tint'), class: 'wm-k' }],
    ['path', { d: 'M5.4 7.9H18.6', fill: 'none', stroke: col('c3'), 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: rr(6.4, 9.4, 17.6, 13.4, 2), fill: col('shadow'), class: 'wm-k' }],
    // reels and the tape between them
    ['path', { d: 'M9 13.1H15', fill: 'none', stroke: col('c2'), 'stroke-width': 0.6, class: 'wm-a' }],
    ['path', { d: disc(8.9, 11.4, 1.55) + disc(15.1, 11.4, 1.55), fill: url(1), class: 'wm-a' }],
    ['path', { d: spokes(8.9, 11.4) + spokes(15.1, 11.4), fill: 'none', stroke: col('tint'), 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-a' }],
    // foot plate
    ['path', { d: 'M6.4 19.5L7.6 16.4Q7.8 15.9 8.3 15.9H15.7Q16.2 15.9 16.4 16.4L17.6 19.5Z', fill: url(1), class: 'wm-k' }],
    ['path', { d: disc(9.8, 17.8, 0.55) + disc(14.2, 17.8, 0.55) + disc(3.4, 17.6, 0.5) + disc(20.6, 17.6, 0.5), fill: col('tint'), class: 'wm-k' }],
    ['path', { d: 'M2.6 9.4V6.5Q2.6 5.5 3.6 5.5', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: sparkle(21.2, 2.6, 1.4), fill: col('accent'), class: 'wm-deco' }],
  ]
}
