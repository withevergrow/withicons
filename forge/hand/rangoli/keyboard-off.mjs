// forge/hand/rangoli/keyboard-off.mjs — a wide saffron keyboard with two rows of cream keys and a space bar, crossed by a
// clean violet slash with a gap cut around it (the generated drawing was a muddy lump with dots and a slash across it).
// Motion: the keyboard breathes and shakes as one (wm-k); the slash is the modifier (wm-s).
import { parsePath, setD } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, translateSet } from '../../kernel/bool.mjs'
import { col } from '../../styles/_rangoli-core.mjs'
import { sparkle } from '../../styles/_rangoli-motifs.mjs'

const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}Q${x1} ${y0} ${x1} ${y0 + r}V${y1 - r}Q${x1} ${y1} ${x1 - r} ${y1}H${x0 + r}Q${x0} ${y1} ${x0} ${y1 - r}V${y0 + r}Q${x0} ${y0} ${x0 + r} ${y0}Z`
const ring = d => normalize(parsePath(d)[0].pts)
const SL = [[3.4, 3.4], [20.6, 20.6]]

export default function render(icon) {
  const name = (icon && icon.name) || 'keyboard-off'
  const id = n => `wg-rangoli-${name}-${n}`, url = n => `url(#${id(n)})`
  const cut = roundStrokeSet(SL, 4.2)
  const body = differenceSets(ring(rr(1.8, 6, 22.2, 18, 2.2)), cut)
  const keys = []
  for (const [y, xs] of [[8.2, [4, 7.2, 10.4, 13.6, 16.8]], [11.2, [5.6, 8.8, 12, 15.2]]]) for (const x of xs) keys.push(ring(rr(x, y, x + 2.2, y + 2, 0.5)))
  keys.push(ring(rr(18.4, 11.2, 20.2, 13.2, 0.5)))
  keys.push(ring(rr(7, 14.4, 17, 16, 0.8)))
  const keySet = differenceSets(unionSets(keys), cut)
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 6, cy: 6.5, r: 18, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 3, y1: 3, x2: 21, y2: 21, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: setD(translateSet(body, 0, 0.55)), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: setD(body), fill: url(0), class: 'wm-k' }],
    ['path', { d: setD(keySet), fill: col('tint'), class: 'wm-k' }],
    ['path', { d: 'M2.8 10.6V8.2Q2.8 7 4 7H6.4', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-shine' }],
    ['path', { d: `M${SL[0].join(' ')}L${SL[1].join(' ')}`, fill: 'none', stroke: url(1), 'stroke-width': 1.9, 'stroke-linecap': 'round', class: 'wm-s' }],
    ['path', { d: sparkle(20.4, 3.2, 1.5), fill: col('accent'), class: 'wm-deco' }],
  ]
}
