// forge/hand/rangoli/shrimp.mjs — a shrimp curled into a C facing left: a festive-glow body with a big rounded head
// (eye, spiky rostrum), cream segment bands over the arched back, tapering round to a violet three-lobed tail fan,
// small violet legs under the head and inside the curl, and two long sweeping antennae (the generated drawing read as
// a pinwheel). Motion: the whole shrimp floats and darts back (wm-k); antennae wm-a.
import { col } from '../../styles/_rangoli-core.mjs'
import { petal } from '../../styles/_rangoli-motifs.mjs'

const N = 'shrimp'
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
const BODY = 'M4.2 9.6C4 7.2 5.8 5.2 8.6 4.8C12.6 4.2 17 5 19 8.4C20.6 11.2 20 15.4 17 17.6C15.4 18.8 13.4 19.4 11.4 19.2L11.2 16.4C13.2 16.4 14.8 15 15.2 13C15.6 10.8 13.8 9.4 11.6 9.6C10.2 9.8 9.2 10.6 8.4 11.2C7 11.6 5 11.2 4.2 9.6Z'
const BANDS = 'M12.2 4.6Q11.4 7.2 11.6 9.6M15.6 5.2L14 9.9M18.4 7.6L15 11.3M19.9 11L15.3 12.9M19.5 14.8L14.9 14.5M17.4 17.3L13.9 15.8M14.6 18.8L12.7 16.3'
const LEGS = 'M6.4 11.3L5.9 12.9M8.1 11.5L7.9 13.1M9.8 10.6L9.9 12.3M14.5 13.4L13.1 13.4M13.6 15.4L12.6 14.6'
const FAN = [145, 180, 215].map(a => petal(11.8, 17.8, a * Math.PI / 180, 0.3, a === 180 ? 4.2 : 3.7, 1)).join('')
export default function render() {
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 8, cy: 5, r: 16, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 2, y1: 3, x2: 14, y2: 22, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: 'M4.4 8.4C3 7.6 2.4 5.4 3 3.2M4.3 9.5C2.9 10.3 2.3 12.3 2.7 14.4', fill: 'none', stroke: url(1), 'stroke-width': 0.7, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: LEGS, fill: 'none', stroke: url(1), 'stroke-width': 0.8, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: shift(BODY, 0.55) + FAN, fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: FAN, fill: url(1), class: 'wm-k' }],
    ['path', { d: BODY, fill: url(0), class: 'wm-k' }],
    ['path', { d: BANDS, fill: 'none', stroke: col('edge'), 'stroke-opacity': 0.85, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M5.4 6.3L2.4 5.6L4.6 7.5Z', fill: col('c2'), class: 'wm-k' }],
    ['circle', { cx: 7.2, cy: 7.6, r: 0.85, fill: col('shadow'), class: 'wm-k' }],
    ['circle', { cx: 6.95, cy: 7.35, r: 0.28, fill: col('shine'), class: 'wm-k' }],
    ['path', { d: 'M13.6 5.8Q16.2 6 17.6 7.8', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}
