// forge/hand/rangoli/chocolate-box.mjs — an open heart-shaped box of chocolates: the kumkum-to-violet lid with a gold bow
// leaning behind, the glowing heart tray in front with a cream inset holding three round chocolates in three tones,
// each with a shine (the generated drawing was a plain heart with cream dots that read as a cookie or a face).
// Motion: the box beats from 12 12.5; the chocolates wm-a pop.
import { col } from '../../styles/_rangoli-core.mjs'
import { disc } from '../../styles/_rangoli-motifs.mjs'

const N = 'chocolate-box'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
// a heart of the 18 x 15.9 master (x 3..21, y 4.6..20.5), scaled s about x 12 and placed with its top at ty
const H = [[12, 20.5], [6.5, 16.8], [3, 13.6], [3, 9.4], [3, 6.6], [5.1, 4.6], [7.6, 4.6], [9.5, 4.6], [11.1, 5.7], [12, 7.2],
  [12.9, 5.7], [14.5, 4.6], [16.4, 4.6], [18.9, 4.6], [21, 6.6], [21, 9.4], [21, 13.6], [17.5, 16.8], [12, 20.5]]
function heart(s, ty, cx = 12) {
  const p = ([x, y]) => `${r2(cx + (x - 12) * s)} ${r2(ty + (y - 4.6) * s)}`
  let d = 'M' + p(H[0])
  for (let i = 1; i < H.length; i += 3) d += 'C' + p(H[i]) + ' ' + p(H[i + 1]) + ' ' + p(H[i + 2])
  return d + 'Z'
}
const CH = [[8.3, 13.1, 'shadow'], [12, 13.5, 'c4'], [15.7, 13.1, 'c3']]

export default function render() {
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 8, cy: 9, r: 15, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 4, y1: 2, x2: 20, y2: 14, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: heart(0.95, 6.75), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    // lid behind, then a moat, then the tray
    ['path', { d: heart(0.86, 2.4), fill: url(1), class: 'wm-k' }],
    ['path', { d: heart(0.95, 6.2), fill: url(0), class: 'wm-k' }],
    ['path', { d: heart(0.72, 8.9), fill: col('tint'), class: 'wm-k' }],
    ['path', { d: 'M5.2 9.8Q5.8 8 7.6 7.5', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
    // bow on the lid
    ['path', { d: 'M12 4.4C10.9 3 9 2.8 9 4.3C9 5.8 10.9 5.6 12 4.4ZM12 4.4C13.1 3 15 2.8 15 4.3C15 5.8 13.1 5.6 12 4.4Z' + disc(12, 4.4, 0.85), fill: col('accent'), class: 'wm-k' }],
    ...CH.map(([x, y, r]) => ['path', { d: disc(x, y, 1.75), fill: col(r), class: 'wm-a' }]),
    ['path', { d: CH.map(([x, y]) => `M${r2(x - 1)} ${r2(y - 0.2)}Q${r2(x - 0.8)} ${r2(y - 0.9)} ${r2(x - 0.1)} ${r2(y - 1.05)}`).join(''), fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.75, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-a' }],
  ]
}
