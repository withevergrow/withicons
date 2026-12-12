// forge/hand/rangoli/snake.mjs — a festive snake in an S: a saffron body that tapers from a thick neck down an S-curve to a
// fine tail tip, a rounded head facing right with a dark eye and catchlight, a forked kumkum tongue and cream bindus
// down the back (the generated drawing was a fat S blob with no head or tail). Motion: the whole snake sways (wm-k).
import { parsePath, resample, ribbon, circle } from '../../kernel/geom.mjs'
import { solid, normalize, unionSets, translateSet } from '../../kernel/bool.mjs'
import { setD } from '../../kernel/geom.mjs'
import { col } from '../../styles/_rangoli-core.mjs'
import { disc, sparkle } from '../../styles/_rangoli-motifs.mjs'

const r2 = v => Math.round(v * 100) / 100
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
// centreline from the neck to the tail tip
const SPINE = 'M15.2 6.6C10.5 5.6 5.2 6.9 6.1 10.2C7 13.4 17.6 11.4 18.1 15.2C18.6 18.9 11.5 20.4 4 19.4'
function body() {
  const pts = resample(parsePath(SPINE).flatMap(s => s.pts), 0.25).map(o => o.p)
  const w = u => 3.4 - 2.9 * Math.pow(u, 1.25)
  const set = unionSets([solid(ribbon(pts, (t, i, u) => w(u))), normalize(circle(pts.at(-1)[0], pts.at(-1)[1], w(1) / 2, 0.1))])
  return { pts, set, w }
}
const HEAD = 'M14.2 6.4C14.2 4.4 15.9 3.4 17.8 3.4C19.9 3.4 21.2 4.9 21.2 6.4C21.2 8 19.9 9.2 17.8 9.2C15.9 9.2 14.2 8.3 14.2 6.4Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'snake'
  const id = n => `wg-rangoli-${name}-${n}`, url = n => `url(#${id(n)})`
  const { pts, set } = body()
  const head = normalize(parsePath(HEAD)[0].pts)
  const all = unionSets([set, head])
  // bindus along the back, every ~2.6u from the neck, shrinking toward the tail
  let dots = ''
  const n = pts.length
  for (let k = 1; k <= 5; k++) {
    const i = Math.round(k * n / 6.4)
    if (i >= n) break
    const u = i / (n - 1)
    dots += disc(pts[i][0], pts[i][1], 0.55 - 0.3 * u)
  }
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 8, cy: 6, r: 17, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 4, y1: 3, x2: 20, y2: 21, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: setD(translateSet(all, 0, 0.55)), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    // forked tongue
    ['path', { d: 'M20.9 7.1L22.3 7.6M22.3 7.6L23.2 6.9M22.3 7.6L23 8.6', fill: 'none', stroke: url(1), 'stroke-width': 0.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: setD(all), fill: url(0), class: 'wm-k' }],
    ['path', { d: dots, fill: col('edge'), class: 'wm-k' }],
    // eye
    ['circle', { cx: 18.4, cy: 5.6, r: 1, fill: col('shadow'), class: 'wm-k' }],
    ['circle', { cx: 18.1, cy: 5.3, r: 0.35, fill: col('shine'), class: 'wm-k' }],
    ['path', { d: 'M8.4 6.3C7.2 6.7 6.6 7.6 6.8 8.7', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: sparkle(5, 2.8, 1.6), fill: col('accent'), class: 'wm-deco' }],
    ['path', { d: sparkle(21, 21, 1.1), fill: col('c3'), class: 'wm-deco' }],
  ]
}
