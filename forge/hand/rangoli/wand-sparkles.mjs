// forge/hand/rangoli/wand-sparkles.mjs — a thin diagonal magic wand with a darker kumkum handle band and a bright gold
// star at its tip, three small sparkles around the tip only (the generated drawing was a fat capsule that read as a pill).
// Motion: wand wm-k (sways from the handle), star wm-a (twinkles at 16.5 6), sparkles wm-deco.
import { col } from '../../styles/_rangoli-core.mjs'
import { sparkle } from '../../styles/_rangoli-motifs.mjs'

const N = 'wand-sparkles'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const f = v => +v.toFixed(2)

function star(cx, cy, R, r, rot = -90) {
  let d = ''
  for (let i = 0; i < 10; i++) {
    const a = (rot + i * 36) * Math.PI / 180, q = i % 2 ? r : R
    d += (i ? 'L' : 'M') + f(cx + q * Math.cos(a)) + ' ' + f(cy + q * Math.sin(a))
  }
  return d + 'Z'
}
const rod = (x0, y0, x1, y1, paint, w, cls, extra = {}) => ['path', { d: `M${x0} ${y0}L${x1} ${y1}`, stroke: paint, 'stroke-width': w, 'stroke-linecap': 'round', class: cls, ...extra }]

export default function render() {
  const S = star(15.6, 7.6, 4.4, 1.95, -72)
  const Sd = star(15.6, 8.2, 4.4, 1.95, -72)
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 6, cy: 13, r: 13, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 3, y1: 16, x2: 8, y2: 21, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
      ['radialGradient', { id: id(2), cx: 14.4, cy: 6.2, r: 6, gradientUnits: 'userSpaceOnUse' }, [st(0, col('accent')), st(0.45, col('accent')), st(1, col('c1'))]],
    ]],
    rod(4.2, 20.4, 13.4, 11.2, col('shadow'), 2.3, 'wm-shadow', { 'stroke-opacity': 0.45 }),
    ['path', { d: Sd, fill: col('shadow'), 'fill-opacity': 0.4, stroke: col('shadow'), 'stroke-opacity': 0.4, 'stroke-width': 1, 'stroke-linejoin': 'round', class: 'wm-shadow' }],
    rod(4, 20, 13.2, 10.8, url(0), 2.2, 'wm-k'),
    rod(4, 20, 6.8, 17.2, url(1), 2.6, 'wm-k'),
    ['path', { d: S, fill: url(2), stroke: url(2), 'stroke-width': 1, 'stroke-linejoin': 'round', class: 'wm-a' }],
    ['circle', { cx: 15.6, cy: 7.6, r: 0.75, fill: col('c2'), class: 'wm-a' }],
    ['path', { d: sparkle(20.6, 12.4, 1.5), fill: col('c3'), class: 'wm-deco' }],
    ['path', { d: sparkle(9.6, 3.6, 1.3), fill: col('c3'), class: 'wm-deco' }],
    ['path', { d: sparkle(21, 3, 1.1), fill: col('accent'), class: 'wm-deco' }],
    ['path', { d: 'M8.2 15.4L11.6 12', stroke: col('shine'), 'stroke-opacity': 0.75, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}
