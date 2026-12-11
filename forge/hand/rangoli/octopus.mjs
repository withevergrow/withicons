// forge/hand/rangoli/octopus.mjs — an octopus: a full festive-glow dome head with cream eyes and a shine, over six
// evenly spaced violet tentacles of one steady weight that curl outward at the tips, dotted with cream suckers (the
// generated drawing had thin, uneven tentacles). Motion: the tentacles wiggle (wm-a) under the floating head.
import { col } from '../../styles/_rangoli-core.mjs'

const N = 'octopus'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
const shift = (d, dy) => {
  let c = '', i = 0, out = ''
  for (const k of d.match(/[A-Za-z]|-?\d*\.?\d+/g)) {
    if (/[A-Za-z]/.test(k)) { c = k; i = 0; out += k; continue }
    let v = +k
    if (('MLCQ'.includes(c) && i % 2 === 1) || c === 'V') v += dy
    i++; out += (/[A-Za-z]$/.test(out) ? '' : ' ') + r2(v)
  }
  return out
}
const HEAD = 'M12 2.6C16.4 2.6 19.4 5.6 19.4 9.6C19.4 12.4 17.6 14 12 14C6.4 14 4.6 12.4 4.6 9.6C4.6 5.6 7.6 2.6 12 2.6Z'
// left three tentacles; the right three mirror them
const L = ['M6.8 12.4C6 15 3.6 15 3 17.4C2.6 19 3.8 19.8 4.8 19',
  'M8.8 13.2C8.6 16 6.4 16.8 6 19C5.8 20.4 6.6 21 7.2 20.6',
  'M10.6 13.4C10.6 16.2 9.8 18 10 20.4']
const mirror = d => d.replace(/(-?\d*\.?\d+) (-?\d*\.?\d+)/g, (m, x, y) => `${r2(24 - x)} ${y}`)
const TENT = L.join('') + L.map(mirror).join('')
export default function render() {
  const suckers = [[4.4, 16.3], [7.4, 17.4], [10.3, 17.6], [13.7, 17.6], [16.6, 17.4], [19.6, 16.3]]
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 9, cy: 5, r: 12, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 4, y1: 12, x2: 20, y2: 22, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: shift(TENT, 0.55), fill: 'none', stroke: col('shadow'), 'stroke-opacity': 0.45, 'stroke-width': 1.8, 'stroke-linecap': 'round', class: 'wm-shadow' }],
    ['path', { d: TENT, fill: 'none', stroke: url(1), 'stroke-width': 1.8, 'stroke-linecap': 'round', class: 'wm-a' }],
    ...suckers.map(([x, y]) => ['circle', { cx: x, cy: y, r: 0.38, fill: col('edge'), 'fill-opacity': 0.9, class: 'wm-a' }]),
    ['path', { d: shift(HEAD, 0.55), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: HEAD, fill: url(0), class: 'wm-k' }],
    ['circle', { cx: 9.4, cy: 9.8, r: 1.25, fill: col('tint'), class: 'wm-k' }],
    ['circle', { cx: 14.6, cy: 9.8, r: 1.25, fill: col('tint'), class: 'wm-k' }],
    ['circle', { cx: 9.7, cy: 10.1, r: 0.75, fill: col('shadow'), class: 'wm-k' }],
    ['circle', { cx: 14.9, cy: 10.1, r: 0.75, fill: col('shadow'), class: 'wm-k' }],
    ['path', { d: 'M6.6 7.8C7.2 5.6 8.8 4.2 10.8 3.9', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}
