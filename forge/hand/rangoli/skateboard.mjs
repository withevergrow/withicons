// forge/hand/rangoli/skateboard.mjs — a side-view skateboard: a long saffron deck with both ends kicked up and cream
// bindus along it, two violet trucks and two small violet wheels with cream hubs tucked close under it (the generated
// drawing was a thin bar over two huge discs). Motion: the board rolls (wm-k); the wheels spin as the A part.
import { parsePath, resample, ribbon, circle, setD } from '../../kernel/geom.mjs'
import { solid, normalize, unionSets, translateSet } from '../../kernel/bool.mjs'
import { col } from '../../styles/_rangoli-core.mjs'
import { disc, sparkle } from '../../styles/_rangoli-motifs.mjs'

const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const DECK = 'M2.2 10.4C2.6 12.6 3.6 13.6 5.8 13.6H18.2C20.4 13.6 21.4 12.6 21.8 10.4'
const WH = [[7, 17.9], [17, 17.9]]

export default function render(icon) {
  const name = (icon && icon.name) || 'skateboard'
  const id = n => `wg-rangoli-${name}-${n}`, url = n => `url(#${id(n)})`
  const pts = resample(parsePath(DECK).flatMap(s => s.pts), 0.2).map(o => o.p)
  const deck = unionSets([solid(ribbon(pts, () => 2.2)), normalize(circle(pts[0][0], pts[0][1], 1.1, 0.1)), normalize(circle(pts.at(-1)[0], pts.at(-1)[1], 1.1, 0.1))])
  const trucks = WH.map(([x]) => `M${x - 1.8} 14.4H${x + 1.8}L${x + 0.8} 16.2H${x - 0.8}Z`).join('')
  const wheels = WH.map(([x, y]) => disc(x, y, 2.3)).join('')
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 6, cy: 10, r: 16, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 4, y1: 14, x2: 20, y2: 20, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: setD(translateSet(deck, 0, 0.55)) + WH.map(([x, y]) => disc(x, y + 0.55, 2.3)).join(''), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: trucks, fill: url(1), class: 'wm-k' }],
    ['path', { d: setD(deck), fill: url(0), class: 'wm-k' }],
    ['path', { d: [8, 10.67, 13.33, 16].map(x => disc(x, 13.5, 0.42)).join(''), fill: col('edge'), class: 'wm-k' }],
    ['path', { d: 'M3.4 11.2C3.8 12.2 4.6 12.6 5.8 12.6H11', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: wheels, fill: url(1), class: 'wm-a' }],
    ['path', { d: WH.map(([x, y]) => disc(x, y, 0.85)).join(''), fill: col('tint'), class: 'wm-a' }],
    ['path', { d: sparkle(12, 5.6, 1.9), fill: col('accent'), class: 'wm-deco' }],
    ['path', { d: sparkle(4.4, 4.6, 1.1), fill: col('c3'), class: 'wm-deco' }],
  ]
}
